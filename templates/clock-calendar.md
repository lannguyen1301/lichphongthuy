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
                    aria-controls="clock-pillar-modal"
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
                    <span class="clock-hero__coord-ext" aria-hidden="true"
                        ><i class="ui-ico ui-ico--arrow-up-right" aria-hidden="true"></i
                    ></span>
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
                <div itemprop="geo" itemscope itemtype="https://schema.org/GeoCoordinates">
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
                            <span aria-hidden="true"
                                ><i class="ui-ico ui-ico--arrow-up-right" aria-hidden="true"></i
                            ></span>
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
                            Đăng nhập để xem lời khuyên riêng theo tuổi &amp; mệnh
                            <i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i>
                        </a>
                        <button
                            type="button"
                            class="clock-advice-box__detail-btn"
                            id="clock-advice-modal-btn"
                            aria-haspopup="dialog"
                            aria-controls="clock-pillar-modal"
                        >
                            Luận giải đầy đủ <i class="ui-ico ui-ico--arrow-up-right" aria-hidden="true"></i>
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
                        aria-controls="clock-pillar-modal"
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
                                <span class="clock-pillar-card__hint" aria-hidden="true"
                                    >Chi tiết <i class="ui-ico ui-ico--arrow-up-right" aria-hidden="true"></i
                                ></span>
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
                        aria-controls="clock-pillar-modal"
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
                                <span class="clock-pillar-card__hint" aria-hidden="true"
                                    >Chi tiết <i class="ui-ico ui-ico--arrow-up-right" aria-hidden="true"></i
                                ></span>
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
                        aria-controls="clock-pillar-modal"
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
                                <span class="clock-pillar-card__hint" aria-hidden="true"
                                    >Chi tiết <i class="ui-ico ui-ico--arrow-up-right" aria-hidden="true"></i
                                ></span>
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
                        aria-controls="clock-pillar-modal"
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
                                <span class="clock-pillar-card__hint" aria-hidden="true"
                                    >Chi tiết <i class="ui-ico ui-ico--arrow-up-right" aria-hidden="true"></i
                                ></span>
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
                <h2 class="clock-zodiac-section__title">
                    12 Canh Giờ Trong Ngày (Tý <i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i> Hợi)
                </h2>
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
                    <i class="ui-ico ui-ico--close" aria-hidden="true"></i>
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
                    <span aria-hidden="true"><i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i></span>
                </a>
            </footer>
        </div>
    </div>
</section>
```
