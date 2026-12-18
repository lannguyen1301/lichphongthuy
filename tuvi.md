# tuvi.html & \_tuvi-reader.scss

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

## \_tuvi-reader.scss

```scss
// scss/pages/_tuvi-reader.scss
// Tổng quan dễ hiểu, Thẻ Chính Tinh SVG 3D, Glider Tab, 6 Trụ Cột Animation & Tooltip
@use "../abstracts" as abs;

@keyframes tuviCardRise {
    from {
        opacity: 0;
        transform: translateY(1rem);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes tuviDashFlow {
    to {
        stroke-dashoffset: -12;
    }
}

@keyframes tuviOrbitSpin {
    from {
        transform: translate(-50%, -50%) rotate(0deg);
    }
    to {
        transform: translate(-50%, -50%) rotate(360deg);
    }
}

@keyframes tuviDotBeat {
    0%,
    100% {
        transform: scale(1);
        opacity: 0.9;
    }
    50% {
        transform: scale(1.25);
        opacity: 1;
    }
}

@keyframes tuviShimmer {
    0% {
        background-position: 200% 0;
    }
    100% {
        background-position: -200% 0;
    }
}

.tuvi-anim-rise {
    animation: tuviCardRise 0.36s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.tuvi-ico-img {
    display: inline-block;
    flex-shrink: 0;
    object-fit: contain;
    filter: var(--zodiac-filter);
}

// ==================== 1. THANH CHUYỂN 2 GÓC NHÌN (CÓ GLIDER TRƯỢT) ====================
.tuvi-mode-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1.2rem;
    margin-bottom: 1.6rem;
    padding: 0.85rem 1.2rem;
    border-radius: 1.8rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    box-shadow: 0 0.4rem 1.4rem var(--shadow-color);

    &__tabs {
        position: relative;
        display: inline-flex;
        align-items: center;
        padding: 0.35rem;
        border-radius: 1.3rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        gap: 0.35rem;

        .tuvi-glider {
            top: 0.35rem;
            bottom: 0.35rem;
        }

        &.has-glider {
            .tuvi-glider {
                opacity: 1;
            }
            .tuvi-mode-bar__tab.is-active {
                background-color: transparent;
                box-shadow: none;
            }
        }

        @include abs.screen(sm) {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    &__tab {
        position: relative;
        z-index: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.65rem;
        height: 3.8rem;
        padding: 0 1.6rem;
        border-radius: 1rem;
        font-size: 1.32rem;
        font-weight: 800;
        color: var(--text-muted);
        cursor: pointer;
        transition: color 0.22s ease;

        &:hover {
            color: var(--primary-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        }

        @include abs.screen(sm) {
            padding: 0 0.8rem;
            font-size: 1.22rem;
        }
    }

    &__hint {
        font-size: 1.26rem;
        font-weight: 600;
        color: var(--text-muted);

        @include abs.screen(md) {
            display: none;
        }
    }
}

.tuvi-view-pane[hidden] {
    display: none;
}

// ==================== 2. POPUP TOOLTIP SAO (TÁI SỬ DỤNG TOKEN --tooltip-* TOÀN SITE) ====================
.tuvi-star-tooltip {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 950;
    width: min(30rem, calc(100vw - 2.4rem));
    padding: 1.15rem 1.35rem;
    border-radius: 1.5rem;
    background-color: var(--tooltip-bg);
    border: 1.5px solid var(--tooltip-border);
    color: var(--tooltip-text);
    box-shadow: 0 1.2rem 3rem var(--shadow-color);
    pointer-events: none;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    animation: tuviCardRise 0.16s ease both;

    &[hidden] {
        display: none;
    }

    &__head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.6rem;
    }

    &__name {
        font-size: 1.42rem;
        font-weight: 800;
        color: var(--tooltip-text);
    }

    &__tag {
        padding: 0.15rem 0.7rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        color: var(--primary-color);
        font-size: 1.08rem;
        font-weight: 800;
        white-space: nowrap;
    }

    &__text {
        font-size: 1.25rem;
        line-height: 1.48;
        color: var(--tooltip-text);
    }

    &__hint {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-muted);
    }
}

// ==================== 3. VÒNG QUỸ ĐẠO CSS + FOCUS THIÊN BÀN + TAB CỘT PHẢI CÓ GLIDER ====================
.tuvi-center__orbit {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 34rem;
    height: 34rem;
    border-radius: 50%;
    border: 1.5px dashed color-mix(in srgb, var(--primary-color) 18%, transparent);
    pointer-events: none;
    z-index: 0;
    animation: tuviOrbitSpin 90s linear infinite;

    &::after {
        content: "";
        position: absolute;
        inset: 4.5rem;
        border-radius: 50%;
        border: 1px solid color-mix(in srgb, var(--primary-color) 11%, transparent);
    }

    @include abs.screen(lg) {
        display: none;
    }
}

.tuvi-line-flow {
    animation: tuviDashFlow 1.8s linear infinite;
}

.tuvi-node-beat {
    transform-box: fill-box;
    transform-origin: center;
    animation: tuviDotBeat 2s ease-in-out infinite;
}

.tuvi-center__focus {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    text-align: left;

    &-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.8rem;
    }

    &-title {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        font-size: 1.42rem;
        font-weight: 800;
        color: var(--text-color);

        img {
            width: 1.85rem;
            height: 1.85rem;
        }

        small {
            font-size: 1.15rem;
            font-weight: 700;
            color: var(--text-muted);
        }
    }

    &-score {
        padding: 0.22rem 0.8rem;
        border-radius: 99.9rem;
        background-color: var(--primary-soft-bg);
        color: var(--primary-color);
        font-size: 1.18rem;
        font-weight: 800;
        white-space: nowrap;
    }

    &-desc {
        font-size: 1.24rem;
        line-height: 1.48;
        color: var(--text-muted);
    }

    &-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 0.6rem;
        padding-top: 0.35rem;
        border-top: 1px dashed var(--border-color);
    }

    &-meta {
        font-size: 1.14rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &-btn {
        font-size: 1.18rem;
        font-weight: 800;
        color: var(--primary-color);
        cursor: pointer;

        &:hover {
            text-decoration: underline;
        }
    }
}

.tuvi-side-tabs {
    position: relative;
    display: inline-flex;
    padding: 0.3rem;
    border-radius: 1.2rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    gap: 0.3rem;

    .tuvi-glider {
        border-radius: 0.95rem;
        background-color: var(--body-bg);
        box-shadow: 0 0.2rem 0.7rem var(--shadow-color);
    }

    &.has-glider {
        .tuvi-glider {
            opacity: 1;
        }
        .tuvi-side-tabs__btn.is-active {
            background-color: transparent;
            box-shadow: none;
        }
    }

    &__btn {
        position: relative;
        z-index: 1;
        height: 3.3rem;
        padding: 0 1.25rem;
        border-radius: 0.95rem;
        font-size: 1.22rem;
        font-weight: 800;
        color: var(--text-muted);
        white-space: nowrap;
        cursor: pointer;
        transition: color 0.22s ease;

        &.is-active {
            background-color: var(--body-bg);
            color: var(--primary-color);
            box-shadow: 0 0.2rem 0.7rem var(--shadow-color);
        }
    }
}

.tuvi-side-pane[hidden] {
    display: none;
}

.tuvi-detail__deep-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.8rem;
    padding-top: 0.4rem;
}

// ==================== 4. HERO 2 CỘT: THẺ SVG CHÍNH TINH + TÓM TẮT 30 GIÂY ====================
.tuvi-hero-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    width: 100%;
    max-width: 28rem;
    margin: 0 auto;

    &__stage {
        position: relative;
        width: 100%;
        aspect-ratio: 2 / 3;
        perspective: 1200px;
    }

    &__tilt {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 1.6rem;
        overflow: hidden;
        background-color: #0f1a2e;
        box-shadow:
            0 1.6rem 3.4rem rgba(9, 17, 32, 0.34),
            0 0 0 1px rgba(212, 175, 55, 0.35);
        transform: rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg));
        transform-style: preserve-3d;
        transition:
            transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.32s ease;
        cursor: pointer;

        &:hover {
            box-shadow:
                0 2.2rem 4.2rem rgba(9, 17, 32, 0.44),
                0 0 0 1px rgba(245, 225, 164, 0.58);
        }

        // Vệt sáng nhẹ khi rê chuột trên thẻ
        &::after {
            content: "";
            position: absolute;
            inset: 0;
            pointer-events: none;
            background: radial-gradient(
                circle at var(--glare-x, 50%) var(--glare-y, 30%),
                rgba(255, 244, 204, 0.16),
                transparent 58%
            );
            opacity: 0;
            transition: opacity 0.25s ease;
        }

        &:hover::after {
            opacity: 1;
        }

        > svg.tuvi-svg {
            display: block;
            width: 100%;
            height: 100%;
        }
    }

    &__skeleton {
        width: 100%;
        height: 100%;
        background: linear-gradient(100deg, #0f1a2e 25%, #1d3154 50%, #0f1a2e 75%);
        background-size: 200% 100%;
        animation: tuviShimmer 1.4s ease-in-out infinite;
    }

    &__fallback {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0.6rem;
        height: 100%;
        padding: 2rem;
        text-align: center;
        color: #f5e1a4;
        background: radial-gradient(circle at 50% 40%, #192a49 0%, #0f1a2e 75%);

        strong {
            font-size: 2.2rem;
            font-weight: 800;
            letter-spacing: 0.08em;
        }

        span {
            font-size: 1.24rem;
            color: #d8c8a0;
        }

        small {
            margin-top: 0.6rem;
            font-size: 1.1rem;
            opacity: 0.72;
        }
    }

    &__switcher {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.35rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
    }

    &__switch-btn {
        height: 3rem;
        padding: 0 1.2rem;
        border-radius: 99.9rem;
        font-size: 1.18rem;
        font-weight: 800;
        color: var(--text-muted);
        cursor: pointer;
        transition:
            background-color 0.2s ease,
            color 0.2s ease;

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__caption {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-muted);
        text-align: center;
    }
}

// Trên thiết bị cảm ứng: tắt filter feTurbulence nặng để giữ cuộn 60fps
@media (hover: none) {
    .tuvi-hero-card__tilt > svg.tuvi-svg rect[filter] {
        display: none;
    }
}

// ==================== 5. 6 TRỤ CỘT CỐT LÕI (CÓ ANIMATION QUÉT THANH & ĐẾM SỐ) ====================
.tuvi-pillars {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.4rem;

    @include abs.screen(lg) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }

    &__card {
        display: flex;
        flex-direction: column;
        gap: 0.9rem;
        padding: 1.8rem;
        border-radius: 2rem;
        background-color: var(--body-bg);
        border: 1.5px solid var(--border-color);
        box-shadow: 0 0.6rem 1.8rem var(--shadow-color);
        text-align: left;
        cursor: pointer;
        animation: tuviCardRise 0.38s cubic-bezier(0.22, 1, 0.36, 1) both;
        transition:
            border-color 0.2s ease,
            transform 0.2s ease,
            box-shadow 0.2s ease;

        &:nth-child(2) {
            animation-delay: 0.04s;
        }
        &:nth-child(3) {
            animation-delay: 0.08s;
        }
        &:nth-child(4) {
            animation-delay: 0.12s;
        }
        &:nth-child(5) {
            animation-delay: 0.16s;
        }
        &:nth-child(6) {
            animation-delay: 0.2s;
        }

        &:hover {
            border-color: var(--primary-color);
            transform: translateY(-3px);
            box-shadow: 0 1.2rem 2.6rem var(--shadow-color);

            .tuvi-pillars__icon-box {
                transform: scale(1.08) rotate(-4deg);
            }
        }
    }

    &__top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }

    &__brand {
        display: flex;
        align-items: center;
        gap: 1rem;
        min-width: 0;
    }

    &__icon-box {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 4.4rem;
        height: 4.4rem;
        border-radius: 1.35rem;
        background-color: var(--primary-soft-bg);
        transition: transform 0.25s ease;

        img {
            width: 2.3rem;
            height: 2.3rem;
        }
    }

    &__name {
        display: block;
        font-size: 1.6rem;
        font-weight: 800;
        color: var(--text-color);
        line-height: 1.2;
    }

    &__sub {
        display: block;
        margin-top: 0.15rem;
        font-size: 1.18rem;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__score {
        font-size: 2rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__track {
        width: 100%;
        height: 0.8rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        overflow: hidden;
    }

    // Khởi tạo 0% để JS kích hoạt animation trượt 0% -> score% mượt mà
    &__fill {
        display: block;
        width: 0%;
        height: 100%;
        border-radius: 99.9rem;
        background-color: var(--primary-color);
        transition: width 0.78s cubic-bezier(0.22, 1, 0.36, 1);

        &.is-high {
            background-color: var(--color-success);
        }
        &.is-mid {
            background-color: var(--primary-color);
        }
        &.is-low {
            background-color: var(--color-warning);
        }
    }

    &__desc {
        font-size: 1.28rem;
        line-height: 1.48;
        color: var(--text-muted);
    }

    &__cta {
        margin-top: auto;
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--primary-color);
    }
}

.tuvi-plain {
    display: flex;
    flex-direction: column;
    gap: 1.8rem;

    &__hero {
        display: grid;
        grid-template-columns: minmax(22rem, 28rem) minmax(0, 1fr);
        align-items: center;
        gap: 2.8rem;
        padding: 2.4rem 2.6rem;
        border-radius: 2.4rem;
        background:
            radial-gradient(
                circle at 100% 0%,
                color-mix(in srgb, var(--primary-color) 11%, transparent),
                transparent 55%
            ),
            var(--body-bg);
        border: 1.5px solid color-mix(in srgb, var(--primary-color) 35%, var(--border-color));
        box-shadow: 0 0.8rem 2.4rem var(--shadow-color);

        @include abs.screen(md) {
            grid-template-columns: 1fr;
            gap: 2rem;
            padding: 1.8rem;
            border-radius: 2rem;
        }
    }

    &__hero-info {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        min-width: 0;
    }

    &__eyebrow {
        font-size: 1.15rem;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--primary-color);
    }

    &__title {
        font-size: 2.5rem;
        font-weight: 800;
        color: var(--text-color);
        line-height: 1.24;

        @include abs.screen(sm) {
            font-size: 1.95rem;
        }
    }

    &__lead {
        font-size: 1.44rem;
        line-height: 1.62;
        color: var(--text-muted);

        strong {
            color: var(--text-color);
        }
    }

    &__star-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 0.6rem;
    }

    &__star-chip {
        padding: 0.35rem 1.05rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-color);

        &--accent {
            background-color: var(--primary-soft-bg);
            border-color: color-mix(in srgb, var(--primary-color) 40%, transparent);
            color: var(--primary-color);
        }
    }

    &__hero-actions {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.85rem;
        padding-top: 0.4rem;

        @include abs.screen(sm) {
            width: 100%;

            .tuvi-btn {
                flex: 1 1 auto;
            }
        }
    }

    &__grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1.8rem;

        @include abs.screen(lg) {
            grid-template-columns: 1fr;
        }
    }
}

.tuvi-chapter {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1.4rem;
    padding: 2.2rem;
    border-radius: 2.2rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    box-shadow: 0 0.8rem 2.2rem var(--shadow-color);
    animation: tuviCardRise 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;

    &--wide {
        grid-column: 1 / -1;
    }

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 1.8rem;
    }

    &__head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 1rem;
        padding-bottom: 1.2rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__title-wrap {
        display: flex;
        align-items: flex-start;
        gap: 1.1rem;
        min-width: 0;
    }

    &__num {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 4.4rem;
        height: 4.4rem;
        border-radius: 1.35rem;
        background-color: var(--primary-soft-bg);
        border: 1px solid color-mix(in srgb, var(--primary-color) 35%, transparent);

        img {
            width: 2.2rem;
            height: 2.2rem;
        }
    }

    &__tag {
        display: block;
        font-size: 1.15rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--primary-color);
        margin-bottom: 0.25rem;
    }

    &__title {
        font-size: 1.8rem;
        font-weight: 800;
        line-height: 1.3;
        color: var(--text-color);
    }

    &__score-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.4rem 1.05rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--text-color);
        white-space: nowrap;

        strong {
            color: var(--primary-color);
        }
    }

    &__body {
        display: flex;
        flex-direction: column;
        gap: 0.9rem;

        p {
            font-size: 1.42rem;
            line-height: 1.65;
            color: var(--text-color);
        }
    }

    &__takeaway {
        padding: 1.2rem 1.4rem;
        border-radius: 1.4rem;
        background-color: var(--primary-soft-bg);
        border-left: 4px solid var(--primary-color);
        font-size: 1.34rem;
        line-height: 1.55;
        color: var(--text-color);

        strong {
            color: var(--primary-color);
        }
    }

    &__foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 0.8rem;
        padding-top: 1rem;
        border-top: 1px solid var(--border-color);
    }

    &__source {
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &__actions {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.65rem;
    }
}

// ==================== 6. MODAL MỞ RỘNG ====================
.tuvi-modal__dialog--lg {
    max-width: 74rem;
    max-height: min(88vh, 84rem);
    overflow: hidden;
}

.tuvi-modal__scroll {
    display: flex;
    flex-direction: column;
    gap: 1.4rem;
    overflow-y: auto;
    padding-right: 0.4rem;
}

.tuvi-guide {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.2rem;

    @include abs.screen(md) {
        grid-template-columns: 1fr;
    }

    &__card {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        padding: 1.5rem;
        border-radius: 1.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
    }

    &__head {
        display: flex;
        align-items: center;
        gap: 0.9rem;
    }

    &__step {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 3.2rem;
        height: 3.2rem;
        border-radius: 1rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.3rem;
        font-weight: 800;
    }

    &__title {
        font-size: 1.5rem;
        font-weight: 800;
        line-height: 1.3;
        color: var(--text-color);
    }

    &__summary {
        font-size: 1.28rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__list {
        display: flex;
        flex-direction: column;
        gap: 0.55rem;
        padding-left: 1.6rem;
        list-style: disc;

        li {
            font-size: 1.28rem;
            line-height: 1.5;
            color: var(--text-muted);
        }
    }
}

.tuvi-deep {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;

    &__box {
        display: flex;
        flex-direction: column;
        gap: 0.7rem;
        padding: 1.5rem 1.6rem;
        border-radius: 1.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);

        &--good {
            border-left: 4px solid var(--color-success);
        }

        &--caution {
            border-left: 4px solid var(--color-danger);
        }

        &--advice {
            background-color: var(--primary-soft-bg);
            border-left: 4px solid var(--primary-color);
        }

        h4 {
            font-size: 1.45rem;
            font-weight: 800;
            color: var(--text-color);
        }

        p {
            font-size: 1.36rem;
            line-height: 1.6;
            color: var(--text-color);
        }

        ul {
            display: flex;
            flex-direction: column;
            gap: 0.55rem;
            padding-left: 1.8rem;
            list-style: disc;

            li {
                font-size: 1.34rem;
                line-height: 1.55;
                color: var(--text-color);
            }
        }
    }

    &__cols {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1.2rem;

        @include abs.screen(md) {
            grid-template-columns: 1fr;
        }
    }
}

@media (prefers-reduced-motion: reduce) {
    .tuvi-anim-rise,
    .tuvi-pillars__card,
    .tuvi-chapter,
    .tuvi-line-flow,
    .tuvi-node-beat,
    .tuvi-center__orbit,
    .tuvi-star-tooltip,
    .tuvi-hero-card__skeleton {
        animation: none !important;
    }

    .tuvi-glider,
    .tuvi-pillars__fill,
    .tuvi-hero-card__tilt {
        transition: none !important;
    }
}

@media print {
    .tuvi-mode-bar,
    .tuvi-modal,
    .tuvi-star-tooltip,
    .tuvi-hero-card__switcher {
        display: none !important;
    }
}
```
