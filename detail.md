```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Chi Tiết Nhân Vật &amp; Sự Kiện Lịch Sử - Lịch Phong Thủy</title>
        <meta
            name="description"
            content="Tìm hiểu tiểu sử danh nhân, bối cảnh sự kiện lịch sử Việt Nam và thế giới theo từng ngày trong năm kèm tư liệu tham khảo chuẩn xác."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" id="seo-canonical-link" href="./detail.html" />

        <!-- Open Graph / Chia sẻ mạng xã hội -->
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Lịch Phong Thủy" />
        <meta property="og:locale" content="vi_VN" />
        <meta property="og:title" content="Chi Tiết Nhân Vật &amp; Sự Kiện Lịch Sử - Lịch Phong Thủy" />
        <meta
            property="og:description"
            content="Tìm hiểu tiểu sử danh nhân, bối cảnh sự kiện lịch sử Việt Nam và thế giới theo từng ngày trong năm."
        />
        <meta property="og:url" content="./detail.html" />
        <meta property="og:image" content="./assets/images/og-default.webp" />

        <!-- Twitter Card -->
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Chi Tiết Nhân Vật &amp; Sự Kiện Lịch Sử - Lịch Phong Thủy" />
        <meta
            name="twitter:description"
            content="Tìm hiểu tiểu sử danh nhân, bối cảnh sự kiện lịch sử Việt Nam và thế giới theo từng ngày trong năm."
        />
        <meta name="twitter:image" content="./assets/images/og-default.webp" />

        <!-- Structured Data (JSON-LD động theo từng nhân vật / sự kiện) -->
        <script type="application/ld+json" id="detail-jsonld">
            {}
        </script>

        <link rel="icon" type="image/png" href="./assets/favicon/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="./assets/favicon/favicon.svg" />
        <link rel="shortcut icon" href="./assets/favicon/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="./assets/favicon/apple-touch-icon.png" />
        <link rel="manifest" href="./assets/favicon/site.webmanifest" />
        <link rel="stylesheet" href="./assets/fonts/stylesheet.css" />
        <link rel="stylesheet" href="./assets/css/main.css" />
        <script src="./assets/js/script.js"></script>
        <script src="./assets/js/seo-meta.js" defer></script>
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
                            <span aria-hidden="true"><i class="ui-ico ui-ico--arrow-left" aria-hidden="true"></i></span>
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
                            <span aria-hidden="true"><i class="ui-ico ui-ico--chev-left" aria-hidden="true"></i></span>
                            <span class="detail-page__step-text">Sự kiện trước</span>
                        </a>

                        <a
                            href="#!"
                            class="btn detail-page__step-btn"
                            id="detail-next-item-btn"
                            title="Xem sự kiện tiếp theo trong tháng"
                        >
                            <span class="detail-page__step-text">Sự kiện tiếp</span>
                            <span aria-hidden="true"><i class="ui-ico ui-ico--chev-right" aria-hidden="true"></i></span>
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
                            <figure
                                class="detail-hero__media is-loading"
                                id="detail-hero-figure"
                                title="Bấm vào ảnh để phóng to"
                            >
                                <img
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
                                    <img
                                        src="./assets/icons/search.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="detail-hero__zoom-icon icon"
                                    />
                                    <span>Phóng to ảnh</span>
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

                            <!-- Thư viện hình ảnh tư liệu (Slider) từ api/media/*.json -->
                            <div class="detail-gallery" id="article-gallery-section" hidden>
                                <div class="detail-gallery__head">
                                    <div class="detail-gallery__title-group">
                                        <h3 class="detail-gallery__title">Tư liệu Hình ảnh Lưu trữ</h3>
                                        <p class="detail-gallery__sub" id="article-gallery-sub">
                                            Hình ảnh nhân vật và bối cảnh lịch sử
                                        </p>
                                    </div>

                                    <div class="detail-gallery__controls">
                                        <span class="detail-gallery__counter" id="gallery-counter">1 / 1</span>
                                        <button
                                            type="button"
                                            class="detail-gallery__nav-btn"
                                            id="gallery-prev-btn"
                                            aria-label="Ảnh trước"
                                        >
                                            <i class="ui-ico ui-ico--chev-left" aria-hidden="true"></i>
                                        </button>
                                        <button
                                            type="button"
                                            class="detail-gallery__nav-btn"
                                            id="gallery-next-btn"
                                            aria-label="Ảnh tiếp theo"
                                        >
                                            <i class="ui-ico ui-ico--chev-right" aria-hidden="true"></i>
                                        </button>
                                    </div>
                                </div>

                                <div
                                    class="detail-gallery__grid detail-gallery__grid--slider"
                                    id="article-gallery-grid"
                                ></div>
                            </div>

                            <!-- Khung Video Tư liệu & Danh sách phát từ api/media/*.json -->
                            <!-- Khung Video Tư liệu (hỗ trợ linh hoạt 16:9 và 9:16) -->
                            <div class="detail-video" id="article-video-section" hidden>
                                <div class="detail-video__head">
                                    <div class="detail-video__title-group">
                                        <h3 class="detail-video__title">Video Tư liệu Lịch sử</h3>
                                        <p class="detail-video__sub" id="article-video-sub">
                                            Chọn tư liệu bên dưới để xem
                                        </p>
                                    </div>

                                    <div class="detail-video__controls">
                                        <span class="detail-video__count-badge" id="article-video-count">0 video</span>
                                        <button
                                            type="button"
                                            class="detail-video__nav-btn"
                                            id="video-prev-btn"
                                            aria-label="Video trước"
                                            hidden
                                        >
                                            <i class="ui-ico ui-ico--chev-left" aria-hidden="true"></i>
                                        </button>
                                        <button
                                            type="button"
                                            class="detail-video__nav-btn"
                                            id="video-next-btn"
                                            aria-label="Video tiếp theo"
                                            hidden
                                        >
                                            <i class="ui-ico ui-ico--chev-right" aria-hidden="true"></i>
                                        </button>
                                    </div>
                                </div>

                                <div class="detail-video__player-wrap">
                                    <div class="detail-video__stage" id="article-video-stage" data-ratio="16:9">
                                        <video
                                            id="article-video-player"
                                            class="detail-video__player"
                                            controls
                                            playsinline
                                            preload="metadata"
                                        ></video>

                                        <img
                                            id="article-video-poster"
                                            class="detail-video__poster"
                                            alt="Ảnh bìa video tư liệu lịch sử"
                                            hidden
                                        />

                                        <div id="article-video-embed" class="detail-video__embed" hidden></div>

                                        <button
                                            type="button"
                                            class="detail-video__big-play"
                                            id="article-video-big-play"
                                            aria-label="Phát video"
                                        >
                                            <span class="detail-video__big-play-icon" aria-hidden="true"></span>
                                        </button>

                                        <div class="detail-video__error" id="article-video-error" hidden></div>
                                    </div>

                                    <div class="detail-video__now-playing">
                                        <span class="detail-video__now-badge" id="article-video-index"
                                            >Video 1 / 1</span
                                        >
                                        <strong class="detail-video__now-title" id="article-video-title"></strong>
                                    </div>
                                </div>

                                <div class="detail-video__playlist" id="article-video-playlist" role="list"></div>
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

                                <!-- Bộ lọc nhanh Tất cả / Việt Nam / Quốc tế (Segmented Control trượt mượt đồng bộ toàn web) -->
                                <div
                                    class="segmented-control segmented-control--sm detail-sidebar__segmented"
                                    id="detail-related-filter"
                                    role="tablist"
                                    aria-label="Lọc sự kiện trong tháng"
                                    style="--seg-count: 3; --seg-index: 0"
                                >
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected="true"
                                        class="segmented-control__item is-active"
                                        data-related-filter="all"
                                    >
                                        Tất cả
                                    </button>
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected="false"
                                        class="segmented-control__item"
                                        data-related-filter="vn"
                                    >
                                        Việt Nam
                                    </button>
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected="false"
                                        class="segmented-control__item"
                                        data-related-filter="intl"
                                    >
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
                    <i class="ui-ico ui-ico--close" aria-hidden="true"></i>
                </button>
                <button
                    type="button"
                    class="detail-lightbox__nav detail-lightbox__nav--prev"
                    id="detail-lightbox-prev"
                    aria-label="Ảnh trước"
                    hidden
                >
                    <i class="ui-ico ui-ico--chev-left" aria-hidden="true"></i>
                </button>
                <img src="" alt="" class="detail-lightbox__img" id="detail-lightbox-img" />
                <button
                    type="button"
                    class="detail-lightbox__nav detail-lightbox__nav--next"
                    id="detail-lightbox-next"
                    aria-label="Ảnh tiếp theo"
                    hidden
                >
                    <i class="ui-ico ui-ico--chev-right" aria-hidden="true"></i>
                </button>
                <figcaption class="detail-lightbox__caption" id="detail-lightbox-caption"></figcaption>
            </figure>
        </div>

        <!-- Khung Sticky Ad Rails 2 bên hông (màn hình rộng >= 1440px) -->
        <div id="ad-rails-root"></div>
        <script>
            load("#ad-rails-root", "./templates/ad-rails.html");
        </script>

        <!-- 4. Footer dùng chung -->
        <footer id="footer" class="footer"></footer>
        <script>
            load("#footer", "./templates/footer.html");
        </script>

        <script src="./assets/js/lunar-engine.js"></script>
        <script src="./assets/js/history-engine.js"></script>
        <script src="./assets/js/bento-picker.js"></script>
        <script src="./assets/js/reminder-engine.js"></script>
        <script src="./assets/js/header.js"></script>
        <script src="./assets/js/auth.js"></script>
        <script src="./assets/js/sidebar.js"></script>
        <script src="./assets/js/footer.js"></script>
        <script src="./assets/js/ad-rails.js" defer></script>

        <script src="./assets/js/converter-modal.js"></script>
        <script src="./assets/js/detail.js"></script>

        <script src="./assets/js/tts-reader.js" defer></script>
    </body>
</html>
```
