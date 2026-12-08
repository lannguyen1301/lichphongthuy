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
                    class="footer__element-dot"
                    data-quick-theme="metal"
                    aria-pressed="false"
                    title="Giao diện Mệnh Kim (Vàng kim)"
                >
                    <img src="./assets/icons/metal.svg" alt="" aria-hidden="true" class="footer__element-icon" />
                    <span>Kim</span>
                </button>
                <button
                    type="button"
                    class="footer__element-dot"
                    data-quick-theme="wood"
                    aria-pressed="false"
                    title="Giao diện Mệnh Mộc (Xanh lục bảo)"
                >
                    <img src="./assets/icons/wood.svg" alt="" aria-hidden="true" class="footer__element-icon" />
                    <span>Mộc</span>
                </button>
                <button
                    type="button"
                    class="footer__element-dot"
                    data-quick-theme="water"
                    aria-pressed="false"
                    title="Giao diện Mệnh Thủy (Xanh đại dương)"
                >
                    <img src="./assets/icons/water.svg" alt="" aria-hidden="true" class="footer__element-icon" />
                    <span>Thủy</span>
                </button>
                <button
                    type="button"
                    class="footer__element-dot"
                    data-quick-theme="fire"
                    aria-pressed="false"
                    title="Giao diện Mệnh Hỏa (Đỏ chu sa)"
                >
                    <img src="./assets/icons/fire.svg" alt="" aria-hidden="true" class="footer__element-icon" />
                    <span>Hỏa</span>
                </button>
                <button
                    type="button"
                    class="footer__element-dot is-active"
                    data-quick-theme="earth"
                    aria-pressed="true"
                    title="Giao diện Mệnh Thổ (Cam đất)"
                >
                    <img src="./assets/icons/earth.svg" alt="" aria-hidden="true" class="footer__element-icon" />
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
