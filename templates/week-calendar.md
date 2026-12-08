```html
<!-- templates/week-calendar.html -->
<section
    class="week-cal"
    id="week-cal-app"
    aria-label="Lịch tuần phong thủy từ ngày 02/11/2026 đến 08/11/2026"
    data-week-number="45"
    data-week-start="2026-11-02"
    data-week-end="2026-11-08"
    data-active-date="2026-11-06"
>
    <!-- 1. HEADER & THANH ĐIỀU HƯỚNG TUẦN (Đã thu gọn khoảng cách quanh thanh điều hướng) -->
    <header class="week-cal__header">
        <div class="week-cal__intro">
            <div class="week-cal__title-row">
                <span class="week-cal__week-badge" id="week-number-badge" title="Số thứ tự tuần trong năm 2026">
                    Tuần thứ 45 của năm
                </span>
                <span class="week-cal__lunar-badge" title="Tháng Âm lịch tương ứng">
                    Tháng 9 <abbr title="Âm lịch">ÂL</abbr> • Năm Bính Ngọ
                </span>
            </div>

            <h1 class="week-cal__heading" id="week-main-heading">
                Tuần từ <time datetime="2026-11-02" id="week-start-text">02/11/2026</time> đến
                <time datetime="2026-11-08" id="week-end-text">08/11/2026</time>
            </h1>
        </div>

        <!-- Thanh điều hướng gọn gàng -->
        <div class="week-cal__toolbar" role="group" aria-label="Điều hướng chuyển tuần">
            <button
                type="button"
                class="week-cal__nav-btn"
                id="week-prev-btn"
                data-week-step="-1"
                aria-label="Xem tuần trước (26/10 - 01/11)"
                title="Chuyển về tuần trước"
            >
                <span aria-hidden="true">&#10094;</span>
                <span>Tuần trước</span>
            </button>

            <div class="week-cal__toolbar-center">
                <strong class="week-cal__range-label" id="week-range-short" aria-live="polite">
                    Thứ Hai, 02/11 – Chủ Nhật, 08/11
                </strong>
                <button
                    type="button"
                    class="btn week-cal__today-btn"
                    id="week-today-btn"
                    data-target-date="2026-11-06"
                    title="Quay về ngày hôm nay (Thứ Sáu, 06/11/2026)"
                >
                    Hôm nay
                </button>
            </div>

            <button
                type="button"
                class="week-cal__nav-btn"
                id="week-next-btn"
                data-week-step="1"
                aria-label="Xem tuần sau (09/11 - 15/11)"
                title="Chuyển sang tuần tiếp theo"
            >
                <span>Tuần sau</span>
                <span aria-hidden="true">&#10095;</span>
            </button>
        </div>
    </header>

    <!-- 2. KHỐI BENTO CHÍNH: CỘT TRÁI (THẺ DETAIL FLAT UI) + CỘT PHẢI (LƯỚI 7 NGÀY) -->
    <div class="week-cal__body">
        <!-- ==================== CỘT TRÁI: THẺ DETAIL (FLAT UI, FLEX SPACE-BETWEEN) ==================== -->
        <article
            class="week-cal__hero"
            id="week-hero-card"
            aria-label="Chi tiết ngày đang chọn trong tuần"
            aria-live="polite"
            aria-atomic="true"
        >
            <!-- Nhóm 1: Badges trạng thái + Số Ngày Lớn + Âm lịch + 2 Badge ngang Tiết khí & Trực -->
            <div class="week-cal__hero-top">
                <div class="week-cal__hero-badges">
                    <span class="week-cal__hero-pill" id="hero-day-tag">Hôm nay • Đang chọn</span>
                    <span
                        class="week-cal__hero-fortune"
                        id="hero-day-fortune"
                        data-fortune="normal"
                        title="Trạng thái cát hung của ngày"
                    >
                        <i class="week-cal__badge-dot week-cal__badge-dot--today" aria-hidden="true"></i>
                        <span id="hero-day-fortune-text">Ngày Bình Thường</span>
                    </span>
                </div>

                <div class="week-cal__hero-date">
                    <time datetime="2026-11-06" class="week-cal__hero-solar" id="hero-solar-display">06/11</time>
                    <strong class="week-cal__hero-weekday" id="hero-weekday-display">Thứ Sáu</strong>
                </div>

                <p class="week-cal__hero-lunar" id="hero-lunar-display">
                    Ngày 28/9 Âm lịch • <strong>Giáp Thân</strong> (Tuyền Trung Thủy)
                </p>

                <!-- 2 Thẻ nhỏ nằm ngang cho Tiết khí & Trực (Đồng bộ style với badge Hoàng Đạo) -->
                <div class="week-cal__hero-meta-pills" aria-label="Tiết khí và Trực trong ngày">
                    <span
                        class="week-cal__hero-meta-badge"
                        id="hero-term-badge"
                        title="Tiết khí hiện tại theo lịch thiên văn"
                    >
                        <i class="week-cal__badge-dot week-cal__badge-dot--light" aria-hidden="true"></i>
                        <span>Tiết khí: <strong id="hero-term-val">Sương Giáng</strong></span>
                    </span>
                    <span
                        class="week-cal__hero-meta-badge"
                        id="hero-truc-badge"
                        title="Thập Nhị Kiến Trừ (Trực của ngày)"
                    >
                        <i class="week-cal__badge-dot week-cal__badge-dot--light" aria-hidden="true"></i>
                        <span>Trực: <strong id="hero-truc-val">Thành</strong></span>
                    </span>
                </div>
            </div>

            <!-- Nhóm 2: Giờ tốt (Có margin-bottom tách tiêu đề rõ ràng) -->
            <div class="week-cal__hero-hours">
                <h2 class="week-cal__hero-label">Giờ tốt (Hoàng Đạo)</h2>
                <p class="week-cal__hero-hours-val" id="hero-good-hours">
                    Tý (23-1), Sửu (1-3), Thìn (7-9), Tỵ (9-11), Mùi (13-15), Tuất (19-21)
                </p>
            </div>

            <!-- Nhóm 3: Tái sử dụng cụm Việc nên làm / Không nên làm từ index.html theo phong cách Flat UI (Không nền) -->
            <div class="fengshui-actions week-cal__hero-actions">
                <div class="fengshui-actions__box fengshui-actions__box--do week-cal__flat-action">
                    <div class="fengshui-actions__header">
                        <h3 class="fengshui-actions__badge">Việc nên làm</h3>
                        <span class="fengshui-actions__icon" aria-hidden="true">&#10003;</span>
                    </div>
                    <ul class="fengshui-actions__list" id="hero-do-list" aria-label="Danh sách việc nên làm">
                        <li class="fengshui-actions__chip">Xuất hành</li>
                        <li class="fengshui-actions__chip">Cầu tài</li>
                        <li class="fengshui-actions__chip">Gặp gỡ</li>
                        <li class="fengshui-actions__chip">Di chuyển</li>
                    </ul>
                </div>

                <div class="fengshui-actions__box fengshui-actions__box--dont week-cal__flat-action">
                    <div class="fengshui-actions__header">
                        <h3 class="fengshui-actions__badge">Việc nên tránh</h3>
                        <span class="fengshui-actions__icon" aria-hidden="true">&#10005;</span>
                    </div>
                    <ul class="fengshui-actions__list" id="hero-dont-list" aria-label="Danh sách việc nên tránh">
                        <li class="fengshui-actions__chip">Động thổ</li>
                        <li class="fengshui-actions__chip">An táng</li>
                        <li class="fengshui-actions__chip">Sửa chữa</li>
                    </ul>
                </div>
            </div>

            <!-- Nhóm 4: Footer chứa Subtle Button (Nền tối nhẹ / trắng trong suốt 15%, chữ trắng, không viền) -->
            <footer class="week-cal__hero-footer">
                <a
                    href="./index.html?date=2026-11-06"
                    class="week-cal__hero-link"
                    id="hero-detail-link"
                    title="Mở Tờ Lịch Bloc chi tiết của ngày này"
                >
                    <span>Xem trên Lịch Bloc</span>
                    <span aria-hidden="true">&#8594;</span>
                </a>

                <img
                    src="./assets/icons/zodiac/monkey.svg"
                    alt=""
                    aria-hidden="true"
                    class="week-cal__hero-zodiac"
                    id="hero-zodiac-img"
                />
            </footer>
        </article>

        <!-- ==================== CỘT PHẢI: LƯỚI 2 CỘT 7 NGÀY TRONG TUẦN ==================== -->
        <div
            class="week-cal__grid"
            id="week-days-grid"
            role="group"
            aria-label="Danh sách 7 ngày trong tuần (Dùng phím mũi tên để di chuyển)"
        >
            <!-- NGÀY 1: THỨ HAI, 2/11 (HOÀNG ĐẠO - CÓ CHẤM TRÒN ĐỒNG BỘ LEGEND) -->
            <button
                type="button"
                class="week-cal__card day-card"
                tabindex="-1"
                aria-controls="week-hero-card"
                data-date="2026-11-02"
                data-solar="02/11"
                data-weekday="Thứ Hai"
                data-lunar="24/9"
                data-canchi="Canh Thìn"
                data-napam="Bạch Lạp Kim"
                data-truc="Định"
                data-term="Sương Giáng"
                data-zodiac="dragon"
                data-status="good"
                data-fortune="good"
                data-fortune-label="Hoàng Đạo"
                data-good-hours="Tý (23-1), Thìn (7-9), Tỵ (9-11), Thân (15-17), Dậu (17-19), Hợi (21-23)"
                data-do="Đính hôn, Ăn hỏi, Cưới gả, An sàng"
                data-dont="Cầu phúc, Cầu tự, Mở kho, Xuất hành"
                title="Thứ Hai, 02/11/2026 (24/9 ÂL - Canh Thìn) - Ngày Hoàng Đạo"
            >
                <div class="week-cal__card-head">
                    <div class="week-cal__card-title-group">
                        <strong class="week-cal__card-day">Thứ Hai, 2/11</strong>
                        <span class="week-cal__card-sub">Ngày 24/9 âm • Canh Thìn</span>
                    </div>
                    <span class="week-cal__badge week-cal__badge--good">
                        <i class="week-cal__badge-dot week-cal__badge-dot--good" aria-hidden="true"></i>
                        <span>Hoàng Đạo</span>
                    </span>
                </div>

                <div class="week-cal__card-section">
                    <span class="week-cal__card-label">Giờ tốt</span>
                    <p class="week-cal__card-hours">Tý (23-1), Thìn (7-9), Tỵ (9-11), Thân (15-17)...</p>
                </div>

                <div class="week-cal__card-meta">
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên làm</span>
                        <p class="week-cal__card-do">Đính hôn, Ăn hỏi, Cưới gả, An sàng</p>
                    </div>
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên tránh</span>
                        <p class="week-cal__card-dont">Cầu phúc, Cầu tự, Mở kho, Xuất hành</p>
                    </div>
                </div>

                <img src="./assets/icons/zodiac/dragon.svg" alt="" aria-hidden="true" class="week-cal__card-zodiac" />
            </button>

            <!-- NGÀY 2: THỨ BA, 3/11 -->
            <button
                type="button"
                class="week-cal__card day-card"
                tabindex="-1"
                aria-controls="week-hero-card"
                data-date="2026-11-03"
                data-solar="03/11"
                data-weekday="Thứ Ba"
                data-lunar="25/9"
                data-canchi="Tân Tỵ"
                data-napam="Bạch Lạp Kim"
                data-truc="Chấp"
                data-term="Sương Giáng"
                data-zodiac="snake"
                data-status="normal"
                data-fortune="normal"
                data-fortune-label="Ngày Bình Thường"
                data-good-hours="Sửu (1-3), Mão (5-7), Tỵ (9-11), Thân (15-17), Tuất (19-21), Hợi (21-23)"
                data-do="Cưới gả, Di chuyển, Nhập trạch, An táng"
                data-dont="Động thổ, Sửa chữa, Khai trương"
                title="Thứ Ba, 03/11/2026 (25/9 ÂL - Tân Tỵ)"
            >
                <div class="week-cal__card-head">
                    <div class="week-cal__card-title-group">
                        <strong class="week-cal__card-day">Thứ Ba, 3/11</strong>
                        <span class="week-cal__card-sub">Ngày 25/9 âm • Tân Tỵ</span>
                    </div>
                    <span class="week-cal__badge" hidden>Bình Thường</span>
                </div>

                <div class="week-cal__card-section">
                    <span class="week-cal__card-label">Giờ tốt</span>
                    <p class="week-cal__card-hours">Sửu (1-3), Mão (5-7), Tỵ (9-11), Thân (15-17)...</p>
                </div>

                <div class="week-cal__card-meta">
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên làm</span>
                        <p class="week-cal__card-do">Cưới gả, Di chuyển, Nhập trạch, An táng</p>
                    </div>
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên tránh</span>
                        <p class="week-cal__card-dont">Động thổ, Sửa chữa, Khai trương</p>
                    </div>
                </div>

                <img src="./assets/icons/zodiac/snake.svg" alt="" aria-hidden="true" class="week-cal__card-zodiac" />
            </button>

            <!-- NGÀY 3: THỨ TƯ, 4/11 -->
            <button
                type="button"
                class="week-cal__card day-card"
                tabindex="-1"
                aria-controls="week-hero-card"
                data-date="2026-11-04"
                data-solar="04/11"
                data-weekday="Thứ Tư"
                data-lunar="26/9"
                data-canchi="Nhâm Ngọ"
                data-napam="Dương Liễu Mộc"
                data-truc="Phá"
                data-term="Sương Giáng"
                data-zodiac="horse"
                data-status="normal"
                data-fortune="normal"
                data-fortune-label="Ngày Bình Thường"
                data-good-hours="Tý (23-1), Sửu (1-3), Mão (5-7), Ngọ (11-13), Thân (15-17), Dậu (17-19)"
                data-do="Cầu tài, Giao dịch, Đàm phán, Ký kết"
                data-dont="Động thổ, An táng, Sửa chữa"
                title="Thứ Tư, 04/11/2026 (26/9 ÂL - Nhâm Ngọ)"
            >
                <div class="week-cal__card-head">
                    <div class="week-cal__card-title-group">
                        <strong class="week-cal__card-day">Thứ Tư, 4/11</strong>
                        <span class="week-cal__card-sub">Ngày 26/9 âm • Nhâm Ngọ</span>
                    </div>
                    <span class="week-cal__badge" hidden>Bình Thường</span>
                </div>

                <div class="week-cal__card-section">
                    <span class="week-cal__card-label">Giờ tốt</span>
                    <p class="week-cal__card-hours">Tý (23-1), Sửu (1-3), Mão (5-7), Ngọ (11-13)...</p>
                </div>

                <div class="week-cal__card-meta">
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên làm</span>
                        <p class="week-cal__card-do">Cầu tài, Giao dịch, Đàm phán, Ký kết</p>
                    </div>
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên tránh</span>
                        <p class="week-cal__card-dont">Động thổ, An táng, Sửa chữa</p>
                    </div>
                </div>

                <img src="./assets/icons/zodiac/horse.svg" alt="" aria-hidden="true" class="week-cal__card-zodiac" />
            </button>

            <!-- NGÀY 4: THỨ NĂM, 5/11 (HẮC ĐẠO - CÓ CHẤM TRÒN ĐỒNG BỘ LEGEND) -->
            <button
                type="button"
                class="week-cal__card day-card"
                tabindex="-1"
                aria-controls="week-hero-card"
                data-date="2026-11-05"
                data-solar="05/11"
                data-weekday="Thứ Năm"
                data-lunar="27/9"
                data-canchi="Quý Mùi"
                data-napam="Dương Liễu Mộc"
                data-truc="Nguy"
                data-term="Sương Giáng"
                data-zodiac="goat"
                data-status="bad"
                data-fortune="bad"
                data-fortune-label="Hắc Đạo"
                data-good-hours="Dần (3-5), Mão (5-7), Tỵ (9-11), Mùi (13-15), Tuất (19-21), Hợi (21-23)"
                data-do="Cầu phúc, Tế tự, Đính hôn, Cưới gả"
                data-dont="Khai trương, Xuất hành, Giao dịch"
                title="Thứ Năm, 05/11/2026 (27/9 ÂL - Quý Mùi) - Ngày Hắc Đạo"
            >
                <div class="week-cal__card-head">
                    <div class="week-cal__card-title-group">
                        <strong class="week-cal__card-day">Thứ Năm, 5/11</strong>
                        <span class="week-cal__card-sub">Ngày 27/9 âm • Quý Mùi</span>
                    </div>
                    <span class="week-cal__badge week-cal__badge--bad">
                        <i class="week-cal__badge-dot week-cal__badge-dot--bad" aria-hidden="true"></i>
                        <span>Hắc Đạo</span>
                    </span>
                </div>

                <div class="week-cal__card-section">
                    <span class="week-cal__card-label">Giờ tốt</span>
                    <p class="week-cal__card-hours">Dần (3-5), Mão (5-7), Tỵ (9-11), Mùi (13-15)...</p>
                </div>

                <div class="week-cal__card-meta">
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên làm</span>
                        <p class="week-cal__card-do">Cầu phúc, Tế tự, Đính hôn, Cưới gả</p>
                    </div>
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên tránh</span>
                        <p class="week-cal__card-dont">Khai trương, Xuất hành, Giao dịch</p>
                    </div>
                </div>

                <img src="./assets/icons/zodiac/goat.svg" alt="" aria-hidden="true" class="week-cal__card-zodiac" />
            </button>

            <!-- NGÀY 5: THỨ SÁU, 6/11 (ACTIVE - NỀN MÀU THEME MỜ 9%, VIỀN THEME) -->
            <button
                type="button"
                class="week-cal__card day-card week-cal__card--today week-cal__card--active"
                tabindex="0"
                aria-current="date"
                aria-controls="week-hero-card"
                data-date="2026-11-06"
                data-solar="06/11"
                data-weekday="Thứ Sáu"
                data-lunar="28/9"
                data-canchi="Giáp Thân"
                data-napam="Tuyền Trung Thủy"
                data-truc="Thành"
                data-term="Sương Giáng"
                data-zodiac="monkey"
                data-status="today"
                data-fortune="normal"
                data-fortune-label="Hôm Nay"
                data-good-hours="Tý (23-1), Sửu (1-3), Thìn (7-9), Tỵ (9-11), Mùi (13-15), Tuất (19-21)"
                data-do="Xuất hành, Cầu tài, Gặp gỡ, Di chuyển"
                data-dont="Động thổ, An táng, Sửa chữa"
                title="Hôm nay: Thứ Sáu, 06/11/2026 (28/9 ÂL - Giáp Thân)"
            >
                <div class="week-cal__card-head">
                    <div class="week-cal__card-title-group">
                        <strong class="week-cal__card-day">Thứ Sáu, 6/11</strong>
                        <span class="week-cal__card-sub">Ngày 28/9 âm • Giáp Thân</span>
                    </div>
                    <span class="week-cal__badge week-cal__badge--today">
                        <i class="week-cal__badge-dot week-cal__badge-dot--today" aria-hidden="true"></i>
                        <span>Hôm Nay</span>
                    </span>
                </div>

                <div class="week-cal__card-section">
                    <span class="week-cal__card-label">Giờ tốt</span>
                    <p class="week-cal__card-hours">Tý (23-1), Sửu (1-3), Thìn (7-9), Tỵ (9-11)...</p>
                </div>

                <div class="week-cal__card-meta">
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên làm</span>
                        <p class="week-cal__card-do">Xuất hành, Cầu tài, Gặp gỡ, Di chuyển</p>
                    </div>
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên tránh</span>
                        <p class="week-cal__card-dont">Động thổ, An táng, Sửa chữa</p>
                    </div>
                </div>

                <img src="./assets/icons/zodiac/monkey.svg" alt="" aria-hidden="true" class="week-cal__card-zodiac" />
            </button>

            <!-- NGÀY 6: THỨ BẢY, 7/11 (HOÀNG ĐẠO) -->
            <button
                type="button"
                class="week-cal__card day-card"
                tabindex="-1"
                aria-controls="week-hero-card"
                data-date="2026-11-07"
                data-solar="07/11"
                data-weekday="Thứ Bảy"
                data-lunar="29/9"
                data-canchi="Ất Dậu"
                data-napam="Tuyền Trung Thủy"
                data-truc="Thu"
                data-term="Lập Đông"
                data-zodiac="rooster"
                data-status="good"
                data-fortune="good"
                data-fortune-label="Hoàng Đạo"
                data-good-hours="Dần (3-5), Mão (5-7), Ngọ (11-13), Mùi (13-15), Dậu (17-19), Tý (23-1)"
                data-do="Cầu phúc, Cầu tự, Đính hôn, Khai trương"
                data-dont="Xuất hành, Sửa chữa, Mở kho"
                title="Thứ Bảy, 07/11/2026 (29/9 ÂL - Ất Dậu) - Hoàng Đạo • Tiết Lập Đông"
            >
                <div class="week-cal__card-head">
                    <div class="week-cal__card-title-group">
                        <strong class="week-cal__card-day">Thứ Bảy, 7/11</strong>
                        <span class="week-cal__card-sub">Ngày 29/9 âm • Ất Dậu</span>
                    </div>
                    <span class="week-cal__badge week-cal__badge--good">
                        <i class="week-cal__badge-dot week-cal__badge-dot--good" aria-hidden="true"></i>
                        <span>Hoàng Đạo</span>
                    </span>
                </div>

                <div class="week-cal__card-section">
                    <span class="week-cal__card-label">Giờ tốt</span>
                    <p class="week-cal__card-hours">Dần (3-5), Mão (5-7), Ngọ (11-13), Mùi (13-15)...</p>
                </div>

                <div class="week-cal__card-meta">
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên làm</span>
                        <p class="week-cal__card-do">Cầu phúc, Cầu tự, Đính hôn, Khai trương</p>
                    </div>
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên tránh</span>
                        <p class="week-cal__card-dont">Xuất hành, Sửa chữa, Mở kho</p>
                    </div>
                </div>

                <img src="./assets/icons/zodiac/rooster.svg" alt="" aria-hidden="true" class="week-cal__card-zodiac" />
            </button>

            <!-- NGÀY 7: CHỦ NHẬT, 8/11 (.day-card--full-width CHIA 2 CỘT: TRÁI NGÀY/CAN CHI/GIỜ TỐT - PHẢI NÊN LÀM/NÊN TRÁNH) -->
            <button
                type="button"
                class="week-cal__card day-card day-card--full-width"
                tabindex="-1"
                aria-controls="week-hero-card"
                data-date="2026-11-08"
                data-solar="08/11"
                data-weekday="Chủ Nhật"
                data-lunar="30/9"
                data-canchi="Bính Tuất"
                data-napam="Ốc Thượng Thổ"
                data-truc="Khai"
                data-term="Lập Đông"
                data-zodiac="dog"
                data-status="bad"
                data-fortune="bad"
                data-fortune-label="Hắc Đạo"
                data-good-hours="Tý (23-1), Thìn (7-9), Tỵ (9-11), Thân (15-17), Dậu (17-19), Hợi (21-23)"
                data-do="Đính hôn, Cưới gả, Giao dịch, Ký kết"
                data-dont="Di chuyển, Xuất hành, Cầu phúc"
                title="Chủ Nhật, 08/11/2026 (30/9 ÂL - Bính Tuất) - Ngày Hắc Đạo"
            >
                <!-- Cột Trái của thẻ Chủ Nhật: Thông tin Ngày / Can Chi / Giờ tốt -->
                <div class="day-card__col-left">
                    <div class="week-cal__card-head">
                        <div class="week-cal__card-title-group">
                            <strong class="week-cal__card-day week-cal__card-day--sun">Chủ Nhật, 8/11</strong>
                            <span class="week-cal__card-sub">Ngày 30/9 âm • Bính Tuất (Ốc Thượng Thổ)</span>
                        </div>
                        <span class="week-cal__badge week-cal__badge--bad">
                            <i class="week-cal__badge-dot week-cal__badge-dot--bad" aria-hidden="true"></i>
                            <span>Hắc Đạo</span>
                        </span>
                    </div>

                    <div class="week-cal__card-section">
                        <span class="week-cal__card-label">Giờ tốt</span>
                        <p class="week-cal__card-hours">
                            Tý (23-1), Thìn (7-9), Tỵ (9-11), Thân (15-17), Dậu (17-19), Hợi (21-23)
                        </p>
                    </div>
                </div>

                <!-- Cột Phải của thẻ Chủ Nhật: Nên làm / Nên tránh lấp đầy khoảng trắng -->
                <div class="day-card__col-right">
                    <div class="week-cal__card-meta">
                        <div class="week-cal__card-meta-group">
                            <span class="week-cal__card-meta-title">Nên làm</span>
                            <p class="week-cal__card-do">Đính hôn, Cưới gả, Giao dịch, Ký kết</p>
                        </div>
                        <div class="week-cal__card-meta-group">
                            <span class="week-cal__card-meta-title">Nên tránh</span>
                            <p class="week-cal__card-dont">Di chuyển, Xuất hành, Cầu phúc</p>
                        </div>
                    </div>
                </div>

                <img src="./assets/icons/zodiac/dog.svg" alt="" aria-hidden="true" class="week-cal__card-zodiac" />
            </button>
        </div>
    </div>

    <!-- 3. THANH CHÚ THÍCH LEGEND ĐỒNG BỘ 100% HÌNH DÁNG & CHẤM TRÒN VỚI BADGE TRÊN THẺ -->
    <footer class="week-cal__footer" aria-label="Bộ lọc nhanh và ghi chú lịch tuần">
        <div class="month-cal__legend week-cal__legend" role="group" aria-label="Lọc nhanh ngày trong tuần">
            <button
                type="button"
                class="month-cal__legend-pill week-cal__legend-badge week-cal__legend-badge--good"
                data-filter="good"
                aria-pressed="false"
                title="Làm sáng các ngày Hoàng Đạo trong tuần"
            >
                <i class="week-cal__badge-dot week-cal__badge-dot--good" aria-hidden="true"></i>
                <span>Hoàng Đạo</span>
            </button>
            <button
                type="button"
                class="month-cal__legend-pill week-cal__legend-badge week-cal__legend-badge--bad"
                data-filter="bad"
                aria-pressed="false"
                title="Làm sáng các ngày Hắc Đạo trong tuần"
            >
                <i class="week-cal__badge-dot week-cal__badge-dot--bad" aria-hidden="true"></i>
                <span>Hắc Đạo</span>
            </button>
            <button
                type="button"
                class="month-cal__legend-pill week-cal__legend-badge week-cal__legend-badge--today"
                data-filter="today"
                aria-pressed="false"
                title="Làm sáng ngày Hôm Nay"
            >
                <i class="week-cal__badge-dot week-cal__badge-dot--today" aria-hidden="true"></i>
                <span>Hôm Nay</span>
            </button>
        </div>

        <p class="week-cal__footnote">
            * Bấm vào bất kỳ thẻ ngày nào bên phải (hoặc dùng phím mũi tên) để xem chi tiết trên thẻ Tiêu Điểm bên trái.
        </p>
    </footer>
</section>
```
