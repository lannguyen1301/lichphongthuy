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
