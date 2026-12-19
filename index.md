# index.html

```html
<!DOCTYPE html>
<html lang="vi">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Lịch Phong Thủy — Lịch Vạn Niên, Bát Tự &amp; Huyền Học</title>

    <meta name="description"
        content="Tra cứu Lịch Âm Dương, Giờ Hoàng Đạo, 24 Tiết Khí, Bát Tự Tử Bình, Kinh Dịch, Tarot và Thần Số Học." />
    <!-- SEO & Social Media Meta Tags (Từ ảnh 1) -->
    <link rel="canonical" href="https://lichphongthuy.vn/" />

    <!-- Open Graph / Social Media -->
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="vi_VN" />
    <meta property="og:site_name" content="Lịch Phong Thủy" />
    <meta property="og:title" content="Lịch Phong Thủy — Lịch Vạn Niên, Bát Tự &amp; Huyền Học" />
    <meta property="og:description"
        content="Tra cứu Lịch Âm Dương, Giờ Hoàng Đạo, 24 Tiết Khí, Bát Tự Tử Bình, Kinh Dịch, Tarot và Thần Số Học." />
    <meta property="og:url" content="https://lichphongthuy.vn/" />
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
                                <strong class="bloc-card__month-vn" id="detail-solar-month-vn">THÁNG MƯỜI HAI</strong>
                                <span class="bloc-card__month-en" id="detail-solar-month-en">December</span>
                                <span class="bloc-card__day-status" id="detail-day-status">Ngày bình thường</span>
                            </div>

                            <div class="bloc-card__date-hero">
                                <button type="button" class="bloc-card__share-btn" id="home-share-btn"
                                    aria-label="Chia sẻ ngày này" title="Sao chép liên kết ngày đang xem">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" aria-hidden="true">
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

                        <figure class="bloc-card__media is-loading" id="bloc-media-box">
                            <a href="./detail.html" class="bloc-card__media-link" id="detail-history-link"
                                title="Xem chi tiết sự kiện và nhân vật lịch sử">
                                <img alt="Sự kiện lịch sử và anh hùng dân tộc trong ngày" class="bloc-card__img"
                                    id="detail-history-img" />
                            </a>

                            <!-- Cụm Overlay Góc Dưới Phải -->
                            <figcaption class="bloc-card__overlay">
                                <div class="bloc-card__event-pills" id="detail-event-pills">
                                    <button type="button" class="bloc-card__event-btn" id="btn-same-day-events"
                                        title="Xem sự kiện lịch sử khác trong cùng ngày" hidden>
                                        <span class="bloc-card__event-dot" aria-hidden="true"></span>
                                        <span id="label-same-day-events">Sự kiện cùng ngày (2)</span>
                                    </button>

                                    <button type="button" class="bloc-card__event-btn bloc-card__event-btn--intl"
                                        id="btn-intl-events" title="Xem sự kiện quốc tế diễn ra cùng ngày" hidden>
                                        <span class="bloc-card__event-dot" aria-hidden="true"></span>
                                        <span id="label-intl-events">Sự kiện quốc tế (1)</span>
                                    </button>
                                </div>

                                <a href="./detail.html" class="bloc-card__caption-btn" id="detail-history-caption"
                                    title="Bấm để xem chi tiết tiểu sử và sự kiện">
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
                                <strong class="bloc-card__lunar-month" id="detail-lunar-month">THÁNG MƯỜI (T)</strong>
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
                                        <img src="./assets/icons/fengshui/hoang-dao.svg" alt="" aria-hidden="true"
                                            class="fengshui-hours__icon" />
                                        <span>Giờ Hoàng Đạo (Tốt)</span>
                                    </h2>
                                    <button type="button" class="fengshui-hours__help has-bento-tooltip"
                                        aria-label="Giải thích cách hiểu Giờ Hoàng Đạo theo từng tuổi">
                                        <span aria-hidden="true">?</span>
                                        <span class="bento-tooltip" role="tooltip">
                                            <strong class="bento-tooltip__title">✦ Giờ Hoàng Đạo tốt cho ai?</strong>
                                            <span class="bento-tooltip__desc">
                                                Đây là khung giờ cát lành chung theo Thiên thời trong ngày. Tuy nhiên,
                                                người có tuổi Lục Xung với Địa Chi giờ đó vẫn nên thận trọng khi làm
                                                việc đại sự. Rê chuột vào từng giờ bên dưới để xem tuổi hợp &amp; tuổi
                                                xung cụ thể.
                                            </span>
                                            <span class="bento-tooltip__tag">Rê chuột từng chip giờ bên dưới</span>
                                        </span>
                                    </button>
                                </div>
                                <div class="fengshui-hours__list fengshui-hours__chips" id="detail-good-hours"
                                    role="group" aria-label="6 khung Giờ Hoàng Đạo trong ngày"></div>
                            </div>

                            <div class="fengshui-hours__box fengshui-hours__box--bad">
                                <div class="fengshui-hours__head">
                                    <h2 class="fengshui-hours__title">
                                        <img src="./assets/icons/fengshui/hac-dao.svg" alt="" aria-hidden="true"
                                            class="fengshui-hours__icon" />
                                        <span>Giờ Hắc Đạo (Xấu)</span>
                                    </h2>
                                    <button type="button" class="fengshui-hours__help has-bento-tooltip"
                                        aria-label="Giải thích cách hiểu Giờ Hắc Đạo theo từng tuổi">
                                        <span aria-hidden="true">?</span>
                                        <span class="bento-tooltip" role="tooltip">
                                            <strong class="bento-tooltip__title">✦ Giờ Hắc Đạo có xấu với mọi
                                                người?</strong>
                                            <span class="bento-tooltip__desc">
                                                Giờ Hắc Đạo mang sát khí chung nên tránh khởi sự việc lớn (động thổ,
                                                khai trương, cưới hỏi). Với việc thường ngày, người có tuổi Tam Hợp
                                                hoặc Lục Hợp với giờ đó vẫn dùng bình thường. Rê chuột từng giờ để kiểm
                                                tra tuổi hợp/xung.
                                            </span>
                                            <span class="bento-tooltip__tag">Rê chuột từng chip giờ bên dưới</span>
                                        </span>
                                    </button>
                                </div>
                                <div class="fengshui-hours__list fengshui-hours__chips" id="detail-bad-hours"
                                    role="group" aria-label="6 khung Giờ Hắc Đạo trong ngày"></div>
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
                                    <strong class="fengshui-card__val" id="detail-star-title">Sao Chủy (Hỏa)</strong>
                                    <span class="fengshui-card__badge fengshui-card__badge--bad" id="detail-star-badge">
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
                                        <span class="fengshui-actions__icon" aria-hidden="true"><i
                                                class="ui-ico ui-ico--check" aria-hidden="true"></i></span>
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
                                        <span class="fengshui-actions__icon" aria-hidden="true"><i
                                                class="ui-ico ui-ico--close" aria-hidden="true"></i></span>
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
                            <button type="button" class="month-cal__nav-btn" id="cal-prev-month"
                                aria-label="Tháng trước" title="Tháng trước">
                                <i class="ui-ico ui-ico--chev-left" aria-hidden="true"></i>
                            </button>

                            <div class="month-cal__controls">
                                <button type="button" class="btn month-cal__today-btn" id="cal-today-btn">
                                    Hôm nay
                                </button>

                                <details class="bento-picker bento-picker--sm js-cal-dropdown" id="cal-month-dropdown">
                                    <summary class="bento-picker__summary" aria-label="Chọn tháng" aria-expanded="false"
                                        aria-controls="cal-month-list">
                                        <span class="bento-picker__summary-text" id="cal-month-label">Tháng 12</span>
                                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true"
                                            class="bento-picker__arrow" />
                                    </summary>
                                    <div class="bento-picker__popover bento-picker__popover--months">
                                        <div class="bento-picker__head">Chọn tháng Dương lịch (1 – 12)</div>
                                        <ul class="bento-picker__grid bento-picker__grid--months" id="cal-month-list"
                                            role="listbox" aria-label="Danh sách tháng"></ul>
                                    </div>
                                </details>

                                <details class="bento-picker bento-picker--sm js-cal-dropdown" id="cal-year-dropdown">
                                    <summary class="bento-picker__summary" aria-label="Chọn năm" aria-expanded="false"
                                        aria-controls="cal-year-list">
                                        <span class="bento-picker__summary-text" id="cal-year-label">Năm 2026</span>
                                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true"
                                            class="bento-picker__arrow" />
                                    </summary>
                                    <div
                                        class="bento-picker__popover bento-picker__popover--years bento-picker__popover--align-right">
                                        <div class="bento-picker__search-wrap">
                                            <input type="search" class="bento-picker__search" id="cal-year-search"
                                                data-picker-search
                                                placeholder="Gõ năm hoặc Can Chi (vd: 1987, Bính Ngọ)..."
                                                aria-label="Tìm nhanh năm theo số hoặc Can Chi" />
                                        </div>
                                        <div class="bento-picker__nav" id="cal-year-nav">
                                            <button type="button" class="bento-picker__step" id="cal-year-prev-range"
                                                aria-label="Lùi 12 năm">
                                                &#10094;
                                            </button>
                                            <span class="bento-picker__range" id="cal-year-range-label">2020 –
                                                2031</span>
                                            <button type="button" class="bento-picker__step" id="cal-year-next-range"
                                                aria-label="Tiến 12 năm">
                                                &#10095;
                                            </button>
                                        </div>
                                        <ul class="bento-picker__grid bento-picker__grid--years" id="cal-year-list"
                                            role="listbox" aria-label="Danh sách năm"></ul>
                                    </div>
                                </details>
                            </div>

                            <button type="button" class="month-cal__nav-btn" id="cal-next-month" aria-label="Tháng sau"
                                title="Tháng sau">
                                <i class="ui-ico ui-ico--chev-right" aria-hidden="true"></i>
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

    <!-- Khung Sticky Ad Rails 2 bên hông (màn hình rộng >= 1440px) -->
    <div id="ad-rails-root"></div>
    <script>
        load("#ad-rails-root", "./templates/ad-rails.html");
    </script>

    <!-- 4. Footer -->
    <footer id="footer" class="footer"></footer>
    <script>
        load("#footer", "./templates/footer.html");
    </script>

    <script src="./assets/js/lunar-engine.js"></script>

    <!-- nháp -->
    <script src="./assets/js/tuvi-engine.js"></script>
    <script src="./assets/js/tuvi-data.js"></script>

    <!-- nháp -->
    <script src="./assets/js/history-engine.js"></script>
    <script src="./assets/js/bento-picker.js"></script>
    <script src="./assets/js/reminder-engine.js"></script>
    <script src="./assets/js/header.js"></script>
    <script src="./assets/js/auth.js"></script>
    <script src="./assets/js/sidebar.js"></script>
    <script src="./assets/js/footer.js"></script>
    <script src="./assets/js/ad-rails.js" defer></script>

    <script src="./assets/js/converter-modal.js"></script>
    <script src="./assets/js/month-calendar.js"></script>

    <script src="./assets/js/tts-reader.js" defer></script>
</body>

</html>
```