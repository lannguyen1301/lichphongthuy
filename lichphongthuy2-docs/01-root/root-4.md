```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Lập Lá Số Bát Tự (Tứ Trụ Tử Bình) &amp; Phân Tích Dụng Thần Ngũ Hành</title>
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

        <!-- 3. Main Bento Grid: Trang Bát Tự Tứ Trụ (bazi.html) -->
        <main id="main" class="main bazi-page" data-bazi-bound="false">
            <div class="container">
                <!-- ==================== TẦNG 1: BỘ ĐIỀU KHIỂN LẬP LÁ SỐ (DÙNG COMPONENT BENTO-PICKER & SEGMENTED-CONTROL) ==================== -->
                <section class="bazi-card bazi-toolbar" aria-labelledby="bazi-main-heading">
                    <header class="bazi-toolbar__head">
                        <div class="bazi-toolbar__title-wrap">
                            <span class="bazi-toolbar__eyebrow">
                                <img
                                    src="./assets/icons/ying-yang-2.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="bazi-toolbar__eyebrow-icon icon"
                                />
                                <span>Tử Bình Mệnh Lý • Khuyết Mệnh &amp; Dụng Thần</span>
                            </span>
                            <h1 class="bazi-toolbar__title" id="bazi-main-heading">
                                Lập Lá Số Bát Tự &amp; Cân Bằng Ngũ Hành
                            </h1>
                        </div>

                        <div class="bazi-toolbar__quick-actions">
                            <button type="button" class="btn bazi-toolbar__profile-btn" id="bazi-profile-btn">
                                <span id="bazi-profile-label">Điền từ Hồ sơ</span>
                            </button>

                            <button type="button" class="btn bazi-toolbar__preset-btn" id="bazi-now-btn">
                                <span class="bazi-toolbar__preset-icon-box" aria-hidden="true">
                                    <img src="./assets/icons/clock.svg" alt="" class="bazi-toolbar__preset-icon" />
                                </span>
                                <span>Lập theo Giờ hiện tại</span>
                            </button>

                            <button
                                type="button"
                                class="btn bazi-toolbar__share-btn"
                                id="bazi-share-btn"
                                title="Sao chép liên kết lá số Bát Tự này"
                            >
                                <span id="bazi-share-label">Chia sẻ lá số</span>
                            </button>
                        </div>
                    </header>

                    <!-- Thanh chuyển nhanh Dương lịch / Âm lịch -->
                    <div class="bazi-toolbar__mode-bar">
                        <div class="bazi-toolbar__mode-left">
                            <span class="bazi-toolbar__mode-label">Loại lịch nhập:</span>
                            <div
                                class="segmented-control segmented-control--sm"
                                id="bazi-cal-mode-switch"
                                role="radiogroup"
                                aria-label="Chọn loại lịch nhập ngày sinh"
                                style="--seg-count: 2; --seg-index: 0"
                            >
                                <button
                                    type="button"
                                    class="segmented-control__item is-active"
                                    data-bazi-cal-mode="solar"
                                    aria-pressed="true"
                                >
                                    <span>Dương lịch</span>
                                </button>
                                <button
                                    type="button"
                                    class="segmented-control__item"
                                    data-bazi-cal-mode="lunar"
                                    aria-pressed="false"
                                >
                                    <span>Âm lịch</span>
                                </button>
                            </div>
                        </div>

                        <span class="bazi-toolbar__mode-preview" id="bazi-cal-preview">
                            Quy đổi: <strong>--/--/----</strong>
                        </span>
                    </div>

                    <!-- Form 6 Cột Đồng Phẳng dùng Component .bento-picker -->
                    <div
                        class="bazi-toolbar__form"
                        id="bazi-input-form"
                        role="group"
                        aria-label="Thông số lập lá số Bát Tự"
                    >
                        <!-- 1. Ngày sinh -->
                        <div class="bazi-toolbar__field">
                            <span class="bazi-toolbar__label" id="bazi-label-day">Ngày sinh (DL)</span>
                            <details class="bento-picker js-cal-dropdown" id="bazi-day-dropdown">
                                <summary class="bento-picker__summary" aria-labelledby="bazi-label-day">
                                    <span class="bento-picker__summary-text" id="bazi-day-text">Ngày 13</span>
                                    <img
                                        src="./assets/icons/arrow-down.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="bento-picker__arrow icon"
                                    />
                                </summary>
                                <div class="bento-picker__popover bento-picker__popover--days">
                                    <div class="bento-picker__head" id="bazi-day-pop-head">
                                        Chọn ngày sinh Dương lịch
                                    </div>
                                    <ul
                                        class="bento-picker__grid bento-picker__grid--days"
                                        id="bazi-day-list"
                                        role="listbox"
                                    ></ul>
                                </div>
                            </details>
                        </div>

                        <!-- 2. Tháng sinh -->
                        <div class="bazi-toolbar__field">
                            <span class="bazi-toolbar__label" id="bazi-label-month">Tháng sinh (DL)</span>
                            <details class="bento-picker js-cal-dropdown" id="bazi-month-dropdown">
                                <summary class="bento-picker__summary" aria-labelledby="bazi-label-month">
                                    <span class="bento-picker__summary-text" id="bazi-month-text">Tháng 11</span>
                                    <img
                                        src="./assets/icons/arrow-down.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="bento-picker__arrow icon"
                                    />
                                </summary>
                                <div class="bento-picker__popover bento-picker__popover--months">
                                    <div class="bento-picker__head" id="bazi-month-pop-head">
                                        Chọn tháng sinh (1 – 12)
                                    </div>
                                    <ul
                                        class="bento-picker__grid bento-picker__grid--months"
                                        id="bazi-month-list"
                                        role="listbox"
                                    ></ul>
                                </div>
                            </details>
                        </div>

                        <!-- 3. Năm sinh -->
                        <div class="bazi-toolbar__field">
                            <span class="bazi-toolbar__label" id="bazi-label-year">Năm sinh (DL)</span>
                            <details class="bento-picker js-cal-dropdown" id="bazi-year-dropdown">
                                <summary class="bento-picker__summary" aria-labelledby="bazi-label-year">
                                    <span class="bento-picker__summary-text" id="bazi-year-text">Năm 2026</span>
                                    <img
                                        src="./assets/icons/arrow-down.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="bento-picker__arrow icon"
                                    />
                                </summary>
                                <div class="bento-picker__popover bento-picker__popover--years">
                                    <div class="bento-picker__search-wrap">
                                        <input
                                            type="search"
                                            id="bazi-year-search"
                                            class="bento-picker__search"
                                            data-picker-search
                                            inputmode="numeric"
                                            placeholder="Gõ năm sinh (VD: 1987)..."
                                            autocomplete="off"
                                            aria-label="Gõ nhanh năm sinh từ 1900 đến 2100"
                                        />
                                    </div>
                                    <div class="bento-picker__nav">
                                        <button
                                            type="button"
                                            class="bento-picker__step"
                                            id="bazi-year-prev-range"
                                            title="Lùi 12 năm"
                                        >
                                            &#10094;
                                        </button>
                                        <span class="bento-picker__range" id="bazi-year-range-label">
                                            2016 – 2027
                                        </span>
                                        <button
                                            type="button"
                                            class="bento-picker__step"
                                            id="bazi-year-next-range"
                                            title="Tiến 12 năm"
                                        >
                                            &#10095;
                                        </button>
                                    </div>
                                    <ul
                                        class="bento-picker__grid bento-picker__grid--years"
                                        id="bazi-year-list"
                                        role="listbox"
                                    ></ul>
                                </div>
                            </details>
                        </div>

                        <!-- 4. Canh Giờ Sinh -->
                        <div class="bazi-toolbar__field">
                            <span class="bazi-toolbar__label" id="bazi-label-hour">Canh giờ sinh</span>
                            <details class="bento-picker js-cal-dropdown" id="bazi-hour-dropdown">
                                <summary class="bento-picker__summary" aria-labelledby="bazi-label-hour">
                                    <span class="bento-picker__summary-text" id="bazi-hour-text">
                                        Giờ Hợi (21:00 - 23:00)
                                    </span>
                                    <img
                                        src="./assets/icons/arrow-down.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="bento-picker__arrow icon"
                                    />
                                </summary>
                                <div class="bento-picker__popover bento-picker__popover--hours">
                                    <div class="bento-picker__head">Chọn Canh Giờ sinh hoặc Tam Trụ (Chưa rõ giờ)</div>
                                    <ul
                                        class="bento-picker__grid bento-picker__grid--hours"
                                        id="bazi-hour-list"
                                        role="listbox"
                                    ></ul>
                                </div>
                            </details>
                        </div>

                        <!-- 5. Giới tính (Icon gender-male / gender-female đồng bộ thanh trượt) -->
                        <div class="bazi-toolbar__field">
                            <span class="bazi-toolbar__label">Giới tính (An Đại Vận)</span>
                            <div
                                class="segmented-control"
                                id="bazi-gender-switch"
                                role="radiogroup"
                                aria-label="Chọn giới tính"
                                style="--seg-count: 2; --seg-index: 0"
                            >
                                <button
                                    type="button"
                                    class="segmented-control__item is-active"
                                    data-bazi-gender="male"
                                    aria-pressed="true"
                                >
                                    <i
                                        class="segmented-control__icon segmented-control__icon--male"
                                        aria-hidden="true"
                                    ></i>
                                    <span>Nam mệnh</span>
                                </button>
                                <button
                                    type="button"
                                    class="segmented-control__item"
                                    data-bazi-gender="female"
                                    aria-pressed="false"
                                >
                                    <i
                                        class="segmented-control__icon segmented-control__icon--female"
                                        aria-hidden="true"
                                    ></i>
                                    <span>Nữ mệnh</span>
                                </button>
                            </div>
                        </div>

                        <!-- 6. Khu vực sinh -->
                        <div class="bazi-toolbar__field">
                            <span class="bazi-toolbar__label" id="bazi-label-region">Nơi sinh (Giờ Mặt Trời)</span>
                            <details class="bento-picker js-cal-dropdown" id="bazi-region-dropdown">
                                <summary class="bento-picker__summary" aria-labelledby="bazi-label-region">
                                    <span class="bento-picker__summary-text" id="bazi-region-text">
                                        Miền Nam • TP.HCM (106.6°Đ)
                                    </span>
                                    <img
                                        src="./assets/icons/arrow-down.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="bento-picker__arrow icon"
                                    />
                                </summary>
                                <div class="bento-picker__popover bento-picker__popover--align-right">
                                    <div class="bento-picker__head">Kinh độ hiệu chỉnh Chân Thái Dương Thời</div>
                                    <ul class="bento-picker__list" id="bazi-region-list" role="listbox"></ul>
                                </div>
                            </details>
                        </div>
                    </div>

                    <!-- Ghi chú thông minh (Ranh giới Lập Xuân / Giờ Tý / Tam Trụ) -->
                    <div
                        class="bazi-boundary-notice"
                        id="bazi-boundary-notice"
                        role="status"
                        aria-live="polite"
                        hidden
                    ></div>
                </section>

                <!-- ==================== HỆ THỐNG CẶP HÀNG NGANG KHÓA CHẶT NGÃ TƯ ==================== -->
                <div class="bazi-page__pairs-wrapper" id="bazi-interactive-root">
                    <!-- ==================== CẶP NGANG 1: HỒ SƠ NHẬT CHỦ (4 CỘT) <-> BÀN TỨ TRỤ BÁT TỰ 4 CỘT (8 CỘT) ==================== -->
                    <div class="row bazi-page__pair-row">
                        <!-- CỘT TRÁI (4 CỘT PC): HỒ SƠ BẢN MỆNH & NHẬT CHỦ -->
                        <div class="col-4 col-lg-12 bazi-page__pair-col">
                            <article class="bazi-card bazi-master-card" aria-labelledby="heading-day-master">
                                <div class="bazi-master-card__top">
                                    <div class="bazi-master-card__badges">
                                        <span class="bazi-master-card__pill" id="bazi-gender-destiny-tag">
                                            Dương Nam • Thuận hành
                                        </span>
                                        <span class="bazi-master-card__term-pill" id="bazi-solar-term-badge">
                                            Tiết Lập Đông
                                        </span>
                                    </div>

                                    <div class="bazi-master-card__hero">
                                        <div
                                            class="bazi-master-card__icon-box"
                                            id="bazi-daymaster-icon-box"
                                            data-element="metal"
                                        >
                                            <img
                                                src="./assets/icons/metal.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="bazi-master-card__elem-icon el-icon"
                                                id="bazi-daymaster-icon"
                                                data-element="metal"
                                                data-element-anim="always"
                                            />
                                        </div>

                                        <div class="bazi-master-card__title-group">
                                            <span class="bazi-master-card__label" id="heading-day-master">
                                                Nhật Chủ (Bản Mệnh Cốt Lõi)
                                            </span>
                                            <h2 class="bazi-master-card__name" id="bazi-daymaster-name">
                                                Tân Kim (Âm Kim)
                                            </h2>
                                            <span class="bazi-master-card__archetype" id="bazi-daymaster-archetype">
                                                Hình tượng: Châu ngọc, vàng trang sức tinh xảo
                                            </span>
                                        </div>
                                    </div>

                                    <p class="bazi-master-card__desc" id="bazi-daymaster-desc">
                                        Người có Nhật Chủ Tân Kim mang khí chất tinh tế, trọng danh dự, sắc sảo và có gu
                                        thẩm mỹ cao. Dù bề ngoài ôn nhu như ngọc nhưng nội tâm rất kiên định.
                                    </p>
                                </div>

                                <div class="bazi-master-card__meta-grid">
                                    <div class="bazi-master-card__meta-item">
                                        <span class="bazi-master-card__meta-label">Thời điểm Âm lịch</span>
                                        <strong class="bazi-master-card__meta-val" id="bazi-meta-lunar">
                                            05/10 Bính Ngọ (Đủ)
                                        </strong>
                                    </div>

                                    <div class="bazi-master-card__meta-item">
                                        <span class="bazi-master-card__meta-label">Niên mệnh (Nạp âm năm)</span>
                                        <strong class="bazi-master-card__meta-val" id="bazi-meta-year-napam">
                                            Thiên Hà Thủy
                                        </strong>
                                    </div>

                                    <div class="bazi-master-card__meta-item">
                                        <span class="bazi-master-card__meta-label">Thai Nguyên &amp; Trực Ngày</span>
                                        <strong class="bazi-master-card__meta-val" id="bazi-meta-thainguyen">
                                            Canh Dần • Trực Định
                                        </strong>
                                    </div>

                                    <div class="bazi-master-card__meta-item">
                                        <span class="bazi-master-card__meta-label">Chân Thái Dương Thời</span>
                                        <strong class="bazi-master-card__meta-val" id="bazi-meta-truesolar">
                                            +06 phút 24 giây (106.6°Đ)
                                        </strong>
                                    </div>
                                </div>

                                <footer class="bazi-master-card__footer">
                                    <a
                                        href="./day.html?date=2026-11-13"
                                        class="btn bazi-master-card__day-link"
                                        id="bazi-jump-day-link"
                                    >
                                        <img src="./assets/icons/calendarDay.svg" alt="" aria-hidden="true" />
                                        <span>Xem chi tiết Ngày này</span>
                                        <span aria-hidden="true">&#8594;</span>
                                    </a>

                                    <img
                                        src="./assets/icons/zodiac/horse.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="bazi-master-card__watermark"
                                        id="bazi-master-watermark"
                                    />
                                </footer>
                            </article>
                        </div>

                        <!-- CỘT PHẢI (8 CỘT PC): BÀN LẬP LÁ SỐ TỨ TRỤ BÁT TỰ 4 CỘT (TITLE GỌN 1 DÒNG THẲNG TẮP) -->
                        <div class="col-8 col-lg-12 bazi-page__pair-col">
                            <section
                                class="bazi-card bazi-card--grow bazi-pillars-board"
                                aria-labelledby="heading-four-pillars"
                            >
                                <header class="bazi-card__head">
                                    <div>
                                        <h2 class="bazi-card__title" id="heading-four-pillars">
                                            Bàn Lá Số Tứ Trụ Bát Tự (8 Chữ Can Chi)
                                        </h2>
                                        <p class="bazi-card__sub">
                                            Rê chuột để xem giải thích từng trụ hoặc bấm trực tiếp vào thẻ để mở luận
                                            giải Thập Thần, Tàng Can và Vòng Trường Sinh
                                        </p>
                                    </div>
                                    <span class="bazi-card__tag">Tử Bình Tứ Trụ</span>
                                </header>

                                <div class="bazi-pillars-grid" id="bazi-pillars-grid">
                                    <!-- 1. TRỤ NĂM -->
                                    <article
                                        class="bazi-pillar-col has-bento-tooltip"
                                        data-bazi-modal="pillar"
                                        data-pillar-idx="0"
                                    >
                                        <span class="bazi-pillar-col__bg-wrap" aria-hidden="true">
                                            <img
                                                src="./assets/icons/zodiac/horse.svg"
                                                alt=""
                                                class="bazi-pillar-col__watermark"
                                            />
                                        </span>
                                        <header class="bazi-pillar-col__head">
                                            <span class="bazi-pillar-col__pillar-name">TRỤ NĂM</span>
                                            <span class="bazi-pillar-col__ten-god">Chính Quan</span>
                                        </header>
                                        <div class="bazi-pillar-col__main-chars">
                                            <div class="bazi-pillar-col__stem-box">
                                                <div class="bazi-pillar-col__char-info">
                                                    <small>Thiên Can (Dương Hỏa)</small>
                                                    <strong>Bính</strong>
                                                </div>
                                                <span class="bazi-pillar-col__char-icon">
                                                    <img src="./assets/icons/fire.svg" alt="" aria-hidden="true" />
                                                </span>
                                            </div>
                                            <div class="bazi-pillar-col__branch-box">
                                                <div class="bazi-pillar-col__char-info">
                                                    <small>Địa Chi (Hỏa)</small>
                                                    <strong>Ngọ</strong>
                                                </div>
                                                <span
                                                    class="bazi-pillar-col__char-icon bazi-pillar-col__char-icon--zodiac"
                                                >
                                                    <img
                                                        src="./assets/icons/zodiac/horse.svg"
                                                        alt=""
                                                        aria-hidden="true"
                                                    />
                                                </span>
                                            </div>
                                        </div>
                                        <div class="bazi-pillar-col__hidden-stems">
                                            <span class="bazi-pillar-col__section-label">Tàng Can (Thập Thần)</span>
                                            <div class="bazi-pillar-col__hidden-list">
                                                <span class="bazi-pillar-col__hidden-chip"
                                                    >Đinh <em>(Thất Sát)</em></span
                                                >
                                                <span class="bazi-pillar-col__hidden-chip">Kỷ <em>(Thiên Ấn)</em></span>
                                            </div>
                                        </div>
                                        <footer class="bazi-pillar-col__foot">
                                            <strong class="bazi-pillar-col__napam">Thiên Hà Thủy</strong>
                                            <span class="bazi-pillar-col__stage-pill">Trường sinh: Bệnh</span>
                                        </footer>
                                    </article>

                                    <!-- 2. TRỤ THÁNG -->
                                    <article
                                        class="bazi-pillar-col has-bento-tooltip"
                                        data-bazi-modal="pillar"
                                        data-pillar-idx="1"
                                    >
                                        <span class="bazi-pillar-col__bg-wrap" aria-hidden="true">
                                            <img
                                                src="./assets/icons/zodiac/pig.svg"
                                                alt=""
                                                class="bazi-pillar-col__watermark"
                                            />
                                        </span>
                                        <header class="bazi-pillar-col__head">
                                            <span class="bazi-pillar-col__pillar-name">TRỤ THÁNG</span>
                                            <span class="bazi-pillar-col__ten-god">Thiên Ấn</span>
                                        </header>
                                        <div class="bazi-pillar-col__main-chars">
                                            <div class="bazi-pillar-col__stem-box">
                                                <div class="bazi-pillar-col__char-info">
                                                    <small>Thiên Can (Âm Thổ)</small>
                                                    <strong>Kỷ</strong>
                                                </div>
                                                <span class="bazi-pillar-col__char-icon">
                                                    <img src="./assets/icons/earth.svg" alt="" aria-hidden="true" />
                                                </span>
                                            </div>
                                            <div class="bazi-pillar-col__branch-box">
                                                <div class="bazi-pillar-col__char-info">
                                                    <small>Địa Chi (Thủy)</small>
                                                    <strong>Hợi</strong>
                                                </div>
                                                <span
                                                    class="bazi-pillar-col__char-icon bazi-pillar-col__char-icon--zodiac"
                                                >
                                                    <img
                                                        src="./assets/icons/zodiac/pig.svg"
                                                        alt=""
                                                        aria-hidden="true"
                                                    />
                                                </span>
                                            </div>
                                        </div>
                                        <div class="bazi-pillar-col__hidden-stems">
                                            <span class="bazi-pillar-col__section-label">Tàng Can (Thập Thần)</span>
                                            <div class="bazi-pillar-col__hidden-list">
                                                <span class="bazi-pillar-col__hidden-chip"
                                                    >Nhâm <em>(Thương Quan)</em></span
                                                >
                                                <span class="bazi-pillar-col__hidden-chip"
                                                    >Giáp <em>(Chính Tài)</em></span
                                                >
                                            </div>
                                        </div>
                                        <footer class="bazi-pillar-col__foot">
                                            <strong class="bazi-pillar-col__napam">Bình Địa Mộc</strong>
                                            <span class="bazi-pillar-col__stage-pill">Trường sinh: Mộc Dục</span>
                                        </footer>
                                    </article>

                                    <!-- 3. TRỤ NGÀY -->
                                    <article
                                        class="bazi-pillar-col bazi-pillar-col--daymaster has-bento-tooltip"
                                        data-bazi-modal="pillar"
                                        data-pillar-idx="2"
                                    >
                                        <span class="bazi-pillar-col__bg-wrap" aria-hidden="true">
                                            <img
                                                src="./assets/icons/zodiac/cat.svg"
                                                alt=""
                                                class="bazi-pillar-col__watermark"
                                            />
                                        </span>
                                        <header class="bazi-pillar-col__head">
                                            <span class="bazi-pillar-col__pillar-name">TRỤ NGÀY</span>
                                            <span class="bazi-pillar-col__ten-god bazi-pillar-col__ten-god--master">
                                                Nhật Chủ
                                            </span>
                                        </header>
                                        <div class="bazi-pillar-col__main-chars">
                                            <div class="bazi-pillar-col__stem-box">
                                                <div class="bazi-pillar-col__char-info">
                                                    <small>Thiên Can (Âm Kim)</small>
                                                    <strong>Tân</strong>
                                                </div>
                                                <span class="bazi-pillar-col__char-icon">
                                                    <img src="./assets/icons/metal.svg" alt="" aria-hidden="true" />
                                                </span>
                                            </div>
                                            <div class="bazi-pillar-col__branch-box">
                                                <div class="bazi-pillar-col__char-info">
                                                    <small>Địa Chi (Mộc)</small>
                                                    <strong>Mão</strong>
                                                </div>
                                                <span
                                                    class="bazi-pillar-col__char-icon bazi-pillar-col__char-icon--zodiac"
                                                >
                                                    <img
                                                        src="./assets/icons/zodiac/cat.svg"
                                                        alt=""
                                                        aria-hidden="true"
                                                    />
                                                </span>
                                            </div>
                                        </div>
                                        <div class="bazi-pillar-col__hidden-stems">
                                            <span class="bazi-pillar-col__section-label">Tàng Can (Thập Thần)</span>
                                            <div class="bazi-pillar-col__hidden-list">
                                                <span class="bazi-pillar-col__hidden-chip"
                                                    >Ất <em>(Thiên Tài)</em></span
                                                >
                                            </div>
                                        </div>
                                        <footer class="bazi-pillar-col__foot">
                                            <strong class="bazi-pillar-col__napam">Tùng Bách Mộc</strong>
                                            <span class="bazi-pillar-col__stage-pill">Trường sinh: Tuyệt</span>
                                        </footer>
                                    </article>

                                    <!-- 4. TRỤ GIỜ -->
                                    <article
                                        class="bazi-pillar-col has-bento-tooltip"
                                        data-bazi-modal="pillar"
                                        data-pillar-idx="3"
                                    >
                                        <span class="bazi-pillar-col__bg-wrap" aria-hidden="true">
                                            <img
                                                src="./assets/icons/zodiac/pig.svg"
                                                alt=""
                                                class="bazi-pillar-col__watermark"
                                            />
                                        </span>
                                        <header class="bazi-pillar-col__head">
                                            <span class="bazi-pillar-col__pillar-name">TRỤ GIỜ</span>
                                            <span class="bazi-pillar-col__ten-god">Thiên Ấn</span>
                                        </header>
                                        <div class="bazi-pillar-col__main-chars">
                                            <div class="bazi-pillar-col__stem-box">
                                                <div class="bazi-pillar-col__char-info">
                                                    <small>Thiên Can (Âm Thổ)</small>
                                                    <strong>Kỷ</strong>
                                                </div>
                                                <span class="bazi-pillar-col__char-icon">
                                                    <img src="./assets/icons/earth.svg" alt="" aria-hidden="true" />
                                                </span>
                                            </div>
                                            <div class="bazi-pillar-col__branch-box">
                                                <div class="bazi-pillar-col__char-info">
                                                    <small>Địa Chi (Thủy)</small>
                                                    <strong>Hợi</strong>
                                                </div>
                                                <span
                                                    class="bazi-pillar-col__char-icon bazi-pillar-col__char-icon--zodiac"
                                                >
                                                    <img
                                                        src="./assets/icons/zodiac/pig.svg"
                                                        alt=""
                                                        aria-hidden="true"
                                                    />
                                                </span>
                                            </div>
                                        </div>
                                        <div class="bazi-pillar-col__hidden-stems">
                                            <span class="bazi-pillar-col__section-label">Tàng Can (Thập Thần)</span>
                                            <div class="bazi-pillar-col__hidden-list">
                                                <span class="bazi-pillar-col__hidden-chip"
                                                    >Nhâm <em>(Thương Quan)</em></span
                                                >
                                                <span class="bazi-pillar-col__hidden-chip"
                                                    >Giáp <em>(Chính Tài)</em></span
                                                >
                                            </div>
                                        </div>
                                        <footer class="bazi-pillar-col__foot">
                                            <strong class="bazi-pillar-col__napam">Bình Địa Mộc</strong>
                                            <span class="bazi-pillar-col__stage-pill">Trường sinh: Mộc Dục</span>
                                        </footer>
                                    </article>
                                </div>
                            </section>
                        </div>
                    </div>

                    <!-- ==================== CẶP NGANG 2: BIỂU ĐỒ NGŨ HÀNH & THẬP THẦN (5 CỘT) <-> DỤNG THẦN & CẢI VẬN (7 CỘT) ==================== -->
                    <div class="row bazi-page__pair-row">
                        <!-- CỘT TRÁI (5 CỘT PC): BIỂU ĐỒ LỰC LƯỢNG NGŨ HÀNH + 5 NHÓM THẬP THẦN (CÓ SCROLL ANIMATION) -->
                        <div class="col-5 col-lg-12 bazi-page__pair-col">
                            <section
                                class="bazi-card bazi-card--grow bazi-wuxing-card"
                                id="bazi-wuxing-section"
                                aria-labelledby="heading-wuxing-balance"
                            >
                                <header class="bazi-card__head">
                                    <div>
                                        <h2 class="bazi-card__title" id="heading-wuxing-balance">
                                            Biểu Đồ Lực Lượng Ngũ Hành
                                        </h2>
                                        <p class="bazi-card__sub">
                                            Tổng hợp từ 4 Thiên Can, 4 Địa Chi và các Tàng Can ẩn bên trong
                                        </p>
                                    </div>
                                    <span class="bazi-card__badge" id="bazi-missing-badge">Hội Tụ Đủ 5 Hành</span>
                                </header>

                                <div class="bazi-wuxing-card__stage">
                                    <div class="bazi-wuxing-card__svg-box" id="bazi-wuxing-svg-container"></div>

                                    <div class="bazi-wuxing-card__legend">
                                        <div class="bazi-wuxing-card__legend-item">
                                            <span class="bazi-wuxing-card__dot bazi-wuxing-card__dot--gen"></span>
                                            <span>Vòng tròn nét đứt: <strong>Ngũ Hành Tương Sinh</strong></span>
                                        </div>
                                        <div class="bazi-wuxing-card__legend-item">
                                            <span class="bazi-wuxing-card__dot bazi-wuxing-card__dot--ctrl"></span>
                                            <span>Ngôi sao 5 cánh: <strong>Ngũ Hành Tương Khắc</strong></span>
                                        </div>
                                        <p class="bazi-wuxing-card__summary-note" id="bazi-wuxing-summary-note">
                                            Dụng Thần cần ưu tiên: Hành Thổ &amp; Hành Kim.
                                        </p>
                                    </div>
                                </div>

                                <!-- 5 Thanh đo tỷ lệ phần trăm Kim - Mộc - Thủy - Hỏa - Thổ (Tự động chạy Animation khi cuộn tới) -->
                                <div class="bazi-elements-bars" id="bazi-elements-bars"></div>

                                <!-- Khối Phân Bổ 5 Nhóm Thập Thần (Phiên bản nâng cấp hoàn chỉnh thay cho kiểu cắt chữ ở Ảnh 6) -->
                                <div class="bazi-tengods-summary">
                                    <div class="bazi-tengods-summary__head">
                                        <h3 class="bazi-tengods-summary__title">Cấu Trúc 5 Nhóm Thập Thần Mệnh Cục</h3>
                                        <span class="bazi-tengods-summary__hint">Tính cả Can lộ &amp; Tàng can</span>
                                    </div>
                                    <div class="bazi-tengods-summary__grid" id="bazi-tengods-bars"></div>
                                </div>
                            </section>
                        </div>

                        <!-- CỘT PHẢI (7 CỘT PC): LUẬN GIẢI CƯỜNG NHƯỢC, DỤNG THẦN / HỶ THẦN & GỢI Ý PHONG THỦY (CÓ HOVER ANIMATION ICON) -->
                        <div class="col-7 col-lg-12 bazi-page__pair-col">
                            <section
                                class="bazi-card bazi-card--grow bazi-yongshin-card"
                                aria-labelledby="heading-yongshin"
                            >
                                <header class="bazi-card__head">
                                    <div>
                                        <h2 class="bazi-card__title" id="heading-yongshin">
                                            Dụng Thần, Hỷ Thần &amp; Phương Pháp Cân Bằng Mệnh Cục
                                        </h2>
                                        <p class="bazi-card__sub" id="bazi-strength-subtitle">
                                            Nhật Chủ Tân (Kim) có lực lượng Tỷ/Ấn đạt 30% (Thân Nhược). Dụng Thần ưu
                                            tiên số 1 là Hành Thổ (Ấn Tinh sinh trợ) và Hỷ Thần là Hành Kim (Tỷ Kiếp
                                            tương trợ).
                                        </p>
                                    </div>
                                    <span class="bazi-card__tag" id="bazi-strength-badge">
                                        Thân Nhược (Cần Sinh Trợ)
                                    </span>
                                </header>

                                <!-- 3 Thẻ Cốt Lõi: Dụng Thần | Hỷ Thần | Kỵ Thần (Có Watermark & Hover Animation Icon) -->
                                <div class="bazi-gods-grid" id="bazi-gods-grid"></div>

                                <!-- 4 Hộp Ứng Dụng Cải Vận Thực Tiễn (Có Icon động khi Hover) -->
                                <div class="bazi-remedy-grid" id="bazi-remedy-grid"></div>
                            </section>
                        </div>
                    </div>
                </div>

                <!-- ==================== TẦNG 4 (BENTO SOLE 3 - 4 - 1 ẤN TƯỢNG + ICON 12 CON GIÁP): CHU KỲ 8 ĐẠI VẬN (10 NĂM/VẬN) ==================== -->
                <section class="bazi-card bazi-luck-section" aria-labelledby="heading-major-luck">
                    <header class="bazi-card__head">
                        <div>
                            <h2 class="bazi-card__title" id="heading-major-luck">
                                Chu Kỳ 8 Đại Vận (10 Năm) &amp; Vận Trình Lưu Niên
                            </h2>
                            <p class="bazi-card__sub" id="bazi-luck-direction-note">
                                Mệnh Dương Nam • Thuận hành — Đại Vận khởi từ Trụ Tháng (Kỷ Hợi), mỗi đại vận cai quản
                                10 năm cuộc đời.
                            </p>
                        </div>

                        <div class="bazi-luck-section__meta">
                            <span class="bazi-card__tag" id="bazi-current-liunian-pill">
                                Lưu niên hiện tại: 2026 Bính Ngọ (Thiên Hà Thủy)
                            </span>
                        </div>
                    </header>

                    <!-- Lưới Bento Sole 3 - 4 - 1 (Hàng 1: 3 Card Tiền Vận | Hàng 2: 4 Card Trung Vận | Hàng 3: 1 Card Hậu Vận Full-Width) -->
                    <div class="bazi-luck-grid" id="bazi-luck-grid"></div>
                </section>
            </div>

            <!-- ==================== BENTO MODAL QUICK-VIEW GIẢI NGHĨA BÁT TỰ (#bazi-term-modal) ==================== -->
            <div
                class="day-term-modal"
                id="bazi-term-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="bazi-term-modal-title"
                hidden
            >
                <div class="day-term-modal__backdrop" id="bazi-term-modal-backdrop" aria-hidden="true"></div>

                <div class="day-term-modal__dialog" role="document">
                    <header class="day-term-modal__header">
                        <div class="day-term-modal__title-group">
                            <span class="day-term-modal__category" id="bazi-term-modal-category">Tứ Trụ Bát Tự</span>
                            <h3 class="day-term-modal__title" id="bazi-term-modal-title">Trụ Ngày (Nhật Chủ)</h3>
                        </div>

                        <button
                            type="button"
                            class="day-term-modal__close"
                            id="bazi-term-modal-close"
                            aria-label="Đóng hộp thoại giải nghĩa"
                            title="Đóng (Esc)"
                        >
                            &#10005;
                        </button>
                    </header>

                    <div class="day-term-modal__body">
                        <div class="day-term-modal__visual" id="bazi-term-modal-visual"></div>

                        <div class="day-term-modal__content">
                            <div class="day-term-modal__meta-pills" id="bazi-term-modal-pills"></div>

                            <div class="day-term-modal__box">
                                <h4 class="day-term-modal__box-title">Ý nghĩa &amp; Cấu trúc Mệnh lý</h4>
                                <p class="day-term-modal__desc" id="bazi-term-modal-desc"></p>
                            </div>

                            <div class="day-term-modal__box day-term-modal__box--advice">
                                <h4 class="day-term-modal__box-title">Lời khuyên ứng dụng &amp; Cân bằng Ngũ Hành</h4>
                                <p class="day-term-modal__advice" id="bazi-term-modal-advice"></p>
                            </div>
                        </div>
                    </div>

                    <footer class="day-term-modal__footer">
                        <button type="button" class="btn day-term-modal__btn-close" id="bazi-term-modal-cancel">
                            Đóng lại
                        </button>

                        <a href="./utilities.html" class="btn day-term-modal__btn-seo" id="bazi-term-modal-seo-link">
                            <span id="bazi-term-modal-seo-label">Tra cứu Từ điển Cổ học</span>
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
        <script src="./assets/js/bento-picker.js"></script>
        <script src="./assets/js/bazi.js"></script>
    </body>
</html>
```

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="noindex, follow" />
        <title>Đăng Nhập - Lịch Phong Thủy</title>
        <link rel="icon" type="image/png" href="./assets/favicon/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="./assets/favicon/favicon.svg" />
        <link rel="shortcut icon" href="./assets/favicon/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="./assets/favicon/apple-touch-icon.png" />
        <link rel="manifest" href="./assets/favicon/site.webmanifest" />
        <link rel="stylesheet" href="./assets/fonts/stylesheet.css" />
        <link rel="stylesheet" href="./assets/css/main.css" />
        <script src="./assets/js/script.js"></script>
    </head>

    <body class="auth-body" data-page="signin" itemscope itemtype="https://schema.org/WebPage">
        <header id="header" class="header"></header>
        <script>
            load("#header", "./templates/header.html");
        </script>

        <div id="sidebar-root"></div>
        <script>
            load("#sidebar-root", "./templates/sidebar.html");
        </script>

        <main id="main" class="main auth-page">
            <div class="container">
                <div class="auth-bento" data-auth-view="signin">
                    <!-- CỘT TRÁI: SHOWCASE NGŨ HÀNH -->
                    <aside class="auth-hero" aria-label="Quyền lợi thành viên Lịch Phong Thủy">
                        <div class="auth-hero__top">
                            <span class="auth-hero__badge">
                                <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="icon" />
                                <span>Không Gian Cá Nhân Hóa Ngũ Hành</span>
                            </span>

                            <h1 class="auth-hero__title" itemprop="name">Chào Mừng Trở Lại<br />Lịch Phong Thủy</h1>
                            <p class="auth-hero__desc">
                                Đăng nhập để tự động áp dụng bản mệnh Ngũ Hành, quản lý danh sách ngày sinh người thân
                                và mở nhanh Lá số Bát Tự trên mọi trang.
                            </p>
                        </div>

                        <ul class="auth-hero__perks">
                            <li class="auth-hero__perk">
                                <span class="auth-hero__perk-icon" aria-hidden="true">✦</span>
                                <div>
                                    <strong>Đồng bộ giao diện 5 Bản Mệnh</strong>
                                    <p>Tự động kích hoạt màu sắc tương sinh Kim, Mộc, Thủy, Hỏa hoặc Thổ.</p>
                                </div>
                            </li>
                            <li class="auth-hero__perk">
                                <span class="auth-hero__perk-icon" aria-hidden="true">✦</span>
                                <div>
                                    <strong>Lưu danh sách ngày sinh người thân</strong>
                                    <p>Tự động quy đổi Âm lịch, Nạp âm và mở nhanh Tứ Trụ chỉ với 1 lần chạm.</p>
                                </div>
                            </li>
                            <li class="auth-hero__perk">
                                <span class="auth-hero__perk-icon" aria-hidden="true">✦</span>
                                <div>
                                    <strong>Trọn bộ 10 Tiện ích Cổ học</strong>
                                    <p>Kinh Dịch 64 quẻ, Tarot 78 lá, Thần số học và Nhịp sinh học cá nhân.</p>
                                </div>
                            </li>
                        </ul>

                        <footer class="auth-hero__foot">
                            <a
                                href="./index.html"
                                class="auth-hero__back-link"
                                title="Quay về trang chủ xem Lịch Tháng"
                            >
                                <span aria-hidden="true">&#8592;</span>
                                <span>Quay về trang Lịch chính</span>
                            </a>

                            <img
                                src="./assets/icons/zodiac/dragon.svg"
                                alt=""
                                aria-hidden="true"
                                class="auth-hero__watermark"
                            />
                        </footer>
                    </aside>

                    <!-- CỘT PHẢI: BIỂU MẪU ĐĂNG NHẬP -->
                    <section class="auth-card" aria-labelledby="signin-heading">
                        <header class="auth-card__head">
                            <span class="auth-card__eyebrow">Tài khoản thành viên</span>
                            <h2 class="auth-card__title" id="signin-heading">Đăng nhập hệ thống</h2>
                            <p class="auth-card__sub">
                                Chưa có tài khoản?
                                <a href="./sign-up.html" class="auth-card__switch-link">Đăng ký miễn phí ngay</a>
                            </p>
                        </header>

                        <div
                            class="auth-alert"
                            id="signin-alert"
                            role="alert"
                            aria-live="assertive"
                            tabindex="-1"
                            hidden
                        ></div>

                        <form class="auth-form" id="form-signin" data-auth-form="signin" novalidate>
                            <div class="auth-form__group">
                                <label for="signin-email" class="auth-form__label">Địa chỉ Email</label>
                                <div class="auth-form__input-wrap">
                                    <input
                                        type="email"
                                        id="signin-email"
                                        name="email"
                                        class="auth-form__input"
                                        placeholder="nhap@email.vn"
                                        inputmode="email"
                                        autocomplete="email"
                                        required
                                        aria-invalid="false"
                                        aria-describedby="signin-email-error"
                                    />
                                </div>
                                <p class="auth-form__error" id="signin-email-error" role="alert" hidden></p>
                            </div>

                            <div class="auth-form__group">
                                <div class="auth-form__label-row">
                                    <label for="signin-password" class="auth-form__label">Mật khẩu</label>
                                    <a
                                        href="#!"
                                        class="auth-form__forgot"
                                        data-auth-action="forgot-hint"
                                        title="Nhận hướng dẫn đặt lại mật khẩu"
                                    >
                                        Quên mật khẩu?
                                    </a>
                                </div>
                                <div class="auth-form__input-wrap">
                                    <input
                                        type="password"
                                        id="signin-password"
                                        name="password"
                                        class="auth-form__input auth-form__input--password"
                                        placeholder="Nhập mật khẩu của bạn"
                                        autocomplete="current-password"
                                        required
                                        aria-invalid="false"
                                        aria-describedby="signin-password-error"
                                    />
                                    <button
                                        type="button"
                                        class="auth-form__eye-btn"
                                        data-toggle-password="signin-password"
                                        aria-label="Hiện mật khẩu"
                                        aria-pressed="false"
                                        aria-controls="signin-password"
                                        title="Bật hoặc tắt hiển thị mật khẩu"
                                    >
                                        <svg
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
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                            <circle cx="12" cy="12" r="3"></circle>
                                        </svg>
                                    </button>
                                </div>
                                <p class="auth-form__error" id="signin-password-error" role="alert" hidden></p>
                            </div>

                            <div class="auth-form__options">
                                <label class="auth-form__check">
                                    <input type="checkbox" id="signin-remember" name="remember" checked />
                                    <span>Ghi nhớ phiên đăng nhập trên thiết bị này</span>
                                </label>
                            </div>

                            <button type="submit" class="btn auth-form__submit">
                                <span>Đăng nhập ngay</span>
                                <span aria-hidden="true">&#8594;</span>
                            </button>

                            <button
                                type="button"
                                class="btn auth-form__demo-btn"
                                data-auth-action="demo-login"
                                title="Đăng nhập nhanh bằng tài khoản mẫu (Mật khẩu: Demo@1234)"
                            >
                                <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="icon" />
                                <span>Dùng thử tài khoản Demo (Xem nhanh Profile Toggle)</span>
                            </button>
                        </form>
                    </section>
                </div>
            </div>
        </main>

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
    </body>
</html>
```

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="noindex, follow" />
        <title>Đăng Ký Tài Khoản - Lịch Phong Thủy</title>
        <link rel="icon" type="image/png" href="./assets/favicon/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="./assets/favicon/favicon.svg" />
        <link rel="shortcut icon" href="./assets/favicon/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="./assets/favicon/apple-touch-icon.png" />
        <link rel="manifest" href="./assets/favicon/site.webmanifest" />
        <link rel="stylesheet" href="./assets/fonts/stylesheet.css" />
        <link rel="stylesheet" href="./assets/css/main.css" />
        <script src="./assets/js/script.js"></script>
    </head>

    <body class="auth-body" data-page="signup" itemscope itemtype="https://schema.org/WebPage">
        <header id="header" class="header"></header>
        <script>
            load("#header", "./templates/header.html");
        </script>

        <div id="sidebar-root"></div>
        <script>
            load("#sidebar-root", "./templates/sidebar.html");
        </script>

        <main id="main" class="main auth-page">
            <div class="container">
                <div class="auth-bento" data-auth-view="signup">
                    <!-- CỘT TRÁI: GIỚI THIỆU -->
                    <aside class="auth-hero" aria-label="Khởi tạo hồ sơ Bản mệnh Ngũ Hành">
                        <div class="auth-hero__top">
                            <span class="auth-hero__badge">
                                <img src="./assets/icons/ying-yang-2.svg" alt="" aria-hidden="true" class="icon" />
                                <span>Khởi Tạo Hồ Sơ Bản Mệnh</span>
                            </span>

                            <h1 class="auth-hero__title" itemprop="name">Tạo Tài Khoản<br />Lịch Phong Thủy</h1>
                            <p class="auth-hero__desc">
                                Thiết lập nhanh tên hiển thị, ngày sinh Dương lịch và Bản mệnh Ngũ Hành để đồng bộ giao
                                diện cũng như cá nhân hóa lá số Bát Tự.
                            </p>
                        </div>

                        <ul class="auth-hero__perks">
                            <li class="auth-hero__perk">
                                <span class="auth-hero__perk-icon" aria-hidden="true">01</span>
                                <div>
                                    <strong>Chọn Bản Mệnh Ngũ Hành</strong>
                                    <p>Giao diện toàn trang tự động chuyển sang Kim, Mộc, Thủy, Hỏa hoặc Thổ.</p>
                                </div>
                            </li>
                            <li class="auth-hero__perk">
                                <span class="auth-hero__perk-icon" aria-hidden="true">02</span>
                                <div>
                                    <strong>Kiểm tra độ mạnh mật khẩu trực quan</strong>
                                    <p>Đánh giá bảo mật theo thời gian thực ngay khi gõ bằng thẻ chuẩn HTML5.</p>
                                </div>
                            </li>
                            <li class="auth-hero__perk">
                                <span class="auth-hero__perk-icon" aria-hidden="true">03</span>
                                <div>
                                    <strong>Lưu trữ cục bộ an toàn</strong>
                                    <p>Quản lý hồ sơ, người thân và mật khẩu ngay trong trang Cá nhân.</p>
                                </div>
                            </li>
                        </ul>

                        <footer class="auth-hero__foot">
                            <a
                                href="./index.html"
                                class="auth-hero__back-link"
                                title="Quay về trang chủ xem Lịch Tháng"
                            >
                                <span aria-hidden="true">&#8592;</span>
                                <span>Quay về trang Lịch chính</span>
                            </a>

                            <img
                                src="./assets/icons/zodiac/horse.svg"
                                alt=""
                                aria-hidden="true"
                                class="auth-hero__watermark"
                            />
                        </footer>
                    </aside>

                    <!-- CỘT PHẢI: BIỂU MẪU ĐĂNG KÝ -->
                    <section class="auth-card" aria-labelledby="signup-heading">
                        <header class="auth-card__head">
                            <span class="auth-card__eyebrow">Thành viên mới</span>
                            <h2 class="auth-card__title" id="signup-heading">Đăng ký tài khoản</h2>
                            <p class="auth-card__sub">
                                Đã có tài khoản?
                                <a href="./sign-in.html" class="auth-card__switch-link">Đăng nhập tại đây</a>
                            </p>
                        </header>

                        <div
                            class="auth-alert"
                            id="signup-alert"
                            role="alert"
                            aria-live="assertive"
                            tabindex="-1"
                            hidden
                        ></div>

                        <form class="auth-form" id="form-signup" data-auth-form="signup" novalidate>
                            <div class="auth-form__row-2">
                                <div class="auth-form__group">
                                    <label for="signup-name" class="auth-form__label">Họ và tên hiển thị</label>
                                    <div class="auth-form__input-wrap">
                                        <input
                                            type="text"
                                            id="signup-name"
                                            name="fullname"
                                            class="auth-form__input"
                                            placeholder="Ví dụ: Minh Khôi"
                                            autocomplete="name"
                                            required
                                            aria-invalid="false"
                                            aria-describedby="signup-name-error"
                                        />
                                    </div>
                                    <p class="auth-form__error" id="signup-name-error" role="alert" hidden></p>
                                </div>

                                <div class="auth-form__group">
                                    <label for="signup-birthdate" class="auth-form__label">Ngày sinh (Tùy chọn)</label>
                                    <div class="auth-form__input-wrap">
                                        <input
                                            type="date"
                                            id="signup-birthdate"
                                            name="birthdate"
                                            class="auth-form__input"
                                            autocomplete="bday"
                                            title="Dùng để mở nhanh Lá số Bát Tự từ Profile"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div class="auth-form__group">
                                <label for="signup-email" class="auth-form__label">Địa chỉ Email</label>
                                <div class="auth-form__input-wrap">
                                    <input
                                        type="email"
                                        id="signup-email"
                                        name="email"
                                        class="auth-form__input"
                                        placeholder="nhap@email.vn"
                                        inputmode="email"
                                        autocomplete="email"
                                        required
                                        aria-invalid="false"
                                        aria-describedby="signup-email-error"
                                    />
                                </div>
                                <p class="auth-form__error" id="signup-email-error" role="alert" hidden></p>
                            </div>

                            <div class="auth-form__group">
                                <span class="auth-form__label" id="signup-element-label">
                                    Bản Mệnh Ngũ Hành (Tự động đổi màu giao diện)
                                </span>
                                <div
                                    class="auth-elements"
                                    role="group"
                                    aria-labelledby="signup-element-label"
                                    id="signup-element-group"
                                    data-element-picker="signup-element-input"
                                >
                                    <button
                                        type="button"
                                        class="auth-elements__btn"
                                        data-select-element="metal"
                                        aria-pressed="false"
                                        title="Mệnh Kim (Vàng kim)"
                                    >
                                        <img src="./assets/icons/metal.svg" alt="" aria-hidden="true" />
                                        <span>Kim</span>
                                    </button>
                                    <button
                                        type="button"
                                        class="auth-elements__btn"
                                        data-select-element="wood"
                                        aria-pressed="false"
                                        title="Mệnh Mộc (Xanh lục bảo)"
                                    >
                                        <img src="./assets/icons/wood.svg" alt="" aria-hidden="true" />
                                        <span>Mộc</span>
                                    </button>
                                    <button
                                        type="button"
                                        class="auth-elements__btn"
                                        data-select-element="water"
                                        aria-pressed="false"
                                        title="Mệnh Thủy (Xanh đại dương)"
                                    >
                                        <img src="./assets/icons/water.svg" alt="" aria-hidden="true" />
                                        <span>Thủy</span>
                                    </button>
                                    <button
                                        type="button"
                                        class="auth-elements__btn"
                                        data-select-element="fire"
                                        aria-pressed="false"
                                        title="Mệnh Hỏa (Đỏ chu sa)"
                                    >
                                        <img src="./assets/icons/fire.svg" alt="" aria-hidden="true" />
                                        <span>Hỏa</span>
                                    </button>
                                    <button
                                        type="button"
                                        class="auth-elements__btn is-active"
                                        data-select-element="earth"
                                        aria-pressed="true"
                                        title="Mệnh Thổ (Cam đất)"
                                    >
                                        <img src="./assets/icons/earth.svg" alt="" aria-hidden="true" />
                                        <span>Thổ</span>
                                    </button>
                                </div>
                                <input type="hidden" id="signup-element-input" name="element" value="earth" />
                            </div>

                            <div class="auth-form__group">
                                <label for="signup-password" class="auth-form__label">Mật khẩu</label>
                                <div class="auth-form__input-wrap">
                                    <input
                                        type="password"
                                        id="signup-password"
                                        name="password"
                                        class="auth-form__input auth-form__input--password"
                                        placeholder="Tối thiểu 8 ký tự (Hoa, thường, số, ký tự đặc biệt)"
                                        autocomplete="new-password"
                                        required
                                        aria-invalid="false"
                                        aria-describedby="signup-pw-strength-text signup-password-error"
                                    />
                                    <button
                                        type="button"
                                        class="auth-form__eye-btn"
                                        data-toggle-password="signup-password"
                                        aria-label="Hiện mật khẩu"
                                        aria-pressed="false"
                                        aria-controls="signup-password"
                                        title="Bật hoặc tắt hiển thị mật khẩu"
                                    >
                                        <svg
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
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                            <circle cx="12" cy="12" r="3"></circle>
                                        </svg>
                                    </button>
                                </div>

                                <div class="auth-strength">
                                    <meter
                                        id="signup-pw-meter"
                                        class="auth-strength__meter"
                                        min="0"
                                        max="4"
                                        low="2"
                                        high="3"
                                        optimum="4"
                                        value="0"
                                    >
                                        0/4
                                    </meter>
                                    <span class="auth-strength__label" id="signup-pw-strength-text" aria-live="polite">
                                        Độ mạnh mật khẩu: Chưa nhập
                                    </span>
                                </div>
                                <p class="auth-form__error" id="signup-password-error" role="alert" hidden></p>
                            </div>

                            <div class="auth-form__group">
                                <label for="signup-confirm" class="auth-form__label">Nhập lại mật khẩu</label>
                                <div class="auth-form__input-wrap">
                                    <input
                                        type="password"
                                        id="signup-confirm"
                                        name="confirmPassword"
                                        class="auth-form__input auth-form__input--password"
                                        placeholder="Nhập lại mật khẩu khớp ở trên"
                                        autocomplete="new-password"
                                        required
                                        aria-invalid="false"
                                        aria-describedby="signup-confirm-error"
                                    />
                                    <button
                                        type="button"
                                        class="auth-form__eye-btn"
                                        data-toggle-password="signup-confirm"
                                        aria-label="Hiện mật khẩu xác nhận"
                                        aria-pressed="false"
                                        aria-controls="signup-confirm"
                                        title="Bật hoặc tắt hiển thị mật khẩu xác nhận"
                                    >
                                        <svg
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
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                            <circle cx="12" cy="12" r="3"></circle>
                                        </svg>
                                    </button>
                                </div>
                                <p class="auth-form__error" id="signup-confirm-error" role="alert" hidden></p>
                            </div>

                            <div class="auth-form__options">
                                <label class="auth-form__check">
                                    <input
                                        type="checkbox"
                                        id="signup-terms"
                                        name="terms"
                                        required
                                        aria-describedby="signup-terms-error"
                                    />
                                    <span>
                                        Tôi đồng ý với
                                        <a
                                            href="./index.html"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            class="auth-card__switch-link"
                                        >
                                            Điều khoản sử dụng
                                        </a>
                                        &amp; Chính sách bảo mật.
                                    </span>
                                </label>
                                <p class="auth-form__error" id="signup-terms-error" role="alert" hidden></p>
                            </div>

                            <button type="submit" class="btn auth-form__submit">
                                <span>Tạo tài khoản &amp; Vào trang chủ</span>
                                <span aria-hidden="true">&#8594;</span>
                            </button>
                        </form>
                    </section>
                </div>
            </div>
        </main>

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
    </body>
</html>
```
