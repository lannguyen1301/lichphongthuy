# sidebar.html va profile.html

## sidebar.html

```html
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

## profile.html

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="noindex, follow" />
        <title>Không Gian Bản Mệnh, Thời Vận &amp; Lịch Ăn Chay - Lịch Phong Thủy</title>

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
                            Đã ghi nhớ <i class="ui-ico ui-ico--check" aria-hidden="true"></i>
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
                                    >Biểu đồ <i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i
                                ></a>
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
                                <a
                                    href="./utilities.html#horoscope"
                                    class="profile-insight-card__link profile-inline-note"
                                >
                                    <span>Xem thêm</span>
                                    <i class="util-ico util-ico--sm util-ico--arrow-right" aria-hidden="true"></i>
                                </a>
                            </div>
                            <div class="profile-zodiac-row">
                                <span class="profile-zodiac-row__icon" aria-hidden="true">
                                    <img src="./assets/icons/horoscope/capricorn.svg" alt="" id="profile-zodiac-icon" />
                                </span>
                                <div class="profile-zodiac-row__body">
                                    <strong class="profile-insight-card__title" id="profile-zodiac-title">--</strong>
                                    <p class="profile-insight-card__desc" id="profile-zodiac-meta">--</p>
                                </div>
                            </div>
                            <div class="profile-num-mini-pills" id="profile-num-mini-pills"></div>
                            <a
                                href="./utilities.html#numerology"
                                class="profile-insight-card__foot-link profile-inline-note"
                                id="profile-num-link"
                            >
                                <span>Mở biểu đồ Thần Số Học</span>
                                <i class="util-ico util-ico--sm util-ico--arrow-right" aria-hidden="true"></i>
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
                                Đọc luận giải chi tiết quẻ <i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i>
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
                                    id="tab-btn-metaphysics"
                                    class="profile-nav-btn"
                                    data-profile-tab="metaphysics"
                                    aria-selected="false"
                                    aria-controls="tab-panel-metaphysics"
                                    tabindex="-1"
                                >
                                    <span class="profile-nav-btn__label">Bản Đồ Huyền Học</span>
                                    <span class="profile-nav-btn__count" id="tab-meta-warn-badge">4 hệ</span>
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
                                                    <div class="bazi-picker__popover-head" id="pf-day-pop-head">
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
                                                            <i class="ui-ico ui-ico--chev-left" aria-hidden="true"></i>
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
                                                            <i class="ui-ico ui-ico--chev-right" aria-hidden="true"></i>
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
                                                    class="profile-elements__btn is-active"
                                                    data-select-element="fire"
                                                    aria-pressed="true"
                                                >
                                                    <img src="./assets/icons/fire.svg" alt="" aria-hidden="true" />
                                                    <span>Hỏa</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    class="profile-elements__btn"
                                                    data-select-element="earth"
                                                    aria-pressed="false"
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
                                            <span aria-hidden="true"
                                                ><i class="ui-ico ui-ico--check" aria-hidden="true"></i
                                            ></span>
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <!-- ==================== TAB 1B: BẢN ĐỒ HUYỀN HỌC (BÁT TỰ • TỬ VI • 4 HẠN NĂM • THẦN SỐ • NHẬT KÝ) ==================== -->
                            <div
                                class="profile-tabpanel"
                                id="tab-panel-metaphysics"
                                role="tabpanel"
                                aria-labelledby="tab-btn-metaphysics"
                                hidden
                            >
                                <header class="profile-panel-head">
                                    <div>
                                        <h2 class="profile-panel-head__title">
                                            Bản Đồ Huyền Học Tổng Hợp (Đông – Tây)
                                        </h2>
                                        <p class="profile-panel-head__sub">
                                            Tự động đồng bộ từ Họ tên, Ngày sinh &amp; Canh giờ sinh đã lưu trong Hồ sơ
                                            của bạn.
                                        </p>
                                    </div>
                                    <a
                                        href="./bazi.html"
                                        class="btn profile-btn-outline profile-inline-note"
                                        id="meta-open-bazi-btn"
                                    >
                                        <span>Mở Bàn Bát Tự đầy đủ</span>
                                        <i class="util-ico util-ico--sm util-ico--arrow-right" aria-hidden="true"></i>
                                    </a>
                                </header>

                                <!-- Khối 1: Bát Tự (Tứ Trụ) thu gọn & Tỷ lệ Ngũ Hành -->
                                <section class="profile-subcard" aria-labelledby="meta-bazi-heading">
                                    <div class="profile-subcard__head">
                                        <h3 class="profile-subcard__title" id="meta-bazi-heading">
                                            1. Lá Số Bát Tự (Tứ Trụ) &amp; Cân Bằng Ngũ Hành
                                        </h3>
                                        <span class="profile-insight-card__tag" id="meta-bazi-mode-tag">Tứ Trụ</span>
                                    </div>
                                    <div class="profile-bazi-pillars" id="meta-bazi-pillars"></div>
                                    <div class="profile-bazi-elements" id="meta-bazi-elements"></div>
                                    <div class="profile-bazi-summary-pills" id="meta-bazi-summary-pills"></div>
                                </section>

                                <!-- Khối 2: Tử Vi Cốt Lõi (Mệnh – Thân – Cục) & 4 Hạn Năm Nay -->
                                <section class="profile-subcard" aria-labelledby="meta-tuvi-heading">
                                    <div class="profile-subcard__head">
                                        <h3 class="profile-subcard__title" id="meta-tuvi-heading">
                                            2. Tử Vi Cốt Lõi (Mệnh – Thân – Cục) &amp; Vận Hạn Năm
                                            <span id="meta-afflictions-year">2026</span>
                                        </h3>
                                        <span class="profile-insight-card__tag" id="meta-afflictions-badge">
                                            Đang kiểm tra hạn
                                        </span>
                                    </div>
                                    <div class="profile-tuvi-grid" id="meta-tuvi-grid"></div>
                                    <div class="profile-afflictions-grid" id="meta-afflictions-grid"></div>
                                </section>

                                <!-- Khối 3: Bộ 6 Chỉ Số Thần Số Học Pythagoras (Họ Tên + Ngày Sinh) -->
                                <section class="profile-subcard" aria-labelledby="meta-num-heading">
                                    <div class="profile-subcard__head">
                                        <h3 class="profile-subcard__title" id="meta-num-heading">
                                            3. Bản Đồ Thần Số Học Pythagoras (6 Chỉ Số Cốt Lõi)
                                        </h3>
                                        <a
                                            href="./utilities.html#numerology"
                                            class="profile-insight-card__link profile-inline-note"
                                        >
                                            <span>Xem kho 60 lá</span>
                                            <i
                                                class="util-ico util-ico--sm util-ico--arrow-right"
                                                aria-hidden="true"
                                            ></i>
                                        </a>
                                    </div>
                                    <div class="profile-meta-num-grid" id="meta-num-grid"></div>
                                </section>

                                <!-- Khối 4: Nhật Ký Gieo Quẻ & Rút Bài -->
                                <section class="profile-subcard" aria-labelledby="meta-journal-heading">
                                    <div class="profile-subcard__head">
                                        <div>
                                            <h3 class="profile-subcard__title" id="meta-journal-heading">
                                                4. Nhật Ký Gieo Quẻ &amp; Chiêm Nghiệm
                                            </h3>
                                            <p class="profile-panel-head__sub">
                                                Lưu lại quẻ Kinh Dịch, lá bài Tarot hoặc lời nhắc để đối chiếu độ ứng
                                                nghiệm theo thời gian.
                                            </p>
                                        </div>
                                        <div class="profile-backup-box__actions">
                                            <a
                                                href="./utilities.html#divination/iching"
                                                class="btn profile-btn-outline"
                                            >
                                                Gieo Quẻ
                                            </a>
                                            <a href="./utilities.html#divination/tarot" class="btn profile-btn-outline">
                                                Rút Tarot
                                            </a>
                                        </div>
                                    </div>

                                    <form class="profile-journal-form" id="form-divination-journal" novalidate>
                                        <div>
                                            <label for="journal-type" class="util-sr-only">Phân loại nhật ký</label>
                                            <select id="journal-type" class="profile-form__input">
                                                <option value="Kinh Dịch">Kinh Dịch</option>
                                                <option value="Tarot">Tarot</option>
                                                <option value="Chiêm nghiệm">Chiêm nghiệm</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label for="journal-note" class="util-sr-only">
                                                Ghi chú quẻ, lá bài hoặc câu hỏi
                                            </label>
                                            <input
                                                type="text"
                                                id="journal-note"
                                                class="profile-form__input"
                                                placeholder="VD: Quẻ #14 Đại Hữu — Hỏi hướng phát triển công việc quý tới..."
                                                maxlength="180"
                                                aria-invalid="false"
                                                aria-describedby="journal-note-error"
                                            />
                                            <p
                                                class="profile-form__error"
                                                id="journal-note-error"
                                                role="alert"
                                                hidden
                                            ></p>
                                        </div>
                                        <button type="submit" class="btn profile-btn-primary">Lưu nhật ký</button>
                                    </form>

                                    <div
                                        class="profile-journal-list"
                                        id="profile-journal-list"
                                        aria-live="polite"
                                    ></div>
                                </section>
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
                                            <span aria-hidden="true"
                                                ><i class="ui-ico ui-ico--check" aria-hidden="true"></i
                                            ></span>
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
        <script src="./assets/js/profile.js"></script>
        <script src="./assets/js/auth.js"></script>
        <script src="./assets/js/sidebar.js"></script>
        <script src="./assets/js/footer.js"></script>
        <script src="./assets/js/converter-modal.js"></script>
    </body>
</html>
```
