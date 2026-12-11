# lichvannien : tổng 7770 dòng

## bazi.html (689 dòng)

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

## clock.html (58 dòng)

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

## day.html (523 dòng)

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

## detail.html (282 dòng)

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Chi Tiết Nhân Vật &amp; Sự Kiện Lịch Sử - Lịch Phong Thủy</title>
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

        <!-- 3. Main Bento Grid: Trang Chi Tiết Nhân Vật & Sự Kiện Lịch Sử (GIAI ĐOẠN 4 TINH CHỈNH) -->
        <main id="main" class="main detail-page">
            <div class="container">
                <!-- THANH ĐIỀU HƯỚNG ĐẦU TRANG: Quay lại Lịch Tháng | Breadcrumb | Lật nhanh Sự kiện Trước/Sau -->
                <nav class="detail-page__top-bar" aria-label="Điều hướng bài viết lịch sử">
                    <div class="detail-page__top-left">
                        <a href="./index.html" class="btn detail-page__back-btn" id="detail-back-link">
                            <span aria-hidden="true">&#8592;</span>
                            <span>Quay lại Lịch Tháng</span>
                        </a>

                        <div class="detail-page__badges">
                            <span class="detail-page__cat-pill" id="article-cat-badge">Nhân vật lịch sử</span>
                            <span class="detail-page__date-pill" id="article-date-badge">Ngày 01/11</span>
                        </div>
                    </div>

                    <div class="detail-page__top-right">
                        <a
                            href="#!"
                            class="btn detail-page__step-btn"
                            id="detail-prev-item-btn"
                            title="Xem sự kiện trước đó trong tháng"
                        >
                            <span aria-hidden="true">&#10094;</span>
                            <span class="detail-page__step-text">Sự kiện trước</span>
                        </a>

                        <a
                            href="#!"
                            class="btn detail-page__step-btn"
                            id="detail-next-item-btn"
                            title="Xem sự kiện tiếp theo trong tháng"
                        >
                            <span class="detail-page__step-text">Sự kiện tiếp</span>
                            <span aria-hidden="true">&#10095;</span>
                        </a>

                        <button
                            type="button"
                            class="btn detail-page__share-btn"
                            id="detail-copy-link-btn"
                            title="Sao chép đường dẫn bài viết này"
                        >
                            <span id="detail-copy-label">Chia sẻ</span>
                        </button>
                    </div>
                </nav>

                <!-- ==================== TẦNG 1: BENTO HERO BANNER ==================== -->
                <article class="detail-hero" aria-labelledby="article-main-title">
                    <div class="row detail-hero__row">
                        <!-- Cột Trái (7 cột): Khung Ảnh Bìa 16:9 (Bấm vào để Phóng to Lightbox) -->
                        <div class="col-7 col-lg-12">
                            <figure class="detail-hero__media" id="detail-hero-figure" title="Bấm vào ảnh để phóng to">
                                <img
                                    src="./assets/images/calendar-covers/thang-11/nguyen-thi-minh-khai-01-11-1910-28-08-1941.jpg"
                                    alt="Hình ảnh nhân vật và sự kiện lịch sử"
                                    class="detail-hero__img"
                                    id="article-hero-img"
                                />
                                <button
                                    type="button"
                                    class="detail-hero__zoom-badge"
                                    id="detail-zoom-trigger"
                                    aria-label="Phóng to hình ảnh"
                                >
                                    <span>🔍 Phóng to ảnh</span>
                                </button>
                            </figure>
                        </div>

                        <!-- Cột Phải (5 cột): Tiêu đề, Dịp kỷ niệm & Câu nói bất hủ -->
                        <div class="col-5 col-lg-12">
                            <div class="detail-hero__info">
                                <div class="detail-hero__eyebrow-group">
                                    <span class="detail-hero__occasion-tag" id="article-occasion-tag">
                                        <img
                                            src="./assets/icons/sparkle.svg"
                                            alt=""
                                            aria-hidden="true"
                                            class="detail-hero__occasion-icon"
                                        />
                                        <span id="article-occasion-text">
                                            Kỷ niệm ngày sinh Nguyễn Thị Minh Khai (01/11/1910)
                                        </span>
                                    </span>

                                    <h1 class="detail-hero__title" id="article-main-title">Nguyễn Thị Minh Khai</h1>
                                </div>

                                <blockquote class="detail-hero__quote-box">
                                    <p class="detail-hero__quote-text" id="article-quote-text">
                                        "Vững dạ bền gan hỡi đồng chí. Máu hồng tưới xót nẻo đường quê."
                                    </p>
                                    <cite class="detail-hero__quote-author" id="article-quote-author">
                                        — Nguyễn Thị Minh Khai
                                    </cite>
                                </blockquote>

                                <div class="detail-hero__action-row">
                                    <a
                                        href="./index.html"
                                        class="btn detail-hero__calendar-btn"
                                        id="article-view-on-cal-btn"
                                    >
                                        <img src="./assets/icons/calendar.svg" alt="" aria-hidden="true" class="icon" />
                                        <span>Xem tờ lịch Bloc ngày này</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- DẢI 4 BENTO STAT CARDS (Có Icon Con Giáp & Icon Ngũ Hành đồng bộ với Converter Modal) -->
                    <div class="detail-hero__stats-grid" aria-label="Thông số Âm Dương và Phong thủy của ngày kỷ niệm">
                        <!-- Card 1: Ngày Dương Lịch -->
                        <div class="detail-stat-card">
                            <div class="detail-stat-card__icon-box">
                                <img
                                    src="./assets/icons/calendar.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="detail-stat-card__icon icon"
                                />
                            </div>
                            <div class="detail-stat-card__content">
                                <span class="detail-stat-card__label">Ngày kỷ niệm (Dương lịch)</span>
                                <strong class="detail-stat-card__value" id="article-solar-date">01/11/2026</strong>
                                <span class="detail-stat-card__sub" id="article-weekday-sub">CHỦ NHẬT • SUNDAY</span>
                            </div>
                        </div>

                        <!-- Card 2: Ngày Âm Lịch & Con Giáp Năm -->
                        <div class="detail-stat-card">
                            <div class="detail-stat-card__icon-box">
                                <img
                                    src="./assets/icons/zodiac/horse.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="detail-stat-card__zodiac"
                                    id="article-year-zodiac-icon"
                                />
                            </div>
                            <div class="detail-stat-card__content">
                                <span class="detail-stat-card__label">Âm lịch tương ứng</span>
                                <strong class="detail-stat-card__value" id="article-lunar-date">23/09 Bính Ngọ</strong>
                                <span class="detail-stat-card__sub" id="article-lunar-month-sub">Tháng Chín (Đủ)</span>
                            </div>
                            <img
                                src="./assets/icons/zodiac/horse.svg"
                                alt=""
                                aria-hidden="true"
                                class="detail-stat-card__bg-zodiac"
                                id="article-year-zodiac-bg"
                            />
                        </div>

                        <!-- Card 3: Can Chi Ngày & Con Giáp Ngày -->
                        <div class="detail-stat-card">
                            <div class="detail-stat-card__icon-box">
                                <img
                                    src="./assets/icons/zodiac/cat.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="detail-stat-card__zodiac"
                                    id="article-day-zodiac-icon"
                                />
                            </div>
                            <div class="detail-stat-card__content">
                                <span class="detail-stat-card__label">Can chi ngày</span>
                                <strong class="detail-stat-card__value" id="article-canchi-date">Ngày Kỷ Mão</strong>
                                <span class="detail-stat-card__sub" id="article-fortune-sub">Tháng Mậu Tuất</span>
                            </div>
                            <img
                                src="./assets/icons/zodiac/cat.svg"
                                alt=""
                                aria-hidden="true"
                                class="detail-stat-card__bg-zodiac"
                                id="article-day-zodiac-bg"
                            />
                        </div>

                        <!-- Card 4: Nạp Âm Ngũ Hành & Tiết Khí -->
                        <div class="detail-stat-card">
                            <div class="detail-stat-card__icon-box">
                                <img
                                    src="./assets/icons/earth.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="detail-stat-card__icon"
                                    id="article-element-icon"
                                />
                            </div>
                            <div class="detail-stat-card__content">
                                <span class="detail-stat-card__label">Nạp âm &amp; Tiết khí</span>
                                <strong class="detail-stat-card__value" id="article-napam-val">Thành Đầu Thổ</strong>
                                <span class="detail-stat-card__sub" id="article-term-sub">Tiết Sương Giáng</span>
                            </div>
                        </div>
                    </div>
                </article>

                <!-- ==================== TẦNG 2: NỘI DUNG CHI TIẾT (8 CỘT) & SIDEBAR SỰ KIỆN THÁNG (4 CỘT) ==================== -->
                <div class="row detail-page__content-row">
                    <!-- Cột Trái (8 cột): Tiểu sử / Diễn biến + Thư viện ảnh + Nguồn sử liệu -->
                    <div class="col-8 col-lg-12">
                        <section class="detail-article" aria-label="Nội dung chi tiết nhân vật và sự kiện">
                            <header class="detail-article__head">
                                <h2 class="detail-article__heading">Tiểu sử &amp; Dấu ấn Lịch sử</h2>
                                <span class="detail-article__type-tag" id="article-type-label">Danh nhân Việt Nam</span>
                            </header>

                            <!-- Nội dung văn bản chia đoạn rõ ràng, dễ đọc -->
                            <div class="detail-article__body" id="article-body-content">
                                <p>Đang tải dữ liệu lịch sử...</p>
                            </div>

                            <!-- Thư viện hình ảnh tư liệu lấy từ ./assets/images/{figures|events}/{folder}/ -->
                            <div class="detail-gallery" id="article-gallery-section">
                                <div class="detail-gallery__head">
                                    <div class="detail-gallery__title-group">
                                        <h3 class="detail-gallery__title">Tư liệu Hình ảnh Lưu trữ</h3>
                                        <p class="detail-gallery__sub">Hình ảnh nhân vật và bối cảnh lịch sử</p>
                                    </div>

                                    <span class="detail-gallery__hint-badge">
                                        <span aria-hidden="true">🔍</span>
                                        <span>Bấm vào ảnh để phóng to</span>
                                    </span>
                                </div>

                                <div class="detail-gallery__grid" id="article-gallery-grid"></div>
                            </div>

                            <!-- Nguồn sử liệu tham khảo (historical_sources từ JSON) -->
                            <footer class="detail-sources" id="article-sources-box">
                                <h3 class="detail-sources__title">📚 Nguồn sử liệu &amp; Tài liệu tham khảo</h3>
                                <ul class="detail-sources__list" id="article-sources-list"></ul>
                            </footer>
                        </section>
                    </div>

                    <!-- Cột Phải Sticky (4 cột): Danh sách sự kiện khác trong tháng + Bộ lọc nhanh -->
                    <div class="col-4 col-lg-12">
                        <aside class="detail-sidebar" aria-label="Sự kiện khác trong cùng tháng">
                            <div class="detail-sidebar__card">
                                <div class="detail-sidebar__head">
                                    <h2 class="detail-sidebar__title" id="related-month-title">Sự kiện Tháng 11</h2>
                                    <span class="detail-sidebar__count" id="related-events-count">0 mục</span>
                                </div>

                                <!-- Bộ lọc nhanh Tất cả / Việt Nam / Quốc tế -->
                                <div class="detail-sidebar__filters" role="group" aria-label="Lọc sự kiện trong tháng">
                                    <button
                                        type="button"
                                        class="detail-sidebar__filter-btn is-active"
                                        data-related-filter="all"
                                    >
                                        Tất cả
                                    </button>
                                    <button type="button" class="detail-sidebar__filter-btn" data-related-filter="vn">
                                        Việt Nam
                                    </button>
                                    <button type="button" class="detail-sidebar__filter-btn" data-related-filter="intl">
                                        Quốc tế
                                    </button>
                                </div>

                                <div class="detail-sidebar__list" id="related-events-list"></div>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </main>

        <!-- HỘP THOẠI PHÓNG TO ẢNH (LIGHTBOX MODAL) -->
        <div
            class="detail-lightbox"
            id="detail-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Xem ảnh phóng to"
            hidden
        >
            <div class="detail-lightbox__backdrop" id="detail-lightbox-backdrop"></div>
            <figure class="detail-lightbox__figure">
                <button
                    type="button"
                    class="detail-lightbox__close"
                    id="detail-lightbox-close"
                    aria-label="Đóng ảnh phóng to"
                >
                    &#10005;
                </button>
                <img src="" alt="" class="detail-lightbox__img" id="detail-lightbox-img" />
                <figcaption class="detail-lightbox__caption" id="detail-lightbox-caption"></figcaption>
            </figure>
        </div>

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
        <script src="./assets/js/detail.js"></script>
    </body>
</html>
```

## festival.html (75 dòng)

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

## iching-detail.html (367 dòng)

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Chi Tiết 64 Quẻ Kinh Dịch (Chu Dịch) - Lịch Phong Thủy</title>
        <meta
            name="description"
            content="Luận giải chi tiết 64 Quẻ Kinh Dịch chuẩn Văn Vương: Thẻ bài Kinh Dịch minh họa, Đồ hình 6 hào, Nội Ngoại quái, Thoán Từ, Tượng Từ, lời khuyên ứng dụng và 3 quẻ biến liên quan."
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

        <!-- 3. Main Bento Detail: Chi Tiết Quẻ Kinh Dịch -->
        <main id="main" class="main detail-page div-detail-page" itemscope itemtype="https://schema.org/Article">
            <div class="container">
                <!-- THANH ĐIỀU HƯỚNG ĐẦU TRANG -->
                <nav class="detail-page__top-bar" aria-label="Điều hướng chi tiết 64 Quẻ Kinh Dịch">
                    <div class="detail-page__top-left">
                        <a
                            href="./utilities.html#divination/iching"
                            class="btn detail-page__back-btn"
                            id="icd-back-link"
                            title="Quay về trang Gieo Quẻ Kinh Dịch"
                        >
                            <span aria-hidden="true">&#8592;</span>
                            <span>Quay lại Gieo Quẻ</span>
                        </a>

                        <div class="detail-page__badges">
                            <span class="detail-page__cat-pill" id="icd-num-badge">Quẻ số 14</span>
                            <span class="detail-page__date-pill" id="icd-fortune-badge" data-status-code="dai_cat">
                                Đại Cát
                            </span>
                        </div>
                    </div>

                    <div class="detail-page__top-right">
                        <a
                            href="./iching-detail.html?slug=13-thien-hoa-dong-nhan&num=13"
                            class="btn detail-page__step-btn"
                            id="icd-prev-btn"
                            title="Xem quẻ đứng trước"
                        >
                            <span aria-hidden="true">&#10094;</span>
                            <span class="detail-page__step-text">Quẻ trước</span>
                        </a>

                        <a
                            href="./iching-detail.html?slug=15-dia-son-khiem&num=15"
                            class="btn detail-page__step-btn"
                            id="icd-next-btn"
                            title="Xem quẻ kế tiếp"
                        >
                            <span class="detail-page__step-text">Quẻ tiếp</span>
                            <span aria-hidden="true">&#10095;</span>
                        </a>

                        <button
                            type="button"
                            class="btn detail-page__share-btn"
                            id="icd-share-btn"
                            title="Sao chép liên kết quẻ Kinh Dịch này"
                        >
                            <span id="icd-share-label" aria-live="polite">Chia sẻ</span>
                        </button>
                    </div>
                </nav>

                <!-- TẦNG 1: HERO BENTO QUẺ KINH DỊCH (THẺ BÀI 2:3 800x1200) -->
                <article class="detail-hero div-detail-hero" aria-labelledby="icd-main-title">
                    <div class="div-detail-hero__iching-grid iching-hero-grid">
                        <!-- CỘT TRÁI: THẺ BÀI KINH DỊCH 2:3 & ĐỒ HÌNH 6 HÀO -->
                        <div
                            class="iching-card"
                            id="icd-card-shell"
                            itemscope
                            itemtype="https://schema.org/VisualArtwork"
                            data-hex-id="14"
                            data-hex-slug="14-hoa-thien-dai-huu"
                            data-element="metal"
                            data-fortune-code="dai_cat"
                            data-ma-hao="111101"
                        >
                            <meta itemprop="artform" content="Traditional I Ching Card Illustration" />
                            <meta itemprop="keywords" id="icd-schema-keywords" content="Đại Hữu, Kinh Dịch" />

                            <figure
                                class="iching-card__poster"
                                id="icd-card-figure"
                                role="button"
                                tabindex="0"
                                aria-haspopup="dialog"
                                aria-controls="detail-lightbox"
                                aria-label="Phóng to thẻ bài Quẻ số 14: Hỏa Thiên Đại Hữu"
                                title="Bấm hoặc nhấn Enter để phóng to thẻ bài Kinh Dịch"
                                data-card-action="zoom"
                                data-full-src="./assets/icons/iching/14-dai-huu.svg"
                                data-caption="Quẻ 14: Hỏa Thiên Đại Hữu"
                            >
                                <div class="iching-card__top-meta">
                                    <span class="iching-card__num" id="icd-card-num" title="Số thứ tự quẻ">#14</span>
                                    <span
                                        class="iching-card__hanzi"
                                        id="icd-card-hanzi"
                                        lang="zh-Hant"
                                        title="Hán tự Phồn thể của quẻ"
                                        hidden
                                    ></span>
                                    <span class="iching-card__status" id="icd-card-status" data-status-code="dai_cat">
                                        Đại Cát
                                    </span>
                                </div>

                                <img
                                    id="icd-hero-svg"
                                    src="./assets/icons/iching/14-dai-huu.svg"
                                    alt="Thẻ bài Kinh Dịch Quẻ số 14: Hỏa Thiên Đại Hữu"
                                    width="800"
                                    height="1200"
                                    decoding="async"
                                    itemprop="image"
                                    class="iching-card__img"
                                />

                                <figcaption class="iching-card__caption">
                                    <strong class="iching-card__caption-title" id="icd-card-title" itemprop="name">
                                        Hỏa Thiên Đại Hữu
                                    </strong>
                                    <span class="iching-card__focal" id="icd-card-focal" hidden></span>
                                    <span class="iching-card__zoom-pill" aria-hidden="true">
                                        <span class="util-ico util-ico--search" aria-hidden="true"></span>
                                        <span>Phóng to lá bài</span>
                                    </span>
                                </figcaption>
                            </figure>

                            <!-- 6 Vạch Hào xếp từ dưới lên trên -->
                            <div
                                class="div-detail-hero__lines-stack iching-card__lines-box"
                                id="icd-lines-stack"
                                aria-hidden="true"
                            ></div>
                        </div>

                        <!-- CỘT PHẢI: BENTO THÔNG TIN CHÍNH + THOÁN TỪ + GIẢI NGHĨA 2 VẾ SONG SONG -->
                        <div class="detail-hero__info">
                            <div class="iching-hero-head">
                                <span class="detail-hero__occasion-tag">
                                    <img
                                        src="./assets/icons/ying-yang-2.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="detail-hero__occasion-icon icon"
                                    />
                                    <span id="icd-trigrams-eyebrow">Thượng ☲ Ly (Lửa) • Hạ ☰ Càn (Trời)</span>
                                </span>

                                <h1 class="detail-hero__title" id="icd-main-title" itemprop="headline">
                                    Quẻ 14: Hỏa Thiên Đại Hữu
                                </h1>
                                <p class="div-detail-hero__subtitle" id="icd-full-name" itemprop="description">
                                    Hỏa Thiên Đại Hữu (Càn hạ - Ly thượng)
                                </p>

                                <!-- Tượng quẻ & Dải Từ khóa -->
                                <div class="iching-card-meta" id="icd-card-meta-box" hidden>
                                    <div class="iching-card-meta__omens" id="icd-omen-list"></div>
                                    <ul
                                        class="iching-card-meta__keywords"
                                        id="icd-keywords-list"
                                        aria-label="Từ khóa cốt lõi của quẻ"
                                    ></ul>
                                </div>
                            </div>

                            <blockquote class="detail-hero__quote-box">
                                <p class="detail-hero__quote-text" id="icd-hero-quote"></p>
                                <cite class="detail-hero__quote-author" id="icd-hero-cite">— Chu Dịch • Thoán Từ</cite>
                            </blockquote>

                            <!-- Giải nghĩa 2 vế Trái / Phải dạng Bento 2 cột luôn hiển thị -->
                            <div
                                class="iching-pair-box"
                                id="icd-pair-wrapper"
                                role="region"
                                aria-label="Giải nghĩa 2 vế trái phải của thẻ bài"
                                hidden
                            >
                                <div class="iching-pair-box__panel" id="icd-card-pair-panel">
                                    <div class="iching-pair-box__col">
                                        <strong>Vế trái (Tượng Quẻ)</strong>
                                        <p id="icd-pair-left"></p>
                                    </div>
                                    <div class="iching-pair-box__col">
                                        <strong>Vế phải (Lời Răn)</strong>
                                        <p id="icd-pair-right"></p>
                                    </div>
                                </div>
                            </div>

                            <div class="detail-hero__action-row">
                                <a
                                    href="./utilities.html#divination/iching"
                                    class="btn detail-hero__calendar-btn"
                                    title="Mở công cụ gieo 3 đồng xu Lục Hào"
                                >
                                    <img src="./assets/icons/ying-yang-2.svg" alt="" aria-hidden="true" class="icon" />
                                    <span>Gieo quẻ mới ngay</span>
                                </a>
                                <a
                                    href="./bazi.html"
                                    class="btn detail-page__step-btn"
                                    title="Mở công cụ Lập Lá Số Bát Tự Tử Bình"
                                >
                                    <span>Đối chiếu Bát Tự <span aria-hidden="true">&#8594;</span></span>
                                </a>
                            </div>
                        </div>
                    </div>

                    <!-- DẢI 4 THẺ THÔNG SỐ CẤU TRÚC QUẺ (CÓ MICRO-ANIMATION CHO ICON) -->
                    <div class="detail-hero__stats-grid" aria-label="Thông số cấu trúc quẻ Kinh Dịch">
                        <div class="detail-stat-card" title="Thứ tự quẻ theo Kinh Dịch Văn Vương">
                            <div class="detail-stat-card__icon-box">
                                <img
                                    src="./assets/icons/ying-yang-2.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="detail-stat-card__zodiac detail-stat-card__zodiac--spin"
                                />
                            </div>
                            <div class="detail-stat-card__content">
                                <span class="detail-stat-card__label">Thứ tự Văn Vương</span>
                                <strong class="detail-stat-card__value" id="icd-stat-num">Quẻ #14 / 64</strong>
                                <span class="detail-stat-card__sub" id="icd-stat-short">Quẻ Đại Hữu</span>
                            </div>
                        </div>

                        <div class="detail-stat-card" title="Mức độ cát hung và tỷ lệ hào Dương / Âm">
                            <div class="detail-stat-card__icon-box">
                                <img
                                    src="./assets/icons/sparkle.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="detail-stat-card__zodiac detail-stat-card__zodiac--twinkle"
                                />
                            </div>
                            <div class="detail-stat-card__content">
                                <span class="detail-stat-card__label">Tính chất cát hung</span>
                                <strong class="detail-stat-card__value" id="icd-stat-fortune">Đại Cát</strong>
                                <span class="detail-stat-card__sub" id="icd-stat-ratio">5 Dương • 1 Âm</span>
                            </div>
                        </div>

                        <div
                            class="detail-stat-card"
                            id="icd-stat-lower-card"
                            title="Hạ quái đại diện nền tảng bên trong"
                        >
                            <div class="detail-stat-card__icon-box">
                                <img
                                    src="./assets/icons/fengshui/lucdieu-daian.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="detail-stat-card__zodiac detail-stat-card__zodiac--float"
                                />
                            </div>
                            <div class="detail-stat-card__content">
                                <span class="detail-stat-card__label">Nội quái (Hạ quái)</span>
                                <strong class="detail-stat-card__value" id="icd-stat-lower">☰ Càn (Trời)</strong>
                                <span class="detail-stat-card__sub" id="icd-stat-lower-sub">
                                    Hào 1 – 2 – 3 (Nền tảng)
                                </span>
                            </div>
                        </div>

                        <div
                            class="detail-stat-card"
                            id="icd-stat-upper-card"
                            title="Thượng quái đại diện biểu hiện bên ngoài"
                        >
                            <div class="detail-stat-card__icon-box">
                                <img
                                    src="./assets/icons/fengshui/hoang-dao.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="detail-stat-card__zodiac detail-stat-card__zodiac--sun"
                                />
                            </div>
                            <div class="detail-stat-card__content">
                                <span class="detail-stat-card__label">Ngoại quái (Thượng quái)</span>
                                <strong class="detail-stat-card__value" id="icd-stat-upper">☲ Ly (Lửa)</strong>
                                <span class="detail-stat-card__sub" id="icd-stat-upper-sub">
                                    Hào 4 – 5 – 6 (Biểu hiện)
                                </span>
                            </div>
                        </div>
                    </div>
                </article>

                <!-- TẦNG 2: NỘI DUNG LUẬN GIẢI (8 CỘT) & SIDEBAR 64 QUẺ (4 CỘT) -->
                <div class="row detail-page__content-row">
                    <div class="col-8 col-lg-12">
                        <section
                            class="detail-article"
                            aria-label="Luận giải chi tiết quẻ Kinh Dịch"
                            itemprop="articleBody"
                        >
                            <header class="detail-article__head">
                                <h2 class="detail-article__heading">Luận Giải Chi Tiết &amp; Ứng Dụng</h2>
                                <span class="detail-article__type-tag" id="icd-article-tag">Chu Dịch 64 Quẻ</span>
                            </header>

                            <!-- BENTO 2 TRÊN – 1 DƯỚI -->
                            <div class="div-detail-blocks">
                                <article class="div-detail-block">
                                    <h3 class="div-detail-block__title">1. Thoán Từ (Lời Phán Chung Của Quẻ)</h3>
                                    <p class="div-detail-block__text" id="icd-body-judgment"></p>
                                </article>

                                <article class="div-detail-block">
                                    <h3 class="div-detail-block__title">
                                        2. Tượng Từ (Hình Tượng Tự Nhiên &amp; Đạo Lý)
                                    </h3>
                                    <p class="div-detail-block__text" id="icd-body-image"></p>
                                </article>

                                <article class="div-detail-block div-detail-block--highlight">
                                    <h3 class="div-detail-block__title">
                                        3. Diễn Giải Thực Tiễn &amp; Lời Khuyên Hành Động
                                    </h3>
                                    <p class="div-detail-block__text" id="icd-body-advice"></p>
                                </article>
                            </div>

                            <!-- 3 QUẺ BIẾN LIÊN QUAN (TỰ ĐỘNG TÍNH TỪ 6 HÀO) -->
                            <section class="div-related-section" aria-labelledby="icd-related-heading">
                                <header class="div-related-section__head">
                                    <div>
                                        <h3 class="div-related-section__title" id="icd-related-heading">
                                            3 Quẻ Biến Liên Quan (Hỗ Quái • Thác Quái • Tống Quái)
                                        </h3>
                                        <p class="div-related-section__sub">
                                            Khám phá diễn biến ẩn sâu bên trong, mặt đối lập và góc nhìn đảo ngược của
                                            quẻ này
                                        </p>
                                    </div>
                                </header>

                                <div class="div-related-grid" id="icd-related-grid"></div>
                            </section>
                        </section>
                    </div>

                    <!-- SIDEBAR PHẢI STICKY: TRA CỨU NHANH 64 QUẺ -->
                    <div class="col-4 col-lg-12">
                        <aside class="detail-sidebar" aria-label="Danh sách tra cứu nhanh 64 Quẻ Kinh Dịch">
                            <div class="detail-sidebar__card">
                                <div class="detail-sidebar__head">
                                    <h2 class="detail-sidebar__title">64 Quẻ Kinh Dịch</h2>
                                    <span class="detail-sidebar__count" id="icd-sidebar-count">64 quẻ</span>
                                </div>

                                <div class="div-sidebar-search" role="search">
                                    <label for="icd-sidebar-search" class="util-sr-only">Tìm nhanh trong 64 quẻ</label>
                                    <input
                                        type="search"
                                        id="icd-sidebar-search"
                                        class="util-field__input"
                                        placeholder="Tìm số hoặc tên quẻ..."
                                    />
                                </div>

                                <div
                                    class="div-sidebar-chips"
                                    id="icd-sidebar-filters"
                                    role="group"
                                    aria-label="Lọc 64 quẻ theo cát hung"
                                >
                                    <button
                                        type="button"
                                        class="div-sidebar-chip is-active"
                                        data-icd-filter="all"
                                        aria-pressed="true"
                                        aria-controls="icd-sidebar-list"
                                    >
                                        Tất cả
                                    </button>
                                    <button
                                        type="button"
                                        class="div-sidebar-chip"
                                        data-icd-filter="dai_cat"
                                        aria-pressed="false"
                                        aria-controls="icd-sidebar-list"
                                    >
                                        Đại Cát
                                    </button>
                                    <button
                                        type="button"
                                        class="div-sidebar-chip"
                                        data-icd-filter="cat"
                                        aria-pressed="false"
                                        aria-controls="icd-sidebar-list"
                                    >
                                        Cát
                                    </button>
                                    <button
                                        type="button"
                                        class="div-sidebar-chip"
                                        data-icd-filter="binh_hoa"
                                        aria-pressed="false"
                                        aria-controls="icd-sidebar-list"
                                    >
                                        Bình Hòa
                                    </button>
                                    <button
                                        type="button"
                                        class="div-sidebar-chip"
                                        data-icd-filter="tieu_hung"
                                        aria-pressed="false"
                                        aria-controls="icd-sidebar-list"
                                    >
                                        Tiểu Hung
                                    </button>
                                    <button
                                        type="button"
                                        class="div-sidebar-chip"
                                        data-icd-filter="hung"
                                        aria-pressed="false"
                                        aria-controls="icd-sidebar-list"
                                    >
                                        Hung
                                    </button>
                                </div>

                                <div class="detail-sidebar__list" id="icd-sidebar-list"></div>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </main>

        <!-- LIGHTBOX PHÓNG TO THẺ BÀI KINH DỊCH -->
        <div
            class="detail-lightbox"
            id="detail-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Xem thẻ bài Kinh Dịch phóng to"
            hidden
        >
            <div class="detail-lightbox__backdrop" id="detail-lightbox-backdrop" aria-hidden="true"></div>
            <figure class="detail-lightbox__figure">
                <button
                    type="button"
                    class="detail-lightbox__close"
                    id="detail-lightbox-close"
                    aria-label="Đóng ảnh phóng to"
                    title="Đóng (Esc)"
                >
                    &#10005;
                </button>
                <img src="" alt="" class="detail-lightbox__img iching-lightbox-img" id="detail-lightbox-img" />
                <figcaption class="detail-lightbox__caption" id="detail-lightbox-caption"></figcaption>
            </figure>
        </div>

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
        <script src="./assets/js/app-utils.js"></script>
        <script src="./assets/js/iching-detail.js"></script>
    </body>
</html>
```

## index.html (383 dòng)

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

## numerology-detail.html (352 dòng)

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Chi Tiết 60 Lá Bài Thần Số Học Pythagoras - Lịch Phong Thủy</title>
        <meta
            name="description"
            content="Giải nghĩa chi tiết bộ 60 lá bài Thần Số Học Pythagoras: Đường Đời, Số Bậc Thầy, Nợ Nghiệp và Số Hợp cùng nguyên mẫu, hành tinh chủ quản và bài học trưởng thành."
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

        <!-- 3. Main Bento Detail: Chi Tiết 60 Lá Thần Số Học -->
        <main
            id="main"
            class="main detail-page div-detail-page numerology-detail-page"
            itemscope
            itemtype="https://schema.org/Article"
        >
            <div class="container">
                <!-- THANH ĐIỀU HƯỚNG ĐẦU TRANG -->
                <nav class="detail-page__top-bar" aria-label="Điều hướng chi tiết 60 Lá Thần Số Học">
                    <div class="detail-page__top-left">
                        <a
                            href="./utilities.html#numerology"
                            class="btn detail-page__back-btn"
                            id="nmd-back-link"
                            title="Quay về công cụ Thần Số Học Pythagoras"
                        >
                            <span aria-hidden="true">&#8592;</span>
                            <span>Quay lại Thần Số Học</span>
                        </a>

                        <div class="detail-page__badges">
                            <span class="detail-page__cat-pill" id="nmd-group-badge" data-group-code="life_path">
                                Đường Đời
                            </span>
                            <span class="detail-page__date-pill" id="nmd-id-badge">Số #01 / 60</span>
                        </div>
                    </div>

                    <div class="detail-page__top-right">
                        <a
                            href="./numerology-detail.html?slug=60-an-nhien"
                            class="btn detail-page__step-btn"
                            id="nmd-prev-btn"
                            title="Xem lá số đứng trước"
                        >
                            <span aria-hidden="true">&#10094;</span>
                            <span class="detail-page__step-text">Số trước</span>
                        </a>

                        <a
                            href="./numerology-detail.html?slug=02-hai-hoa"
                            class="btn detail-page__step-btn"
                            id="nmd-next-btn"
                            title="Xem lá số kế tiếp"
                        >
                            <span class="detail-page__step-text">Số tiếp</span>
                            <span aria-hidden="true">&#10095;</span>
                        </a>

                        <button
                            type="button"
                            class="btn detail-page__share-btn"
                            id="nmd-share-btn"
                            title="Sao chép liên kết lá bài Thần Số Học này"
                        >
                            <span id="nmd-share-label" aria-live="polite">Chia sẻ</span>
                        </button>
                    </div>
                </nav>

                <!-- TẦNG 1: HERO BENTO THẺ BÀI THẦN SỐ HỌC 2:3 -->
                <article class="detail-hero div-detail-hero" aria-labelledby="nmd-main-title">
                    <div class="numerology-hero-grid">
                        <!-- CỘT TRÁI: THẺ BÀI 2:3 & CÔNG TẮC STYLE (SẴN SÀNG MỞ KHI CÓ BỘ 2) -->
                        <div
                            class="numerology-card"
                            id="nmd-card-shell"
                            itemscope
                            itemtype="https://schema.org/VisualArtwork"
                            data-group-code="life_path"
                            data-element="fire"
                        >
                            <meta itemprop="artform" content="Pythagoras Numerology Card Illustration" />
                            <meta itemprop="keywords" id="nmd-schema-keywords" content="Thần Số Học, Tiên Phong" />

                            <figure
                                class="div-numerology-poster"
                                id="nmd-poster-figure"
                                role="button"
                                tabindex="0"
                                aria-haspopup="dialog"
                                aria-controls="detail-lightbox"
                                aria-label="Phóng to lá bài Thần Số Học Số 01 - Tiên Phong"
                                title="Bấm hoặc nhấn Enter để phóng to thẻ bài"
                            >
                                <img
                                    id="nmd-hero-img"
                                    src="./assets/images/numerology/01-tien-phong.webp"
                                    alt="Tranh minh họa lá bài Tiên Phong"
                                    width="800"
                                    height="1200"
                                    decoding="async"
                                    itemprop="image"
                                />
                                <figcaption class="div-numerology-poster__zoom" aria-hidden="true">
                                    <span class="util-ico util-ico--search" aria-hidden="true"></span>
                                    <span>Phóng to thẻ bài</span>
                                </figcaption>
                            </figure>

                            <!-- Công tắc đổi 2 bộ Style thẻ (mặc định ẩn, mở 1 dòng trong JS khi có bộ 2) -->
                            <div
                                class="numerology-style-switch"
                                id="nmd-style-switch"
                                role="group"
                                aria-label="Chọn phong cách hiển thị thẻ bài Thần Số Học"
                                hidden
                            >
                                <button
                                    type="button"
                                    class="numerology-style-switch__btn is-active"
                                    data-set-num-style="style1"
                                    aria-pressed="true"
                                >
                                    Cổ Điển
                                </button>
                                <button
                                    type="button"
                                    class="numerology-style-switch__btn"
                                    data-set-num-style="style2"
                                    aria-pressed="false"
                                >
                                    Tinh Tú
                                </button>
                            </div>
                        </div>

                        <!-- CỘT PHẢI: BENTO TIÊU ĐỀ, TỪ KHÓA, CÂU ĐỐI & HÀNH ĐỘNG -->
                        <div class="detail-hero__info" aria-live="polite">
                            <div class="numerology-hero-head">
                                <span class="detail-hero__occasion-tag">
                                    <img
                                        src="./assets/icons/sparkle.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="detail-hero__occasion-icon icon"
                                    />
                                    <span id="nmd-group-eyebrow">Đường Đời • Người Khởi Xướng</span>
                                </span>

                                <h1 class="detail-hero__title" id="nmd-main-title" itemprop="headline">
                                    Số 01 • Tiên Phong
                                </h1>
                                <p class="numerology-hero-head__subtitle" id="nmd-subtitle">
                                    La Mã I • Số gốc 1 • Hành tinh Mặt Trời
                                </p>

                                <div class="numerology-hero-meta">
                                    <div class="numerology-hero-meta__row">
                                        <span
                                            class="numerology-hero-meta__group-pill"
                                            id="nmd-meta-group-pill"
                                            data-group-code="life_path"
                                        >
                                            ✦ Đường Đời
                                        </span>
                                        <span class="numerology-hero-meta__pill" id="nmd-meta-letters-pill">
                                            Chữ cái: A • J • S
                                        </span>
                                    </div>
                                    <ul
                                        class="numerology-hero-meta__keywords"
                                        id="nmd-keywords-list"
                                        aria-label="Từ khóa cốt lõi của lá số"
                                    ></ul>
                                </div>
                            </div>

                            <!-- Câu đối 2 vế -->
                            <div class="numerology-couplet" id="nmd-couplet-box">
                                <div class="numerology-couplet__item">
                                    <small>Khai ý</small>
                                    <strong id="nmd-couplet-opening">Ý chí kiên định</strong>
                                </div>
                                <div class="numerology-couplet__item">
                                    <small>Kết ý</small>
                                    <strong id="nmd-couplet-closing">Mở lối tiên phong</strong>
                                </div>
                            </div>

                            <blockquote class="detail-hero__quote-box">
                                <p class="detail-hero__quote-text" id="nmd-hero-desc" itemprop="description"></p>
                                <cite class="detail-hero__quote-author" id="nmd-hero-archetype"></cite>
                            </blockquote>

                            <div class="detail-hero__action-row">
                                <a
                                    href="./utilities.html#numerology"
                                    class="btn detail-hero__calendar-btn"
                                    title="Mở máy tính Biểu đồ Ngày Sinh Pythagoras"
                                >
                                    <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="icon" />
                                    <span>Tính Biểu đồ Ngày Sinh</span>
                                </a>
                                <a
                                    href="./bazi.html"
                                    class="btn detail-page__step-btn"
                                    title="Mở công cụ Lập Lá Số Bát Tự Tử Bình"
                                >
                                    <span>Đối chiếu Bát Tự <span aria-hidden="true">&#8594;</span></span>
                                </a>
                            </div>
                        </div>
                    </div>

                    <!-- DẢI 4 THẺ THÔNG SỐ THẦN SỐ HỌC (CÓ MICRO-ANIMATION) -->
                    <div class="detail-hero__stats-grid" aria-label="Thông số tần số và hành tinh Thần Số Học">
                        <div class="detail-stat-card" title="Phân nhóm trong hệ thống 60 lá Thần Số Học">
                            <div class="detail-stat-card__icon-box">
                                <img
                                    src="./assets/icons/sparkle.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="detail-stat-card__zodiac detail-stat-card__zodiac--twinkle"
                                />
                            </div>
                            <div class="detail-stat-card__content">
                                <span class="detail-stat-card__label">Phân nhóm số</span>
                                <strong class="detail-stat-card__value" id="nmd-stat-group">Đường Đời</strong>
                                <span class="detail-stat-card__sub" id="nmd-stat-group-sub">Số cơ bản (1 – 9)</span>
                            </div>
                        </div>

                        <div class="detail-stat-card" title="Số gốc rút gọn và bộ chữ cái tương ứng bảng Pythagoras">
                            <div class="detail-stat-card__icon-box">
                                <img
                                    src="./assets/icons/calendarCheck.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="detail-stat-card__zodiac detail-stat-card__zodiac--float"
                                />
                            </div>
                            <div class="detail-stat-card__content">
                                <span class="detail-stat-card__label">Số gốc &amp; Chữ cái</span>
                                <strong class="detail-stat-card__value" id="nmd-stat-root">Số gốc 1 • I</strong>
                                <span class="detail-stat-card__sub" id="nmd-stat-letters">A • J • S</span>
                            </div>
                        </div>

                        <div class="detail-stat-card" title="Hành tinh chủ quản và nguyên mẫu tính cách">
                            <div class="detail-stat-card__icon-box">
                                <img
                                    src="./assets/icons/theme.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="detail-stat-card__zodiac detail-stat-card__zodiac--spin"
                                />
                            </div>
                            <div class="detail-stat-card__content">
                                <span class="detail-stat-card__label">Hành tinh chủ quản</span>
                                <strong class="detail-stat-card__value" id="nmd-stat-planet">Mặt Trời</strong>
                                <span class="detail-stat-card__sub" id="nmd-stat-archetype">Người Khởi Xướng</span>
                            </div>
                        </div>

                        <div class="detail-stat-card" title="Nguyên tố năng lượng tương ứng của lá số">
                            <div class="detail-stat-card__icon-box">
                                <img
                                    id="nmd-stat-elem-icon"
                                    src="./assets/icons/fire.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="detail-stat-card__icon"
                                />
                            </div>
                            <div class="detail-stat-card__content">
                                <span class="detail-stat-card__label">Nguyên tố năng lượng</span>
                                <strong class="detail-stat-card__value" id="nmd-stat-element">Nguyên tố Lửa</strong>
                                <span class="detail-stat-card__sub" id="nmd-stat-domain">Ý chí &amp; Khai phá</span>
                            </div>
                        </div>
                    </div>
                </article>

                <!-- TẦNG 2: LUẬN GIẢI CHI TIẾT (8 CỘT) & SIDEBAR 60 LÁ (4 CỘT) -->
                <div class="row detail-page__content-row">
                    <div class="col-8 col-lg-12">
                        <section
                            class="detail-article"
                            aria-label="Luận giải chi tiết lá bài Thần Số Học"
                            itemprop="articleBody"
                        >
                            <header class="detail-article__head">
                                <h2 class="detail-article__heading">Giải Mã Tần Số &amp; Bài Học Trưởng Thành</h2>
                                <span class="detail-article__type-tag" id="nmd-article-tag">Pythagoras Numerology</span>
                            </header>

                            <!-- BENTO 2 TRÊN – 1 DƯỚI -->
                            <div class="div-detail-blocks">
                                <article class="div-detail-block">
                                    <h3 class="div-detail-block__title">1. Năng Lượng Cốt Lõi &amp; Bản Sắc</h3>
                                    <p class="div-detail-block__text" id="nmd-body-desc"></p>
                                </article>

                                <article class="div-detail-block">
                                    <h3 class="div-detail-block__title">2. Biểu Tượng Nghệ Thuật &amp; Tương Ứng</h3>
                                    <p class="div-detail-block__text" id="nmd-body-symbol"></p>
                                </article>

                                <article class="div-detail-block div-detail-block--highlight">
                                    <h3 class="div-detail-block__title">
                                        3. Bài Học Trưởng Thành &amp; Lời Khuyên Ứng Dụng
                                    </h3>
                                    <p class="div-detail-block__text" id="nmd-body-lesson"></p>
                                </article>
                            </div>

                            <!-- CÁC LÁ BÀI CÙNG TẦN SỐ GỐC -->
                            <section class="div-related-section" aria-labelledby="nmd-related-heading">
                                <header class="div-related-section__head">
                                    <div>
                                        <h3 class="div-related-section__title" id="nmd-related-heading">
                                            Các Lá Bài Cùng Tần Số Gốc
                                        </h3>
                                        <p class="div-related-section__sub" id="nmd-related-sub">
                                            Khám phá các biến thể năng lượng cùng chung tần số gốc rút gọn
                                        </p>
                                    </div>
                                </header>

                                <div class="div-related-numerology-grid" id="nmd-related-grid"></div>
                            </section>
                        </section>
                    </div>

                    <!-- SIDEBAR PHẢI STICKY: TRA CỨU NHANH 60 LÁ -->
                    <div class="col-4 col-lg-12">
                        <aside class="detail-sidebar" aria-label="Danh sách tra cứu nhanh 60 Lá Thần Số Học">
                            <div class="detail-sidebar__card">
                                <div class="detail-sidebar__head">
                                    <h2 class="detail-sidebar__title">60 Lá Thần Số Học</h2>
                                    <span class="detail-sidebar__count" id="nmd-sidebar-count">60 lá</span>
                                </div>

                                <div class="div-sidebar-search" role="search">
                                    <label for="nmd-sidebar-search" class="util-sr-only">
                                        Tìm nhanh trong 60 lá Thần Số Học
                                    </label>
                                    <input
                                        type="search"
                                        id="nmd-sidebar-search"
                                        class="util-field__input"
                                        placeholder="Tìm số, tên lá, chữ cái, hành tinh..."
                                    />
                                </div>

                                <div
                                    class="div-sidebar-chips"
                                    id="nmd-sidebar-filters"
                                    role="group"
                                    aria-label="Lọc 60 lá Thần Số Học theo nhóm"
                                >
                                    <button
                                        type="button"
                                        class="div-sidebar-chip is-active"
                                        data-nmd-filter="all"
                                        aria-pressed="true"
                                        aria-controls="nmd-sidebar-list"
                                    >
                                        Tất cả
                                    </button>
                                    <button
                                        type="button"
                                        class="div-sidebar-chip"
                                        data-nmd-filter="life_path"
                                        aria-pressed="false"
                                        aria-controls="nmd-sidebar-list"
                                    >
                                        Đường Đời
                                    </button>
                                    <button
                                        type="button"
                                        class="div-sidebar-chip"
                                        data-nmd-filter="master"
                                        aria-pressed="false"
                                        aria-controls="nmd-sidebar-list"
                                    >
                                        Bậc Thầy
                                    </button>
                                    <button
                                        type="button"
                                        class="div-sidebar-chip"
                                        data-nmd-filter="karmic_debt"
                                        aria-pressed="false"
                                        aria-controls="nmd-sidebar-list"
                                    >
                                        Nợ Nghiệp
                                    </button>
                                    <button
                                        type="button"
                                        class="div-sidebar-chip"
                                        data-nmd-filter="compound"
                                        aria-pressed="false"
                                        aria-controls="nmd-sidebar-list"
                                    >
                                        Số Hợp
                                    </button>
                                </div>

                                <div class="detail-sidebar__list" id="nmd-sidebar-list"></div>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </main>

        <!-- LIGHTBOX PHÓNG TO THẺ BÀI THẦN SỐ HỌC -->
        <div
            class="detail-lightbox"
            id="detail-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Xem thẻ bài Thần Số Học phóng to"
            hidden
        >
            <div class="detail-lightbox__backdrop" id="detail-lightbox-backdrop" aria-hidden="true"></div>
            <figure class="detail-lightbox__figure">
                <button
                    type="button"
                    class="detail-lightbox__close"
                    id="detail-lightbox-close"
                    aria-label="Đóng ảnh phóng to"
                    title="Đóng (Esc)"
                >
                    &#10005;
                </button>
                <img src="" alt="" class="detail-lightbox__img div-lightbox-num-img" id="detail-lightbox-img" />
                <figcaption class="detail-lightbox__caption" id="detail-lightbox-caption"></figcaption>
            </figure>
        </div>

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
        <script src="./assets/js/app-utils.js"></script>
        <script src="./assets/js/numerology-detail.js"></script>
    </body>
</html>
```

## profile.html (1082 dòng)

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="noindex, follow" />
        <title>Không Gian Bản Mệnh, Thời Vận &amp; Lịch Ăn Chay - Lịch Phong Thủy</title>
        <link rel="icon" type="image/png" href="./assets/favicon/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="./assets/favicon/favicon.svg" />
        <link rel="shortcut icon" href="./assets/favicon/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="./assets/favicon/apple-touch-icon.png" />
        <link rel="manifest" href="./assets/favicon/site.webmanifest" />
        <link rel="stylesheet" href="./assets/fonts/stylesheet.css" />
        <link rel="stylesheet" href="./assets/css/main.css" />
        <script src="./assets/js/script.js"></script>
    </head>

    <body class="profile-body" data-page="profile" itemscope itemtype="https://schema.org/WebPage">
        <a href="#main" class="profile-skip-link">Bỏ qua đến nội dung chính</a>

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

        <!-- 3. Main Bento Dashboard Bản Mệnh -->
        <main id="main" class="main profile-page">
            <div class="container">
                <!-- ==================== TẦNG 1: BANNER BẢN MỆNH FULL-WIDTH (12 CỘT) ==================== -->
                <section
                    class="profile-banner"
                    aria-labelledby="profile-hero-name"
                    itemscope
                    itemtype="https://schema.org/Person"
                >
                    <div class="profile-banner__left">
                        <div class="profile-banner__avatar-wrap">
                            <span class="profile-banner__avatar" id="profile-hero-avatar" aria-hidden="true">NL</span>
                            <span class="profile-banner__zodiac-badge" aria-hidden="true">
                                <img src="./assets/icons/zodiac/tiger.svg" alt="" id="profile-hero-zodiac-mini" />
                            </span>
                        </div>

                        <div class="profile-banner__identity">
                            <div class="profile-banner__eyebrow-row">
                                <span class="profile-banner__pill" id="profile-hero-element-pill">
                                    Niên mệnh: Lư Trung Hỏa
                                </span>
                                <span
                                    class="profile-banner__pill profile-banner__pill--soft"
                                    id="profile-hero-bazi-pill"
                                >
                                    Dụng Thần: Hành Mộc
                                </span>
                                <span
                                    class="profile-banner__pill profile-banner__pill--soft"
                                    id="profile-hero-lifepath-pill"
                                >
                                    Số chủ đạo 3
                                </span>
                            </div>

                            <h1 class="profile-banner__name" id="profile-hero-name" itemprop="name">Nguyễn Ngọc Lân</h1>

                            <p class="profile-banner__meta">
                                <span id="profile-hero-email" itemprop="email">thanhvien@lichphongthuy.vn</span>
                                <span aria-hidden="true">•</span>
                                <strong id="profile-hero-canchi-pill">Bính Dần (14/12/1986 ÂL)</strong>
                            </p>
                        </div>
                    </div>

                    <div class="profile-banner__actions">
                        <a
                            href="./bazi.html"
                            class="btn profile-banner__btn profile-banner__btn--primary"
                            id="profile-open-bazi-btn"
                            title="Mở Lá số Bát Tự theo ngày và giờ sinh đã lưu"
                        >
                            <img src="./assets/icons/ying-yang-2.svg" alt="" aria-hidden="true" class="icon" />
                            <span>Xem Bát Tự</span>
                        </a>

                        <button
                            type="button"
                            class="btn profile-banner__btn profile-banner__btn--soft"
                            id="profile-export-ics-btn"
                            title="Xuất file lịch .ics nạp vào Google Calendar / iPhone"
                        >
                            <img src="./assets/icons/calendar.svg" alt="" aria-hidden="true" class="icon" />
                            <span>Xuất lịch (.ics)</span>
                        </button>

                        <button
                            type="button"
                            class="btn profile-banner__btn profile-banner__btn--ghost"
                            data-auth-action="logout"
                            title="Đăng xuất khỏi phiên hiện tại"
                        >
                            <span>Đăng xuất</span>
                        </button>
                    </div>

                    <img
                        src="./assets/icons/zodiac/tiger.svg"
                        alt=""
                        aria-hidden="true"
                        class="profile-banner__watermark"
                        id="profile-hero-watermark"
                    />
                </section>

                <!-- ==================== THANH NHẮC THÔNG MINH GHIM ĐẦU TRANG (T-1 & T-0) ==================== -->
                <section
                    class="profile-digest"
                    id="profile-reminder-banner"
                    aria-live="polite"
                    aria-label="Thông báo nhắc trước và nhắc trong ngày"
                    hidden
                >
                    <div class="profile-digest__main">
                        <div class="profile-digest__head">
                            <span class="profile-digest__badge" id="profile-reminder-badge">Nhắc trước ngày mai</span>
                            <strong class="profile-digest__title" id="profile-reminder-title">
                                Chuẩn bị cho ngày mai
                            </strong>
                        </div>
                        <div class="profile-digest__body" id="profile-reminder-body"></div>
                    </div>

                    <div class="profile-digest__actions" role="group" aria-label="Tùy chọn hoãn hoặc tắt thông báo">
                        <button type="button" class="btn profile-digest__btn" id="profile-reminder-snooze-30">
                            Nhắc lại sau 30p
                        </button>
                        <button type="button" class="btn profile-digest__btn" id="profile-reminder-snooze-60">
                            Sau 1 giờ
                        </button>
                        <button
                            type="button"
                            class="btn profile-digest__btn profile-digest__btn--done"
                            id="profile-reminder-done-btn"
                        >
                            Đã ghi nhớ &#10003;
                        </button>
                    </div>
                </section>

                <!-- ==================== TẦNG 2: RADAR THỜI VẬN & ĂN CHAY CÁ NHÂN (4 THẺ BENTO) ==================== -->
                <section class="profile-radar" aria-labelledby="profile-radar-heading">
                    <header class="profile-radar__header">
                        <div>
                            <h2 class="profile-radar__title" id="profile-radar-heading">
                                Thời Vận Cá Nhân &amp; Lịch Ăn Chay
                            </h2>
                            <p class="profile-radar__sub" id="radar-date-label">
                                Đối chiếu Âm lịch, Can Chi &amp; Dụng Thần Bát Tự theo bản mệnh của bạn
                            </p>
                        </div>

                        <div class="profile-radar__switch" role="group" aria-label="Chọn xem Hôm nay hoặc Ngày mai">
                            <button
                                type="button"
                                class="profile-radar__switch-btn is-active"
                                data-radar-day="today"
                                aria-pressed="true"
                            >
                                Hôm nay
                            </button>
                            <button
                                type="button"
                                class="profile-radar__switch-btn"
                                data-radar-day="tomorrow"
                                aria-pressed="false"
                            >
                                Ngày mai (Nhắc trước)
                            </button>
                        </div>
                    </header>

                    <div class="profile-radar__grid">
                        <!-- Card 1: Hợp / Xung & Cách khắc phục -->
                        <article class="profile-radar-card" id="radar-card-fortune">
                            <div class="profile-radar-card__head">
                                <span class="profile-radar-card__label">Độ Hợp / Xung Bản Mệnh</span>
                                <span class="profile-radar-card__badge" id="radar-fortune-badge">Cát lành</span>
                            </div>
                            <strong class="profile-radar-card__title" id="radar-fortune-title"
                                >Đang tính toán...</strong
                            >
                            <p class="profile-radar-card__desc" id="radar-fortune-desc"></p>

                            <div class="profile-radar-card__remedy" id="radar-remedy-box" hidden>
                                <strong>Cách khắc phục &amp; hóa giải:</strong>
                                <p id="radar-remedy-text"></p>
                            </div>

                            <span class="profile-radar-card__foot" id="radar-next-good-day"></span>
                        </article>

                        <!-- Card 2: Giờ Tốt & Giờ Cần Tránh (Đã lọc xung tuổi) -->
                        <article class="profile-radar-card">
                            <div class="profile-radar-card__head">
                                <span class="profile-radar-card__label">Giờ Tốt / Giờ Tránh</span>
                                <span class="profile-radar-card__tag">Đã lọc xung tuổi</span>
                            </div>
                            <div class="profile-radar-card__hours-group">
                                <div class="profile-radar-card__hour-block profile-radar-card__hour-block--good">
                                    <span>Nên dùng (Hoàng Đạo hợp tuổi):</span>
                                    <strong id="radar-good-hours">--</strong>
                                </div>
                                <div class="profile-radar-card__hour-block profile-radar-card__hour-block--bad">
                                    <span>Nên tránh (Xung tuổi / Hắc Đạo):</span>
                                    <strong id="radar-bad-hours">--</strong>
                                </div>
                            </div>
                            <span class="profile-radar-card__foot" id="radar-hour-note"></span>
                        </article>

                        <!-- Card 3: Hướng Xuất Hành & Nên / Hạn Chế -->
                        <article class="profile-radar-card">
                            <div class="profile-radar-card__head">
                                <span class="profile-radar-card__label">Hướng Đi &amp; Hành Sự</span>
                                <span class="profile-radar-card__tag" id="radar-best-dir-tag">Hướng đại lợi</span>
                            </div>
                            <div class="profile-radar-card__dir-row">
                                <div>
                                    <small>Nên đi hướng:</small>
                                    <strong id="radar-best-dir">--</strong>
                                </div>
                                <div>
                                    <small>Tránh hướng:</small>
                                    <strong class="is-danger" id="radar-avoid-dir">--</strong>
                                </div>
                            </div>
                            <div class="profile-radar-card__chips-wrap">
                                <div class="profile-radar-card__chips-line">
                                    <small>Nên làm:</small>
                                    <div class="profile-radar-card__chips" id="radar-do-chips"></div>
                                </div>
                                <div class="profile-radar-card__chips-line">
                                    <small>Hạn chế:</small>
                                    <div class="profile-radar-card__chips" id="radar-dont-chips"></div>
                                </div>
                            </div>
                        </article>

                        <!-- Card 4: Nhắc Ăn Chay & Lễ Phật Giáo -->
                        <article class="profile-radar-card profile-radar-card--vegan" id="radar-card-vegan">
                            <div class="profile-radar-card__head">
                                <span class="profile-radar-card__label">Lịch Ăn Chay &amp; Lễ Phật</span>
                                <span class="profile-radar-card__badge" id="radar-veg-badge">Đang bật</span>
                            </div>
                            <strong class="profile-radar-card__title" id="radar-veg-title"
                                >Đang đồng bộ Âm lịch...</strong
                            >
                            <p class="profile-radar-card__desc" id="radar-veg-desc"></p>
                            <span class="profile-radar-card__foot" id="radar-veg-next"></span>
                        </article>
                    </div>
                </section>

                <!-- ==================== TẦNG 3: CHECKLIST ĐỜI SỐNG & 4 CHỈ SỐ MỞ RỘNG (NHỊP SINH HỌC • CUNG PHI • HOÀNG ĐẠO • KINH DỊCH) ==================== -->
                <section class="profile-life-hub" aria-label="Nhắc việc đời sống và bản đồ năng lượng cá nhân">
                    <!-- Trái: Life Todo Hôm Nay (Tự tổng hợp từ Lịch Âm, Ăn Chay, Giờ Tốt, Nhịp Sinh Học + Tự thêm việc) -->
                    <article class="profile-life-todo" aria-labelledby="profile-todo-heading">
                        <header class="profile-life-todo__head">
                            <div>
                                <h2 class="profile-life-todo__title" id="profile-todo-heading">
                                    Nhắc Việc Đời Sống Hôm Nay
                                </h2>
                                <p class="profile-life-todo__sub" id="profile-todo-progress">
                                    Đang tổng hợp gợi ý theo bản mệnh...
                                </p>
                            </div>
                            <span class="profile-life-todo__badge" id="profile-todo-count">0/0 xong</span>
                        </header>

                        <ul class="profile-life-todo__list" id="profile-life-todo-list" aria-live="polite"></ul>

                        <form class="profile-life-todo__add" id="form-life-todo-add">
                            <label for="life-todo-input" class="util-sr-only">Thêm nhắc việc đời sống hôm nay</label>
                            <input
                                type="text"
                                id="life-todo-input"
                                class="profile-form__input"
                                placeholder="+ Thêm việc đời sống (vd: Mua hoa cúng Rằm, Gọi về cho mẹ...)"
                                maxlength="120"
                            />
                            <button type="submit" class="btn profile-btn-primary">Thêm</button>
                        </form>
                    </article>

                    <!-- Phải: 4 Thẻ Chỉ Số Bản Mệnh Mở Rộng -->
                    <div
                        class="profile-insights-grid"
                        aria-label="Nhịp Sinh Học, Cung Phi, Cung Hoàng Đạo và Quẻ Bản Mệnh"
                    >
                        <!-- 1. Nhịp Sinh Học 4 chu kỳ hôm nay -->
                        <article class="profile-insight-card profile-insight-card--bio">
                            <div class="profile-insight-card__head">
                                <span class="profile-insight-card__label">Nhịp Sinh Học Hôm Nay</span>
                                <a href="./utilities.html#biorhythm" class="profile-insight-card__link"
                                    >Biểu đồ &#8594;</a
                                >
                            </div>
                            <div class="profile-bio-mini-list" id="profile-bio-mini-list"></div>
                            <span class="profile-insight-card__foot" id="profile-bio-mini-note"></span>
                        </article>

                        <!-- 2. Cung Phi Bát Trạch -->
                        <article class="profile-insight-card">
                            <div class="profile-insight-card__head">
                                <span class="profile-insight-card__label">Cung Phi Bát Trạch</span>
                                <span class="profile-insight-card__tag" id="profile-cungphi-group">--</span>
                            </div>
                            <strong class="profile-insight-card__title" id="profile-cungphi-title">--</strong>
                            <div class="profile-cungphi-dirs" id="profile-cungphi-dirs"></div>
                            <span class="profile-insight-card__foot" id="profile-cungphi-bad"></span>
                        </article>

                        <!-- 3. Cung Hoàng Đạo & Thần Số Học -->
                        <article class="profile-insight-card">
                            <div class="profile-insight-card__head">
                                <span class="profile-insight-card__label">Chiêm Tinh &amp; Thần Số</span>
                                <a href="./utilities.html#horoscope" class="profile-insight-card__link"
                                    >Xem thêm &#8594;</a
                                >
                            </div>
                            <strong class="profile-insight-card__title" id="profile-zodiac-title">--</strong>
                            <p class="profile-insight-card__desc" id="profile-zodiac-meta">--</p>
                            <a
                                href="./utilities.html#numerology"
                                class="profile-insight-card__foot-link"
                                id="profile-num-link"
                            >
                                Mở biểu đồ Thần Số Học &#8594;
                            </a>
                        </article>

                        <!-- 4. Quẻ Kinh Dịch Bản Mệnh -->
                        <article class="profile-insight-card">
                            <div class="profile-insight-card__head">
                                <span class="profile-insight-card__label">Quẻ Kinh Dịch Bản Mệnh</span>
                                <span class="profile-insight-card__tag" id="profile-hex-fortune">Chu Dịch</span>
                            </div>
                            <strong class="profile-insight-card__title" id="profile-hex-title">--</strong>
                            <p class="profile-insight-card__desc" id="profile-hex-trigrams">--</p>
                            <a
                                href="./iching-detail.html?num=14"
                                class="profile-insight-card__foot-link"
                                id="profile-hex-link"
                            >
                                Đọc luận giải chi tiết quẻ &#8594;
                            </a>
                        </article>
                    </div>
                </section>

                <!-- ==================== TẦNG 4: KHÔNG GIAN QUẢN TRỊ (3 CỘT MENU DỌC + 9 CỘT NỘI DUNG) ==================== -->
                <div class="row profile-workspace">
                    <!-- CỘT TRÁI (3 CỘT): MENU DỌC 5 MỤC (ROVING TABINDEX) -->
                    <div class="col-3 col-lg-12">
                        <aside class="profile-nav-card" aria-label="Danh mục quản trị cá nhân">
                            <div
                                class="profile-nav-list"
                                id="profile-tablist"
                                role="tablist"
                                aria-orientation="vertical"
                                aria-label="Các mục cài đặt bản mệnh và nhắc nhở"
                            >
                                <button
                                    type="button"
                                    role="tab"
                                    id="tab-btn-info"
                                    class="profile-nav-btn is-active"
                                    data-profile-tab="info"
                                    aria-selected="true"
                                    aria-controls="tab-panel-info"
                                    tabindex="0"
                                >
                                    <span class="profile-nav-btn__label">Hồ sơ &amp; Bản mệnh</span>
                                </button>

                                <button
                                    type="button"
                                    role="tab"
                                    id="tab-btn-family"
                                    class="profile-nav-btn"
                                    data-profile-tab="family"
                                    aria-selected="false"
                                    aria-controls="tab-panel-family"
                                    tabindex="-1"
                                >
                                    <span class="profile-nav-btn__label">Gia đình &amp; Người thân</span>
                                    <span class="profile-nav-btn__count" id="tab-family-count">0</span>
                                </button>

                                <button
                                    type="button"
                                    role="tab"
                                    id="tab-btn-vegan"
                                    class="profile-nav-btn"
                                    data-profile-tab="vegan"
                                    aria-selected="false"
                                    aria-controls="tab-panel-vegan"
                                    tabindex="-1"
                                >
                                    <span class="profile-nav-btn__label">Ăn chay &amp; Nhắc nhở</span>
                                    <span class="profile-nav-btn__count" id="tab-vegan-status">Bật</span>
                                </button>

                                <button
                                    type="button"
                                    role="tab"
                                    id="tab-btn-anniversary"
                                    class="profile-nav-btn"
                                    data-profile-tab="anniversary"
                                    aria-selected="false"
                                    aria-controls="tab-panel-anniversary"
                                    tabindex="-1"
                                >
                                    <span class="profile-nav-btn__label">Ngày giỗ Âm lịch</span>
                                    <span class="profile-nav-btn__count" id="tab-anniv-count">0</span>
                                </button>

                                <button
                                    type="button"
                                    role="tab"
                                    id="tab-btn-security"
                                    class="profile-nav-btn"
                                    data-profile-tab="security"
                                    aria-selected="false"
                                    aria-controls="tab-panel-security"
                                    tabindex="-1"
                                >
                                    <span class="profile-nav-btn__label">Bảo mật &amp; Sao lưu</span>
                                </button>
                            </div>
                        </aside>
                    </div>

                    <!-- CỘT PHẢI (9 CỘT): NỘI DUNG CHI TIẾT TỪNG TAB -->
                    <div class="col-9 col-lg-12">
                        <section class="profile-content-card" aria-label="Nội dung cài đặt tài khoản">
                            <div
                                class="profile-alert"
                                id="profile-alert"
                                role="alert"
                                aria-live="assertive"
                                tabindex="-1"
                                hidden
                            ></div>

                            <!-- ==================== TAB 1: HỒ SƠ & BẢN MỆNH (CUSTOM BENTO PICKER) ==================== -->
                            <div
                                class="profile-tabpanel"
                                id="tab-panel-info"
                                role="tabpanel"
                                aria-labelledby="tab-btn-info"
                            >
                                <header class="profile-panel-head">
                                    <div>
                                        <h2 class="profile-panel-head__title">Thông Tin Bản Mệnh &amp; Giờ Sinh</h2>
                                        <p class="profile-panel-head__sub">
                                            Cập nhật chính xác ngày và canh giờ sinh để đồng bộ Lịch Âm, Bát Tự và Radar
                                            Thời Vận mỗi ngày.
                                        </p>
                                    </div>
                                </header>

                                <form class="profile-form" id="form-profile" novalidate>
                                    <div class="profile-form__row-2">
                                        <div class="profile-form__group">
                                            <label for="profile-name" class="profile-form__label">
                                                Họ và tên hiển thị
                                            </label>
                                            <input
                                                type="text"
                                                id="profile-name"
                                                name="fullname"
                                                class="profile-form__input"
                                                autocomplete="name"
                                                required
                                                aria-invalid="false"
                                                aria-describedby="profile-name-error"
                                            />
                                            <p
                                                class="profile-form__error"
                                                id="profile-name-error"
                                                role="alert"
                                                hidden
                                            ></p>
                                        </div>

                                        <div class="profile-form__group">
                                            <label for="profile-email" class="profile-form__label">Địa chỉ Email</label>
                                            <input
                                                type="email"
                                                id="profile-email"
                                                name="email"
                                                class="profile-form__input"
                                                inputmode="email"
                                                autocomplete="email"
                                                required
                                                aria-invalid="false"
                                                aria-describedby="profile-email-error"
                                            />
                                            <p
                                                class="profile-form__error"
                                                id="profile-email-error"
                                                role="alert"
                                                hidden
                                            ></p>
                                        </div>
                                    </div>

                                    <!-- Chuyển hệ lịch nhập (Dương / Âm) + Tùy chọn Không nhớ giờ sinh -->
                                    <div class="profile-birth-controls">
                                        <div
                                            class="profile-cal-switch"
                                            role="group"
                                            aria-label="Chọn hệ lịch nhập ngày sinh"
                                        >
                                            <button
                                                type="button"
                                                class="profile-cal-switch__btn is-active"
                                                data-birth-cal="solar"
                                                aria-pressed="true"
                                            >
                                                Nhập Dương lịch
                                            </button>
                                            <button
                                                type="button"
                                                class="profile-cal-switch__btn"
                                                data-birth-cal="lunar"
                                                aria-pressed="false"
                                            >
                                                Nhập Âm lịch
                                            </button>
                                        </div>

                                        <label class="profile-check">
                                            <input type="checkbox" id="pf-unknown-hour" />
                                            <span>Không nhớ giờ sinh (tự chuyển chế độ Tam Trụ)</span>
                                        </label>
                                    </div>

                                    <!-- Custom Bento Picker Ngày / Tháng / Năm / 12 Canh Giờ -->
                                    <div class="profile-form__picker-grid">
                                        <div class="profile-form__group">
                                            <span class="profile-form__label" id="pf-label-day">Ngày sinh (DL)</span>
                                            <details class="bazi-picker js-cal-dropdown" id="pf-day-dropdown">
                                                <summary
                                                    class="bazi-picker__summary"
                                                    aria-labelledby="pf-label-day pf-day-text"
                                                >
                                                    <span class="bazi-picker__summary-text" id="pf-day-text"
                                                        >Ngày 13</span
                                                    >
                                                    <img
                                                        src="./assets/icons/arrow-down.svg"
                                                        alt=""
                                                        aria-hidden="true"
                                                        class="bazi-picker__arrow icon"
                                                    />
                                                </summary>
                                                <div class="bazi-picker__popover bazi-picker__popover--days">
                                                    <div class="bazi-picker__popover-head">
                                                        Chọn ngày sinh Dương lịch
                                                    </div>
                                                    <ul
                                                        class="bazi-picker__grid bazi-picker__grid--days"
                                                        id="pf-day-list"
                                                        role="listbox"
                                                        aria-label="Danh sách ngày sinh"
                                                    ></ul>
                                                </div>
                                            </details>
                                        </div>

                                        <div class="profile-form__group">
                                            <span class="profile-form__label" id="pf-label-month">Tháng sinh (DL)</span>
                                            <details class="bazi-picker js-cal-dropdown" id="pf-month-dropdown">
                                                <summary
                                                    class="bazi-picker__summary"
                                                    aria-labelledby="pf-label-month pf-month-text"
                                                >
                                                    <span class="bazi-picker__summary-text" id="pf-month-text">
                                                        Tháng 01
                                                    </span>
                                                    <img
                                                        src="./assets/icons/arrow-down.svg"
                                                        alt=""
                                                        aria-hidden="true"
                                                        class="bazi-picker__arrow icon"
                                                    />
                                                </summary>
                                                <div class="bazi-picker__popover bazi-picker__popover--months">
                                                    <div class="bazi-picker__popover-head">
                                                        Chọn tháng sinh (1 - 12)
                                                    </div>
                                                    <ul
                                                        class="bazi-picker__grid bazi-picker__grid--months"
                                                        id="pf-month-list"
                                                        role="listbox"
                                                        aria-label="Danh sách tháng sinh"
                                                    ></ul>
                                                </div>
                                            </details>
                                        </div>

                                        <div class="profile-form__group">
                                            <span class="profile-form__label" id="pf-label-year">Năm sinh (DL)</span>
                                            <details class="bazi-picker js-cal-dropdown" id="pf-year-dropdown">
                                                <summary
                                                    class="bazi-picker__summary"
                                                    aria-labelledby="pf-label-year pf-year-text"
                                                >
                                                    <span class="bazi-picker__summary-text" id="pf-year-text">
                                                        Năm 1987
                                                    </span>
                                                    <img
                                                        src="./assets/icons/arrow-down.svg"
                                                        alt=""
                                                        aria-hidden="true"
                                                        class="bazi-picker__arrow icon"
                                                    />
                                                </summary>
                                                <div class="bazi-picker__popover bazi-picker__popover--years">
                                                    <div class="bazi-picker__year-nav">
                                                        <button
                                                            type="button"
                                                            class="bazi-picker__year-step"
                                                            id="pf-year-prev-range"
                                                            aria-label="Lùi 12 năm"
                                                        >
                                                            &#10094;
                                                        </button>
                                                        <span class="bazi-picker__year-range" id="pf-year-range-label">
                                                            1980 - 1991
                                                        </span>
                                                        <button
                                                            type="button"
                                                            class="bazi-picker__year-step"
                                                            id="pf-year-next-range"
                                                            aria-label="Tiến 12 năm"
                                                        >
                                                            &#10095;
                                                        </button>
                                                    </div>
                                                    <ul
                                                        class="bazi-picker__grid bazi-picker__grid--years"
                                                        id="pf-year-list"
                                                        role="listbox"
                                                        aria-label="Danh sách năm sinh"
                                                    ></ul>
                                                </div>
                                            </details>
                                        </div>

                                        <div class="profile-form__group">
                                            <span class="profile-form__label" id="pf-label-hour">Canh giờ sinh</span>
                                            <details class="bazi-picker js-cal-dropdown" id="pf-hour-dropdown">
                                                <summary
                                                    class="bazi-picker__summary"
                                                    aria-labelledby="pf-label-hour pf-hour-text"
                                                >
                                                    <span class="bazi-picker__summary-text" id="pf-hour-text">
                                                        Giờ Mão (05:00 - 07:00)
                                                    </span>
                                                    <img
                                                        src="./assets/icons/arrow-down.svg"
                                                        alt=""
                                                        aria-hidden="true"
                                                        class="bazi-picker__arrow icon"
                                                    />
                                                </summary>
                                                <div class="bazi-picker__popover bazi-picker__popover--hours">
                                                    <div class="bazi-picker__popover-head">
                                                        Chọn 12 Canh Giờ Âm Lịch
                                                    </div>
                                                    <ul
                                                        class="bazi-picker__grid bazi-picker__grid--hours"
                                                        id="pf-hour-list"
                                                        role="listbox"
                                                        aria-label="Danh sách 12 canh giờ sinh"
                                                    ></ul>
                                                </div>
                                            </details>
                                        </div>
                                    </div>

                                    <div class="profile-form__row-2">
                                        <div class="profile-form__group">
                                            <span class="profile-form__label" id="pf-gender-label">
                                                Giới tính (An Đại Vận Bát Tự)
                                            </span>
                                            <div
                                                class="profile-gender-group"
                                                id="profile-gender-group"
                                                role="group"
                                                aria-labelledby="pf-gender-label"
                                            >
                                                <button
                                                    type="button"
                                                    class="profile-gender-btn is-active"
                                                    data-profile-gender="male"
                                                    aria-pressed="true"
                                                >
                                                    Nam mệnh
                                                </button>
                                                <button
                                                    type="button"
                                                    class="profile-gender-btn"
                                                    data-profile-gender="female"
                                                    aria-pressed="false"
                                                >
                                                    Nữ mệnh
                                                </button>
                                            </div>
                                            <input type="hidden" id="profile-gender-input" name="gender" value="male" />
                                        </div>

                                        <div class="profile-form__group">
                                            <span class="profile-form__label" id="profile-element-label">
                                                Giao diện Ngũ Hành (Tự động hoặc chọn thủ công)
                                            </span>
                                            <div
                                                class="profile-elements"
                                                role="group"
                                                aria-labelledby="profile-element-label"
                                                id="profile-element-group"
                                                data-element-picker="profile-element-input"
                                            >
                                                <button
                                                    type="button"
                                                    class="profile-elements__btn"
                                                    data-select-element="metal"
                                                    aria-pressed="false"
                                                >
                                                    <img src="./assets/icons/metal.svg" alt="" aria-hidden="true" />
                                                    <span>Kim</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    class="profile-elements__btn"
                                                    data-select-element="wood"
                                                    aria-pressed="false"
                                                >
                                                    <img src="./assets/icons/wood.svg" alt="" aria-hidden="true" />
                                                    <span>Mộc</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    class="profile-elements__btn"
                                                    data-select-element="water"
                                                    aria-pressed="false"
                                                >
                                                    <img src="./assets/icons/water.svg" alt="" aria-hidden="true" />
                                                    <span>Thủy</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    class="profile-elements__btn"
                                                    data-select-element="fire"
                                                    aria-pressed="false"
                                                >
                                                    <img src="./assets/icons/fire.svg" alt="" aria-hidden="true" />
                                                    <span>Hỏa</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    class="profile-elements__btn is-active"
                                                    data-select-element="earth"
                                                    aria-pressed="true"
                                                >
                                                    <img src="./assets/icons/earth.svg" alt="" aria-hidden="true" />
                                                    <span>Thổ</span>
                                                </button>
                                            </div>
                                            <input
                                                type="hidden"
                                                id="profile-element-input"
                                                name="element"
                                                value="fire"
                                            />
                                        </div>
                                    </div>

                                    <div class="profile-form__actions">
                                        <button type="submit" class="btn profile-btn-primary">
                                            <span>Lưu &amp; Đồng bộ Bản mệnh</span>
                                            <span aria-hidden="true">&#10003;</span>
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <!-- ==================== TAB 2: GIA ĐÌNH & NGƯỜI THÂN (LƯỚI 2X2 PHƯƠNG ÁN 2) ==================== -->
                            <div
                                class="profile-tabpanel"
                                id="tab-panel-family"
                                role="tabpanel"
                                aria-labelledby="tab-btn-family"
                                hidden
                            >
                                <header class="profile-panel-head">
                                    <div>
                                        <h2 class="profile-panel-head__title">Danh Sách Gia Đình &amp; Người Thân</h2>
                                        <p class="profile-panel-head__sub">
                                            Tự quy đổi Âm lịch, Nạp âm, chấm độ Hợp/Xung hôm nay và mở nhanh Lá số Bát
                                            Tự.
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        class="btn profile-btn-primary"
                                        id="btn-toggle-family-form"
                                        aria-expanded="false"
                                        aria-controls="family-add-panel"
                                    >
                                        <span>+ Thêm người thân</span>
                                    </button>
                                </header>

                                <!-- Khung thêm người thân thu gọn/mở rộng -->
                                <div class="profile-subcard" id="family-add-panel" hidden>
                                    <form class="profile-form" id="form-family-add" novalidate>
                                        <div class="profile-form__row-2">
                                            <div class="profile-form__group">
                                                <label for="family-name" class="profile-form__label">
                                                    Tên người thân
                                                </label>
                                                <input
                                                    type="text"
                                                    id="family-name"
                                                    class="profile-form__input"
                                                    placeholder="Ví dụ: Vợ - Lê Thu Hà"
                                                    required
                                                    aria-invalid="false"
                                                    aria-describedby="family-name-error"
                                                />
                                                <p
                                                    class="profile-form__error"
                                                    id="family-name-error"
                                                    role="alert"
                                                    hidden
                                                ></p>
                                            </div>

                                            <div class="profile-form__group">
                                                <label for="family-relation" class="profile-form__label">Quan hệ</label>
                                                <select id="family-relation" class="profile-form__input">
                                                    <option value="Vợ / Chồng">Vợ / Chồng</option>
                                                    <option value="Con cái">Con cái</option>
                                                    <option value="Cha / Mẹ">Cha / Mẹ</option>
                                                    <option value="Anh / Chị / Em">Anh / Chị / Em</option>
                                                    <option value="Đối tác / Quý nhân">Đối tác / Quý nhân</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div class="profile-form__row-3">
                                            <div class="profile-form__group">
                                                <label for="family-birthdate" class="profile-form__label">
                                                    Ngày sinh Dương lịch
                                                </label>
                                                <input
                                                    type="date"
                                                    id="family-birthdate"
                                                    class="profile-form__input"
                                                    required
                                                    aria-invalid="false"
                                                    aria-describedby="family-birthdate-error"
                                                />
                                                <p
                                                    class="profile-form__error"
                                                    id="family-birthdate-error"
                                                    role="alert"
                                                    hidden
                                                ></p>
                                            </div>

                                            <div class="profile-form__group">
                                                <label for="family-hour" class="profile-form__label">
                                                    Canh giờ sinh (nếu nhớ)
                                                </label>
                                                <select id="family-hour" class="profile-form__input">
                                                    <option value="ty">Giờ Tý (23:00 - 01:00)</option>
                                                    <option value="suu">Giờ Sửu (01:00 - 03:00)</option>
                                                    <option value="dan">Giờ Dần (03:00 - 05:00)</option>
                                                    <option value="mao" selected>Giờ Mão (05:00 - 07:00)</option>
                                                    <option value="thin">Giờ Thìn (07:00 - 09:00)</option>
                                                    <option value="ty_snake">Giờ Tỵ (09:00 - 11:00)</option>
                                                    <option value="ngo">Giờ Ngọ (11:00 - 13:00)</option>
                                                    <option value="mui">Giờ Mùi (13:00 - 15:00)</option>
                                                    <option value="than">Giờ Thân (15:00 - 17:00)</option>
                                                    <option value="dau">Giờ Dậu (17:00 - 19:00)</option>
                                                    <option value="tuat">Giờ Tuất (19:00 - 21:00)</option>
                                                    <option value="hoi">Giờ Hợi (21:00 - 23:00)</option>
                                                </select>
                                            </div>

                                            <div class="profile-form__group">
                                                <label for="family-gender" class="profile-form__label">Giới tính</label>
                                                <select id="family-gender" class="profile-form__input">
                                                    <option value="female">Nữ mệnh</option>
                                                    <option value="male">Nam mệnh</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div class="profile-form__actions">
                                            <button type="submit" class="btn profile-btn-primary">
                                                <span>Lưu hồ sơ người thân</span>
                                            </button>
                                        </div>
                                    </form>
                                </div>

                                <!-- Lưới Bento 2x2 Danh sách người thân -->
                                <div class="profile-family-grid" id="profile-family-list" aria-live="polite"></div>
                            </div>

                            <!-- ==================== TAB 3: LỊCH ĂN CHAY & CÀI ĐẶT NHẮC NHỞ (T-1 & T-0) ==================== -->
                            <div
                                class="profile-tabpanel"
                                id="tab-panel-vegan"
                                role="tabpanel"
                                aria-labelledby="tab-btn-vegan"
                                hidden
                            >
                                <header class="profile-panel-head">
                                    <div>
                                        <h2 class="profile-panel-head__title">
                                            Lịch Ăn Chay, Lễ Phật Giáo &amp; Nhắc Trước Bản Mệnh
                                        </h2>
                                        <p class="profile-panel-head__sub">
                                            Tự động điều chỉnh ngày chay khi gặp tháng thiếu (29 ngày), kết hợp ngày
                                            xấu/giờ xấu theo Ngũ hành của bạn.
                                        </p>
                                    </div>
                                    <button type="button" class="btn profile-btn-outline" id="btn-test-reminder">
                                        <span>Xem thử thông báo</span>
                                    </button>
                                </header>

                                <form class="profile-form" id="form-vegan-reminders" novalidate>
                                    <!-- Khối A: Chế độ Ăn Chay -->
                                    <div class="profile-subcard">
                                        <div class="profile-subcard__head">
                                            <h3 class="profile-subcard__title">1. Chế độ Ăn Chay theo sức</h3>
                                            <label class="profile-switch">
                                                <input type="checkbox" id="veg-enabled" checked />
                                                <span class="profile-switch__track" aria-hidden="true"></span>
                                                <span class="profile-switch__label">Bật nhắc ăn chay</span>
                                            </label>
                                        </div>

                                        <div
                                            class="profile-veg-plans"
                                            id="veg-plans-group"
                                            role="group"
                                            aria-label="Chọn kỳ ăn chay theo tháng Âm lịch"
                                        >
                                            <button
                                                type="button"
                                                class="profile-plan-card"
                                                data-veg-plan="nhi_trai"
                                                aria-pressed="false"
                                            >
                                                <strong>Nhị trai (2 ngày)</strong>
                                                <small>Mùng 1, Rằm (15) ÂL</small>
                                            </button>
                                            <button
                                                type="button"
                                                class="profile-plan-card"
                                                data-veg-plan="tam_trai"
                                                aria-pressed="false"
                                            >
                                                <strong>Tam trai (3 ngày)</strong>
                                                <small>1, 15, 30 (lùi 29 nếu thiếu)</small>
                                            </button>
                                            <button
                                                type="button"
                                                class="profile-plan-card is-active"
                                                data-veg-plan="tu_trai"
                                                aria-pressed="true"
                                            >
                                                <strong>Tứ trai (4 ngày)</strong>
                                                <small>1, 14, 15, 30 (lùi 29 nếu thiếu)</small>
                                            </button>
                                            <button
                                                type="button"
                                                class="profile-plan-card"
                                                data-veg-plan="luc_trai"
                                                aria-pressed="false"
                                            >
                                                <strong>Lục trai (6 ngày)</strong>
                                                <small>8, 14, 15, 23, 29, 30 ÂL</small>
                                            </button>
                                            <button
                                                type="button"
                                                class="profile-plan-card"
                                                data-veg-plan="bat_trai"
                                                aria-pressed="false"
                                            >
                                                <strong>Bát trai (8 ngày)</strong>
                                                <small>1, 8, 14, 15, 18, 23, 24, 30</small>
                                            </button>
                                            <button
                                                type="button"
                                                class="profile-plan-card"
                                                data-veg-plan="thap_trai"
                                                aria-pressed="false"
                                            >
                                                <strong>Thập trai (10 ngày)</strong>
                                                <small>1, 8, 14, 15, 18, 23, 24, 28, 29, 30</small>
                                            </button>
                                            <button
                                                type="button"
                                                class="profile-plan-card"
                                                data-veg-plan="chay_truong"
                                                aria-pressed="false"
                                            >
                                                <strong>Chay trường</strong>
                                                <small>Ăn chay hằng ngày</small>
                                            </button>
                                            <button
                                                type="button"
                                                class="profile-plan-card"
                                                data-veg-plan="custom"
                                                aria-pressed="false"
                                            >
                                                <strong>Tự chọn ngày</strong>
                                                <small>Tùy chỉnh theo sức của bạn</small>
                                            </button>
                                        </div>

                                        <!-- Lưới tự chọn 30 ngày Âm lịch (Chỉ hiện khi chọn "Tự chọn ngày") -->
                                        <div class="profile-custom-days" id="veg-custom-days-wrap" hidden>
                                            <span class="profile-form__label">
                                                Chọn các ngày Âm lịch ăn chay trong tháng:
                                            </span>
                                            <div class="profile-custom-days__grid" id="veg-custom-days-grid"></div>
                                        </div>

                                        <div class="profile-check-row">
                                            <label class="profile-check">
                                                <input type="checkbox" id="veg-include-buddhist" checked />
                                                <span>Gộp thêm các ngày Lễ / Vía Phật giáo (từ API lịch)</span>
                                            </label>
                                            <label class="profile-check">
                                                <input type="checkbox" id="veg-include-leap" checked />
                                                <span>Áp dụng ăn chay cả Tháng Nhuận Âm lịch</span>
                                            </label>
                                        </div>
                                    </div>

                                    <!-- Khối B: Cài đặt Nhắc Trước (T-1) & Nhắc Lại Trong Ngày (T-0) -->
                                    <div class="profile-subcard">
                                        <div class="profile-subcard__head">
                                            <h3 class="profile-subcard__title">
                                                2. Nhắc Trước (Ngày Mai) &amp; Chế Độ Nhắc Lại Trong Ngày
                                            </h3>
                                            <label class="profile-switch">
                                                <input type="checkbox" id="rem-enabled" checked />
                                                <span class="profile-switch__track" aria-hidden="true"></span>
                                                <span class="profile-switch__label">Bật trợ lý nhắc</span>
                                            </label>
                                        </div>

                                        <div class="profile-check-grid">
                                            <label class="profile-check">
                                                <input type="checkbox" id="rem-type-badday" checked />
                                                <span>Nhắc trước ngày xấu / xung bản mệnh &amp; cách hóa giải</span>
                                            </label>
                                            <label class="profile-check">
                                                <input type="checkbox" id="rem-type-hours" checked />
                                                <span>Nhắc giờ tốt nên dùng &amp; trước 15p khi vào giờ xấu</span>
                                            </label>
                                            <label class="profile-check">
                                                <input type="checkbox" id="rem-type-veg" checked />
                                                <span>Nhắc trước tối hôm trước ngày ăn chay &amp; Vía Phật</span>
                                            </label>
                                            <label class="profile-check">
                                                <input type="checkbox" id="rem-type-anniv" checked />
                                                <span>Nhắc trước Ngày giỗ &amp; Kỷ niệm Âm lịch</span>
                                            </label>
                                            <label class="profile-check">
                                                <input type="checkbox" id="rem-type-bio" checked />
                                                <span>Cảnh báo Ngày Giao Điểm (0%) của Nhịp Sinh Học</span>
                                            </label>
                                        </div>

                                        <div class="profile-form__row-3">
                                            <div class="profile-form__group">
                                                <label for="rem-pre-time" class="profile-form__label">
                                                    Giờ nhắc trước tối hôm trước
                                                </label>
                                                <select id="rem-pre-time" class="profile-form__input">
                                                    <option value="18:00">18:00 (Chiều tối)</option>
                                                    <option value="19:00">19:00 (Tối sớm)</option>
                                                    <option value="19:30">19:30</option>
                                                    <option value="20:00" selected>20:00 (Khuyên dùng)</option>
                                                    <option value="21:00">21:00 (Trước khi ngủ)</option>
                                                </select>
                                            </div>

                                            <div class="profile-form__group">
                                                <label for="rem-quiet-start" class="profile-form__label">
                                                    Yên tĩnh từ (Đêm)
                                                </label>
                                                <input
                                                    type="time"
                                                    id="rem-quiet-start"
                                                    class="profile-form__input"
                                                    value="22:00"
                                                />
                                            </div>

                                            <div class="profile-form__group">
                                                <label for="rem-quiet-end" class="profile-form__label">
                                                    Đến (Sáng hôm sau)
                                                </label>
                                                <input
                                                    type="time"
                                                    id="rem-quiet-end"
                                                    class="profile-form__input"
                                                    value="06:00"
                                                />
                                            </div>
                                        </div>

                                        <!-- Chọn chế độ nhắc lại khi đúng ngày -->
                                        <div class="profile-form__group">
                                            <span class="profile-form__label">Chế độ nhắc lại khi đúng ngày:</span>
                                            <div class="profile-mode-grid">
                                                <label class="profile-radio-card">
                                                    <input type="radio" name="remOnDayMode" value="all_day" />
                                                    <span>
                                                        <strong>Ghim nhắc cả ngày</strong>
                                                        <small>Ghim thẻ đầu trang đến khi bạn bấm Đã ghi nhớ</small>
                                                    </span>
                                                </label>
                                                <label class="profile-radio-card">
                                                    <input type="radio" name="remOnDayMode" value="schedule" checked />
                                                    <span>
                                                        <strong>Nhắc theo mốc giờ chọn</strong>
                                                        <small>Phù hợp nhắc bữa chay sáng / trưa / chiều</small>
                                                    </span>
                                                </label>
                                                <label class="profile-radio-card">
                                                    <input type="radio" name="remOnDayMode" value="interval" />
                                                    <span>
                                                        <strong>Lặp lại theo chu kỳ giờ</strong>
                                                        <small>Mỗi 2h (1 canh giờ), 3h hoặc 4h</small>
                                                    </span>
                                                </label>
                                            </div>
                                        </div>

                                        <div class="profile-mode-detail" id="rem-schedule-box">
                                            <span class="profile-form__label">Chọn các mốc giờ nhắc trong ngày:</span>
                                            <div class="profile-slot-row">
                                                <label class="profile-check">
                                                    <input type="checkbox" data-rem-slot="06:30" checked />
                                                    <span>06:30 (Sáng)</span>
                                                </label>
                                                <label class="profile-check">
                                                    <input type="checkbox" data-rem-slot="11:15" checked />
                                                    <span>11:15 (Trưa)</span>
                                                </label>
                                                <label class="profile-check">
                                                    <input type="checkbox" data-rem-slot="17:00" checked />
                                                    <span>17:00 (Chiều)</span>
                                                </label>
                                                <label class="profile-check">
                                                    <input type="checkbox" data-rem-slot="20:00" />
                                                    <span>20:00 (Tối)</span>
                                                </label>
                                            </div>
                                        </div>

                                        <div class="profile-mode-detail" id="rem-interval-box" hidden>
                                            <label for="rem-interval-hours" class="profile-form__label">
                                                Chu kỳ nhắc lại định kỳ:
                                            </label>
                                            <select id="rem-interval-hours" class="profile-form__input">
                                                <option value="2">Mỗi 2 giờ (Đúng 1 Canh giờ Âm lịch)</option>
                                                <option value="3">Mỗi 3 giờ</option>
                                                <option value="4">Mỗi 4 giờ</option>
                                            </select>
                                        </div>

                                        <div class="profile-check-row">
                                            <label class="profile-check">
                                                <input type="checkbox" id="rem-browser-notif" />
                                                <span>Bật Thông báo Trình duyệt (Web Notification)</span>
                                            </label>
                                            <label class="profile-check">
                                                <input type="checkbox" id="rem-sound-alert" checked />
                                                <span>Phát tiếng chuông nhẹ khi hiện nhắc nhở</span>
                                            </label>
                                        </div>
                                    </div>

                                    <!-- Lịch xem trước 30 ngày chay & lễ Phật tới -->
                                    <div class="profile-subcard">
                                        <h3 class="profile-subcard__title">
                                            3. Các Ngày Ăn Chay &amp; Lễ Phật Giáo Sắp Tới (30 ngày)
                                        </h3>
                                        <div class="profile-upcoming-list" id="veg-upcoming-list"></div>
                                    </div>

                                    <div class="profile-form__actions">
                                        <button type="submit" class="btn profile-btn-primary">
                                            <span>Lưu cài đặt Ăn chay &amp; Nhắc nhở</span>
                                            <span aria-hidden="true">&#10003;</span>
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <!-- ==================== TAB 4: NGÀY GIỖ & KỶ NIỆM ÂM LỊCH ==================== -->
                            <div
                                class="profile-tabpanel"
                                id="tab-panel-anniversary"
                                role="tabpanel"
                                aria-labelledby="tab-btn-anniversary"
                                hidden
                            >
                                <header class="profile-panel-head">
                                    <div>
                                        <h2 class="profile-panel-head__title">Ngày Giỗ &amp; Kỷ Niệm Âm Lịch</h2>
                                        <p class="profile-panel-head__sub">
                                            Chỉ cần nhập ngày/tháng Âm lịch một lần — hệ thống tự quy đổi sang ngày
                                            Dương lịch sắp tới mỗi năm và nhắc trước.
                                        </p>
                                    </div>
                                </header>

                                <div class="profile-subcard">
                                    <form class="profile-form" id="form-anniv-add" novalidate>
                                        <div class="profile-form__row-2">
                                            <div class="profile-form__group">
                                                <label for="anniv-title" class="profile-form__label">
                                                    Tên ngày giỗ / sự kiện
                                                </label>
                                                <input
                                                    type="text"
                                                    id="anniv-title"
                                                    class="profile-form__input"
                                                    placeholder="Ví dụ: Giỗ Ông Nội, Cúng Cửu Huyền..."
                                                    required
                                                    aria-invalid="false"
                                                    aria-describedby="anniv-title-error"
                                                />
                                                <p
                                                    class="profile-form__error"
                                                    id="anniv-title-error"
                                                    role="alert"
                                                    hidden
                                                ></p>
                                            </div>

                                            <div class="profile-form__group">
                                                <label for="anniv-note" class="profile-form__label">
                                                    Ghi chú chuẩn bị (tùy chọn)
                                                </label>
                                                <input
                                                    type="text"
                                                    id="anniv-note"
                                                    class="profile-form__input"
                                                    placeholder="Ví dụ: Cúng chay, đặt hoa sen..."
                                                />
                                            </div>
                                        </div>

                                        <div class="profile-form__row-3">
                                            <div class="profile-form__group">
                                                <label for="anniv-day" class="profile-form__label">Ngày Âm lịch</label>
                                                <input
                                                    type="number"
                                                    id="anniv-day"
                                                    class="profile-form__input"
                                                    min="1"
                                                    max="30"
                                                    value="15"
                                                    required
                                                />
                                            </div>

                                            <div class="profile-form__group">
                                                <label for="anniv-month" class="profile-form__label">
                                                    Tháng Âm lịch
                                                </label>
                                                <input
                                                    type="number"
                                                    id="anniv-month"
                                                    class="profile-form__input"
                                                    min="1"
                                                    max="12"
                                                    value="7"
                                                    required
                                                />
                                            </div>

                                            <div class="profile-form__group">
                                                <label for="anniv-remind-before" class="profile-form__label">
                                                    Nhắc trước
                                                </label>
                                                <select id="anniv-remind-before" class="profile-form__input">
                                                    <option value="1">Trước 1 ngày</option>
                                                    <option value="3" selected>Trước 3 ngày</option>
                                                    <option value="7">Trước 7 ngày</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div class="profile-form__actions">
                                            <button type="submit" class="btn profile-btn-primary">
                                                <span>+ Lưu ngày giỗ Âm lịch</span>
                                            </button>
                                        </div>
                                    </form>
                                </div>

                                <div class="profile-family-grid" id="profile-anniv-list" aria-live="polite"></div>
                            </div>

                            <!-- ==================== TAB 5: BẢO MẬT & SAO LƯU DỮ LIỆU ==================== -->
                            <div
                                class="profile-tabpanel"
                                id="tab-panel-security"
                                role="tabpanel"
                                aria-labelledby="tab-btn-security"
                                hidden
                            >
                                <header class="profile-panel-head">
                                    <div>
                                        <h2 class="profile-panel-head__title">Bảo Mật Tài Khoản &amp; Sao Lưu</h2>
                                        <p class="profile-panel-head__sub">
                                            Đổi mật khẩu hoặc tải bản sao lưu toàn bộ hồ sơ, người thân và ngày giỗ sang
                                            thiết bị khác.
                                        </p>
                                    </div>
                                </header>

                                <form class="profile-form" id="form-change-password" novalidate>
                                    <div class="profile-form__group">
                                        <label for="pw-current" class="profile-form__label">Mật khẩu hiện tại</label>
                                        <input
                                            type="password"
                                            id="pw-current"
                                            class="profile-form__input"
                                            autocomplete="current-password"
                                            required
                                            aria-invalid="false"
                                            aria-describedby="pw-current-error"
                                        />
                                        <p class="profile-form__error" id="pw-current-error" role="alert" hidden></p>
                                    </div>

                                    <div class="profile-form__row-2">
                                        <div class="profile-form__group">
                                            <label for="pw-new" class="profile-form__label">Mật khẩu mới</label>
                                            <input
                                                type="password"
                                                id="pw-new"
                                                class="profile-form__input"
                                                autocomplete="new-password"
                                                required
                                                aria-invalid="false"
                                                aria-describedby="pw-new-error pw-new-strength-text"
                                            />
                                            <meter
                                                id="pw-new-meter"
                                                class="profile-pw-meter"
                                                min="0"
                                                max="4"
                                                low="2"
                                                high="3"
                                                optimum="4"
                                                value="0"
                                            >
                                                0/4
                                            </meter>
                                            <small class="profile-form__hint" id="pw-new-strength-text">
                                                Độ mạnh mật khẩu mới: Chưa nhập
                                            </small>
                                            <p class="profile-form__error" id="pw-new-error" role="alert" hidden></p>
                                        </div>

                                        <div class="profile-form__group">
                                            <label for="pw-confirm" class="profile-form__label">
                                                Xác nhận mật khẩu mới
                                            </label>
                                            <input
                                                type="password"
                                                id="pw-confirm"
                                                class="profile-form__input"
                                                autocomplete="new-password"
                                                required
                                                aria-invalid="false"
                                                aria-describedby="pw-confirm-error"
                                            />
                                            <p
                                                class="profile-form__error"
                                                id="pw-confirm-error"
                                                role="alert"
                                                hidden
                                            ></p>
                                        </div>
                                    </div>

                                    <div class="profile-form__actions">
                                        <button type="submit" class="btn profile-btn-primary">
                                            <span>Cập nhật mật khẩu</span>
                                        </button>
                                    </div>
                                </form>

                                <div class="profile-subcard profile-backup-box">
                                    <div>
                                        <h3 class="profile-subcard__title">Sao lưu &amp; Chuyển dữ liệu thiết bị</h3>
                                        <p class="profile-panel-head__sub">
                                            Tải tệp JSON lưu giữ hồ sơ cá nhân, gia đình, cài đặt ăn chay và ngày giỗ.
                                        </p>
                                    </div>
                                    <div class="profile-backup-box__actions">
                                        <button type="button" class="btn profile-btn-outline" id="btn-export-json">
                                            Tải bản sao lưu (.json)
                                        </button>
                                        <input type="file" id="input-import-json" accept="application/json" hidden />
                                        <button
                                            type="button"
                                            class="btn profile-btn-outline"
                                            id="btn-import-json-trigger"
                                        >
                                            Khôi phục từ tệp
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </main>

        <!-- 4. Footer dùng chung -->
        <footer id="footer" class="footer"></footer>
        <script>
            load("#footer", "./templates/footer.html");
        </script>

        <!-- 5. Bộ Script Modular (profile.js nạp trước auth.js để tránh gắn trùng listener) -->
        <script src="./assets/js/lunar-engine.js"></script>
        <script src="./assets/js/reminder-engine.js"></script>
        <script src="./assets/js/header.js"></script>
        <script src="./assets/js/auth.js"></script>
        <script src="./assets/js/sidebar.js"></script>
        <script src="./assets/js/footer.js"></script>
        <script src="./assets/js/converter-modal.js"></script>
        <script src="./assets/js/profile.js"></script>
    </body>
</html>
```

## sign-in.html (174 dòng)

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

## sign-up.html (258 dòng)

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

## tarot-detail.html (362 dòng)

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Chi Tiết 78 Lá Bài Tarot (Rider-Waite) - Lịch Phong Thủy</title>
        <meta
            name="description"
            content="Giải nghĩa chi tiết 78 lá bài Tarot chuẩn Rider-Waite (Major & Minor Arcana): Chiều Xuôi (Upright), Chiều Ngược (Reversed), công việc, tài chính và thông điệp tổng quan."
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

        <!-- 3. Main Bento Detail: Chi Tiết Lá Bài Tarot -->
        <main id="main" class="main detail-page div-detail-page" itemscope itemtype="https://schema.org/Article">
            <div class="container">
                <!-- THANH ĐIỀU HƯỚNG ĐẦU TRANG -->
                <nav class="detail-page__top-bar" aria-label="Điều hướng chi tiết 78 Lá Bài Tarot">
                    <div class="detail-page__top-left">
                        <a
                            href="./utilities.html#divination/tarot"
                            class="btn detail-page__back-btn"
                            id="trd-back-link"
                            title="Quay về trang Rút Bài Tarot"
                        >
                            <span aria-hidden="true">&#8592;</span>
                            <span>Quay lại Rút Bài Tarot</span>
                        </a>

                        <div class="detail-page__badges">
                            <span class="detail-page__cat-pill" id="trd-suit-badge" data-suit="major">
                                Bộ Ẩn Chính
                            </span>
                            <span class="detail-page__date-pill" id="trd-id-badge">Lá #14 / 78</span>
                        </div>
                    </div>

                    <div class="detail-page__top-right">
                        <a
                            href="./tarot-detail.html?slug=13-death"
                            class="btn detail-page__step-btn"
                            id="trd-prev-btn"
                            title="Xem lá bài đứng trước"
                        >
                            <span aria-hidden="true">&#10094;</span>
                            <span class="detail-page__step-text">Lá trước</span>
                        </a>

                        <a
                            href="./tarot-detail.html?slug=15-the-devil"
                            class="btn detail-page__step-btn"
                            id="trd-next-btn"
                            title="Xem lá bài kế tiếp"
                        >
                            <span class="detail-page__step-text">Lá tiếp</span>
                            <span aria-hidden="true">&#10095;</span>
                        </a>

                        <button
                            type="button"
                            class="btn detail-page__share-btn"
                            id="trd-share-btn"
                            title="Sao chép liên kết lá bài Tarot này"
                        >
                            <span id="trd-share-label" aria-live="polite">Chia sẻ</span>
                        </button>
                    </div>
                </nav>

                <!-- TẦNG 1: HERO BENTO LÁ BÀI TAROT (7:12 + CÔNG TẮC XUÔI/NGƯỢC) -->
                <article class="detail-hero div-detail-hero" aria-labelledby="trd-main-title">
                    <div class="tarot-hero-grid">
                        <!-- CỘT TRÁI: LÁ BÀI 7:12 & CÔNG TẮC ĐẢO CHIỀU -->
                        <div
                            class="tarot-card"
                            id="trd-card-shell"
                            itemscope
                            itemtype="https://schema.org/VisualArtwork"
                            data-suit="major"
                            data-element="fire"
                            data-orientation="upright"
                        >
                            <meta itemprop="artform" content="Rider-Waite Tarot Card Illustration" />
                            <meta itemprop="keywords" id="trd-schema-keywords" content="Tarot, Sự Điều Độ" />

                            <figure
                                class="div-tarot-poster"
                                id="trd-poster-figure"
                                data-orientation="upright"
                                data-card-action="zoom"
                                role="button"
                                tabindex="0"
                                aria-haspopup="dialog"
                                aria-controls="detail-lightbox"
                                aria-label="Phóng to lá bài Tarot XIV - Sự Điều Độ"
                                title="Bấm hoặc nhấn Enter để phóng to lá bài"
                            >
                                <img
                                    id="trd-hero-img"
                                    src="./assets/images/tarot/major/14-temperance.webp"
                                    alt="Lá bài Tarot XIV - Temperance (Sự Điều Độ)"
                                    width="350"
                                    height="600"
                                    decoding="async"
                                    itemprop="image"
                                />
                                <figcaption class="div-tarot-poster__zoom" aria-hidden="true">
                                    <span class="util-ico util-ico--search" aria-hidden="true"></span>
                                    <span>Phóng to lá bài</span>
                                </figcaption>
                            </figure>

                            <!-- Công tắc gạt Chiều Xuôi ⇄ Chiều Ngược -->
                            <div
                                class="div-orient-switch"
                                role="group"
                                aria-label="Chuyển đổi góc nhìn Chiều Xuôi hoặc Chiều Ngược"
                            >
                                <button
                                    type="button"
                                    class="div-orient-switch__btn is-active"
                                    data-set-orient="upright"
                                    aria-pressed="true"
                                >
                                    Chiều Xuôi
                                </button>
                                <button
                                    type="button"
                                    class="div-orient-switch__btn"
                                    data-set-orient="reversed"
                                    aria-pressed="false"
                                >
                                    Chiều Ngược
                                </button>
                            </div>
                        </div>

                        <!-- CỘT PHẢI: BENTO TIÊU ĐỀ, TỪ KHÓA, THÔNG ĐIỆP & HÀNH ĐỘNG -->
                        <div class="detail-hero__info" aria-live="polite">
                            <div class="tarot-hero-head">
                                <span class="detail-hero__occasion-tag">
                                    <img
                                        src="./assets/icons/sparkle.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="detail-hero__occasion-icon icon"
                                    />
                                    <span id="trd-suit-eyebrow">Bộ Ẩn Chính • Major Arcana</span>
                                </span>

                                <h1 class="detail-hero__title" id="trd-main-title" itemprop="headline">
                                    XIV. Sự Điều Độ
                                </h1>
                                <p class="div-detail-hero__subtitle" id="trd-subtitle">Temperance • Nguyên tố Lửa</p>

                                <div class="tarot-hero-meta">
                                    <div class="tarot-hero-meta__row">
                                        <span
                                            class="tarot-hero-meta__orient-pill"
                                            id="trd-orient-badge"
                                            data-orientation="upright"
                                        >
                                            ✦ Đang xem: Chiều Xuôi (Upright)
                                        </span>
                                    </div>
                                    <ul
                                        class="tarot-hero-meta__keywords"
                                        id="trd-keywords-list"
                                        aria-label="Từ khóa cốt lõi của lá bài"
                                    ></ul>
                                </div>
                            </div>

                            <blockquote class="detail-hero__quote-box">
                                <p class="detail-hero__quote-text" id="trd-hero-message" itemprop="description"></p>
                                <cite class="detail-hero__quote-author" id="trd-hero-summary"></cite>
                            </blockquote>

                            <div class="detail-hero__action-row">
                                <a
                                    href="./utilities.html#divination/tarot"
                                    class="btn detail-hero__calendar-btn"
                                    title="Mở công cụ rút bài Tarot 78 lá"
                                >
                                    <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="icon" />
                                    <span>Rút lá bài Tarot mới</span>
                                </a>
                                <a
                                    href="./bazi.html"
                                    class="btn detail-page__step-btn"
                                    title="Mở công cụ Lập Lá Số Bát Tự Tử Bình"
                                >
                                    <span>Đối chiếu Bát Tự <span aria-hidden="true">&#8594;</span></span>
                                </a>
                            </div>
                        </div>
                    </div>

                    <!-- DẢI 4 THẺ THÔNG SỐ NGUYÊN TỐ & BỘ BÀI (CÓ MICRO-ANIMATION) -->
                    <div class="detail-hero__stats-grid" aria-label="Thông số bộ bài và nguyên tố Tarot">
                        <div class="detail-stat-card" title="Nhóm bộ bài trong hệ thống 78 lá Rider-Waite">
                            <div class="detail-stat-card__icon-box">
                                <img
                                    src="./assets/icons/sparkle.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="detail-stat-card__zodiac detail-stat-card__zodiac--twinkle"
                                />
                            </div>
                            <div class="detail-stat-card__content">
                                <span class="detail-stat-card__label">Nhóm / Bộ bài</span>
                                <strong class="detail-stat-card__value" id="trd-stat-suit">Major Arcana</strong>
                                <span class="detail-stat-card__sub" id="trd-stat-suit-vn">Bộ Ẩn Chính (22 lá)</span>
                            </div>
                        </div>

                        <div class="detail-stat-card" title="Nguyên tố năng lượng chủ quản của lá bài">
                            <div class="detail-stat-card__icon-box">
                                <img
                                    id="trd-stat-elem-icon"
                                    src="./assets/icons/fire.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="detail-stat-card__zodiac detail-stat-card__zodiac--float"
                                />
                            </div>
                            <div class="detail-stat-card__content">
                                <span class="detail-stat-card__label">Nguyên tố chủ quản</span>
                                <strong class="detail-stat-card__value" id="trd-stat-element">Nguyên tố Lửa</strong>
                                <span class="detail-stat-card__sub" id="trd-stat-domain">Ý chí &amp; Đam mê</span>
                            </div>
                        </div>

                        <div class="detail-stat-card" title="Số hiệu và tên tiếng Anh nguyên bản">
                            <div class="detail-stat-card__icon-box">
                                <img
                                    src="./assets/icons/calendarCheck.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="detail-stat-card__zodiac detail-stat-card__zodiac--float"
                                />
                            </div>
                            <div class="detail-stat-card__content">
                                <span class="detail-stat-card__label">Số hiệu lá bài</span>
                                <strong class="detail-stat-card__value" id="trd-stat-roman">XIV • #14</strong>
                                <span class="detail-stat-card__sub" id="trd-stat-en">Temperance</span>
                            </div>
                        </div>

                        <div
                            class="detail-stat-card"
                            id="trd-stat-orient-card"
                            role="button"
                            tabindex="0"
                            title="Bấm để đảo nhanh Chiều Xuôi / Chiều Ngược 180°"
                        >
                            <div class="detail-stat-card__icon-box">
                                <img
                                    src="./assets/icons/theme.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="detail-stat-card__zodiac detail-stat-card__zodiac--spin"
                                />
                            </div>
                            <div class="detail-stat-card__content">
                                <span class="detail-stat-card__label">Trạng thái đang xem</span>
                                <strong class="detail-stat-card__value" id="trd-stat-orient">Chiều Xuôi</strong>
                                <span class="detail-stat-card__sub">Bấm để xoay chiều 180°</span>
                            </div>
                        </div>
                    </div>
                </article>

                <!-- TẦNG 2: LUẬN GIẢI CHI TIẾT (8 CỘT) & SIDEBAR 78 LÁ (4 CỘT) -->
                <div class="row detail-page__content-row">
                    <div class="col-8 col-lg-12">
                        <section
                            class="detail-article"
                            aria-label="Luận giải chi tiết lá bài Tarot"
                            itemprop="articleBody"
                        >
                            <header class="detail-article__head">
                                <h2 class="detail-article__heading">Giải Nghĩa 2 Chiều &amp; Ứng Dụng Thực Tế</h2>
                                <span class="detail-article__type-tag" id="trd-article-tag">Tarot Rider-Waite</span>
                            </header>

                            <!-- Đối chiếu trực diện Chiều Xuôi & Chiều Ngược (Click để đổi chiều) -->
                            <div class="div-tarot-compare-grid">
                                <article
                                    class="div-detail-block is-active-orient"
                                    id="trd-box-upright"
                                    data-compare-orient="upright"
                                    role="button"
                                    tabindex="0"
                                    title="Bấm để chuyển lá bài sang Chiều Xuôi"
                                >
                                    <h3 class="div-detail-block__title">✦ Khi Lá Bài Ở Chiều Xuôi (Upright)</h3>
                                    <p class="div-detail-block__kicker">
                                        <strong>Tóm lược:</strong> <span id="trd-up-keywords"></span>
                                    </p>
                                    <p class="div-detail-block__text" id="trd-up-msg"></p>
                                </article>

                                <article
                                    class="div-detail-block"
                                    id="trd-box-reversed"
                                    data-compare-orient="reversed"
                                    role="button"
                                    tabindex="0"
                                    title="Bấm để chuyển lá bài sang Chiều Ngược"
                                >
                                    <h3 class="div-detail-block__title">↺ Khi Lá Bài Ở Chiều Ngược (Reversed)</h3>
                                    <p class="div-detail-block__kicker">
                                        <strong>Tóm lược:</strong> <span id="trd-rev-keywords"></span>
                                    </p>
                                    <p class="div-detail-block__text" id="trd-rev-msg"></p>
                                </article>
                            </div>

                            <!-- BENTO 2 TRÊN – 1 DƯỚI: Công việc 2 chiều + Trường năng lượng Bộ bài -->
                            <div class="div-detail-blocks">
                                <article class="div-detail-block">
                                    <h3 class="div-detail-block__title">1. Công Việc &amp; Tài Chính (Chiều Xuôi)</h3>
                                    <p class="div-detail-block__text" id="trd-career-up"></p>
                                </article>

                                <article class="div-detail-block">
                                    <h3 class="div-detail-block__title">2. Công Việc &amp; Lưu Ý (Chiều Ngược)</h3>
                                    <p class="div-detail-block__text" id="trd-career-rev"></p>
                                </article>

                                <article class="div-detail-block div-detail-block--highlight">
                                    <h3 class="div-detail-block__title" id="trd-suit-guide-title">
                                        3. Đặc Tính Nguyên Tố &amp; Trường Năng Lượng Bộ Bài
                                    </h3>
                                    <p class="div-detail-block__text" id="trd-suit-guide-desc"></p>
                                </article>
                            </div>

                            <!-- CÁC LÁ BÀI CÙNG BỘ ĐỂ ĐỌC NỐI TIẾP -->
                            <section class="div-related-section" aria-labelledby="trd-related-heading">
                                <header class="div-related-section__head">
                                    <div>
                                        <h3 class="div-related-section__title" id="trd-related-heading">
                                            Các Lá Bài Liên Kết Cùng Bộ
                                        </h3>
                                        <p class="div-related-section__sub">
                                            Khám phá các lá bài kề cận cùng trường năng lượng nguyên tố
                                        </p>
                                    </div>
                                </header>

                                <div class="div-related-tarot-grid" id="trd-related-grid"></div>
                            </section>
                        </section>
                    </div>

                    <!-- SIDEBAR PHẢI STICKY: TRA CỨU NHANH 78 LÁ BÀI -->
                    <div class="col-4 col-lg-12">
                        <aside class="detail-sidebar" aria-label="Danh sách tra cứu nhanh 78 Lá Bài Tarot">
                            <div class="detail-sidebar__card">
                                <div class="detail-sidebar__head">
                                    <h2 class="detail-sidebar__title">78 Lá Bài Tarot</h2>
                                    <span class="detail-sidebar__count" id="trd-sidebar-count">78 lá</span>
                                </div>

                                <div class="div-sidebar-search" role="search">
                                    <label for="trd-sidebar-search" class="util-sr-only">
                                        Tìm nhanh trong 78 lá Tarot
                                    </label>
                                    <input
                                        type="search"
                                        id="trd-sidebar-search"
                                        class="util-field__input"
                                        placeholder="Tìm tên tiếng Việt hoặc tiếng Anh..."
                                    />
                                </div>

                                <div
                                    class="div-sidebar-chips"
                                    id="trd-sidebar-filters"
                                    role="group"
                                    aria-label="Lọc 78 lá Tarot theo 5 Bộ"
                                >
                                    <button
                                        type="button"
                                        class="div-sidebar-chip is-active"
                                        data-trd-filter="all"
                                        aria-pressed="true"
                                        aria-controls="trd-sidebar-list"
                                    >
                                        Tất cả
                                    </button>
                                    <button
                                        type="button"
                                        class="div-sidebar-chip"
                                        data-trd-filter="major"
                                        aria-pressed="false"
                                        aria-controls="trd-sidebar-list"
                                    >
                                        Ẩn Chính
                                    </button>
                                    <button
                                        type="button"
                                        class="div-sidebar-chip"
                                        data-trd-filter="wands"
                                        aria-pressed="false"
                                        aria-controls="trd-sidebar-list"
                                    >
                                        Gậy
                                    </button>
                                    <button
                                        type="button"
                                        class="div-sidebar-chip"
                                        data-trd-filter="swords"
                                        aria-pressed="false"
                                        aria-controls="trd-sidebar-list"
                                    >
                                        Kiếm
                                    </button>
                                    <button
                                        type="button"
                                        class="div-sidebar-chip"
                                        data-trd-filter="cups"
                                        aria-pressed="false"
                                        aria-controls="trd-sidebar-list"
                                    >
                                        Cốc
                                    </button>
                                    <button
                                        type="button"
                                        class="div-sidebar-chip"
                                        data-trd-filter="pentacles"
                                        aria-pressed="false"
                                        aria-controls="trd-sidebar-list"
                                    >
                                        Tiền
                                    </button>
                                </div>

                                <div class="detail-sidebar__list" id="trd-sidebar-list"></div>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </main>

        <!-- LIGHTBOX PHÓNG TO LÁ BÀI TAROT -->
        <div
            class="detail-lightbox"
            id="detail-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Xem lá bài Tarot phóng to"
            hidden
        >
            <div class="detail-lightbox__backdrop" id="detail-lightbox-backdrop" aria-hidden="true"></div>
            <figure class="detail-lightbox__figure">
                <button
                    type="button"
                    class="detail-lightbox__close"
                    id="detail-lightbox-close"
                    aria-label="Đóng ảnh phóng to"
                    title="Đóng (Esc)"
                >
                    &#10005;
                </button>
                <img src="" alt="" class="detail-lightbox__img div-lightbox-tarot-img" id="detail-lightbox-img" />
                <figcaption class="detail-lightbox__caption" id="detail-lightbox-caption"></figcaption>
            </figure>
        </div>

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
        <script src="./assets/js/app-utils.js"></script>
        <script src="./assets/js/numerology-detail.js"></script>
    </body>
</html>
```

## utilities.html (1150 dòng)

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

## week.html (58 dòng)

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

## year.html (61 dòng)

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
