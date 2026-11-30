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

        <!-- 5. Bộ Script Modular -->
        <script src="./assets/js/lunar-engine.js"></script>
        <script src="./assets/js/header.js"></script>
        <script src="./assets/js/sidebar.js"></script>
        <script src="./assets/js/footer.js"></script>
        <script src="./assets/js/converter-modal.js"></script>
        <script src="./assets/js/app-utils.js"></script>
        <script src="./assets/js/tarot-detail.js"></script>
    </body>
</html>
```
