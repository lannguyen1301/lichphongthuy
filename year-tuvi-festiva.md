# year.html, tuvi.html & festival.html

## year.html

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Lịch Năm 2026 - Lịch Phong Thủy</title>
        <meta
            name="description"
            content="Tra cứu tổng quan vận niên, 12 tháng Âm Dương, ngày Mùng 1 - Rằm, ngày Hoàng Đạo và lịch 24 Tiết Khí từ 1900 đến 2100."
        />
        <link rel="canonical" href="https://lichphongthuy.vn/year.html" />

        <!-- Open Graph / Social Media -->
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="vi_VN" />
        <meta property="og:site_name" content="Lịch Phong Thủy" />
        <meta property="og:title" content="Lịch Năm 12 Tháng & Bảng 24 Tiết Khí | Lịch Phong Thủy" />
        <meta
            property="og:description"
            content="Tra cứu tổng quan vận niên, 12 tháng Âm Dương, ngày Mùng 1 - Rằm, ngày Hoàng Đạo và lịch 24 Tiết Khí từ 1900 đến 2100."
        />
        <meta property="og:url" content="https://lichphongthuy.vn/year.html" />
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

## festivel.html

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Sự Kiện &amp; Lễ Tết Trong Năm 2026 - Lịch Phong Thủy</title>
        <meta
            name="description"
            content="Đếm ngược Tết Nguyên Đán, lịch nghỉ lễ chính thức, mẹo ghép phép, ngày lễ Phật giáo và kho lời chúc ý nghĩa."
        />
        <link rel="canonical" href="https://lichphongthuy.vn/festival.html" />

        <!-- Open Graph / Social Media -->
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="vi_VN" />
        <meta property="og:site_name" content="Lịch Phong Thủy" />
        <meta property="og:title" content="Sự Kiện, Lễ Tết Việt Nam &amp; Đồng Hồ Đếm Ngược | Lịch Phong Thủy" />
        <meta
            property="og:description"
            content="Đếm ngược Tết Nguyên Đán, lịch nghỉ lễ chính thức, mẹo ghép phép, ngày lễ Phật giáo và kho lời chúc ý nghĩa."
        />
        <meta property="og:url" content="https://lichphongthuy.vn/festival.html" />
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

        <script src="./assets/js/tts-reader.js" defer></script>
    </body>
</html>
```
