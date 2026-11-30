# templates folder

## utilities folder

### clock.html

```html
<!-- templates/utilities/clock.html -->
<!-- ==================== 1.1. ĐỒNG HỒ BẤM GIỜ BENTO ==================== -->
<div class="util-subpanel" data-subpanel="stopwatch">
    <div class="util-card util-clock-card">
        <header class="util-card__head">
            <div>
                <h2 class="util-card__title">Đồng Hồ Bấm Giờ Thể Thao (Stopwatch)</h2>
                <p class="util-card__sub">
                    Đo thời gian chính xác đến 1/100 giây, tự động phân tích vòng nhanh nhất, chậm nhất và tốc độ trung
                    bình theo thời gian thực
                </p>
            </div>
            <span class="util-card__tag" id="sw-head-badge" data-clock-state="idle">Chuẩn 1/100s</span>
        </header>

        <div class="util-sw-bento" id="sw-bento-root" data-clock-state="idle">
            <!-- Đảo Trái (7 cột): Hero Số Lớn + Cụm Điều Khiển -->
            <div class="util-sw-hero">
                <div class="util-sw-hero__top">
                    <span class="util-clock-stage__tag" id="sw-status-tag">
                        <span class="util-live-dot" aria-hidden="true"></span>
                        <span id="sw-status-text">Sẵn sàng bấm giờ</span>
                    </span>
                    <span class="util-sw-hero__hint">Độ phân giải 10ms</span>
                </div>

                <div class="util-sw-hero__stage">
                    <div class="util-sw-hero__digits" role="timer" aria-live="off">
                        <span id="sw-main-display">00:00:00</span>
                        <small id="sw-ms-display">.00</small>
                    </div>
                </div>

                <div class="util-sw-hero__dock" role="group" aria-label="Điều khiển bấm giờ">
                    <button type="button" class="btn util-btn util-btn--primary" id="sw-start-btn">
                        <span>&#9654; Bắt đầu</span>
                    </button>
                    <button type="button" class="btn util-btn util-btn--secondary" id="sw-lap-btn" disabled>
                        <span>&#9632; Ngắt (Vòng)</span>
                    </button>
                    <button type="button" class="btn util-btn util-btn--outline" id="sw-reset-btn">
                        <span>&#8635; Đặt lại</span>
                    </button>
                </div>
            </div>

            <!-- Đảo Phải (5 cột): Cụm Bento Telemetry Bất Đối Xứng + Nhật Ký Vòng -->
            <div class="util-sw-side">
                <div class="util-sw-stats" aria-label="Thống kê nhanh các vòng bấm giờ">
                    <article class="util-sw-stat util-sw-stat--accent">
                        <span class="util-sw-stat__label">Số vòng</span>
                        <strong class="util-sw-stat__val" id="sw-stat-count">00</strong>
                        <small class="util-sw-stat__sub">Đã ghi nhận</small>
                    </article>

                    <article class="util-sw-stat util-sw-stat--best">
                        <div class="util-sw-stat__head">
                            <span class="util-sw-stat__label">Nhanh nhất</span>
                            <small class="util-sw-stat__pill" id="sw-stat-best-tag">Chưa có</small>
                        </div>
                        <strong class="util-sw-stat__val" id="sw-stat-best">--:--.--</strong>
                    </article>

                    <article class="util-sw-stat util-sw-stat--worst">
                        <div class="util-sw-stat__head">
                            <span class="util-sw-stat__label">Chậm nhất</span>
                            <small class="util-sw-stat__pill" id="sw-stat-worst-tag">Chưa có</small>
                        </div>
                        <strong class="util-sw-stat__val" id="sw-stat-worst">--:--.--</strong>
                    </article>

                    <article class="util-sw-stat util-sw-stat--avg">
                        <div class="util-sw-stat__avg-info">
                            <span class="util-sw-stat__label">Trung bình mỗi chặng</span>
                            <small class="util-sw-stat__sub">Tốc độ ổn định</small>
                        </div>
                        <strong class="util-sw-stat__val" id="sw-stat-avg">--:--.--</strong>
                    </article>
                </div>

                <div class="util-sw-laps">
                    <div class="util-sw-laps__head">
                        <h3 class="util-sw-laps__title">Nhật ký các vòng (Laps)</h3>
                        <span class="util-sw-laps__col-hint">Chặng / Tổng</span>
                    </div>
                    <div class="util-sw-laps__body" id="sw-laps-body" role="list" aria-live="polite"></div>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- ==================== 1.2. ĐỒNG HỒ ĐẾM NGƯỢC BENTO ==================== -->
<div class="util-subpanel" data-subpanel="timer" hidden>
    <div class="util-card util-clock-card">
        <header class="util-card__head">
            <div>
                <h2 class="util-card__title">Đặt Đồng Hồ Hẹn Giờ (Đếm Ngược Bento)</h2>
                <p class="util-card__sub">
                    Vòng tiến độ rộng thoáng theo thời gian thực, chọn nhanh mốc Bento và lưu lịch sử hẹn giờ tự động
                </p>
            </div>
            <span class="util-card__tag" id="cd-status-badge" data-clock-state="idle">Đang chờ</span>
        </header>

        <div class="util-cd-bento" id="cd-bento-root" data-clock-state="idle">
            <!-- Đảo 1 (7 cột): Vòng Tròn Tiến Độ Rộng + Tag % Nổi Bật -->
            <div class="util-cd-hero">
                <div class="util-cd-hero__top">
                    <span class="util-clock-stage__tag" id="cd-active-title-label">Đồng hồ đếm ngược</span>
                    <span class="util-cd-hero__pct" id="cd-progress-pct" aria-label="Phần trăm thời gian còn lại">
                        100%
                    </span>
                </div>

                <div class="util-cd-ring-stage">
                    <svg class="util-cd-ring" viewBox="0 0 260 260" aria-hidden="true">
                        <circle class="util-cd-ring__track" cx="130" cy="130" r="116"></circle>
                        <circle class="util-cd-ring__fill" id="cd-progress-ring" cx="130" cy="130" r="116"></circle>
                    </svg>

                    <div class="util-cd-ring-stage__inner">
                        <div class="util-cd-hero__digits" id="cd-display-digits" role="timer" aria-live="off">
                            00:05:00
                        </div>
                        <span class="util-cd-hero__end-at" id="cd-end-at-label">Nhấn Bắt đầu để đếm ngược</span>
                    </div>
                </div>

                <div class="util-cd-hero__dock" role="group" aria-label="Điều khiển đếm ngược">
                    <button type="button" class="btn util-btn util-btn--primary" id="cd-start-btn">
                        <span>&#9654; Bắt đầu hẹn giờ</span>
                    </button>
                    <button type="button" class="btn util-btn util-btn--outline" id="cd-reset-btn">
                        <span>&#8635; Đặt lại</span>
                    </button>
                </div>
            </div>

            <!-- Đảo 2 (5 cột): Lưới Bento Mốc Thời Gian Số To Rõ -->
            <div class="util-cd-presets-card">
                <div class="util-cd-presets-card__head">
                    <h3 class="util-cd-presets-card__title">Mốc chọn nhanh</h3>
                    <span class="util-cd-presets-card__hint">1 chạm đặt giờ</span>
                </div>

                <div class="util-cd-presets-bento" role="group" aria-label="Mốc thời gian đếm ngược nhanh">
                    <button
                        type="button"
                        class="util-preset-tile util-preset-tile--wide is-active"
                        data-cd-preset="300"
                        aria-pressed="true"
                    >
                        <div class="util-preset-tile__head">
                            <span class="util-preset-tile__tag">Phổ biến</span>
                            <span class="util-preset-tile__unit">phút</span>
                        </div>
                        <strong class="util-preset-tile__num">05</strong>
                        <span class="util-preset-tile__desc">Giải lao ngắn</span>
                    </button>

                    <button
                        type="button"
                        class="util-preset-tile util-preset-tile--wide"
                        data-cd-preset="900"
                        aria-pressed="false"
                    >
                        <div class="util-preset-tile__head">
                            <span class="util-preset-tile__tag">Hiệu suất</span>
                            <span class="util-preset-tile__unit">phút</span>
                        </div>
                        <strong class="util-preset-tile__num">15</strong>
                        <span class="util-preset-tile__desc">Tập trung nhanh</span>
                    </button>

                    <button type="button" class="util-preset-tile" data-cd-preset="15" aria-pressed="false">
                        <strong class="util-preset-tile__num">15</strong>
                        <span class="util-preset-tile__unit">giây</span>
                        <span class="util-preset-tile__desc">Khởi động</span>
                    </button>

                    <button type="button" class="util-preset-tile" data-cd-preset="30" aria-pressed="false">
                        <strong class="util-preset-tile__num">30</strong>
                        <span class="util-preset-tile__unit">giây</span>
                        <span class="util-preset-tile__desc">Nghỉ hiệp</span>
                    </button>

                    <button type="button" class="util-preset-tile" data-cd-preset="60" aria-pressed="false">
                        <strong class="util-preset-tile__num">01</strong>
                        <span class="util-preset-tile__unit">phút</span>
                        <span class="util-preset-tile__desc">Nhịp nhanh</span>
                    </button>

                    <button type="button" class="util-preset-tile" data-cd-preset="600" aria-pressed="false">
                        <strong class="util-preset-tile__num">10</strong>
                        <span class="util-preset-tile__unit">phút</span>
                        <span class="util-preset-tile__desc">Thiền nhẹ</span>
                    </button>

                    <button
                        type="button"
                        class="util-preset-tile util-preset-tile--wide"
                        data-cd-preset="1800"
                        aria-pressed="false"
                    >
                        <div class="util-preset-tile__head">
                            <span class="util-preset-tile__tag">Sâu</span>
                            <span class="util-preset-tile__unit">phút</span>
                        </div>
                        <strong class="util-preset-tile__num">30</strong>
                        <span class="util-preset-tile__desc">Đọc sách / Học bài</span>
                    </button>

                    <button
                        type="button"
                        class="util-preset-tile util-preset-tile--wide"
                        data-cd-preset="3600"
                        aria-pressed="false"
                    >
                        <div class="util-preset-tile__head">
                            <span class="util-preset-tile__tag">Chặn lớn</span>
                            <span class="util-preset-tile__unit">giờ</span>
                        </div>
                        <strong class="util-preset-tile__num">01</strong>
                        <span class="util-preset-tile__desc">Phiên làm việc</span>
                    </button>
                </div>
            </div>

            <!-- Đảo 3 (7 cột): Bộ chỉnh Giờ : Phút : Giây -->
            <div class="util-cd-steppers-card">
                <span class="util-field__label">Tùy chỉnh thủ công (Giờ : Phút : Giây)</span>
                <div class="util-stepper-grid">
                    <div class="util-stepper-box">
                        <label for="cd-input-hours" class="util-stepper-box__label">Số Giờ</label>
                        <div class="util-stepper-box__ctrl">
                            <button
                                type="button"
                                class="util-stepper-box__btn"
                                data-step-target="cd-input-hours"
                                data-step="-1"
                                aria-label="Giảm số giờ"
                            >
                                &#8722;
                            </button>
                            <input
                                type="number"
                                inputmode="numeric"
                                id="cd-input-hours"
                                class="util-stepper-box__input"
                                min="0"
                                max="99"
                                value="0"
                            />
                            <button
                                type="button"
                                class="util-stepper-box__btn"
                                data-step-target="cd-input-hours"
                                data-step="1"
                                aria-label="Tăng số giờ"
                            >
                                &#43;
                            </button>
                        </div>
                    </div>

                    <div class="util-stepper-box">
                        <label for="cd-input-minutes" class="util-stepper-box__label">Số Phút</label>
                        <div class="util-stepper-box__ctrl">
                            <button
                                type="button"
                                class="util-stepper-box__btn"
                                data-step-target="cd-input-minutes"
                                data-step="-1"
                                aria-label="Giảm số phút"
                            >
                                &#8722;
                            </button>
                            <input
                                type="number"
                                inputmode="numeric"
                                id="cd-input-minutes"
                                class="util-stepper-box__input"
                                min="0"
                                max="59"
                                value="5"
                            />
                            <button
                                type="button"
                                class="util-stepper-box__btn"
                                data-step-target="cd-input-minutes"
                                data-step="1"
                                aria-label="Tăng số phút"
                            >
                                &#43;
                            </button>
                        </div>
                    </div>

                    <div class="util-stepper-box">
                        <label for="cd-input-seconds" class="util-stepper-box__label">Số Giây</label>
                        <div class="util-stepper-box__ctrl">
                            <button
                                type="button"
                                class="util-stepper-box__btn"
                                data-step-target="cd-input-seconds"
                                data-step="-1"
                                aria-label="Giảm số giây"
                            >
                                &#8722;
                            </button>
                            <input
                                type="number"
                                inputmode="numeric"
                                id="cd-input-seconds"
                                class="util-stepper-box__input"
                                min="0"
                                max="59"
                                value="0"
                            />
                            <button
                                type="button"
                                class="util-stepper-box__btn"
                                data-step-target="cd-input-seconds"
                                data-step="1"
                                aria-label="Tăng số giây"
                            >
                                &#43;
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Đảo 4 (5 cột): Nhãn & Nhạc chuông -->
            <div class="util-sound-bento util-cd-sound-card">
                <div class="util-field">
                    <label for="cd-input-title" class="util-field__label">Tiêu đề hẹn giờ</label>
                    <input
                        type="text"
                        id="cd-input-title"
                        class="util-field__input"
                        value="Đồng hồ đếm ngược"
                        placeholder="Nhập tên công việc..."
                    />
                </div>

                <div class="util-sound-bento__row">
                    <div class="util-sound-bento__info">
                        <span class="util-field__label">Âm báo chuông</span>
                        <strong class="util-sound-bento__name" id="cd-sound-file-label">
                            Chuông mặc định (Hợp âm Ngũ Hành)
                        </strong>
                    </div>

                    <div class="util-sound-bento__actions">
                        <input type="file" id="cd-audio-file" accept="audio/*" hidden />
                        <button
                            type="button"
                            class="btn util-btn util-btn--outline util-btn--sm"
                            id="cd-upload-sound-btn"
                            title="Chọn file nhạc MP3/WAV/M4A từ thiết bị"
                        >
                            <span>📁 Chọn nhạc</span>
                        </button>
                        <button
                            type="button"
                            class="btn util-btn util-btn--secondary util-btn--sm"
                            id="cd-test-sound-btn"
                        >
                            <span>Nghe thử</span>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Đảo 5 (12 cột): Lịch sử phiên đếm ngược (Lưu localStorage) -->
            <div class="util-cd-history-card">
                <div class="util-cd-presets-card__head">
                    <h3 class="util-cd-presets-card__title">Lịch sử hẹn giờ gần đây</h3>
                    <span class="util-cd-presets-card__hint">Tự lưu trên trình duyệt • Bấm để nạp lại</span>
                </div>
                <div class="util-cd-history-grid" id="cd-history-body" aria-live="polite"></div>
            </div>
        </div>
    </div>
</div>

<!-- ==================== 1.3. ĐỒNG HỒ BÁO THỨC BENTO ==================== -->
<div class="util-subpanel" data-subpanel="alarm" hidden>
    <div class="util-card util-clock-card">
        <header class="util-card__head">
            <div>
                <h2 class="util-card__title">Đặt Thời Gian Báo Thức Thông Minh</h2>
                <p class="util-card__sub">
                    Tự động lưu trên thiết bị không cần đăng nhập, tính giờ còn lại tới báo thức gần nhất và hỗ trợ Báo
                    lại 5 phút (Snooze)
                </p>
            </div>
            <span class="util-card__tag" id="al-live-clock-pill">Giờ hiện tại: --:--:--</span>
        </header>

        <div class="util-alarm-ring-banner" id="al-ringing-banner" role="alert" aria-live="assertive" hidden>
            <div class="util-alarm-ring-banner__info">
                <span class="util-alarm-ring-banner__tag">Đang đổ chuông báo thức</span>
                <strong id="al-ringing-title">Đến giờ báo thức!</strong>
            </div>
            <div class="util-alarm-ring-banner__btns">
                <button type="button" class="btn util-btn util-btn--secondary" id="al-snooze-btn">
                    <span>Báo lại sau 5 phút</span>
                </button>
                <button type="button" class="btn util-btn util-btn--primary" id="al-stop-ring-btn">
                    <span>Tắt chuông</span>
                </button>
            </div>
        </div>

        <!-- Tầng Trên: Hero Báo Thức Kế Tiếp (5 cột) + Composer (7 cột) -->
        <div class="util-al-bento">
            <aside class="util-al-hero" id="al-next-hero" aria-live="polite">
                <div class="util-al-hero__top">
                    <span class="util-al-hero__pill" id="al-active-count">1 đang bật</span>
                    <span class="util-al-hero__badge">Kế tiếp</span>
                </div>

                <div class="util-al-hero__body">
                    <span class="util-al-hero__eyebrow">Báo thức gần nhất</span>
                    <strong class="util-al-hero__time" id="al-next-time">06:30</strong>
                    <p class="util-al-hero__title" id="al-next-title">Dậy học bài &amp; Tập thể dục</p>
                </div>

                <footer class="util-al-hero__foot">
                    <span class="util-al-hero__countdown" id="al-next-countdown">Đang tính thời gian còn lại...</span>
                </footer>

                <img src="./assets/icons/clock.svg" alt="" aria-hidden="true" class="util-al-hero__watermark" />
            </aside>

            <div class="util-al-composer">
                <div class="util-al-composer__top">
                    <div>
                        <span class="util-field__label">Thiết lập giờ báo thức</span>
                        <strong class="util-al-composer__preview" id="al-preview-time">06:30</strong>
                    </div>

                    <div class="util-al-quick-chips" role="group" aria-label="Chọn nhanh khung giờ">
                        <button type="button" class="util-al-quick-chip" data-al-quick="05:30">05:30</button>
                        <button type="button" class="util-al-quick-chip" data-al-quick="06:00">06:00</button>
                        <button type="button" class="util-al-quick-chip" data-al-quick="07:00">07:00</button>
                        <button type="button" class="util-al-quick-chip" data-al-quick="12:00">12:00</button>
                        <button type="button" class="util-al-quick-chip" data-al-quick="22:30">22:30</button>
                    </div>
                </div>

                <div class="util-al-composer__time-row">
                    <div class="util-stepper-box">
                        <label for="al-input-hour" class="util-stepper-box__label">Giờ (00 - 23)</label>
                        <div class="util-stepper-box__ctrl">
                            <button
                                type="button"
                                class="util-stepper-box__btn"
                                data-step-target="al-input-hour"
                                data-step="-1"
                                aria-label="Giảm giờ báo thức"
                            >
                                &#8722;
                            </button>
                            <input
                                type="number"
                                inputmode="numeric"
                                id="al-input-hour"
                                class="util-stepper-box__input"
                                min="0"
                                max="23"
                                value="6"
                            />
                            <button
                                type="button"
                                class="util-stepper-box__btn"
                                data-step-target="al-input-hour"
                                data-step="1"
                                aria-label="Tăng giờ báo thức"
                            >
                                &#43;
                            </button>
                        </div>
                    </div>

                    <span class="util-al-composer__colon" aria-hidden="true">:</span>

                    <div class="util-stepper-box">
                        <label for="al-input-minute" class="util-stepper-box__label">Phút (00 - 59)</label>
                        <div class="util-stepper-box__ctrl">
                            <button
                                type="button"
                                class="util-stepper-box__btn"
                                data-step-target="al-input-minute"
                                data-step="-1"
                                aria-label="Giảm phút báo thức"
                            >
                                &#8722;
                            </button>
                            <input
                                type="number"
                                inputmode="numeric"
                                id="al-input-minute"
                                class="util-stepper-box__input"
                                min="0"
                                max="59"
                                value="30"
                            />
                            <button
                                type="button"
                                class="util-stepper-box__btn"
                                data-step-target="al-input-minute"
                                data-step="1"
                                aria-label="Tăng phút báo thức"
                            >
                                &#43;
                            </button>
                        </div>
                    </div>
                </div>

                <div class="util-form-grid util-form-grid--2cols">
                    <div class="util-field">
                        <label for="al-input-title" class="util-field__label">Tên báo thức</label>
                        <input
                            type="text"
                            id="al-input-title"
                            class="util-field__input"
                            value="Dậy học bài &amp; Tập thể dục"
                            placeholder="Ví dụ: Họp sáng, Uống thuốc..."
                        />
                    </div>

                    <div class="util-field">
                        <span class="util-field__label" id="al-repeat-label">Chế độ lặp lại</span>
                        <details class="bazi-picker js-cal-dropdown" id="al-repeat-dropdown">
                            <summary
                                class="bazi-picker__summary"
                                aria-labelledby="al-repeat-label al-repeat-text"
                                aria-expanded="false"
                                aria-controls="al-repeat-list"
                            >
                                <span class="bazi-picker__summary-text" id="al-repeat-text" data-repeat-val="Hằng ngày">
                                    Hằng ngày
                                </span>
                                <img
                                    src="./assets/icons/arrow-down.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="bazi-picker__arrow icon"
                                />
                            </summary>
                            <div class="bazi-picker__popover">
                                <ul
                                    class="bazi-picker__list"
                                    id="al-repeat-list"
                                    role="listbox"
                                    aria-label="Chọn chế độ lặp lại báo thức"
                                >
                                    <li>
                                        <button
                                            type="button"
                                            role="option"
                                            aria-selected="true"
                                            class="bazi-picker__option is-selected"
                                            data-al-repeat="Hằng ngày"
                                        >
                                            Hằng ngày
                                        </button>
                                    </li>
                                    <li>
                                        <button
                                            type="button"
                                            role="option"
                                            aria-selected="false"
                                            class="bazi-picker__option"
                                            data-al-repeat="Thứ 2 – Thứ 6"
                                        >
                                            Thứ 2 – Thứ 6
                                        </button>
                                    </li>
                                    <li>
                                        <button
                                            type="button"
                                            role="option"
                                            aria-selected="false"
                                            class="bazi-picker__option"
                                            data-al-repeat="Cuối tuần (T7, CN)"
                                        >
                                            Cuối tuần (T7, CN)
                                        </button>
                                    </li>
                                    <li>
                                        <button
                                            type="button"
                                            role="option"
                                            aria-selected="false"
                                            class="bazi-picker__option"
                                            data-al-repeat="Chỉ một lần"
                                        >
                                            Chỉ một lần
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        </details>
                    </div>
                </div>

                <div class="util-al-composer__footer">
                    <div class="util-al-composer__sound">
                        <input type="file" id="al-audio-file" accept="audio/*" hidden />
                        <strong class="util-sound-bento__name" id="al-sound-file-label">
                            🔔 Chuông mặc định (Hợp âm Ngũ Hành)
                        </strong>
                        <div class="util-sound-bento__actions">
                            <button
                                type="button"
                                class="btn util-btn util-btn--outline util-btn--sm"
                                id="al-upload-sound-btn"
                            >
                                <span>📁 Chọn nhạc</span>
                            </button>
                            <button
                                type="button"
                                class="btn util-btn util-btn--secondary util-btn--sm"
                                id="al-test-sound-btn"
                            >
                                <span>Nghe thử</span>
                            </button>
                        </div>
                    </div>

                    <button type="button" class="btn util-btn util-btn--primary" id="al-add-btn">
                        <span>+ Lưu báo thức</span>
                    </button>
                </div>

                <p class="util-al-composer__hint" id="al-form-hint" aria-live="polite" hidden></p>
            </div>
        </div>

        <!-- Tầng Dưới: Bento Deck Báo Thức (Tự khóa 12 cột mỗi hàng, không chừa lỗ trống) -->
        <div class="util-al-deck">
            <div class="util-cd-presets-card__head">
                <h3 class="util-cd-presets-card__title">Bộ sưu tập báo thức của bạn</h3>
                <span class="util-cd-presets-card__hint" id="al-total-hint">Tự động sắp xếp theo giờ gần nhất</span>
            </div>
            <div class="util-alarms-bento" id="al-list-container"></div>
        </div>
    </div>
</div>
```

### util-iching.html

```html
<!-- templates/utilities/util-iching.html -->
<div class="util-card util-divination-card">
    <header class="util-card__head">
        <div>
            <span class="util-header__eyebrow">
                <img
                    src="./assets/icons/ying-yang-2.svg"
                    alt=""
                    aria-hidden="true"
                    class="util-header__eyebrow-icon icon"
                />
                <span>Chu Dịch Lục Thập Tứ Quái • 64 Lá Bài Chuẩn Văn Vương</span>
            </span>
            <h2 class="util-card__title">Gieo Quẻ Kinh Dịch (3 Đồng Xu Lục Hào)</h2>
            <p class="util-card__sub">
                Tĩnh tâm nghĩ về điều cần hỏi, nhấn Gieo Quẻ để tung 3 đồng xu 3D hoặc tra cứu trọn bộ 64 quẻ bên dưới
            </p>
        </div>
        <span class="util-card__tag" id="ic-head-status" data-status-code="dai_cat">64 Quẻ Chuẩn</span>
    </header>

    <!-- ==================== TẦNG 1: WORKSPACE BENTO KHÓA PHẲNG 2 CỘT ==================== -->
    <article
        class="util-iching-bento"
        id="ic-result-box"
        aria-live="polite"
        aria-atomic="true"
        data-hex-id="14"
        data-hex-slug="14-hoa-thien-dai-huu"
        data-element="metal"
        data-status-code="dai_cat"
        itemscope
        itemtype="https://schema.org/VisualArtwork"
    >
        <meta itemprop="artform" content="I Ching Illustrated Card 800x1200" />
        <meta itemprop="keywords" id="ic-schema-keywords" content="Sung túc, Rực rỡ, Thịnh vượng" />

        <!-- CỘT TRÁI: THẺ BÀI 2:3 + THANH HÀNH ĐỘNG NẰM TRONG CÙNG 1 KHỐI BENTO -->
        <div class="util-ic-poster-col">
            <figure
                class="util-ic-poster"
                id="ic-hex-stage"
                data-hex-num="14"
                data-ic-zoom="current"
                role="button"
                tabindex="0"
                aria-haspopup="dialog"
                aria-label="Phóng to lá bài Quẻ số 14: Hỏa Thiên Đại Hữu"
                title="Bấm hoặc nhấn Enter để phóng to ảnh lá bài"
            >
                <img
                    id="ic-hex-card-img"
                    src="./assets/images/iching/14-hoa-thien-dai-huu.webp"
                    alt="Tranh minh họa quẻ Hỏa Thiên Đại Hữu"
                    width="800"
                    height="1200"
                    decoding="async"
                    itemprop="image"
                />
                <figcaption class="util-ic-poster__zoom" aria-hidden="true">
                    <span class="util-ico util-ico--search" aria-hidden="true"></span>
                    <span>Phóng to lá bài</span>
                </figcaption>
            </figure>

            <div class="util-ic-poster-actions">
                <button type="button" class="btn util-btn util-btn--outline util-btn--sm" data-ic-modal="current">
                    <span class="util-ico util-ico--search" aria-hidden="true"></span>
                    <span>Xem nhanh</span>
                </button>
                <a
                    href="./iching-detail.html?slug=14-hoa-thien-dai-huu&num=14"
                    class="btn util-btn util-btn--primary util-btn--sm"
                    id="ic-detail-page-link"
                >
                    <span>Trang chi tiết &#8594;</span>
                </a>
            </div>
        </div>

        <!-- CỘT PHẢI: GIEO XU + ĐỊNH DANH & 6 HÀO + DẢI 4 THÔNG SỐ LỚN + LUẬN GIẢI -->
        <div class="util-iching-cards-stack">
            <!-- Hàng 1: Thanh Gieo 3 Đồng Xu 3D & Lịch sử -->
            <div class="util-ic-cast-strip">
                <div class="util-ic-cast-strip__row">
                    <div class="util-ic-cast-strip__left">
                        <div class="util-coins-stage util-coins-stage--compact" id="ic-coins-stage" aria-hidden="true">
                            <div class="util-coin" data-coin-idx="0" data-face="yang">
                                <div class="util-coin__inner">
                                    <span class="util-coin__face util-coin__face--yang">
                                        <img
                                            src="./assets/icons/iching/coin-yang.svg"
                                            alt=""
                                            width="128"
                                            height="128"
                                            decoding="async"
                                        />
                                    </span>
                                    <span class="util-coin__face util-coin__face--yin">
                                        <img
                                            src="./assets/icons/iching/coin-yin.svg"
                                            alt=""
                                            width="128"
                                            height="128"
                                            decoding="async"
                                        />
                                    </span>
                                </div>
                            </div>
                            <div class="util-coin" data-coin-idx="1" data-face="yin">
                                <div class="util-coin__inner">
                                    <span class="util-coin__face util-coin__face--yang">
                                        <img
                                            src="./assets/icons/iching/coin-yang.svg"
                                            alt=""
                                            width="128"
                                            height="128"
                                            decoding="async"
                                        />
                                    </span>
                                    <span class="util-coin__face util-coin__face--yin">
                                        <img
                                            src="./assets/icons/iching/coin-yin.svg"
                                            alt=""
                                            width="128"
                                            height="128"
                                            decoding="async"
                                        />
                                    </span>
                                </div>
                            </div>
                            <div class="util-coin" data-coin-idx="2" data-face="yang">
                                <div class="util-coin__inner">
                                    <span class="util-coin__face util-coin__face--yang">
                                        <img
                                            src="./assets/icons/iching/coin-yang.svg"
                                            alt=""
                                            width="128"
                                            height="128"
                                            decoding="async"
                                        />
                                    </span>
                                    <span class="util-coin__face util-coin__face--yin">
                                        <img
                                            src="./assets/icons/iching/coin-yin.svg"
                                            alt=""
                                            width="128"
                                            height="128"
                                            decoding="async"
                                        />
                                    </span>
                                </div>
                            </div>
                        </div>
                        <span class="util-ic-cast-strip__status" id="ic-cast-state-text">Sẵn sàng gieo 3 đồng xu</span>
                    </div>

                    <div class="util-ic-cast-strip__actions">
                        <button type="button" class="btn util-btn util-btn--primary util-btn--sm" id="ic-cast-btn">
                            <img
                                src="./assets/icons/ying-yang-2.svg"
                                alt=""
                                aria-hidden="true"
                                class="util-btn__svg-icon"
                            />
                            <span>Gieo Quẻ Ngay</span>
                        </button>
                        <a
                            href="#ic-catalog-section"
                            class="btn util-btn util-btn--outline util-btn--sm"
                            id="ic-jump-catalog-btn"
                        >
                            <span>64 Quẻ &#8595;</span>
                        </a>
                    </div>
                </div>

                <div class="util-ic-history" id="ic-history-wrap" hidden>
                    <span class="util-ic-history__label">Vừa gieo:</span>
                    <div
                        class="util-ic-history__list"
                        id="ic-history-list"
                        role="group"
                        aria-label="Các quẻ vừa gieo gần đây"
                    ></div>
                </div>
            </div>

            <!-- Hàng 2: Tên Quẻ & Từ khóa (Trái) | Đồ Hình 6 Hào gọn gàng (Phải) -->
            <div class="util-ic-mid-bento">
                <div class="util-div-detail-card util-ic-identity-card">
                    <div class="util-div-detail-card__head">
                        <span class="util-iching-result__num" id="ic-hex-number" data-status-code="dai_cat">
                            Quẻ #14 • Đại Cát
                        </span>
                        <span class="util-ic-hanzi-badge" id="ic-hex-hanzi" lang="zh-Hant">大有</span>
                    </div>

                    <h3 class="util-iching-result__name" id="ic-hex-name" itemprop="name">Hỏa Thiên Đại Hữu</h3>

                    <div class="util-ic-tags-row" id="ic-hex-images" aria-label="Tượng quẻ cổ học" hidden></div>
                    <ul class="util-ic-keywords" id="ic-hex-keywords" aria-label="Từ khóa cốt lõi của quẻ"></ul>

                    <blockquote class="util-ic-couplet" id="ic-hex-couplet" hidden>
                        <p id="ic-couplet-opening"></p>
                        <p id="ic-couplet-closing"></p>
                    </blockquote>
                </div>

                <aside class="util-div-detail-card util-ic-structure-box" aria-label="Đồ hình 6 hào">
                    <div class="util-div-detail-card__head">
                        <strong>Đồ Hình Lục Hào</strong>
                        <span class="util-ic-structure-card__code" id="ic-line-code">111101</span>
                    </div>
                    <div class="util-ic-structure-card__lines" id="ic-lines-visual" aria-hidden="true"></div>
                </aside>
            </div>

            <!-- Hàng 3: Dải 4 Thông Số Lớn (Ngoại quái • Nội quái • Ngũ hành • Âm/Dương) -->
            <div class="util-ic-stats-strip" aria-label="Thông số cấu trúc quẻ">
                <div class="util-ic-stat-tile">
                    <span>Ngoại quái (Trên)</span>
                    <strong id="ic-upper-trigram">☲ Ly • Lửa</strong>
                </div>
                <div class="util-ic-stat-tile">
                    <span>Nội quái (Dưới)</span>
                    <strong id="ic-lower-trigram">☰ Càn • Trời</strong>
                </div>
                <div class="util-ic-stat-tile">
                    <span>Ngũ hành quẻ</span>
                    <strong id="ic-hex-element-label">Hành Kim</strong>
                </div>
                <div class="util-ic-stat-tile">
                    <span>Tỷ lệ Âm / Dương</span>
                    <strong id="ic-hex-ratio">5 Dương • 1 Âm</strong>
                </div>
            </div>

            <!-- Hàng 4: Khối Luận Giải Liền Mạch (Thoán Từ | Tượng Từ + Lời khuyên) -->
            <div class="util-ic-meaning-grid">
                <div class="util-div-detail-card">
                    <strong>Thoán Từ (Lời quẻ)</strong>
                    <p id="ic-hex-judgment"></p>
                </div>

                <div class="util-div-detail-card">
                    <strong>Tượng Từ (Lời tượng)</strong>
                    <p id="ic-hex-image"></p>
                </div>
            </div>

            <div class="util-div-detail-card util-div-detail-card--highlight">
                <strong>Diễn giải &amp; Lời khuyên ứng dụng</strong>
                <p id="ic-hex-advice"></p>
            </div>
        </div>
    </article>

    <!-- ==================== TẦNG 2: BẢNG TRA CỨU 64 LÁ BÀI (LƯỚI 4 CỘT KHUNG VIỀN) ==================== -->
    <section class="util-iching-catalog" id="ic-catalog-section" aria-labelledby="ic-catalog-heading">
        <header class="util-card__head">
            <div>
                <h3 class="util-card__title" id="ic-catalog-heading">Bảng Tra Cứu Trọn Bộ 64 Lá Bài Kinh Dịch</h3>
                <p class="util-card__sub">
                    Bấm vào bất kỳ lá bài nào để xem nhanh trong hộp thoại, hoặc giữ Ctrl + Click để mở thẳng trang chi
                    tiết
                </p>
            </div>

            <div class="util-iching-catalog__tools">
                <div class="util-search-wrap" role="search">
                    <label for="ic-search-input" class="util-sr-only">Tìm kiếm trong 64 quẻ Kinh Dịch</label>
                    <input
                        type="search"
                        id="ic-search-input"
                        class="util-field__input"
                        placeholder="Tìm số, tên, Hán tự hoặc từ khóa: 14, Đại Hữu, Càn, 乾..."
                    />
                </div>
                <span class="util-card__tag" id="ic-catalog-count">64 / 64 quẻ</span>
            </div>
        </header>

        <div class="util-ic-filter-bar">
            <div class="util-ic-filter-group" id="ic-status-filters" role="group" aria-label="Lọc 64 quẻ theo cát hung">
                <button
                    type="button"
                    class="util-subfilter-btn is-active"
                    data-ic-status="all"
                    aria-pressed="true"
                    aria-controls="ic-catalog-grid"
                >
                    Tất cả (64)
                </button>
                <button
                    type="button"
                    class="util-subfilter-btn"
                    data-ic-status="dai_cat"
                    aria-pressed="false"
                    aria-controls="ic-catalog-grid"
                >
                    Đại Cát
                </button>
                <button
                    type="button"
                    class="util-subfilter-btn"
                    data-ic-status="cat"
                    aria-pressed="false"
                    aria-controls="ic-catalog-grid"
                >
                    Cát
                </button>
                <button
                    type="button"
                    class="util-subfilter-btn"
                    data-ic-status="binh_hoa"
                    aria-pressed="false"
                    aria-controls="ic-catalog-grid"
                >
                    Bình Hòa
                </button>
                <button
                    type="button"
                    class="util-subfilter-btn"
                    data-ic-status="tieu_hung"
                    aria-pressed="false"
                    aria-controls="ic-catalog-grid"
                >
                    Tiểu Hung
                </button>
                <button
                    type="button"
                    class="util-subfilter-btn"
                    data-ic-status="hung"
                    aria-pressed="false"
                    aria-controls="ic-catalog-grid"
                >
                    Hung
                </button>
            </div>

            <div
                class="util-ic-filter-group"
                id="ic-element-filters"
                role="group"
                aria-label="Lọc 64 quẻ theo Ngũ Hành"
            >
                <button
                    type="button"
                    class="util-al-quick-chip is-active"
                    data-ic-element="all"
                    aria-pressed="true"
                    aria-controls="ic-catalog-grid"
                >
                    5 Hành
                </button>
                <button
                    type="button"
                    class="util-al-quick-chip"
                    data-ic-element="metal"
                    aria-pressed="false"
                    aria-controls="ic-catalog-grid"
                >
                    Kim
                </button>
                <button
                    type="button"
                    class="util-al-quick-chip"
                    data-ic-element="wood"
                    aria-pressed="false"
                    aria-controls="ic-catalog-grid"
                >
                    Mộc
                </button>
                <button
                    type="button"
                    class="util-al-quick-chip"
                    data-ic-element="water"
                    aria-pressed="false"
                    aria-controls="ic-catalog-grid"
                >
                    Thủy
                </button>
                <button
                    type="button"
                    class="util-al-quick-chip"
                    data-ic-element="fire"
                    aria-pressed="false"
                    aria-controls="ic-catalog-grid"
                >
                    Hỏa
                </button>
                <button
                    type="button"
                    class="util-al-quick-chip"
                    data-ic-element="earth"
                    aria-pressed="false"
                    aria-controls="ic-catalog-grid"
                >
                    Thổ
                </button>
            </div>
        </div>

        <div
            class="util-iching-catalog-grid"
            id="ic-catalog-grid"
            role="group"
            aria-label="Danh sách 64 lá bài Kinh Dịch"
        ></div>
    </section>
</div>
```

### util-tarot.html

```html
<!-- templates/utilities/util-tarot.html -->
<div class="util-card util-divination-card">
    <header class="util-card__head">
        <div>
            <span class="util-header__eyebrow">
                <img
                    src="./assets/icons/sparkle.svg"
                    alt=""
                    aria-hidden="true"
                    class="util-header__eyebrow-icon icon"
                />
                <span>Bộ Bài Chuẩn 78 Lá • Major &amp; Minor Arcana</span>
            </span>
            <h2 class="util-card__title">Rút Bài Tarot Nhận Thông Điệp</h2>
            <p class="util-card__sub">
                Tĩnh tâm, chạm trực tiếp vào 1 lá bài trên quạt hoặc nhấn Tráo Bài để lật mở 3D lá bài của bạn
            </p>
        </div>
        <span class="util-card__tag" id="tr-head-badge">78 Lá Rider-Waite</span>
    </header>

    <!-- ==================== TẦNG 1: SÂN KHẤU QUẠT BÀI 9 LÁ ==================== -->
    <div class="util-tr-deck-bar">
        <div
            class="util-tarot-fan"
            id="tr-deck-fan"
            data-deck-state="idle"
            role="group"
            aria-label="Chọn 1 lá bài Tarot đang úp"
        >
            <button
                type="button"
                class="util-tarot-back util-tarot-back--edge"
                data-fan-idx="0"
                aria-pressed="false"
                aria-label="Chọn lá bài số 1"
            >
                <img
                    src="./assets/images/tarot/back.webp"
                    alt=""
                    aria-hidden="true"
                    width="800"
                    height="1200"
                    loading="lazy"
                    decoding="async"
                />
            </button>
            <button
                type="button"
                class="util-tarot-back"
                data-fan-idx="1"
                aria-pressed="false"
                aria-label="Chọn lá bài số 2"
            >
                <img
                    src="./assets/images/tarot/back.webp"
                    alt=""
                    aria-hidden="true"
                    width="800"
                    height="1200"
                    loading="lazy"
                    decoding="async"
                />
            </button>
            <button
                type="button"
                class="util-tarot-back"
                data-fan-idx="2"
                aria-pressed="false"
                aria-label="Chọn lá bài số 3"
            >
                <img
                    src="./assets/images/tarot/back.webp"
                    alt=""
                    aria-hidden="true"
                    width="800"
                    height="1200"
                    loading="lazy"
                    decoding="async"
                />
            </button>
            <button
                type="button"
                class="util-tarot-back"
                data-fan-idx="3"
                aria-pressed="false"
                aria-label="Chọn lá bài số 4"
            >
                <img
                    src="./assets/images/tarot/back.webp"
                    alt=""
                    aria-hidden="true"
                    width="800"
                    height="1200"
                    loading="lazy"
                    decoding="async"
                />
            </button>
            <button
                type="button"
                class="util-tarot-back is-picked"
                data-fan-idx="4"
                aria-pressed="true"
                aria-label="Chọn lá bài số 5"
            >
                <img
                    src="./assets/images/tarot/back.webp"
                    alt=""
                    aria-hidden="true"
                    width="800"
                    height="1200"
                    loading="lazy"
                    decoding="async"
                />
            </button>
            <button
                type="button"
                class="util-tarot-back"
                data-fan-idx="5"
                aria-pressed="false"
                aria-label="Chọn lá bài số 6"
            >
                <img
                    src="./assets/images/tarot/back.webp"
                    alt=""
                    aria-hidden="true"
                    width="800"
                    height="1200"
                    loading="lazy"
                    decoding="async"
                />
            </button>
            <button
                type="button"
                class="util-tarot-back"
                data-fan-idx="6"
                aria-pressed="false"
                aria-label="Chọn lá bài số 7"
            >
                <img
                    src="./assets/images/tarot/back.webp"
                    alt=""
                    aria-hidden="true"
                    width="800"
                    height="1200"
                    loading="lazy"
                    decoding="async"
                />
            </button>
            <button
                type="button"
                class="util-tarot-back"
                data-fan-idx="7"
                aria-pressed="false"
                aria-label="Chọn lá bài số 8"
            >
                <img
                    src="./assets/images/tarot/back.webp"
                    alt=""
                    aria-hidden="true"
                    width="800"
                    height="1200"
                    loading="lazy"
                    decoding="async"
                />
            </button>
            <button
                type="button"
                class="util-tarot-back util-tarot-back--edge"
                data-fan-idx="8"
                aria-pressed="false"
                aria-label="Chọn lá bài số 9"
            >
                <img
                    src="./assets/images/tarot/back.webp"
                    alt=""
                    aria-hidden="true"
                    width="800"
                    height="1200"
                    loading="lazy"
                    decoding="async"
                />
            </button>
        </div>

        <div class="util-divination-actions">
            <button type="button" class="btn util-btn util-btn--primary" id="tr-draw-btn">
                <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="util-btn__svg-icon" />
                <span>Tráo Bài &amp; Rút Lá Mới</span>
            </button>
            <a href="#tr-catalog-section" class="btn util-btn util-btn--outline" id="tr-jump-catalog-btn">
                <span>Tra cứu 78 Lá Tarot &#8595;</span>
            </a>
        </div>

        <div class="util-ic-history" id="tr-history-wrap" hidden>
            <span class="util-ic-history__label">Vừa rút:</span>
            <div
                class="util-ic-history__list"
                id="tr-history-list"
                role="group"
                aria-label="Các lá Tarot vừa rút gần đây"
            ></div>
        </div>
    </div>

    <!-- ==================== TẦNG 2: BENTO KẾT QUẢ KHÓA PHẲNG 2 CỘT ==================== -->
    <article
        class="util-tarot-bento"
        id="tr-result-box"
        aria-live="polite"
        aria-atomic="true"
        data-card-id="14"
        data-arcana="major"
        data-element="fire"
        data-orientation="upright"
        itemscope
        itemtype="https://schema.org/VisualArtwork"
    >
        <meta itemprop="artform" content="Tarot Card Illustration 800x1200" />
        <meta itemprop="keywords" id="tr-schema-keywords" content="Cân bằng, Kiên nhẫn, Dung hòa" />

        <!-- CỘT TRÁI: KHỐI BENTO LÁ BÀI 3D + GẠT XUÔI/NGƯỢC + NÚT HÀNH ĐỘNG -->
        <div class="util-tr-poster-col">
            <figure
                class="util-tarot-stage"
                id="tr-card-art"
                data-flipped="true"
                data-orientation="upright"
                data-tarot-zoom="current"
                role="button"
                tabindex="0"
                aria-haspopup="dialog"
                aria-label="Phóng to ảnh lá bài Tarot đang rút"
                title="Bấm hoặc nhấn Enter để phóng to ảnh lá bài"
            >
                <div class="util-tarot-stage__inner">
                    <div class="util-tarot-stage__face util-tarot-stage__face--back" aria-hidden="true">
                        <img
                            src="./assets/images/tarot/back.webp"
                            alt=""
                            width="800"
                            height="1200"
                            decoding="async"
                            id="tr-card-back-img"
                        />
                    </div>
                    <div class="util-tarot-stage__face util-tarot-stage__face--front">
                        <img
                            src="./assets/images/tarot/major/14-temperance.webp"
                            alt="Lá bài Tarot XIV - Temperance (Sự Điều Độ)"
                            width="800"
                            height="1200"
                            decoding="async"
                            itemprop="image"
                            id="tr-card-front-img"
                        />
                    </div>
                </div>
                <figcaption class="util-ic-poster__zoom" aria-hidden="true">
                    <span class="util-ico util-ico--search" aria-hidden="true"></span>
                    <span>Phóng to lá bài</span>
                </figcaption>
            </figure>

            <div class="util-tr-orient-switch" role="group" aria-label="Chuyển đổi góc nhìn Xuôi hoặc Ngược">
                <button
                    type="button"
                    class="util-tr-orient-switch__btn is-active"
                    data-tr-orient="upright"
                    aria-pressed="true"
                >
                    ✦ Chiều Xuôi
                </button>
                <button type="button" class="util-tr-orient-switch__btn" data-tr-orient="reversed" aria-pressed="false">
                    ↺ Chiều Ngược
                </button>
            </div>

            <div class="util-ic-poster-actions">
                <button type="button" class="btn util-btn util-btn--outline util-btn--sm" data-tarot-modal="current">
                    <span class="util-ico util-ico--search" aria-hidden="true"></span>
                    <span>Xem nhanh</span>
                </button>
                <a
                    href="./tarot-detail.html?slug=14-temperance&orient=upright"
                    class="btn util-btn util-btn--primary util-btn--sm"
                    id="tr-detail-page-link"
                >
                    <span>Trang chi tiết &#8594;</span>
                </a>
            </div>
        </div>

        <!-- CỘT PHẢI: BẢNG LUẬN GIẢI LIỀN MẠCH (KHÔNG KHOẢNG TRỐNG RỜI RẠC) -->
        <div class="util-iching-cards-stack">
            <!-- Bảng chính: Định danh + Tóm tắt + Công việc + Thông điệp -->
            <div class="util-div-detail-card util-tr-reading-sheet">
                <div class="util-div-detail-card__head">
                    <span class="util-iching-result__num" id="tr-card-orientation" data-orientation="upright">
                        ✦ Lá bài Xuôi (Upright)
                    </span>
                    <div class="util-tr-meta-pills">
                        <span class="util-tr-pill" id="tr-card-suit-pill">Bộ Ẩn Chính</span>
                        <span class="util-tr-pill util-tr-pill--elem" id="tr-card-elem-pill">Nguyên tố Lửa</span>
                    </div>
                </div>

                <div class="util-tr-title-block">
                    <h3 class="util-iching-result__name" id="tr-card-vn" itemprop="name">XIV. Sự Điều Độ</h3>
                    <span class="util-tr-en-sub" id="tr-card-en">Temperance • Lá #14 / 78</span>
                </div>

                <ul class="util-ic-keywords" id="tr-card-keywords" aria-label="Từ khóa cốt lõi của lá bài"></ul>

                <div class="util-tr-message-callout">
                    <span class="util-tr-section-label">Thông Điệp Tổng Quan &amp; Lời Khuyên</span>
                    <p id="tr-card-message"></p>
                </div>

                <div class="util-tr-aspects-grid">
                    <div class="util-tr-aspect-box">
                        <span class="util-tr-section-label">Tóm Tắt Năng Lượng</span>
                        <p id="tr-card-summary"></p>
                    </div>

                    <div class="util-tr-aspect-box">
                        <span class="util-tr-section-label">Công Việc &amp; Tài Chính</span>
                        <p id="tr-card-career"></p>
                    </div>
                </div>
            </div>

            <!-- Tầng phụ bổ trợ: Đối chiếu chiều đối lập + Đặc tính Bộ bài -->
            <div class="util-tr-secondary-grid">
                <div class="util-div-detail-card util-tr-contrast-card">
                    <div class="util-div-detail-card__head">
                        <strong id="tr-alt-orient-title">↺ Góc nhìn khi lá Ngược</strong>
                        <button type="button" class="util-tr-flip-link" id="tr-alt-orient-btn">
                            Xem chi tiết &#8594;
                        </button>
                    </div>
                    <p id="tr-alt-orient-summary"></p>
                    <div class="util-tr-alt-kws" id="tr-alt-orient-keywords"></div>
                </div>

                <div class="util-div-detail-card util-tr-suit-card">
                    <strong id="tr-suit-essence-title">Đặc tính Bộ Ẩn Chính</strong>
                    <p id="tr-suit-essence-desc"></p>
                </div>
            </div>
        </div>
    </article>

    <!-- ==================== TẦNG 3: BẢNG TRA CỨU 78 LÁ BÀI (LƯỚI 4 CỘT KHUNG VIỀN) ==================== -->
    <section class="util-tarot-catalog" id="tr-catalog-section" aria-labelledby="tr-catalog-heading">
        <header class="util-card__head">
            <div>
                <h3 class="util-card__title" id="tr-catalog-heading">
                    Bảng Tra Cứu Trọn Bộ 78 Lá Bài Tarot (Rider-Waite)
                </h3>
                <p class="util-card__sub">
                    Bấm vào bất kỳ lá bài nào để xem nhanh trong hộp thoại hoặc giữ Ctrl + Click để mở thẳng trang chi
                    tiết
                </p>
            </div>

            <div class="util-iching-catalog__tools">
                <div class="util-search-wrap" role="search">
                    <label for="tr-search-input" class="util-sr-only">Tìm kiếm trong 78 lá bài Tarot</label>
                    <input
                        type="search"
                        id="tr-search-input"
                        class="util-field__input"
                        placeholder="Tìm tên lá bài hoặc từ khóa: The Sun, Sự Điều Độ, Át Gậy..."
                    />
                </div>
                <span class="util-card__tag" id="tr-catalog-count">78 / 78 lá</span>
            </div>
        </header>

        <div class="util-ic-filter-bar">
            <div
                class="util-ic-filter-group"
                id="tr-suit-filters"
                role="group"
                aria-label="Lọc 78 lá bài Tarot theo 5 Bộ"
            >
                <button
                    type="button"
                    class="util-subfilter-btn is-active"
                    data-tr-suit="all"
                    aria-pressed="true"
                    aria-controls="tr-catalog-grid"
                >
                    Tất cả (78)
                </button>
                <button
                    type="button"
                    class="util-subfilter-btn"
                    data-tr-suit="major"
                    aria-pressed="false"
                    aria-controls="tr-catalog-grid"
                >
                    Ẩn Chính (22)
                </button>
                <button
                    type="button"
                    class="util-subfilter-btn"
                    data-tr-suit="wands"
                    aria-pressed="false"
                    aria-controls="tr-catalog-grid"
                >
                    Bộ Gậy (14)
                </button>
                <button
                    type="button"
                    class="util-subfilter-btn"
                    data-tr-suit="swords"
                    aria-pressed="false"
                    aria-controls="tr-catalog-grid"
                >
                    Bộ Kiếm (14)
                </button>
                <button
                    type="button"
                    class="util-subfilter-btn"
                    data-tr-suit="cups"
                    aria-pressed="false"
                    aria-controls="tr-catalog-grid"
                >
                    Bộ Cốc (14)
                </button>
                <button
                    type="button"
                    class="util-subfilter-btn"
                    data-tr-suit="pentacles"
                    aria-pressed="false"
                    aria-controls="tr-catalog-grid"
                >
                    Bộ Tiền (14)
                </button>
            </div>

            <div class="util-ic-filter-group" id="tr-element-filters" role="group" aria-label="Lọc theo 4 nguyên tố">
                <button
                    type="button"
                    class="util-al-quick-chip is-active"
                    data-tr-element="all"
                    aria-pressed="true"
                    aria-controls="tr-catalog-grid"
                >
                    4 Nguyên tố
                </button>
                <button
                    type="button"
                    class="util-al-quick-chip"
                    data-tr-element="fire"
                    aria-pressed="false"
                    aria-controls="tr-catalog-grid"
                >
                    Lửa
                </button>
                <button
                    type="button"
                    class="util-al-quick-chip"
                    data-tr-element="water"
                    aria-pressed="false"
                    aria-controls="tr-catalog-grid"
                >
                    Nước
                </button>
                <button
                    type="button"
                    class="util-al-quick-chip"
                    data-tr-element="air"
                    aria-pressed="false"
                    aria-controls="tr-catalog-grid"
                >
                    Khí
                </button>
                <button
                    type="button"
                    class="util-al-quick-chip"
                    data-tr-element="earth"
                    aria-pressed="false"
                    aria-controls="tr-catalog-grid"
                >
                    Đất
                </button>
            </div>
        </div>

        <div
            class="util-tarot-catalog-grid"
            id="tr-catalog-grid"
            role="group"
            aria-label="Danh sách 78 lá bài Tarot"
        ></div>
    </section>
</div>
```

## clock-calendar.html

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
    <!-- Vùng thông báo ẩn dành riêng cho Screen Reader (Chỉ đọc khi đổi canh giờ hoặc đổi cài đặt) -->
    <div id="clock-sr-announcer" class="clock-page__sr-only" aria-live="polite" aria-atomic="true"></div>

    <!-- ==================== TẦNG 1: HERO CLOCK BENTO & DẢI GIỜ QUỐC TẾ (TIMESPOT STYLE) ==================== -->
    <section class="clock-hero" aria-label="Đồng hồ thời gian thực và Giờ quốc tế">
        <!-- 1.1. Header: Trạng thái Giờ Âm lịch | Dropdown Khu Vực | Nút 12h/24h -->
        <header class="clock-hero__header">
            <div
                class="clock-hero__status-pill"
                id="clock-branch-pill"
                data-fortune="good"
                title="Trạng thái Canh giờ Âm lịch hiện tại"
            >
                <span class="clock-hero__status-dot" aria-hidden="true"></span>
                <span id="clock-branch-status-text">Đang là Giờ Bính Tuất • Hắc Đạo</span>
            </div>

            <!-- Bộ chọn Khu vực / Tỉnh thành (Có aria-expanded, aria-controls & data-*) -->
            <details class="clock-hero__loc-dropdown js-cal-dropdown" id="clock-loc-dropdown">
                <summary
                    class="clock-hero__loc-summary"
                    aria-label="Chọn khu vực xem giờ và thời tiết"
                    aria-expanded="false"
                    aria-controls="clock-loc-menu"
                    title="Đổi tỉnh thành hoặc múi giờ quốc tế"
                >
                    <span aria-hidden="true">📍</span>
                    <span class="clock-hero__loc-summary-text" id="clock-loc-label">TP. Hồ Chí Minh, Việt Nam</span>
                    <img
                        src="./assets/icons/arrow-down.svg"
                        alt=""
                        aria-hidden="true"
                        class="clock-hero__loc-arrow icon"
                    />
                </summary>

                <ul
                    class="clock-hero__loc-menu"
                    id="clock-loc-menu"
                    role="listbox"
                    aria-label="Danh sách khu vực và múi giờ"
                >
                    <li>
                        <button
                            type="button"
                            role="option"
                            aria-selected="true"
                            class="clock-hero__loc-option is-selected"
                            data-city-id="hcm"
                            data-city-name="TP. Hồ Chí Minh"
                            data-country="Việt Nam"
                            data-lat="10.8231"
                            data-lon="106.6297"
                            data-tz="Asia/Ho_Chi_Minh"
                            data-utc="UTC+7"
                            title="TP. Hồ Chí Minh, Việt Nam (UTC+7)"
                        >
                            <span>TP. Hồ Chí Minh, Việt Nam</span>
                            <small>UTC+7</small>
                        </button>
                    </li>
                    <li>
                        <button
                            type="button"
                            role="option"
                            aria-selected="false"
                            class="clock-hero__loc-option"
                            data-city-id="hn"
                            data-city-name="Hà Nội"
                            data-country="Việt Nam"
                            data-lat="21.0285"
                            data-lon="105.8542"
                            data-tz="Asia/Ho_Chi_Minh"
                            data-utc="UTC+7"
                            title="Thủ đô Hà Nội, Việt Nam (UTC+7)"
                        >
                            <span>Hà Nội, Việt Nam</span>
                            <small>UTC+7</small>
                        </button>
                    </li>
                    <li>
                        <button
                            type="button"
                            role="option"
                            aria-selected="false"
                            class="clock-hero__loc-option"
                            data-city-id="dn"
                            data-city-name="Đà Nẵng"
                            data-country="Việt Nam"
                            data-lat="16.0544"
                            data-lon="108.2022"
                            data-tz="Asia/Ho_Chi_Minh"
                            data-utc="UTC+7"
                            title="TP. Đà Nẵng, Việt Nam (UTC+7)"
                        >
                            <span>Đà Nẵng, Việt Nam</span>
                            <small>UTC+7</small>
                        </button>
                    </li>
                    <li>
                        <button
                            type="button"
                            role="option"
                            aria-selected="false"
                            class="clock-hero__loc-option"
                            data-city-id="tyo"
                            data-city-name="Tokyo"
                            data-country="Nhật Bản"
                            data-lat="35.6762"
                            data-lon="139.6503"
                            data-tz="Asia/Tokyo"
                            data-utc="UTC+9"
                            title="Tokyo, Nhật Bản (UTC+9)"
                        >
                            <span>Tokyo, Nhật Bản</span>
                            <small>UTC+9</small>
                        </button>
                    </li>
                    <li>
                        <button
                            type="button"
                            role="option"
                            aria-selected="false"
                            class="clock-hero__loc-option"
                            data-city-id="sel"
                            data-city-name="Seoul"
                            data-country="Hàn Quốc"
                            data-lat="37.5665"
                            data-lon="126.9780"
                            data-tz="Asia/Seoul"
                            data-utc="UTC+9"
                            title="Seoul, Hàn Quốc (UTC+9)"
                        >
                            <span>Seoul, Hàn Quốc</span>
                            <small>UTC+9</small>
                        </button>
                    </li>
                    <li>
                        <button
                            type="button"
                            role="option"
                            aria-selected="false"
                            class="clock-hero__loc-option"
                            data-city-id="lon"
                            data-city-name="London"
                            data-country="Vương quốc Anh"
                            data-lat="51.5074"
                            data-lon="-0.1278"
                            data-tz="Europe/London"
                            data-utc="UTC+0"
                            title="London, Vương quốc Anh (UTC+0)"
                        >
                            <span>London, Vương quốc Anh</span>
                            <small>UTC+0</small>
                        </button>
                    </li>
                    <li>
                        <button
                            type="button"
                            role="option"
                            aria-selected="false"
                            class="clock-hero__loc-option"
                            data-city-id="par"
                            data-city-name="Paris"
                            data-country="Pháp"
                            data-lat="48.8566"
                            data-lon="2.3522"
                            data-tz="Europe/Paris"
                            data-utc="UTC+1"
                            title="Paris, Pháp (UTC+1)"
                        >
                            <span>Paris, Pháp</span>
                            <small>UTC+1</small>
                        </button>
                    </li>
                    <li>
                        <button
                            type="button"
                            role="option"
                            aria-selected="false"
                            class="clock-hero__loc-option"
                            data-city-id="nyc"
                            data-city-name="New York"
                            data-country="Hoa Kỳ"
                            data-lat="40.7128"
                            data-lon="-74.0060"
                            data-tz="America/New_York"
                            data-utc="UTC-5"
                            title="New York, Hoa Kỳ (UTC-5)"
                        >
                            <span>New York, Hoa Kỳ</span>
                            <small>UTC-5</small>
                        </button>
                    </li>
                </ul>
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

        <!-- 1.2. Màn hình Đồng hồ số khổng lồ (role="timer" + aria-live="off") -->
        <div class="clock-hero__stage">
            <time
                id="hero-clock-time"
                class="clock-hero__digits"
                datetime="19:41:00"
                role="timer"
                aria-live="off"
                aria-atomic="true"
                title="Giờ thực tế theo múi giờ khu vực đang chọn"
            >
                <span class="clock-hero__digit-group" data-clock-part="hours">19</span>
                <span class="clock-hero__colon" aria-hidden="true">:</span>
                <span class="clock-hero__digit-group" data-clock-part="minutes">41</span>
                <span class="clock-hero__colon" aria-hidden="true">:</span>
                <span class="clock-hero__digit-group clock-hero__digit-group--sec" data-clock-part="seconds">00</span>
            </time>
            <span class="clock-hero__ampm" id="hero-clock-ampm" hidden>PM</span>
        </div>

        <!-- 1.3. Thanh Meta 3 góc dưới chân đồng hồ -->
        <div class="clock-hero__meta">
            <div class="clock-hero__meta-col clock-hero__meta-col--left">
                <span class="clock-hero__meta-label">Múi giờ</span>
                <abbr
                    title="Giờ Phối hợp Quốc tế (Coordinated Universal Time)"
                    class="clock-hero__utc-badge"
                    id="clock-meta-utc"
                    >UTC+7</abbr
                >
                <a
                    href="https://open-meteo.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="clock-hero__weather-chip"
                    id="clock-meta-weather"
                    aria-label="Nhiệt độ thời tiết thực tế từ Open-Meteo (Mở trong tab mới)"
                    title="Nhiệt độ và trạng thái thời tiết thực tế tại khu vực (Mở trong tab mới)"
                >
                    <span aria-hidden="true" id="clock-weather-icon">🌙</span>
                    <strong id="clock-weather-temp">28°C</strong>
                </a>
            </div>

            <div class="clock-hero__meta-col clock-hero__meta-col--center">
                <p class="clock-hero__sun-line" title="Giờ Mặt trời mọc, Mặt trời lặn và tổng thời lượng ban ngày">
                    <span>Mặt trời</span>
                    <span aria-hidden="true">☀️</span> :
                    <strong id="clock-sun-times">05:45 - 17:32 (11h 47m)</strong>
                </p>
                <p class="clock-hero__date-line">
                    <time datetime="2026-11-07" id="clock-meta-solar-date">Thứ Bảy, 07 tháng 11, 2026</time>
                </p>
            </div>

            <div class="clock-hero__meta-col clock-hero__meta-col--right">
                <span class="clock-hero__lunar-pill" id="clock-meta-lunar-date" title="Ngày Âm lịch tương ứng">
                    Âm lịch: 29/09 Bính Ngọ
                </span>
            </div>
        </div>

        <!-- 1.4. DẢI 6 THẺ BENTO GIỜ QUỐC TẾ (PHƯƠNG ÁN 1 - TIMESPOT WORLD CLOCK STRIP) -->
        <div
            class="clock-world-strip"
            id="clock-world-grid"
            role="group"
            aria-label="Giờ quốc tế tại 6 thành phố lớn (Bấm để chuyển đồng hồ chính)"
        >
            <button
                type="button"
                class="clock-world-card is-active"
                tabindex="0"
                aria-pressed="true"
                aria-controls="hero-clock-time"
                data-city-id="hcm"
                data-city-name="TP. Hồ Chí Minh"
                data-country="Việt Nam"
                data-lat="10.8231"
                data-lon="106.6297"
                data-tz="Asia/Ho_Chi_Minh"
                data-utc="UTC+7"
                title="TP. Hồ Chí Minh, Việt Nam (UTC+7) - Đang chọn"
            >
                <div class="clock-world-card__top">
                    <span class="clock-world-card__city">TP. Hồ Chí Minh</span>
                    <span class="clock-world-card__utc">UTC+7</span>
                </div>
                <div class="clock-world-card__bottom">
                    <time class="clock-world-card__time" datetime="19:41" data-world-tz="Asia/Ho_Chi_Minh">19:41</time>
                    <span class="clock-world-card__tag" data-world-period="Asia/Ho_Chi_Minh">🌙 Tối</span>
                </div>
            </button>

            <button
                type="button"
                class="clock-world-card"
                tabindex="-1"
                aria-pressed="false"
                aria-controls="hero-clock-time"
                data-city-id="tyo"
                data-city-name="Tokyo"
                data-country="Nhật Bản"
                data-lat="35.6762"
                data-lon="139.6503"
                data-tz="Asia/Tokyo"
                data-utc="UTC+9"
                title="Xem giờ Tokyo, Nhật Bản (UTC+9 • Nhanh hơn 2 giờ)"
            >
                <div class="clock-world-card__top">
                    <span class="clock-world-card__city">Tokyo</span>
                    <span class="clock-world-card__utc">+2h • UTC+9</span>
                </div>
                <div class="clock-world-card__bottom">
                    <time class="clock-world-card__time" datetime="21:41" data-world-tz="Asia/Tokyo">21:41</time>
                    <span class="clock-world-card__tag" data-world-period="Asia/Tokyo">🌙 Đêm</span>
                </div>
            </button>

            <button
                type="button"
                class="clock-world-card"
                tabindex="-1"
                aria-pressed="false"
                aria-controls="hero-clock-time"
                data-city-id="sel"
                data-city-name="Seoul"
                data-country="Hàn Quốc"
                data-lat="37.5665"
                data-lon="126.9780"
                data-tz="Asia/Seoul"
                data-utc="UTC+9"
                title="Xem giờ Seoul, Hàn Quốc (UTC+9 • Nhanh hơn 2 giờ)"
            >
                <div class="clock-world-card__top">
                    <span class="clock-world-card__city">Seoul</span>
                    <span class="clock-world-card__utc">+2h • UTC+9</span>
                </div>
                <div class="clock-world-card__bottom">
                    <time class="clock-world-card__time" datetime="21:41" data-world-tz="Asia/Seoul">21:41</time>
                    <span class="clock-world-card__tag" data-world-period="Asia/Seoul">🌙 Đêm</span>
                </div>
            </button>

            <button
                type="button"
                class="clock-world-card"
                tabindex="-1"
                aria-pressed="false"
                aria-controls="hero-clock-time"
                data-city-id="lon"
                data-city-name="London"
                data-country="Vương quốc Anh"
                data-lat="51.5074"
                data-lon="-0.1278"
                data-tz="Europe/London"
                data-utc="UTC+0"
                title="Xem giờ London, Vương quốc Anh (UTC+0 • Chậm hơn 7 giờ)"
            >
                <div class="clock-world-card__top">
                    <span class="clock-world-card__city">London</span>
                    <span class="clock-world-card__utc">-7h • UTC+0</span>
                </div>
                <div class="clock-world-card__bottom">
                    <time class="clock-world-card__time" datetime="12:41" data-world-tz="Europe/London">12:41</time>
                    <span class="clock-world-card__tag" data-world-period="Europe/London">☀️ Trưa</span>
                </div>
            </button>

            <button
                type="button"
                class="clock-world-card"
                tabindex="-1"
                aria-pressed="false"
                aria-controls="hero-clock-time"
                data-city-id="par"
                data-city-name="Paris"
                data-country="Pháp"
                data-lat="48.8566"
                data-lon="2.3522"
                data-tz="Europe/Paris"
                data-utc="UTC+1"
                title="Xem giờ Paris, Pháp (UTC+1 • Chậm hơn 6 giờ)"
            >
                <div class="clock-world-card__top">
                    <span class="clock-world-card__city">Paris</span>
                    <span class="clock-world-card__utc">-6h • UTC+1</span>
                </div>
                <div class="clock-world-card__bottom">
                    <time class="clock-world-card__time" datetime="13:41" data-world-tz="Europe/Paris">13:41</time>
                    <span class="clock-world-card__tag" data-world-period="Europe/Paris">☀️ Chiều</span>
                </div>
            </button>

            <button
                type="button"
                class="clock-world-card"
                tabindex="-1"
                aria-pressed="false"
                aria-controls="hero-clock-time"
                data-city-id="nyc"
                data-city-name="New York"
                data-country="Hoa Kỳ"
                data-lat="40.7128"
                data-lon="-74.0060"
                data-tz="America/New_York"
                data-utc="UTC-5"
                title="Xem giờ New York, Hoa Kỳ (UTC-5 • Chậm hơn 12 giờ)"
            >
                <div class="clock-world-card__top">
                    <span class="clock-world-card__city">New York</span>
                    <span class="clock-world-card__utc">-12h • UTC-5</span>
                </div>
                <div class="clock-world-card__bottom">
                    <time class="clock-world-card__time" datetime="07:41" data-world-tz="America/New_York">07:41</time>
                    <span class="clock-world-card__tag" data-world-period="America/New_York">☀️ Sáng</span>
                </div>
            </button>
        </div>
    </section>

    <!-- ==================== TẦNG 2: ĐỊA DANH + NĂNG LƯỢNG GIỜ (TRÁI) & BÁT TỰ TỨ TRỤ CÓ CON GIÁP (PHẢI) ==================== -->
    <div class="row clock-page__mid-row">
        <!-- Cột Trái (5 cột): Địa danh + Khối Năng Lượng Canh Giờ (<meter>) + 4 ô thông số -->
        <div class="col-5 col-lg-12">
            <article
                class="clock-location-card"
                aria-label="Thông tin địa danh, năng lượng và luận giải giờ đang chọn"
                itemscope
                itemtype="https://schema.org/Place"
            >
                <div itemprop="geo" itemscope itemtype="https://schema.org/GeoCoordinates" hidden>
                    <meta itemprop="latitude" id="schema-lat" content="10.8231" />
                    <meta itemprop="longitude" id="schema-lon" content="106.6297" />
                </div>

                <div class="clock-location-card__top">
                    <span class="clock-location-card__eyebrow">Địa danh &amp; Thời vận hiện tại</span>
                    <h1 class="clock-location-card__city" itemprop="name" id="clock-city-heading">
                        TP. Hồ Chí Minh,<br />Việt Nam
                    </h1>
                    <p class="clock-location-card__quote" id="clock-city-advice">
                        "Thuận thiên hành sự, chọn đúng thời cơ. Mọi việc khởi đầu vào giờ lành đều hanh thông."
                    </p>
                </div>

                <!-- PHƯƠNG ÁN 2: KHỐI ĐO NĂNG LƯỢNG CỦA GIỜ (Dùng thẻ <meter> chuẩn HTML5 + Lục Diệu) -->
                <div
                    class="clock-energy"
                    id="clock-energy-card"
                    data-element="earth"
                    title="Chỉ số năng lượng Ngũ Hành và cung Khổng Minh Lục Diệu của canh giờ đang chọn"
                >
                    <div class="clock-energy__head">
                        <div class="clock-energy__title-wrap">
                            <img
                                src="./assets/icons/earth.svg"
                                alt=""
                                aria-hidden="true"
                                class="clock-energy__icon"
                                id="clock-energy-icon"
                            />
                            <label for="clock-energy-meter" class="clock-energy__label" id="clock-energy-label">
                                Năng lượng Giờ Bính Tuất
                            </label>
                        </div>
                        <span class="clock-energy__badge" id="clock-energy-lucdieu">Tiểu Cát • 78%</span>
                    </div>

                    <meter
                        id="clock-energy-meter"
                        class="clock-energy__meter"
                        min="0"
                        max="100"
                        low="45"
                        high="75"
                        optimum="90"
                        value="78"
                    >
                        78%
                    </meter>

                    <p class="clock-energy__desc" id="clock-energy-desc">
                        Hành Ốc Thượng Thổ • Cung Tiểu Cát: Cát lành, hòa hợp, mưu sự suôn sẻ và dễ gặp quý nhân phù
                        trợ.
                    </p>
                </div>

                <div class="clock-location-card__stats">
                    <div class="clock-location-card__stat-box" title="Canh giờ đang chọn xem chi tiết">
                        <span class="clock-location-card__stat-label">Canh giờ đang xem</span>
                        <strong class="clock-location-card__stat-val" id="detail-selected-hour-name">
                            Giờ Bính Tuất (19:00 - 21:00)
                        </strong>
                    </div>
                    <div class="clock-location-card__stat-box" title="Nạp âm Ngũ hành của canh giờ">
                        <span class="clock-location-card__stat-label">Nạp âm giờ</span>
                        <strong class="clock-location-card__stat-val" id="detail-selected-hour-napam">
                            Ốc Thượng Thổ
                        </strong>
                    </div>
                    <div class="clock-location-card__stat-box" title="Hướng xuất hành tốt theo Thiên Can ngày">
                        <span class="clock-location-card__stat-label">Hướng Tài Thần / Hỷ Thần</span>
                        <strong class="clock-location-card__stat-val" id="detail-selected-directions">
                            Đông Nam • Tây Bắc
                        </strong>
                    </div>
                    <div class="clock-location-card__stat-box" title="Tiết khí và Trực trong ngày">
                        <span class="clock-location-card__stat-label">Tiết khí &amp; Trực</span>
                        <strong class="clock-location-card__stat-val" id="detail-selected-solarterm">
                            Lập Đông • Trực Thu
                        </strong>
                    </div>
                </div>
            </article>
        </div>

        <!-- Cột Phải (7 cột): PHƯƠNG ÁN 3 — 4 Ô BENTO TỨ TRỤ CÓ HỘP ICON CON GIÁP & BÓNG CON GIÁP CHÌM -->
        <div class="col-7 col-lg-12">
            <section class="clock-pillars" aria-label="Bát tự Tứ trụ thời gian thực">
                <div class="clock-pillars__grid">
                    <!-- 1. Trụ Giờ (Nổi bật + Có Con Giáp Giờ) -->
                    <article
                        class="clock-pillar-card clock-pillar-card--highlight"
                        data-pillar="hour"
                        data-element="earth"
                        title="Trụ Giờ trong Bát Tự (Thay đổi mỗi 2 tiếng)"
                    >
                        <header class="clock-pillar-card__head">
                            <span class="clock-pillar-card__tag">Trụ Giờ</span>
                            <span class="clock-pillar-card__range" id="pillar-hour-range">19:00 - 21:00</span>
                        </header>

                        <div class="clock-pillar-card__body">
                            <div class="clock-pillar-card__icon-box" aria-hidden="true">
                                <img
                                    src="./assets/icons/zodiac/dog.svg"
                                    alt=""
                                    class="clock-pillar-card__zodiac"
                                    id="pillar-hour-icon"
                                />
                            </div>
                            <div class="clock-pillar-card__title-group">
                                <strong class="clock-pillar-card__canchi" id="pillar-hour-canchi">Bính Tuất</strong>
                                <span class="clock-pillar-card__sub" id="pillar-hour-lucdieu">Cung: Tiểu Cát</span>
                            </div>
                        </div>

                        <footer class="clock-pillar-card__foot">
                            <span class="clock-pillar-card__napam" id="pillar-hour-napam">Hành: Ốc Thượng Thổ</span>
                            <span class="clock-pillar-card__badge" id="pillar-hour-fortune">Hắc Đạo</span>
                        </footer>

                        <img
                            src="./assets/icons/zodiac/dog.svg"
                            alt=""
                            aria-hidden="true"
                            class="clock-pillar-card__bg-zodiac"
                            id="pillar-hour-bg"
                        />
                    </article>

                    <!-- 2. Trụ Ngày (Có Con Giáp Ngày) -->
                    <article
                        class="clock-pillar-card"
                        data-pillar="day"
                        data-element="water"
                        title="Trụ Ngày trong Bát Tự (Nhật Chủ)"
                    >
                        <header class="clock-pillar-card__head">
                            <span class="clock-pillar-card__tag">Trụ Ngày</span>
                            <span class="clock-pillar-card__range" id="pillar-day-truc">Trực: Thu</span>
                        </header>

                        <div class="clock-pillar-card__body">
                            <div class="clock-pillar-card__icon-box" aria-hidden="true">
                                <img
                                    src="./assets/icons/zodiac/rooster.svg"
                                    alt=""
                                    class="clock-pillar-card__zodiac"
                                    id="pillar-day-icon"
                                />
                            </div>
                            <div class="clock-pillar-card__title-group">
                                <strong class="clock-pillar-card__canchi" id="pillar-day-canchi">Ất Dậu</strong>
                                <span class="clock-pillar-card__sub" id="pillar-day-element-sub">
                                    Hành Thủy • Linh hoạt
                                </span>
                            </div>
                        </div>

                        <footer class="clock-pillar-card__foot">
                            <span class="clock-pillar-card__napam" id="pillar-day-napam">Hành: Tuyền Trung Thủy</span>
                            <span class="clock-pillar-card__badge" id="pillar-day-lunar">Ngày 29/09 ÂL</span>
                        </footer>

                        <img
                            src="./assets/icons/zodiac/rooster.svg"
                            alt=""
                            aria-hidden="true"
                            class="clock-pillar-card__bg-zodiac"
                            id="pillar-day-bg"
                        />
                    </article>

                    <!-- 3. Trụ Tháng (Có Con Giáp Tháng) -->
                    <article
                        class="clock-pillar-card"
                        data-pillar="month"
                        data-element="wood"
                        title="Trụ Tháng trong Bát Tự"
                    >
                        <header class="clock-pillar-card__head">
                            <span class="clock-pillar-card__tag">Trụ Tháng</span>
                            <span class="clock-pillar-card__range" id="pillar-month-num">Tháng 9 ÂL (Đủ)</span>
                        </header>

                        <div class="clock-pillar-card__body">
                            <div class="clock-pillar-card__icon-box" aria-hidden="true">
                                <img
                                    src="./assets/icons/zodiac/dog.svg"
                                    alt=""
                                    class="clock-pillar-card__zodiac"
                                    id="pillar-month-icon"
                                />
                            </div>
                            <div class="clock-pillar-card__title-group">
                                <strong class="clock-pillar-card__canchi" id="pillar-month-canchi">Mậu Tuất</strong>
                                <span class="clock-pillar-card__sub" id="pillar-month-term-sub">Tiết Lập Đông</span>
                            </div>
                        </div>

                        <footer class="clock-pillar-card__foot">
                            <span class="clock-pillar-card__napam" id="pillar-month-napam">Hành: Bình Địa Mộc</span>
                            <span class="clock-pillar-card__badge" id="pillar-month-season">Mùa Đông</span>
                        </footer>

                        <img
                            src="./assets/icons/zodiac/dog.svg"
                            alt=""
                            aria-hidden="true"
                            class="clock-pillar-card__bg-zodiac"
                            id="pillar-month-bg"
                        />
                    </article>

                    <!-- 4. Trụ Năm (Có Con Giáp Năm) -->
                    <article
                        class="clock-pillar-card"
                        data-pillar="year"
                        data-element="water"
                        title="Trụ Năm trong Bát Tự"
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
                                    Sinh tiêu: Ngựa
                                </span>
                            </div>
                        </div>

                        <footer class="clock-pillar-card__foot">
                            <span class="clock-pillar-card__napam" id="pillar-year-napam">Hành: Thiên Hà Thủy</span>
                            <span class="clock-pillar-card__badge" id="pillar-year-badge">Con Ngựa</span>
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

    <!-- ==================== TẦNG 3: DẢI 12 THẺ BENTO CANH GIỜ ÂM LỊCH (TÝ -> HỢI, ĐỦ CON GIÁP & NĂNG LƯỢNG) ==================== -->
    <section class="clock-zodiac-section" aria-label="Danh sách 12 Canh giờ Âm lịch trong ngày">
        <header class="clock-zodiac-section__header">
            <div>
                <h2 class="clock-zodiac-section__title">12 Canh Giờ Trong Ngày (Tý &#8594; Hợi)</h2>
                <p class="clock-zodiac-section__sub">
                    Canh giờ hiện tại được tô đậm tự động. Bấm vào từng thẻ (hoặc dùng phím mũi tên) để xem Năng lượng
                    &amp; Lục Diệu của giờ đó.
                </p>
            </div>

            <!-- Bộ lọc nhanh Hoàng Đạo / Hắc Đạo dùng data-hour-filter và aria-pressed -->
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
                    Tất cả (12)
                </button>
                <button
                    type="button"
                    class="clock-zodiac-section__filter-btn"
                    data-hour-filter="good"
                    aria-pressed="false"
                    aria-controls="clock-zodiac-grid"
                    title="Chỉ làm sáng 6 giờ Hoàng Đạo (Tốt)"
                >
                    <span class="clock-zodiac-section__dot clock-zodiac-section__dot--good" aria-hidden="true"></span>
                    Hoàng Đạo (6)
                </button>
                <button
                    type="button"
                    class="clock-zodiac-section__filter-btn"
                    data-hour-filter="bad"
                    aria-pressed="false"
                    aria-controls="clock-zodiac-grid"
                    title="Chỉ làm sáng 6 giờ Hắc Đạo (Xấu)"
                >
                    <span class="clock-zodiac-section__dot clock-zodiac-section__dot--bad" aria-hidden="true"></span>
                    Hắc Đạo (6)
                </button>
            </div>
        </header>

        <!-- Lưới 12 Canh Giờ (JS tự động render đủ 12 canh giờ từ LunarEngine.hours12) -->
        <div class="clock-zodiac-grid" id="clock-zodiac-grid" role="group" aria-label="Lưới 12 Canh Giờ Âm Lịch"></div>
    </section>
</section>
```

## festival-calendar.html

```html
<!-- templates/festival-calendar.html -->
<section
    class="festival-cal"
    id="festival-cal-app"
    aria-label="Không gian Sự kiện, Lễ Tết và Đồng hồ đếm ngược năm 2026"
    data-active-year="2026"
    data-active-filter="all"
    data-active-month="all"
    data-active-quarter="all"
    data-active-event="nha-giao-viet-nam"
    data-picker-tab="upcoming"
    data-expanded="false"
>
    <!-- ==================== ROW 1 (STICKY): ĐỒNG HỒ ĐẾM NGƯỢC LỚN + CUSTOM DROPDOWN KIỂU A ==================== -->
    <section
        class="festival-countdown-bar"
        id="festival-countdown-bar"
        aria-label="Đồng hồ đếm ngược thời gian thực đến sự kiện"
        itemscope
        itemtype="https://schema.org/Event"
    >
        <!-- Cột Trái: Custom Select Kiểu A + Row Title 1 dòng (%textEllipsis) + Row Subtitle tách 2 dòng riêng biệt -->
        <div class="festival-countdown-bar__info">
            <div class="festival-countdown-bar__top-row">
                <span class="festival-countdown-bar__badge">
                    <span class="festival-countdown-bar__pulse-dot" aria-hidden="true"></span>
                    <span id="festival-countdown-rollover-tag">Sắp diễn ra • Còn 10 ngày</span>
                </span>

                <div class="festival-countdown-bar__selector">
                    <span class="festival-countdown-bar__select-label" id="festival-picker-label">
                        <span aria-hidden="true">🎯</span> Sự kiện:
                    </span>

                    <details class="festival-picker js-cal-dropdown" id="festival-countdown-dropdown">
                        <summary
                            class="festival-picker__summary"
                            aria-labelledby="festival-picker-label"
                            aria-expanded="false"
                            aria-controls="festival-picker-popover"
                            title="Bấm để mở danh sách chọn sự kiện đếm ngược"
                        >
                            <span class="festival-picker__summary-name" id="festival-picker-current-name">
                                Ngày Nhà Giáo Việt Nam
                            </span>
                            <span class="festival-picker__summary-date" id="festival-picker-current-date">
                                20/11/2026
                            </span>
                            <img
                                src="./assets/icons/arrow-down.svg"
                                alt=""
                                aria-hidden="true"
                                class="festival-picker__arrow icon"
                            />
                        </summary>
                        <!-- Popover giữ nguyên -->
                    </details>
                </div>
            </div>

            <h2
                class="festival-countdown-bar__heading"
                id="festival-countdown-heading"
                aria-live="polite"
                aria-atomic="true"
                title="Thời gian còn lại đến Ngày Nhà Giáo Việt Nam"
            >
                Thời gian còn lại đến
                <strong itemprop="name" id="festival-countdown-event-name">Ngày Nhà Giáo Việt Nam</strong>
            </h2>

            <div class="festival-countdown-bar__subtitles" id="festival-countdown-date-detail">
                <p
                    class="festival-countdown-bar__sub-line"
                    id="festival-countdown-full-solar"
                    title="Thứ Sáu, ngày 20 tháng 11 năm 2026 Dương lịch"
                >
                    <span aria-hidden="true">📅</span> Thứ Sáu, ngày 20 tháng 11 năm 2026 Dương lịch
                </p>
                <p
                    class="festival-countdown-bar__sub-line festival-countdown-bar__sub-line--lunar"
                    id="festival-countdown-full-lunar"
                    title="Nhằm ngày 12/10 Âm lịch (Năm Bính Ngọ • Ngày Mậu Tuất)"
                >
                    <span aria-hidden="true">🌙</span> Nhằm ngày 12/10 Âm lịch (Năm Bính Ngọ • Ngày Mậu Tuất)
                </p>
            </div>
        </div>
        <!-- nháp -->
        <div class="festival-countdown-bar__clock-wrap">
            <time
                id="festival-master-timer"
                class="festival-countdown-bar__timer"
                itemprop="startDate"
                datetime="2026-11-20T00:00:00+07:00"
                role="timer"
                aria-live="off"
                aria-atomic="true"
                data-target-iso="2026-11-20T00:00:00"
                title="Bộ đếm ngược thời gian thực (Ngày, Giờ, Phút, Giây) tính đến 00:00 ngày diễn ra sự kiện"
            >
                <div class="festival-countdown-bar__unit">
                    <strong class="festival-countdown-bar__num" data-timer-part="days">10</strong>
                    <span class="festival-countdown-bar__unit-label">Ngày</span>
                </div>
                <span class="festival-countdown-bar__sep" aria-hidden="true">:</span>
                <div class="festival-countdown-bar__unit">
                    <strong class="festival-countdown-bar__num" data-timer-part="hours">12</strong>
                    <span class="festival-countdown-bar__unit-label">Giờ</span>
                </div>
                <span class="festival-countdown-bar__sep" aria-hidden="true">:</span>
                <div class="festival-countdown-bar__unit">
                    <strong class="festival-countdown-bar__num" data-timer-part="minutes">08</strong>
                    <span class="festival-countdown-bar__unit-label">Phút</span>
                </div>
                <span class="festival-countdown-bar__sep" aria-hidden="true">:</span>
                <div class="festival-countdown-bar__unit festival-countdown-bar__unit--sec">
                    <strong
                        class="festival-countdown-bar__num festival-countdown-bar__num--sec"
                        data-timer-part="seconds"
                    >
                        00
                    </strong>
                    <span class="festival-countdown-bar__unit-label">Giây</span>
                </div>
            </time>
        </div>
    </section>

    <!-- ==================== ROW 2: CỘT TRÁI (HERO STICKY) & CỘT PHẢI (BỘ LỌC ĐỨNG YÊN + LIST CARD CUỘN ĐỘC LẬP) ==================== -->
    <div class="festival-cal__workspace">
        <!-- CỘT TRÁI: THẺ HERO TIÊU ĐIỂM KHÓA CHIỀU CAO CHỐNG LAYOUT SHIFT 100% -->
        <aside class="festival-cal__sticky-left" aria-label="Khung thông tin tiêu điểm cố định">
            <article
                class="festival-hero"
                id="festival-hero-card"
                aria-label="Chi tiết sự kiện đang chọn"
                aria-live="polite"
                aria-atomic="true"
            >
                <div class="festival-hero__top">
                    <div class="festival-hero__badges">
                        <span
                            class="festival-hero__pill"
                            id="festival-hero-countdown"
                            title="Còn 10 ngày nữa là đến Ngày Nhà Giáo Việt Nam"
                        >
                            Còn 10 ngày nữa là đến Ngày Nhà Giáo Việt Nam
                        </span>

                        <span
                            class="festival-hero__type-badge"
                            id="festival-hero-type"
                            data-calendar-type="solar"
                            title="Phân loại sự kiện theo Âm lịch hoặc Dương lịch"
                        >
                            <i class="festival-cal__dot festival-cal__dot--solar" aria-hidden="true"></i>
                            <span id="festival-hero-type-text">Lễ Dương lịch</span>
                        </span>
                    </div>

                    <div class="festival-hero__date-row">
                        <time datetime="2026-11-20" class="festival-hero__solar" id="festival-hero-solar">20/11</time>
                        <div class="festival-hero__weekday-group">
                            <strong class="festival-hero__weekday" id="festival-hero-weekday">Thứ Sáu</strong>
                            <span class="festival-hero__year" id="festival-hero-year">Năm 2026 (Bính Ngọ)</span>
                        </div>
                    </div>

                    <h2 class="festival-hero__title" id="festival-hero-title" title="Ngày Nhà Giáo Việt Nam">
                        Ngày Nhà Giáo Việt Nam
                    </h2>

                    <p
                        class="festival-hero__lunar"
                        id="festival-hero-lunar"
                        title="Nhằm ngày 12/10 Âm lịch (Ngày Mậu Thân • Đại Trạch Thổ)"
                    >
                        Nhằm ngày <strong>12/10 Âm lịch</strong> (Ngày Mậu Thân • Đại Trạch Thổ)
                    </p>
                </div>

                <div class="festival-hero__detail-box">
                    <p
                        class="festival-hero__desc"
                        id="festival-hero-desc"
                        title="Ngày tôn vinh các nhà giáo và truyền thống Tôn sư trọng đạo tốt đẹp của dân tộc Việt Nam."
                    >
                        Ngày tôn vinh các nhà giáo và truyền thống "Tôn sư trọng đạo" tốt đẹp của dân tộc Việt Nam.
                    </p>
                    <div class="festival-hero__hours-line">
                        <span class="festival-hero__hours-label">Giờ Hoàng Đạo trong ngày:</span>
                        <strong
                            class="festival-hero__hours-val"
                            id="festival-hero-hours"
                            title="Tý (23-1), Sửu (1-3), Thìn (7-9), Tỵ (9-11), Mùi (13-15), Tuất (19-21)"
                        >
                            Tý (23-1), Sửu (1-3), Thìn (7-9), Tỵ (9-11), Mùi (13-15), Tuất (19-21)
                        </strong>
                    </div>
                </div>

                <footer class="festival-hero__footer">
                    <a
                        href="./day.html?date=2026-11-20"
                        class="festival-hero__link"
                        id="festival-hero-link"
                        title="Mở trang Chi tiết Ngày để tra cứu đầy đủ 12 canh giờ và Lục Diệu của ngày lễ này"
                    >
                        <span>Mở tờ lịch ngày này</span>
                        <span aria-hidden="true">→</span>
                    </a>

                    <img
                        src="./assets/icons/zodiac/snake.svg"
                        alt=""
                        aria-hidden="true"
                        class="festival-hero__zodiac"
                        id="festival-hero-zodiac"
                    />
                </footer>
            </article>
        </aside>

        <!-- CỘT PHẢI: BỘ LỌC NĂM/QUÝ ĐỨNG YÊN (KHÔNG BỊ KẸT GIỮA COUNTDOWN) + VÙNG CUỘN CARD ĐỘC LẬP -->
        <div class="festival-cal__main-right">
            <!-- 1. BỘ ĐIỀU KHIỂN NĂM (KHÓA TRONG 2025 - 2027), BỘ LỌC LOẠI LỄ & BENTO 4 QUÝ -->
            <header class="festival-controls" aria-label="Bộ điều khiển và lọc sự kiện lễ tết theo 4 quý">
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
                                Đang hiển thị 15 / 38 sự kiện
                            </span>
                        </div>
                        <h1 class="festival-controls__heading" id="festival-main-heading">
                            Sự Kiện &amp; Ngày Lễ Trong Năm <time datetime="2026" id="festival-heading-year">2026</time>
                        </h1>
                    </div>

                    <div
                        class="festival-controls__year-toolbar"
                        role="group"
                        aria-label="Chọn năm tra cứu (Giới hạn 2025 - 2027)"
                    >
                        <button
                            type="button"
                            class="month-cal__nav-btn"
                            id="festival-prev-year"
                            data-year-step="-1"
                            aria-label="Xem lễ tết năm trước (2025)"
                            title="Chuyển sang năm 2025"
                        >
                            <span aria-hidden="true">‹</span>
                        </button>

                        <details class="month-cal__dropdown js-cal-dropdown" id="festival-year-dropdown">
                            <summary
                                class="month-cal__summary"
                                aria-label="Chọn năm tra cứu, hiện tại là Năm 2026"
                                aria-expanded="false"
                                aria-controls="festival-year-list"
                                title="Mở danh sách chọn năm (2025 - 2027)"
                            >
                                <span class="month-cal__summary-text" id="festival-year-label">Năm 2026</span>
                                <img
                                    src="./assets/icons/arrow-down.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="month-cal__arrow icon"
                                />
                            </summary>
                            <ul
                                class="month-cal__dropdown-menu month-cal__dropdown-menu--year"
                                id="festival-year-list"
                                role="listbox"
                                aria-label="Danh sách năm"
                            >
                                <li>
                                    <button
                                        type="button"
                                        role="option"
                                        aria-selected="false"
                                        data-year="2025"
                                        class="month-cal__option"
                                        title="Xem lễ tết năm 2025"
                                    >
                                        Năm 2025
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        role="option"
                                        aria-selected="true"
                                        data-year="2026"
                                        class="month-cal__option is-selected"
                                        title="Xem lễ tết năm 2026"
                                    >
                                        Năm 2026
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        role="option"
                                        aria-selected="false"
                                        data-year="2027"
                                        class="month-cal__option"
                                        title="Xem lễ tết năm 2027"
                                    >
                                        Năm 2027
                                    </button>
                                </li>
                            </ul>
                        </details>

                        <button
                            type="button"
                            class="month-cal__nav-btn"
                            id="festival-next-year"
                            data-year-step="1"
                            aria-label="Xem lễ tết năm sau (2027)"
                            title="Chuyển sang năm 2027"
                        >
                            <span aria-hidden="true">›</span>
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
                            title="Hiển thị cả sự kiện Âm lịch và Dương lịch"
                        >
                            <span>Tất cả sự kiện</span>
                            <small id="count-filter-all">38</small>
                        </button>

                        <button
                            type="button"
                            class="festival-controls__filter-btn"
                            data-festival-filter="lunar"
                            aria-pressed="false"
                            aria-controls="festival-bento-grid"
                            title="Chỉ hiển thị các ngày Lễ Tết truyền thống tính theo Âm lịch"
                        >
                            <i class="festival-cal__dot festival-cal__dot--lunar" aria-hidden="true"></i>
                            <span>Lễ Âm lịch</span>
                            <small id="count-filter-lunar">15</small>
                        </button>

                        <button
                            type="button"
                            class="festival-controls__filter-btn"
                            data-festival-filter="solar"
                            aria-pressed="false"
                            aria-controls="festival-bento-grid"
                            title="Chỉ hiển thị các ngày Lễ kỷ niệm tính theo Dương lịch"
                        >
                            <i class="festival-cal__dot festival-cal__dot--solar" aria-hidden="true"></i>
                            <span>Lễ Dương lịch</span>
                            <small id="count-filter-solar">23</small>
                        </button>

                        <button
                            type="button"
                            class="festival-controls__filter-btn"
                            data-festival-filter="upcoming"
                            aria-pressed="false"
                            aria-controls="festival-bento-grid"
                            title="Chỉ hiển thị các sự kiện sắp diễn ra tính từ hôm nay"
                        >
                            <span aria-hidden="true">✨</span>
                            <span>Sắp diễn ra</span>
                            <small id="count-filter-upcoming">6</small>
                        </button>
                    </div>

                    <button
                        type="button"
                        class="festival-controls__reset-btn"
                        id="festival-reset-btn"
                        data-action="reset-filters"
                        aria-controls="festival-bento-grid"
                        title="Quay về chế độ xem Tất cả sự kiện Cả năm"
                        hidden
                    >
                        <span aria-hidden="true">↺</span>
                        <span>Xem cả năm</span>
                    </button>
                </div>

                <!-- Bento 4 Quý (Xuân - Hạ - Thu - Đông) + Ô Master "Cả năm" -->
                <div
                    class="festival-seasons-bento"
                    id="festival-jump-grid"
                    role="tablist"
                    aria-label="Lọc sự kiện theo 4 quý Xuân Hạ Thu Đông (Dùng phím mũi tên trái/phải để di chuyển)"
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
                        title="Hiển thị toàn bộ sự kiện tiêu biểu trong cả 4 quý của năm"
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
                        data-season="spring"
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
                                title="Tháng 1 (Mùa Xuân): Tết Dương lịch, Ngày Học sinh - Sinh viên VN"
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
                                data-has-major="true"
                                title="Tháng 2 (Mùa Xuân): Có Đại lễ Tết Nguyên Đán Bính Ngọ"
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
                                title="Tháng 3 (Mùa Xuân): Tết Nguyên Tiêu, Quốc tế Phụ nữ 8/3"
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
                        data-season="summer"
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
                                data-has-major="true"
                                title="Tháng 4 (Mùa Hạ): Có Đại lễ Giỗ Tổ Hùng Vương & 30/4"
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
                                data-has-major="true"
                                title="Tháng 5 (Mùa Hạ): Quốc tế Lao động 1/5 & Đại lễ Phật Đản"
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
                                title="Tháng 6 (Mùa Hạ): Quốc tế Thiếu nhi 1/6, Tết Đoan Ngọ"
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
                        data-season="autumn"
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
                                title="Tháng 7 (Mùa Thu): Ngày Thương binh - Liệt sĩ 27/7"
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
                                title="Tháng 8 (Mùa Thu): Cách mạng Tháng Tám, Lễ Vu Lan"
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
                                data-has-major="true"
                                title="Tháng 9 (Mùa Thu): Có Đại lễ Quốc khánh 2/9 & Tết Trung Thu"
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
                        data-season="winter"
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
                                title="Tháng 10 (Mùa Đông): Giải phóng Thủ đô, Phụ nữ VN 20/10"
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
                                title="Tháng 11 (Mùa Đông): Ngày Nhà giáo Việt Nam 20/11"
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
                                data-has-major="true"
                                title="Tháng 12 (Mùa Đông): Ngày QĐND Việt Nam & Lễ Giáng Sinh"
                            >
                                T12
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <!-- 2. KHUNG LƯỚI BENTO SỰ KIỆN CÓ SCROLL ĐỘC LẬP -->
            <div
                class="festival-bento-box"
                role="region"
                aria-label="Danh sách các ngày lễ trong năm"
                itemscope
                itemtype="https://schema.org/ItemList"
            >
                <div class="festival-bento-box__bar">
                    <span class="festival-bento-box__hint">
                        💡 Rê chuột vào card để xem nhanh trên Hero trái • Bấm chọn card để ghim lên Đồng hồ đếm ngược
                    </span>
                </div>

                <div
                    class="festival-bento-box__scroll-viewport"
                    id="festival-scroll-viewport"
                    tabindex="0"
                    role="region"
                    aria-label="Vùng cuộn danh sách thẻ sự kiện lễ tết"
                >
                    <div class="festival-bento-grid" id="festival-bento-grid">
                        <!-- [ĐẠI LỄ 2x2 #1] GIỖ TỔ HÙNG VƯƠNG -->
                        <button
                            type="button"
                            class="festival-tile festival-tile--major"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="gio-to-hung-vuong"
                            data-major="true"
                            data-extra="false"
                            data-date="2026-04-26"
                            data-solar="26/04"
                            data-lunar="10/03"
                            data-lunar-day="10"
                            data-lunar-month="3"
                            data-weekday="Chủ Nhật"
                            data-month="4"
                            data-calendar-type="lunar"
                            data-zodiac="dragon"
                            title="Bấm để ghim đếm ngược: Đại lễ Giỗ Tổ Hùng Vương (10/3 Âm lịch - 26/04/2026)"
                        >
                            <link itemprop="url" href="./day.html?date=2026-04-26" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__major-tag">Đại Lễ Quốc Gia</span>
                                <span class="festival-tile__type-pill">10/3 Âm Lịch</span>
                            </div>
                            <div class="festival-tile__main">
                                <h3 class="festival-tile__title" itemprop="name">Giỗ Tổ Hùng Vương</h3>
                                <p class="festival-tile__desc" itemprop="description">
                                    "Dù ai đi ngược về xuôi, nhớ ngày Giỗ Tổ mùng Mười tháng Ba" — Ngày Quốc giỗ tưởng
                                    nhớ công đức dựng nước của các Vua Hùng.
                                </p>
                            </div>
                            <div class="festival-tile__foot">
                                <div class="festival-tile__big-date">
                                    <time itemprop="startDate" datetime="2026-04-26" class="festival-tile__big-num"
                                        >26/04</time
                                    >
                                    <span class="festival-tile__big-sub">Chủ Nhật • Tháng 4 Dương lịch</span>
                                </div>
                                <span class="festival-tile__cta" aria-hidden="true">🎯</span>
                            </div>
                            <img
                                src="./assets/icons/zodiac/dragon.svg"
                                alt=""
                                aria-hidden="true"
                                class="festival-tile__zodiac"
                            />
                        </button>

                        <!-- [LỄ THƯỜNG 1x1 #1] TẾT DƯƠNG LỊCH -->
                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="tet-duong-lich"
                            data-major="false"
                            data-extra="false"
                            data-date="2026-01-01"
                            data-solar="01/01"
                            data-lunar="13/11"
                            data-weekday="Thứ Năm"
                            data-month="1"
                            data-calendar-type="solar"
                            data-zodiac="horse"
                            data-desc="Ngày đầu tiên của năm mới theo lịch Gregorius, khởi đầu chu kỳ công việc và kế hoạch mới."
                            title="Bấm để xem đếm ngược: Tết Dương lịch (01/01/2026)"
                        >
                            <link itemprop="url" href="./day.html?date=2026-01-01" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">01/01</span>
                                <span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Tết Dương Lịch Năm Mới</strong>
                                <span class="festival-tile__meta">
                                    <time itemprop="startDate" datetime="2026-01-01">Thứ Năm</time> • 13/11
                                    <abbr title="Âm lịch">ÂL</abbr>
                                </span>
                            </div>
                        </button>

                        <!-- [LỄ THƯỜNG 1x1 #2] TẾT ÔNG CÔNG ÔNG TÁO -->
                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="ong-cong-ong-tao"
                            data-major="false"
                            data-extra="false"
                            data-date="2026-02-10"
                            data-solar="10/02"
                            data-lunar="23/12"
                            data-lunar-day="23"
                            data-lunar-month="12"
                            data-weekday="Thứ Ba"
                            data-month="2"
                            data-calendar-type="lunar"
                            data-zodiac="dog"
                            data-desc="Lễ tiễn Ông Công Ông Táo chầu trời ngày 23 tháng Chạp, dọn dẹp bếp lửa và chuẩn bị đón Tết."
                            title="Bấm để xem đếm ngược: Tết Ông Công Ông Táo (23 tháng Chạp - 10/02/2026)"
                        >
                            <link itemprop="url" href="./day.html?date=2026-02-10" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge festival-tile__day-badge--lunar">10/02</span>
                                <span class="festival-tile__badge festival-tile__badge--lunar">23/12 ÂL</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Tết Ông Công Ông Táo</strong>
                                <span class="festival-tile__meta">
                                    <time itemprop="startDate" datetime="2026-02-10">Thứ Ba</time> • 23 tháng Chạp
                                </span>
                            </div>
                        </button>

                        <!-- [LỄ THƯỜNG 1x1 #3] VALENTINE -->
                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="valentine"
                            data-major="false"
                            data-extra="false"
                            data-date="2026-02-14"
                            data-solar="14/02"
                            data-lunar="27/12"
                            data-weekday="Thứ Bảy"
                            data-month="2"
                            data-calendar-type="solar"
                            data-zodiac="tiger"
                            data-desc="Ngày Lễ Tình Nhân 14/2 tôn vinh tình yêu đôi lứa và sự gắn kết yêu thương."
                            title="Bấm để xem đếm ngược: Lễ Tình nhân Valentine (14/02/2026)"
                        >
                            <link itemprop="url" href="./day.html?date=2026-02-14" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">14/02</span>
                                <span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Lễ Tình Nhân (Valentine)</strong>
                                <span class="festival-tile__meta">
                                    <time itemprop="startDate" datetime="2026-02-14">Thứ Bảy</time> • 27/12 ÂL
                                </span>
                            </div>
                        </button>

                        <!-- [ĐẠI LỄ 2x2 #2] TẾT NGUYÊN ĐÁN BÍNH NGỌ -->
                        <button
                            type="button"
                            class="festival-tile festival-tile--major"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="tet-nguyen-dan"
                            data-major="true"
                            data-extra="false"
                            data-date="2026-02-17"
                            data-solar="17/02"
                            data-lunar="01/01"
                            data-lunar-day="1"
                            data-lunar-month="1"
                            data-weekday="Thứ Ba"
                            data-month="2"
                            data-calendar-type="lunar"
                            data-zodiac="horse"
                            title="Bấm để ghim đếm ngược: Đại lễ Mùng 1 Tết Nguyên Đán Bính Ngọ (17/02/2026)"
                        >
                            <link itemprop="url" href="./day.html?date=2026-02-17" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__major-tag">Đại Lễ Cổ Truyền</span>
                                <span class="festival-tile__type-pill">Mùng 1/1 Âm Lịch</span>
                            </div>
                            <div class="festival-tile__main">
                                <h3 class="festival-tile__title" itemprop="name">Tết Nguyên Đán Bính Ngọ</h3>
                                <p class="festival-tile__desc" itemprop="description">
                                    Khởi đầu năm mới Bính Ngọ (Thiên Hà Thủy) • Ngày Quý Tỵ • Giờ Hoàng Đạo xuất hành
                                    đầu năm: Sửu, Thìn, Ngọ.
                                </p>
                            </div>
                            <div class="festival-tile__foot">
                                <div class="festival-tile__big-date">
                                    <time itemprop="startDate" datetime="2026-02-17" class="festival-tile__big-num"
                                        >17/02</time
                                    >
                                    <span class="festival-tile__big-sub">Thứ Ba • Mùng 1 Tết Âm lịch</span>
                                </div>
                                <span class="festival-tile__cta" aria-hidden="true">🎯</span>
                            </div>
                            <img
                                src="./assets/icons/zodiac/horse.svg"
                                alt=""
                                aria-hidden="true"
                                class="festival-tile__zodiac"
                            />
                        </button>

                        <!-- [LỄ THƯỜNG 1x1 #4] NGÀY VÍA THẦN TÀI -->
                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="via-than-tai"
                            data-major="false"
                            data-extra="false"
                            data-date="2026-02-26"
                            data-solar="26/02"
                            data-lunar="10/01"
                            data-lunar-day="10"
                            data-lunar-month="1"
                            data-weekday="Thứ Năm"
                            data-month="2"
                            data-calendar-type="lunar"
                            data-zodiac="tiger"
                            data-desc="Mùng 10 tháng Giêng vía Thần Tài, ngày cầu tài lộc, mua vàng lấy may và khai trương đầu xuân."
                            title="Bấm để xem đếm ngược: Ngày vía Thần Tài (26/02/2026)"
                        >
                            <link itemprop="url" href="./day.html?date=2026-02-26" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge festival-tile__day-badge--lunar">26/02</span>
                                <span class="festival-tile__badge festival-tile__badge--lunar">10/01 ÂL</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Ngày Vía Thần Tài</strong>
                                <span class="festival-tile__meta">
                                    <time itemprop="startDate" datetime="2026-02-26">Thứ Năm</time> • Cầu tài khai lộc
                                </span>
                            </div>
                        </button>

                        <!-- [LỄ THƯỜNG 1x1 #5] TẾT NGUYÊN TIÊU -->
                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="tet-nguyen-tieu"
                            data-major="false"
                            data-extra="false"
                            data-date="2026-03-03"
                            data-solar="03/03"
                            data-lunar="15/01"
                            data-lunar-day="15"
                            data-lunar-month="1"
                            data-weekday="Thứ Ba"
                            data-month="3"
                            data-calendar-type="lunar"
                            data-zodiac="goat"
                            data-desc="Rằm tháng Giêng (Tết Thượng Nguyên) — Lễ cầu bình an đầu năm tại các chùa và gia đình."
                            title="Bấm để xem đếm ngược: Tết Nguyên Tiêu - Rằm tháng Giêng (03/03/2026)"
                        >
                            <link itemprop="url" href="./day.html?date=2026-03-03" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge festival-tile__day-badge--lunar">03/03</span>
                                <span class="festival-tile__badge festival-tile__badge--lunar">15/01 ÂL</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name"
                                    >Tết Nguyên Tiêu (Rằm Tháng Giêng)</strong
                                >
                                <span class="festival-tile__meta">
                                    <time itemprop="startDate" datetime="2026-03-03">Thứ Ba</time> • Thượng Nguyên
                                </span>
                            </div>
                        </button>

                        <!-- [LỄ THƯỜNG 1x1 #6] QUỐC TẾ PHỤ NỮ -->
                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="quoc-te-phu-nu"
                            data-major="false"
                            data-extra="false"
                            data-date="2026-03-08"
                            data-solar="08/03"
                            data-lunar="20/01"
                            data-weekday="Chủ Nhật"
                            data-month="3"
                            data-calendar-type="solar"
                            data-zodiac="mouse"
                            data-desc="Ngày Quốc tế Phụ nữ 8/3 tôn vinh vẻ đẹp, sự cống hiến của một nửa thế giới."
                            title="Bấm để xem đếm ngược: Ngày Quốc tế Phụ nữ 8/3 (08/03/2026)"
                        >
                            <link itemprop="url" href="./day.html?date=2026-03-08" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">08/03</span>
                                <span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Ngày Quốc Tế Phụ Nữ</strong>
                                <span class="festival-tile__meta">
                                    <time itemprop="startDate" datetime="2026-03-08">Chủ Nhật</time> • 20/01 ÂL
                                </span>
                            </div>
                        </button>

                        <!-- [LỄ THƯỜNG 1x1 #7] GIẢI PHÓNG MIỀN NAM -->
                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="giai-phong-mien-nam"
                            data-major="false"
                            data-extra="false"
                            data-date="2026-04-30"
                            data-solar="30/04"
                            data-lunar="14/03"
                            data-weekday="Thứ Năm"
                            data-month="4"
                            data-calendar-type="solar"
                            data-zodiac="snake"
                            data-desc="Ngày Giải phóng miền Nam, thống nhất đất nước 30/04 — Mốc son chói lọi của lịch sử dân tộc."
                            title="Bấm để xem đếm ngược: Ngày Giải phóng miền Nam (30/04/2026)"
                        >
                            <link itemprop="url" href="./day.html?date=2026-04-30" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">30/04</span>
                                <span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name"
                                    >Giải Phóng Miền Nam, Thống Nhất</strong
                                >
                                <span class="festival-tile__meta">
                                    <time itemprop="startDate" datetime="2026-04-30">Thứ Năm</time> • 14/03 ÂL
                                </span>
                            </div>
                        </button>

                        <!-- [LỄ THƯỜNG 1x1 #8] QUỐC TẾ LAO ĐỘNG -->
                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="quoc-te-lao-dong"
                            data-major="false"
                            data-extra="false"
                            data-date="2026-05-01"
                            data-solar="01/05"
                            data-lunar="15/03"
                            data-weekday="Thứ Sáu"
                            data-month="5"
                            data-calendar-type="solar"
                            data-zodiac="horse"
                            data-desc="Ngày Quốc tế Lao động 1/5 tôn vinh giai cấp lao động và tinh thần đoàn kết."
                            title="Bấm để xem đếm ngược: Ngày Quốc tế Lao động 1/5 (01/05/2026)"
                        >
                            <link itemprop="url" href="./day.html?date=2026-05-01" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">01/05</span>
                                <span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Ngày Quốc Tế Lao Động</strong>
                                <span class="festival-tile__meta">
                                    <time itemprop="startDate" datetime="2026-05-01">Thứ Sáu</time> • 15/03 ÂL
                                </span>
                            </div>
                        </button>

                        <!-- [ĐẠI LỄ 2x2 #3] QUỐC KHÁNH VIỆT NAM -->
                        <button
                            type="button"
                            class="festival-tile festival-tile--major"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="quoc-khanh-2-9"
                            data-major="true"
                            data-extra="false"
                            data-date="2026-09-02"
                            data-solar="02/09"
                            data-lunar="21/07"
                            data-weekday="Thứ Tư"
                            data-month="9"
                            data-calendar-type="solar"
                            data-zodiac="dog"
                            title="Bấm để ghim đếm ngược: Ngày Quốc khánh Việt Nam (02/09/2026)"
                        >
                            <link itemprop="url" href="./day.html?date=2026-09-02" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__major-tag">Đại Lễ Quốc Khánh</span>
                                <span class="festival-tile__type-pill">Dương Lịch</span>
                            </div>
                            <div class="festival-tile__main">
                                <h3 class="festival-tile__title" itemprop="name">Quốc Khánh Việt Nam 2/9</h3>
                                <p class="festival-tile__desc" itemprop="description">
                                    Kỷ niệm ngày Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập tại Quảng trường Ba
                                    Đình, khai sinh nước Việt Nam Dân chủ Cộng hòa.
                                </p>
                            </div>
                            <div class="festival-tile__foot">
                                <div class="festival-tile__big-date">
                                    <time itemprop="startDate" datetime="2026-09-02" class="festival-tile__big-num"
                                        >02/09</time
                                    >
                                    <span class="festival-tile__big-sub">Thứ Tư • 21/07 Âm lịch</span>
                                </div>
                                <span class="festival-tile__cta" aria-hidden="true">🎯</span>
                            </div>
                            <img
                                src="./assets/icons/zodiac/dog.svg"
                                alt=""
                                aria-hidden="true"
                                class="festival-tile__zodiac"
                            />
                        </button>

                        <!-- [LỄ THƯỜNG 1x1 #9] TẾT ĐOAN NGỌ -->
                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="tet-doan-ngo"
                            data-major="false"
                            data-extra="false"
                            data-date="2026-06-19"
                            data-solar="19/06"
                            data-lunar="05/05"
                            data-lunar-day="5"
                            data-lunar-month="5"
                            data-weekday="Thứ Sáu"
                            data-month="6"
                            data-calendar-type="lunar"
                            data-zodiac="goat"
                            data-desc="Tết Đoan Ngọ mùng 5 tháng 5 Âm lịch — Phong tục diệt sâu bọ, thưởng thức rượu nếp và hoa quả đầu mùa."
                            title="Bấm để xem đếm ngược: Tết Đoan Ngọ (19/06/2026)"
                        >
                            <link itemprop="url" href="./day.html?date=2026-06-19" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge festival-tile__day-badge--lunar">19/06</span>
                                <span class="festival-tile__badge festival-tile__badge--lunar">05/05 ÂL</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Tết Đoan Ngọ (Mùng 5/5)</strong>
                                <span class="festival-tile__meta">
                                    <time itemprop="startDate" datetime="2026-06-19">Thứ Sáu</time> • Tết giữa năm
                                </span>
                            </div>
                        </button>

                        <!-- [LỄ THƯỜNG 1x1 #10] LỄ VU LAN -->
                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="le-vu-lan"
                            data-major="false"
                            data-extra="false"
                            data-date="2026-08-27"
                            data-solar="27/08"
                            data-lunar="15/07"
                            data-lunar-day="15"
                            data-lunar-month="7"
                            data-weekday="Thứ Năm"
                            data-month="8"
                            data-calendar-type="lunar"
                            data-zodiac="dragon"
                            data-desc="Đại lễ Vu Lan Báo Hiếu (Rằm tháng Bảy Âm lịch) — Dịp tưởng nhớ công ơn sinh thành dưỡng dục của cha mẹ."
                            title="Bấm để xem đếm ngược: Lễ Vu Lan Báo Hiếu (27/08/2026)"
                        >
                            <link itemprop="url" href="./day.html?date=2026-08-27" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge festival-tile__day-badge--lunar">27/08</span>
                                <span class="festival-tile__badge festival-tile__badge--lunar">15/07 ÂL</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Đại Lễ Vu Lan Báo Hiếu</strong>
                                <span class="festival-tile__meta">
                                    <time itemprop="startDate" datetime="2026-08-27">Thứ Năm</time> • Rằm tháng Bảy
                                </span>
                            </div>
                        </button>

                        <!-- [LỄ THƯỜNG 1x1 #11] TẾT TRUNG THU -->
                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="tet-trung-thu"
                            data-major="false"
                            data-extra="false"
                            data-date="2026-09-25"
                            data-solar="25/09"
                            data-lunar="15/08"
                            data-lunar-day="15"
                            data-lunar-month="8"
                            data-weekday="Thứ Sáu"
                            data-month="9"
                            data-calendar-type="lunar"
                            data-zodiac="rooster"
                            data-desc="Tết Trung Thu Rằm tháng Tám — Đêm hội trăng rằm đoàn viên, phá cỗ trông trăng và rước đèn."
                            title="Bấm để xem đếm ngược: Tết Trung Thu (25/09/2026)"
                        >
                            <link itemprop="url" href="./day.html?date=2026-09-25" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge festival-tile__day-badge--lunar">25/09</span>
                                <span class="festival-tile__badge festival-tile__badge--lunar">15/08 ÂL</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Tết Trung Thu Đoàn Viên</strong>
                                <span class="festival-tile__meta">
                                    <time itemprop="startDate" datetime="2026-09-25">Thứ Sáu</time> • Rằm tháng Tám
                                </span>
                            </div>
                        </button>

                        <!-- [LỄ THƯỜNG 1x1 #12] NGÀY NHÀ GIÁO VIỆT NAM -->
                        <button
                            type="button"
                            class="festival-tile is-active"
                            tabindex="0"
                            aria-pressed="true"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="nha-giao-viet-nam"
                            data-major="false"
                            data-extra="false"
                            data-date="2026-11-20"
                            data-solar="20/11"
                            data-lunar="12/10"
                            data-weekday="Thứ Sáu"
                            data-month="11"
                            data-calendar-type="solar"
                            data-zodiac="snake"
                            data-desc="Ngày tôn vinh các nhà giáo và truyền thống 'Tôn sư trọng đạo' tốt đẹp của dân tộc Việt Nam."
                            title="Đang chọn đếm ngược: Ngày Nhà giáo Việt Nam 20/11 (20/11/2026)"
                        >
                            <link itemprop="url" href="./day.html?date=2026-11-20" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">20/11</span>
                                <span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Ngày Nhà Giáo Việt Nam</strong>
                                <span class="festival-tile__meta">
                                    <time itemprop="startDate" datetime="2026-11-20">Thứ Sáu</time> • 12/10 ÂL
                                </span>
                            </div>
                        </button>

                        <!-- ==================== NHÓM MỞ RỘNG (data-extra="true" + hidden) ==================== -->
                        <button
                            type="button"
                            class="festival-tile festival-tile--major"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="giao-thua-tet"
                            data-major="true"
                            data-extra="true"
                            data-date="2026-02-16"
                            data-solar="16/02"
                            data-lunar="29/12"
                            data-lunar-day="29"
                            data-lunar-month="12"
                            data-weekday="Thứ Hai"
                            data-month="2"
                            data-calendar-type="lunar"
                            data-zodiac="dragon"
                            title="Bấm để ghim đếm ngược: Đêm Giao Thừa Tết Nguyên Đán Bính Ngọ (16/02/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-02-16" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__major-tag">Thời Khắc Thiêng Liêng</span>
                                <span class="festival-tile__type-pill">29 Tháng Chạp</span>
                            </div>
                            <div class="festival-tile__main">
                                <h3 class="festival-tile__title" itemprop="name">Đêm Giao Thừa Bính Ngọ</h3>
                                <p class="festival-tile__desc" itemprop="description">
                                    Lễ Trừ Tịch tiễn năm cũ Ất Tỵ, đón tân niên Bính Ngọ và thực hành nghi lễ cúng Giao
                                    Thừa ngoài trời, trong nhà.
                                </p>
                            </div>
                            <div class="festival-tile__foot">
                                <div class="festival-tile__big-date">
                                    <time itemprop="startDate" datetime="2026-02-16" class="festival-tile__big-num"
                                        >16/02</time
                                    >
                                    <span class="festival-tile__big-sub">Thứ Hai • Tất niên tháng Chạp</span>
                                </div>
                                <span class="festival-tile__cta" aria-hidden="true">🎯</span>
                            </div>
                            <img
                                src="./assets/icons/zodiac/dragon.svg"
                                alt=""
                                aria-hidden="true"
                                class="festival-tile__zodiac"
                            />
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="hoc-sinh-sinh-vien"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-01-09"
                            data-solar="09/01"
                            data-lunar="21/11"
                            data-weekday="Thứ Sáu"
                            data-month="1"
                            data-calendar-type="solar"
                            data-zodiac="tiger"
                            title="Ngày Học sinh - Sinh viên Việt Nam (09/01/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-01-09" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">09/01</span
                                ><span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Ngày Học Sinh - Sinh Viên VN</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-01-09">Thứ Sáu</time> • 21/11 ÂL</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="thanh-lap-dang"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-02-03"
                            data-solar="03/02"
                            data-lunar="16/12"
                            data-weekday="Thứ Ba"
                            data-month="2"
                            data-calendar-type="solar"
                            data-zodiac="cat"
                            title="Ngày thành lập Đảng Cộng sản Việt Nam (03/02/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-02-03" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">03/02</span
                                ><span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Thành Lập Đảng CSVN</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-02-03">Thứ Ba</time> • 16/12 ÂL</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="mung-2-tet"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-02-18"
                            data-solar="18/02"
                            data-lunar="02/01"
                            data-lunar-day="2"
                            data-lunar-month="1"
                            data-weekday="Thứ Tư"
                            data-month="2"
                            data-calendar-type="lunar"
                            data-zodiac="horse"
                            title="Mùng 2 Tết Nguyên Đán (18/02/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-02-18" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge festival-tile__day-badge--lunar">18/02</span
                                ><span class="festival-tile__badge festival-tile__badge--lunar">02/01 ÂL</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Mùng 2 Tết Nguyên Đán</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-02-18">Thứ Tư</time> • Tết bên
                                    ngoại</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="mung-3-tet"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-02-19"
                            data-solar="19/02"
                            data-lunar="03/01"
                            data-lunar-day="3"
                            data-lunar-month="1"
                            data-weekday="Thứ Năm"
                            data-month="2"
                            data-calendar-type="lunar"
                            data-zodiac="goat"
                            title="Mùng 3 Tết Nguyên Đán (19/02/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-02-19" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge festival-tile__day-badge--lunar">19/02</span
                                ><span class="festival-tile__badge festival-tile__badge--lunar">03/01 ÂL</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Mùng 3 Tết Nguyên Đán</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-02-19">Thứ Năm</time> • Tết thầy cô</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="via-ngoc-hoang"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-02-25"
                            data-solar="25/02"
                            data-lunar="09/01"
                            data-lunar-day="9"
                            data-lunar-month="1"
                            data-weekday="Thứ Tư"
                            data-month="2"
                            data-calendar-type="lunar"
                            data-zodiac="buffalo"
                            title="Ngày vía Ngọc Hoàng (25/02/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-02-25" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge festival-tile__day-badge--lunar">25/02</span
                                ><span class="festival-tile__badge festival-tile__badge--lunar">09/01 ÂL</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Ngày Vía Ngọc Hoàng</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-02-25">Thứ Tư</time> • Mùng 9 tháng
                                    Giêng</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="thay-thuoc-vn"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-02-27"
                            data-solar="27/02"
                            data-lunar="11/01"
                            data-weekday="Thứ Sáu"
                            data-month="2"
                            data-calendar-type="solar"
                            data-zodiac="cat"
                            title="Ngày Thầy thuốc Việt Nam (27/02/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-02-27" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">27/02</span
                                ><span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Ngày Thầy Thuốc Việt Nam</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-02-27">Thứ Sáu</time> • 11/01 ÂL</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="quoc-te-hanh-phuc"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-03-20"
                            data-solar="20/03"
                            data-lunar="02/02"
                            data-weekday="Thứ Sáu"
                            data-month="3"
                            data-calendar-type="solar"
                            data-zodiac="mouse"
                            title="Ngày Quốc tế Hạnh phúc (20/03/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-03-20" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">20/03</span
                                ><span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Ngày Quốc Tế Hạnh Phúc</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-03-20">Thứ Sáu</time> • 02/02 ÂL</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="thanh-lap-doan"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-03-26"
                            data-solar="26/03"
                            data-lunar="08/02"
                            data-weekday="Thứ Năm"
                            data-month="3"
                            data-calendar-type="solar"
                            data-zodiac="horse"
                            title="Ngày thành lập Đoàn TNCS Hồ Chí Minh (26/03/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-03-26" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">26/03</span
                                ><span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Thành Lập Đoàn TNCS HCM</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-03-26">Thứ Năm</time> • 08/02 ÂL</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile festival-tile--major"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="dai-le-phat-dan"
                            data-major="true"
                            data-extra="true"
                            data-date="2026-05-31"
                            data-solar="31/05"
                            data-lunar="15/04"
                            data-lunar-day="15"
                            data-lunar-month="4"
                            data-weekday="Chủ Nhật"
                            data-month="5"
                            data-calendar-type="lunar"
                            data-zodiac="mouse"
                            title="Đại lễ Phật Đản - Rằm tháng Tư Âm lịch (31/05/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-05-31" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__major-tag">Đại Lễ Phật Giáo</span>
                                <span class="festival-tile__type-pill">15/4 Âm Lịch</span>
                            </div>
                            <div class="festival-tile__main">
                                <h3 class="festival-tile__title" itemprop="name">Đại Lễ Phật Đản (Vesak)</h3>
                                <p class="festival-tile__desc" itemprop="description">
                                    Kỷ niệm ngày Đức Phật Thích Ca Mâu Ni đản sinh (Rằm tháng Tư Âm lịch) — Ngày cầu an,
                                    hướng thiện và thực hành từ bi.
                                </p>
                            </div>
                            <div class="festival-tile__foot">
                                <div class="festival-tile__big-date">
                                    <time itemprop="startDate" datetime="2026-05-31" class="festival-tile__big-num"
                                        >31/05</time
                                    >
                                    <span class="festival-tile__big-sub">Chủ Nhật • Rằm tháng Tư ÂL</span>
                                </div>
                                <span class="festival-tile__cta" aria-hidden="true">🎯</span>
                            </div>
                            <img
                                src="./assets/icons/zodiac/mouse.svg"
                                alt=""
                                aria-hidden="true"
                                class="festival-tile__zodiac"
                            />
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="tiet-thanh-minh"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-04-05"
                            data-solar="05/04"
                            data-lunar="18/02"
                            data-lunar-day="18"
                            data-lunar-month="2"
                            data-weekday="Chủ Nhật"
                            data-month="4"
                            data-calendar-type="lunar"
                            data-zodiac="dragon"
                            title="Tết Thanh Minh - Lễ Tảo mộ (05/04/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-04-05" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge festival-tile__day-badge--lunar">05/04</span
                                ><span class="festival-tile__badge festival-tile__badge--lunar">18/02 ÂL</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Tết Thanh Minh (Tảo Mộ)</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-04-05">Chủ Nhật</time> • Tiết Thanh
                                    Minh</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="tet-han-thuc"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-04-19"
                            data-solar="19/04"
                            data-lunar="03/03"
                            data-lunar-day="3"
                            data-lunar-month="3"
                            data-weekday="Chủ Nhật"
                            data-month="4"
                            data-calendar-type="lunar"
                            data-zodiac="horse"
                            title="Tết Hàn Thực (19/04/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-04-19" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge festival-tile__day-badge--lunar">19/04</span
                                ><span class="festival-tile__badge festival-tile__badge--lunar">03/03 ÂL</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Tết Hàn Thực (Mùng 3/3)</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-04-19">Chủ Nhật</time> • Bánh trôi bánh
                                    chay</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="ngay-sach-vn"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-04-21"
                            data-solar="21/04"
                            data-lunar="05/03"
                            data-weekday="Thứ Ba"
                            data-month="4"
                            data-calendar-type="solar"
                            data-zodiac="monkey"
                            title="Ngày Sách Việt Nam (21/04/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-04-21" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">21/04</span
                                ><span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Ngày Sách Việt Nam</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-04-21">Thứ Ba</time> • 05/03 ÂL</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="dien-bien-phu"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-05-07"
                            data-solar="07/05"
                            data-lunar="21/03"
                            data-weekday="Thứ Năm"
                            data-month="5"
                            data-calendar-type="solar"
                            data-zodiac="mouse"
                            title="Chiến thắng Điện Biên Phủ (07/05/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-05-07" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">07/05</span
                                ><span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Chiến Thắng Điện Biên Phủ</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-05-07">Thứ Năm</time> • 21/03 ÂL</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="quoc-te-thieu-nhi"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-06-01"
                            data-solar="01/06"
                            data-lunar="16/04"
                            data-weekday="Thứ Hai"
                            data-month="6"
                            data-calendar-type="solar"
                            data-zodiac="buffalo"
                            title="Ngày Quốc tế Thiếu nhi (01/06/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-06-01" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">01/06</span
                                ><span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Ngày Quốc Tế Thiếu Nhi</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-06-01">Thứ Hai</time> • 16/04 ÂL</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="bao-chi-vn"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-06-21"
                            data-solar="21/06"
                            data-lunar="07/05"
                            data-weekday="Chủ Nhật"
                            data-month="6"
                            data-calendar-type="solar"
                            data-zodiac="rooster"
                            title="Ngày Báo chí Cách mạng Việt Nam (21/06/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-06-21" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">21/06</span
                                ><span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Báo Chí Cách Mạng VN</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-06-21">Chủ Nhật</time> • 07/05 ÂL</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="gia-dinh-vn"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-06-28"
                            data-solar="28/06"
                            data-lunar="14/05"
                            data-weekday="Chủ Nhật"
                            data-month="6"
                            data-calendar-type="solar"
                            data-zodiac="dragon"
                            title="Ngày Gia đình Việt Nam (28/06/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-06-28" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">28/06</span
                                ><span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Ngày Gia Đình Việt Nam</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-06-28">Chủ Nhật</time> • 14/05 ÂL</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="thuong-binh-liet-si"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-07-27"
                            data-solar="27/07"
                            data-lunar="14/06"
                            data-weekday="Thứ Hai"
                            data-month="7"
                            data-calendar-type="solar"
                            data-zodiac="rooster"
                            title="Ngày Thương binh - Liệt sĩ (27/07/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-07-27" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">27/07</span
                                ><span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Ngày Thương Binh - Liệt Sĩ</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-07-27">Thứ Hai</time> • 14/06 ÂL</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile festival-tile--major"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="giang-sinh-noel"
                            data-major="true"
                            data-extra="true"
                            data-date="2026-12-25"
                            data-solar="25/12"
                            data-lunar="17/11"
                            data-weekday="Thứ Sáu"
                            data-month="12"
                            data-calendar-type="solar"
                            data-zodiac="dragon"
                            title="Lễ Giáng Sinh Noel (25/12/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-12-25" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__major-tag">Lễ Hội Cuối Năm</span>
                                <span class="festival-tile__type-pill">Dương Lịch</span>
                            </div>
                            <div class="festival-tile__main">
                                <h3 class="festival-tile__title" itemprop="name">Lễ Giáng Sinh (Noel)</h3>
                                <p class="festival-tile__desc" itemprop="description">
                                    Mùa lễ hội an lành khép lại năm Dương lịch 2026, sum họp gia đình và đón chào mùa
                                    Đông Chí ấm áp.
                                </p>
                            </div>
                            <div class="festival-tile__foot">
                                <div class="festival-tile__big-date">
                                    <time itemprop="startDate" datetime="2026-12-25" class="festival-tile__big-num"
                                        >25/12</time
                                    >
                                    <span class="festival-tile__big-sub">Thứ Sáu • 17/11 Âm lịch</span>
                                </div>
                                <span class="festival-tile__cta" aria-hidden="true">🎯</span>
                            </div>
                            <img
                                src="./assets/icons/zodiac/dragon.svg"
                                alt=""
                                aria-hidden="true"
                                class="festival-tile__zodiac"
                            />
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="le-that-tich"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-08-19"
                            data-solar="19/08"
                            data-lunar="07/07"
                            data-lunar-day="7"
                            data-lunar-month="7"
                            data-weekday="Thứ Tư"
                            data-month="8"
                            data-calendar-type="lunar"
                            data-zodiac="monkey"
                            title="Lễ Thất Tịch (19/08/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-08-19" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge festival-tile__day-badge--lunar">19/08</span
                                ><span class="festival-tile__badge festival-tile__badge--lunar">07/07 ÂL</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Lễ Thất Tịch (Mùng 7/7)</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-08-19">Thứ Tư</time> • Cách mạng Tháng
                                    Tám</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="giai-phong-thu-do"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-10-10"
                            data-solar="10/10"
                            data-lunar="01/09"
                            data-weekday="Thứ Bảy"
                            data-month="10"
                            data-calendar-type="solar"
                            data-zodiac="mouse"
                            title="Ngày Giải phóng Thủ đô (10/10/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-10-10" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">10/10</span
                                ><span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Ngày Giải Phóng Thủ Đô</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-10-10">Thứ Bảy</time> • 01/09 ÂL</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="phu-nu-viet-nam"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-10-20"
                            data-solar="20/10"
                            data-lunar="11/09"
                            data-weekday="Thứ Ba"
                            data-month="10"
                            data-calendar-type="solar"
                            data-zodiac="dog"
                            title="Ngày Phụ nữ Việt Nam 20/10 (20/10/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-10-20" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">20/10</span
                                ><span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Ngày Phụ Nữ Việt Nam</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-10-20">Thứ Ba</time> • 11/09 ÂL</span
                                >
                            </div>
                        </button>

                        <button
                            type="button"
                            class="festival-tile"
                            tabindex="-1"
                            aria-pressed="false"
                            aria-controls="festival-hero-card festival-countdown-bar"
                            itemprop="itemListElement"
                            itemscope
                            itemtype="https://schema.org/Event"
                            data-event-id="quan-doi-nhan-dan"
                            data-major="false"
                            data-extra="true"
                            data-date="2026-12-22"
                            data-solar="22/12"
                            data-lunar="14/11"
                            data-weekday="Thứ Ba"
                            data-month="12"
                            data-calendar-type="solar"
                            data-zodiac="buffalo"
                            title="Ngày thành lập Quân đội Nhân dân Việt Nam (22/12/2026)"
                            hidden
                        >
                            <link itemprop="url" href="./day.html?date=2026-12-22" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge">22/12</span
                                ><span class="festival-tile__badge festival-tile__badge--solar">Dương lịch</span>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">Quân Đội Nhân Dân VN</strong
                                ><span class="festival-tile__meta"
                                    ><time itemprop="startDate" datetime="2026-12-22">Thứ Ba</time> • 14/11 ÂL</span
                                >
                            </div>
                        </button>
                    </div>

                    <div
                        class="festival-bento-box__empty"
                        id="festival-empty-state"
                        role="status"
                        aria-live="polite"
                        hidden
                    >
                        <p class="festival-bento-box__empty-text">
                            Không có sự kiện nào khớp với bộ lọc hiện tại trong tháng này.
                        </p>
                    </div>
                </div>

                <footer class="festival-bento-box__footer">
                    <button
                        type="button"
                        class="festival-bento-box__more-btn"
                        id="festival-more-btn"
                        aria-expanded="false"
                        aria-controls="festival-bento-grid"
                        data-extra-count="23"
                        title="Bấm để mở rộng toàn bộ sự kiện và ngày lễ trong khung cuộn"
                    >
                        <span id="festival-more-label">+ Xem thêm 23 sự kiện khác trong năm</span>
                        <img
                            src="./assets/icons/arrow-down.svg"
                            alt=""
                            aria-hidden="true"
                            class="festival-bento-box__more-arrow icon"
                        />
                    </button>

                    <div class="festival-bento-box__subnote">
                        <span>* Dữ liệu quy đổi Âm – Dương tự động theo từng năm.</span>
                        <a
                            href="https://vi.wikipedia.org/wiki/Danh_s%C3%A1ch_ng%C3%A0y_l%E1%BB%85_%E1%BB%9F_Vi%E1%BB%87t_Nam"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="festival-bento-box__ext-link"
                            title="Tra cứu tư liệu danh sách ngày lễ ở Việt Nam trên Wikipedia (Mở trong tab mới)"
                        >
                            <span>Tư liệu Lễ Tết Việt Nam</span>
                            <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                </footer>
            </div>
        </div>
    </div>
</section>
```

## footer.html

```html
<!-- Tệp templates/footer.html (Nạp vào <footer id="footer" class="footer">) -->
<div class="container">
    <!-- TẦNG 1: THANH BENTO TIỆN ÍCH 12 CỘT (NHẬN LỊCH NGÀY TỐT + ĐỔI NHANH 5 BẢN MỆNH) -->
    <div class="footer__top-tier">
        <!-- Trái: Form nhận bản tin -->
        <section class="footer__top-box footer__top-box--newsletter" aria-labelledby="footer-newsletter-heading">
            <div class="footer__top-head">
                <h2 class="footer__heading" id="footer-newsletter-heading">Nhận Lịch Ngày Tốt &amp; Giờ Hoàng Đạo</h2>
                <p class="footer__sub-desc">
                    Nhận thông báo ngày Rằm, Mùng 1, 24 Tiết khí và khung giờ cát tường đầu mỗi tuần.
                </p>
            </div>

            <form class="footer__form" id="footer-newsletter-form" data-form-type="newsletter" novalidate>
                <label for="footer-email" class="footer__sr-only">Địa chỉ Email của bạn</label>
                <div class="footer__input-group">
                    <input
                        type="email"
                        id="footer-email"
                        name="email"
                        class="footer__input"
                        placeholder="nhap@email.vn"
                        autocomplete="email"
                        required
                        aria-invalid="false"
                        aria-describedby="footer-form-feedback"
                    />
                    <button
                        type="submit"
                        class="btn footer__submit-btn"
                        aria-label="Đăng ký nhận lịch ngày tốt qua Email"
                    >
                        <span>Đăng ký</span>
                    </button>
                </div>
                <p
                    id="footer-form-feedback"
                    class="footer__feedback"
                    role="status"
                    aria-live="polite"
                    aria-atomic="true"
                    hidden
                ></p>
            </form>
        </section>

        <!-- Phải: Đổi nhanh giao diện 5 Bản mệnh Ngũ Hành (Đồng bộ Theme Engine & Header) -->
        <section class="footer__top-box footer__top-box--elements" aria-labelledby="footer-elements-heading">
            <div class="footer__top-head">
                <h2 class="footer__heading" id="footer-elements-heading">Chọn Nhanh Giao Diện Ngũ Hành</h2>
                <p class="footer__sub-desc">Đồng bộ màu sắc toàn trang theo bản mệnh của bạn.</p>
            </div>

            <div class="footer__elements-list" role="group" aria-label="Đổi nhanh bản mệnh giao diện">
                <button
                    type="button"
                    class="footer__element-dot"
                    data-quick-theme="metal"
                    aria-pressed="false"
                    title="Giao diện Mệnh Kim (Vàng kim)"
                >
                    <img src="./assets/icons/metal.svg" alt="" aria-hidden="true" class="footer__element-icon" />
                    <span>Kim</span>
                </button>
                <button
                    type="button"
                    class="footer__element-dot"
                    data-quick-theme="wood"
                    aria-pressed="false"
                    title="Giao diện Mệnh Mộc (Xanh lục bảo)"
                >
                    <img src="./assets/icons/wood.svg" alt="" aria-hidden="true" class="footer__element-icon" />
                    <span>Mộc</span>
                </button>
                <button
                    type="button"
                    class="footer__element-dot"
                    data-quick-theme="water"
                    aria-pressed="false"
                    title="Giao diện Mệnh Thủy (Xanh đại dương)"
                >
                    <img src="./assets/icons/water.svg" alt="" aria-hidden="true" class="footer__element-icon" />
                    <span>Thủy</span>
                </button>
                <button
                    type="button"
                    class="footer__element-dot"
                    data-quick-theme="fire"
                    aria-pressed="false"
                    title="Giao diện Mệnh Hỏa (Đỏ chu sa)"
                >
                    <img src="./assets/icons/fire.svg" alt="" aria-hidden="true" class="footer__element-icon" />
                    <span>Hỏa</span>
                </button>
                <button
                    type="button"
                    class="footer__element-dot is-active"
                    data-quick-theme="earth"
                    aria-pressed="true"
                    title="Giao diện Mệnh Thổ (Cam đất)"
                >
                    <img src="./assets/icons/earth.svg" alt="" aria-hidden="true" class="footer__element-icon" />
                    <span>Thổ</span>
                </button>
            </div>
        </section>
    </div>

    <!-- TẦNG 2: BENTO CHÍNH TỶ LỆ 4 - 8 (THƯƠNG HIỆU + SITEMAP 3 CỘT ĐẦY ĐỦ) -->
    <div class="row footer__bento-row">
        <!-- BENTO TRÁI (4 CỘT): THƯƠNG HIỆU DÙNG ĐÚNG LOGO CỦA DỰ ÁN -->
        <div class="col-4 col-lg-12">
            <section
                class="footer__card footer__card--brand"
                aria-label="Thông tin nền tảng Lịch Phong Thủy"
                itemscope
                itemtype="https://schema.org/Organization"
            >
                <meta itemprop="url" content="https://lichphongthuy.vn" />

                <div class="footer__brand-top">
                    <a href="./index.html" class="footer__logo-link" title="Về trang chủ Lịch Phong Thủy">
                        <img
                            src="./assets/icons/logo.svg"
                            alt="Logo Lịch Phong Thủy"
                            class="footer__logo-img"
                            itemprop="logo"
                            loading="lazy"
                        />
                        <span class="footer__brand-name" itemprop="name">Lịch Phong Thủy</span>
                    </a>

                    <p class="footer__desc" itemprop="description">
                        Nền tảng tra cứu <strong>Lịch Vạn Niên</strong>, Can Chi, 24 Tiết Khí, Bát Tự Tử Bình và ứng
                        dụng <strong>Ngũ Hành</strong> trên giao diện Bento trực quan.
                    </p>
                </div>

                <div class="footer__brand-bottom">
                    <button
                        type="button"
                        class="btn footer__converter-btn"
                        data-footer-action="open-converter"
                        aria-haspopup="dialog"
                        aria-controls="converter-modal"
                        title="Mở hộp thoại quy đổi ngày Âm ⇄ Dương"
                    >
                        <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="icon" />
                        <span>Đổi Ngày Âm &#8644; Dương Nhanh</span>
                    </button>

                    <address
                        class="footer__contact"
                        itemprop="address"
                        itemscope
                        itemtype="https://schema.org/PostalAddress"
                    >
                        <span class="footer__contact-item">
                            <img
                                src="./assets/icons/weather/location-pin.svg"
                                alt=""
                                aria-hidden="true"
                                class="footer__contact-icon"
                            />
                            <span>
                                <span itemprop="addressLocality">TP. Hồ Chí Minh</span>,
                                <span itemprop="addressCountry">Việt Nam</span>
                            </span>
                        </span>

                        <a
                            href="mailto:lienhe@lichphongthuy.vn"
                            class="footer__contact-link"
                            itemprop="email"
                            title="Gửi email liên hệ hợp tác"
                        >
                            lienhe@lichphongthuy.vn
                        </a>
                    </address>

                    <div class="footer__social">
                        <span class="footer__social-label">Kết nối &amp; Tham khảo:</span>
                        <ul class="footer__social-list">
                            <li>
                                <a
                                    href="https://github.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    itemprop="sameAs"
                                    class="footer__social-link"
                                    aria-label="Xem mã nguồn dự án trên GitHub (Mở trong tab mới)"
                                    title="GitHub (Mở trong tab mới)"
                                >
                                    <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"
                                        />
                                    </svg>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://vi.wikipedia.org/wiki/%C3%82m_l%E1%BB%8Bch"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="footer__social-link"
                                    aria-label="Tài liệu tham khảo Âm lịch trên Wikipedia (Mở trong tab mới)"
                                    title="Tài liệu Âm lịch Wikipedia (Mở trong tab mới)"
                                >
                                    <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="2"
                                        aria-hidden="true"
                                    >
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <line x1="2" y1="12" x2="22" y2="12"></line>
                                        <path
                                            d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
                                        ></path>
                                    </svg>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>

        <!-- BENTO PHẢI (8 CỘT): SITEMAP 3 CỘT ĐỒNG ĐỀU PHỦ ĐỦ MỌI TRANG & 10 TIỆN ÍCH -->
        <div class="col-8 col-lg-12">
            <div class="footer__card footer__card--links">
                <nav class="footer__nav" aria-label="Tra cứu Lịch và Thời gian">
                    <h2 class="footer__heading">Lịch &amp; Thời Gian</h2>
                    <ul class="footer__list">
                        <li class="footer__item">
                            <a href="./index.html#month-cal-section" class="footer__link">
                                Lịch Tháng &amp; Hoàng Đạo
                            </a>
                        </li>
                        <li class="footer__item">
                            <a href="./day.html" class="footer__link">
                                Chi Tiết Ngày (<abbr title="Âm lịch">ÂL</abbr> / <abbr title="Dương lịch">DL</abbr>)
                            </a>
                        </li>
                        <li class="footer__item">
                            <a href="./clock.html" class="footer__link">Đồng Hồ &amp; 12 Canh Giờ</a>
                        </li>
                        <li class="footer__item">
                            <a href="./week.html" class="footer__link">Lịch Tuần Phong Thủy</a>
                        </li>
                        <li class="footer__item">
                            <a href="./year.html" class="footer__link">Lịch Năm 12 Tháng</a>
                        </li>
                        <li class="footer__item">
                            <a href="./festival.html" class="footer__link">Sự Kiện &amp; Lễ Tết</a>
                        </li>
                    </ul>
                </nav>

                <nav class="footer__nav" aria-label="Huyền học và Bát Tự">
                    <h2 class="footer__heading">Huyền Học &amp; Mệnh Lý</h2>
                    <ul class="footer__list">
                        <li class="footer__item">
                            <a href="./bazi.html" class="footer__link">Lập Lá Số Bát Tự Tử Bình</a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#divination/iching" class="footer__link">
                                Gieo Quẻ Kinh Dịch (64 Quẻ)
                            </a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#divination/tarot" class="footer__link"> Rút Bài Tarot (78 Lá) </a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#numerology" class="footer__link">Thần Số Học Pythagoras</a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#horoscope" class="footer__link">12 Cung Hoàng Đạo</a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#fengshui" class="footer__link">Từ Điển Cổ Học &amp; Nạp Âm</a>
                        </li>
                    </ul>
                </nav>

                <nav class="footer__nav" aria-label="Tiện ích Vạn Niên">
                    <h2 class="footer__heading">Tiện Ích Vạn Niên</h2>
                    <ul class="footer__list">
                        <li class="footer__item">
                            <a href="./utilities.html#converter" class="footer__link">Quy Đổi Ngày Âm &#8644; Dương</a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#solarterm" class="footer__link">Tra Cứu 24 Tiết Khí</a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#clock" class="footer__link">Bấm Giờ, Hẹn Giờ &amp; Báo Thức</a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#datediff" class="footer__link"
                                >Tính Khoảng Cách &amp; Cộng Ngày</a
                            >
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#biorhythm" class="footer__link">Biểu Đồ Nhịp Sinh Học</a>
                        </li>
                        <li class="footer__item">
                            <a href="./utilities.html#history" class="footer__link">Ngày Này Năm Xưa</a>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    </div>

    <!-- THANH ĐÁY BENTO BAR: BẢN QUYỀN & NÚT LÊN ĐẦU TRANG -->
    <div class="footer__bottom-bar">
        <p class="footer__copyright">
            &copy; <time datetime="2026" id="footer-year">2026</time> <strong>Lịch Phong Thủy</strong>. Mọi thông tin
            Can Chi, Giờ Hoàng Đạo và Huyền học mang tính chất tham khảo, chiêm nghiệm văn hóa.
        </p>

        <button
            type="button"
            class="footer__top-btn"
            data-footer-action="scroll-top"
            aria-label="Cuộn mượt lên đầu trang"
            title="Lên đầu trang"
        >
            <span>Đầu trang</span>
            <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                aria-hidden="true"
            >
                <polyline points="18 15 12 9 6 15"></polyline>
            </svg>
        </button>
    </div>
</div>
```

## header.html

```html
<div class="header__container container">
    <div class="header__left">
        <div class="header__logo logo">
            <a
                href="./index.html"
                class="header__logo-link"
                aria-label="Lịch Phong Thủy - Trang chủ"
                title="Về trang chủ Lịch Phong Thủy"
            >
                <img src="./assets/icons/logo.svg" alt="Lịch Phong Thủy - Trang chủ" class="header__logo-img" />
            </a>
        </div>

        <div class="header__widget">
            <button
                type="button"
                class="header__widget-btn"
                id="widget-trigger-btn"
                aria-label="Mở tiện ích đổi ngày Âm Dương nhanh"
                aria-haspopup="dialog"
                aria-expanded="false"
                aria-controls="converter-modal"
                title="Mở hộp thoại quy đổi ngày Âm ⇄ Dương"
            >
                <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="header__widget-icon icon" />
                <span class="header__widget-label">Đổi Âm/Dương</span>
            </button>
        </div>
    </div>

    <div class="header__right">
        <div class="header__datetime-wrapper d-lg-none" role="group" aria-label="Thời gian hiện tại">
            <div class="header__date-group">
                <img src="./assets/icons/calendar.svg" alt="" aria-hidden="true" class="header__date-icon icon" />
                <time datetime="2026-11-08" class="header__date-text" id="current-date">08/11/2026</time>
            </div>
            <div class="header__time-group">
                <img src="./assets/icons/clock.svg" alt="" aria-hidden="true" class="header__time-icon icon" />
                <time datetime="14:00:00" class="header__time-text" id="current-time">14:00:00</time>
            </div>
        </div>

        <!-- 1. Dropdown Ngôn ngữ -->
        <div class="header__lang-group">
            <details class="header__lang-details js-header-dropdown" id="header-lang-dropdown">
                <summary
                    class="header__lang-summary"
                    aria-label="Chọn ngôn ngữ, hiện tại là Tiếng Việt"
                    aria-expanded="false"
                    aria-controls="header-lang-list"
                    title="Chuyển đổi ngôn ngữ hiển thị"
                >
                    <img src="./assets/icons/global.svg" alt="" aria-hidden="true" class="header__lang-icon icon" />
                    <span class="header__lang-current" id="header-lang-current">VN</span>
                    <img
                        src="./assets/icons/arrow-down.svg"
                        alt=""
                        aria-hidden="true"
                        class="header__lang-arrow icon"
                    />
                </summary>
                <ul class="header__lang-list" id="header-lang-list" role="menu">
                    <li class="header__lang-item" role="none">
                        <a
                            href="#!"
                            role="menuitem"
                            lang="vi"
                            data-lang="vi"
                            aria-current="true"
                            class="header__lang-link header__lang-link--active"
                            title="Hiển thị Tiếng Việt"
                            >VN</a
                        >
                    </li>
                    <li class="header__lang-item" role="none">
                        <a
                            href="#!"
                            role="menuitem"
                            lang="en"
                            data-lang="en"
                            class="header__lang-link"
                            title="Switch to English"
                            >EN</a
                        >
                    </li>
                    <li class="header__lang-item" role="none">
                        <a
                            href="#!"
                            role="menuitem"
                            lang="ja"
                            data-lang="ja"
                            class="header__lang-link"
                            title="日本語に切り替え"
                            >JP</a
                        >
                    </li>
                </ul>
            </details>
        </div>

        <!-- 2. Dropdown Theme Ngũ Hành -->
        <div class="header__theme-group">
            <details class="header__theme-details js-header-dropdown" id="header-theme-dropdown">
                <summary
                    class="header__theme-summary"
                    aria-label="Chọn giao diện Ngũ hành"
                    aria-expanded="false"
                    aria-controls="header-theme-list"
                    title="Đổi giao diện theo 5 bản mệnh Ngũ Hành"
                >
                    <img src="./assets/icons/theme.svg" alt="" aria-hidden="true" class="header__theme-icon icon" />
                </summary>
                <ul class="header__theme-list" id="header-theme-list">
                    <li class="header__theme-item">
                        <button
                            type="button"
                            data-theme="earth"
                            aria-pressed="true"
                            class="btn header__theme-btn is-active"
                            title="Giao diện Mệnh Thổ"
                        >
                            <img
                                src="./assets/icons/earth.svg"
                                alt=""
                                aria-hidden="true"
                                class="header__theme-icon icon"
                            />
                            <span>Thổ</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button
                            type="button"
                            data-theme="fire"
                            aria-pressed="false"
                            class="btn header__theme-btn"
                            title="Giao diện Mệnh Hỏa"
                        >
                            <img
                                src="./assets/icons/fire.svg"
                                alt=""
                                aria-hidden="true"
                                class="header__theme-icon icon"
                            />
                            <span>Hoả</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button
                            type="button"
                            data-theme="metal"
                            aria-pressed="false"
                            class="btn header__theme-btn"
                            title="Giao diện Mệnh Kim"
                        >
                            <img
                                src="./assets/icons/metal.svg"
                                alt=""
                                aria-hidden="true"
                                class="header__theme-icon icon"
                            />
                            <span>Kim</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button
                            type="button"
                            data-theme="water"
                            aria-pressed="false"
                            class="btn header__theme-btn"
                            title="Giao diện Mệnh Thủy"
                        >
                            <img
                                src="./assets/icons/water.svg"
                                alt=""
                                aria-hidden="true"
                                class="header__theme-icon icon"
                            />
                            <span>Thuỷ</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button
                            type="button"
                            data-theme="wood"
                            aria-pressed="false"
                            class="btn header__theme-btn"
                            title="Giao diện Mệnh Mộc"
                        >
                            <img
                                src="./assets/icons/wood.svg"
                                alt=""
                                aria-hidden="true"
                                class="header__theme-icon icon"
                            />
                            <span>Mộc</span>
                        </button>
                    </li>
                </ul>
            </details>
        </div>

        <!-- 3. Chuông Thông Báo Thời Vận, Ăn Chay & Nhắc Trước (T-1 / T-0) -->
        <div class="header__notif-group" id="header-notif-root" data-has-unread="false">
            <details class="header__notif-details js-header-dropdown" id="header-notif-dropdown">
                <summary
                    class="header__notif-summary"
                    id="header-notif-trigger"
                    aria-label="Thông báo thời vận và lịch ăn chay"
                    aria-controls="header-notif-popover"
                    title="Nhắc nhở Bản mệnh, Giờ tốt xấu &amp; Lịch ăn chay"
                >
                    <svg
                        class="header__notif-icon"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                    </svg>
                    <span class="header__notif-badge" id="header-notif-badge" hidden>0</span>
                </summary>

                <div
                    class="header__notif-popover"
                    id="header-notif-popover"
                    role="region"
                    aria-label="Danh sách nhắc nhở bản mệnh và ăn chay"
                >
                    <header class="header__notif-head">
                        <div class="header__notif-title-wrap">
                            <strong class="header__notif-title">Trợ lý Bản mệnh</strong>
                            <span class="header__notif-sub" id="header-notif-summary-text">
                                Hôm nay &amp; Nhắc trước ngày mai
                            </span>
                        </div>
                        <a
                            href="./profile.html#vegan"
                            class="header__notif-settings"
                            title="Tùy chỉnh lịch ăn chay và mốc giờ nhắc"
                        >
                            Cài đặt
                        </a>
                    </header>

                    <ul class="header__notif-list" id="header-notif-list" aria-live="polite">
                        <li class="header__notif-empty">Đang đồng bộ thời vận &amp; lịch ăn chay...</li>
                    </ul>

                    <footer class="header__notif-foot" id="header-notif-foot">
                        <div class="header__notif-actions">
                            <button
                                type="button"
                                class="header__notif-action-btn"
                                data-notif-action="snooze-30"
                                title="Hoãn thông báo 30 phút"
                            >
                                Hoãn 30p
                            </button>
                            <button
                                type="button"
                                class="header__notif-action-btn header__notif-action-btn--primary"
                                data-notif-action="mark-done"
                                title="Đánh dấu đã ghi nhớ hôm nay"
                            >
                                Đã ghi nhớ &#10003;
                            </button>
                        </div>

                        <a href="./profile.html" class="header__notif-profile-link">
                            <span>Xem đầy đủ trên Hồ sơ</span>
                            <span aria-hidden="true">&#8594;</span>
                        </a>
                    </footer>
                </div>
            </details>
        </div>

        <!-- 4. KHU VỰC TÀI KHOẢN (HƯỚNG 1: TỰ ĐỘNG ẨN NÚT TRÙNG LẶP Ở SIGN-IN/SIGN-UP + PROFILE TOGGLE) -->
        <div class="header__auth" id="header-auth-root" data-auth-state="guest">
            <!-- 3A. Trạng thái CHƯA đăng nhập -->
            <div class="header__auth-guest" id="header-auth-guest">
                <a
                    href="./sign-up.html"
                    class="btn header__auth-register"
                    data-auth-link="signup"
                    title="Tạo tài khoản mới miễn phí"
                >
                    Đăng ký
                </a>
                <a
                    href="./sign-in.html"
                    class="btn btn--login header__auth-btn"
                    data-auth-link="signin"
                    title="Đăng nhập vào tài khoản Lịch Phong Thủy"
                >
                    Đăng nhập
                </a>
            </div>

            <!-- 3B. Trạng thái ĐÃ đăng nhập + Toggle Profile Dropdown (ẩn bằng hidden khi ở chế độ khách) -->
            <details
                class="header__profile-details js-header-dropdown"
                id="header-auth-profile"
                itemscope
                itemtype="https://schema.org/Person"
                hidden
            >
                <summary
                    class="header__profile-summary"
                    id="header-profile-trigger"
                    aria-label="Mở menu tài khoản cá nhân"
                    aria-expanded="false"
                    aria-controls="header-profile-popover"
                    title="Tài khoản cá nhân &amp; Cài đặt bản mệnh"
                >
                    <span class="header__profile-avatar" id="header-profile-avatar" aria-hidden="true">TV</span>
                    <span class="header__profile-meta d-md-none">
                        <strong class="header__profile-name" id="header-profile-name" itemprop="name"
                            >Thành viên</strong
                        >
                        <small class="header__profile-element" id="header-profile-element">Hành Thổ</small>
                    </span>
                    <img
                        src="./assets/icons/arrow-down.svg"
                        alt=""
                        aria-hidden="true"
                        class="header__profile-arrow icon"
                    />
                </summary>

                <div
                    class="header__profile-popover"
                    id="header-profile-popover"
                    role="region"
                    aria-label="Bảng điều khiển tài khoản cá nhân"
                >
                    <div class="header__profile-card">
                        <div class="header__profile-card-avatar" id="header-popover-avatar" aria-hidden="true">TV</div>
                        <div class="header__profile-card-info">
                            <strong class="header__profile-card-name" id="header-popover-name">Thành viên</strong>
                            <span class="header__profile-card-email" id="header-popover-email" itemprop="email">
                                thanhvien@lichphongthuy.vn
                            </span>
                            <span class="header__profile-card-badge" id="header-popover-destiny">
                                Bản mệnh: Hành Thổ
                            </span>
                        </div>
                    </div>

                    <ul class="header__profile-menu" role="menu">
                        <li role="none">
                            <a
                                href="./profile.html"
                                role="menuitem"
                                class="header__profile-link"
                                title="Quản lý thông tin tài khoản, người thân và mật khẩu"
                            >
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="12" cy="7" r="4"></circle>
                                </svg>
                                <span>Hồ sơ &amp; Bản mệnh của tôi</span>
                            </a>
                        </li>
                        <li role="none">
                            <a
                                href="./profile.html#family"
                                role="menuitem"
                                class="header__profile-link"
                                title="Quản lý danh sách ngày sinh người thân"
                            >
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="9" cy="7" r="4"></circle>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                </svg>
                                <span>Danh sách Người thân</span>
                            </a>
                        </li>
                        <li role="none">
                            <a
                                href="./bazi.html"
                                role="menuitem"
                                class="header__profile-link"
                                id="header-profile-bazi-link"
                                title="Mở nhanh Lá số Bát Tự theo ngày sinh đã lưu"
                            >
                                <img src="./assets/icons/ying-yang-2.svg" alt="" aria-hidden="true" class="icon" />
                                <span>Lá số Bát Tự của tôi</span>
                            </a>
                        </li>
                        <li role="none">
                            <button
                                type="button"
                                role="menuitem"
                                class="header__profile-link"
                                data-auth-action="open-converter"
                                aria-controls="converter-modal"
                                title="Mở nhanh hộp thoại Đổi ngày Âm Dương"
                            >
                                <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="icon" />
                                <span>Đổi Ngày Âm &#8644; Dương</span>
                            </button>
                        </li>
                    </ul>

                    <div class="header__profile-foot">
                        <button
                            type="button"
                            class="header__profile-logout"
                            data-auth-action="logout"
                            title="Đăng xuất khỏi phiên làm việc hiện tại"
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2.2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                                <polyline points="16 17 21 12 16 7"></polyline>
                                <line x1="21" y1="12" x2="9" y2="12"></line>
                            </svg>
                            <span>Đăng xuất</span>
                        </button>
                    </div>
                </div>
            </details>
        </div>

        <!-- 5. Nút Hamburger Mobile -->
        <button
            type="button"
            class="header__burger"
            id="burger-btn"
            aria-label="Mở danh mục Xem Ngày Tốt"
            aria-expanded="false"
            aria-controls="calendar-sidebar"
            title="Mở menu điều hướng"
        >
            <span class="header__burger-bar" aria-hidden="true"></span>
            <span class="header__burger-bar" aria-hidden="true"></span>
            <span class="header__burger-bar" aria-hidden="true"></span>
        </button>
    </div>
</div>

<!-- ==================== MODAL BENTO ĐỔI NGÀY ÂM - DƯƠNG (GIỮ NGUYÊN ĐẦY ĐỦ + ĐÃ VÁ A11Y) ==================== -->
<div
    class="converter-modal"
    id="converter-modal"
    role="dialog"
    aria-modal="true"
    aria-labelledby="converter-modal-title"
    hidden
>
    <div class="converter-modal__backdrop" id="converter-modal-backdrop" aria-hidden="true"></div>

    <div class="converter-modal__dialog" role="document">
        <header class="converter-modal__header">
            <div class="converter-modal__title-wrap">
                <span class="converter-modal__badge">
                    <img
                        src="./assets/icons/sparkle.svg"
                        alt=""
                        aria-hidden="true"
                        class="converter-modal__badge-icon"
                    />
                    <span>Tiện ích Vạn Niên</span>
                </span>
                <h2 class="converter-modal__title" id="converter-modal-title">Đổi Ngày Âm &#8644; Dương</h2>
            </div>

            <div class="converter-modal__tabs" role="tablist" aria-label="Chọn chiều quy đổi lịch">
                <button
                    type="button"
                    role="tab"
                    aria-selected="true"
                    class="converter-modal__tab is-active"
                    data-convert-mode="solar2lunar"
                    id="tab-solar2lunar"
                >
                    Dương lịch &#8594; Âm lịch
                </button>
                <button
                    type="button"
                    role="tab"
                    aria-selected="false"
                    class="converter-modal__tab"
                    data-convert-mode="lunar2solar"
                    id="tab-lunar2solar"
                >
                    Âm lịch &#8594; Dương lịch
                </button>
            </div>

            <button
                type="button"
                class="converter-modal__close-btn"
                id="converter-modal-close"
                aria-label="Đóng hộp thoại đổi ngày"
                title="Đóng (Esc)"
            >
                &#10005;
            </button>
        </header>

        <div class="converter-modal__control-bar">
            <div class="converter-modal__pickers">
                <div class="converter-modal__field">
                    <span class="converter-modal__label" id="conv-day-label">Ngày Dương</span>
                    <details class="converter-modal__dropdown js-cal-dropdown" id="conv-day-dropdown">
                        <summary
                            class="converter-modal__summary"
                            aria-label="Chọn ngày"
                            aria-expanded="false"
                            aria-controls="conv-day-list"
                        >
                            <span class="converter-modal__summary-main">
                                <img
                                    src="./assets/icons/calendar.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="converter-modal__summary-icon icon"
                                />
                                <span id="conv-day-text">Ngày 07</span>
                            </span>
                            <img
                                src="./assets/icons/arrow-down.svg"
                                alt=""
                                aria-hidden="true"
                                class="converter-modal__arrow icon"
                            />
                        </summary>
                        <div class="converter-modal__popover converter-modal__popover--day">
                            <div class="converter-modal__popover-head">Chọn ngày trong tháng</div>
                            <ul
                                class="converter-modal__grid-options converter-modal__grid-options--days"
                                id="conv-day-list"
                                role="listbox"
                            ></ul>
                        </div>
                    </details>
                </div>

                <div class="converter-modal__field">
                    <span class="converter-modal__label" id="conv-month-label">Tháng Dương</span>
                    <details class="converter-modal__dropdown js-cal-dropdown" id="conv-month-dropdown">
                        <summary
                            class="converter-modal__summary"
                            aria-label="Chọn tháng"
                            aria-expanded="false"
                            aria-controls="conv-month-list"
                        >
                            <span class="converter-modal__summary-main">
                                <img
                                    src="./assets/icons/calendarCheck.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="converter-modal__summary-icon icon"
                                />
                                <span id="conv-month-text">Tháng 11</span>
                            </span>
                            <img
                                src="./assets/icons/arrow-down.svg"
                                alt=""
                                aria-hidden="true"
                                class="converter-modal__arrow icon"
                            />
                        </summary>
                        <div class="converter-modal__popover converter-modal__popover--month">
                            <div class="converter-modal__popover-head">Chọn tháng (1 - 12)</div>
                            <ul
                                class="converter-modal__grid-options converter-modal__grid-options--months"
                                id="conv-month-list"
                                role="listbox"
                            ></ul>
                        </div>
                    </details>
                </div>

                <div class="converter-modal__field">
                    <span class="converter-modal__label" id="conv-year-label">Năm tra cứu</span>
                    <details class="converter-modal__dropdown js-cal-dropdown" id="conv-year-dropdown">
                        <summary
                            class="converter-modal__summary"
                            aria-label="Chọn năm"
                            aria-expanded="false"
                            aria-controls="conv-year-list"
                        >
                            <span class="converter-modal__summary-main">
                                <img
                                    src="./assets/icons/clock.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="converter-modal__summary-icon icon"
                                />
                                <span id="conv-year-text">Năm 2026</span>
                            </span>
                            <img
                                src="./assets/icons/arrow-down.svg"
                                alt=""
                                aria-hidden="true"
                                class="converter-modal__arrow icon"
                            />
                        </summary>
                        <div class="converter-modal__popover converter-modal__popover--year">
                            <div class="converter-modal__year-nav">
                                <button
                                    type="button"
                                    class="converter-modal__year-step"
                                    id="conv-year-prev-range"
                                    aria-label="Lùi 12 năm"
                                    title="Lùi 12 năm"
                                >
                                    &#10094;
                                </button>
                                <span class="converter-modal__year-range-label" id="conv-year-range-label"
                                    >2020 - 2031</span
                                >
                                <button
                                    type="button"
                                    class="converter-modal__year-step"
                                    id="conv-year-next-range"
                                    aria-label="Tiến 12 năm"
                                    title="Tiến 12 năm"
                                >
                                    &#10095;
                                </button>
                            </div>
                            <ul
                                class="converter-modal__grid-options converter-modal__grid-options--years"
                                id="conv-year-list"
                                role="listbox"
                            ></ul>
                        </div>
                    </details>
                </div>

                <div class="converter-modal__field" id="conv-leap-field">
                    <span class="converter-modal__label" id="conv-leap-label">Chế độ tháng Âm</span>
                    <button
                        type="button"
                        class="converter-modal__leap-toggle is-disabled"
                        id="conv-leap-toggle-btn"
                        aria-pressed="false"
                        title="Chỉ dùng khi đổi từ Âm lịch sang Dương lịch"
                    >
                        <input
                            type="checkbox"
                            id="conv-leap-checkbox"
                            class="converter-modal__checkbox"
                            tabindex="-1"
                            aria-hidden="true"
                        />
                        <span class="converter-modal__leap-text" id="conv-leap-status-text"
                            >Tự động (Tháng thường)</span
                        >
                    </button>
                </div>
            </div>
        </div>

        <section class="converter-modal__bento-body" aria-live="polite">
            <div class="converter-modal__hero-compare">
                <article class="converter-modal__date-card converter-modal__date-card--solar">
                    <div class="converter-modal__date-top">
                        <span class="converter-modal__date-tag">Dương lịch</span>
                        <span class="converter-modal__date-badge" id="conv-res-weekday">THỨ BẢY • SATURDAY</span>
                    </div>
                    <strong class="converter-modal__date-num" id="conv-res-solar">07/11/2026</strong>
                    <span class="converter-modal__date-sub" id="conv-res-solar-full"
                        >Tháng Mười Một (November) • Năm 2026</span
                    >
                    <img
                        src="./assets/icons/calendar.svg"
                        alt=""
                        aria-hidden="true"
                        class="converter-modal__date-watermark"
                    />
                </article>

                <button
                    type="button"
                    class="converter-modal__swap-btn"
                    id="conv-swap-direction-btn"
                    title="Đảo chiều quy đổi Âm ⇄ Dương"
                    aria-label="Đảo chiều quy đổi Âm Dương"
                >
                    &#8644;
                </button>

                <article class="converter-modal__date-card converter-modal__date-card--lunar">
                    <div class="converter-modal__date-top">
                        <span class="converter-modal__date-tag" id="conv-res-lunar-tag">Âm lịch • Tháng Đủ</span>
                        <span
                            class="converter-modal__date-badge converter-modal__date-badge--primary"
                            id="conv-res-year-canchi"
                            >Năm Bính Ngọ</span
                        >
                    </div>
                    <strong class="converter-modal__date-num" id="conv-res-lunar">29/09/2026</strong>
                    <span class="converter-modal__date-sub" id="conv-res-year-napam">Mệnh năm: Thiên Hà Thủy</span>
                    <img
                        src="./assets/icons/zodiac/horse.svg"
                        alt=""
                        aria-hidden="true"
                        class="converter-modal__date-zodiac"
                        id="conv-res-year-zodiac"
                    />
                </article>
            </div>

            <div class="converter-modal__stats-grid">
                <article class="converter-modal__stat-card">
                    <div class="converter-modal__stat-icon-box">
                        <img
                            src="./assets/icons/zodiac/rooster.svg"
                            alt=""
                            aria-hidden="true"
                            class="converter-modal__stat-zodiac"
                            id="conv-icon-day-zodiac"
                        />
                    </div>
                    <div class="converter-modal__stat-content">
                        <span class="converter-modal__stat-label">Can chi ngày</span>
                        <strong class="converter-modal__stat-value" id="conv-res-day-canchi">Ất Dậu</strong>
                        <span class="converter-modal__stat-sub" id="conv-res-day-status-sub">Ngày Hoàng Đạo</span>
                    </div>
                    <img
                        src="./assets/icons/zodiac/rooster.svg"
                        alt=""
                        aria-hidden="true"
                        class="converter-modal__stat-bg-zodiac"
                        id="conv-bg-day-zodiac"
                    />
                </article>

                <article class="converter-modal__stat-card">
                    <div class="converter-modal__stat-icon-box">
                        <img
                            src="./assets/icons/zodiac/dog.svg"
                            alt=""
                            aria-hidden="true"
                            class="converter-modal__stat-zodiac"
                            id="conv-icon-month-zodiac"
                        />
                    </div>
                    <div class="converter-modal__stat-content">
                        <span class="converter-modal__stat-label">Can chi tháng</span>
                        <strong class="converter-modal__stat-value" id="conv-res-month-canchi">Mậu Tuất</strong>
                        <span class="converter-modal__stat-sub" id="conv-res-month-lunar-sub">Tháng Chín (Đủ)</span>
                    </div>
                    <img
                        src="./assets/icons/zodiac/dog.svg"
                        alt=""
                        aria-hidden="true"
                        class="converter-modal__stat-bg-zodiac"
                        id="conv-bg-month-zodiac"
                    />
                </article>

                <article class="converter-modal__stat-card">
                    <div class="converter-modal__stat-icon-box converter-modal__stat-icon-box--element">
                        <img
                            src="./assets/icons/water.svg"
                            alt=""
                            aria-hidden="true"
                            class="converter-modal__stat-element-icon"
                            id="conv-icon-element"
                        />
                    </div>
                    <div class="converter-modal__stat-content">
                        <span class="converter-modal__stat-label">Mệnh ngày (Nạp âm)</span>
                        <strong class="converter-modal__stat-value" id="conv-res-napam">Tuyền Trung Thủy</strong>
                        <span class="converter-modal__stat-sub" id="conv-res-element-sub">Hành Thủy • Linh hoạt</span>
                    </div>
                </article>

                <article class="converter-modal__stat-card">
                    <div class="converter-modal__stat-icon-box">
                        <img
                            src="./assets/icons/sparkle.svg"
                            alt=""
                            aria-hidden="true"
                            class="converter-modal__stat-element-icon"
                        />
                    </div>
                    <div class="converter-modal__stat-content">
                        <span class="converter-modal__stat-label">Tiết khí &amp; Trực</span>
                        <strong class="converter-modal__stat-value" id="conv-res-term">Lập Đông</strong>
                        <span class="converter-modal__stat-sub" id="conv-res-truc">Trực Bế • Hợp tu dưỡng</span>
                    </div>
                </article>
            </div>

            <div class="converter-modal__hours-section">
                <div class="converter-modal__hours-head">
                    <div class="converter-modal__hours-title-group">
                        <span class="converter-modal__fortune-pill" id="conv-res-fortune-pill" data-fortune="good">
                            <span class="converter-modal__fortune-dot" aria-hidden="true"></span>
                            <span id="conv-res-fortune-title">Ngày Hoàng Đạo (Tốt)</span>
                        </span>
                        <h3 class="converter-modal__hours-heading">6 Khung Giờ Hoàng Đạo Trong Ngày</h3>
                    </div>
                    <span class="converter-modal__hours-note">Chọn giờ lành để xuất hành, khai trương, cầu tài</span>
                </div>

                <div class="converter-modal__hours-grid" id="conv-res-hours-grid"></div>
            </div>
        </section>

        <footer class="converter-modal__footer">
            <button type="button" class="btn converter-modal__today-btn" id="conv-btn-today">
                <img src="./assets/icons/calendar.svg" alt="" aria-hidden="true" class="icon" />
                <span>Về Hôm Nay</span>
            </button>

            <button type="button" class="btn converter-modal__jump-btn" id="conv-btn-jump">
                <span>Xem chi tiết ngày này trên Lịch</span>
                <span aria-hidden="true">&#8594;</span>
            </button>
        </footer>
    </div>
</div>
```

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

## week-calendar.html

```html
<!-- templates/week-calendar.html -->
<section
    class="week-cal"
    id="week-cal-app"
    aria-label="Lịch tuần phong thủy từ ngày 02/11/2026 đến 08/11/2026"
    data-week-number="45"
    data-week-start="2026-11-02"
    data-week-end="2026-11-08"
    data-active-date="2026-11-06"
>
    <!-- 1. HEADER & THANH ĐIỀU HƯỚNG TUẦN (Đã thu gọn khoảng cách quanh thanh điều hướng) -->
    <header class="week-cal__header">
        <div class="week-cal__intro">
            <div class="week-cal__title-row">
                <span class="week-cal__week-badge" id="week-number-badge" title="Số thứ tự tuần trong năm 2026">
                    Tuần thứ 45 của năm
                </span>
                <span class="week-cal__lunar-badge" title="Tháng Âm lịch tương ứng">
                    Tháng 9 <abbr title="Âm lịch">ÂL</abbr> • Năm Bính Ngọ
                </span>
            </div>

            <h1 class="week-cal__heading" id="week-main-heading">
                Tuần từ <time datetime="2026-11-02" id="week-start-text">02/11/2026</time> đến
                <time datetime="2026-11-08" id="week-end-text">08/11/2026</time>
            </h1>
        </div>

        <!-- Thanh điều hướng gọn gàng -->
        <div class="week-cal__toolbar" role="group" aria-label="Điều hướng chuyển tuần">
            <button
                type="button"
                class="week-cal__nav-btn"
                id="week-prev-btn"
                data-week-step="-1"
                aria-label="Xem tuần trước (26/10 - 01/11)"
                title="Chuyển về tuần trước"
            >
                <span aria-hidden="true">&#10094;</span>
                <span>Tuần trước</span>
            </button>

            <div class="week-cal__toolbar-center">
                <strong class="week-cal__range-label" id="week-range-short" aria-live="polite">
                    Thứ Hai, 02/11 – Chủ Nhật, 08/11
                </strong>
                <button
                    type="button"
                    class="btn week-cal__today-btn"
                    id="week-today-btn"
                    data-target-date="2026-11-06"
                    title="Quay về ngày hôm nay (Thứ Sáu, 06/11/2026)"
                >
                    Hôm nay
                </button>
            </div>

            <button
                type="button"
                class="week-cal__nav-btn"
                id="week-next-btn"
                data-week-step="1"
                aria-label="Xem tuần sau (09/11 - 15/11)"
                title="Chuyển sang tuần tiếp theo"
            >
                <span>Tuần sau</span>
                <span aria-hidden="true">&#10095;</span>
            </button>
        </div>
    </header>

    <!-- 2. KHỐI BENTO CHÍNH: CỘT TRÁI (THẺ DETAIL FLAT UI) + CỘT PHẢI (LƯỚI 7 NGÀY) -->
    <div class="week-cal__body">
        <!-- ==================== CỘT TRÁI: THẺ DETAIL (FLAT UI, FLEX SPACE-BETWEEN) ==================== -->
        <article
            class="week-cal__hero"
            id="week-hero-card"
            aria-label="Chi tiết ngày đang chọn trong tuần"
            aria-live="polite"
            aria-atomic="true"
        >
            <!-- Nhóm 1: Badges trạng thái + Số Ngày Lớn + Âm lịch + 2 Badge ngang Tiết khí & Trực -->
            <div class="week-cal__hero-top">
                <div class="week-cal__hero-badges">
                    <span class="week-cal__hero-pill" id="hero-day-tag">Hôm nay • Đang chọn</span>
                    <span
                        class="week-cal__hero-fortune"
                        id="hero-day-fortune"
                        data-fortune="normal"
                        title="Trạng thái cát hung của ngày"
                    >
                        <i class="week-cal__badge-dot week-cal__badge-dot--today" aria-hidden="true"></i>
                        <span id="hero-day-fortune-text">Ngày Bình Thường</span>
                    </span>
                </div>

                <div class="week-cal__hero-date">
                    <time datetime="2026-11-06" class="week-cal__hero-solar" id="hero-solar-display">06/11</time>
                    <strong class="week-cal__hero-weekday" id="hero-weekday-display">Thứ Sáu</strong>
                </div>

                <p class="week-cal__hero-lunar" id="hero-lunar-display">
                    Ngày 28/9 Âm lịch • <strong>Giáp Thân</strong> (Tuyền Trung Thủy)
                </p>

                <!-- 2 Thẻ nhỏ nằm ngang cho Tiết khí & Trực (Đồng bộ style với badge Hoàng Đạo) -->
                <div class="week-cal__hero-meta-pills" aria-label="Tiết khí và Trực trong ngày">
                    <span
                        class="week-cal__hero-meta-badge"
                        id="hero-term-badge"
                        title="Tiết khí hiện tại theo lịch thiên văn"
                    >
                        <i class="week-cal__badge-dot week-cal__badge-dot--light" aria-hidden="true"></i>
                        <span>Tiết khí: <strong id="hero-term-val">Sương Giáng</strong></span>
                    </span>
                    <span
                        class="week-cal__hero-meta-badge"
                        id="hero-truc-badge"
                        title="Thập Nhị Kiến Trừ (Trực của ngày)"
                    >
                        <i class="week-cal__badge-dot week-cal__badge-dot--light" aria-hidden="true"></i>
                        <span>Trực: <strong id="hero-truc-val">Thành</strong></span>
                    </span>
                </div>
            </div>

            <!-- Nhóm 2: Giờ tốt (Có margin-bottom tách tiêu đề rõ ràng) -->
            <div class="week-cal__hero-hours">
                <h2 class="week-cal__hero-label">Giờ tốt (Hoàng Đạo)</h2>
                <p class="week-cal__hero-hours-val" id="hero-good-hours">
                    Tý (23-1), Sửu (1-3), Thìn (7-9), Tỵ (9-11), Mùi (13-15), Tuất (19-21)
                </p>
            </div>

            <!-- Nhóm 3: Tái sử dụng cụm Việc nên làm / Không nên làm từ index.html theo phong cách Flat UI (Không nền) -->
            <div class="fengshui-actions week-cal__hero-actions">
                <div class="fengshui-actions__box fengshui-actions__box--do week-cal__flat-action">
                    <div class="fengshui-actions__header">
                        <h3 class="fengshui-actions__badge">Việc nên làm</h3>
                        <span class="fengshui-actions__icon" aria-hidden="true">&#10003;</span>
                    </div>
                    <ul class="fengshui-actions__list" id="hero-do-list" aria-label="Danh sách việc nên làm">
                        <li class="fengshui-actions__chip">Xuất hành</li>
                        <li class="fengshui-actions__chip">Cầu tài</li>
                        <li class="fengshui-actions__chip">Gặp gỡ</li>
                        <li class="fengshui-actions__chip">Di chuyển</li>
                    </ul>
                </div>

                <div class="fengshui-actions__box fengshui-actions__box--dont week-cal__flat-action">
                    <div class="fengshui-actions__header">
                        <h3 class="fengshui-actions__badge">Việc nên tránh</h3>
                        <span class="fengshui-actions__icon" aria-hidden="true">&#10005;</span>
                    </div>
                    <ul class="fengshui-actions__list" id="hero-dont-list" aria-label="Danh sách việc nên tránh">
                        <li class="fengshui-actions__chip">Động thổ</li>
                        <li class="fengshui-actions__chip">An táng</li>
                        <li class="fengshui-actions__chip">Sửa chữa</li>
                    </ul>
                </div>
            </div>

            <!-- Nhóm 4: Footer chứa Subtle Button (Nền tối nhẹ / trắng trong suốt 15%, chữ trắng, không viền) -->
            <footer class="week-cal__hero-footer">
                <a
                    href="./index.html?date=2026-11-06"
                    class="week-cal__hero-link"
                    id="hero-detail-link"
                    title="Mở Tờ Lịch Bloc chi tiết của ngày này"
                >
                    <span>Xem trên Lịch Bloc</span>
                    <span aria-hidden="true">&#8594;</span>
                </a>

                <img
                    src="./assets/icons/zodiac/monkey.svg"
                    alt=""
                    aria-hidden="true"
                    class="week-cal__hero-zodiac"
                    id="hero-zodiac-img"
                />
            </footer>
        </article>

        <!-- ==================== CỘT PHẢI: LƯỚI 2 CỘT 7 NGÀY TRONG TUẦN ==================== -->
        <div
            class="week-cal__grid"
            id="week-days-grid"
            role="group"
            aria-label="Danh sách 7 ngày trong tuần (Dùng phím mũi tên để di chuyển)"
        >
            <!-- NGÀY 1: THỨ HAI, 2/11 (HOÀNG ĐẠO - CÓ CHẤM TRÒN ĐỒNG BỘ LEGEND) -->
            <button
                type="button"
                class="week-cal__card day-card"
                tabindex="-1"
                aria-controls="week-hero-card"
                data-date="2026-11-02"
                data-solar="02/11"
                data-weekday="Thứ Hai"
                data-lunar="24/9"
                data-canchi="Canh Thìn"
                data-napam="Bạch Lạp Kim"
                data-truc="Định"
                data-term="Sương Giáng"
                data-zodiac="dragon"
                data-status="good"
                data-fortune="good"
                data-fortune-label="Hoàng Đạo"
                data-good-hours="Tý (23-1), Thìn (7-9), Tỵ (9-11), Thân (15-17), Dậu (17-19), Hợi (21-23)"
                data-do="Đính hôn, Ăn hỏi, Cưới gả, An sàng"
                data-dont="Cầu phúc, Cầu tự, Mở kho, Xuất hành"
                title="Thứ Hai, 02/11/2026 (24/9 ÂL - Canh Thìn) - Ngày Hoàng Đạo"
            >
                <div class="week-cal__card-head">
                    <div class="week-cal__card-title-group">
                        <strong class="week-cal__card-day">Thứ Hai, 2/11</strong>
                        <span class="week-cal__card-sub">Ngày 24/9 âm • Canh Thìn</span>
                    </div>
                    <span class="week-cal__badge week-cal__badge--good">
                        <i class="week-cal__badge-dot week-cal__badge-dot--good" aria-hidden="true"></i>
                        <span>Hoàng Đạo</span>
                    </span>
                </div>

                <div class="week-cal__card-section">
                    <span class="week-cal__card-label">Giờ tốt</span>
                    <p class="week-cal__card-hours">Tý (23-1), Thìn (7-9), Tỵ (9-11), Thân (15-17)...</p>
                </div>

                <div class="week-cal__card-meta">
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên làm</span>
                        <p class="week-cal__card-do">Đính hôn, Ăn hỏi, Cưới gả, An sàng</p>
                    </div>
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên tránh</span>
                        <p class="week-cal__card-dont">Cầu phúc, Cầu tự, Mở kho, Xuất hành</p>
                    </div>
                </div>

                <img src="./assets/icons/zodiac/dragon.svg" alt="" aria-hidden="true" class="week-cal__card-zodiac" />
            </button>

            <!-- NGÀY 2: THỨ BA, 3/11 -->
            <button
                type="button"
                class="week-cal__card day-card"
                tabindex="-1"
                aria-controls="week-hero-card"
                data-date="2026-11-03"
                data-solar="03/11"
                data-weekday="Thứ Ba"
                data-lunar="25/9"
                data-canchi="Tân Tỵ"
                data-napam="Bạch Lạp Kim"
                data-truc="Chấp"
                data-term="Sương Giáng"
                data-zodiac="snake"
                data-status="normal"
                data-fortune="normal"
                data-fortune-label="Ngày Bình Thường"
                data-good-hours="Sửu (1-3), Mão (5-7), Tỵ (9-11), Thân (15-17), Tuất (19-21), Hợi (21-23)"
                data-do="Cưới gả, Di chuyển, Nhập trạch, An táng"
                data-dont="Động thổ, Sửa chữa, Khai trương"
                title="Thứ Ba, 03/11/2026 (25/9 ÂL - Tân Tỵ)"
            >
                <div class="week-cal__card-head">
                    <div class="week-cal__card-title-group">
                        <strong class="week-cal__card-day">Thứ Ba, 3/11</strong>
                        <span class="week-cal__card-sub">Ngày 25/9 âm • Tân Tỵ</span>
                    </div>
                    <span class="week-cal__badge" hidden>Bình Thường</span>
                </div>

                <div class="week-cal__card-section">
                    <span class="week-cal__card-label">Giờ tốt</span>
                    <p class="week-cal__card-hours">Sửu (1-3), Mão (5-7), Tỵ (9-11), Thân (15-17)...</p>
                </div>

                <div class="week-cal__card-meta">
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên làm</span>
                        <p class="week-cal__card-do">Cưới gả, Di chuyển, Nhập trạch, An táng</p>
                    </div>
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên tránh</span>
                        <p class="week-cal__card-dont">Động thổ, Sửa chữa, Khai trương</p>
                    </div>
                </div>

                <img src="./assets/icons/zodiac/snake.svg" alt="" aria-hidden="true" class="week-cal__card-zodiac" />
            </button>

            <!-- NGÀY 3: THỨ TƯ, 4/11 -->
            <button
                type="button"
                class="week-cal__card day-card"
                tabindex="-1"
                aria-controls="week-hero-card"
                data-date="2026-11-04"
                data-solar="04/11"
                data-weekday="Thứ Tư"
                data-lunar="26/9"
                data-canchi="Nhâm Ngọ"
                data-napam="Dương Liễu Mộc"
                data-truc="Phá"
                data-term="Sương Giáng"
                data-zodiac="horse"
                data-status="normal"
                data-fortune="normal"
                data-fortune-label="Ngày Bình Thường"
                data-good-hours="Tý (23-1), Sửu (1-3), Mão (5-7), Ngọ (11-13), Thân (15-17), Dậu (17-19)"
                data-do="Cầu tài, Giao dịch, Đàm phán, Ký kết"
                data-dont="Động thổ, An táng, Sửa chữa"
                title="Thứ Tư, 04/11/2026 (26/9 ÂL - Nhâm Ngọ)"
            >
                <div class="week-cal__card-head">
                    <div class="week-cal__card-title-group">
                        <strong class="week-cal__card-day">Thứ Tư, 4/11</strong>
                        <span class="week-cal__card-sub">Ngày 26/9 âm • Nhâm Ngọ</span>
                    </div>
                    <span class="week-cal__badge" hidden>Bình Thường</span>
                </div>

                <div class="week-cal__card-section">
                    <span class="week-cal__card-label">Giờ tốt</span>
                    <p class="week-cal__card-hours">Tý (23-1), Sửu (1-3), Mão (5-7), Ngọ (11-13)...</p>
                </div>

                <div class="week-cal__card-meta">
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên làm</span>
                        <p class="week-cal__card-do">Cầu tài, Giao dịch, Đàm phán, Ký kết</p>
                    </div>
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên tránh</span>
                        <p class="week-cal__card-dont">Động thổ, An táng, Sửa chữa</p>
                    </div>
                </div>

                <img src="./assets/icons/zodiac/horse.svg" alt="" aria-hidden="true" class="week-cal__card-zodiac" />
            </button>

            <!-- NGÀY 4: THỨ NĂM, 5/11 (HẮC ĐẠO - CÓ CHẤM TRÒN ĐỒNG BỘ LEGEND) -->
            <button
                type="button"
                class="week-cal__card day-card"
                tabindex="-1"
                aria-controls="week-hero-card"
                data-date="2026-11-05"
                data-solar="05/11"
                data-weekday="Thứ Năm"
                data-lunar="27/9"
                data-canchi="Quý Mùi"
                data-napam="Dương Liễu Mộc"
                data-truc="Nguy"
                data-term="Sương Giáng"
                data-zodiac="goat"
                data-status="bad"
                data-fortune="bad"
                data-fortune-label="Hắc Đạo"
                data-good-hours="Dần (3-5), Mão (5-7), Tỵ (9-11), Mùi (13-15), Tuất (19-21), Hợi (21-23)"
                data-do="Cầu phúc, Tế tự, Đính hôn, Cưới gả"
                data-dont="Khai trương, Xuất hành, Giao dịch"
                title="Thứ Năm, 05/11/2026 (27/9 ÂL - Quý Mùi) - Ngày Hắc Đạo"
            >
                <div class="week-cal__card-head">
                    <div class="week-cal__card-title-group">
                        <strong class="week-cal__card-day">Thứ Năm, 5/11</strong>
                        <span class="week-cal__card-sub">Ngày 27/9 âm • Quý Mùi</span>
                    </div>
                    <span class="week-cal__badge week-cal__badge--bad">
                        <i class="week-cal__badge-dot week-cal__badge-dot--bad" aria-hidden="true"></i>
                        <span>Hắc Đạo</span>
                    </span>
                </div>

                <div class="week-cal__card-section">
                    <span class="week-cal__card-label">Giờ tốt</span>
                    <p class="week-cal__card-hours">Dần (3-5), Mão (5-7), Tỵ (9-11), Mùi (13-15)...</p>
                </div>

                <div class="week-cal__card-meta">
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên làm</span>
                        <p class="week-cal__card-do">Cầu phúc, Tế tự, Đính hôn, Cưới gả</p>
                    </div>
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên tránh</span>
                        <p class="week-cal__card-dont">Khai trương, Xuất hành, Giao dịch</p>
                    </div>
                </div>

                <img src="./assets/icons/zodiac/goat.svg" alt="" aria-hidden="true" class="week-cal__card-zodiac" />
            </button>

            <!-- NGÀY 5: THỨ SÁU, 6/11 (ACTIVE - NỀN MÀU THEME MỜ 9%, VIỀN THEME) -->
            <button
                type="button"
                class="week-cal__card day-card week-cal__card--today week-cal__card--active"
                tabindex="0"
                aria-current="date"
                aria-controls="week-hero-card"
                data-date="2026-11-06"
                data-solar="06/11"
                data-weekday="Thứ Sáu"
                data-lunar="28/9"
                data-canchi="Giáp Thân"
                data-napam="Tuyền Trung Thủy"
                data-truc="Thành"
                data-term="Sương Giáng"
                data-zodiac="monkey"
                data-status="today"
                data-fortune="normal"
                data-fortune-label="Hôm Nay"
                data-good-hours="Tý (23-1), Sửu (1-3), Thìn (7-9), Tỵ (9-11), Mùi (13-15), Tuất (19-21)"
                data-do="Xuất hành, Cầu tài, Gặp gỡ, Di chuyển"
                data-dont="Động thổ, An táng, Sửa chữa"
                title="Hôm nay: Thứ Sáu, 06/11/2026 (28/9 ÂL - Giáp Thân)"
            >
                <div class="week-cal__card-head">
                    <div class="week-cal__card-title-group">
                        <strong class="week-cal__card-day">Thứ Sáu, 6/11</strong>
                        <span class="week-cal__card-sub">Ngày 28/9 âm • Giáp Thân</span>
                    </div>
                    <span class="week-cal__badge week-cal__badge--today">
                        <i class="week-cal__badge-dot week-cal__badge-dot--today" aria-hidden="true"></i>
                        <span>Hôm Nay</span>
                    </span>
                </div>

                <div class="week-cal__card-section">
                    <span class="week-cal__card-label">Giờ tốt</span>
                    <p class="week-cal__card-hours">Tý (23-1), Sửu (1-3), Thìn (7-9), Tỵ (9-11)...</p>
                </div>

                <div class="week-cal__card-meta">
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên làm</span>
                        <p class="week-cal__card-do">Xuất hành, Cầu tài, Gặp gỡ, Di chuyển</p>
                    </div>
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên tránh</span>
                        <p class="week-cal__card-dont">Động thổ, An táng, Sửa chữa</p>
                    </div>
                </div>

                <img src="./assets/icons/zodiac/monkey.svg" alt="" aria-hidden="true" class="week-cal__card-zodiac" />
            </button>

            <!-- NGÀY 6: THỨ BẢY, 7/11 (HOÀNG ĐẠO) -->
            <button
                type="button"
                class="week-cal__card day-card"
                tabindex="-1"
                aria-controls="week-hero-card"
                data-date="2026-11-07"
                data-solar="07/11"
                data-weekday="Thứ Bảy"
                data-lunar="29/9"
                data-canchi="Ất Dậu"
                data-napam="Tuyền Trung Thủy"
                data-truc="Thu"
                data-term="Lập Đông"
                data-zodiac="rooster"
                data-status="good"
                data-fortune="good"
                data-fortune-label="Hoàng Đạo"
                data-good-hours="Dần (3-5), Mão (5-7), Ngọ (11-13), Mùi (13-15), Dậu (17-19), Tý (23-1)"
                data-do="Cầu phúc, Cầu tự, Đính hôn, Khai trương"
                data-dont="Xuất hành, Sửa chữa, Mở kho"
                title="Thứ Bảy, 07/11/2026 (29/9 ÂL - Ất Dậu) - Hoàng Đạo • Tiết Lập Đông"
            >
                <div class="week-cal__card-head">
                    <div class="week-cal__card-title-group">
                        <strong class="week-cal__card-day">Thứ Bảy, 7/11</strong>
                        <span class="week-cal__card-sub">Ngày 29/9 âm • Ất Dậu</span>
                    </div>
                    <span class="week-cal__badge week-cal__badge--good">
                        <i class="week-cal__badge-dot week-cal__badge-dot--good" aria-hidden="true"></i>
                        <span>Hoàng Đạo</span>
                    </span>
                </div>

                <div class="week-cal__card-section">
                    <span class="week-cal__card-label">Giờ tốt</span>
                    <p class="week-cal__card-hours">Dần (3-5), Mão (5-7), Ngọ (11-13), Mùi (13-15)...</p>
                </div>

                <div class="week-cal__card-meta">
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên làm</span>
                        <p class="week-cal__card-do">Cầu phúc, Cầu tự, Đính hôn, Khai trương</p>
                    </div>
                    <div class="week-cal__card-meta-group">
                        <span class="week-cal__card-meta-title">Nên tránh</span>
                        <p class="week-cal__card-dont">Xuất hành, Sửa chữa, Mở kho</p>
                    </div>
                </div>

                <img src="./assets/icons/zodiac/rooster.svg" alt="" aria-hidden="true" class="week-cal__card-zodiac" />
            </button>

            <!-- NGÀY 7: CHỦ NHẬT, 8/11 (.day-card--full-width CHIA 2 CỘT: TRÁI NGÀY/CAN CHI/GIỜ TỐT - PHẢI NÊN LÀM/NÊN TRÁNH) -->
            <button
                type="button"
                class="week-cal__card day-card day-card--full-width"
                tabindex="-1"
                aria-controls="week-hero-card"
                data-date="2026-11-08"
                data-solar="08/11"
                data-weekday="Chủ Nhật"
                data-lunar="30/9"
                data-canchi="Bính Tuất"
                data-napam="Ốc Thượng Thổ"
                data-truc="Khai"
                data-term="Lập Đông"
                data-zodiac="dog"
                data-status="bad"
                data-fortune="bad"
                data-fortune-label="Hắc Đạo"
                data-good-hours="Tý (23-1), Thìn (7-9), Tỵ (9-11), Thân (15-17), Dậu (17-19), Hợi (21-23)"
                data-do="Đính hôn, Cưới gả, Giao dịch, Ký kết"
                data-dont="Di chuyển, Xuất hành, Cầu phúc"
                title="Chủ Nhật, 08/11/2026 (30/9 ÂL - Bính Tuất) - Ngày Hắc Đạo"
            >
                <!-- Cột Trái của thẻ Chủ Nhật: Thông tin Ngày / Can Chi / Giờ tốt -->
                <div class="day-card__col-left">
                    <div class="week-cal__card-head">
                        <div class="week-cal__card-title-group">
                            <strong class="week-cal__card-day week-cal__card-day--sun">Chủ Nhật, 8/11</strong>
                            <span class="week-cal__card-sub">Ngày 30/9 âm • Bính Tuất (Ốc Thượng Thổ)</span>
                        </div>
                        <span class="week-cal__badge week-cal__badge--bad">
                            <i class="week-cal__badge-dot week-cal__badge-dot--bad" aria-hidden="true"></i>
                            <span>Hắc Đạo</span>
                        </span>
                    </div>

                    <div class="week-cal__card-section">
                        <span class="week-cal__card-label">Giờ tốt</span>
                        <p class="week-cal__card-hours">
                            Tý (23-1), Thìn (7-9), Tỵ (9-11), Thân (15-17), Dậu (17-19), Hợi (21-23)
                        </p>
                    </div>
                </div>

                <!-- Cột Phải của thẻ Chủ Nhật: Nên làm / Nên tránh lấp đầy khoảng trắng -->
                <div class="day-card__col-right">
                    <div class="week-cal__card-meta">
                        <div class="week-cal__card-meta-group">
                            <span class="week-cal__card-meta-title">Nên làm</span>
                            <p class="week-cal__card-do">Đính hôn, Cưới gả, Giao dịch, Ký kết</p>
                        </div>
                        <div class="week-cal__card-meta-group">
                            <span class="week-cal__card-meta-title">Nên tránh</span>
                            <p class="week-cal__card-dont">Di chuyển, Xuất hành, Cầu phúc</p>
                        </div>
                    </div>
                </div>

                <img src="./assets/icons/zodiac/dog.svg" alt="" aria-hidden="true" class="week-cal__card-zodiac" />
            </button>
        </div>
    </div>

    <!-- 3. THANH CHÚ THÍCH LEGEND ĐỒNG BỘ 100% HÌNH DÁNG & CHẤM TRÒN VỚI BADGE TRÊN THẺ -->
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
</section>
```

## year-calendar.html

```html
<section class="year-cal-app" id="year-cal-app" aria-label="Lịch tổng hợp 12 tháng năm 2026" data-active-year="2026">
    <!-- THANH ĐIỀU KHIỂN NĂM: Trái (< + Về Năm Nay) | Giữa (Năm 2026) | Phải (Chọn năm + >) -->
    <header class="month-cal year-cal-app__toolbar-card">
        <div class="month-cal__toolbar year-cal-app__toolbar">
            <div class="year-cal-app__side year-cal-app__side--left">
                <button
                    type="button"
                    class="month-cal__nav-btn"
                    id="cal-prev-year"
                    data-year-Step="-1"
                    aria-label="Xem năm trước (2025)"
                    title="Chuyển sang năm 2025"
                >
                    &#10094;
                </button>
                <button
                    type="button"
                    class="btn month-cal__today-btn"
                    id="cal-current-year-btn"
                    data-target-year="2026"
                    title="Quay về năm hiện tại (2026)"
                >
                    Về Năm Nay
                </button>
            </div>

            <h1 class="year-cal-app__heading" id="year-main-heading" aria-live="polite">
                Năm <time datetime="2026" id="year-main-number">2026</time>
            </h1>

            <div class="year-cal-app__side year-cal-app__side--right">
                <details class="month-cal__dropdown js-cal-dropdown" id="cal-year-dropdown">
                    <summary
                        class="month-cal__summary"
                        aria-label="Chọn năm tra cứu, hiện tại là năm 2026"
                        aria-expanded="false"
                        aria-controls="year-dropdown-list"
                        title="Mở danh sách chọn năm"
                    >
                        <span class="month-cal__summary-text" id="cal-year-label">Năm 2026</span>
                        <img
                            src="./assets/icons/arrow-down.svg"
                            alt=""
                            aria-hidden="true"
                            class="month-cal__arrow icon"
                        />
                    </summary>
                    <ul
                        class="month-cal__dropdown-menu month-cal__dropdown-menu--year"
                        id="year-dropdown-list"
                        role="listbox"
                        aria-label="Danh sách năm"
                    >
                        <li>
                            <button
                                type="button"
                                role="option"
                                aria-selected="false"
                                data-year="2024"
                                class="month-cal__option"
                                title="Xem lịch năm 2024"
                            >
                                Năm 2024
                            </button>
                        </li>
                        <li>
                            <button
                                type="button"
                                role="option"
                                aria-selected="false"
                                data-year="2025"
                                class="month-cal__option"
                                title="Xem lịch năm 2025"
                            >
                                Năm 2025
                            </button>
                        </li>
                        <li>
                            <button
                                type="button"
                                role="option"
                                aria-selected="true"
                                data-year="2026"
                                class="month-cal__option is-selected"
                                title="Xem lịch năm 2026"
                            >
                                Năm 2026
                            </button>
                        </li>
                        <li>
                            <button
                                type="button"
                                role="option"
                                aria-selected="false"
                                data-year="2027"
                                class="month-cal__option"
                                title="Xem lịch năm 2027"
                            >
                                Năm 2027
                            </button>
                        </li>
                        <li>
                            <button
                                type="button"
                                role="option"
                                aria-selected="false"
                                data-year="2028"
                                class="month-cal__option"
                                title="Xem lịch năm 2028"
                            >
                                Năm 2028
                            </button>
                        </li>
                    </ul>
                </details>

                <button
                    type="button"
                    class="month-cal__nav-btn"
                    id="cal-next-year"
                    data-year-Step="1"
                    aria-label="Xem năm sau (2027)"
                    title="Chuyển sang năm 2027"
                >
                    &#10095;
                </button>
            </div>
        </div>
    </header>

    <!-- LƯỚI BENTO 12 THÁNG (4 CỘT X 3 HÀNG TRÊN PC) -->
    <div class="year-cal-app__grid" id="year-months-grid" role="group" aria-label="12 tháng trong năm 2026">
        <!-- ==================== THÁNG 1 / 2026 ==================== -->
        <article class="month-cal month-cal--mini" data-month="1" data-year="2026" aria-label="Tháng 1 năm 2026">
            <h2 class="month-cal__mini-title">Tháng 1</h2>
            <div class="month-cal__weekdays" role="row">
                <span class="month-cal__weekday" role="columnheader" title="Thứ Hai">Hai</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Ba">Ba</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Tư">Tư</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Năm">Năm</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Sáu">Sáu</span>
                <span class="month-cal__weekday month-cal__weekday--sat" role="columnheader" title="Thứ Bảy">Bảy</span>
                <span class="month-cal__weekday month-cal__weekday--sun" role="columnheader" title="Chủ Nhật">CN</span>
            </div>
            <div class="month-cal__grid" role="group" aria-label="Các ngày trong Tháng 1">
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2025-12-29"
                    data-solar="29"
                    title="29/12/2025"
                >
                    <span class="month-cal__solar">29</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2025-12-30"
                    data-solar="30"
                    title="30/12/2025"
                >
                    <span class="month-cal__solar">30</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2025-12-31"
                    data-solar="31"
                    title="31/12/2025"
                >
                    <span class="month-cal__solar">31</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-01"
                    data-solar="1"
                    data-status="holiday"
                    title="01/01/2026 - Tết Dương Lịch"
                >
                    <span class="month-cal__solar">1</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-02"
                    data-solar="2"
                    data-status="good"
                    title="02/01/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">2</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-03"
                    data-solar="3"
                    data-status="good"
                    title="03/01/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">3</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-04"
                    data-solar="4"
                    title="04/01/2026"
                >
                    <span class="month-cal__solar">4</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-05"
                    data-solar="5"
                    data-status="good"
                    title="05/01/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">5</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-06"
                    data-solar="6"
                    title="06/01/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-07"
                    data-solar="7"
                    title="07/01/2026"
                >
                    <span class="month-cal__solar">7</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-08"
                    data-solar="8"
                    data-status="good"
                    title="08/01/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">8</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-09"
                    data-solar="9"
                    data-status="holiday"
                    title="09/01/2026 - Ngày Học sinh Sinh viên VN"
                >
                    <span class="month-cal__solar">9</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-10"
                    data-solar="10"
                    data-status="good"
                    title="10/01/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">10</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-11"
                    data-solar="11"
                    data-status="good"
                    title="11/01/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">11</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-12"
                    data-solar="12"
                    title="12/01/2026"
                >
                    <span class="month-cal__solar">12</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-13"
                    data-solar="13"
                    title="13/01/2026"
                >
                    <span class="month-cal__solar">13</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-14"
                    data-solar="14"
                    title="14/01/2026"
                >
                    <span class="month-cal__solar">14</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-15"
                    data-solar="15"
                    data-status="good"
                    title="15/01/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">15</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-16"
                    data-solar="16"
                    title="16/01/2026"
                >
                    <span class="month-cal__solar">16</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-17"
                    data-solar="17"
                    data-status="good"
                    title="17/01/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">17</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-18"
                    data-solar="18"
                    title="18/01/2026"
                >
                    <span class="month-cal__solar">18</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-19"
                    data-solar="19"
                    title="19/01/2026"
                >
                    <span class="month-cal__solar">19</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-20"
                    data-solar="20"
                    title="20/01/2026"
                >
                    <span class="month-cal__solar">20</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-21"
                    data-solar="21"
                    title="21/01/2026"
                >
                    <span class="month-cal__solar">21</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-22"
                    data-solar="22"
                    data-status="good"
                    title="22/01/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">22</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-23"
                    data-solar="23"
                    title="23/01/2026"
                >
                    <span class="month-cal__solar">23</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-24"
                    data-solar="24"
                    data-status="good"
                    title="24/01/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">24</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-25"
                    data-solar="25"
                    title="25/01/2026"
                >
                    <span class="month-cal__solar">25</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-26"
                    data-solar="26"
                    title="26/01/2026"
                >
                    <span class="month-cal__solar">26</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-27"
                    data-solar="27"
                    title="27/01/2026"
                >
                    <span class="month-cal__solar">27</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-28"
                    data-solar="28"
                    data-status="good"
                    title="28/01/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">28</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-29"
                    data-solar="29"
                    data-status="good"
                    title="29/01/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">29</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-30"
                    data-solar="30"
                    title="30/01/2026"
                >
                    <span class="month-cal__solar">30</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-01-31"
                    data-solar="31"
                    title="31/01/2026"
                >
                    <span class="month-cal__solar">31</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-02-01"
                    data-solar="1"
                    title="01/02/2026"
                >
                    <span class="month-cal__solar">1</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-02-02"
                    data-solar="2"
                    title="02/02/2026"
                >
                    <span class="month-cal__solar">2</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-02-03"
                    data-solar="3"
                    title="03/02/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-02-04"
                    data-solar="4"
                    title="04/02/2026"
                >
                    <span class="month-cal__solar">4</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-02-05"
                    data-solar="5"
                    title="05/02/2026"
                >
                    <span class="month-cal__solar">5</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-02-06"
                    data-solar="6"
                    title="06/02/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-02-07"
                    data-solar="7"
                    title="07/02/2026"
                >
                    <span class="month-cal__solar">7</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-02-08"
                    data-solar="8"
                    title="08/02/2026"
                >
                    <span class="month-cal__solar">8</span>
                </button>
            </div>
        </article>

        <!-- ==================== THÁNG 2 / 2026 ==================== -->
        <article class="month-cal month-cal--mini" data-month="2" data-year="2026" aria-label="Tháng 2 năm 2026">
            <h2 class="month-cal__mini-title">Tháng 2</h2>
            <div class="month-cal__weekdays" role="row">
                <span class="month-cal__weekday" role="columnheader" title="Thứ Hai">Hai</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Ba">Ba</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Tư">Tư</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Năm">Năm</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Sáu">Sáu</span>
                <span class="month-cal__weekday month-cal__weekday--sat" role="columnheader" title="Thứ Bảy">Bảy</span>
                <span class="month-cal__weekday month-cal__weekday--sun" role="columnheader" title="Chủ Nhật">CN</span>
            </div>
            <div class="month-cal__grid" role="group" aria-label="Các ngày trong Tháng 2">
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-01-26"
                    data-solar="26"
                    title="26/01/2026"
                >
                    <span class="month-cal__solar">26</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-01-27"
                    data-solar="27"
                    title="27/01/2026"
                >
                    <span class="month-cal__solar">27</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-01-28"
                    data-solar="28"
                    title="28/01/2026"
                >
                    <span class="month-cal__solar">28</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-01-29"
                    data-solar="29"
                    title="29/01/2026"
                >
                    <span class="month-cal__solar">29</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-01-30"
                    data-solar="30"
                    title="30/01/2026"
                >
                    <span class="month-cal__solar">30</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-01-31"
                    data-solar="31"
                    title="31/01/2026"
                >
                    <span class="month-cal__solar">31</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-01"
                    data-solar="1"
                    title="01/02/2026"
                >
                    <span class="month-cal__solar">1</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-02"
                    data-solar="2"
                    title="02/02/2026"
                >
                    <span class="month-cal__solar">2</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-03"
                    data-solar="3"
                    data-status="holiday"
                    title="03/02/2026 - Ngày thành lập Đảng CSVN"
                >
                    <span class="month-cal__solar">3</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-04"
                    data-solar="4"
                    title="04/02/2026 - Lập Xuân"
                >
                    <span class="month-cal__solar">4</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-05"
                    data-solar="5"
                    data-status="good"
                    title="05/02/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">5</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-06"
                    data-solar="6"
                    title="06/02/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-07"
                    data-solar="7"
                    title="07/02/2026"
                >
                    <span class="month-cal__solar">7</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-08"
                    data-solar="8"
                    title="08/02/2026"
                >
                    <span class="month-cal__solar">8</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-09"
                    data-solar="9"
                    title="09/02/2026"
                >
                    <span class="month-cal__solar">9</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-10"
                    data-solar="10"
                    data-status="good holiday"
                    title="10/02/2026 - Ông Công Ông Táo (23 tháng Chạp)"
                >
                    <span class="month-cal__solar">10</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-11"
                    data-solar="11"
                    title="11/02/2026"
                >
                    <span class="month-cal__solar">11</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-12"
                    data-solar="12"
                    data-status="good"
                    title="12/02/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">12</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-13"
                    data-solar="13"
                    title="13/02/2026"
                >
                    <span class="month-cal__solar">13</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-14"
                    data-solar="14"
                    data-status="holiday"
                    title="14/02/2026 - Lễ Tình Nhân (Valentine)"
                >
                    <span class="month-cal__solar">14</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-15"
                    data-solar="15"
                    title="15/02/2026"
                >
                    <span class="month-cal__solar">15</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-16"
                    data-solar="16"
                    title="16/02/2026 - Giao Thừa Bính Ngọ"
                >
                    <span class="month-cal__solar">16</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-17"
                    data-solar="17"
                    data-status="holiday"
                    title="17/02/2026 - Mùng 1 Tết Nguyên Đán Bính Ngọ"
                >
                    <span class="month-cal__solar">17</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-18"
                    data-solar="18"
                    data-status="good holiday"
                    title="18/02/2026 - Mùng 2 Tết Nguyên Đán"
                >
                    <span class="month-cal__solar">18</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-19"
                    data-solar="19"
                    data-status="good holiday"
                    title="19/02/2026 - Mùng 3 Tết Nguyên Đán"
                >
                    <span class="month-cal__solar">19</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-20"
                    data-solar="20"
                    title="20/02/2026"
                >
                    <span class="month-cal__solar">20</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-21"
                    data-solar="21"
                    data-status="good"
                    title="21/02/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">21</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-22"
                    data-solar="22"
                    title="22/02/2026"
                >
                    <span class="month-cal__solar">22</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-23"
                    data-solar="23"
                    title="23/02/2026"
                >
                    <span class="month-cal__solar">23</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-24"
                    data-solar="24"
                    data-status="good"
                    title="24/02/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">24</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-25"
                    data-solar="25"
                    data-status="holiday"
                    title="25/02/2026 - Mùng 9 Vía Ngọc Hoàng"
                >
                    <span class="month-cal__solar">25</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-26"
                    data-solar="26"
                    data-status="good holiday"
                    title="26/02/2026 - Ngày vía Thần Tài (Mùng 10 tháng Giêng)"
                >
                    <span class="month-cal__solar">26</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-27"
                    data-solar="27"
                    data-status="holiday"
                    title="27/02/2026 - Ngày Thầy thuốc Việt Nam"
                >
                    <span class="month-cal__solar">27</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-02-28"
                    data-solar="28"
                    title="28/02/2026"
                >
                    <span class="month-cal__solar">28</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-03-01"
                    data-solar="1"
                    title="01/03/2026"
                >
                    <span class="month-cal__solar">1</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-03-02"
                    data-solar="2"
                    title="02/03/2026"
                >
                    <span class="month-cal__solar">2</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-03-03"
                    data-solar="3"
                    title="03/03/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-03-04"
                    data-solar="4"
                    title="04/03/2026"
                >
                    <span class="month-cal__solar">4</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-03-05"
                    data-solar="5"
                    title="05/03/2026"
                >
                    <span class="month-cal__solar">5</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-03-06"
                    data-solar="6"
                    title="06/03/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-03-07"
                    data-solar="7"
                    title="07/03/2026"
                >
                    <span class="month-cal__solar">7</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-03-08"
                    data-solar="8"
                    title="08/03/2026"
                >
                    <span class="month-cal__solar">8</span>
                </button>
            </div>
        </article>

        <!-- ==================== THÁNG 3 / 2026 ==================== -->
        <article class="month-cal month-cal--mini" data-month="3" data-year="2026" aria-label="Tháng 3 năm 2026">
            <h2 class="month-cal__mini-title">Tháng 3</h2>
            <div class="month-cal__weekdays" role="row">
                <span class="month-cal__weekday" role="columnheader" title="Thứ Hai">Hai</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Ba">Ba</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Tư">Tư</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Năm">Năm</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Sáu">Sáu</span>
                <span class="month-cal__weekday month-cal__weekday--sat" role="columnheader" title="Thứ Bảy">Bảy</span>
                <span class="month-cal__weekday month-cal__weekday--sun" role="columnheader" title="Chủ Nhật">CN</span>
            </div>
            <div class="month-cal__grid" role="group" aria-label="Các ngày trong Tháng 3">
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-02-23"
                    data-solar="23"
                    title="23/02/2026"
                >
                    <span class="month-cal__solar">23</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-02-24"
                    data-solar="24"
                    title="24/02/2026"
                >
                    <span class="month-cal__solar">24</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-02-25"
                    data-solar="25"
                    title="25/02/2026"
                >
                    <span class="month-cal__solar">25</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-02-26"
                    data-solar="26"
                    title="26/02/2026"
                >
                    <span class="month-cal__solar">26</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-02-27"
                    data-solar="27"
                    title="27/02/2026"
                >
                    <span class="month-cal__solar">27</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-02-28"
                    data-solar="28"
                    title="28/02/2026"
                >
                    <span class="month-cal__solar">28</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-01"
                    data-solar="1"
                    title="01/03/2026"
                >
                    <span class="month-cal__solar">1</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-02"
                    data-solar="2"
                    title="02/03/2026"
                >
                    <span class="month-cal__solar">2</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-03"
                    data-solar="3"
                    data-status="good holiday"
                    title="03/03/2026 - Rằm tháng Giêng (Tết Nguyên Tiêu)"
                >
                    <span class="month-cal__solar">3</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-04"
                    data-solar="4"
                    data-status="good"
                    title="04/03/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">4</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-05"
                    data-solar="5"
                    title="05/03/2026"
                >
                    <span class="month-cal__solar">5</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-06"
                    data-solar="6"
                    title="06/03/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-07"
                    data-solar="7"
                    title="07/03/2026"
                >
                    <span class="month-cal__solar">7</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-08"
                    data-solar="8"
                    data-status="holiday"
                    title="08/03/2026 - Quốc tế Phụ nữ"
                >
                    <span class="month-cal__solar">8</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-09"
                    data-solar="9"
                    data-status="good"
                    title="09/03/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">9</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-10"
                    data-solar="10"
                    data-status="good"
                    title="10/03/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">10</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-11"
                    data-solar="11"
                    title="11/03/2026"
                >
                    <span class="month-cal__solar">11</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-12"
                    data-solar="12"
                    title="12/03/2026"
                >
                    <span class="month-cal__solar">12</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-13"
                    data-solar="13"
                    title="13/03/2026"
                >
                    <span class="month-cal__solar">13</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-14"
                    data-solar="14"
                    title="14/03/2026"
                >
                    <span class="month-cal__solar">14</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-15"
                    data-solar="15"
                    data-status="good"
                    title="15/03/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">15</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-16"
                    data-solar="16"
                    data-status="good"
                    title="16/03/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">16</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-17"
                    data-solar="17"
                    data-status="good"
                    title="17/03/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">17</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-18"
                    data-solar="18"
                    title="18/03/2026"
                >
                    <span class="month-cal__solar">18</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-19"
                    data-solar="19"
                    data-status="holiday"
                    title="19/03/2026 - Mùng 1 tháng 2 ÂL"
                >
                    <span class="month-cal__solar">19</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-20"
                    data-solar="20"
                    title="20/03/2026 - Xuân Phân"
                >
                    <span class="month-cal__solar">20</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-21"
                    data-solar="21"
                    data-status="good holiday"
                    title="21/03/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">21</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-22"
                    data-solar="22"
                    data-status="good"
                    title="22/03/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">22</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-23"
                    data-solar="23"
                    title="23/03/2026"
                >
                    <span class="month-cal__solar">23</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-24"
                    data-solar="24"
                    data-status="good"
                    title="24/03/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">24</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-25"
                    data-solar="25"
                    title="25/03/2026"
                >
                    <span class="month-cal__solar">25</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-26"
                    data-solar="26"
                    data-status="holiday"
                    title="26/03/2026 - Ngày thành lập Đoàn TNCS Hồ Chí Minh"
                >
                    <span class="month-cal__solar">26</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-27"
                    data-solar="27"
                    data-status="good"
                    title="27/03/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">27</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-28"
                    data-solar="28"
                    title="28/03/2026"
                >
                    <span class="month-cal__solar">28</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-29"
                    data-solar="29"
                    data-status="good"
                    title="29/03/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">29</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-30"
                    data-solar="30"
                    data-status="good"
                    title="30/03/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">30</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-03-31"
                    data-solar="31"
                    title="31/03/2026"
                >
                    <span class="month-cal__solar">31</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-04-01"
                    data-solar="1"
                    title="01/04/2026"
                >
                    <span class="month-cal__solar">1</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-04-02"
                    data-solar="2"
                    title="02/04/2026"
                >
                    <span class="month-cal__solar">2</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-04-03"
                    data-solar="3"
                    title="03/04/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-04-04"
                    data-solar="4"
                    title="04/04/2026"
                >
                    <span class="month-cal__solar">4</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-04-05"
                    data-solar="5"
                    title="05/04/2026"
                >
                    <span class="month-cal__solar">5</span>
                </button>
            </div>
        </article>

        <!-- ==================== THÁNG 4 / 2026 ==================== -->
        <article class="month-cal month-cal--mini" data-month="4" data-year="2026" aria-label="Tháng 4 năm 2026">
            <h2 class="month-cal__mini-title">Tháng 4</h2>
            <div class="month-cal__weekdays" role="row">
                <span class="month-cal__weekday" role="columnheader" title="Thứ Hai">Hai</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Ba">Ba</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Tư">Tư</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Năm">Năm</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Sáu">Sáu</span>
                <span class="month-cal__weekday month-cal__weekday--sat" role="columnheader" title="Thứ Bảy">Bảy</span>
                <span class="month-cal__weekday month-cal__weekday--sun" role="columnheader" title="Chủ Nhật">CN</span>
            </div>
            <div class="month-cal__grid" role="group" aria-label="Các ngày trong Tháng 4">
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-03-30"
                    data-solar="30"
                    title="30/03/2026"
                >
                    <span class="month-cal__solar">30</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-03-31"
                    data-solar="31"
                    title="31/03/2026"
                >
                    <span class="month-cal__solar">31</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-01"
                    data-solar="1"
                    data-status="holiday"
                    title="01/04/2026 - Cá Tháng Tư"
                >
                    <span class="month-cal__solar">1</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-02"
                    data-solar="2"
                    data-status="good"
                    title="02/04/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">2</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-03"
                    data-solar="3"
                    data-status="good"
                    title="03/04/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">3</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-04"
                    data-solar="4"
                    title="04/04/2026"
                >
                    <span class="month-cal__solar">4</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-05"
                    data-solar="5"
                    data-status="good"
                    title="05/04/2026 - Tiết Thanh Minh (Hoàng Đạo)"
                >
                    <span class="month-cal__solar">5</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-06"
                    data-solar="6"
                    data-status="holiday"
                    title="06/04/2026"
                >
                    <span class="month-cal__solar">6</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-07"
                    data-solar="7"
                    title="07/04/2026"
                >
                    <span class="month-cal__solar">7</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-08"
                    data-solar="8"
                    title="08/04/2026"
                >
                    <span class="month-cal__solar">8</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-09"
                    data-solar="9"
                    title="09/04/2026"
                >
                    <span class="month-cal__solar">9</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-10"
                    data-solar="10"
                    data-status="good"
                    title="10/04/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">10</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-11"
                    data-solar="11"
                    title="11/04/2026"
                >
                    <span class="month-cal__solar">11</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-12"
                    data-solar="12"
                    title="12/04/2026"
                >
                    <span class="month-cal__solar">12</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-13"
                    data-solar="13"
                    title="13/04/2026"
                >
                    <span class="month-cal__solar">13</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-14"
                    data-solar="14"
                    data-status="good"
                    title="14/04/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">14</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-15"
                    data-solar="15"
                    data-status="good"
                    title="15/04/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">15</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-16"
                    data-solar="16"
                    title="16/04/2026"
                >
                    <span class="month-cal__solar">16</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-17"
                    data-solar="17"
                    data-status="holiday"
                    title="17/04/2026 - Mùng 1 tháng 3 ÂL"
                >
                    <span class="month-cal__solar">17</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-18"
                    data-solar="18"
                    title="18/04/2026"
                >
                    <span class="month-cal__solar">18</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-19"
                    data-solar="19"
                    data-status="holiday"
                    title="19/04/2026 - Tết Hàn Thực (3/3 ÂL)"
                >
                    <span class="month-cal__solar">19</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-20"
                    data-solar="20"
                    title="20/04/2026"
                >
                    <span class="month-cal__solar">20</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-21"
                    data-solar="21"
                    data-status="holiday"
                    title="21/04/2026 - Ngày Sách Việt Nam"
                >
                    <span class="month-cal__solar">21</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-22"
                    data-solar="22"
                    title="22/04/2026"
                >
                    <span class="month-cal__solar">22</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-23"
                    data-solar="23"
                    data-status="good"
                    title="23/04/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">23</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-24"
                    data-solar="24"
                    title="24/04/2026"
                >
                    <span class="month-cal__solar">24</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-25"
                    data-solar="25"
                    title="25/04/2026"
                >
                    <span class="month-cal__solar">25</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-26"
                    data-solar="26"
                    data-status="holiday"
                    title="26/04/2026 - Giỗ Tổ Hùng Vương (10/3 ÂL)"
                >
                    <span class="month-cal__solar">26</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-27"
                    data-solar="27"
                    title="27/04/2026"
                >
                    <span class="month-cal__solar">27</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-28"
                    data-solar="28"
                    data-status="good"
                    title="28/04/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">28</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-29"
                    data-solar="29"
                    data-status="good"
                    title="29/04/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">29</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-04-30"
                    data-solar="30"
                    data-status="holiday"
                    title="30/04/2026 - Ngày Giải phóng miền Nam"
                >
                    <span class="month-cal__solar">30</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-05-01"
                    data-solar="1"
                    title="01/05/2026"
                >
                    <span class="month-cal__solar">1</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-05-02"
                    data-solar="2"
                    title="02/05/2026"
                >
                    <span class="month-cal__solar">2</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-05-03"
                    data-solar="3"
                    title="03/05/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-05-04"
                    data-solar="4"
                    title="04/05/2026"
                >
                    <span class="month-cal__solar">4</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-05-05"
                    data-solar="5"
                    title="05/05/2026"
                >
                    <span class="month-cal__solar">5</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-05-06"
                    data-solar="6"
                    title="06/05/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-05-07"
                    data-solar="7"
                    title="07/05/2026"
                >
                    <span class="month-cal__solar">7</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-05-08"
                    data-solar="8"
                    title="08/05/2026"
                >
                    <span class="month-cal__solar">8</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-05-09"
                    data-solar="9"
                    title="09/05/2026"
                >
                    <span class="month-cal__solar">9</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-05-10"
                    data-solar="10"
                    title="10/05/2026"
                >
                    <span class="month-cal__solar">10</span>
                </button>
            </div>
        </article>

        <!-- ==================== THÁNG 5 / 2026 ==================== -->
        <article class="month-cal month-cal--mini" data-month="5" data-year="2026" aria-label="Tháng 5 năm 2026">
            <h2 class="month-cal__mini-title">Tháng 5</h2>
            <div class="month-cal__weekdays" role="row">
                <span class="month-cal__weekday" role="columnheader" title="Thứ Hai">Hai</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Ba">Ba</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Tư">Tư</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Năm">Năm</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Sáu">Sáu</span>
                <span class="month-cal__weekday month-cal__weekday--sat" role="columnheader" title="Thứ Bảy">Bảy</span>
                <span class="month-cal__weekday month-cal__weekday--sun" role="columnheader" title="Chủ Nhật">CN</span>
            </div>
            <div class="month-cal__grid" role="group" aria-label="Các ngày trong Tháng 5">
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-04-27"
                    data-solar="27"
                    title="27/04/2026"
                >
                    <span class="month-cal__solar">27</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-04-28"
                    data-solar="28"
                    title="28/04/2026"
                >
                    <span class="month-cal__solar">28</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-04-29"
                    data-solar="29"
                    title="29/04/2026"
                >
                    <span class="month-cal__solar">29</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-04-30"
                    data-solar="30"
                    title="30/04/2026"
                >
                    <span class="month-cal__solar">30</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-01"
                    data-solar="1"
                    data-status="good holiday"
                    title="01/05/2026 - Quốc tế Lao động"
                >
                    <span class="month-cal__solar">1</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-02"
                    data-solar="2"
                    title="02/05/2026"
                >
                    <span class="month-cal__solar">2</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-03"
                    data-solar="3"
                    title="03/05/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-04"
                    data-solar="4"
                    title="04/05/2026"
                >
                    <span class="month-cal__solar">4</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-05"
                    data-solar="5"
                    title="05/05/2026"
                >
                    <span class="month-cal__solar">5</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-06"
                    data-solar="6"
                    data-status="good"
                    title="06/05/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">6</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-07"
                    data-solar="7"
                    data-status="holiday"
                    title="07/05/2026 - Chiến thắng Điện Biên Phủ"
                >
                    <span class="month-cal__solar">7</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-08"
                    data-solar="8"
                    title="08/05/2026"
                >
                    <span class="month-cal__solar">8</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-09"
                    data-solar="9"
                    title="09/05/2026"
                >
                    <span class="month-cal__solar">9</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-10"
                    data-solar="10"
                    title="10/05/2026"
                >
                    <span class="month-cal__solar">10</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-11"
                    data-solar="11"
                    data-status="good"
                    title="11/05/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">11</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-12"
                    data-solar="12"
                    title="12/05/2026"
                >
                    <span class="month-cal__solar">12</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-13"
                    data-solar="13"
                    data-status="good"
                    title="13/05/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">13</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-14"
                    data-solar="14"
                    title="14/05/2026"
                >
                    <span class="month-cal__solar">14</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-15"
                    data-solar="15"
                    title="15/05/2026"
                >
                    <span class="month-cal__solar">15</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-16"
                    data-solar="16"
                    title="16/05/2026"
                >
                    <span class="month-cal__solar">16</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-17"
                    data-solar="17"
                    data-status="holiday"
                    title="17/05/2026 - Mùng 1 tháng 4 ÂL"
                >
                    <span class="month-cal__solar">17</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-18"
                    data-solar="18"
                    title="18/05/2026"
                >
                    <span class="month-cal__solar">18</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-19"
                    data-solar="19"
                    data-status="holiday"
                    title="19/05/2026 - Ngày sinh Chủ tịch Hồ Chí Minh"
                >
                    <span class="month-cal__solar">19</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-20"
                    data-solar="20"
                    data-status="good"
                    title="20/05/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">20</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-21"
                    data-solar="21"
                    title="21/05/2026"
                >
                    <span class="month-cal__solar">21</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-22"
                    data-solar="22"
                    title="22/05/2026"
                >
                    <span class="month-cal__solar">22</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-23"
                    data-solar="23"
                    data-status="good"
                    title="23/05/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">23</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-24"
                    data-solar="24"
                    title="24/05/2026"
                >
                    <span class="month-cal__solar">24</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-25"
                    data-solar="25"
                    data-status="good"
                    title="25/05/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">25</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-26"
                    data-solar="26"
                    title="26/05/2026"
                >
                    <span class="month-cal__solar">26</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-27"
                    data-solar="27"
                    data-status="good"
                    title="27/05/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">27</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-28"
                    data-solar="28"
                    title="28/05/2026"
                >
                    <span class="month-cal__solar">28</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-29"
                    data-solar="29"
                    title="29/05/2026"
                >
                    <span class="month-cal__solar">29</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-30"
                    data-solar="30"
                    title="30/05/2026"
                >
                    <span class="month-cal__solar">30</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-05-31"
                    data-solar="31"
                    data-status="holiday"
                    title="31/05/2026 - Đại lễ Phật Đản (15/4 ÂL)"
                >
                    <span class="month-cal__solar">31</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-06-01"
                    data-solar="1"
                    title="01/06/2026"
                >
                    <span class="month-cal__solar">1</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-06-02"
                    data-solar="2"
                    title="02/06/2026"
                >
                    <span class="month-cal__solar">2</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-06-03"
                    data-solar="3"
                    title="03/06/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-06-04"
                    data-solar="4"
                    title="04/06/2026"
                >
                    <span class="month-cal__solar">4</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-06-05"
                    data-solar="5"
                    title="05/06/2026"
                >
                    <span class="month-cal__solar">5</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-06-06"
                    data-solar="6"
                    title="06/06/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-06-07"
                    data-solar="7"
                    title="07/06/2026"
                >
                    <span class="month-cal__solar">7</span>
                </button>
            </div>
        </article>

        <!-- ==================== THÁNG 6 / 2026 ==================== -->
        <article class="month-cal month-cal--mini" data-month="6" data-year="2026" aria-label="Tháng 6 năm 2026">
            <h2 class="month-cal__mini-title">Tháng 6</h2>
            <div class="month-cal__weekdays" role="row">
                <span class="month-cal__weekday" role="columnheader" title="Thứ Hai">Hai</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Ba">Ba</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Tư">Tư</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Năm">Năm</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Sáu">Sáu</span>
                <span class="month-cal__weekday month-cal__weekday--sat" role="columnheader" title="Thứ Bảy">Bảy</span>
                <span class="month-cal__weekday month-cal__weekday--sun" role="columnheader" title="Chủ Nhật">CN</span>
            </div>
            <div class="month-cal__grid" role="group" aria-label="Các ngày trong Tháng 6">
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-01"
                    data-solar="1"
                    data-status="good holiday"
                    title="01/06/2026 - Quốc tế Thiếu nhi"
                >
                    <span class="month-cal__solar">1</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-02"
                    data-solar="2"
                    title="02/06/2026"
                >
                    <span class="month-cal__solar">2</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-03"
                    data-solar="3"
                    title="03/06/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-04"
                    data-solar="4"
                    data-status="good"
                    title="04/06/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">4</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-05"
                    data-solar="5"
                    title="05/06/2026"
                >
                    <span class="month-cal__solar">5</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-06"
                    data-solar="6"
                    title="06/06/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-07"
                    data-solar="7"
                    title="07/06/2026"
                >
                    <span class="month-cal__solar">7</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-08"
                    data-solar="8"
                    data-status="good"
                    title="08/06/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">8</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-09"
                    data-solar="9"
                    title="09/06/2026"
                >
                    <span class="month-cal__solar">9</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-10"
                    data-solar="10"
                    title="10/06/2026"
                >
                    <span class="month-cal__solar">10</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-11"
                    data-solar="11"
                    title="11/06/2026"
                >
                    <span class="month-cal__solar">11</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-12"
                    data-solar="12"
                    title="12/06/2026"
                >
                    <span class="month-cal__solar">12</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-13"
                    data-solar="13"
                    data-status="good"
                    title="13/06/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">13</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-14"
                    data-solar="14"
                    title="14/06/2026"
                >
                    <span class="month-cal__solar">14</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-15"
                    data-solar="15"
                    data-status="good holiday"
                    title="15/06/2026 - Mùng 1 tháng 5 ÂL"
                >
                    <span class="month-cal__solar">15</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-16"
                    data-solar="16"
                    data-status="good"
                    title="16/06/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">16</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-17"
                    data-solar="17"
                    title="17/06/2026"
                >
                    <span class="month-cal__solar">17</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-18"
                    data-solar="18"
                    title="18/06/2026"
                >
                    <span class="month-cal__solar">18</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-19"
                    data-solar="19"
                    data-status="holiday"
                    title="19/06/2026 - Tết Đoan Ngọ (5/5 ÂL)"
                >
                    <span class="month-cal__solar">19</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-20"
                    data-solar="20"
                    data-status="good"
                    title="20/06/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">20</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-21"
                    data-solar="21"
                    data-status="holiday"
                    title="21/06/2026 - Ngày Báo chí Cách mạng VN / Hạ Chí"
                >
                    <span class="month-cal__solar">21</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-22"
                    data-solar="22"
                    data-status="good"
                    title="22/06/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">22</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-23"
                    data-solar="23"
                    title="23/06/2026"
                >
                    <span class="month-cal__solar">23</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-24"
                    data-solar="24"
                    title="24/06/2026"
                >
                    <span class="month-cal__solar">24</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-25"
                    data-solar="25"
                    title="25/06/2026"
                >
                    <span class="month-cal__solar">25</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-26"
                    data-solar="26"
                    data-status="good"
                    title="26/06/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">26</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-27"
                    data-solar="27"
                    data-status="good"
                    title="27/06/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">27</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-28"
                    data-solar="28"
                    data-status="holiday"
                    title="28/06/2026 - Ngày Gia đình Việt Nam"
                >
                    <span class="month-cal__solar">28</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-29"
                    data-solar="29"
                    data-status="holiday"
                    title="29/06/2026 - Rằm tháng 5 ÂL"
                >
                    <span class="month-cal__solar">29</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-06-30"
                    data-solar="30"
                    title="30/06/2026"
                >
                    <span class="month-cal__solar">30</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-01"
                    data-solar="1"
                    title="01/07/2026"
                >
                    <span class="month-cal__solar">1</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-02"
                    data-solar="2"
                    title="02/07/2026"
                >
                    <span class="month-cal__solar">2</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-03"
                    data-solar="3"
                    title="03/07/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-04"
                    data-solar="4"
                    title="04/07/2026"
                >
                    <span class="month-cal__solar">4</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-05"
                    data-solar="5"
                    title="05/07/2026"
                >
                    <span class="month-cal__solar">5</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-06"
                    data-solar="6"
                    title="06/07/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-07"
                    data-solar="7"
                    title="07/07/2026"
                >
                    <span class="month-cal__solar">7</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-08"
                    data-solar="8"
                    title="08/07/2026"
                >
                    <span class="month-cal__solar">8</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-09"
                    data-solar="9"
                    title="09/07/2026"
                >
                    <span class="month-cal__solar">9</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-10"
                    data-solar="10"
                    title="10/07/2026"
                >
                    <span class="month-cal__solar">10</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-11"
                    data-solar="11"
                    title="11/07/2026"
                >
                    <span class="month-cal__solar">11</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-12"
                    data-solar="12"
                    title="12/07/2026"
                >
                    <span class="month-cal__solar">12</span>
                </button>
            </div>
        </article>

        <!-- ==================== THÁNG 7 / 2026 ==================== -->
        <article class="month-cal month-cal--mini" data-month="7" data-year="2026" aria-label="Tháng 7 năm 2026">
            <h2 class="month-cal__mini-title">Tháng 7</h2>
            <div class="month-cal__weekdays" role="row">
                <span class="month-cal__weekday" role="columnheader" title="Thứ Hai">Hai</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Ba">Ba</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Tư">Tư</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Năm">Năm</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Sáu">Sáu</span>
                <span class="month-cal__weekday month-cal__weekday--sat" role="columnheader" title="Thứ Bảy">Bảy</span>
                <span class="month-cal__weekday month-cal__weekday--sun" role="columnheader" title="Chủ Nhật">CN</span>
            </div>
            <div class="month-cal__grid" role="group" aria-label="Các ngày trong Tháng 7">
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-06-29"
                    data-solar="29"
                    title="29/06/2026"
                >
                    <span class="month-cal__solar">29</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-06-30"
                    data-solar="30"
                    title="30/06/2026"
                >
                    <span class="month-cal__solar">30</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-01"
                    data-solar="1"
                    title="01/07/2026"
                >
                    <span class="month-cal__solar">1</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-02"
                    data-solar="2"
                    data-status="good"
                    title="02/07/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">2</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-03"
                    data-solar="3"
                    title="03/07/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-04"
                    data-solar="4"
                    data-status="good"
                    title="04/07/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">4</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-05"
                    data-solar="5"
                    title="05/07/2026"
                >
                    <span class="month-cal__solar">5</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-06"
                    data-solar="6"
                    title="06/07/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-07"
                    data-solar="7"
                    title="07/07/2026"
                >
                    <span class="month-cal__solar">7</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-08"
                    data-solar="8"
                    title="08/07/2026"
                >
                    <span class="month-cal__solar">8</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-09"
                    data-solar="9"
                    data-status="good"
                    title="09/07/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">9</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-10"
                    data-solar="10"
                    title="10/07/2026"
                >
                    <span class="month-cal__solar">10</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-11"
                    data-solar="11"
                    data-status="good"
                    title="11/07/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">11</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-12"
                    data-solar="12"
                    title="12/07/2026"
                >
                    <span class="month-cal__solar">12</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-13"
                    data-solar="13"
                    title="13/07/2026"
                >
                    <span class="month-cal__solar">13</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-14"
                    data-solar="14"
                    data-status="holiday"
                    title="14/07/2026 - Mùng 1 tháng 6 ÂL"
                >
                    <span class="month-cal__solar">14</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-15"
                    data-solar="15"
                    title="15/07/2026"
                >
                    <span class="month-cal__solar">15</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-16"
                    data-solar="16"
                    data-status="good"
                    title="16/07/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">16</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-17"
                    data-solar="17"
                    title="17/07/2026"
                >
                    <span class="month-cal__solar">17</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-18"
                    data-solar="18"
                    title="18/07/2026"
                >
                    <span class="month-cal__solar">18</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-19"
                    data-solar="19"
                    title="19/07/2026"
                >
                    <span class="month-cal__solar">19</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-20"
                    data-solar="20"
                    title="20/07/2026"
                >
                    <span class="month-cal__solar">20</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-21"
                    data-solar="21"
                    title="21/07/2026"
                >
                    <span class="month-cal__solar">21</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-22"
                    data-solar="22"
                    data-status="good"
                    title="22/07/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">22</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-23"
                    data-solar="23"
                    title="23/07/2026 - Đại Thử"
                >
                    <span class="month-cal__solar">23</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-24"
                    data-solar="24"
                    title="24/07/2026"
                >
                    <span class="month-cal__solar">24</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-25"
                    data-solar="25"
                    title="25/07/2026"
                >
                    <span class="month-cal__solar">25</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-26"
                    data-solar="26"
                    title="26/07/2026"
                >
                    <span class="month-cal__solar">26</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-27"
                    data-solar="27"
                    data-status="holiday"
                    title="27/07/2026 - Ngày Thương binh Liệt sĩ"
                >
                    <span class="month-cal__solar">27</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-28"
                    data-solar="28"
                    data-status="good holiday"
                    title="28/07/2026 - Rằm tháng 6 ÂL / Ngày Công đoàn VN"
                >
                    <span class="month-cal__solar">28</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-29"
                    data-solar="29"
                    title="29/07/2026"
                >
                    <span class="month-cal__solar">29</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-30"
                    data-solar="30"
                    title="30/07/2026"
                >
                    <span class="month-cal__solar">30</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-07-31"
                    data-solar="31"
                    title="31/07/2026"
                >
                    <span class="month-cal__solar">31</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-08-01"
                    data-solar="1"
                    title="01/08/2026"
                >
                    <span class="month-cal__solar">1</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-08-02"
                    data-solar="2"
                    title="02/08/2026"
                >
                    <span class="month-cal__solar">2</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-08-03"
                    data-solar="3"
                    title="03/08/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-08-04"
                    data-solar="4"
                    title="04/08/2026"
                >
                    <span class="month-cal__solar">4</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-08-05"
                    data-solar="5"
                    title="05/08/2026"
                >
                    <span class="month-cal__solar">5</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-08-06"
                    data-solar="6"
                    title="06/08/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-08-07"
                    data-solar="7"
                    title="07/08/2026"
                >
                    <span class="month-cal__solar">7</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-08-08"
                    data-solar="8"
                    title="08/08/2026"
                >
                    <span class="month-cal__solar">8</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-08-09"
                    data-solar="9"
                    title="09/08/2026"
                >
                    <span class="month-cal__solar">9</span>
                </button>
            </div>
        </article>

        <!-- ==================== THÁNG 8 / 2026 ==================== -->
        <article class="month-cal month-cal--mini" data-month="8" data-year="2026" aria-label="Tháng 8 năm 2026">
            <h2 class="month-cal__mini-title">Tháng 8</h2>
            <div class="month-cal__weekdays" role="row">
                <span class="month-cal__weekday" role="columnheader" title="Thứ Hai">Hai</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Ba">Ba</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Tư">Tư</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Năm">Năm</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Sáu">Sáu</span>
                <span class="month-cal__weekday month-cal__weekday--sat" role="columnheader" title="Thứ Bảy">Bảy</span>
                <span class="month-cal__weekday month-cal__weekday--sun" role="columnheader" title="Chủ Nhật">CN</span>
            </div>
            <div class="month-cal__grid" role="group" aria-label="Các ngày trong Tháng 8">
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-27"
                    data-solar="27"
                    title="27/07/2026"
                >
                    <span class="month-cal__solar">27</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-28"
                    data-solar="28"
                    title="28/07/2026"
                >
                    <span class="month-cal__solar">28</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-29"
                    data-solar="29"
                    title="29/07/2026"
                >
                    <span class="month-cal__solar">29</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-30"
                    data-solar="30"
                    title="30/07/2026"
                >
                    <span class="month-cal__solar">30</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-07-31"
                    data-solar="31"
                    title="31/07/2026"
                >
                    <span class="month-cal__solar">31</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-01"
                    data-solar="1"
                    data-status="holiday"
                    title="01/08/2026"
                >
                    <span class="month-cal__solar">1</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-02"
                    data-solar="2"
                    title="02/08/2026"
                >
                    <span class="month-cal__solar">2</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-03"
                    data-solar="3"
                    title="03/08/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-04"
                    data-solar="4"
                    data-status="good"
                    title="04/08/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">4</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-05"
                    data-solar="5"
                    title="05/08/2026"
                >
                    <span class="month-cal__solar">5</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-06"
                    data-solar="6"
                    title="06/08/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-07"
                    data-solar="7"
                    title="07/08/2026 - Lập Thu"
                >
                    <span class="month-cal__solar">7</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-08"
                    data-solar="8"
                    title="08/08/2026"
                >
                    <span class="month-cal__solar">8</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-09"
                    data-solar="9"
                    data-status="good"
                    title="09/08/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">9</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-10"
                    data-solar="10"
                    title="10/08/2026"
                >
                    <span class="month-cal__solar">10</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-11"
                    data-solar="11"
                    title="11/08/2026"
                >
                    <span class="month-cal__solar">11</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-12"
                    data-solar="12"
                    title="12/08/2026"
                >
                    <span class="month-cal__solar">12</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-13"
                    data-solar="13"
                    data-status="holiday"
                    title="13/08/2026 - Mùng 1 tháng 7 ÂL"
                >
                    <span class="month-cal__solar">13</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-14"
                    data-solar="14"
                    title="14/08/2026"
                >
                    <span class="month-cal__solar">14</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-15"
                    data-solar="15"
                    data-status="good"
                    title="15/08/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">15</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-16"
                    data-solar="16"
                    title="16/08/2026"
                >
                    <span class="month-cal__solar">16</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-17"
                    data-solar="17"
                    title="17/08/2026"
                >
                    <span class="month-cal__solar">17</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-18"
                    data-solar="18"
                    data-status="good"
                    title="18/08/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">18</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-19"
                    data-solar="19"
                    data-status="holiday"
                    title="19/08/2026 - Cách mạng tháng Tám thành công"
                >
                    <span class="month-cal__solar">19</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-20"
                    data-solar="20"
                    title="20/08/2026"
                >
                    <span class="month-cal__solar">20</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-21"
                    data-solar="21"
                    data-status="good"
                    title="21/08/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">21</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-22"
                    data-solar="22"
                    title="22/08/2026"
                >
                    <span class="month-cal__solar">22</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-23"
                    data-solar="23"
                    title="23/08/2026 - Xử Thử"
                >
                    <span class="month-cal__solar">23</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-24"
                    data-solar="24"
                    data-status="good"
                    title="24/08/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">24</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-25"
                    data-solar="25"
                    data-status="good"
                    title="25/08/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">25</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-26"
                    data-solar="26"
                    title="26/08/2026"
                >
                    <span class="month-cal__solar">26</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-27"
                    data-solar="27"
                    data-status="holiday"
                    title="27/08/2026 - Lễ Vu Lan (Rằm tháng 7 ÂL)"
                >
                    <span class="month-cal__solar">27</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-28"
                    data-solar="28"
                    title="28/08/2026"
                >
                    <span class="month-cal__solar">28</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-29"
                    data-solar="29"
                    title="29/08/2026"
                >
                    <span class="month-cal__solar">29</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-30"
                    data-solar="30"
                    data-status="good"
                    title="30/08/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">30</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-08-31"
                    data-solar="31"
                    data-status="good"
                    title="31/08/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">31</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-09-01"
                    data-solar="1"
                    title="01/09/2026"
                >
                    <span class="month-cal__solar">1</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-09-02"
                    data-solar="2"
                    title="02/09/2026"
                >
                    <span class="month-cal__solar">2</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-09-03"
                    data-solar="3"
                    title="03/09/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-09-04"
                    data-solar="4"
                    title="04/09/2026"
                >
                    <span class="month-cal__solar">4</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-09-05"
                    data-solar="5"
                    title="05/09/2026"
                >
                    <span class="month-cal__solar">5</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-09-06"
                    data-solar="6"
                    title="06/09/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>
            </div>
        </article>

        <!-- ==================== THÁNG 9 / 2026 ==================== -->
        <article class="month-cal month-cal--mini" data-month="9" data-year="2026" aria-label="Tháng 9 năm 2026">
            <h2 class="month-cal__mini-title">Tháng 9</h2>
            <div class="month-cal__weekdays" role="row">
                <span class="month-cal__weekday" role="columnheader" title="Thứ Hai">Hai</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Ba">Ba</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Tư">Tư</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Năm">Năm</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Sáu">Sáu</span>
                <span class="month-cal__weekday month-cal__weekday--sat" role="columnheader" title="Thứ Bảy">Bảy</span>
                <span class="month-cal__weekday month-cal__weekday--sun" role="columnheader" title="Chủ Nhật">CN</span>
            </div>
            <div class="month-cal__grid" role="group" aria-label="Các ngày trong Tháng 9">
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-08-31"
                    data-solar="31"
                    title="31/08/2026"
                >
                    <span class="month-cal__solar">31</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-01"
                    data-solar="1"
                    title="01/09/2026"
                >
                    <span class="month-cal__solar">1</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-02"
                    data-solar="2"
                    data-status="holiday"
                    title="02/09/2026 - Quốc khánh nước CHXHCN Việt Nam"
                >
                    <span class="month-cal__solar">2</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-03"
                    data-solar="3"
                    title="03/09/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-04"
                    data-solar="4"
                    title="04/09/2026"
                >
                    <span class="month-cal__solar">4</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-05"
                    data-solar="5"
                    data-status="good holiday"
                    title="05/09/2026 - Ngày Khai giảng năm học mới"
                >
                    <span class="month-cal__solar">5</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-06"
                    data-solar="6"
                    data-status="good"
                    title="06/09/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">6</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-07"
                    data-solar="7"
                    title="07/09/2026 - Bạch Lộ"
                >
                    <span class="month-cal__solar">7</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-08"
                    data-solar="8"
                    title="08/09/2026"
                >
                    <span class="month-cal__solar">8</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-09"
                    data-solar="9"
                    title="09/09/2026"
                >
                    <span class="month-cal__solar">9</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-10"
                    data-solar="10"
                    data-status="holiday"
                    title="10/09/2026 - Ngày thành lập Mặt trận Tổ quốc VN"
                >
                    <span class="month-cal__solar">10</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-11"
                    data-solar="11"
                    data-status="holiday"
                    title="11/09/2026 - Mùng 1 tháng 8 ÂL"
                >
                    <span class="month-cal__solar">11</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-12"
                    data-solar="12"
                    title="12/09/2026"
                >
                    <span class="month-cal__solar">12</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-13"
                    data-solar="13"
                    data-status="good"
                    title="13/09/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">13</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-14"
                    data-solar="14"
                    title="14/09/2026"
                >
                    <span class="month-cal__solar">14</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-15"
                    data-solar="15"
                    title="15/09/2026"
                >
                    <span class="month-cal__solar">15</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-16"
                    data-solar="16"
                    title="16/09/2026"
                >
                    <span class="month-cal__solar">16</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-17"
                    data-solar="17"
                    title="17/09/2026"
                >
                    <span class="month-cal__solar">17</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-18"
                    data-solar="18"
                    data-status="good"
                    title="18/09/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">18</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-19"
                    data-solar="19"
                    title="19/09/2026"
                >
                    <span class="month-cal__solar">19</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-20"
                    data-solar="20"
                    data-status="good"
                    title="20/09/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">20</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-21"
                    data-solar="21"
                    title="21/09/2026"
                >
                    <span class="month-cal__solar">21</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-22"
                    data-solar="22"
                    title="22/09/2026"
                >
                    <span class="month-cal__solar">22</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-23"
                    data-solar="23"
                    title="23/09/2026 - Thu Phân"
                >
                    <span class="month-cal__solar">23</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-24"
                    data-solar="24"
                    title="24/09/2026"
                >
                    <span class="month-cal__solar">24</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-25"
                    data-solar="25"
                    data-status="good holiday"
                    title="25/09/2026 - Tết Trung Thu (Rằm tháng 8 ÂL)"
                >
                    <span class="month-cal__solar">25</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-26"
                    data-solar="26"
                    data-status="good"
                    title="26/09/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">26</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-27"
                    data-solar="27"
                    title="27/09/2026"
                >
                    <span class="month-cal__solar">27</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-28"
                    data-solar="28"
                    title="28/09/2026"
                >
                    <span class="month-cal__solar">28</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-29"
                    data-solar="29"
                    title="29/09/2026"
                >
                    <span class="month-cal__solar">29</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-09-30"
                    data-solar="30"
                    data-status="good"
                    title="30/09/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">30</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-01"
                    data-solar="1"
                    title="01/10/2026"
                >
                    <span class="month-cal__solar">1</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-02"
                    data-solar="2"
                    title="02/10/2026"
                >
                    <span class="month-cal__solar">2</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-03"
                    data-solar="3"
                    title="03/10/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-04"
                    data-solar="4"
                    title="04/10/2026"
                >
                    <span class="month-cal__solar">4</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-05"
                    data-solar="5"
                    title="05/10/2026"
                >
                    <span class="month-cal__solar">5</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-06"
                    data-solar="6"
                    title="06/10/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-07"
                    data-solar="7"
                    title="07/10/2026"
                >
                    <span class="month-cal__solar">7</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-08"
                    data-solar="8"
                    title="08/10/2026"
                >
                    <span class="month-cal__solar">8</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-09"
                    data-solar="9"
                    title="09/10/2026"
                >
                    <span class="month-cal__solar">9</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-10"
                    data-solar="10"
                    title="10/10/2026"
                >
                    <span class="month-cal__solar">10</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-11"
                    data-solar="11"
                    title="11/10/2026"
                >
                    <span class="month-cal__solar">11</span>
                </button>
            </div>
        </article>

        <!-- ==================== THÁNG 10 / 2026 ==================== -->
        <article class="month-cal month-cal--mini" data-month="10" data-year="2026" aria-label="Tháng 10 năm 2026">
            <h2 class="month-cal__mini-title">Tháng 10</h2>
            <div class="month-cal__weekdays" role="row">
                <span class="month-cal__weekday" role="columnheader" title="Thứ Hai">Hai</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Ba">Ba</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Tư">Tư</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Năm">Năm</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Sáu">Sáu</span>
                <span class="month-cal__weekday month-cal__weekday--sat" role="columnheader" title="Thứ Bảy">Bảy</span>
                <span class="month-cal__weekday month-cal__weekday--sun" role="columnheader" title="Chủ Nhật">CN</span>
            </div>
            <div class="month-cal__grid" role="group" aria-label="Các ngày trong Tháng 10">
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-09-28"
                    data-solar="28"
                    title="28/09/2026"
                >
                    <span class="month-cal__solar">28</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-09-29"
                    data-solar="29"
                    title="29/09/2026"
                >
                    <span class="month-cal__solar">29</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-09-30"
                    data-solar="30"
                    title="30/09/2026"
                >
                    <span class="month-cal__solar">30</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-01"
                    data-solar="1"
                    data-status="good holiday"
                    title="01/10/2026 - Quốc tế Người cao tuổi"
                >
                    <span class="month-cal__solar">1</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-02"
                    data-solar="2"
                    data-status="good"
                    title="02/10/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">2</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-03"
                    data-solar="3"
                    title="03/10/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-04"
                    data-solar="4"
                    title="04/10/2026"
                >
                    <span class="month-cal__solar">4</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-05"
                    data-solar="5"
                    title="05/10/2026"
                >
                    <span class="month-cal__solar">5</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-06"
                    data-solar="6"
                    title="06/10/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-07"
                    data-solar="7"
                    data-status="good"
                    title="07/10/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">7</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-08"
                    data-solar="8"
                    title="08/10/2026 - Hàn Lộ"
                >
                    <span class="month-cal__solar">8</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-09"
                    data-solar="9"
                    title="09/10/2026"
                >
                    <span class="month-cal__solar">9</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-10"
                    data-solar="10"
                    data-status="holiday"
                    title="10/10/2026 - Ngày Giải phóng Thủ đô / Mùng 1 tháng 9 ÂL"
                >
                    <span class="month-cal__solar">10</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-11"
                    data-solar="11"
                    title="11/10/2026"
                >
                    <span class="month-cal__solar">11</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-12"
                    data-solar="12"
                    data-status="good"
                    title="12/10/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">12</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-13"
                    data-solar="13"
                    data-status="holiday"
                    title="13/10/2026 - Ngày Doanh nhân Việt Nam"
                >
                    <span class="month-cal__solar">13</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-14"
                    data-solar="14"
                    data-status="good"
                    title="14/10/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">14</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-15"
                    data-solar="15"
                    title="15/10/2026"
                >
                    <span class="month-cal__solar">15</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-16"
                    data-solar="16"
                    title="16/10/2026"
                >
                    <span class="month-cal__solar">16</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-17"
                    data-solar="17"
                    title="17/10/2026"
                >
                    <span class="month-cal__solar">17</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-18"
                    data-solar="18"
                    data-status="holiday"
                    title="18/10/2026 - Tết Trùng Cửu (9/9 ÂL)"
                >
                    <span class="month-cal__solar">18</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-19"
                    data-solar="19"
                    title="19/10/2026"
                >
                    <span class="month-cal__solar">19</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-20"
                    data-solar="20"
                    data-status="holiday"
                    title="20/10/2026 - Ngày Phụ nữ Việt Nam"
                >
                    <span class="month-cal__solar">20</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-21"
                    data-solar="21"
                    data-status="good"
                    title="21/10/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">21</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-22"
                    data-solar="22"
                    title="22/10/2026"
                >
                    <span class="month-cal__solar">22</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-23"
                    data-solar="23"
                    title="23/10/2026 - Sương Giáng"
                >
                    <span class="month-cal__solar">23</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-24"
                    data-solar="24"
                    data-status="holiday"
                    title="24/10/2026 - Rằm tháng 9 ÂL"
                >
                    <span class="month-cal__solar">24</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-25"
                    data-solar="25"
                    title="25/10/2026"
                >
                    <span class="month-cal__solar">25</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-26"
                    data-solar="26"
                    data-status="good"
                    title="26/10/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">26</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-27"
                    data-solar="27"
                    title="27/10/2026"
                >
                    <span class="month-cal__solar">27</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-28"
                    data-solar="28"
                    data-status="good holiday"
                    title="28/10/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">28</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-29"
                    data-solar="29"
                    title="29/10/2026"
                >
                    <span class="month-cal__solar">29</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-30"
                    data-solar="30"
                    title="30/10/2026"
                >
                    <span class="month-cal__solar">30</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-10-31"
                    data-solar="31"
                    data-status="holiday"
                    title="31/10/2026 - Lễ hội Halloween"
                >
                    <span class="month-cal__solar">31</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-11-01"
                    data-solar="1"
                    title="01/11/2026"
                >
                    <span class="month-cal__solar">1</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-11-02"
                    data-solar="2"
                    title="02/11/2026"
                >
                    <span class="month-cal__solar">2</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-11-03"
                    data-solar="3"
                    title="03/11/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-11-04"
                    data-solar="4"
                    title="04/11/2026"
                >
                    <span class="month-cal__solar">4</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted month-cal__cell--today"
                    tabindex="-1"
                    data-date="2026-11-05"
                    data-solar="5"
                    data-status="today"
                    title="05/11/2026"
                >
                    <span class="month-cal__solar">5</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-11-06"
                    data-solar="6"
                    title="06/11/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-11-07"
                    data-solar="7"
                    title="07/11/2026"
                >
                    <span class="month-cal__solar">7</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-11-08"
                    data-solar="8"
                    title="08/11/2026"
                >
                    <span class="month-cal__solar">8</span>
                </button>
            </div>
        </article>

        <!-- ==================== THÁNG 11 / 2026 ==================== -->
        <article class="month-cal month-cal--mini" data-month="11" data-year="2026" aria-label="Tháng 11 năm 2026">
            <h2 class="month-cal__mini-title">Tháng 11</h2>
            <div class="month-cal__weekdays" role="row">
                <span class="month-cal__weekday" role="columnheader" title="Thứ Hai">Hai</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Ba">Ba</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Tư">Tư</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Năm">Năm</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Sáu">Sáu</span>
                <span class="month-cal__weekday month-cal__weekday--sat" role="columnheader" title="Thứ Bảy">Bảy</span>
                <span class="month-cal__weekday month-cal__weekday--sun" role="columnheader" title="Chủ Nhật">CN</span>
            </div>
            <div class="month-cal__grid" role="group" aria-label="Các ngày trong Tháng 11">
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-26"
                    data-solar="26"
                    data-status="good"
                    title="26/10/2026 (17/9 ÂL)"
                >
                    <span class="month-cal__solar">26</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-27"
                    data-solar="27"
                    data-status="bad"
                    title="27/10/2026 (18/9 ÂL)"
                >
                    <span class="month-cal__solar">27</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-28"
                    data-solar="28"
                    data-status="good holiday"
                    title="28/10/2026 (19/9 ÂL)"
                >
                    <span class="month-cal__solar">28</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-29"
                    data-solar="29"
                    title="29/10/2026 (20/9 ÂL)"
                >
                    <span class="month-cal__solar">29</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-30"
                    data-solar="30"
                    data-status="bad"
                    title="30/10/2026 (21/9 ÂL)"
                >
                    <span class="month-cal__solar">30</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-10-31"
                    data-solar="31"
                    title="31/10/2026 (22/9 ÂL)"
                >
                    <span class="month-cal__solar">31</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-01"
                    data-solar="1"
                    title="01/11/2026 (23/9 ÂL)"
                >
                    <span class="month-cal__solar">1</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-02"
                    data-solar="2"
                    data-status="good"
                    title="02/11/2026 (24/9 ÂL) - Hoàng Đạo"
                >
                    <span class="month-cal__solar">2</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-03"
                    data-solar="3"
                    title="03/11/2026 (25/9 ÂL)"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-04"
                    data-solar="4"
                    data-status="good"
                    title="04/11/2026 (26/9 ÂL) - Hoàng Đạo"
                >
                    <span class="month-cal__solar">4</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--today month-cal__cell--active"
                    tabindex="0"
                    aria-current="date"
                    data-date="2026-11-05"
                    data-solar="5"
                    data-status="bad today"
                    title="Hôm nay: 05/11/2026 (27/9 ÂL)"
                >
                    <span class="month-cal__solar">5</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-06"
                    data-solar="6"
                    title="06/11/2026 (28/9 ÂL)"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-07"
                    data-solar="7"
                    data-status="good"
                    title="07/11/2026 (29/9 ÂL) - Lập Đông / Hoàng Đạo"
                >
                    <span class="month-cal__solar">7</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-08"
                    data-solar="8"
                    data-status="bad"
                    title="08/11/2026 (30/9 ÂL)"
                >
                    <span class="month-cal__solar">8</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-09"
                    data-solar="9"
                    data-status="holiday"
                    title="09/11/2026 (Mùng 1/10 ÂL) - Ngày Pháp luật VN"
                >
                    <span class="month-cal__solar">9</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-10"
                    data-solar="10"
                    data-status="bad"
                    title="10/11/2026 (2/10 ÂL)"
                >
                    <span class="month-cal__solar">10</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-11"
                    data-solar="11"
                    data-status="good"
                    title="11/11/2026 (3/10 ÂL) - Hoàng Đạo"
                >
                    <span class="month-cal__solar">11</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-12"
                    data-solar="12"
                    title="12/11/2026 (4/10 ÂL)"
                >
                    <span class="month-cal__solar">12</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-13"
                    data-solar="13"
                    data-status="bad"
                    title="13/11/2026 (5/10 ÂL)"
                >
                    <span class="month-cal__solar">13</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-14"
                    data-solar="14"
                    title="14/11/2026 (6/10 ÂL)"
                >
                    <span class="month-cal__solar">14</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-15"
                    data-solar="15"
                    title="15/11/2026 (7/10 ÂL)"
                >
                    <span class="month-cal__solar">15</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-16"
                    data-solar="16"
                    data-status="good"
                    title="16/11/2026 (8/10 ÂL) - Hoàng Đạo"
                >
                    <span class="month-cal__solar">16</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-17"
                    data-solar="17"
                    data-status="good"
                    title="17/11/2026 (9/10 ÂL) - Hoàng Đạo"
                >
                    <span class="month-cal__solar">17</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-18"
                    data-solar="18"
                    data-status="holiday"
                    title="18/11/2026 (10/10 ÂL) - Ngày hội Đại đoàn kết toàn dân tộc"
                >
                    <span class="month-cal__solar">18</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-19"
                    data-solar="19"
                    data-status="good"
                    title="19/11/2026 (11/10 ÂL) - Hoàng Đạo"
                >
                    <span class="month-cal__solar">19</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-20"
                    data-solar="20"
                    data-status="holiday"
                    title="20/11/2026 (12/10 ÂL) - Ngày Nhà giáo Việt Nam"
                >
                    <span class="month-cal__solar">20</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-21"
                    data-solar="21"
                    data-status="bad"
                    title="21/11/2026 (13/10 ÂL)"
                >
                    <span class="month-cal__solar">21</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-22"
                    data-solar="22"
                    title="22/11/2026 (14/10 ÂL) - Tiểu Tuyết"
                >
                    <span class="month-cal__solar">22</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-23"
                    data-solar="23"
                    data-status="good holiday"
                    title="23/11/2026 (Rằm 15/10 ÂL) - Tết Hạ Nguyên"
                >
                    <span class="month-cal__solar">23</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-24"
                    data-solar="24"
                    data-status="holiday"
                    title="24/11/2026 (16/10 ÂL)"
                >
                    <span class="month-cal__solar">24</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-25"
                    data-solar="25"
                    data-status="bad"
                    title="25/11/2026 (17/10 ÂL)"
                >
                    <span class="month-cal__solar">25</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-26"
                    data-solar="26"
                    title="26/11/2026 (18/10 ÂL)"
                >
                    <span class="month-cal__solar">26</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-27"
                    data-solar="27"
                    title="27/11/2026 (19/10 ÂL)"
                >
                    <span class="month-cal__solar">27</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-28"
                    data-solar="28"
                    data-status="good"
                    title="28/11/2026 (20/10 ÂL) - Hoàng Đạo"
                >
                    <span class="month-cal__solar">28</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-29"
                    data-solar="29"
                    data-status="good"
                    title="29/11/2026 (21/10 ÂL) - Hoàng Đạo"
                >
                    <span class="month-cal__solar">29</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-11-30"
                    data-solar="30"
                    title="30/11/2026 (22/10 ÂL)"
                >
                    <span class="month-cal__solar">30</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-12-01"
                    data-solar="1"
                    data-status="good"
                    title="01/12/2026 (23/10 ÂL)"
                >
                    <span class="month-cal__solar">1</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-12-02"
                    data-solar="2"
                    title="02/12/2026 (24/10 ÂL)"
                >
                    <span class="month-cal__solar">2</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-12-03"
                    data-solar="3"
                    title="03/12/2026 (25/10 ÂL)"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-12-04"
                    data-solar="4"
                    data-status="bad"
                    title="04/12/2026 (26/10 ÂL)"
                >
                    <span class="month-cal__solar">4</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-12-05"
                    data-solar="5"
                    title="05/12/2026 (27/10 ÂL)"
                >
                    <span class="month-cal__solar">5</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-12-06"
                    data-solar="6"
                    title="06/12/2026 (28/10 ÂL)"
                >
                    <span class="month-cal__solar">6</span>
                </button>
            </div>
        </article>

        <!-- ==================== THÁNG 12 / 2026 ==================== -->
        <article class="month-cal month-cal--mini" data-month="12" data-year="2026" aria-label="Tháng 12 năm 2026">
            <h2 class="month-cal__mini-title">Tháng 12</h2>
            <div class="month-cal__weekdays" role="row">
                <span class="month-cal__weekday" role="columnheader" title="Thứ Hai">Hai</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Ba">Ba</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Tư">Tư</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Năm">Năm</span>
                <span class="month-cal__weekday" role="columnheader" title="Thứ Sáu">Sáu</span>
                <span class="month-cal__weekday month-cal__weekday--sat" role="columnheader" title="Thứ Bảy">Bảy</span>
                <span class="month-cal__weekday month-cal__weekday--sun" role="columnheader" title="Chủ Nhật">CN</span>
            </div>
            <div class="month-cal__grid" role="group" aria-label="Các ngày trong Tháng 12">
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2026-11-30"
                    data-solar="30"
                    title="30/11/2026"
                >
                    <span class="month-cal__solar">30</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-01"
                    data-solar="1"
                    data-status="good"
                    title="01/12/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">1</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-02"
                    data-solar="2"
                    title="02/12/2026"
                >
                    <span class="month-cal__solar">2</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-03"
                    data-solar="3"
                    title="03/12/2026"
                >
                    <span class="month-cal__solar">3</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-04"
                    data-solar="4"
                    title="04/12/2026"
                >
                    <span class="month-cal__solar">4</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-05"
                    data-solar="5"
                    data-status="good"
                    title="05/12/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">5</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-06"
                    data-solar="6"
                    title="06/12/2026"
                >
                    <span class="month-cal__solar">6</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-07"
                    data-solar="7"
                    title="07/12/2026 - Đại Tuyết"
                >
                    <span class="month-cal__solar">7</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-08"
                    data-solar="8"
                    title="08/12/2026"
                >
                    <span class="month-cal__solar">8</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-09"
                    data-solar="9"
                    data-status="holiday"
                    title="09/12/2026 - Mùng 1 tháng 11 ÂL"
                >
                    <span class="month-cal__solar">9</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-10"
                    data-solar="10"
                    title="10/12/2026"
                >
                    <span class="month-cal__solar">10</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-11"
                    data-solar="11"
                    data-status="good"
                    title="11/12/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">11</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-12"
                    data-solar="12"
                    title="12/12/2026"
                >
                    <span class="month-cal__solar">12</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-13"
                    data-solar="13"
                    data-status="good"
                    title="13/12/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">13</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-14"
                    data-solar="14"
                    title="14/12/2026"
                >
                    <span class="month-cal__solar">14</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-15"
                    data-solar="15"
                    title="15/12/2026"
                >
                    <span class="month-cal__solar">15</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-16"
                    data-solar="16"
                    title="16/12/2026"
                >
                    <span class="month-cal__solar">16</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-17"
                    data-solar="17"
                    data-status="good"
                    title="17/12/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">17</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-18"
                    data-solar="18"
                    title="18/12/2026"
                >
                    <span class="month-cal__solar">18</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-19"
                    data-solar="19"
                    title="19/12/2026 - Ngày Toàn quốc kháng chiến"
                >
                    <span class="month-cal__solar">19</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-20"
                    data-solar="20"
                    title="20/12/2026"
                >
                    <span class="month-cal__solar">20</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-21"
                    data-solar="21"
                    title="21/12/2026"
                >
                    <span class="month-cal__solar">21</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-22"
                    data-solar="22"
                    data-status="holiday"
                    title="22/12/2026 - Ngày thành lập QĐND Việt Nam / Đông Chí"
                >
                    <span class="month-cal__solar">22</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-23"
                    data-solar="23"
                    data-status="good holiday"
                    title="23/12/2026 - Rằm tháng 11 ÂL (Hoàng Đạo)"
                >
                    <span class="month-cal__solar">23</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-24"
                    data-solar="24"
                    data-status="holiday"
                    title="24/12/2026 - Đêm Giáng Sinh"
                >
                    <span class="month-cal__solar">24</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-25"
                    data-solar="25"
                    data-status="holiday"
                    title="25/12/2026 - Lễ Giáng Sinh (Noel)"
                >
                    <span class="month-cal__solar">25</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--holiday"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-26"
                    data-solar="26"
                    title="26/12/2026"
                >
                    <span class="month-cal__solar">26</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-27"
                    data-solar="27"
                    title="27/12/2026"
                >
                    <span class="month-cal__solar">27</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-28"
                    data-solar="28"
                    title="28/12/2026"
                >
                    <span class="month-cal__solar">28</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-29"
                    data-solar="29"
                    data-status="good"
                    title="29/12/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">29</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-30"
                    data-solar="30"
                    data-status="good"
                    title="30/12/2026 - Hoàng Đạo"
                >
                    <span class="month-cal__solar">30</span
                    ><span class="month-cal__dots" aria-hidden="true"
                        ><i class="month-cal__dot month-cal__dot--good"></i
                    ></span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell"
                    tabindex="-1"
                    data-date="2026-12-31"
                    data-solar="31"
                    title="31/12/2026 - Tất niên Dương lịch"
                >
                    <span class="month-cal__solar">31</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2027-01-01"
                    data-solar="1"
                    title="01/01/2027"
                >
                    <span class="month-cal__solar">1</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2027-01-02"
                    data-solar="2"
                    title="02/01/2027"
                >
                    <span class="month-cal__solar">2</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2027-01-03"
                    data-solar="3"
                    title="03/01/2027"
                >
                    <span class="month-cal__solar">3</span>
                </button>

                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2027-01-04"
                    data-solar="4"
                    title="04/01/2027"
                >
                    <span class="month-cal__solar">4</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2027-01-05"
                    data-solar="5"
                    title="05/01/2027"
                >
                    <span class="month-cal__solar">5</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2027-01-06"
                    data-solar="6"
                    title="06/01/2027"
                >
                    <span class="month-cal__solar">6</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2027-01-07"
                    data-solar="7"
                    title="07/01/2027"
                >
                    <span class="month-cal__solar">7</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2027-01-08"
                    data-solar="8"
                    title="08/01/2027"
                >
                    <span class="month-cal__solar">8</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2027-01-09"
                    data-solar="9"
                    title="09/01/2027"
                >
                    <span class="month-cal__solar">9</span>
                </button>
                <button
                    type="button"
                    class="month-cal__cell month-cal__cell--muted"
                    tabindex="-1"
                    data-date="2027-01-10"
                    data-solar="10"
                    title="10/01/2027"
                >
                    <span class="month-cal__solar">10</span>
                </button>
            </div>
        </article>
    </div>

    <!-- CHÚ THÍCH LỌC NHANH TOÀN NĂM (Tái sử dụng .month-cal__legend) -->
    <footer class="month-cal month-cal__legend year-cal-app__legend" aria-label="Bộ lọc chú thích lịch năm">
        <button
            type="button"
            class="month-cal__legend-pill"
            data-filter="good"
            aria-pressed="false"
            title="Làm sáng tất cả ngày Hoàng Đạo trong 12 tháng"
        >
            <i class="month-cal__legend-dot month-cal__legend-dot--good" aria-hidden="true"></i>
            <span>Hoàng Đạo</span>
        </button>
        <button
            type="button"
            class="month-cal__legend-pill"
            data-filter="bad"
            aria-pressed="false"
            title="Làm sáng tất cả ngày Hắc Đạo"
        >
            <i class="month-cal__legend-dot month-cal__legend-dot--bad" aria-hidden="true"></i>
            <span>Hắc Đạo</span>
        </button>
        <button
            type="button"
            class="month-cal__legend-pill"
            data-filter="holiday"
            aria-pressed="false"
            title="Làm sáng tất cả Ngày Lễ và Rằm/Mùng 1 trong năm"
        >
            <i class="month-cal__legend-dot month-cal__legend-dot--holiday" aria-hidden="true"></i>
            <span>Ngày Lễ</span>
        </button>
        <button
            type="button"
            class="month-cal__legend-pill"
            data-filter="today"
            aria-pressed="false"
            title="Làm sáng ngày Hôm Nay"
        >
            <i class="month-cal__legend-dot month-cal__legend-dot--today" aria-hidden="true"></i>
            <span>Hôm Nay</span>
        </button>
    </footer>
</section>
```
