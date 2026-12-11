```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Lịch phong thuỷ</title>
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
        <!-- 1. Header -->
        <header id="header" class="header"></header>
        <script>
            load("#header", "./templates/header.html");
        </script>

        <!-- 2. Sidebar ngoài luồng -->
        <div id="sidebar-root"></div>
        <script>
            load("#sidebar-root", "./templates/sidebar.html");
        </script>

        <!-- 3. Main Bento Grid (Duy nhất 1 khối Main) -->
        <main id="main" class="main home-page">
            <div class="container">
                <div class="row home-page__row">
                    <!-- ==================== CỘT TRÁI (5 CỘT PC) ==================== -->
                    <div class="col-5 col-lg-12 home-page__left">
                        <!-- COMPONENT 1: TỜ LỊCH BLOC 16:9 -->
                        <article class="bloc-card" aria-label="Tờ lịch chi tiết trong ngày">
                            <div class="bloc-card__top">
                                <div class="bloc-card__month-box">
                                    <span class="bloc-card__year-badge" id="detail-solar-year">2026</span>
                                    <strong class="bloc-card__month-vn" id="detail-solar-month-vn"
                                        >THÁNG MƯỜI HAI</strong
                                    >
                                    <span class="bloc-card__month-en" id="detail-solar-month-en">December</span>
                                    <span class="bloc-card__day-status" id="detail-day-status">Ngày bình thường</span>
                                </div>

                                <div class="bloc-card__date-hero">
                                    <button
                                        type="button"
                                        class="bloc-card__share-btn"
                                        id="home-share-btn"
                                        aria-label="Chia sẻ ngày này"
                                        title="Sao chép liên kết ngày đang xem"
                                    >
                                        <svg
                                            width="18"
                                            height="18"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            stroke-width="2"
                                            aria-hidden="true"
                                        >
                                            <circle cx="18" cy="5" r="3"></circle>
                                            <circle cx="6" cy="12" r="3"></circle>
                                            <circle cx="18" cy="19" r="3"></circle>
                                            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                                            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                                        </svg>
                                    </button>
                                    <span class="bloc-card__solar-num" id="detail-solar-day">2</span>
                                </div>
                            </div>

                            <figure class="bloc-card__media" id="bloc-media-box">
                                <a
                                    href="./detail.html"
                                    class="bloc-card__media-link"
                                    id="detail-history-link"
                                    title="Xem chi tiết sự kiện và nhân vật lịch sử"
                                >
                                    <img
                                        src="./assets/images/calendar-covers/thang-11/nguyen-thi-minh-khai-01-11-1910-28-08-1941.jpg"
                                        alt="Sự kiện lịch sử và anh hùng dân tộc trong ngày"
                                        class="bloc-card__img"
                                        id="detail-history-img"
                                    />
                                </a>

                                <!-- Cụm Overlay Góc Dưới Phải -->
                                <figcaption class="bloc-card__overlay">
                                    <div class="bloc-card__event-pills" id="detail-event-pills">
                                        <button
                                            type="button"
                                            class="bloc-card__event-btn"
                                            id="btn-same-day-events"
                                            title="Xem sự kiện lịch sử khác trong cùng ngày"
                                            hidden
                                        >
                                            <span class="bloc-card__event-dot" aria-hidden="true"></span>
                                            <span id="label-same-day-events">Sự kiện cùng ngày (2)</span>
                                        </button>

                                        <button
                                            type="button"
                                            class="bloc-card__event-btn bloc-card__event-btn--intl"
                                            id="btn-intl-events"
                                            title="Xem sự kiện quốc tế diễn ra cùng ngày"
                                            hidden
                                        >
                                            <span class="bloc-card__event-dot" aria-hidden="true"></span>
                                            <span id="label-intl-events">Sự kiện quốc tế (1)</span>
                                        </button>
                                    </div>

                                    <a
                                        href="./detail.html"
                                        class="bloc-card__caption-btn"
                                        id="detail-history-caption"
                                        title="Bấm để xem chi tiết tiểu sử và sự kiện"
                                    >
                                        <span class="bloc-card__caption-badge" aria-hidden="true">Chi tiết</span>
                                        <span class="bloc-card__caption-text" id="detail-history-caption-text">
                                            Đang tải sự kiện lịch sử trong ngày...
                                        </span>
                                    </a>
                                </figcaption>
                            </figure>

                            <div class="bloc-card__ribbon">
                                <span class="bloc-card__ribbon-year" id="detail-lunar-year">NĂM BÍNH NGỌ</span>
                                <span class="bloc-card__ribbon-weekday" id="detail-weekday">THỨ TƯ • WEDNESDAY</span>
                            </div>

                            <div class="bloc-card__bottom">
                                <div class="bloc-card__lunar-num-box">
                                    <span class="bloc-card__lunar-label">Âm lịch</span>
                                    <strong class="bloc-card__lunar-num" id="detail-lunar-day">24</strong>
                                </div>

                                <div class="bloc-card__canchi-list">
                                    <strong class="bloc-card__lunar-month" id="detail-lunar-month"
                                        >THÁNG MƯỜI (T)</strong
                                    >
                                    <span class="bloc-card__canchi-item" id="detail-canchi-month">Tháng Kỷ Hợi</span>
                                    <span class="bloc-card__canchi-item" id="detail-canchi-day">Ngày Canh Tuất</span>
                                    <span class="bloc-card__canchi-item" id="detail-canchi-hour">Giờ Bính Tý</span>
                                </div>

                                <div class="bloc-card__quick-fengshui">
                                    <span class="bloc-card__meta-line">
                                        <b>Hành:</b> <span id="detail-element">Thoa Xuyến Kim</span>
                                    </span>
                                    <span class="bloc-card__meta-line">
                                        <b>Tiết khí:</b> <span id="detail-solar-term">Tiểu Tuyết</span>
                                    </span>
                                    <span class="bloc-card__meta-line">
                                        <b>Trực:</b> <span id="detail-truc-name">Bế</span>
                                    </span>
                                </div>
                            </div>
                        </article>

                        <!-- COMPONENT 2: CÁC KHỐI BENTO PHONG THỦY -->
                        <section class="fengshui-stack" aria-label="Chi tiết Phong thủy trong ngày">
                            <div class="fengshui-hours">
                                <div class="fengshui-hours__box fengshui-hours__box--good">
                                    <div class="fengshui-hours__head">
                                        <h2 class="fengshui-hours__title">
                                            <img
                                                src="./assets/icons/fengshui/hoang-dao.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="fengshui-hours__icon"
                                            />
                                            <span>Giờ Hoàng Đạo (Tốt)</span>
                                        </h2>
                                        <button
                                            type="button"
                                            class="fengshui-hours__help has-bento-tooltip"
                                            aria-label="Giải thích cách hiểu Giờ Hoàng Đạo theo từng tuổi"
                                        >
                                            <span aria-hidden="true">?</span>
                                            <span class="bento-tooltip" role="tooltip">
                                                <strong class="bento-tooltip__title"
                                                    >✦ Giờ Hoàng Đạo tốt cho ai?</strong
                                                >
                                                <span class="bento-tooltip__desc">
                                                    Đây là khung giờ cát lành chung theo Thiên thời trong ngày. Tuy
                                                    nhiên, người có tuổi Lục Xung với Địa Chi giờ đó vẫn nên thận trọng
                                                    khi làm việc đại sự. Rê chuột vào từng giờ bên dưới để xem tuổi hợp
                                                    &amp; tuổi xung cụ thể.
                                                </span>
                                                <span class="bento-tooltip__tag">Rê chuột từng chip giờ bên dưới</span>
                                            </span>
                                        </button>
                                    </div>
                                    <div
                                        class="fengshui-hours__list fengshui-hours__chips"
                                        id="detail-good-hours"
                                        role="group"
                                        aria-label="6 khung Giờ Hoàng Đạo trong ngày"
                                    ></div>
                                </div>

                                <div class="fengshui-hours__box fengshui-hours__box--bad">
                                    <div class="fengshui-hours__head">
                                        <h2 class="fengshui-hours__title">
                                            <img
                                                src="./assets/icons/fengshui/hac-dao.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="fengshui-hours__icon"
                                            />
                                            <span>Giờ Hắc Đạo (Xấu)</span>
                                        </h2>
                                        <button
                                            type="button"
                                            class="fengshui-hours__help has-bento-tooltip"
                                            aria-label="Giải thích cách hiểu Giờ Hắc Đạo theo từng tuổi"
                                        >
                                            <span aria-hidden="true">?</span>
                                            <span class="bento-tooltip" role="tooltip">
                                                <strong class="bento-tooltip__title"
                                                    >✦ Giờ Hắc Đạo có xấu với mọi người?</strong
                                                >
                                                <span class="bento-tooltip__desc">
                                                    Giờ Hắc Đạo mang sát khí chung nên tránh khởi sự việc lớn (động thổ,
                                                    khai trương, cưới hỏi). Với việc thường ngày, người có tuổi Tam Hợp
                                                    hoặc Lục Hợp với giờ đó vẫn dùng bình thường. Rê chuột từng giờ để
                                                    kiểm tra tuổi hợp/xung.
                                                </span>
                                                <span class="bento-tooltip__tag">Rê chuột từng chip giờ bên dưới</span>
                                            </span>
                                        </button>
                                    </div>
                                    <div
                                        class="fengshui-hours__list fengshui-hours__chips"
                                        id="detail-bad-hours"
                                        role="group"
                                        aria-label="6 khung Giờ Hắc Đạo trong ngày"
                                    ></div>
                                </div>
                            </div>

                            <div class="fengshui-card">
                                <div class="fengshui-card__group">
                                    <div class="fengshui-card__head">
                                        <span class="fengshui-card__label">Trực:</span>
                                        <strong class="fengshui-card__val" id="detail-truc-title">Bế</strong>
                                    </div>
                                    <p class="fengshui-card__desc" id="detail-truc-desc">
                                        Hợp đắp đê, lấp lỗ, tu dưỡng; kỵ khai trương, xuất hành, động thổ.
                                    </p>
                                </div>

                                <div class="fengshui-card__group">
                                    <div class="fengshui-card__head">
                                        <span class="fengshui-card__label">Nhị Thập Bát Tú:</span>
                                        <strong class="fengshui-card__val" id="detail-star-title"
                                            >Sao Chủy (Hỏa)</strong
                                        >
                                        <span
                                            class="fengshui-card__badge fengshui-card__badge--bad"
                                            id="detail-star-badge"
                                        >
                                            Hung
                                        </span>
                                    </div>
                                    <p class="fengshui-card__desc" id="detail-star-desc">
                                        Xây dựng, chôn cất, đi xa, cưới gả đều không tốt.
                                    </p>
                                </div>

                                <div class="fengshui-card__ages">
                                    <div class="fengshui-card__age-chip fengshui-card__age-chip--good">
                                        <span>Tuổi hợp:</span>
                                        <strong id="detail-age-good">Dần, Ngọ, Mão</strong>
                                    </div>
                                    <div class="fengshui-card__age-chip fengshui-card__age-chip--bad">
                                        <span>Tuổi xung:</span>
                                        <strong id="detail-age-bad">Thìn, Sửu, Mùi</strong>
                                    </div>
                                </div>
                            </div>

                            <div class="fengshui-card">
                                <h2 class="fengshui-card__section-title">Việc nên làm / Không nên làm</h2>

                                <div class="fengshui-actions">
                                    <div class="fengshui-actions__box fengshui-actions__box--do">
                                        <div class="fengshui-actions__header">
                                            <span class="fengshui-actions__badge">Nên làm</span>
                                            <span class="fengshui-actions__icon" aria-hidden="true">&#10003;</span>
                                        </div>
                                        <ul class="fengshui-actions__list" id="detail-do-list">
                                            <li class="fengshui-actions__chip">Cầu phúc</li>
                                            <li class="fengshui-actions__chip">Tế tự</li>
                                            <li class="fengshui-actions__chip">Tu dưỡng</li>
                                        </ul>
                                    </div>

                                    <div class="fengshui-actions__box fengshui-actions__box--dont">
                                        <div class="fengshui-actions__header">
                                            <span class="fengshui-actions__badge">Không nên</span>
                                            <span class="fengshui-actions__icon" aria-hidden="true">&#10005;</span>
                                        </div>
                                        <ul class="fengshui-actions__list" id="detail-dont-list">
                                            <li class="fengshui-actions__chip">Khai trương</li>
                                            <li class="fengshui-actions__chip">Xuất hành</li>
                                            <li class="fengshui-actions__chip">Động thổ</li>
                                        </ul>
                                    </div>
                                </div>

                                <blockquote class="fengshui-quote" id="detail-quote-box">
                                    <p class="fengshui-quote__text" id="detail-quote-text">
                                        "Dân ta phải biết sử ta, cho tường gốc tích nước nhà Việt Nam."
                                    </p>
                                    <cite class="fengshui-quote__author" id="detail-quote-author">
                                        - Chủ tịch Hồ Chí Minh -
                                    </cite>
                                </blockquote>
                            </div>
                        </section>
                    </div>

                    <!-- ==================== CỘT PHẢI: BẢNG LỊCH THÁNG BENTO ==================== -->
                    <div class="col-7 col-lg-12 home-page__right">
                        <section class="month-cal" id="month-cal-section" aria-label="Lịch tháng">
                            <!-- 1. Thanh điều khiển Tháng / Năm (Bento Picker chuẩn đồng bộ) -->
                            <header class="month-cal__toolbar">
                                <button
                                    type="button"
                                    class="month-cal__nav-btn"
                                    id="cal-prev-month"
                                    aria-label="Tháng trước"
                                    title="Tháng trước"
                                >
                                    &#10094;
                                </button>

                                <div class="month-cal__controls">
                                    <button type="button" class="btn month-cal__today-btn" id="cal-today-btn">
                                        Hôm nay
                                    </button>

                                    <!-- Bento Month Picker (3x4) -->
                                    <details class="month-cal__dropdown js-cal-dropdown" id="cal-month-dropdown">
                                        <summary
                                            class="month-cal__summary"
                                            aria-label="Chọn tháng"
                                            aria-expanded="false"
                                            aria-controls="cal-month-list"
                                        >
                                            <span class="month-cal__summary-text" id="cal-month-label">Tháng 12</span>
                                            <img
                                                src="./assets/icons/arrow-down.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="month-cal__arrow icon"
                                            />
                                        </summary>
                                        <div class="month-cal__popover month-cal__popover--month">
                                            <div class="month-cal__popover-head">Chọn Tháng (1 – 12)</div>
                                            <ul
                                                class="month-cal__picker-grid month-cal__picker-grid--months"
                                                id="cal-month-list"
                                                role="listbox"
                                                aria-label="Danh sách 12 tháng"
                                            ></ul>
                                        </div>
                                    </details>

                                    <!-- Bento Year Picker (4x3 động theo từng cụm 12 năm, 1900 - 2100) -->
                                    <details class="month-cal__dropdown js-cal-dropdown" id="cal-year-dropdown">
                                        <summary
                                            class="month-cal__summary"
                                            aria-label="Chọn năm"
                                            aria-expanded="false"
                                            aria-controls="cal-year-list"
                                        >
                                            <span class="month-cal__summary-text" id="cal-year-label">Năm 2026</span>
                                            <img
                                                src="./assets/icons/arrow-down.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="month-cal__arrow icon"
                                            />
                                        </summary>
                                        <div class="month-cal__popover month-cal__popover--year">
                                            <div class="month-cal__year-nav">
                                                <button
                                                    type="button"
                                                    class="month-cal__year-step"
                                                    id="cal-year-prev-range"
                                                    aria-label="Lùi 12 năm"
                                                    title="Lùi 12 năm"
                                                >
                                                    &#10094;
                                                </button>
                                                <span class="month-cal__year-range" id="cal-year-range-label">
                                                    2020 – 2031
                                                </span>
                                                <button
                                                    type="button"
                                                    class="month-cal__year-step"
                                                    id="cal-year-next-range"
                                                    aria-label="Tiến 12 năm"
                                                    title="Tiến 12 năm"
                                                >
                                                    &#10095;
                                                </button>
                                            </div>
                                            <ul
                                                class="month-cal__picker-grid month-cal__picker-grid--years"
                                                id="cal-year-list"
                                                role="listbox"
                                                aria-label="Danh sách năm theo cụm 12 năm"
                                            ></ul>
                                        </div>
                                    </details>
                                </div>

                                <button
                                    type="button"
                                    class="month-cal__nav-btn"
                                    id="cal-next-month"
                                    aria-label="Tháng sau"
                                    title="Tháng sau"
                                >
                                    &#10095;
                                </button>
                            </header>

                            <!-- 2. Hàng Thứ trong tuần -->
                            <div class="month-cal__weekdays" role="row">
                                <span class="month-cal__weekday">Thứ 2</span>
                                <span class="month-cal__weekday">Thứ 3</span>
                                <span class="month-cal__weekday">Thứ 4</span>
                                <span class="month-cal__weekday">Thứ 5</span>
                                <span class="month-cal__weekday">Thứ 6</span>
                                <span class="month-cal__weekday month-cal__weekday--sat">Thứ 7</span>
                                <span class="month-cal__weekday month-cal__weekday--sun">CN</span>
                            </div>

                            <!-- 3. Lưới 42 ô ngày (JS tự động vẽ động vào đây) -->
                            <div class="month-cal__grid" id="month-cal-grid" role="grid"></div>

                            <!-- 4. Chú thích cuối bảng -->
                            <footer class="month-cal__legend" aria-label="Bộ lọc chú thích lịch">
                                <button type="button" class="month-cal__legend-pill" data-filter="good">
                                    <i class="month-cal__legend-dot month-cal__legend-dot--good"></i>
                                    <span>Hoàng Đạo</span>
                                </button>
                                <button type="button" class="month-cal__legend-pill" data-filter="bad">
                                    <i class="month-cal__legend-dot month-cal__legend-dot--bad"></i>
                                    <span>Hắc Đạo</span>
                                </button>
                                <button type="button" class="month-cal__legend-pill" data-filter="holiday">
                                    <i class="month-cal__legend-dot month-cal__legend-dot--holiday"></i>
                                    <span>Ngày Lễ</span>
                                </button>
                                <button type="button" class="month-cal__legend-pill" data-filter="today">
                                    <i class="month-cal__legend-dot month-cal__legend-dot--today"></i>
                                    <span>Hôm Nay</span>
                                </button>
                            </footer>
                        </section>
                    </div>
                </div>
            </div>
        </main>

        <!-- 4. Footer -->
        <footer id="footer" class="footer"></footer>
        <script>
            load("#footer", "./templates/footer.html");
        </script>

        <script src="./assets/js/lunar-engine.js"></script>
        <script src="./assets/js/reminder-engine.js"></script>
        <script src="./assets/js/header.js"></script>
        <script src="./assets/js/auth.js"></script>
        <script src="./assets/js/sidebar.js"></script>
        <script src="./assets/js/footer.js"></script>
        <script src="./assets/js/converter-modal.js"></script>
        <script src="./assets/js/month-calendar.js"></script>
    </body>
</html>
```

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Xem Chi Tiết Ngày - Lịch Âm, Giờ Hoàng Đạo &amp; Khổng Minh Lục Diệu</title>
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
        <!-- 1. Header dùng chung -->
        <header id="header" class="header"></header>
        <script>
            load("#header", "./templates/header.html");
        </script>

        <!-- 2. Sidebar dùng chung -->
        <div id="sidebar-root"></div>
        <script>
            load("#sidebar-root", "./templates/sidebar.html");
        </script>

        <!-- 3. Main Bento Grid: Trang Chi Tiết Ngày -->
        <main id="main" class="main day-page">
            <div class="container">
                <!-- THANH ĐIỀU HƯỚNG NGÀY TRƯỚC / HÔM NAY / NGÀY SAU -->
                <nav class="day-page__toolbar" aria-label="Điều hướng ngày âm dương">
                    <button type="button" class="btn day-page__nav-btn" id="day-prev-btn">
                        <span aria-hidden="true">&#10094;</span>
                        <span>Ngày trước</span>
                    </button>

                    <div class="day-page__center-group">
                        <button type="button" class="btn day-page__today-btn" id="day-today-btn">Hôm nay</button>
                        <h1 class="day-page__current-heading" id="day-toolbar-heading">Thứ Tư, 02/12/2026</h1>
                    </div>

                    <button type="button" class="btn day-page__nav-btn" id="day-next-btn">
                        <span>Ngày sau</span>
                        <span aria-hidden="true">&#10095;</span>
                    </button>
                </nav>

                <!-- ==================== TẦNG 1: KHÓA 3 CẶP HÀNG NGANG ĐỘC LẬP ==================== -->
                <div class="day-page__pairs-wrapper" id="day-right-interactive">
                    <!-- ==================== CẶP NGANG 1: TỜ LỊCH BLOC (TRÁI) <-> HƯỚNG XUẤT HÀNH + TIẾT KHÍ (PHẢI) ==================== -->
                    <div class="row day-page__pair-row">
                        <!-- Cột Trái Cặp 1 (5 cột): Tờ Lịch Bloc 16:9 -->
                        <div class="col-5 col-lg-12 day-page__pair-col">
                            <article class="bloc-card day-page__fill-card" aria-label="Tờ lịch chi tiết trong ngày">
                                <div class="bloc-card__top">
                                    <div class="bloc-card__month-box">
                                        <span class="bloc-card__year-badge" id="detail-solar-year">2026</span>
                                        <strong class="bloc-card__month-vn" id="detail-solar-month-vn">
                                            THÁNG MƯỜI HAI
                                        </strong>
                                        <span class="bloc-card__month-en" id="detail-solar-month-en">December</span>
                                        <span class="bloc-card__day-status" id="detail-day-status">Ngày Hoàng Đạo</span>
                                    </div>

                                    <div class="bloc-card__date-hero">
                                        <span
                                            class="day-share-toast"
                                            id="day-share-toast"
                                            role="status"
                                            aria-live="polite"
                                            hidden
                                        >
                                            Đã sao chép link!
                                        </span>
                                        <button
                                            type="button"
                                            class="bloc-card__share-btn"
                                            id="day-share-btn"
                                            aria-label="Chia sẻ ngày này"
                                            title="Sao chép liên kết ngày này"
                                        >
                                            <svg
                                                width="18"
                                                height="18"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                stroke-width="2"
                                                aria-hidden="true"
                                            >
                                                <circle cx="18" cy="5" r="3"></circle>
                                                <circle cx="6" cy="12" r="3"></circle>
                                                <circle cx="18" cy="19" r="3"></circle>
                                                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                                                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                                            </svg>
                                        </button>
                                        <span class="bloc-card__solar-num" id="detail-solar-day">2</span>
                                    </div>
                                </div>

                                <figure class="bloc-card__media" id="bloc-media-box">
                                    <a
                                        href="./detail.html"
                                        class="bloc-card__media-link"
                                        id="detail-history-link"
                                        title="Xem chi tiết sự kiện và nhân vật lịch sử"
                                    >
                                        <img
                                            src="./assets/images/calendar-covers/thang-11/nguyen-thi-minh-khai-01-11-1910-28-08-1941.jpg"
                                            alt="Sự kiện lịch sử và anh hùng dân tộc trong ngày"
                                            class="bloc-card__img"
                                            id="detail-history-img"
                                        />
                                    </a>

                                    <figcaption class="bloc-card__overlay">
                                        <div class="bloc-card__event-pills" id="detail-event-pills">
                                            <button
                                                type="button"
                                                class="bloc-card__event-btn"
                                                id="btn-same-day-events"
                                                title="Xem sự kiện lịch sử khác trong cùng ngày"
                                                hidden
                                            >
                                                <span class="bloc-card__event-dot" aria-hidden="true"></span>
                                                <span id="label-same-day-events">Sự kiện cùng ngày (2)</span>
                                            </button>

                                            <button
                                                type="button"
                                                class="bloc-card__event-btn bloc-card__event-btn--intl"
                                                id="btn-intl-events"
                                                title="Xem sự kiện quốc tế diễn ra cùng ngày"
                                                hidden
                                            >
                                                <span class="bloc-card__event-dot" aria-hidden="true"></span>
                                                <span id="label-intl-events">Sự kiện quốc tế (1)</span>
                                            </button>
                                        </div>

                                        <a
                                            href="./detail.html"
                                            class="bloc-card__caption-btn"
                                            id="detail-history-caption"
                                            title="Bấm để xem chi tiết tiểu sử và sự kiện"
                                        >
                                            <span class="bloc-card__caption-badge" aria-hidden="true">Chi tiết</span>
                                            <span class="bloc-card__caption-text" id="detail-history-caption-text">
                                                Sự kiện &amp; Nhân vật lịch sử trong ngày
                                            </span>
                                        </a>
                                    </figcaption>
                                </figure>

                                <div class="bloc-card__ribbon">
                                    <span class="bloc-card__ribbon-year" id="detail-lunar-year">NĂM BÍNH NGỌ</span>
                                    <span class="bloc-card__ribbon-weekday" id="detail-weekday"
                                        >THỨ TƯ • WEDNESDAY</span
                                    >
                                </div>

                                <div class="bloc-card__bottom">
                                    <div class="bloc-card__lunar-num-box">
                                        <span class="bloc-card__lunar-label">Âm lịch</span>
                                        <strong class="bloc-card__lunar-num" id="detail-lunar-day">24</strong>
                                    </div>

                                    <div class="bloc-card__canchi-list">
                                        <strong class="bloc-card__lunar-month" id="detail-lunar-month">
                                            THÁNG MƯỜI (Đ)
                                        </strong>
                                        <span class="bloc-card__canchi-item" id="detail-canchi-month">
                                            Tháng Kỷ Hợi
                                        </span>
                                        <span class="bloc-card__canchi-item" id="detail-canchi-day"
                                            >Ngày Canh Tuất</span
                                        >
                                        <span class="bloc-card__canchi-item" id="detail-canchi-hour">Giờ Bính Tý</span>
                                    </div>

                                    <div class="bloc-card__quick-fengshui">
                                        <span class="bloc-card__meta-line">
                                            <b>Hành:</b> <span id="detail-element">Thoa Xuyến Kim</span>
                                        </span>
                                        <span class="bloc-card__meta-line">
                                            <b>Tiết khí:</b> <span id="detail-solar-term">Tiểu Tuyết</span>
                                        </span>
                                        <span class="bloc-card__meta-line">
                                            <b>Trực:</b> <span id="detail-truc-name">Bế</span>
                                        </span>
                                    </div>
                                </div>
                            </article>
                        </div>

                        <!-- Cột Phải Cặp 1 (7 cột): Hướng Xuất Hành + Thông Tin Tiết Khí -->
                        <div class="col-7 col-lg-12 day-page__pair-col">
                            <section class="day-bento-card day-bento-card--grow" aria-labelledby="heading-directions">
                                <header class="day-bento-card__head">
                                    <div>
                                        <h2 class="day-bento-card__title" id="heading-directions">Hướng Xuất Hành</h2>
                                        <p class="day-bento-card__sub">
                                            Chọn phương vị cát thần theo Thiên Can ngày để đón hỷ sự và tài lộc
                                        </p>
                                    </div>
                                    <span class="day-bento-card__tag">Theo Thiên Can Ngày</span>
                                </header>

                                <div class="day-directions-grid" id="day-directions-grid"></div>
                            </section>

                            <section class="day-bento-card day-bento-card--grow" aria-labelledby="heading-solarterm">
                                <header class="day-bento-card__head">
                                    <div>
                                        <h2 class="day-bento-card__title" id="heading-solarterm">Thông Tin Tiết Khí</h2>
                                        <p class="day-bento-card__sub" id="day-term-summary-sub">
                                            Chu kỳ 24 Tiết khí phản ánh sự vận hành của Mặt Trời và khí hậu nông lịch
                                        </p>
                                    </div>
                                    <span class="day-bento-card__tag">24 Tiết Khí</span>
                                </header>

                                <div class="day-solarterm-grid" id="day-solarterm-grid"></div>
                            </section>
                        </div>
                    </div>

                    <!-- ==================== CẶP NGANG 2: GIỜ HOÀNG/HẮC ĐẠO + TRỰC/SAO (TRÁI) <-> KHỔNG MINH LỤC DIỆU (PHẢI) ==================== -->
                    <div class="row day-page__pair-row">
                        <!-- Cột Trái Cặp 2 (5 cột): Đồng bộ 100% với index.html (Icon Mặt Trời/Trăng + Nút "?" + 6 Chip Giờ + Trực/Sao) -->
                        <div class="col-5 col-lg-12 day-page__pair-col">
                            <div class="fengshui-hours day-page__hours-boxes">
                                <div class="fengshui-hours__box fengshui-hours__box--good">
                                    <div class="fengshui-hours__head">
                                        <h2 class="fengshui-hours__title">
                                            <img
                                                src="./assets/icons/fengshui/hoang-dao.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="fengshui-hours__icon"
                                            />
                                            <span>Giờ Hoàng Đạo (Tốt)</span>
                                        </h2>
                                        <button
                                            type="button"
                                            class="fengshui-hours__help has-bento-tooltip"
                                            aria-label="Giải thích cách hiểu Giờ Hoàng Đạo theo từng tuổi"
                                        >
                                            <span aria-hidden="true">?</span>
                                            <span class="bento-tooltip" role="tooltip">
                                                <strong class="bento-tooltip__title"
                                                    >✦ Giờ Hoàng Đạo tốt cho ai?</strong
                                                >
                                                <span class="bento-tooltip__desc">
                                                    Đây là khung giờ cát lành chung theo Thiên thời trong ngày. Tuy
                                                    nhiên, người có tuổi Lục Xung với Địa Chi giờ đó vẫn nên thận trọng
                                                    khi làm việc đại sự. Rê chuột vào từng giờ bên dưới để xem tuổi hợp
                                                    &amp; tuổi xung cụ thể.
                                                </span>
                                                <span class="bento-tooltip__tag">Bấm từng chip giờ để mở chi tiết</span>
                                            </span>
                                        </button>
                                    </div>
                                    <div
                                        class="fengshui-hours__list fengshui-hours__chips"
                                        id="detail-good-hours"
                                        role="group"
                                        aria-label="6 khung Giờ Hoàng Đạo trong ngày"
                                    ></div>
                                </div>

                                <div class="fengshui-hours__box fengshui-hours__box--bad">
                                    <div class="fengshui-hours__head">
                                        <h2 class="fengshui-hours__title">
                                            <img
                                                src="./assets/icons/fengshui/hac-dao.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="fengshui-hours__icon"
                                            />
                                            <span>Giờ Hắc Đạo (Xấu)</span>
                                        </h2>
                                        <button
                                            type="button"
                                            class="fengshui-hours__help has-bento-tooltip"
                                            aria-label="Giải thích cách hiểu Giờ Hắc Đạo theo từng tuổi"
                                        >
                                            <span aria-hidden="true">?</span>
                                            <span class="bento-tooltip" role="tooltip">
                                                <strong class="bento-tooltip__title">
                                                    ✦ Giờ Hắc Đạo có xấu với mọi người?
                                                </strong>
                                                <span class="bento-tooltip__desc">
                                                    Giờ Hắc Đạo mang sát khí chung nên tránh khởi sự việc lớn (động thổ,
                                                    khai trương, cưới hỏi). Với việc thường ngày, người có tuổi Tam Hợp
                                                    hoặc Lục Hợp với giờ đó vẫn dùng bình thường. Rê chuột từng giờ để
                                                    kiểm tra tuổi hợp/xung.
                                                </span>
                                                <span class="bento-tooltip__tag">Bấm từng chip giờ để mở chi tiết</span>
                                            </span>
                                        </button>
                                    </div>
                                    <div
                                        class="fengshui-hours__list fengshui-hours__chips"
                                        id="detail-bad-hours"
                                        role="group"
                                        aria-label="6 khung Giờ Hắc Đạo trong ngày"
                                    ></div>
                                </div>
                            </div>

                            <div class="fengshui-card day-page__fill-card">
                                <div class="fengshui-card__group">
                                    <div class="fengshui-card__head">
                                        <span class="fengshui-card__label">Trực:</span>
                                        <strong class="fengshui-card__val" id="detail-truc-title">Bế</strong>
                                    </div>
                                    <p class="fengshui-card__desc" id="detail-truc-desc">
                                        Hợp đắp đê, lấp lỗ, tu dưỡng; kỵ khai trương, xuất hành, động thổ.
                                    </p>
                                </div>

                                <div class="fengshui-card__group">
                                    <div class="fengshui-card__head">
                                        <span class="fengshui-card__label">Nhị Thập Bát Tú:</span>
                                        <strong class="fengshui-card__val" id="detail-star-title">
                                            Sao Sâm (Thủy)
                                        </strong>
                                        <span
                                            class="fengshui-card__badge fengshui-card__badge--good"
                                            id="detail-star-badge"
                                        >
                                            Kiết
                                        </span>
                                    </div>
                                    <p class="fengshui-card__desc" id="detail-star-desc">
                                        Khởi công tạo tác nhiều việc tốt lành: xây cất nhà, trổ cửa, nhập học, đi
                                        thuyền.
                                    </p>
                                </div>

                                <div class="fengshui-card__ages">
                                    <div class="fengshui-card__age-chip fengshui-card__age-chip--good">
                                        <span>Tuổi hợp:</span>
                                        <strong id="detail-age-good">Dần, Ngọ, Mão</strong>
                                    </div>
                                    <div class="fengshui-card__age-chip fengshui-card__age-chip--bad">
                                        <span>Tuổi xung:</span>
                                        <strong id="detail-age-bad">Thìn, Sửu, Mùi</strong>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Cột Phải Cặp 2 (7 cột): Khổng Minh Lục Diệu 12 Canh Giờ -->
                        <div class="col-7 col-lg-12 day-page__pair-col">
                            <section class="day-bento-card day-bento-card--grow" aria-labelledby="heading-lucdieu">
                                <header class="day-bento-card__head">
                                    <div>
                                        <h2 class="day-bento-card__title" id="heading-lucdieu">
                                            Khổng Minh Lục Diệu (12 Canh Giờ)
                                        </h2>
                                        <p class="day-bento-card__sub" id="day-lucdieu-summary">
                                            Ngày Lưu Niên — Mưu sự dễ chậm trễ, cầu lộc chưa thông, cần đề phòng khẩu
                                            thiệt.
                                        </p>
                                    </div>
                                    <span class="day-bento-card__badge" id="day-lucdieu-day-badge">Lưu Niên</span>
                                </header>

                                <div class="day-lucdieu-grid" id="day-lucdieu-grid"></div>
                            </section>
                        </div>
                    </div>

                    <!-- ==================== CẶP NGANG 3: VIỆC NÊN LÀM & QUOTE (TRÁI) <-> MẶT TRỜI 4 MIỀN (PHẢI) ==================== -->
                    <div class="row day-page__pair-row">
                        <!-- Cột Trái Cặp 3 (5 cột): Việc nên làm / Không nên làm & Danh ngôn -->
                        <div class="col-5 col-lg-12 day-page__pair-col">
                            <div class="fengshui-card day-page__actions-card">
                                <h2 class="fengshui-card__section-title">Việc nên làm / Không nên làm</h2>

                                <div class="fengshui-actions day-page__actions-grid">
                                    <div class="fengshui-actions__box fengshui-actions__box--do">
                                        <div class="fengshui-actions__header">
                                            <span class="fengshui-actions__badge">Nên làm</span>
                                            <span class="fengshui-actions__icon" aria-hidden="true">&#10003;</span>
                                        </div>
                                        <ul class="fengshui-actions__list" id="detail-do-list">
                                            <li class="fengshui-actions__chip">Cầu phúc</li>
                                            <li class="fengshui-actions__chip">Tế tự</li>
                                            <li class="fengshui-actions__chip">Sửa kho</li>
                                            <li class="fengshui-actions__chip">Lấp lỗ</li>
                                        </ul>
                                    </div>

                                    <div class="fengshui-actions__box fengshui-actions__box--dont">
                                        <div class="fengshui-actions__header">
                                            <span class="fengshui-actions__badge">Không nên</span>
                                            <span class="fengshui-actions__icon" aria-hidden="true">&#10005;</span>
                                        </div>
                                        <ul class="fengshui-actions__list" id="detail-dont-list">
                                            <li class="fengshui-actions__chip">Khai trương</li>
                                            <li class="fengshui-actions__chip">Xuất hành</li>
                                            <li class="fengshui-actions__chip">Nhậm chức</li>
                                        </ul>
                                    </div>
                                </div>

                                <blockquote class="fengshui-quote day-page__quote-box" id="detail-quote-box">
                                    <p class="fengshui-quote__text" id="detail-quote-text">
                                        "Dân ta phải biết sử ta, cho tường gốc tích nước nhà Việt Nam."
                                    </p>
                                    <cite class="fengshui-quote__author" id="detail-quote-author">
                                        - Chủ tịch Hồ Chí Minh -
                                    </cite>
                                </blockquote>
                            </div>
                        </div>

                        <!-- Cột Phải Cặp 3 (7 cột): Mặt Trời & Độ Dài Ban Ngày -->
                        <div class="col-7 col-lg-12 day-page__pair-col">
                            <section
                                class="day-bento-card day-bento-card--grow day-page__sun-card"
                                aria-labelledby="heading-sun"
                            >
                                <header class="day-bento-card__head">
                                    <h2 class="day-bento-card__title" id="heading-sun">
                                        Mặt Trời &amp; Độ Dài Ban Ngày
                                    </h2>
                                    <span class="day-bento-card__tag">Múi giờ UTC+7</span>
                                </header>

                                <div class="day-sun-summary">
                                    <div class="day-sun-summary__pill">
                                        <span>Ngày Dương lịch:</span>
                                        <strong id="day-sun-date-label">02/12/2026</strong>
                                    </div>
                                    <div class="day-sun-summary__pill">
                                        <span>Độ dài ban ngày TB:</span>
                                        <strong id="day-sun-length-label">11 giờ 28 phút</strong>
                                    </div>
                                </div>

                                <div
                                    class="day-sun-table"
                                    role="table"
                                    aria-label="Giờ mặt trời mọc và lặn theo 4 miền"
                                >
                                    <div class="day-sun-table__head" role="row">
                                        <span class="day-sun-table__th" role="columnheader">
                                            <img
                                                src="./assets/icons/weather/region-compass.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="day-sun-table__th-icon"
                                            />
                                            <span>Miền</span>
                                        </span>
                                        <span class="day-sun-table__th" role="columnheader">
                                            <img
                                                src="./assets/icons/weather/location-pin.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="day-sun-table__th-icon"
                                            />
                                            <span>Địa điểm đại diện</span>
                                        </span>
                                        <span class="day-sun-table__th" role="columnheader">
                                            <img
                                                src="./assets/icons/weather/sun-rise.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="day-sun-table__th-icon"
                                            />
                                            <span>Mọc</span>
                                        </span>
                                        <span class="day-sun-table__th" role="columnheader">
                                            <img
                                                src="./assets/icons/weather/sun-set.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="day-sun-table__th-icon"
                                            />
                                            <span>Lặn</span>
                                        </span>
                                    </div>
                                    <div class="day-sun-rows-wrap" id="day-sun-rows"></div>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>

                <!-- ==================== TẦNG 2 (1 CỘT LỚN FULL-WIDTH 12 DÒNG) ==================== -->
                <section class="day-bento-card day-hourly-section" aria-labelledby="heading-hourly-detail">
                    <header class="day-hourly-section__header">
                        <div>
                            <h2 class="day-bento-card__title" id="heading-hourly-detail">
                                Thông Tin Chi Tiết Theo 12 Giờ Trong Ngày
                            </h2>
                            <p class="day-bento-card__sub" id="day-bazi-pillars-note">
                                Rê chuột vào từng mục để xem nhanh giải nghĩa hoặc bấm trực tiếp để mở thẻ luận giải
                                chuyên sâu.
                            </p>
                        </div>

                        <div class="day-hourly-section__filters" role="group" aria-label="Lọc danh sách 12 canh giờ">
                            <button
                                type="button"
                                class="day-hourly-section__filter-btn is-active"
                                data-day-hour-filter="all"
                            >
                                <span>Tất cả (12 giờ)</span>
                            </button>
                            <button type="button" class="day-hourly-section__filter-btn" data-day-hour-filter="good">
                                <img
                                    src="./assets/icons/fengshui/hoang-dao.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="day-hourly-section__dao-icon"
                                />
                                <span>Giờ Hoàng Đạo (6)</span>
                            </button>
                            <button type="button" class="day-hourly-section__filter-btn" data-day-hour-filter="bad">
                                <img
                                    src="./assets/icons/fengshui/hac-dao.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="day-hourly-section__dao-icon"
                                />
                                <span>Giờ Hắc Đạo (6)</span>
                            </button>
                        </div>
                    </header>

                    <div class="day-hourly-table">
                        <div class="day-hourly-table__head">
                            <span>Canh Giờ</span>
                            <span>Nạp Âm Ngũ Hành</span>
                            <span>Khổng Minh Lục Diệu</span>
                            <span>Bát Tự Ngũ Hành (Tứ Trụ)</span>
                            <span>Linh Vật &amp; Quẻ Bát Quái</span>
                        </div>

                        <div class="day-hourly-table__list" id="day-hourly-list"></div>
                    </div>
                </section>
            </div>

            <!-- ==================== BENTO MODAL QUICK-VIEW GIẢI NGHĨA THUẬT NGỮ ==================== -->
            <div
                class="day-term-modal"
                id="day-term-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="day-term-modal-title"
                hidden
            >
                <div class="day-term-modal__backdrop" id="day-term-modal-backdrop" aria-hidden="true"></div>

                <div class="day-term-modal__dialog" role="document">
                    <header class="day-term-modal__header">
                        <div class="day-term-modal__title-group">
                            <span class="day-term-modal__category" id="day-term-modal-category">Nạp Âm Ngũ Hành</span>
                            <h3 class="day-term-modal__title" id="day-term-modal-title">Giản Hạ Thủy</h3>
                        </div>

                        <button
                            type="button"
                            class="day-term-modal__close"
                            id="day-term-modal-close"
                            aria-label="Đóng hộp thoại giải nghĩa"
                            title="Đóng (Esc)"
                        >
                            &#10005;
                        </button>
                    </header>

                    <div class="day-term-modal__body">
                        <div class="day-term-modal__visual" id="day-term-modal-visual"></div>

                        <div class="day-term-modal__content">
                            <div class="day-term-modal__meta-pills" id="day-term-modal-pills"></div>

                            <div class="day-term-modal__box">
                                <h4 class="day-term-modal__box-title">Ý nghĩa &amp; Bản chất Cổ học</h4>
                                <p class="day-term-modal__desc" id="day-term-modal-desc"></p>
                            </div>

                            <div class="day-term-modal__box day-term-modal__box--advice">
                                <h4 class="day-term-modal__box-title">Lời khuyên ứng dụng &amp; Bản mệnh phù hợp</h4>
                                <p class="day-term-modal__advice" id="day-term-modal-advice"></p>
                            </div>
                        </div>
                    </div>

                    <footer class="day-term-modal__footer">
                        <button type="button" class="btn day-term-modal__btn-close" id="day-term-modal-cancel">
                            Đóng lại
                        </button>

                        <a href="./utilities.html" class="btn day-term-modal__btn-seo" id="day-term-modal-seo-link">
                            <span id="day-term-modal-seo-label">Xem bài phân tích chuyên sâu</span>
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
        <script src="./assets/js/reminder-engine.js"></script>
        <script src="./assets/js/header.js"></script>
        <script src="./assets/js/auth.js"></script>
        <script src="./assets/js/sidebar.js"></script>
        <script src="./assets/js/footer.js"></script>
        <script src="./assets/js/converter-modal.js"></script>
        <script src="./assets/js/day-calendar.js"></script>
        <script src="./assets/js/term-modal.js"></script>
        <script src="./assets/js/solar-terms-shared.js"></script>
    </body>
</html>
```

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Đồng Hồ Phong Thủy &amp; 12 Canh Giờ Âm Lịch</title>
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
    </body>
</html>
```

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Lịch Tuần Phong Thủy - Lịch Vạn Niên 2026</title>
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
        <!-- 1. Header dùng chung -->
        <header id="header" class="header"></header>
        <script>
            load("#header", "./templates/header.html");
        </script>

        <!-- 2. Sidebar dùng chung -->
        <div id="sidebar-root"></div>
        <script>
            load("#sidebar-root", "./templates/sidebar.html");
        </script>

        <!-- 3. Main Bento Grid: Lịch Tuần (Nạp động từ templates/week-calendar.html) -->
        <main id="main" class="main week-page">
            <div class="container">
                <div id="week-calendar-root" aria-busy="true"></div>
                <script>
                    load("#week-calendar-root", "./templates/week-calendar.html");
                </script>
            </div>
        </main>

        <!-- 4. Footer dùng chung -->
        <footer id="footer" class="footer"></footer>
        <script>
            load("#footer", "./templates/footer.html");
        </script>

        <script src="./assets/js/lunar-engine.js"></script>
        <script src="./assets/js/reminder-engine.js"></script>
        <script src="./assets/js/header.js"></script>
        <script src="./assets/js/auth.js"></script>
        <script src="./assets/js/sidebar.js"></script>
        <script src="./assets/js/footer.js"></script>
        <script src="./assets/js/converter-modal.js"></script>
        <script src="./assets/js/week-calendar.js"></script>
    </body>
</html>
```

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Lịch Năm 2026 - Lịch Phong Thủy</title>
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
        <!-- 1. Header dùng chung -->
        <header id="header" class="header"></header>
        <script>
            load("#header", "./templates/header.html");
        </script>

        <!-- 2. Sidebar dùng chung -->
        <div id="sidebar-root"></div>
        <script>
            load("#sidebar-root", "./templates/sidebar.html");
        </script>

        <!-- 3. Main Bento Grid: Lịch Năm 2026 (Đủ 12 Tháng) -->
        <main id="main" class="main year-page">
            <div class="container">
                <div id="year-calendar-root" aria-busy="true"></div>
                <script>
                    load("#year-calendar-root", "./templates/year-calendar.html");
                </script>
            </div>
        </main>

        <!-- 4. Footer dùng chung -->
        <footer id="footer" class="footer"></footer>
        <script>
            load("#footer", "./templates/footer.html");
        </script>

        <script src="./assets/js/lunar-engine.js"></script>
        <script src="./assets/js/reminder-engine.js"></script>
        <script src="./assets/js/bento-picker.js"></script>
        <script src="./assets/js/term-modal.js"></script>
        <script src="./assets/js/solar-terms-shared.js"></script>
        <script src="./assets/js/header.js"></script>
        <script src="./assets/js/auth.js"></script>
        <script src="./assets/js/sidebar.js"></script>
        <script src="./assets/js/footer.js"></script>
        <script src="./assets/js/converter-modal.js"></script>
        <script src="./assets/js/year-calendar.js"></script>
    </body>
</html>
```

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Sự Kiện &amp; Lễ Tết Trong Năm 2026 - Lịch Phong Thủy</title>
        <link rel="icon" type="image/png" href="./assets/favicon/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="./assets/favicon/favicon.svg" />
        <link rel="shortcut icon" href="./assets/favicon/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="./assets/favicon/apple-touch-icon.png" />
        <link rel="manifest" href="./assets/favicon/site.webmanifest" />
        <link rel="stylesheet" href="./assets/fonts/stylesheet.css" />
        <link rel="stylesheet" href="./assets/css/main.css" />
        <script src="./assets/js/script.js"></script>
    </head>

    <body class="festival-body" data-page="festival">
        <!-- 1. Header dùng chung (Đã tắt sticky riêng trên trang Festival qua data-page="festival") -->
        <header id="header" class="header"></header>
        <script>
            load("#header", "./templates/header.html");
        </script>

        <!-- 2. Sidebar dùng chung -->
        <div id="sidebar-root"></div>
        <script>
            load("#sidebar-root", "./templates/sidebar.html");
        </script>

        <!-- 3. Main Bento Grid: Sự Kiện & Lễ Tết -->
        <main id="main" class="main festival-page">
            <div class="container">
                <div id="festival-calendar-root" aria-busy="true"></div>
                <script>
                    load("#festival-calendar-root", "./templates/festival-calendar.html");
                </script>
            </div>
        </main>

        <!-- 4. Footer dùng chung -->
        <footer id="footer" class="footer"></footer>
        <script>
            load("#footer", "./templates/footer.html");
        </script>

        <script src="./assets/js/lunar-engine.js"></script>
        <script src="./assets/js/reminder-engine.js"></script>
        <script src="./assets/js/header.js"></script>
        <script src="./assets/js/auth.js"></script>
        <script src="./assets/js/sidebar.js"></script>
        <script src="./assets/js/footer.js"></script>
        <script src="./assets/js/converter-modal.js"></script>
        <script src="./assets/js/festival-calendar.js"></script>
    </body>
</html>
```
