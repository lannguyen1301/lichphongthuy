```html
<!-- templates/festival-calendar.html -->
<section
    class="festival-cal"
    id="festival-cal-app"
    aria-label="Không gian Sự kiện, Lễ Tết và Đồng hồ đếm ngược"
    data-active-year="2026"
    data-active-filter="all"
    data-active-month="all"
    data-active-quarter="all"
    data-active-event=""
    data-picker-tab="upcoming"
    data-expanded="false"
>
    <div id="festival-sr-announcer" class="festival-picker__sr-only" aria-live="polite" aria-atomic="true"></div>

    <!-- ==================== TẦNG 1 (STICKY): ĐỒNG HỒ ĐẾM NGƯỢC + NHẮC LỊCH + CHIA SẺ ==================== -->
    <section
        class="festival-countdown-bar"
        id="festival-countdown-bar"
        aria-label="Đồng hồ đếm ngược thời gian thực đến sự kiện"
        itemscope
        itemtype="https://schema.org/Event"
    >
        <div class="festival-countdown-bar__info">
            <div class="festival-countdown-bar__top-row">
                <span class="festival-countdown-bar__badge">
                    <span class="festival-countdown-bar__pulse-dot" aria-hidden="true"></span>
                    <span id="festival-countdown-rollover-tag">Sắp diễn ra • Còn -- ngày</span>
                </span>

                <div class="festival-countdown-bar__selector">
                    <span class="festival-countdown-bar__select-label" id="festival-picker-label">
                        <svg
                            class="festival-svg-icon"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="12" cy="12" r="10"></circle>
                            <circle cx="12" cy="12" r="6"></circle>
                            <circle cx="12" cy="12" r="2"></circle>
                        </svg>
                        <span>Sự kiện:</span>
                    </span>

                    <details class="festival-picker js-cal-dropdown" id="festival-countdown-dropdown">
                        <summary
                            class="festival-picker__summary"
                            aria-labelledby="festival-picker-label"
                            aria-expanded="false"
                            aria-controls="festival-picker-popover"
                        >
                            <span class="festival-picker__summary-name" id="festival-picker-current-name">---</span>
                            <span class="festival-picker__summary-date" id="festival-picker-current-date"
                                >--/--/----</span
                            >
                            <img
                                src="./assets/icons/arrow-down.svg"
                                alt=""
                                aria-hidden="true"
                                class="festival-picker__arrow icon"
                            />
                        </summary>

                        <div class="festival-picker__popover" id="festival-picker-popover">
                            <div class="festival-picker__search-box">
                                <label for="festival-picker-search" class="festival-picker__sr-only"
                                    >Tìm sự kiện đếm ngược</label
                                >
                                <input
                                    type="search"
                                    id="festival-picker-search"
                                    class="festival-picker__search-input"
                                    placeholder="Tìm sự kiện, ngày lễ (VD: Tết, 2/9)..."
                                    autocomplete="off"
                                />
                            </div>

                            <div
                                class="festival-picker__tabs"
                                role="tablist"
                                aria-label="Lọc danh sách sự kiện đếm ngược"
                            >
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected="true"
                                    tabindex="0"
                                    class="festival-picker__tab is-active"
                                    data-picker-filter="upcoming"
                                >
                                    Sắp tới
                                </button>
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected="false"
                                    tabindex="-1"
                                    class="festival-picker__tab"
                                    data-picker-filter="lunar"
                                >
                                    Âm lịch
                                </button>
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected="false"
                                    tabindex="-1"
                                    class="festival-picker__tab"
                                    data-picker-filter="solar"
                                >
                                    Dương lịch
                                </button>
                            </div>

                            <ul
                                class="festival-picker__list"
                                id="festival-picker-list"
                                role="listbox"
                                aria-label="Danh sách sự kiện đếm ngược"
                            ></ul>
                            <p class="festival-picker__foot" id="festival-picker-foot">
                                Chọn sự kiện để ghim lên Đồng hồ đếm ngược
                            </p>
                        </div>
                    </details>
                </div>
            </div>

            <h2
                class="festival-countdown-bar__heading"
                id="festival-countdown-heading"
                aria-live="polite"
                aria-atomic="true"
            >
                Thời gian còn lại đến <strong itemprop="name" id="festival-countdown-event-name">---</strong>
            </h2>

            <div class="festival-countdown-bar__subtitles" id="festival-countdown-date-detail">
                <p class="festival-countdown-bar__sub-line" id="festival-countdown-full-solar">
                    <img
                        src="./assets/icons/calendarRange.svg"
                        alt=""
                        aria-hidden="true"
                        class="festival-countdown-bar__sub-icon icon"
                    />
                    <span id="festival-countdown-solar-text">---</span>
                </p>
                <p
                    class="festival-countdown-bar__sub-line festival-countdown-bar__sub-line--lunar"
                    id="festival-countdown-full-lunar"
                >
                    <img
                        src="./assets/icons/fengshui/hac-dao.svg"
                        alt=""
                        aria-hidden="true"
                        class="festival-countdown-bar__sub-icon festival-countdown-bar__sub-icon--zodiac"
                    />
                    <span id="festival-countdown-lunar-text">---</span>
                </p>
            </div>

            <div class="festival-countdown-bar__actions">
                <button
                    type="button"
                    class="festival-countdown-bar__action-btn"
                    id="festival-remind-btn"
                    aria-pressed="false"
                >
                    <svg
                        class="festival-svg-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"></path>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                    </svg>
                    <span id="festival-remind-label">Nhắc trước 3 ngày</span>
                </button>

                <button type="button" class="festival-countdown-bar__action-btn" id="festival-share-btn">
                    <svg
                        class="festival-svg-icon"
                        id="festival-share-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <circle cx="18" cy="5" r="3"></circle>
                        <circle cx="6" cy="12" r="3"></circle>
                        <circle cx="18" cy="19" r="3"></circle>
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                    </svg>
                    <span id="festival-share-label">Chia sẻ đếm ngược</span>
                </button>
            </div>
        </div>

        <div class="festival-countdown-bar__clock-wrap">
            <time
                id="festival-master-timer"
                class="festival-countdown-bar__timer"
                itemprop="startDate"
                datetime=""
                role="timer"
                aria-live="off"
                aria-atomic="true"
                data-target-iso=""
            >
                <div class="festival-countdown-bar__unit">
                    <strong class="festival-countdown-bar__num" data-timer-part="days">--</strong>
                    <span class="festival-countdown-bar__unit-label">Ngày</span>
                </div>
                <span class="festival-countdown-bar__sep" aria-hidden="true">:</span>
                <div class="festival-countdown-bar__unit">
                    <strong class="festival-countdown-bar__num" data-timer-part="hours">--</strong>
                    <span class="festival-countdown-bar__unit-label">Giờ</span>
                </div>
                <span class="festival-countdown-bar__sep" aria-hidden="true">:</span>
                <div class="festival-countdown-bar__unit">
                    <strong class="festival-countdown-bar__num" data-timer-part="minutes">--</strong>
                    <span class="festival-countdown-bar__unit-label">Phút</span>
                </div>
                <span class="festival-countdown-bar__sep" aria-hidden="true">:</span>
                <div class="festival-countdown-bar__unit festival-countdown-bar__unit--sec">
                    <strong
                        class="festival-countdown-bar__num festival-countdown-bar__num--sec"
                        data-timer-part="seconds"
                        >--</strong
                    >
                    <span class="festival-countdown-bar__unit-label">Giây</span>
                </div>
            </time>
        </div>
    </section>

    <!-- ==================== TẦNG 2: DẢI 3 SỰ KIỆN SẮP TỚI NHẤT ==================== -->
    <section class="festival-upcoming-bar" aria-label="3 sự kiện sắp diễn ra gần nhất">
        <div class="festival-upcoming-bar__label">
            <img
                src="./assets/icons/fengshui/hoang-dao.svg"
                alt=""
                aria-hidden="true"
                class="festival-upcoming-bar__icon"
            />
            <span>Sắp diễn ra:</span>
        </div>
        <div class="festival-upcoming-bar__list" id="festival-upcoming-strip" role="group"></div>
    </section>

    <!-- ==================== TẦNG 3: HERO TIÊU ĐIỂM (TRÁI) & BỘ LỌC + LƯỚI SỰ KIỆN (PHẢI) ==================== -->
    <div class="festival-cal__workspace">
        <aside class="festival-cal__sticky-left" aria-label="Khung thông tin tiêu điểm sự kiện đang chọn">
            <article
                class="festival-hero"
                id="festival-hero-card"
                aria-label="Chi tiết sự kiện đang chọn"
                aria-live="polite"
                aria-atomic="true"
            >
                <div class="festival-hero__top">
                    <div class="festival-hero__badges">
                        <span class="festival-hero__pill" id="festival-hero-countdown">---</span>
                        <span class="festival-hero__type-badge" id="festival-hero-type" data-calendar-type="solar">
                            <i class="festival-cal__dot festival-cal__dot--solar" aria-hidden="true"></i>
                            <span id="festival-hero-type-text">Lễ Dương lịch</span>
                        </span>
                    </div>

                    <div class="festival-hero__date-row">
                        <time datetime="" class="festival-hero__solar" id="festival-hero-solar">--/--</time>
                        <div class="festival-hero__weekday-group">
                            <strong class="festival-hero__weekday" id="festival-hero-weekday">---</strong>
                            <span class="festival-hero__year" id="festival-hero-year">Năm ----</span>
                        </div>
                    </div>

                    <h2 class="festival-hero__title" id="festival-hero-title">---</h2>
                    <p class="festival-hero__lunar" id="festival-hero-lunar">---</p>
                </div>

                <div class="festival-hero__detail-box">
                    <p class="festival-hero__desc" id="festival-hero-desc">---</p>
                    <div class="festival-hero__hours-line">
                        <span class="festival-hero__hours-label">Giờ Hoàng Đạo trong ngày:</span>
                        <strong class="festival-hero__hours-val" id="festival-hero-hours">---</strong>
                    </div>
                </div>

                <footer class="festival-hero__footer">
                    <div class="festival-hero__actions">
                        <button
                            type="button"
                            class="festival-hero__link festival-hero__link--primary"
                            id="festival-hero-guide-btn"
                            aria-haspopup="dialog"
                        >
                            <span>Phong tục &amp; Lời chúc</span>
                            <span aria-hidden="true">&#8599;</span>
                        </button>
                        <a href="./day.html" class="festival-hero__link" id="festival-hero-link">
                            <span>Mở tờ lịch ngày này</span>
                            <span aria-hidden="true">&#8594;</span>
                        </a>
                    </div>
                    <img
                        src="./assets/icons/zodiac/horse.svg"
                        alt=""
                        aria-hidden="true"
                        class="festival-hero__zodiac"
                        id="festival-hero-zodiac"
                    />
                </footer>
            </article>
        </aside>

        <div class="festival-cal__main-right">
            <header class="festival-controls" aria-label="Bộ điều khiển, tìm kiếm và lọc sự kiện lễ tết">
                <div class="festival-controls__head">
                    <div class="festival-controls__intro">
                        <div class="festival-controls__eyebrow-row">
                            <span class="festival-controls__badge">Lịch Điểm Thời Gian</span>
                            <span
                                class="festival-controls__count-pill"
                                id="festival-total-count"
                                aria-live="polite"
                                aria-atomic="true"
                            >
                                Đang hiển thị -- sự kiện
                            </span>
                        </div>
                        <h1 class="festival-controls__heading" id="festival-main-heading">
                            Sự Kiện &amp; Ngày Lễ Trong Năm <time datetime="2026" id="festival-heading-year">2026</time>
                        </h1>
                    </div>

                    <div
                        class="festival-controls__year-toolbar"
                        role="group"
                        aria-label="Chọn năm tra cứu từ 1900 đến 2100"
                    >
                        <button
                            type="button"
                            class="month-cal__nav-btn"
                            id="festival-prev-year"
                            data-year-step="-1"
                            aria-label="Xem lễ tết năm trước"
                        >
                            <span aria-hidden="true">&#10094;</span>
                        </button>

                        <details
                            class="month-cal__dropdown js-cal-dropdown festival-controls__year-dropdown"
                            id="festival-year-dropdown"
                        >
                            <summary
                                class="month-cal__summary"
                                aria-label="Chọn năm tra cứu từ 1900 đến 2100"
                                aria-expanded="false"
                                aria-controls="festival-year-popover"
                            >
                                <span class="month-cal__summary-text" id="festival-year-label">Năm 2026</span>
                                <img
                                    src="./assets/icons/arrow-down.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="month-cal__arrow icon"
                                />
                            </summary>

                            <div class="festival-controls__year-popover" id="festival-year-popover">
                                <div class="festival-controls__year-search-wrap">
                                    <label for="festival-year-search" class="festival-picker__sr-only"
                                        >Gõ năm cần tra cứu (1900 - 2100)</label
                                    >
                                    <input
                                        type="search"
                                        id="festival-year-search"
                                        class="festival-controls__year-search"
                                        inputmode="numeric"
                                        placeholder="Gõ năm (VD: 1987, 2027)..."
                                        autocomplete="off"
                                    />
                                </div>
                                <ul
                                    class="festival-controls__year-list"
                                    id="festival-year-list"
                                    role="listbox"
                                    aria-label="Danh sách năm từ 1900 đến 2100"
                                ></ul>
                            </div>
                        </details>

                        <button
                            type="button"
                            class="month-cal__nav-btn"
                            id="festival-next-year"
                            data-year-step="1"
                            aria-label="Xem lễ tết năm sau"
                        >
                            <span aria-hidden="true">&#10095;</span>
                        </button>
                    </div>
                </div>

                <div class="festival-controls__filter-row">
                    <div class="festival-controls__filter-bar" role="group" aria-label="Lọc danh sách theo loại lịch">
                        <button
                            type="button"
                            class="festival-controls__filter-btn is-active"
                            data-festival-filter="all"
                            aria-pressed="true"
                            aria-controls="festival-bento-grid"
                        >
                            <span>Tất cả</span>
                            <small id="count-filter-all">0</small>
                        </button>

                        <button
                            type="button"
                            class="festival-controls__filter-btn"
                            data-festival-filter="dayoff"
                            aria-pressed="false"
                            aria-controls="festival-bento-grid"
                        >
                            <i class="festival-cal__dot festival-cal__dot--dayoff" aria-hidden="true"></i>
                            <span>Nghỉ lễ</span>
                            <small id="count-filter-dayoff">0</small>
                        </button>

                        <button
                            type="button"
                            class="festival-controls__filter-btn"
                            data-festival-filter="lunar"
                            aria-pressed="false"
                            aria-controls="festival-bento-grid"
                        >
                            <i class="festival-cal__dot festival-cal__dot--lunar" aria-hidden="true"></i>
                            <span>Lễ Âm lịch</span>
                            <small id="count-filter-lunar">0</small>
                        </button>

                        <button
                            type="button"
                            class="festival-controls__filter-btn"
                            data-festival-filter="solar"
                            aria-pressed="false"
                            aria-controls="festival-bento-grid"
                        >
                            <i class="festival-cal__dot festival-cal__dot--solar" aria-hidden="true"></i>
                            <span>Lễ Dương lịch</span>
                            <small id="count-filter-solar">0</small>
                        </button>

                        <button
                            type="button"
                            class="festival-controls__filter-btn"
                            data-festival-filter="buddhism"
                            aria-pressed="false"
                            aria-controls="festival-bento-grid"
                        >
                            <i class="festival-cal__dot festival-cal__dot--buddhism" aria-hidden="true"></i>
                            <span>Phật giáo</span>
                            <small id="count-filter-buddhism">0</small>
                        </button>

                        <button
                            type="button"
                            class="festival-controls__filter-btn"
                            data-festival-filter="upcoming"
                            aria-pressed="false"
                            aria-controls="festival-bento-grid"
                        >
                            <img
                                src="./assets/icons/fengshui/hoang-dao.svg"
                                alt=""
                                aria-hidden="true"
                                class="festival-controls__filter-icon"
                            />
                            <span>Sắp diễn ra</span>
                            <small id="count-filter-upcoming">0</small>
                        </button>
                    </div>

                    <div class="festival-controls__search-group">
                        <div class="festival-controls__search-wrap">
                            <svg
                                class="festival-controls__search-icon"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                            <label for="festival-search-input" class="festival-picker__sr-only"
                                >Tìm kiếm tên ngày lễ</label
                            >
                            <input
                                type="search"
                                id="festival-search-input"
                                class="festival-controls__search-input"
                                placeholder="Tìm nhanh (VD: Thần Tài, Vu Lan)..."
                                autocomplete="off"
                            />
                        </div>

                        <button
                            type="button"
                            class="festival-controls__reset-btn"
                            id="festival-reset-btn"
                            data-action="reset-filters"
                            aria-controls="festival-bento-grid"
                            hidden
                        >
                            <svg
                                class="festival-svg-icon"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2.2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <polyline points="1 4 1 10 7 10"></polyline>
                                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
                            </svg>
                            <span>Xem cả năm</span>
                        </button>
                    </div>
                </div>

                <div
                    class="festival-seasons-bento"
                    id="festival-jump-grid"
                    role="tablist"
                    aria-label="Lọc sự kiện theo 4 quý Xuân Hạ Thu Đông"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected="true"
                        aria-controls="festival-bento-grid"
                        class="festival-seasons-bento__master festival-controls__jump-btn is-active"
                        tabindex="0"
                        data-month-filter="all"
                        data-quarter="all"
                    >
                        <img
                            src="./assets/icons/calendarRange.svg"
                            alt=""
                            aria-hidden="true"
                            class="festival-seasons-bento__master-icon icon"
                        />
                        <span class="festival-seasons-bento__master-text">Cả năm</span>
                    </button>

                    <div
                        class="festival-seasons-bento__quarter"
                        role="group"
                        aria-labelledby="festival-q1-label"
                        data-quarter="1"
                    >
                        <span class="festival-seasons-bento__q-label" id="festival-q1-label">Quý I • Mùa Xuân</span>
                        <div class="festival-seasons-bento__q-grid" role="presentation">
                            <button
                                type="button"
                                role="tab"
                                aria-selected="false"
                                aria-controls="festival-bento-grid"
                                class="festival-seasons-bento__btn festival-controls__jump-btn"
                                tabindex="-1"
                                data-month-filter="1"
                                data-quarter="1"
                            >
                                T1
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected="false"
                                aria-controls="festival-bento-grid"
                                class="festival-seasons-bento__btn festival-controls__jump-btn"
                                tabindex="-1"
                                data-month-filter="2"
                                data-quarter="1"
                            >
                                T2
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected="false"
                                aria-controls="festival-bento-grid"
                                class="festival-seasons-bento__btn festival-controls__jump-btn"
                                tabindex="-1"
                                data-month-filter="3"
                                data-quarter="1"
                            >
                                T3
                            </button>
                        </div>
                    </div>

                    <div
                        class="festival-seasons-bento__quarter"
                        role="group"
                        aria-labelledby="festival-q2-label"
                        data-quarter="2"
                    >
                        <span class="festival-seasons-bento__q-label" id="festival-q2-label">Quý II • Mùa Hạ</span>
                        <div class="festival-seasons-bento__q-grid" role="presentation">
                            <button
                                type="button"
                                role="tab"
                                aria-selected="false"
                                aria-controls="festival-bento-grid"
                                class="festival-seasons-bento__btn festival-controls__jump-btn"
                                tabindex="-1"
                                data-month-filter="4"
                                data-quarter="2"
                            >
                                T4
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected="false"
                                aria-controls="festival-bento-grid"
                                class="festival-seasons-bento__btn festival-controls__jump-btn"
                                tabindex="-1"
                                data-month-filter="5"
                                data-quarter="2"
                            >
                                T5
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected="false"
                                aria-controls="festival-bento-grid"
                                class="festival-seasons-bento__btn festival-controls__jump-btn"
                                tabindex="-1"
                                data-month-filter="6"
                                data-quarter="2"
                            >
                                T6
                            </button>
                        </div>
                    </div>

                    <div
                        class="festival-seasons-bento__quarter"
                        role="group"
                        aria-labelledby="festival-q3-label"
                        data-quarter="3"
                    >
                        <span class="festival-seasons-bento__q-label" id="festival-q3-label">Quý III • Mùa Thu</span>
                        <div class="festival-seasons-bento__q-grid" role="presentation">
                            <button
                                type="button"
                                role="tab"
                                aria-selected="false"
                                aria-controls="festival-bento-grid"
                                class="festival-seasons-bento__btn festival-controls__jump-btn"
                                tabindex="-1"
                                data-month-filter="7"
                                data-quarter="3"
                            >
                                T7
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected="false"
                                aria-controls="festival-bento-grid"
                                class="festival-seasons-bento__btn festival-controls__jump-btn"
                                tabindex="-1"
                                data-month-filter="8"
                                data-quarter="3"
                            >
                                T8
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected="false"
                                aria-controls="festival-bento-grid"
                                class="festival-seasons-bento__btn festival-controls__jump-btn"
                                tabindex="-1"
                                data-month-filter="9"
                                data-quarter="3"
                            >
                                T9
                            </button>
                        </div>
                    </div>

                    <div
                        class="festival-seasons-bento__quarter"
                        role="group"
                        aria-labelledby="festival-q4-label"
                        data-quarter="4"
                    >
                        <span class="festival-seasons-bento__q-label" id="festival-q4-label">Quý IV • Mùa Đông</span>
                        <div class="festival-seasons-bento__q-grid" role="presentation">
                            <button
                                type="button"
                                role="tab"
                                aria-selected="false"
                                aria-controls="festival-bento-grid"
                                class="festival-seasons-bento__btn festival-controls__jump-btn"
                                tabindex="-1"
                                data-month-filter="10"
                                data-quarter="4"
                            >
                                T10
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected="false"
                                aria-controls="festival-bento-grid"
                                class="festival-seasons-bento__btn festival-controls__jump-btn"
                                tabindex="-1"
                                data-month-filter="11"
                                data-quarter="4"
                            >
                                T11
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected="false"
                                aria-controls="festival-bento-grid"
                                class="festival-seasons-bento__btn festival-controls__jump-btn"
                                tabindex="-1"
                                data-month-filter="12"
                                data-quarter="4"
                            >
                                T12
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div
                class="festival-bento-box"
                role="region"
                aria-label="Danh sách các ngày lễ trong năm"
                itemscope
                itemtype="https://schema.org/ItemList"
            >
                <div class="festival-bento-box__bar">
                    <span class="festival-bento-box__hint">
                        <svg
                            class="festival-svg-icon"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="16" x2="12" y2="12"></line>
                            <line x1="12" y1="8" x2="12.01" y2="8"></line>
                        </svg>
                        <span
                            >Bấm vào bất kỳ thẻ lễ nào để đồng bộ xem chi tiết bên trái và ghim lên Đồng hồ đếm
                            ngược.</span
                        >
                    </span>
                </div>

                <div class="festival-bento-grid" id="festival-bento-grid"></div>

                <div
                    class="festival-bento-box__empty"
                    id="festival-empty-state"
                    role="status"
                    aria-live="polite"
                    hidden
                >
                    <p class="festival-bento-box__empty-text">
                        Không có sự kiện nào khớp với từ khóa hoặc bộ lọc hiện tại.
                    </p>
                </div>

                <footer class="festival-bento-box__footer">
                    <button
                        type="button"
                        class="festival-bento-box__more-btn"
                        id="festival-more-btn"
                        aria-expanded="false"
                        aria-controls="festival-bento-grid"
                    >
                        <span id="festival-more-label">+ Xem thêm sự kiện khác trong năm</span>
                        <img
                            src="./assets/icons/arrow-down.svg"
                            alt=""
                            aria-hidden="true"
                            class="festival-bento-box__more-arrow icon"
                        />
                    </button>

                    <div class="festival-bento-box__subnote">
                        <span
                            >* Dữ liệu đồng bộ từ API Lễ Tết &amp; quy đổi Âm – Dương tự động theo từng năm (1900 –
                            2100).</span
                        >
                        <a
                            href="https://vi.wikipedia.org/wiki/Danh_s%C3%A1ch_ng%C3%A0y_l%E1%BB%85_%E1%BB%9F_Vi%E1%BB%87t_Nam"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="festival-bento-box__ext-link"
                        >
                            <span>Tư liệu Lễ Tết Việt Nam</span>
                            <span aria-hidden="true">&#8599;</span>
                        </a>
                    </div>
                </footer>
            </div>
        </div>
    </div>

    <!-- ==================== TẦNG 4: LỊCH NGHỈ LỄ & MẸO GHÉP PHÉP (HOLIDAY PLANNER) ==================== -->
    <section
        class="festival-planner"
        id="festival-planner"
        aria-label="Lịch nghỉ lễ chính thức và gợi ý ghép phép trong năm"
    >
        <header class="festival-planner__head">
            <div>
                <span class="festival-planner__eyebrow">Kế hoạch nghỉ dưỡng &amp; du lịch</span>
                <h2 class="festival-planner__title">
                    Lịch Nghỉ Lễ &amp; Mẹo Ghép Phép Năm <span id="festival-planner-year">2026</span>
                </h2>
                <p class="festival-planner__sub">
                    Tự động tính số ngày nghỉ liên tiếp theo luật lao động Việt Nam (gồm cuối tuần &amp; ngày nghỉ bù)
                    và gợi ý tối ưu ngày phép năm.
                </p>
            </div>
            <div class="festival-planner__stat-pill">
                <span>Tổng nghỉ lễ tiêu chuẩn</span>
                <strong id="festival-planner-total-days">11+ ngày</strong>
            </div>
        </header>

        <div class="festival-planner__grid" id="festival-planner-grid"></div>
    </section>

    <!-- ==================== MODAL CẨM NANG LỄ TẾT & KHO LỜI CHÚC ==================== -->
    <div
        class="day-term-modal"
        id="festival-guide-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="festival-guide-title"
        hidden
    >
        <div class="day-term-modal__backdrop" id="festival-guide-backdrop" aria-hidden="true"></div>

        <div class="day-term-modal__dialog" role="document">
            <header class="day-term-modal__header">
                <div class="day-term-modal__title-group">
                    <span class="day-term-modal__category" id="festival-guide-category">Cẩm Nang Lễ Tết Việt Nam</span>
                    <h3 class="day-term-modal__title" id="festival-guide-title">---</h3>
                </div>
                <button
                    type="button"
                    class="day-term-modal__close"
                    id="festival-guide-close"
                    aria-label="Đóng hộp thoại cẩm nang lễ tết"
                    title="Đóng (Esc)"
                >
                    &#10005;
                </button>
            </header>

            <div class="day-term-modal__body">
                <div class="day-term-modal__visual is-zodiac-filtered" id="festival-guide-visual"></div>

                <div class="day-term-modal__content">
                    <div class="day-term-modal__meta-pills" id="festival-guide-pills"></div>

                    <div class="day-term-modal__box">
                        <h4 class="day-term-modal__box-title">Nguồn gốc &amp; Ý nghĩa</h4>
                        <p class="day-term-modal__desc" id="festival-guide-origin"></p>
                    </div>

                    <div class="day-term-modal__box day-term-modal__box--advice">
                        <h4 class="day-term-modal__box-title">Phong tục &amp; Việc nên làm ngày lễ</h4>
                        <p class="day-term-modal__advice" id="festival-guide-customs"></p>
                    </div>

                    <div class="day-term-modal__box festival-wishes-box">
                        <h4 class="day-term-modal__box-title">Mẫu lời chúc hay (Bấm sao chép gửi ngay)</h4>
                        <ul class="festival-wishes-list" id="festival-guide-wishes"></ul>
                    </div>
                </div>
            </div>

            <footer class="day-term-modal__footer">
                <button type="button" class="btn day-term-modal__btn-close" id="festival-guide-cancel">Đóng lại</button>
                <a href="./day.html" class="btn day-term-modal__btn-seo" id="festival-guide-day-link">
                    <span>Xem chi tiết ngày &amp; 12 canh giờ</span>
                    <span aria-hidden="true">&#8594;</span>
                </a>
            </footer>
        </div>
    </div>
</section>
<!-- END festival-calendar.html -->
```
