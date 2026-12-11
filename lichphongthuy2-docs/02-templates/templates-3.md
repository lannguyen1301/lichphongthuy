## clock-calendar.html (762 dòng)

```html
<!-- templates/clock-calendar.html -->
<section
    class="clock-page__wrapper"
    id="clock-bento-app"
    aria-label="Không gian Đồng hồ Phong thủy thời gian thực"
    data-active-format="24"
    data-active-city="hcm"
    data-timezone="Asia/Ho_Chi_Minh"
>
    <!-- Vùng thông báo ẩn dành riêng cho Screen Reader -->
    <div id="clock-sr-announcer" class="clock-page__sr-only" aria-live="polite" aria-atomic="true"></div>

    <!-- ==================== TẦNG 1: HERO CLOCK BENTO, BẢN ĐỒ THẾ GIỚI ĐỘNG & DẢI GIỜ QUỐC TẾ ==================== -->
    <section class="clock-hero" aria-label="Đồng hồ thời gian thực và Giờ quốc tế">
        <!-- 1.1. Header: Trạng thái Giờ Âm lịch (Hover gợi ý / Bấm mở Modal) + Đếm ngược | Dropdown Thành phố | 12h/24h -->
        <header class="clock-hero__header">
            <div class="clock-hero__status-group">
                <button
                    type="button"
                    class="clock-hero__status-pill has-bento-tooltip"
                    id="clock-branch-pill"
                    data-fortune="good"
                    aria-haspopup="dialog"
                    title="Rê chuột xem gợi ý hành sự lúc này hoặc bấm để mở luận giải chi tiết"
                >
                    <img
                        src="./assets/icons/fengshui/hoang-dao.svg"
                        alt=""
                        aria-hidden="true"
                        class="clock-hero__status-icon"
                        id="clock-branch-status-icon"
                    />
                    <span id="clock-branch-status-text">Đang là Giờ Nhâm Thìn • Hoàng Đạo</span>
                    <span class="bento-tooltip clock-advice-tooltip" id="clock-branch-tooltip" role="tooltip"></span>
                </button>

                <span
                    class="clock-hero__next-pill"
                    id="clock-next-branch-pill"
                    title="Thời gian còn lại trước khi bước sang canh giờ kế tiếp"
                >
                    <img src="./assets/icons/clock.svg" alt="" aria-hidden="true" class="clock-hero__next-icon icon" />
                    <span id="clock-next-branch-countdown">Còn --p --s sang giờ kế tiếp</span>
                </span>
            </div>

            <!-- Bộ chọn 24 Thành phố toàn cầu (Nạp từ ./api/world-cities.json + Tìm kiếm nhanh) -->
            <details class="clock-hero__loc-dropdown js-cal-dropdown" id="clock-loc-dropdown">
                <summary
                    class="clock-hero__loc-summary"
                    aria-label="Chọn khu vực xem giờ và thời tiết"
                    aria-expanded="false"
                    aria-controls="clock-loc-popover"
                    title="Đổi thành phố hoặc múi giờ quốc tế"
                >
                    <img
                        src="./assets/icons/weather/location-pin.svg"
                        alt=""
                        aria-hidden="true"
                        class="clock-hero__loc-pin"
                    />
                    <span class="clock-hero__loc-summary-text" id="clock-loc-label">TP. Hồ Chí Minh, Việt Nam</span>
                    <img
                        src="./assets/icons/arrow-down.svg"
                        alt=""
                        aria-hidden="true"
                        class="clock-hero__loc-arrow icon"
                    />
                </summary>

                <div class="clock-hero__loc-popover" id="clock-loc-popover">
                    <div class="clock-hero__loc-search-wrap">
                        <label for="clock-loc-search" class="clock-page__sr-only">Tìm thành phố hoặc quốc gia</label>
                        <input
                            type="search"
                            id="clock-loc-search"
                            class="clock-hero__loc-search"
                            placeholder="Tìm thành phố, quốc gia (VD: Tokyo, Đức, Úc)..."
                            autocomplete="off"
                        />
                    </div>
                    <ul
                        class="clock-hero__loc-menu"
                        id="clock-loc-menu"
                        role="listbox"
                        aria-label="Danh sách thành phố và múi giờ quốc tế"
                    ></ul>
                </div>
            </details>

            <!-- Nút chuyển đổi 12h / 24h -->
            <div
                class="clock-hero__format-switch"
                role="group"
                aria-label="Định dạng hiển thị đồng hồ 12 giờ hoặc 24 giờ"
            >
                <button
                    type="button"
                    class="clock-hero__format-btn"
                    data-time-format="12"
                    aria-pressed="false"
                    title="Chuyển sang định dạng 12 giờ (AM/PM)"
                >
                    12h
                </button>
                <button
                    type="button"
                    class="clock-hero__format-btn is-active"
                    data-time-format="24"
                    aria-pressed="true"
                    title="Chuyển sang định dạng 24 giờ"
                >
                    24h
                </button>
            </div>
        </header>

        <!-- 1.2. Màn hình Đồng hồ Phương án C: Bản đồ thế giới SVG động + Lớp tách nền + Vòng cung Mặt trời/Mặt trăng -->
        <div class="clock-hero__stage">
            <!-- Lớp 1: Bản đồ thế giới SVG chuyển động (pan/zoom) + tô sáng quốc gia + chấm đỏ radar -->
            <div class="clock-hero__map-bg" id="clock-map-bg" aria-hidden="true">
                <div class="clock-hero__world-canvas" id="clock-world-canvas"></div>
            </div>

            <!-- Lớp 2: Vùng tách nền mờ hình bầu dục sau lưng cụm số đồng hồ -->
            <div class="clock-hero__vignette" aria-hidden="true"></div>

            <!-- Lớp 3: Vòng cung quỹ đạo Mặt trời / Mặt trăng động -->
            <div class="clock-hero__solar" id="clock-solar-wrap" aria-hidden="true">
                <svg class="clock-hero__solar-svg" viewBox="0 0 1040 340" preserveAspectRatio="xMidYMid meet">
                    <path class="clock-hero__solar-track" d="M 90 296 A 430 258 0 0 1 950 296" />
                    <path class="clock-hero__solar-progress" id="clock-solar-progress" d="" />

                    <circle class="clock-hero__solar-anchor" cx="90" cy="296" r="3.5" />
                    <circle class="clock-hero__solar-anchor" cx="950" cy="296" r="3.5" />

                    <text class="clock-hero__solar-time" id="clock-solar-start" x="90" y="328" text-anchor="middle">
                        06:00
                    </text>
                    <text class="clock-hero__solar-time" id="clock-solar-end" x="950" y="328" text-anchor="middle">
                        18:00
                    </text>

                    <g class="clock-hero__solar-orb" id="clock-solar-orb" transform="translate(520, 38)">
                        <circle class="clock-hero__solar-halo" cx="0" cy="0" r="20" />
                        <circle class="clock-hero__solar-orb-bg" cx="0" cy="0" r="14" />

                        <g class="clock-hero__solar-sun">
                            <circle cx="0" cy="0" r="5.8" />
                            <line x1="0" y1="-10.5" x2="0" y2="-8.2" />
                            <line x1="0" y1="8.2" x2="0" y2="10.5" />
                            <line x1="-10.5" y1="0" x2="-8.2" y2="0" />
                            <line x1="8.2" y1="0" x2="10.5" y2="0" />
                            <line x1="-7.4" y1="-7.4" x2="-5.8" y2="-5.8" />
                            <line x1="5.8" y1="5.8" x2="7.4" y2="7.4" />
                            <line x1="7.4" y1="-7.4" x2="5.8" y2="-5.8" />
                            <line x1="-5.8" y1="5.8" x2="-7.4" y2="7.4" />
                        </g>

                        <g class="clock-hero__solar-moon">
                            <path d="M 3.5 -7.2 A 8 8 0 1 0 6.5 4.7 A 6.5 6.5 0 0 1 3.5 -7.2 Z" />
                        </g>
                    </g>
                </svg>
            </div>

            <!-- Lớp 4: Cụm số đồng hồ lớn + Pill tọa độ Google Maps -->
            <div class="clock-hero__stage-fg">
                <div class="clock-hero__digits-row">
                    <time
                        id="hero-clock-time"
                        class="clock-hero__digits"
                        datetime="08:52:00"
                        role="timer"
                        aria-live="off"
                        aria-atomic="true"
                        title="Giờ thực tế theo múi giờ khu vực đang chọn"
                    >
                        <span class="clock-hero__digit-group" data-clock-part="hours">08</span>
                        <span class="clock-hero__colon" aria-hidden="true">:</span>
                        <span class="clock-hero__digit-group" data-clock-part="minutes">52</span>
                        <span class="clock-hero__colon" aria-hidden="true">:</span>
                        <span class="clock-hero__digit-group clock-hero__digit-group--sec" data-clock-part="seconds">
                            00
                        </span>
                    </time>
                    <span class="clock-hero__ampm" id="hero-clock-ampm" hidden>AM</span>
                </div>

                <a
                    href="https://www.google.com/maps/search/?api=1&query=District+1,+Ho+Chi+Minh+City,+Vietnam"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="clock-hero__coord-badge"
                    id="clock-coord-badge"
                    title="Mở vị trí thành phố này trên Google Maps (Tab mới)"
                >
                    <img
                        src="./assets/icons/weather/location-pin.svg"
                        alt=""
                        aria-hidden="true"
                        class="clock-hero__coord-icon"
                        id="clock-coord-icon"
                    />
                    <span id="clock-coord-text">10.78°N, 106.70°E • TP. Hồ Chí Minh</span>
                    <span class="clock-hero__coord-ext" aria-hidden="true">&#8599;</span>
                </a>
            </div>
        </div>

        <!-- 1.3. Thanh Meta 3 góc dưới chân đồng hồ -->
        <div class="clock-hero__meta">
            <div class="clock-hero__meta-col clock-hero__meta-col--left">
                <span class="clock-hero__meta-label">Múi giờ</span>
                <abbr
                    title="Giờ Phối hợp Quốc tế (Coordinated Universal Time)"
                    class="clock-hero__utc-badge"
                    id="clock-meta-utc"
                >
                    UTC+7
                </abbr>
                <a
                    href="https://open-meteo.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="clock-hero__weather-chip"
                    id="clock-meta-weather"
                    aria-label="Nhiệt độ thời tiết thực tế từ Open-Meteo (Mở trong tab mới)"
                    title="Nhiệt độ và trạng thái thời tiết thực tế tại khu vực (Mở trong tab mới)"
                >
                    <img
                        src="./assets/icons/fengshui/hoang-dao.svg"
                        alt=""
                        aria-hidden="true"
                        class="clock-hero__meta-icon"
                        id="clock-weather-icon"
                    />
                    <strong id="clock-weather-temp">29°C</strong>
                </a>
            </div>

            <div class="clock-hero__meta-col clock-hero__meta-col--center">
                <p class="clock-hero__sun-line" title="Giờ Mặt trời mọc, Mặt trời lặn và tổng thời lượng ban ngày">
                    <img
                        src="./assets/icons/weather/sun-rise.svg"
                        alt=""
                        aria-hidden="true"
                        class="clock-hero__meta-icon"
                    />
                    <span>Mặt trời:</span>
                    <strong id="clock-sun-times">05:57 - 17:29 (11h 32m)</strong>
                </p>
                <p class="clock-hero__date-line">
                    <time datetime="2026-12-03" id="clock-meta-solar-date">Thứ Năm, 03/12/2026</time>
                </p>
            </div>

            <div class="clock-hero__meta-col clock-hero__meta-col--right">
                <span class="clock-hero__lunar-pill" id="clock-meta-lunar-date" title="Ngày Âm lịch tương ứng">
                    Âm lịch: 25/10 Bính Ngọ
                </span>
            </div>
        </div>

        <!-- 1.4. DẢI 6 THẺ BENTO GIỜ QUỐC TẾ -->
        <div
            class="clock-world-strip"
            id="clock-world-grid"
            role="group"
            aria-label="Giờ quốc tế tại các thành phố lớn (Bấm để chuyển đồng hồ chính)"
        ></div>
    </section>

    <!-- ==================== TẦNG 2: ĐỊA DANH + NĂNG LƯỢNG + GỢI Ý HÀNH SỰ (TRÁI) & TỨ TRỤ TỨC THỜI (PHẢI) ==================== -->
    <div class="row clock-page__mid-row">
        <!-- Cột Trái (5 cột) -->
        <div class="col-5 col-lg-12">
            <article
                class="clock-location-card"
                aria-label="Thông tin địa danh, năng lượng và gợi ý hành sự theo giờ"
                itemscope
                itemtype="https://schema.org/Place"
            >
                <div itemprop="geo" itemscope itemtype="https://schema.org/GeoCoordinates" hidden>
                    <meta itemprop="latitude" id="schema-lat" content="10.7769" />
                    <meta itemprop="longitude" id="schema-lon" content="106.7009" />
                </div>

                <div class="clock-location-card__top">
                    <div class="clock-location-card__eyebrow-row">
                        <span class="clock-location-card__eyebrow">Địa danh &amp; Thời vận hiện tại</span>
                        <a
                            href="https://www.google.com/maps/search/?api=1&query=District+1,+Ho+Chi+Minh+City,+Vietnam"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="clock-location-card__map-link"
                            id="clock-city-map-link"
                            title="Mở bản đồ khu vực trung tâm trên Google Maps (Tab mới)"
                        >
                            <img
                                src="./assets/icons/weather/location-pin.svg"
                                alt=""
                                aria-hidden="true"
                                class="clock-location-card__map-icon"
                            />
                            <span>Bản đồ</span>
                            <span aria-hidden="true">&#8599;</span>
                        </a>
                    </div>

                    <h1 class="clock-location-card__city" itemprop="name" id="clock-city-heading">
                        TP. Hồ Chí Minh,<br />Việt Nam
                    </h1>

                    <p class="clock-location-card__quote" id="clock-city-advice">
                        "Thuận thiên hành sự, chọn đúng thời cơ. Mọi việc khởi đầu vào giờ lành đều hanh thông."
                    </p>
                </div>

                <!-- KHỐI ĐO NĂNG LƯỢNG CANH GIỜ -->
                <div
                    class="clock-energy"
                    id="clock-energy-card"
                    data-element="water"
                    title="Chỉ số năng lượng Ngũ Hành và cung Khổng Minh Lục Diệu của canh giờ đang chọn"
                >
                    <div class="clock-energy__head">
                        <div class="clock-energy__title-wrap">
                            <img
                                src="./assets/icons/water.svg"
                                alt=""
                                aria-hidden="true"
                                class="clock-energy__icon"
                                id="clock-energy-icon"
                            />
                            <label for="clock-energy-meter" class="clock-energy__label" id="clock-energy-label">
                                Năng lượng Giờ Nhâm Thìn
                            </label>
                        </div>
                        <span class="clock-energy__badge" id="clock-energy-lucdieu">Lưu Niên • 70%</span>
                    </div>

                    <meter
                        id="clock-energy-meter"
                        class="clock-energy__meter"
                        min="0"
                        max="100"
                        low="45"
                        high="75"
                        optimum="90"
                        value="70"
                    >
                        70%
                    </meter>

                    <p class="clock-energy__desc" id="clock-energy-desc">
                        Hành Trường Lưu Thủy • Cung Lưu Niên: Mưu sự dễ chậm trễ, cầu lộc chưa thông, cần đề phòng khẩu
                        thiệt.
                    </p>
                </div>

                <!-- KHỐI GỢI Ý HÀNH SỰ CÁ NHÂN HÓA (Tự thích ứng Khách vs Thành viên đã đăng nhập) -->
                <div class="clock-advice-box" id="clock-advice-box" data-verdict="neutral">
                    <div class="clock-advice-box__head">
                        <span class="clock-advice-box__title" id="clock-advice-title">Gợi ý hành sự</span>
                        <span class="clock-advice-box__verdict" id="clock-advice-verdict">Tổng quan canh giờ</span>
                    </div>

                    <p class="clock-advice-box__personal" id="clock-advice-personal"></p>

                    <div class="clock-advice-box__rows">
                        <p class="clock-advice-box__line clock-advice-box__line--do">
                            <strong>Nên làm:</strong> <span id="clock-advice-do"></span>
                        </p>
                        <p class="clock-advice-box__line clock-advice-box__line--dont">
                            <strong>Nên tránh:</strong> <span id="clock-advice-dont"></span>
                        </p>
                        <p class="clock-advice-box__line">
                            <strong>Phương vị giờ:</strong> <span id="clock-advice-dir"></span>
                        </p>
                    </div>

                    <div class="clock-advice-box__foot">
                        <a href="./sign-in.html" class="clock-advice-box__cta" id="clock-advice-guest-cta">
                            Đăng nhập để xem lời khuyên riêng theo tuổi &amp; mệnh &#8594;
                        </a>
                        <button
                            type="button"
                            class="clock-advice-box__detail-btn"
                            id="clock-advice-modal-btn"
                            aria-haspopup="dialog"
                        >
                            Luận giải đầy đủ &#8599;
                        </button>
                    </div>
                </div>

                <div class="clock-location-card__stats">
                    <div class="clock-location-card__stat-box" title="Canh giờ đang chọn xem chi tiết">
                        <span class="clock-location-card__stat-label">Canh giờ đang xem</span>
                        <strong class="clock-location-card__stat-val" id="detail-selected-hour-name">
                            Giờ Nhâm Thìn (07:00 - 09:00)
                        </strong>
                    </div>
                    <div class="clock-location-card__stat-box" title="Nạp âm Ngũ hành của canh giờ">
                        <span class="clock-location-card__stat-label">Nạp âm giờ</span>
                        <strong class="clock-location-card__stat-val" id="detail-selected-hour-napam">
                            Trường Lưu Thủy
                        </strong>
                    </div>
                    <div class="clock-location-card__stat-box" title="Hướng xuất hành tốt theo Thiên Can ngày">
                        <span class="clock-location-card__stat-label">Hướng Tài Thần / Hỷ Thần</span>
                        <strong class="clock-location-card__stat-val" id="detail-selected-directions">
                            Tây Nam • Tây Nam
                        </strong>
                    </div>
                    <div class="clock-location-card__stat-box" title="Tiết khí và Trực trong ngày">
                        <span class="clock-location-card__stat-label">Tiết khí &amp; Trực</span>
                        <strong class="clock-location-card__stat-val" id="detail-selected-solarterm">
                            Tiểu Tuyết • Trực Kiến
                        </strong>
                    </div>
                </div>
            </article>
        </div>

        <!-- Cột Phải (7 cột): 4 Ô BENTO TỨ TRỤ TỨC THỜI -->
        <div class="col-7 col-lg-12">
            <section class="clock-pillars" aria-label="Bát tự Tứ trụ thời gian thực (bấm từng trụ để xem giải thích)">
                <div class="clock-pillars__grid">
                    <!-- 1. Trụ Giờ -->
                    <article
                        class="clock-pillar-card clock-pillar-card--highlight"
                        data-pillar="hour"
                        data-pillar-modal="hour"
                        role="button"
                        tabindex="0"
                        aria-haspopup="dialog"
                        title="Bấm để xem giải thích Trụ Giờ tức thời & gợi ý hành sự"
                    >
                        <header class="clock-pillar-card__head">
                            <span class="clock-pillar-card__tag">Trụ Giờ</span>
                            <span class="clock-pillar-card__range" id="pillar-hour-range">07:00 - 09:00</span>
                        </header>

                        <div class="clock-pillar-card__body">
                            <div class="clock-pillar-card__icon-box" aria-hidden="true">
                                <img
                                    src="./assets/icons/zodiac/dragon.svg"
                                    alt=""
                                    class="clock-pillar-card__zodiac"
                                    id="pillar-hour-icon"
                                />
                            </div>
                            <div class="clock-pillar-card__title-group">
                                <strong class="clock-pillar-card__canchi" id="pillar-hour-canchi">Nhâm Thìn</strong>
                                <span class="clock-pillar-card__sub" id="pillar-hour-lucdieu">
                                    Cung: Lưu Niên (70%)
                                </span>
                            </div>
                        </div>

                        <footer class="clock-pillar-card__foot">
                            <span class="clock-pillar-card__napam" id="pillar-hour-napam">Hành: Trường Lưu Thủy</span>
                            <div class="clock-pillar-card__foot-right">
                                <span class="clock-pillar-card__badge" id="pillar-hour-fortune">Hoàng Đạo</span>
                                <span class="clock-pillar-card__hint" aria-hidden="true">Chi tiết &#8599;</span>
                            </div>
                        </footer>

                        <img
                            src="./assets/icons/zodiac/dragon.svg"
                            alt=""
                            aria-hidden="true"
                            class="clock-pillar-card__bg-zodiac"
                            id="pillar-hour-bg"
                        />
                    </article>

                    <!-- 2. Trụ Ngày -->
                    <article
                        class="clock-pillar-card"
                        data-pillar="day"
                        data-pillar-modal="day"
                        role="button"
                        tabindex="0"
                        aria-haspopup="dialog"
                        title="Bấm để xem giải thích Trụ Ngày tức thời trong Bát Tự"
                    >
                        <header class="clock-pillar-card__head">
                            <span class="clock-pillar-card__tag">Trụ Ngày</span>
                            <span class="clock-pillar-card__range" id="pillar-day-truc">Trực: Kiến</span>
                        </header>

                        <div class="clock-pillar-card__body">
                            <div class="clock-pillar-card__icon-box" aria-hidden="true">
                                <img
                                    src="./assets/icons/zodiac/pig.svg"
                                    alt=""
                                    class="clock-pillar-card__zodiac"
                                    id="pillar-day-icon"
                                />
                            </div>
                            <div class="clock-pillar-card__title-group">
                                <strong class="clock-pillar-card__canchi" id="pillar-day-canchi">Tân Hợi</strong>
                                <span class="clock-pillar-card__sub" id="pillar-day-element-sub">
                                    Hành Kim • Kim khí
                                </span>
                            </div>
                        </div>

                        <footer class="clock-pillar-card__foot">
                            <span class="clock-pillar-card__napam" id="pillar-day-napam">Hành: Thoa Xuyến Kim</span>
                            <div class="clock-pillar-card__foot-right">
                                <span class="clock-pillar-card__badge" id="pillar-day-lunar">Ngày 25/10 ÂL</span>
                                <span class="clock-pillar-card__hint" aria-hidden="true">Chi tiết &#8599;</span>
                            </div>
                        </footer>

                        <img
                            src="./assets/icons/zodiac/pig.svg"
                            alt=""
                            aria-hidden="true"
                            class="clock-pillar-card__bg-zodiac"
                            id="pillar-day-bg"
                        />
                    </article>

                    <!-- 3. Trụ Tháng -->
                    <article
                        class="clock-pillar-card"
                        data-pillar="month"
                        data-pillar-modal="month"
                        role="button"
                        tabindex="0"
                        aria-haspopup="dialog"
                        title="Bấm để xem giải thích Trụ Tháng tức thời trong Bát Tự"
                    >
                        <header class="clock-pillar-card__head">
                            <span class="clock-pillar-card__tag">Trụ Tháng</span>
                            <span class="clock-pillar-card__range" id="pillar-month-num">Tháng 10 ÂL (Đủ)</span>
                        </header>

                        <div class="clock-pillar-card__body">
                            <div class="clock-pillar-card__icon-box" aria-hidden="true">
                                <img
                                    src="./assets/icons/zodiac/pig.svg"
                                    alt=""
                                    class="clock-pillar-card__zodiac"
                                    id="pillar-month-icon"
                                />
                            </div>
                            <div class="clock-pillar-card__title-group">
                                <strong class="clock-pillar-card__canchi" id="pillar-month-canchi">Kỷ Hợi</strong>
                                <span class="clock-pillar-card__sub" id="pillar-month-term-sub">Tiết Tiểu Tuyết</span>
                            </div>
                        </div>

                        <footer class="clock-pillar-card__foot">
                            <span class="clock-pillar-card__napam" id="pillar-month-napam">Hành: Bình Địa Mộc</span>
                            <div class="clock-pillar-card__foot-right">
                                <span class="clock-pillar-card__badge" id="pillar-month-season">Mùa Đông</span>
                                <span class="clock-pillar-card__hint" aria-hidden="true">Chi tiết &#8599;</span>
                            </div>
                        </footer>

                        <img
                            src="./assets/icons/zodiac/pig.svg"
                            alt=""
                            aria-hidden="true"
                            class="clock-pillar-card__bg-zodiac"
                            id="pillar-month-bg"
                        />
                    </article>

                    <!-- 4. Trụ Năm -->
                    <article
                        class="clock-pillar-card"
                        data-pillar="year"
                        data-pillar-modal="year"
                        role="button"
                        tabindex="0"
                        aria-haspopup="dialog"
                        title="Bấm để xem giải thích Trụ Năm tức thời trong Bát Tự"
                    >
                        <header class="clock-pillar-card__head">
                            <span class="clock-pillar-card__tag">Trụ Năm</span>
                            <span class="clock-pillar-card__range" id="pillar-year-solar">Năm 2026</span>
                        </header>

                        <div class="clock-pillar-card__body">
                            <div class="clock-pillar-card__icon-box" aria-hidden="true">
                                <img
                                    src="./assets/icons/zodiac/horse.svg"
                                    alt=""
                                    class="clock-pillar-card__zodiac"
                                    id="pillar-year-icon"
                                />
                            </div>
                            <div class="clock-pillar-card__title-group">
                                <strong class="clock-pillar-card__canchi" id="pillar-year-canchi">Bính Ngọ</strong>
                                <span class="clock-pillar-card__sub" id="pillar-year-animal-sub">
                                    Sinh tiêu: Con Ngựa
                                </span>
                            </div>
                        </div>

                        <footer class="clock-pillar-card__foot">
                            <span class="clock-pillar-card__napam" id="pillar-year-napam">Hành: Thiên Hà Thủy</span>
                            <div class="clock-pillar-card__foot-right">
                                <span class="clock-pillar-card__badge" id="pillar-year-badge">Con Ngựa</span>
                                <span class="clock-pillar-card__hint" aria-hidden="true">Chi tiết &#8599;</span>
                            </div>
                        </footer>

                        <img
                            src="./assets/icons/zodiac/horse.svg"
                            alt=""
                            aria-hidden="true"
                            class="clock-pillar-card__bg-zodiac"
                            id="pillar-year-bg"
                        />
                    </article>
                </div>
            </section>
        </div>
    </div>

    <!-- ==================== TẦNG 3: DẢI 12 THẺ BENTO CANH GIỜ ÂM LỊCH (TÝ -> HỢI) ==================== -->
    <section class="clock-zodiac-section" aria-label="Danh sách 12 Canh giờ Âm lịch trong ngày">
        <header class="clock-zodiac-section__header">
            <div>
                <h2 class="clock-zodiac-section__title">12 Canh Giờ Trong Ngày (Tý &#8594; Hợi)</h2>
                <p class="clock-zodiac-section__sub">
                    Rê chuột vào từng canh giờ để xem nhanh việc nên/tránh &amp; hướng tốt; bấm để chọn soi chi tiết ở
                    tầng trên.
                </p>
            </div>

            <div
                class="clock-zodiac-section__filters"
                role="group"
                aria-label="Lọc 12 canh giờ theo Hoàng Đạo hoặc Hắc Đạo"
            >
                <button
                    type="button"
                    class="clock-zodiac-section__filter-btn is-active"
                    data-hour-filter="all"
                    aria-pressed="true"
                    aria-controls="clock-zodiac-grid"
                    title="Hiển thị toàn bộ 12 canh giờ"
                >
                    <span>Tất cả (12)</span>
                </button>
                <button
                    type="button"
                    class="clock-zodiac-section__filter-btn"
                    data-hour-filter="good"
                    aria-pressed="false"
                    aria-controls="clock-zodiac-grid"
                    title="Chỉ làm sáng 6 giờ Hoàng Đạo (Tốt)"
                >
                    <img
                        src="./assets/icons/fengshui/hoang-dao.svg"
                        alt=""
                        aria-hidden="true"
                        class="clock-zodiac-section__dao-icon"
                        data-dao-type="good"
                    />
                    <span>Hoàng Đạo (6)</span>
                </button>
                <button
                    type="button"
                    class="clock-zodiac-section__filter-btn"
                    data-hour-filter="bad"
                    aria-pressed="false"
                    aria-controls="clock-zodiac-grid"
                    title="Chỉ làm sáng 6 giờ Hắc Đạo (Xấu)"
                >
                    <img
                        src="./assets/icons/fengshui/hac-dao.svg"
                        alt=""
                        aria-hidden="true"
                        class="clock-zodiac-section__dao-icon"
                        data-dao-type="bad"
                    />
                    <span>Hắc Đạo (6)</span>
                </button>
            </div>
        </header>

        <div class="clock-zodiac-grid" id="clock-zodiac-grid" role="group" aria-label="Lưới 12 Canh Giờ Âm Lịch"></div>
    </section>

    <!-- ==================== MODAL GIẢI THÍCH 4 TRỤ & HÀNH SỰ CANH GIỜ ==================== -->
    <div
        class="day-term-modal"
        id="clock-pillar-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="clock-pillar-modal-title"
        hidden
    >
        <div class="day-term-modal__backdrop" id="clock-pillar-modal-backdrop" aria-hidden="true"></div>

        <div class="day-term-modal__dialog" role="document">
            <header class="day-term-modal__header">
                <div class="day-term-modal__title-group">
                    <span class="day-term-modal__category" id="clock-pillar-modal-category">
                        Bát Tự Tứ Trụ Tức Thời
                    </span>
                    <h3 class="day-term-modal__title" id="clock-pillar-modal-title">Trụ Giờ • Nhâm Thìn</h3>
                </div>

                <button
                    type="button"
                    class="day-term-modal__close"
                    id="clock-pillar-modal-close"
                    aria-label="Đóng hộp thoại giải thích"
                    title="Đóng (Esc)"
                >
                    &#10005;
                </button>
            </header>

            <div class="day-term-modal__body">
                <div class="day-term-modal__visual is-zodiac-filtered" id="clock-pillar-modal-visual"></div>

                <div class="day-term-modal__content">
                    <div class="day-term-modal__meta-pills" id="clock-pillar-modal-pills"></div>

                    <div class="day-term-modal__box">
                        <h4 class="day-term-modal__box-title">Ý nghĩa &amp; Việc nên / không nên làm</h4>
                        <p class="day-term-modal__desc" id="clock-pillar-modal-desc"></p>
                    </div>

                    <div class="day-term-modal__box day-term-modal__box--advice">
                        <h4 class="day-term-modal__box-title" id="clock-pillar-modal-advice-title">
                            Gợi ý ứng dụng &amp; Hướng xuất hành
                        </h4>
                        <p class="day-term-modal__advice" id="clock-pillar-modal-advice"></p>
                    </div>
                </div>
            </div>

            <footer class="day-term-modal__footer">
                <button type="button" class="btn day-term-modal__btn-close" id="clock-pillar-modal-cancel">
                    Đóng lại
                </button>

                <a href="./bazi.html" class="btn day-term-modal__btn-seo" id="clock-pillar-modal-link">
                    <span id="clock-pillar-modal-link-label">Lập lá số Bát Tự cho khoảnh khắc này</span>
                    <span aria-hidden="true">&#8594;</span>
                </a>
            </footer>
        </div>
    </div>
</section>
```

## week-calendar.html (525 dòng)

```html
<!-- templates/week-calendar.html -->
<section
    class="week-cal"
    id="week-cal-app"
    aria-label="Lịch tuần phong thủy"
    data-week-number=""
    data-week-start=""
    data-week-end=""
    data-active-date=""
>
    <!-- Vùng thông báo ẩn cho Screen Reader -->
    <div id="week-sr-announcer" class="clock-page__sr-only" aria-live="polite" aria-atomic="true"></div>

    <!-- ==================== 1. HEADER & THANH ĐIỀU HƯỚNG TUẦN ==================== -->
    <header class="week-cal__header">
        <div class="week-cal__intro">
            <div class="week-cal__title-row">
                <span class="week-cal__week-badge" id="week-number-badge" title="Số thứ tự tuần trong năm">
                    Tuần thứ -- của năm
                </span>
                <span class="week-cal__lunar-badge" id="week-lunar-badge" title="Tháng Âm lịch tương ứng">
                    Tháng -- <abbr title="Âm lịch">ÂL</abbr> • Năm --
                </span>
            </div>

            <h1 class="week-cal__heading" id="week-main-heading">
                Tuần từ <time datetime="" id="week-start-text">--/--/----</time> đến
                <time datetime="" id="week-end-text">--/--/----</time>
            </h1>
        </div>

        <div class="week-cal__toolbar" role="group" aria-label="Điều hướng chuyển tuần">
            <button
                type="button"
                class="week-cal__nav-btn"
                id="week-prev-btn"
                data-week-step="-1"
                aria-label="Xem tuần trước"
                title="Chuyển về tuần trước"
            >
                <span aria-hidden="true">&#10094;</span>
                <span>Tuần trước</span>
            </button>

            <div class="week-cal__toolbar-center">
                <strong class="week-cal__range-label" id="week-range-short" aria-live="polite">
                    Thứ Hai, --/-- – Chủ Nhật, --/--
                </strong>
                <button
                    type="button"
                    class="btn week-cal__today-btn"
                    id="week-today-btn"
                    title="Quay về tuần hiện tại và chọn ngày hôm nay"
                >
                    Hôm nay
                </button>
            </div>

            <button
                type="button"
                class="week-cal__nav-btn"
                id="week-next-btn"
                data-week-step="1"
                aria-label="Xem tuần sau"
                title="Chuyển sang tuần tiếp theo"
            >
                <span>Tuần sau</span>
                <span aria-hidden="true">&#10095;</span>
            </button>
        </div>
    </header>

    <!-- ==================== TẦNG 1: THẺ TIÊU ĐIỂM (TRÁI) & LƯỚI 7 NGÀY (PHẢI) ==================== -->
    <div class="week-cal__body">
        <!-- CỘT TRÁI: THẺ DETAIL FLAT UI (ĐỒNG BỘ GIỜ HOÀNG/HẮC ĐẠO + TOOLTIP + MODAL TIẾT KHÍ & TRỰC) -->
        <article
            class="week-cal__hero"
            id="week-hero-card"
            aria-label="Chi tiết ngày đang chọn trong tuần"
            aria-live="polite"
            aria-atomic="true"
        >
            <!-- Lớp nền riêng khóa bo góc cho watermark con giáp (để thẻ ngoài overflow: visible không cắt Tooltip) -->
            <span class="week-cal__hero-bg" aria-hidden="true">
                <img src="./assets/icons/zodiac/dragon.svg" alt="" class="week-cal__hero-zodiac" id="hero-zodiac-img" />
            </span>

            <!-- Nhóm 1: Badges trạng thái + Số Ngày Lớn + Âm lịch + 2 Nút Modal Tiết khí & Trực -->
            <div class="week-cal__hero-top">
                <div class="week-cal__hero-badges">
                    <span class="week-cal__hero-pill" id="hero-day-tag">Đang chọn</span>
                    <span
                        class="week-cal__hero-fortune"
                        id="hero-day-fortune"
                        data-fortune="normal"
                        title="Trạng thái cát hung của ngày"
                    >
                        <i class="week-cal__badge-dot week-cal__badge-dot--light" aria-hidden="true"></i>
                        <span id="hero-day-fortune-text">Ngày Bình Thường</span>
                    </span>
                </div>

                <div class="week-cal__hero-date">
                    <time datetime="" class="week-cal__hero-solar" id="hero-solar-display">--/--</time>
                    <strong class="week-cal__hero-weekday" id="hero-weekday-display">---</strong>
                </div>

                <p class="week-cal__hero-lunar" id="hero-lunar-display">
                    Ngày --/-- Âm lịch • <strong>--</strong> (--)
                </p>

                <!-- 2 Nút mở Modal giải nghĩa Tiết khí & Trực -->
                <div class="week-cal__hero-meta-pills" aria-label="Tiết khí và Trực trong ngày (bấm để xem giải thích)">
                    <button
                        type="button"
                        class="week-cal__hero-meta-badge week-cal__hero-meta-badge--btn"
                        id="hero-term-badge"
                        data-week-modal="solarterm"
                        aria-haspopup="dialog"
                        title="Bấm xem giải nghĩa Tiết khí, thời gian bắt đầu – kết thúc và lời khuyên"
                    >
                        <i class="week-cal__badge-dot week-cal__badge-dot--light" aria-hidden="true"></i>
                        <span>Tiết khí: <strong id="hero-term-val">--</strong></span>
                        <span class="week-cal__meta-ext" aria-hidden="true">&#8599;</span>
                    </button>

                    <button
                        type="button"
                        class="week-cal__hero-meta-badge week-cal__hero-meta-badge--btn"
                        id="hero-truc-badge"
                        data-week-modal="truc"
                        aria-haspopup="dialog"
                        title="Bấm xem giải nghĩa Thập Nhị Kiến Trừ (Trực của ngày)"
                    >
                        <i class="week-cal__badge-dot week-cal__badge-dot--light" aria-hidden="true"></i>
                        <span>Trực: <strong id="hero-truc-val">--</strong></span>
                        <span class="week-cal__meta-ext" aria-hidden="true">&#8599;</span>
                    </button>
                </div>

                <p class="week-cal__hero-subline" id="hero-direction-line">Tài Thần: -- • Hỷ Thần: -- • Xung: --</p>
            </div>

            <!-- Nhóm 2: Giờ Hoàng Đạo (Tốt) & Giờ Hắc Đạo (Xấu) đồng bộ 100% Tooltip & Modal với trang day.html -->
            <div class="week-cal__hero-hours" aria-label="Khung giờ Hoàng Đạo và Hắc Đạo trong ngày">
                <div class="week-cal__dao-box week-cal__dao-box--good">
                    <div class="week-cal__dao-head">
                        <div class="week-cal__dao-title">
                            <img
                                src="./assets/icons/fengshui/hoang-dao.svg"
                                alt=""
                                aria-hidden="true"
                                class="week-cal__dao-icon week-cal__dao-icon--sun"
                            />
                            <h2>Giờ Hoàng Đạo (Tốt)</h2>
                        </div>
                        <button
                            type="button"
                            class="week-cal__dao-help has-bento-tooltip"
                            data-week-modal="dao-good"
                            aria-haspopup="dialog"
                            aria-label="Giải thích ý nghĩa 6 Giờ Hoàng Đạo"
                        >
                            <span>?</span>
                            <span class="bento-tooltip" role="tooltip">
                                <strong class="bento-tooltip__title">✦ Giờ Hoàng Đạo tốt cho ai?</strong>
                                <span class="bento-tooltip__desc">
                                    Đây là khung giờ cát lành chung theo Thiên thời trong ngày. Tuy nhiên, người có tuổi
                                    Lục Xung với Địa Chi giờ đó vẫn nên thận trọng khi làm việc đại sự. Rê chuột vào
                                    từng giờ bên dưới để xem tuổi hợp &amp; tuổi xung cụ thể.
                                </span>
                                <span class="bento-tooltip__tag">Bấm để mở giải thích chi tiết &#8594;</span>
                            </span>
                        </button>
                    </div>
                    <div class="week-cal__dao-grid" id="hero-good-hours-grid"></div>
                </div>

                <div class="week-cal__dao-box week-cal__dao-box--bad">
                    <div class="week-cal__dao-head">
                        <div class="week-cal__dao-title">
                            <img
                                src="./assets/icons/fengshui/hac-dao.svg"
                                alt=""
                                aria-hidden="true"
                                class="week-cal__dao-icon week-cal__dao-icon--moon"
                            />
                            <h2>Giờ Hắc Đạo (Xấu)</h2>
                        </div>
                        <button
                            type="button"
                            class="week-cal__dao-help has-bento-tooltip"
                            data-week-modal="dao-bad"
                            aria-haspopup="dialog"
                            aria-label="Giải thích ý nghĩa 6 Giờ Hắc Đạo"
                        >
                            <span>?</span>
                            <span class="bento-tooltip" role="tooltip">
                                <strong class="bento-tooltip__title">✦ Giờ Hắc Đạo cần lưu ý gì?</strong>
                                <span class="bento-tooltip__desc">
                                    Đây là 6 khung giờ có hung tinh trực chiếu theo Thiên thời, nên hạn chế khởi công
                                    lớn hoặc ký kết gấp. Tuy nhiên, người có tuổi Tam Hợp / Lục Hợp với Địa Chi giờ vẫn
                                    có thể xử lý công việc thường ngày nhẹ nhàng.
                                </span>
                                <span class="bento-tooltip__tag">Bấm để mở giải thích chi tiết &#8594;</span>
                            </span>
                        </button>
                    </div>
                    <div class="week-cal__dao-grid" id="hero-bad-hours-grid"></div>
                </div>
            </div>

            <!-- Nhóm 3: Giữ nguyên cụm Việc nên làm / Không nên làm Flat UI -->
            <div class="fengshui-actions week-cal__hero-actions">
                <div class="fengshui-actions__box fengshui-actions__box--do week-cal__flat-action">
                    <div class="fengshui-actions__header">
                        <h3 class="fengshui-actions__badge">Việc nên làm</h3>
                        <span class="fengshui-actions__icon" aria-hidden="true">&#10003;</span>
                    </div>
                    <ul class="fengshui-actions__list" id="hero-do-list" aria-label="Danh sách việc nên làm"></ul>
                </div>

                <div class="fengshui-actions__box fengshui-actions__box--dont week-cal__flat-action">
                    <div class="fengshui-actions__header">
                        <h3 class="fengshui-actions__badge">Việc nên tránh</h3>
                        <span class="fengshui-actions__icon" aria-hidden="true">&#10005;</span>
                    </div>
                    <ul class="fengshui-actions__list" id="hero-dont-list" aria-label="Danh sách việc nên tránh"></ul>
                </div>
            </div>

            <!-- Nhóm 4: Footer liên kết sang Lịch Bloc & Chi tiết ngày -->
            <footer class="week-cal__hero-footer">
                <div class="week-cal__hero-links">
                    <a
                        href="./index.html"
                        class="week-cal__hero-link"
                        id="hero-detail-link"
                        title="Mở Tờ Lịch Bloc của ngày này"
                    >
                        <span>Xem trên Lịch Bloc</span>
                        <span aria-hidden="true">&#8594;</span>
                    </a>

                    <a
                        href="./day.html"
                        class="week-cal__hero-link week-cal__hero-link--ghost"
                        id="hero-day-page-link"
                        title="Mở trang phân tích Chi Tiết Ngày đầy đủ 12 canh giờ"
                    >
                        <span>Chi tiết ngày</span>
                        <span aria-hidden="true">&#8599;</span>
                    </a>
                </div>
            </footer>
        </article>

        <!-- CỘT PHẢI: LƯỚI 2 CỘT 7 NGÀY TRONG TUẦN (RENDER ĐỘNG 100%) -->
        <div
            class="week-cal__grid"
            id="week-days-grid"
            role="group"
            aria-label="Danh sách 7 ngày trong tuần (Dùng phím mũi tên để di chuyển)"
        ></div>
    </div>

    <!-- THANH LEGEND LỌC NHANH CƠ BẢN -->
    <footer class="week-cal__footer" aria-label="Bộ lọc nhanh và ghi chú lịch tuần">
        <div class="month-cal__legend week-cal__legend" role="group" aria-label="Lọc nhanh ngày trong tuần">
            <button
                type="button"
                class="month-cal__legend-pill week-cal__legend-badge week-cal__legend-badge--good"
                data-filter="good"
                aria-pressed="false"
                title="Làm sáng các ngày Hoàng Đạo trong tuần"
            >
                <i class="week-cal__badge-dot week-cal__badge-dot--good" aria-hidden="true"></i>
                <span>Hoàng Đạo</span>
            </button>
            <button
                type="button"
                class="month-cal__legend-pill week-cal__legend-badge week-cal__legend-badge--bad"
                data-filter="bad"
                aria-pressed="false"
                title="Làm sáng các ngày Hắc Đạo trong tuần"
            >
                <i class="week-cal__badge-dot week-cal__badge-dot--bad" aria-hidden="true"></i>
                <span>Hắc Đạo</span>
            </button>
            <button
                type="button"
                class="month-cal__legend-pill week-cal__legend-badge week-cal__legend-badge--today"
                data-filter="today"
                aria-pressed="false"
                title="Làm sáng ngày Hôm Nay"
            >
                <i class="week-cal__badge-dot week-cal__badge-dot--today" aria-hidden="true"></i>
                <span>Hôm Nay</span>
            </button>
        </div>

        <p class="week-cal__footnote">
            * Bấm vào bất kỳ thẻ ngày nào bên phải (hoặc dùng phím mũi tên) để xem chi tiết trên thẻ Tiêu Điểm bên trái.
        </p>
    </footer>

    <!-- ==================== TẦNG 2: BỘ LỌC CHỌN NGÀY VÀNG & TỔNG KẾT VẬN KHÍ TUẦN ==================== -->
    <section class="week-tools" aria-label="Bộ lọc chọn ngày vàng theo việc và tổng kết vận khí tuần">
        <div class="week-tools__filter-card">
            <div class="week-tools__head">
                <div>
                    <h2 class="week-tools__title">Chọn Ngày Vàng Theo Việc Cần Làm</h2>
                    <p class="week-tools__sub" id="week-task-filter-status">
                        Bấm chọn một mục việc để tự động làm sáng các ngày phù hợp nhất trên lưới 7 ngày phía trên.
                    </p>
                </div>
                <button type="button" class="week-tools__reset-btn" id="week-task-reset-btn" hidden>
                    Bỏ lọc &#10005;
                </button>
            </div>

            <div class="week-tools__chips" id="week-task-chips" role="group" aria-label="Lọc ngày tốt theo công việc">
                <button type="button" class="week-tools__chip is-active" data-task-filter="all" aria-pressed="true">
                    Tất cả (7)
                </button>
                <button type="button" class="week-tools__chip" data-task-filter="good" aria-pressed="false">
                    Hoàng Đạo
                </button>
                <button type="button" class="week-tools__chip" data-task-filter="khai-truong" aria-pressed="false">
                    Khai trương
                </button>
                <button type="button" class="week-tools__chip" data-task-filter="ky-ket" aria-pressed="false">
                    Ký kết • Giao dịch
                </button>
                <button type="button" class="week-tools__chip" data-task-filter="xuat-hanh" aria-pressed="false">
                    Xuất hành
                </button>
                <button type="button" class="week-tools__chip" data-task-filter="cuoi-hoi" aria-pressed="false">
                    Cưới hỏi
                </button>
                <button type="button" class="week-tools__chip" data-task-filter="dong-tho" aria-pressed="false">
                    Động thổ • Xây dựng
                </button>
                <button type="button" class="week-tools__chip" data-task-filter="cau-tai" aria-pressed="false">
                    Cầu tài • Cầu an
                </button>
            </div>
        </div>

        <div class="week-tools__summary-grid">
            <!-- Ô 1: Thống kê Cát / Hung tuần -->
            <article class="week-summary-card">
                <span class="week-summary-card__eyebrow">Cân bằng cát hung trong tuần</span>
                <strong class="week-summary-card__headline" id="week-stat-ratio">-- Hoàng Đạo • -- Hắc Đạo</strong>
                <div class="week-summary-card__bar" aria-hidden="true">
                    <span class="week-summary-card__bar-seg week-summary-card__bar-seg--good" id="week-bar-good"></span>
                    <span
                        class="week-summary-card__bar-seg week-summary-card__bar-seg--normal"
                        id="week-bar-normal"
                    ></span>
                    <span class="week-summary-card__bar-seg week-summary-card__bar-seg--bad" id="week-bar-bad"></span>
                </div>
                <p class="week-summary-card__desc" id="week-stat-breakdown">Đang tổng hợp dữ liệu 7 ngày...</p>
            </article>

            <!-- Ô 2: Ngày Vượng nhất tuần (Bấm nhảy thẳng tới ngày đó) -->
            <button
                type="button"
                class="week-summary-card week-summary-card--best"
                id="week-best-day-btn"
                title="Bấm để chọn ngay Ngày Vượng Nhất Tuần trên lưới lịch"
            >
                <span class="week-summary-card__eyebrow" id="week-best-eyebrow">✦ Ngày vượng khí nhất tuần</span>
                <strong class="week-summary-card__headline" id="week-best-day-title">---</strong>
                <p class="week-summary-card__desc" id="week-best-day-reason">Đang chấm điểm cát khí...</p>
                <span class="week-summary-card__cta">Chuyển tới ngày này &#8594;</span>
            </button>

            <!-- Ô 3: Lời khuyên tổng quan vận khí tuần -->
            <article class="week-summary-card">
                <span class="week-summary-card__eyebrow" id="week-advice-eyebrow">Nhịp khí &amp; Tiết lệnh tuần</span>
                <strong class="week-summary-card__headline" id="week-advice-headline">---</strong>
                <p class="week-summary-card__desc" id="week-advice-text">Đang phân tích tiết khí và hành sự tuần...</p>
            </article>
        </div>
    </section>

    <!-- ==================== TẦNG 3: BIỂU ĐỒ NHỊP CÁT KHÍ 7 NGÀY (WEEKLY PULSE CHART) ==================== -->
    <section class="week-pulse" aria-label="Biểu đồ nhịp cát khí 7 ngày trong tuần">
        <header class="week-pulse__header">
            <div>
                <h2 class="week-pulse__title">Nhịp Cát Khí &amp; Vận Trình 7 Ngày</h2>
                <p class="week-pulse__sub" id="week-pulse-sub">
                    Chấm điểm tổng hợp theo Hoàng/Hắc Đạo, Thập Nhị Kiến Trừ &amp; Nhị Thập Bát Tú. Bấm từng cột để xem
                    chi tiết ngày.
                </p>
            </div>
            <span class="week-pulse__mode-pill" id="week-pulse-mode-pill">Chế độ Tổng quan</span>
        </header>

        <div
            class="week-pulse__chart"
            id="week-pulse-chart"
            role="group"
            aria-label="Biểu đồ cột điểm cát khí 7 ngày"
        ></div>
    </section>

    <!-- ==================== TẦNG 4: SỰ KIỆN ÂM-DƯƠNG LỊCH & NHẮC VIỆC TRONG TUẦN ==================== -->
    <section class="week-agenda" aria-label="Sự kiện, ngày lễ và ghi chú nhắc việc trong tuần">
        <!-- Cột trái: Sự kiện, ngày lễ, Mùng 1 / Rằm / Giao tiết khí -->
        <article class="week-agenda__card">
            <header class="week-agenda__head">
                <div>
                    <h2 class="week-agenda__title">Ngày Lễ &amp; Dấu Mốc Trong Tuần</h2>
                    <p class="week-agenda__sub">Tự động nhận diện lễ Việt Nam, ngày Rằm, Mùng 1 và giao Tiết khí.</p>
                </div>
                <span class="week-agenda__count" id="week-events-count">0 mốc</span>
            </header>

            <div class="week-agenda__list" id="week-events-list"></div>
        </article>

        <!-- Cột phải: Nhắc việc & Ghi chú cá nhân trong tuần -->
        <article class="week-agenda__card">
            <header class="week-agenda__head">
                <div>
                    <h2 class="week-agenda__title">Lịch Hẹn &amp; Nhắc Việc Tuần Này</h2>
                    <p class="week-agenda__sub">Ghi chú nhanh lịch hẹn gắn theo từng ngày trong tuần đang xem.</p>
                </div>
                <span class="week-agenda__count" id="week-tasks-count">0 việc</span>
            </header>

            <form class="week-agenda__form" id="week-task-form" autocomplete="off">
                <label for="week-task-day-select" class="clock-page__sr-only">Chọn ngày trong tuần</label>
                <select
                    id="week-task-day-select"
                    class="week-agenda__select"
                    aria-label="Chọn ngày gắn nhắc việc"
                ></select>

                <label for="week-task-input" class="clock-page__sr-only">Nội dung nhắc việc</label>
                <input
                    type="text"
                    id="week-task-input"
                    class="week-agenda__input"
                    maxlength="120"
                    placeholder="VD: Ký hợp đồng giờ Thìn, cúng Rằm, họp đối tác..."
                    required
                />

                <button type="submit" class="week-agenda__submit-btn">+ Thêm</button>
            </form>

            <ul class="week-agenda__tasks" id="week-tasks-list" aria-label="Danh sách nhắc việc trong tuần"></ul>
        </article>
    </section>

    <!-- ==================== MODAL GIẢI NGHĨA TIẾT KHÍ / TRỰC / GIỜ HOÀNG-HẮC ĐẠO ==================== -->
    <div
        class="day-term-modal"
        id="week-term-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="week-term-modal-title"
        hidden
    >
        <div class="day-term-modal__backdrop" id="week-term-modal-backdrop" aria-hidden="true"></div>

        <div class="day-term-modal__dialog" role="document">
            <header class="day-term-modal__header">
                <div class="day-term-modal__title-group">
                    <span class="day-term-modal__category" id="week-term-modal-category">Giải Nghĩa Phong Thủy</span>
                    <h3 class="day-term-modal__title" id="week-term-modal-title">---</h3>
                </div>

                <button
                    type="button"
                    class="day-term-modal__close"
                    id="week-term-modal-close"
                    aria-label="Đóng hộp thoại giải nghĩa"
                    title="Đóng (Esc)"
                >
                    &#10005;
                </button>
            </header>

            <div class="day-term-modal__body">
                <div class="day-term-modal__visual" id="week-term-modal-visual"></div>

                <div class="day-term-modal__content">
                    <div class="day-term-modal__meta-pills" id="week-term-modal-pills"></div>

                    <div class="day-term-modal__box">
                        <h4 class="day-term-modal__box-title" id="week-term-modal-desc-title">
                            Ý nghĩa &amp; Luận giải
                        </h4>
                        <p class="day-term-modal__desc" id="week-term-modal-desc"></p>
                    </div>

                    <div class="day-term-modal__box day-term-modal__box--advice">
                        <h4 class="day-term-modal__box-title" id="week-term-modal-advice-title">
                            Gợi ý ứng dụng thực tế
                        </h4>
                        <p class="day-term-modal__advice" id="week-term-modal-advice"></p>
                    </div>
                </div>
            </div>

            <footer class="day-term-modal__footer">
                <button type="button" class="btn day-term-modal__btn-close" id="week-term-modal-cancel">
                    Đóng lại
                </button>

                <a href="./day.html" class="btn day-term-modal__btn-seo" id="week-term-modal-seo-link">
                    <span id="week-term-modal-seo-label">Xem chi tiết đầy đủ</span>
                    <span aria-hidden="true">&#8594;</span>
                </a>
            </footer>
        </div>
    </div>
</section>
```

## year-calendar.html (374 dòng)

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
                <details
                    class="bento-picker bento-picker--sm js-cal-dropdown year-cal-app__dropdown"
                    id="cal-year-dropdown"
                >
                    <summary
                        class="bento-picker__summary"
                        aria-label="Chọn năm tra cứu từ 1900 đến 2100"
                        aria-expanded="false"
                        aria-controls="year-dropdown-popover"
                        title="Mở bảng chọn năm (1900 – 2100)"
                    >
                        <span class="bento-picker__summary-text" id="cal-year-label">Năm ----</span>
                        <img
                            src="./assets/icons/arrow-down.svg"
                            alt=""
                            aria-hidden="true"
                            class="bento-picker__arrow icon"
                        />
                    </summary>

                    <div
                        class="bento-picker__popover bento-picker__popover--years bento-picker__popover--align-right"
                        id="year-dropdown-popover"
                    >
                        <div class="bento-picker__search-wrap">
                            <label for="year-search-input" class="clock-page__sr-only">Nhập năm từ 1900 đến 2100</label>
                            <input
                                type="search"
                                id="year-search-input"
                                class="bento-picker__search"
                                data-picker-search
                                inputmode="numeric"
                                placeholder="Gõ năm (VD: 1987, 2026)..."
                                autocomplete="off"
                            />
                        </div>
                        <div class="bento-picker__nav">
                            <button
                                type="button"
                                class="bento-picker__step"
                                id="year-prev-range"
                                aria-label="Lùi 12 năm"
                                title="Lùi 12 năm"
                            >
                                &#10094;
                            </button>
                            <span class="bento-picker__range" id="year-range-label">2020 – 2031</span>
                            <button
                                type="button"
                                class="bento-picker__step"
                                id="year-next-range"
                                aria-label="Tiến 12 năm"
                                title="Tiến 12 năm"
                            >
                                &#10095;
                            </button>
                        </div>
                        <ul
                            class="bento-picker__grid bento-picker__grid--years"
                            id="year-dropdown-list"
                            role="listbox"
                            aria-label="Danh sách năm theo cụm 12 năm"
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

        <div
            class="segmented-control segmented-control--sm segmented-control--pill year-spotlight__layout-switch"
            id="year-layout-switch"
            role="radiogroup"
            aria-label="Chuyển kiểu hiển thị lưới 12 tháng"
            style="--seg-count: 2; --seg-index: 0"
        >
            <button
                type="button"
                class="segmented-control__item is-active"
                data-layout-mode="4col"
                aria-pressed="true"
                title="Hiển thị 4 cột gọn gàng"
            >
                <span>4 cột</span>
            </button>
            <button
                type="button"
                class="segmented-control__item"
                data-layout-mode="quarter"
                aria-pressed="false"
                title="Hiển thị 3 cột chia theo 4 Quý (Quý I – IV)"
            >
                <span>Theo 4 Quý</span>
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
        <article class="year-milestone-card year-milestone-card--terms" id="year-terms-section">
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
</section>
```
