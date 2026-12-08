```html
<!-- templates/year-calendar.html -->
<section
    class="year-cal-app"
    id="year-cal-app"
    aria-label="Lịch tổng hợp 12 tháng"
    data-active-year=""
    data-layout="4col"
>
    <!-- Vùng thông báo ẩn cho Screen Reader -->
    <div id="year-sr-announcer" class="clock-page__sr-only" aria-live="polite" aria-atomic="true"></div>

    <!-- ==================== THANH ĐIỀU KHIỂN NĂM (1900 - 2100) ==================== -->
    <header class="month-cal year-cal-app__toolbar-card">
        <div class="month-cal__toolbar year-cal-app__toolbar">
            <div class="year-cal-app__side year-cal-app__side--left">
                <button
                    type="button"
                    class="month-cal__nav-btn"
                    id="cal-prev-year"
                    data-year-step="-1"
                    aria-label="Xem năm trước"
                    title="Chuyển sang năm trước"
                >
                    &#10094;
                </button>
                <button
                    type="button"
                    class="btn month-cal__today-btn"
                    id="cal-current-year-btn"
                    title="Quay về năm hiện tại"
                >
                    Về Năm Nay
                </button>
            </div>

            <div class="year-cal-app__heading-group">
                <h1 class="year-cal-app__heading" id="year-main-heading" aria-live="polite">
                    Năm <time datetime="" id="year-main-number">----</time>
                </h1>
                <span class="year-cal-app__sub-canchi" id="year-main-canchi">---</span>
            </div>

            <div class="year-cal-app__side year-cal-app__side--right">
                <details class="month-cal__dropdown js-cal-dropdown year-cal-app__dropdown" id="cal-year-dropdown">
                    <summary
                        class="month-cal__summary"
                        aria-label="Chọn năm tra cứu từ 1900 đến 2100"
                        aria-expanded="false"
                        aria-controls="year-dropdown-popover"
                        title="Mở danh sách chọn năm (1900 – 2100)"
                    >
                        <span class="month-cal__summary-text" id="cal-year-label">Năm ----</span>
                        <img
                            src="./assets/icons/arrow-down.svg"
                            alt=""
                            aria-hidden="true"
                            class="month-cal__arrow icon"
                        />
                    </summary>

                    <div class="year-cal-app__year-popover" id="year-dropdown-popover">
                        <div class="year-cal-app__year-search-wrap">
                            <label for="year-search-input" class="clock-page__sr-only">Nhập năm từ 1900 đến 2100</label>
                            <input
                                type="search"
                                id="year-search-input"
                                class="year-cal-app__year-search"
                                inputmode="numeric"
                                placeholder="Gõ năm (VD: 1987, 2026)..."
                                autocomplete="off"
                            />
                        </div>
                        <ul
                            class="year-cal-app__year-list"
                            id="year-dropdown-list"
                            role="listbox"
                            aria-label="Danh sách năm từ 1900 đến 2100"
                        ></ul>
                    </div>
                </details>

                <button
                    type="button"
                    class="month-cal__nav-btn"
                    id="cal-next-year"
                    data-year-step="1"
                    aria-label="Xem năm sau"
                    title="Chuyển sang năm sau"
                >
                    &#10095;
                </button>
            </div>
        </div>
    </header>

    <!-- ==================== TẦNG 1: HERO TỔNG QUAN VẬN NIÊN (YEAR BENTO) ==================== -->
    <section class="year-hero" id="year-hero-section" aria-label="Tổng quan vận niên và thống kê năm">
        <!-- Cột trái: Thẻ Niên Trụ Flat UI (Can Chi, Nạp Âm, Linh vật, Mùng 1 Tết) -->
        <article class="year-hero__primary">
            <span class="year-hero__bg" aria-hidden="true">
                <img
                    src="./assets/icons/zodiac/horse.svg"
                    alt=""
                    class="year-hero__watermark"
                    id="year-hero-zodiac-bg"
                />
            </span>

            <div class="year-hero__top">
                <div class="year-hero__badges">
                    <span class="year-hero__pill" id="year-hero-element-pill">---</span>
                    <span class="year-hero__pill year-hero__pill--soft" id="year-hero-leap-pill">---</span>
                </div>

                <div class="year-hero__title-wrap">
                    <div class="year-hero__zodiac-box" aria-hidden="true">
                        <img src="./assets/icons/zodiac/horse.svg" alt="" id="year-hero-zodiac-icon" />
                    </div>
                    <div>
                        <p class="year-hero__eyebrow">Niên Trụ &amp; Bản Mệnh Năm</p>
                        <h2 class="year-hero__canchi" id="year-hero-canchi">Năm ----</h2>
                        <p class="year-hero__napam" id="year-hero-napam">Nạp âm: ---</p>
                    </div>
                </div>
            </div>

            <div class="year-hero__meta-strip">
                <div class="year-hero__meta-item">
                    <span>Mùng 1 Tết ÂL</span>
                    <strong id="year-hero-tet">--/--/----</strong>
                </div>
                <div class="year-hero__meta-item">
                    <span>Tổng số ngày</span>
                    <strong id="year-hero-days">365 ngày</strong>
                </div>
                <div class="year-hero__meta-item">
                    <span>Tháng nhuận ÂL</span>
                    <strong id="year-hero-lunar-leap">Không nhuận</strong>
                </div>
            </div>
        </article>

        <!-- Cột phải: Thống kê năm + Thẻ tương hợp cá nhân hóa theo Profile -->
        <div class="year-hero__side">
            <div class="year-hero__stats-row">
                <article class="year-stat-card">
                    <span class="year-stat-card__label">Ngày Hoàng Đạo</span>
                    <strong class="year-stat-card__val year-stat-card__val--good" id="year-stat-good">--</strong>
                    <span class="year-stat-card__sub" id="year-stat-good-sub">Ngày tốt toàn năm</span>
                </article>

                <article class="year-stat-card">
                    <span class="year-stat-card__label">Lễ &amp; Dấu mốc</span>
                    <strong class="year-stat-card__val" id="year-stat-holidays">--</strong>
                    <span class="year-stat-card__sub" id="year-stat-holidays-sub">Lễ Dương &amp; Âm lịch</span>
                </article>

                <article class="year-stat-card">
                    <span class="year-stat-card__label">Kỳ nghỉ dài</span>
                    <strong class="year-stat-card__val" id="year-stat-longwknd">--</strong>
                    <span class="year-stat-card__sub">Đợt nghỉ ≥ 3 ngày</span>
                </article>
            </div>

            <article class="year-personal-card" id="year-personal-card" data-verdict="neutral">
                <div class="year-personal-card__head">
                    <span class="year-personal-card__eyebrow" id="year-personal-eyebrow">
                        ✦ Đánh giá vận niên theo tuổi &amp; mệnh
                    </span>
                    <span class="year-personal-card__badge" id="year-personal-badge">Tổng quan</span>
                </div>
                <p class="year-personal-card__desc" id="year-personal-desc">
                    Đăng nhập và cập nhật ngày sinh tại Hồ sơ để hệ thống tự đối chiếu Ngũ hành năm, Thái Tuế và hạn Tam
                    Tai dành riêng cho bạn.
                </p>
                <div class="year-personal-card__foot">
                    <div class="year-personal-card__tags" id="year-personal-tags"></div>
                    <a href="./sign-in.html" class="year-personal-card__cta" id="year-personal-cta">
                        Cá nhân hóa ngay &#8594;
                    </a>
                </div>
            </article>
        </div>
    </section>

    <!-- ==================== TẦNG 2: THANH LỌC SPOTLIGHT 12 THÁNG & ĐỔI BỐ CỤC ==================== -->
    <section class="month-cal year-spotlight" aria-label="Bộ lọc nổi bật 12 tháng và chuyển bố cục hiển thị">
        <div class="year-spotlight__left">
            <div class="year-spotlight__filters" id="year-spotlight-filters" role="group" aria-label="Lọc ngày nổi bật">
                <button type="button" class="year-spotlight__pill is-active" data-filter="all" aria-pressed="true">
                    <span>Tất cả</span>
                </button>
                <button
                    type="button"
                    class="year-spotlight__pill"
                    data-filter="holiday"
                    aria-pressed="false"
                    title="Làm sáng tất cả Ngày Lễ, Tết Dương & Âm lịch"
                >
                    <i class="year-dot year-dot--holiday" aria-hidden="true"></i>
                    <span>Lễ &amp; Tết</span>
                </button>
                <button
                    type="button"
                    class="year-spotlight__pill"
                    data-filter="lunar-key"
                    aria-pressed="false"
                    title="Làm sáng toàn bộ 24 ngày Mùng 1 và Rằm trong năm"
                >
                    <i class="year-dot year-dot--lunar" aria-hidden="true"></i>
                    <span>Mùng 1 &amp; Rằm</span>
                </button>
                <button
                    type="button"
                    class="year-spotlight__pill"
                    data-filter="good"
                    aria-pressed="false"
                    title="Làm sáng tất cả ngày Hoàng Đạo trong 12 tháng"
                >
                    <i class="year-dot year-dot--good" aria-hidden="true"></i>
                    <span>Hoàng Đạo</span>
                </button>
                <button
                    type="button"
                    class="year-spotlight__pill"
                    data-filter="bad"
                    aria-pressed="false"
                    title="Làm sáng tất cả ngày Hắc Đạo trong 12 tháng"
                >
                    <i class="year-dot year-dot--bad" aria-hidden="true"></i>
                    <span>Hắc Đạo</span>
                </button>
                <button
                    type="button"
                    class="year-spotlight__pill"
                    data-filter="term"
                    aria-pressed="false"
                    title="Làm sáng đúng 24 ngày giao Tiết khí trong năm"
                >
                    <i class="year-dot year-dot--term" aria-hidden="true"></i>
                    <span>24 Tiết khí</span>
                </button>
                <button
                    type="button"
                    class="year-spotlight__pill"
                    data-filter="long-weekend"
                    aria-pressed="false"
                    title="Làm sáng các ngày lễ quốc gia kết nối cuối tuần thành kỳ nghỉ dài"
                >
                    <i class="year-dot year-dot--weekend" aria-hidden="true"></i>
                    <span>Nghỉ lễ dài</span>
                </button>
            </div>
            <p class="year-spotlight__hint" id="year-spotlight-status">
                Rê chuột vào từng ô ngày để xem Âm lịch &amp; Can Chi; bấm vào ngày để mở trang Chi Tiết Ngày.
            </p>
        </div>

        <div class="year-spotlight__layout-switch" role="group" aria-label="Chuyển kiểu hiển thị lưới 12 tháng">
            <button
                type="button"
                class="year-spotlight__layout-btn is-active"
                data-layout-mode="4col"
                aria-pressed="true"
                title="Hiển thị 4 cột gọn gàng"
            >
                4 cột
            </button>
            <button
                type="button"
                class="year-spotlight__layout-btn"
                data-layout-mode="quarter"
                aria-pressed="false"
                title="Hiển thị 3 cột chia theo 4 Quý (Quý I – IV)"
            >
                Theo 4 Quý
            </button>
        </div>
    </section>

    <!-- ==================== TẦNG 3: LƯỚI BENTO 12 THÁNG TƯƠNG TÁC (RENDER ĐỘNG 100%) ==================== -->
    <div class="year-cal-app__grid" id="year-months-grid" role="group" aria-label="12 tháng trong năm"></div>

    <!-- ==================== TẦNG 4: DẤU MỐC CẢ NĂM (NGÀY LỄ – TẾT & BẢNG 24 TIẾT KHÍ) ==================== -->
    <section class="year-milestones" aria-label="Ngày lễ tết và bảng 24 tiết khí trong năm">
        <!-- Cột trái: Danh sách Ngày Lễ – Tết & Đếm ngược -->
        <article class="year-milestone-card">
            <header class="year-milestone-card__head">
                <div>
                    <h2 class="year-milestone-card__title">Ngày Lễ, Tết &amp; Đếm Ngược</h2>
                    <p class="year-milestone-card__sub">
                        Bấm vào bất kỳ sự kiện nào để tự động định vị và nháy sáng đúng ngày trên lưới 12 tháng.
                    </p>
                </div>
                <span class="year-milestone-card__count" id="year-holidays-count">0 sự kiện</span>
            </header>

            <div
                class="year-milestone-card__tabs"
                id="year-holiday-tabs"
                role="group"
                aria-label="Lọc danh sách ngày lễ"
            >
                <button type="button" class="year-milestone-card__tab is-active" data-hol-tab="all" aria-pressed="true">
                    Tất cả
                </button>
                <button type="button" class="year-milestone-card__tab" data-hol-tab="dayoff" aria-pressed="false">
                    Nghỉ lễ
                </button>
                <button type="button" class="year-milestone-card__tab" data-hol-tab="lunar" aria-pressed="false">
                    Lễ Âm lịch
                </button>
                <button type="button" class="year-milestone-card__tab" data-hol-tab="solar" aria-pressed="false">
                    Lễ Dương lịch
                </button>
            </div>

            <div class="year-holidays-list" id="year-holidays-list"></div>
        </article>

        <!-- Cột phải: Bảng 24 Tiết Khí chia 4 mùa Xuân - Hạ - Thu - Đông -->
        <article class="year-milestone-card">
            <header class="year-milestone-card__head">
                <div>
                    <h2 class="year-milestone-card__title">Bảng 24 Tiết Khí Trong Năm</h2>
                    <p class="year-milestone-card__sub">
                        Chia theo 4 mùa Xuân – Hạ – Thu – Đông. Bấm từng tiết khí để mở hộp thoại giải nghĩa chi tiết.
                    </p>
                </div>
                <span class="year-milestone-card__count">24 tiết</span>
            </header>

            <div class="year-terms-seasons" id="year-terms-seasons"></div>
        </article>
    </section>

    <!-- ==================== MODAL GIẢI NGHĨA TIẾT KHÍ (DÙNG CHUNG .day-term-modal) ==================== -->
    <div
        class="day-term-modal"
        id="year-term-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="year-term-modal-title"
        hidden
    >
        <div class="day-term-modal__backdrop" id="year-term-modal-backdrop" aria-hidden="true"></div>

        <div class="day-term-modal__dialog" role="document">
            <header class="day-term-modal__header">
                <div class="day-term-modal__title-group">
                    <span class="day-term-modal__category" id="year-term-modal-category">Nhị Thập Tứ Tiết Khí</span>
                    <h3 class="day-term-modal__title" id="year-term-modal-title">---</h3>
                </div>

                <button
                    type="button"
                    class="day-term-modal__close"
                    id="year-term-modal-close"
                    aria-label="Đóng hộp thoại giải nghĩa"
                    title="Đóng (Esc)"
                >
                    &#10005;
                </button>
            </header>

            <div class="day-term-modal__body">
                <div class="day-term-modal__visual is-zodiac-filtered" id="year-term-modal-visual"></div>

                <div class="day-term-modal__content">
                    <div class="day-term-modal__meta-pills" id="year-term-modal-pills"></div>

                    <div class="day-term-modal__box">
                        <h4 class="day-term-modal__box-title">Ý nghĩa khí tiết</h4>
                        <p class="day-term-modal__desc" id="year-term-modal-desc"></p>
                    </div>

                    <div class="day-term-modal__box day-term-modal__box--advice">
                        <h4 class="day-term-modal__box-title">Lời khuyên dưỡng sinh &amp; hành sự</h4>
                        <p class="day-term-modal__advice" id="year-term-modal-advice"></p>
                    </div>
                </div>
            </div>

            <footer class="day-term-modal__footer">
                <button type="button" class="btn day-term-modal__btn-close" id="year-term-modal-cancel">
                    Đóng lại
                </button>

                <a href="./day.html" class="btn day-term-modal__btn-seo" id="year-term-modal-seo-link">
                    <span id="year-term-modal-seo-label">Xem ngày khởi tiết này</span>
                    <span aria-hidden="true">&#8594;</span>
                </a>
            </footer>
        </div>
    </div>
</section>
```
