## footer.html (375 dòng)

```html
<!-- Tệp templates/footer.html (Nạp vào <footer id="footer" class="footer">) -->
<div class="container">
    <!-- TẦNG 1: THANH BENTO TIỆN ÍCH 12 CỘT (NHẬN LỊCH NGÀY TỐT + ĐỔI NHANH 5 BẢN MỆNH) -->
    <div class="footer__top-tier">
        <!-- Trái: Form nhận bản tin -->
        <section class="footer__top-box footer__top-box--newsletter" aria-labelledby="footer-newsletter-heading">
            <div class="footer__top-head">
                <h2 class="footer__heading" id="footer-newsletter-heading">Nhận Lịch Ngày Tốt &amp; Giờ Hoàng Đạo</h2>
                <p class="footer__sub-desc">
                    Nhận thông báo ngày Rằm, Mùng 1, 24 Tiết khí và khung giờ cát tường đầu mỗi tuần.
                </p>
            </div>

            <form class="footer__form" id="footer-newsletter-form" data-form-type="newsletter" novalidate>
                <label for="footer-email" class="footer__sr-only">Địa chỉ Email của bạn</label>
                <div class="footer__input-group">
                    <input
                        type="email"
                        id="footer-email"
                        name="email"
                        class="footer__input"
                        placeholder="nhap@email.vn"
                        autocomplete="email"
                        required
                        aria-invalid="false"
                        aria-describedby="footer-form-feedback"
                    />
                    <button
                        type="submit"
                        class="btn footer__submit-btn"
                        aria-label="Đăng ký nhận lịch ngày tốt qua Email"
                    >
                        <span>Đăng ký</span>
                    </button>
                </div>
                <p
                    id="footer-form-feedback"
                    class="footer__feedback"
                    role="status"
                    aria-live="polite"
                    aria-atomic="true"
                    hidden
                ></p>
            </form>
        </section>

        <!-- Phải: Đổi nhanh giao diện 5 Bản mệnh Ngũ Hành (Đồng bộ Theme Engine & Header) -->
        <section class="footer__top-box footer__top-box--elements" aria-labelledby="footer-elements-heading">
            <div class="footer__top-head">
                <h2 class="footer__heading" id="footer-elements-heading">Chọn Nhanh Giao Diện Ngũ Hành</h2>
                <p class="footer__sub-desc">Đồng bộ màu sắc toàn trang theo bản mệnh của bạn.</p>
            </div>

            <div class="footer__elements-list" role="group" aria-label="Đổi nhanh bản mệnh giao diện">
                <button
                    type="button"
                    class="footer__element-dot has-el-icon-hover"
                    data-quick-theme="metal"
                    aria-pressed="false"
                    title="Giao diện Mệnh Kim (Vàng kim)"
                >
                    <img
                        src="./assets/icons/metal.svg"
                        alt=""
                        aria-hidden="true"
                        class="footer__element-icon el-icon"
                        data-element="metal"
                        data-element-anim="hover"
                    />
                    <span>Kim</span>
                </button>
                <button
                    type="button"
                    class="footer__element-dot has-el-icon-hover"
                    data-quick-theme="wood"
                    aria-pressed="false"
                    title="Giao diện Mệnh Mộc (Xanh lục bảo)"
                >
                    <img
                        src="./assets/icons/wood.svg"
                        alt=""
                        aria-hidden="true"
                        class="footer__element-icon el-icon"
                        data-element="wood"
                        data-element-anim="hover"
                    />
                    <span>Mộc</span>
                </button>
                <button
                    type="button"
                    class="footer__element-dot has-el-icon-hover"
                    data-quick-theme="water"
                    aria-pressed="false"
                    title="Giao diện Mệnh Thủy (Xanh đại dương)"
                >
                    <img
                        src="./assets/icons/water.svg"
                        alt=""
                        aria-hidden="true"
                        class="footer__element-icon el-icon"
                        data-element="water"
                        data-element-anim="hover"
                    />
                    <span>Thủy</span>
                </button>
                <button
                    type="button"
                    class="footer__element-dot has-el-icon-hover"
                    data-quick-theme="fire"
                    aria-pressed="false"
                    title="Giao diện Mệnh Hỏa (Đỏ chu sa)"
                >
                    <img
                        src="./assets/icons/fire.svg"
                        alt=""
                        aria-hidden="true"
                        class="footer__element-icon el-icon"
                        data-element="fire"
                        data-element-anim="hover"
                    />
                    <span>Hỏa</span>
                </button>
                <button
                    type="button"
                    class="footer__element-dot has-el-icon-hover is-active"
                    data-quick-theme="earth"
                    aria-pressed="true"
                    title="Giao diện Mệnh Thổ (Cam đất)"
                >
                    <img
                        src="./assets/icons/earth.svg"
                        alt=""
                        aria-hidden="true"
                        class="footer__element-icon el-icon"
                        data-element="earth"
                        data-element-anim="hover"
                    />
                    <span>Thổ</span>
                </button>
            </div>
        </section>
    </div>

    <!-- TẦNG 2: BENTO CHÍNH TỶ LỆ 4 - 8 (THƯƠNG HIỆU + SITEMAP 3 CỘT ĐẦY ĐỦ) -->
    <div class="row footer__bento-row">
        <!-- BENTO TRÁI (4 CỘT): THƯƠNG HIỆU DÙNG ĐÚNG LOGO CỦA DỰ ÁN -->
        <div class="col-4 col-lg-12">
            <section
                class="footer__card footer__card--brand"
                aria-label="Thông tin nền tảng Lịch Phong Thủy"
                itemscope
                itemtype="https://schema.org/Organization"
            >
                <meta itemprop="url" content="https://lichphongthuy.vn" />

                <div class="footer__brand-top">
                    <a href="./index.html" class="footer__logo-link" title="Về trang chủ Lịch Phong Thủy">
                        <img
                            src="./assets/icons/logo.svg"
                            alt="Logo Lịch Phong Thủy"
                            class="footer__logo-img"
                            itemprop="logo"
                            loading="lazy"
                        />
                        <span class="footer__brand-name" itemprop="name">Lịch Phong Thủy</span>
                    </a>

                    <p class="footer__desc" itemprop="description">
                        Nền tảng tra cứu <strong>Lịch Vạn Niên</strong>, Can Chi, 24 Tiết Khí, Bát Tự Tử Bình và ứng
                        dụng <strong>Ngũ Hành</strong> trên giao diện Bento trực quan.
                    </p>
                </div>

                <div class="footer__brand-bottom">
                    <button
                        type="button"
                        class="btn footer__converter-btn"
                        data-footer-action="open-converter"
                        aria-haspopup="dialog"
                        aria-controls="converter-modal"
                        title="Mở hộp thoại quy đổi ngày Âm ⇄ Dương"
                    >
                        <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="icon" />
                        <span>Đổi Ngày Âm &#8644; Dương Nhanh</span>
                    </button>

                    <address
                        class="footer__contact"
                        itemprop="address"
                        itemscope
                        itemtype="https://schema.org/PostalAddress"
                    >
                        <span class="footer__contact-item">
                            <img
                                src="./assets/icons/weather/location-pin.svg"
                                alt=""
                                aria-hidden="true"
                                class="footer__contact-icon"
                            />
                            <span>
                                <span itemprop="addressLocality">TP. Hồ Chí Minh</span>,
                                <span itemprop="addressCountry">Việt Nam</span>
                            </span>
                        </span>

                        <a
                            href="mailto:lienhe@lichphongthuy.vn"
                            class="footer__contact-link"
                            itemprop="email"
                            title="Gửi email liên hệ hợp tác"
                        >
                            lienhe@lichphongthuy.vn
                        </a>
                    </address>

                    <div class="footer__social">
                        <span class="footer__social-label">Kết nối &amp; Tham khảo:</span>
                        <ul class="footer__social-list">
                            <li>
                                <a
                                    href="https://github.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    itemprop="sameAs"
                                    class="footer__social-link"
                                    aria-label="Xem mã nguồn dự án trên GitHub (Mở trong tab mới)"
                                    title="GitHub (Mở trong tab mới)"
                                >
                                    <img
                                        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='%23000'%3E%3Cpath d='M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z'/%3E%3C%2Fsvg%3E"
                                        alt=""
                                        aria-hidden="true"
                                        class="icon"
                                        style="width: 1.8rem; height: 1.8rem"
                                    />
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://vi.wikipedia.org/wiki/%C3%82m_l%E1%BB%8Bch"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="footer__social-link"
                                    aria-label="Tài liệu tham khảo Âm lịch trên Wikipedia (Mở trong tab mới)"
                                    title="Tài liệu Âm lịch Wikipedia (Mở trong tab mới)"
                                >
                                    <img
                                        src="./assets/icons/global.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="icon"
                                        style="width: 1.8rem; height: 1.8rem"
                                    />
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>

        <!-- BENTO PHẢI (8 CỘT): SITEMAP 3 CỘT ĐỒNG ĐỀU PHỦ ĐỦ MỌI TRANG & 10 TIỆN ÍCH -->
        <div class="col-8 col-lg-12">
            <div class="footer__card footer__card--links">
                <nav class="footer__nav" aria-label="Tra cứu Lịch và Thời gian">
                    <h2 class="footer__heading">Lịch &amp; Thời Gian</h2>
                    <ul class="footer__list">
                        <li class="footer__item">
                            <a href="./index.html#month-cal-section" class="footer__link">
                                Lịch Tháng &amp; Hoàng Đạo
                            </a>
                        </li>
                        <li class="footer__item">
                            <a href="./day.html" class="footer__link">
                                Chi Tiết Ngày (<abbr title="Âm lịch">ÂL</abbr> / <abbr title="Dương lịch">DL</abbr>)
                            </a>
                        </li>
                        <li class="footer__item">
                            <a href="./clock.html" class="footer__link">Đồng Hồ &amp; 12 Canh Giờ</a>
                        </li>
                        <li class="footer__item">
                            <a href="./week.html" class="footer__link">Lịch Tuần Phong Thủy</a>
                        </li>
                        <li class="footer__item">
                            <a href="./year.html" class="footer__link">Lịch Năm 12 Tháng</a>
                        </li>
                        <li class="footer__item">
                            <a href="./festival.html" class="footer__link">Sự Kiện &amp; Lễ Tết</a>
                        </li>
                    </ul>
                </nav>

                <nav class="footer__nav" aria-label="Huyền học và Bát Tự">
                    <h2 class="footer__heading">Huyền Học &amp; Mệnh Lý</h2>
                    <ul class="footer__list">
                        <li class="footer__item">
                            <a href="./bazi.html" class="footer__link">Lập Lá Số Bát Tự Tử Bình</a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#divination/iching" class="footer__link">
                                Gieo Quẻ Kinh Dịch (64 Quẻ)
                            </a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#divination/tarot" class="footer__link">Rút Bài Tarot (78 Lá)</a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#numerology" class="footer__link">Thần Số Học Pythagoras</a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#horoscope" class="footer__link">12 Cung Hoàng Đạo</a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#fengshui" class="footer__link">Từ Điển Cổ Học &amp; Nạp Âm</a>
                        </li>
                    </ul>
                </nav>

                <nav class="footer__nav" aria-label="Tiện ích Vạn Niên">
                    <h2 class="footer__heading">Tiện Ích Vạn Niên</h2>
                    <ul class="footer__list">
                        <li class="footer__item">
                            <a href="./utilities.html#converter" class="footer__link">Quy Đổi Ngày Âm &#8644; Dương</a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#solarterm" class="footer__link">Tra Cứu 24 Tiết Khí</a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#clock" class="footer__link">Bấm Giờ, Hẹn Giờ &amp; Báo Thức</a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#datediff" class="footer__link">
                                Tính Khoảng Cách &amp; Cộng Ngày
                            </a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#biorhythm" class="footer__link">Biểu Đồ Nhịp Sinh Học</a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#history" class="footer__link">Ngày Này Năm Xưa</a>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    </div>

    <!-- THANH ĐÁY BENTO BAR: BẢN QUYỀN & NÚT LÊN ĐẦU TRANG -->
    <div class="footer__bottom-bar">
        <p class="footer__copyright">
            &copy; <time datetime="2026" id="footer-year">2026</time> <strong>Lịch Phong Thủy</strong>. Mọi thông tin
            Can Chi, Giờ Hoàng Đạo và Huyền học mang tính chất tham khảo, chiêm nghiệm văn hóa.
        </p>

        <button
            type="button"
            class="footer__top-btn"
            data-footer-action="scroll-top"
            aria-label="Cuộn mượt lên đầu trang"
            title="Lên đầu trang"
        >
            <span>Đầu trang</span>
            <img
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='18 15 12 9 6 15'/%3E%3C%2Fsvg%3E"
                alt=""
                aria-hidden="true"
                class="icon"
                style="width: 1.6rem; height: 1.6rem"
            />
        </button>
    </div>
</div>
```

## header.html (704 dòng)

```html
<!-- templates/header.html -->
<div class="header__container container">
    <div class="header__left">
        <div class="header__logo logo">
            <a href="./index.html" class="header__logo-link" aria-label="Lịch Phong Thủy - Trang chủ"
                title="Về trang chủ Lịch Phong Thủy">
                <img src="./assets/icons/logo.svg" alt="Lịch Phong Thủy - Trang chủ" class="header__logo-img" />
            </a>
        </div>

        <div class="header__widget">
            <button type="button" class="header__widget-btn" id="widget-trigger-btn"
                aria-label="Mở tiện ích đổi ngày Âm Dương nhanh" aria-haspopup="dialog" aria-expanded="false"
                aria-controls="converter-modal" title="Mở hộp thoại quy đổi ngày Âm ⇄ Dương">
                <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="header__widget-icon icon" />
                <span class="header__widget-label">Đổi Âm/Dương</span>
            </button>
        </div>
    </div>

    <div class="header__right">
        <div class="header__datetime-wrapper" id="header-datetime-pill" role="group"
            aria-label="Thời gian và thời tiết hiện tại">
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
                    <summary class="header__weather-summary" id="header-weather-trigger"
                        aria-label="Xem dự báo thời tiết, tia UV và chất lượng không khí" aria-expanded="false"
                        aria-controls="header-weather-popover" title="Dự báo thời tiết, UV &amp; AQI hôm nay">
                        <span class="header__weather-icon-wrap">
                            <img src="./assets/icons/weather/wx-partly-cloudy.svg" alt="" aria-hidden="true"
                                class="header__weather-icon" id="header-weather-icon" />
                            <span class="header__weather-dot" id="header-weather-dot" aria-hidden="true" hidden></span>
                        </span>
                        <span class="header__weather-temp" id="header-weather-temp">--°</span>
                    </summary>

                    <div class="header__weather-popover" id="header-weather-popover" role="region"
                        aria-label="Chi tiết thời tiết, tia UV và chất lượng không khí">
                        <header class="header__weather-head">
                            <div class="header__weather-place">
                                <strong class="header__weather-city" id="header-weather-city">TP. Hồ Chí Minh</strong>
                                <span class="header__weather-desc" id="header-weather-desc">Đang cập nhật thời
                                    tiết...</span>
                            </div>
                            <button type="button" class="header__weather-gps-btn" id="header-weather-gps-btn"
                                title="Định vị thời tiết tại vị trí hiện tại">
                                <span>Vị trí tôi</span>
                            </button>
                        </header>

                        <div class="header__weather-hero">
                            <div class="header__weather-hero-main">
                                <img src="./assets/icons/weather/wx-partly-cloudy.svg" alt="" aria-hidden="true"
                                    class="header__weather-hero-icon" id="header-weather-hero-icon" />
                                <div>
                                    <strong class="header__weather-hero-temp"
                                        id="header-weather-hero-temp">--°C</strong>
                                    <span class="header__weather-feels" id="header-weather-feels">Cảm nhận: --°C</span>
                                </div>
                            </div>
                            <span class="header__weather-status-pill" id="header-weather-status-pill">Đang tải</span>
                        </div>

                        <div class="header__weather-metrics">
                            <div class="header__weather-metric">
                                <span class="header__weather-metric-head">
                                    <img src="./assets/icons/weather/wx-metric-rain.svg" data-fallback="term-rain.svg"
                                        alt="" aria-hidden="true" class="header__weather-metric-icon" />
                                    <span>Khả năng mưa</span>
                                </span>
                                <strong id="header-weather-rain">--%</strong>
                            </div>
                            <div class="header__weather-metric">
                                <span class="header__weather-metric-head">
                                    <img src="./assets/icons/weather/wx-metric-uv.svg"
                                        data-fallback="term-summer-sun.svg" alt="" aria-hidden="true"
                                        class="header__weather-metric-icon" />
                                    <span>Chỉ số UV</span>
                                </span>
                                <strong id="header-weather-uv">--</strong>
                            </div>
                            <div class="header__weather-metric">
                                <span class="header__weather-metric-head">
                                    <img src="./assets/icons/weather/wx-metric-aqi.svg"
                                        data-fallback="term-autumn-cool.svg" alt="" aria-hidden="true"
                                        class="header__weather-metric-icon" />
                                    <span>AQI / PM2.5</span>
                                </span>
                                <strong id="header-weather-aqi">--</strong>
                            </div>
                            <div class="header__weather-metric">
                                <span class="header__weather-metric-head">
                                    <img src="./assets/icons/weather/wx-metric-wind.svg"
                                        data-fallback="term-autumn-wind.svg" alt="" aria-hidden="true"
                                        class="header__weather-metric-icon" />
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
                                <img src="./assets/icons/search.svg" alt="" aria-hidden="true"
                                    class="header__weather-search-icon" />
                                <label for="header-weather-search-input" class="clock-page__sr-only">
                                    Tìm kiếm thành phố trên toàn thế giới
                                </label>
                                <input type="search" id="header-weather-search-input"
                                    class="header__weather-search-input"
                                    placeholder="Tìm thành phố bất kỳ (VD: Huế, Tokyo, Paris)..." autocomplete="off"
                                    spellcheck="false" />
                                <ul class="header__weather-search-results" id="header-weather-search-results"
                                    role="listbox" aria-label="Gợi ý thành phố" hidden></ul>
                            </div>

                            <div class="segmented-control segmented-control--sm segmented-control--pill header__weather-region-tabs"
                                id="header-weather-region-tabs" role="tablist" aria-label="Chọn khu vực thành phố"
                                style="--seg-count: 2; --seg-index: 0">
                                <button type="button" role="tab" class="segmented-control__item is-active"
                                    data-wx-region="vn" aria-selected="true">
                                    <span>Việt Nam</span>
                                </button>
                                <button type="button" role="tab" class="segmented-control__item" data-wx-region="intl"
                                    aria-selected="false">
                                    <span>Quốc tế</span>
                                </button>
                            </div>

                            <div class="header__weather-cities" id="header-weather-cities" role="group"
                                aria-label="Chọn nhanh thành phố"></div>
                        </div>

                        <footer class="header__weather-foot">
                            <span id="header-weather-updated">Nguồn: Open-Meteo (CC BY 4.0)</span>
                            <button type="button" class="header__weather-refresh" id="header-weather-refresh-btn"
                                title="Làm mới dữ liệu thời tiết">
                                Làm mới &#8635;
                            </button>
                        </footer>
                    </div>
                </details>

                <!-- Tầng 3: Micro-toast cảnh báo chủ động (chỉ hiện 1 lần/phiên khi gặp mưa to, UV cao hoặc AQI xấu) -->
                <div class="header__weather-toast" id="header-weather-toast" role="status" aria-live="polite" hidden>
                    <button type="button" class="header__weather-toast-body" id="header-weather-toast-open">
                        <span class="header__weather-toast-dot" aria-hidden="true"></span>
                        <span class="header__weather-toast-text" id="header-weather-toast-text"></span>
                    </button>
                    <button type="button" class="header__weather-toast-close" id="header-weather-toast-close"
                        aria-label="Đóng thông báo thời tiết">
                        &#10005;
                    </button>
                </div>
            </div>
        </div>

        <!-- 0. Nút Tìm kiếm nhanh (Ctrl + K) -->
        <button type="button" class="header__search-btn" id="header-search-trigger"
            aria-label="Mở tìm kiếm nhanh (Ctrl + K)" aria-haspopup="dialog" aria-expanded="false"
            aria-controls="quick-search-modal" title="Tìm kiếm nhanh ngày, lễ Tết, tiết khí, tiện ích (Ctrl + K)">
            <img src="./assets/icons/search.svg" alt="Tìm kiếm nhanh lễ tết, tiết khí và tiện ích..." aria-hidden="true"
                class="header__search-icon icon" />
            <circle cx="11" cy="11" r="7.5"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <kbd class="header__search-kbd" aria-hidden="true">Ctrl K</kbd>
        </button>

        <!-- 1. Dropdown Ngôn ngữ -->
        <div class="header__lang-group">
            <details class="header__lang-details js-header-dropdown" id="header-lang-dropdown">
                <summary class="header__lang-summary" aria-label="Chọn ngôn ngữ, hiện tại là Tiếng Việt"
                    aria-expanded="false" aria-controls="header-lang-list" title="Chuyển đổi ngôn ngữ hiển thị">
                    <img src="./assets/icons/global.svg" alt="" aria-hidden="true" class="header__lang-icon icon" />
                    <span class="header__lang-current" id="header-lang-current">VN</span>
                    <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true"
                        class="header__lang-arrow icon" />
                </summary>
                <ul class="header__lang-list" id="header-lang-list" role="menu">
                    <li class="header__lang-item" role="none">
                        <a href="#!" role="menuitem" lang="vi" data-lang="vi" aria-current="true"
                            class="header__lang-link header__lang-link--active" title="Hiển thị Tiếng Việt">VN</a>
                    </li>
                    <li class="header__lang-item" role="none">
                        <a href="#!" role="menuitem" lang="en" data-lang="en" class="header__lang-link"
                            title="Switch to English">EN</a>
                    </li>
                    <li class="header__lang-item" role="none">
                        <a href="#!" role="menuitem" lang="ja" data-lang="ja" class="header__lang-link"
                            title="日本語に切り替え">JP</a>
                    </li>
                </ul>
            </details>
        </div>

        <!-- 2. Dropdown Theme Ngũ Hành -->
        <div class="header__theme-group">
            <details class="header__theme-details js-header-dropdown" id="header-theme-dropdown">
                <summary class="header__theme-summary" aria-label="Chọn giao diện Ngũ hành" aria-expanded="false"
                    aria-controls="header-theme-list" title="Đổi giao diện theo 5 bản mệnh Ngũ Hành">
                    <img src="./assets/icons/theme.svg" alt="" aria-hidden="true" class="header__theme-icon icon" />
                </summary>
                <ul class="header__theme-list" id="header-theme-list">
                    <li class="header__theme-item">
                        <button type="button" data-theme="earth" aria-pressed="true"
                            class="btn header__theme-btn has-el-icon-hover is-active" title="Giao diện Mệnh Thổ">
                            <img src="./assets/icons/earth.svg" alt="" aria-hidden="true"
                                class="header__theme-icon el-icon" data-element="earth" data-element-anim="hover" />
                            <span>Thổ</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button type="button" data-theme="fire" aria-pressed="false"
                            class="btn header__theme-btn has-el-icon-hover" title="Giao diện Mệnh Hỏa">
                            <img src="./assets/icons/fire.svg" alt="" aria-hidden="true"
                                class="header__theme-icon el-icon" data-element="fire" data-element-anim="hover" />
                            <span>Hoả</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button type="button" data-theme="metal" aria-pressed="false"
                            class="btn header__theme-btn has-el-icon-hover" title="Giao diện Mệnh Kim">
                            <img src="./assets/icons/metal.svg" alt="" aria-hidden="true"
                                class="header__theme-icon el-icon" data-element="metal" data-element-anim="hover" />
                            <span>Kim</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button type="button" data-theme="water" aria-pressed="false"
                            class="btn header__theme-btn has-el-icon-hover" title="Giao diện Mệnh Thủy">
                            <img src="./assets/icons/water.svg" alt="" aria-hidden="true"
                                class="header__theme-icon el-icon" data-element="water" data-element-anim="hover" />
                            <span>Thuỷ</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button type="button" data-theme="wood" aria-pressed="false"
                            class="btn header__theme-btn has-el-icon-hover" title="Giao diện Mệnh Mộc">
                            <img src="./assets/icons/wood.svg" alt="" aria-hidden="true"
                                class="header__theme-icon el-icon" data-element="wood" data-element-anim="hover" />
                            <span>Mộc</span>
                        </button>
                    </li>
                </ul>
            </details>
        </div>

        <!-- 3. Chuông Thông Báo Thời Vận, Ăn Chay & Nhắc Trước (T-1 / T-0) -->
        <div class="header__notif-group" id="header-notif-root" data-has-unread="false">
            <details class="header__notif-details js-header-dropdown" id="header-notif-dropdown">
                <summary class="header__notif-summary" id="header-notif-trigger"
                    aria-label="Thông báo thời vận và lịch ăn chay" aria-controls="header-notif-popover"
                    title="Nhắc nhở Bản mệnh, Giờ tốt xấu &amp; Lịch ăn chay">
                    <svg class="header__notif-icon" width="20" height="20" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                        aria-hidden="true">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                    </svg>
                    <span class="header__notif-badge" id="header-notif-badge" hidden>0</span>
                </summary>

                <div class="header__notif-popover" id="header-notif-popover" role="region"
                    aria-label="Danh sách nhắc nhở bản mệnh và ăn chay">
                    <header class="header__notif-head">
                        <div class="header__notif-title-wrap">
                            <strong class="header__notif-title">Trợ lý Bản mệnh</strong>
                            <span class="header__notif-sub" id="header-notif-summary-text">
                                Hôm nay &amp; Nhắc trước ngày mai
                            </span>
                        </div>
                        <a href="./profile.html#vegan" class="header__notif-settings"
                            title="Tùy chỉnh lịch ăn chay và mốc giờ nhắc">
                            Cài đặt
                        </a>
                    </header>

                    <ul class="header__notif-list" id="header-notif-list" aria-live="polite">
                        <li class="header__notif-empty">Đang đồng bộ thời vận &amp; lịch ăn chay...</li>
                    </ul>

                    <footer class="header__notif-foot" id="header-notif-foot">
                        <div class="header__notif-actions">
                            <button type="button" class="header__notif-action-btn" data-notif-action="snooze-30"
                                title="Hoãn thông báo 30 phút">
                                Hoãn 30p
                            </button>
                            <button type="button" class="header__notif-action-btn header__notif-action-btn--primary"
                                data-notif-action="mark-done" title="Đánh dấu đã ghi nhớ hôm nay">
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
                <a href="./sign-up.html" class="btn header__auth-register" data-auth-link="signup"
                    title="Tạo tài khoản mới miễn phí">
                    Đăng ký
                </a>
                <a href="./sign-in.html" class="btn btn--login header__auth-btn" data-auth-link="signin"
                    title="Đăng nhập vào tài khoản Lịch Phong Thủy">
                    Đăng nhập
                </a>
            </div>

            <!-- 3B. Trạng thái ĐÃ đăng nhập + Toggle Profile Dropdown (ẩn bằng hidden khi ở chế độ khách) -->
            <details class="header__profile-details js-header-dropdown" id="header-auth-profile" itemscope
                itemtype="https://schema.org/Person" hidden>
                <summary class="header__profile-summary" id="header-profile-trigger"
                    aria-label="Mở menu tài khoản cá nhân" aria-expanded="false" aria-controls="header-profile-popover"
                    title="Tài khoản cá nhân &amp; Cài đặt bản mệnh">
                    <span class="header__profile-avatar" id="header-profile-avatar" aria-hidden="true">TV</span>
                    <span class="header__profile-meta d-md-none">
                        <strong class="header__profile-name" id="header-profile-name" itemprop="name">Thành
                            viên</strong>
                        <small class="header__profile-element" id="header-profile-element">Hành Thổ</small>
                    </span>
                    <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true"
                        class="header__profile-arrow icon" />
                </summary>

                <div class="header__profile-popover" id="header-profile-popover" role="region"
                    aria-label="Bảng điều khiển tài khoản cá nhân">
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
                            <a href="./profile.html" role="menuitem" class="header__profile-link"
                                title="Quản lý thông tin tài khoản, người thân và mật khẩu">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="12" cy="7" r="4"></circle>
                                </svg>
                                <span>Hồ sơ &amp; Bản mệnh của tôi</span>
                            </a>
                        </li>
                        <li role="none">
                            <a href="./profile.html#family" role="menuitem" class="header__profile-link"
                                title="Quản lý danh sách ngày sinh người thân">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="9" cy="7" r="4"></circle>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                </svg>
                                <span>Danh sách Người thân</span>
                            </a>
                        </li>
                        <li role="none">
                            <a href="./bazi.html" role="menuitem" class="header__profile-link"
                                id="header-profile-bazi-link" title="Mở nhanh Lá số Bát Tự theo ngày sinh đã lưu">
                                <img src="./assets/icons/ying-yang-2.svg" alt="" aria-hidden="true" class="icon" />
                                <span>Lá số Bát Tự của tôi</span>
                            </a>
                        </li>
                        <li role="none">
                            <button type="button" role="menuitem" class="header__profile-link"
                                data-auth-action="open-converter" aria-controls="converter-modal"
                                title="Mở nhanh hộp thoại Đổi ngày Âm Dương">
                                <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="icon" />
                                <span>Đổi Ngày Âm &#8644; Dương</span>
                            </button>
                        </li>
                    </ul>

                    <div class="header__profile-foot">
                        <button type="button" class="header__profile-logout" data-auth-action="logout"
                            title="Đăng xuất khỏi phiên làm việc hiện tại">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
        <button type="button" class="header__burger" id="burger-btn" aria-label="Mở danh mục Xem Ngày Tốt"
            aria-expanded="false" aria-controls="calendar-sidebar" title="Mở menu điều hướng">
            <span class="header__burger-bar" aria-hidden="true"></span>
            <span class="header__burger-bar" aria-hidden="true"></span>
            <span class="header__burger-bar" aria-hidden="true"></span>
        </button>
    </div>
</div>

<!-- ==================== MODAL BENTO ĐỔI NGÀY ÂM - DƯƠNG (GIỮ NGUYÊN ĐẦY ĐỦ + ĐÃ VÁ A11Y) ==================== -->
<div class="converter-modal" id="converter-modal" role="dialog" aria-modal="true"
    aria-labelledby="converter-modal-title" hidden>
    <div class="converter-modal__backdrop" id="converter-modal-backdrop" aria-hidden="true"></div>

    <div class="converter-modal__dialog" role="document">
        <header class="converter-modal__header">
            <div class="converter-modal__title-wrap">
                <span class="converter-modal__badge">
                    <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true"
                        class="converter-modal__badge-icon" />
                    <span>Tiện ích Vạn Niên</span>
                </span>
                <h2 class="converter-modal__title" id="converter-modal-title">Đổi Ngày Âm &#8644; Dương</h2>
            </div>

            <div class="converter-modal__tabs" role="tablist" aria-label="Chọn chiều quy đổi lịch">
                <button type="button" role="tab" aria-selected="true" class="converter-modal__tab is-active"
                    data-convert-mode="solar2lunar" id="tab-solar2lunar">
                    Dương lịch &#8594; Âm lịch
                </button>
                <button type="button" role="tab" aria-selected="false" class="converter-modal__tab"
                    data-convert-mode="lunar2solar" id="tab-lunar2solar">
                    Âm lịch &#8594; Dương lịch
                </button>
            </div>

            <button type="button" class="converter-modal__close-btn" id="converter-modal-close"
                aria-label="Đóng hộp thoại đổi ngày" title="Đóng (Esc)">
                &#10005;
            </button>
        </header>

        <div class="converter-modal__control-bar">
            <div class="converter-modal__pickers">
                <div class="converter-modal__field">
                    <span class="converter-modal__label" id="conv-day-label">Ngày Dương</span>
                    <details class="converter-modal__dropdown js-cal-dropdown" id="conv-day-dropdown">
                        <summary class="converter-modal__summary" aria-label="Chọn ngày" aria-expanded="false"
                            aria-controls="conv-day-list">
                            <span class="converter-modal__summary-main">
                                <img src="./assets/icons/calendar.svg" alt="" aria-hidden="true"
                                    class="converter-modal__summary-icon icon" />
                                <span id="conv-day-text">Ngày 07</span>
                            </span>
                            <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true"
                                class="converter-modal__arrow icon" />
                        </summary>
                        <div class="converter-modal__popover converter-modal__popover--day">
                            <div class="converter-modal__popover-head">Chọn ngày trong tháng</div>
                            <ul class="converter-modal__grid-options converter-modal__grid-options--days"
                                id="conv-day-list" role="listbox"></ul>
                        </div>
                    </details>
                </div>

                <div class="converter-modal__field">
                    <span class="converter-modal__label" id="conv-month-label">Tháng Dương</span>
                    <details class="converter-modal__dropdown js-cal-dropdown" id="conv-month-dropdown">
                        <summary class="converter-modal__summary" aria-label="Chọn tháng" aria-expanded="false"
                            aria-controls="conv-month-list">
                            <span class="converter-modal__summary-main">
                                <img src="./assets/icons/calendarCheck.svg" alt="" aria-hidden="true"
                                    class="converter-modal__summary-icon icon" />
                                <span id="conv-month-text">Tháng 11</span>
                            </span>
                            <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true"
                                class="converter-modal__arrow icon" />
                        </summary>
                        <div class="converter-modal__popover converter-modal__popover--month">
                            <div class="converter-modal__popover-head">Chọn tháng (1 - 12)</div>
                            <ul class="converter-modal__grid-options converter-modal__grid-options--months"
                                id="conv-month-list" role="listbox"></ul>
                        </div>
                    </details>
                </div>

                <div class="converter-modal__field">
                    <span class="converter-modal__label" id="conv-year-label">Năm tra cứu</span>
                    <details class="converter-modal__dropdown js-cal-dropdown" id="conv-year-dropdown">
                        <summary class="converter-modal__summary" aria-label="Chọn năm" aria-expanded="false"
                            aria-controls="conv-year-list">
                            <span class="converter-modal__summary-main">
                                <img src="./assets/icons/clock.svg" alt="" aria-hidden="true"
                                    class="converter-modal__summary-icon icon" />
                                <span id="conv-year-text">Năm 2026</span>
                            </span>
                            <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true"
                                class="converter-modal__arrow icon" />
                        </summary>
                        <div class="converter-modal__popover converter-modal__popover--year">
                            <div class="converter-modal__year-nav">
                                <button type="button" class="converter-modal__year-step" id="conv-year-prev-range"
                                    aria-label="Lùi 12 năm" title="Lùi 12 năm">
                                    &#10094;
                                </button>
                                <span class="converter-modal__year-range-label" id="conv-year-range-label">2020 -
                                    2031</span>
                                <button type="button" class="converter-modal__year-step" id="conv-year-next-range"
                                    aria-label="Tiến 12 năm" title="Tiến 12 năm">
                                    &#10095;
                                </button>
                            </div>
                            <ul class="converter-modal__grid-options converter-modal__grid-options--years"
                                id="conv-year-list" role="listbox"></ul>
                        </div>
                    </details>
                </div>

                <div class="converter-modal__field" id="conv-leap-field">
                    <span class="converter-modal__label" id="conv-leap-label">Chế độ tháng Âm</span>
                    <button type="button" class="converter-modal__leap-toggle is-disabled" id="conv-leap-toggle-btn"
                        aria-pressed="false" title="Chỉ dùng khi đổi từ Âm lịch sang Dương lịch">
                        <input type="checkbox" id="conv-leap-checkbox" class="converter-modal__checkbox" tabindex="-1"
                            aria-hidden="true" />
                        <span class="converter-modal__leap-text" id="conv-leap-status-text">Tự động (Tháng
                            thường)</span>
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
                    <span class="converter-modal__date-sub" id="conv-res-solar-full">Tháng Mười Một (November) • Năm
                        2026</span>
                    <img src="./assets/icons/calendar.svg" alt="" aria-hidden="true"
                        class="converter-modal__date-watermark" />
                </article>

                <button type="button" class="converter-modal__swap-btn" id="conv-swap-direction-btn"
                    title="Đảo chiều quy đổi Âm ⇄ Dương" aria-label="Đảo chiều quy đổi Âm Dương">
                    &#8644;
                </button>

                <article class="converter-modal__date-card converter-modal__date-card--lunar">
                    <div class="converter-modal__date-top">
                        <span class="converter-modal__date-tag" id="conv-res-lunar-tag">Âm lịch • Tháng Đủ</span>
                        <span class="converter-modal__date-badge converter-modal__date-badge--primary"
                            id="conv-res-year-canchi">Năm Bính Ngọ</span>
                    </div>
                    <strong class="converter-modal__date-num" id="conv-res-lunar">29/09/2026</strong>
                    <span class="converter-modal__date-sub" id="conv-res-year-napam">Mệnh năm: Thiên Hà Thủy</span>
                    <img src="./assets/icons/zodiac/horse.svg" alt="" aria-hidden="true"
                        class="converter-modal__date-zodiac" id="conv-res-year-zodiac" />
                </article>
            </div>

            <div class="converter-modal__stats-grid">
                <article class="converter-modal__stat-card">
                    <div class="converter-modal__stat-icon-box">
                        <img src="./assets/icons/zodiac/rooster.svg" alt="" aria-hidden="true"
                            class="converter-modal__stat-zodiac" id="conv-icon-day-zodiac" />
                    </div>
                    <div class="converter-modal__stat-content">
                        <span class="converter-modal__stat-label">Can chi ngày</span>
                        <strong class="converter-modal__stat-value" id="conv-res-day-canchi">Ất Dậu</strong>
                        <span class="converter-modal__stat-sub" id="conv-res-day-status-sub">Ngày Hoàng Đạo</span>
                    </div>
                    <img src="./assets/icons/zodiac/rooster.svg" alt="" aria-hidden="true"
                        class="converter-modal__stat-bg-zodiac" id="conv-bg-day-zodiac" />
                </article>

                <article class="converter-modal__stat-card">
                    <div class="converter-modal__stat-icon-box">
                        <img src="./assets/icons/zodiac/dog.svg" alt="" aria-hidden="true"
                            class="converter-modal__stat-zodiac" id="conv-icon-month-zodiac" />
                    </div>
                    <div class="converter-modal__stat-content">
                        <span class="converter-modal__stat-label">Can chi tháng</span>
                        <strong class="converter-modal__stat-value" id="conv-res-month-canchi">Mậu Tuất</strong>
                        <span class="converter-modal__stat-sub" id="conv-res-month-lunar-sub">Tháng Chín (Đủ)</span>
                    </div>
                    <img src="./assets/icons/zodiac/dog.svg" alt="" aria-hidden="true"
                        class="converter-modal__stat-bg-zodiac" id="conv-bg-month-zodiac" />
                </article>

                <article class="converter-modal__stat-card">
                    <div class="converter-modal__stat-icon-box converter-modal__stat-icon-box--element">
                        <img src="./assets/icons/water.svg" alt="" aria-hidden="true"
                            class="converter-modal__stat-element-icon" id="conv-icon-element" />
                    </div>
                    <div class="converter-modal__stat-content">
                        <span class="converter-modal__stat-label">Mệnh ngày (Nạp âm)</span>
                        <strong class="converter-modal__stat-value" id="conv-res-napam">Tuyền Trung Thủy</strong>
                        <span class="converter-modal__stat-sub" id="conv-res-element-sub">Hành Thủy • Linh hoạt</span>
                    </div>
                </article>

                <article class="converter-modal__stat-card">
                    <div class="converter-modal__stat-icon-box">
                        <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true"
                            class="converter-modal__stat-element-icon" />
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

<!-- ==================== MODAL TÌM KIẾM NHANH (CTRL + K) ==================== -->
<div class="quick-search" id="quick-search-modal" role="dialog" aria-modal="true" aria-labelledby="quick-search-label"
    hidden>
    <div class="quick-search__backdrop" id="quick-search-backdrop" aria-hidden="true"></div>

    <div class="quick-search__dialog" role="document">
        <div class="quick-search__bar">
            <label for="quick-search-input" id="quick-search-label" class="clock-page__sr-only">
                Tìm kiếm nhanh ngày, năm, tiết khí, lễ Tết và tiện ích
            </label>
            <img src="./assets/icons/search.svg" alt="" aria-hidden="true" class="quick-search__bar-icon" />
            <input type="search" id="quick-search-input" class="quick-search__input"
                placeholder="Gõ ngày (VD: 15/08/2026), năm (2027), tiết khí, Bát Tự, lễ Tết..." autocomplete="off"
                spellcheck="false" />
            <button type="button" class="quick-search__close" id="quick-search-close"
                aria-label="Đóng hộp tìm kiếm nhanh" title="Đóng (Esc)">
                Esc
            </button>
        </div>

        <div class="quick-search__body">
            <ul class="quick-search__list" id="quick-search-results" role="listbox" aria-label="Kết quả tìm kiếm nhanh">
            </ul>
        </div>

        <footer class="quick-search__foot">
            <span class="quick-search__hint"><kbd>&#8593;</kbd><kbd>&#8595;</kbd> Di chuyển</span>
            <span class="quick-search__hint"><kbd>Enter</kbd> Mở nhanh</span>
            <span class="quick-search__hint"><kbd>Esc</kbd> Đóng</span>
        </footer>
    </div>
</div>
```

## sidebar.html (86 dòng)

```html
<!-- templates/sidebar.html -->
<aside class="sidebar" id="calendar-sidebar" aria-label="Thanh công cụ tra cứu lịch">
    <nav class="sidebar__nav" aria-label="Xem Ngày Tốt">
        <ul class="sidebar__list">
            <li class="sidebar__item">
                <a
                    href="./index.html"
                    class="sidebar__link sidebar__link--active"
                    data-nav-page="index.html"
                    aria-current="page"
                    title="Xem Lịch Ngày và Lịch Tháng"
                >
                    <img src="./assets/icons/calendarCheck.svg" alt="" aria-hidden="true" class="sidebar__img icon" />
                    <span class="sidebar__tooltip">Ngày - tháng</span>
                </a>
            </li>
            <li class="sidebar__item">
                <a href="./day.html" class="sidebar__link" data-nav-page="day.html" title="Xem Chi Tiết Lịch Ngày">
                    <img src="./assets/icons/calendarDay.svg" alt="" aria-hidden="true" class="sidebar__img icon" />
                    <span class="sidebar__tooltip">Ngày</span>
                </a>
            </li>
            <li class="sidebar__item">
                <a
                    href="./clock.html"
                    class="sidebar__link"
                    data-nav-page="clock.html"
                    title="Xem Đồng Hồ Phong Thủy và 12 Canh Giờ"
                >
                    <img src="./assets/icons/calendarClock.svg" alt="" aria-hidden="true" class="sidebar__img icon" />
                    <span class="sidebar__tooltip">Giờ</span>
                </a>
            </li>
            <li class="sidebar__item">
                <a href="./week.html" class="sidebar__link" data-nav-page="week.html" title="Xem Lịch Tuần">
                    <img src="./assets/icons/calendarRange.svg" alt="" aria-hidden="true" class="sidebar__img icon" />
                    <span class="sidebar__tooltip">Tuần</span>
                </a>
            </li>
            <li class="sidebar__item">
                <a href="./year.html" class="sidebar__link" data-nav-page="year.html" title="Xem Lịch Năm">
                    <img src="./assets/icons/calendarYear.svg" alt="" aria-hidden="true" class="sidebar__img icon" />
                    <span class="sidebar__tooltip">Năm</span>
                </a>
            </li>
            <li class="sidebar__item">
                <a
                    href="./festival.html"
                    class="sidebar__link"
                    data-nav-page="festival.html"
                    title="Xem Sự Kiện và Lễ Tết"
                >
                    <img src="./assets/icons/partyFestival.svg" alt="" aria-hidden="true" class="sidebar__img icon" />
                    <span class="sidebar__tooltip">Lễ tết</span>
                </a>
            </li>
            <li class="sidebar__item">
                <a
                    href="./bazi.html"
                    class="sidebar__link"
                    data-nav-page="bazi.html"
                    title="Lập Lá Số Bát Tự Tử Bình & Khuyết Mệnh Ngũ Hành"
                >
                    <img src="./assets/icons/ying-yang-2.svg" alt="" aria-hidden="true" class="sidebar__img icon" />
                    <span class="sidebar__tooltip">Bát tự</span>
                </a>
            </li>
            <li class="sidebar__item">
                <a
                    href="./utilities.html"
                    class="sidebar__link"
                    data-nav-page="utilities.html"
                    title="Bách Khoa Tiện Ích Cổ Học & Từ Điển Phong Thủy"
                >
                    <img src="./assets/icons/utilities.svg" alt="" aria-hidden="true" class="sidebar__img icon" />
                    <span class="sidebar__tooltip">Tiện ích</span>
                </a>
            </li>
        </ul>
    </nav>
</aside>

<div class="sidebar-backdrop" id="sidebar-backdrop" aria-hidden="true"></div>
```
