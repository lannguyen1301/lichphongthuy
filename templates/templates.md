# templates folder : tổng 6.175 dòng

## folder Utilities : tổng 1655 dòng

### clock.html (730 dòng)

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
                    <span class="util-sw-hero__hint">
                        Phím tắt: <kbd>Space</kbd> Chạy/Dừng • <kbd>L</kbd> Ngắt vòng
                    </span>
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
                    Vòng tiến độ rộng thoáng theo thời gian thực, hiển thị đếm ngược trên tiêu đề tab và tự lưu lịch sử
                </p>
            </div>
            <span class="util-card__tag" id="cd-status-badge" data-clock-state="idle">Đang chờ</span>
        </header>

        <div class="util-cd-bento" id="cd-bento-root" data-clock-state="idle" data-clock-warning="false">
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
                        <span class="util-cd-hero__bell-wrap" id="cd-done-bell" aria-hidden="true" hidden>
                            <img src="./assets/icons/bell.svg" alt="" class="util-cd-hero__bell-icon" />
                        </span>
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
                    <span class="util-cd-presets-card__hint">1 chạm đặt giờ • <kbd>Space</kbd> Chạy/Dừng</span>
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
                        <span class="util-sound-bento__label-wrap">
                            <img
                                src="./assets/icons/bell.svg"
                                alt=""
                                aria-hidden="true"
                                class="util-sound-bento__icon"
                                id="cd-sound-icon"
                            />
                            <strong class="util-sound-bento__name" id="cd-sound-file-label">
                                Chuông mặc định (Ngũ Hành)
                            </strong>
                        </span>
                    </div>

                    <div class="util-sound-bento__actions">
                        <input type="file" id="cd-audio-file" accept="audio/*" hidden />
                        <button
                            type="button"
                            class="btn util-btn util-btn--outline util-btn--sm"
                            id="cd-upload-sound-btn"
                            title="Chọn file nhạc MP3/WAV/M4A từ thiết bị"
                        >
                            <img
                                src="./assets/icons/folder-music.svg"
                                alt=""
                                aria-hidden="true"
                                class="util-btn__icon"
                            />
                            <span>Chọn nhạc</span>
                        </button>
                        <button
                            type="button"
                            class="btn util-btn util-btn--secondary util-btn--sm util-btn--bell"
                            id="cd-test-sound-btn"
                        >
                            <img src="./assets/icons/bell.svg" alt="" aria-hidden="true" class="util-btn__icon" />
                            <span>Nghe thử</span>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Đảo 5 (12 cột): Lịch sử phiên đếm ngược (Lưu localStorage) -->
            <div class="util-cd-history-card">
                <div class="util-cd-presets-card__head">
                    <h3 class="util-cd-presets-card__title">Lịch sử hẹn giờ gần đây</h3>
                    <div class="util-cd-history-card__actions">
                        <span class="util-cd-presets-card__hint">Tự lưu trên trình duyệt • Bấm để nạp lại</span>
                        <button type="button" class="util-cd-history-card__clear" id="cd-clear-history-btn" hidden>
                            Xóa lịch sử
                        </button>
                    </div>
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
                    Tự động lưu trên thiết bị, bấm vào giờ trên thẻ để sửa nhanh, bấm chế độ lặp để đổi 1 chạm và hỗ trợ
                    Báo lại 5 phút (Snooze)
                </p>
            </div>
            <span class="util-card__tag" id="al-live-clock-pill">Giờ hiện tại: --:--:--</span>
        </header>

        <div class="util-alarm-ring-banner" id="al-ringing-banner" role="alert" aria-live="assertive" hidden>
            <div class="util-alarm-ring-banner__left">
                <span class="util-alarm-ring-banner__bell" aria-hidden="true">
                    <img src="./assets/icons/bell.svg" alt="" class="util-alarm-ring-banner__bell-icon" />
                </span>
                <div class="util-alarm-ring-banner__info">
                    <span class="util-alarm-ring-banner__tag">Đang đổ chuông báo thức</span>
                    <strong id="al-ringing-title">Đến giờ báo thức!</strong>
                </div>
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
                    <span class="util-al-hero__countdown">
                        <img
                            src="./assets/icons/clock.svg"
                            alt=""
                            aria-hidden="true"
                            class="util-al-hero__countdown-icon"
                        />
                        <span id="al-next-countdown">Đang tính thời gian còn lại...</span>
                    </span>
                </footer>

                <img src="./assets/icons/clock.svg" alt="" aria-hidden="true" class="util-al-hero__watermark" />
            </aside>

            <div class="util-al-composer" id="al-composer-box">
                <div class="util-al-composer__top">
                    <div>
                        <span class="util-field__label" id="al-composer-mode-label">Thiết lập giờ báo thức</span>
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
                                value="06"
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
                        <details class="bento-picker js-cal-dropdown" id="al-repeat-dropdown">
                            <summary
                                class="bento-picker__summary"
                                aria-labelledby="al-repeat-label al-repeat-text"
                                aria-expanded="false"
                                aria-controls="al-repeat-list"
                            >
                                <span
                                    class="bento-picker__summary-text"
                                    id="al-repeat-text"
                                    data-repeat-val="Hằng ngày"
                                >
                                    Hằng ngày
                                </span>
                                <img
                                    src="./assets/icons/arrow-down.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="bento-picker__arrow"
                                />
                            </summary>
                            <div class="bento-picker__popover bento-picker__popover--align-right">
                                <div class="bento-picker__head">Chọn chế độ lặp lại</div>
                                <ul
                                    class="bento-picker__list"
                                    id="al-repeat-list"
                                    role="listbox"
                                    aria-label="Chọn chế độ lặp lại báo thức"
                                >
                                    <li>
                                        <button
                                            type="button"
                                            role="option"
                                            aria-selected="true"
                                            class="bento-picker__option bento-picker__option--row is-selected"
                                            data-al-repeat="Hằng ngày"
                                        >
                                            <span>Hằng ngày</span>
                                            <small>T2 – CN</small>
                                        </button>
                                    </li>
                                    <li>
                                        <button
                                            type="button"
                                            role="option"
                                            aria-selected="false"
                                            class="bento-picker__option bento-picker__option--row"
                                            data-al-repeat="Thứ 2 – Thứ 6"
                                        >
                                            <span>Thứ 2 – Thứ 6</span>
                                            <small>Ngày làm việc</small>
                                        </button>
                                    </li>
                                    <li>
                                        <button
                                            type="button"
                                            role="option"
                                            aria-selected="false"
                                            class="bento-picker__option bento-picker__option--row"
                                            data-al-repeat="Cuối tuần (T7, CN)"
                                        >
                                            <span>Cuối tuần (T7, CN)</span>
                                            <small>Nghỉ cuối tuần</small>
                                        </button>
                                    </li>
                                    <li>
                                        <button
                                            type="button"
                                            role="option"
                                            aria-selected="false"
                                            class="bento-picker__option bento-picker__option--row"
                                            data-al-repeat="Chỉ một lần"
                                        >
                                            <span>Chỉ một lần</span>
                                            <small>Kêu xong tự tắt</small>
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
                        <span class="util-sound-bento__label-wrap">
                            <img
                                src="./assets/icons/bell.svg"
                                alt=""
                                aria-hidden="true"
                                class="util-sound-bento__icon"
                                id="al-sound-icon"
                            />
                            <strong class="util-sound-bento__name" id="al-sound-file-label">
                                Chuông mặc định (Ngũ Hành)
                            </strong>
                        </span>
                        <div class="util-sound-bento__actions">
                            <button
                                type="button"
                                class="btn util-btn util-btn--outline util-btn--sm"
                                id="al-upload-sound-btn"
                            >
                                <img
                                    src="./assets/icons/folder-music.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="util-btn__icon"
                                />
                                <span>Chọn nhạc</span>
                            </button>
                            <button
                                type="button"
                                class="btn util-btn util-btn--secondary util-btn--sm util-btn--bell"
                                id="al-test-sound-btn"
                            >
                                <img src="./assets/icons/bell.svg" alt="" aria-hidden="true" class="util-btn__icon" />
                                <span>Nghe thử</span>
                            </button>
                        </div>
                    </div>

                    <div class="util-al-composer__submit-group">
                        <button type="button" class="btn util-btn util-btn--outline" id="al-cancel-edit-btn" hidden>
                            <span>Hủy sửa</span>
                        </button>
                        <button type="button" class="btn util-btn util-btn--primary" id="al-add-btn">
                            <span>+ Lưu báo thức</span>
                        </button>
                    </div>
                </div>

                <p class="util-al-composer__hint" id="al-form-hint" aria-live="polite" hidden></p>
            </div>
        </div>

        <!-- Tầng Dưới: Bento Deck Báo Thức (Tự khóa 12 cột mỗi hàng, không chừa lỗ trống) -->
        <div class="util-al-deck">
            <div class="util-cd-presets-card__head">
                <h3 class="util-cd-presets-card__title">Bộ sưu tập báo thức của bạn</h3>
                <span class="util-cd-presets-card__hint" id="al-total-hint">
                    Bấm vào giờ để sửa nhanh • Bấm chế độ lặp để đổi 1 chạm
                </span>
            </div>
            <div class="util-alarms-bento" id="al-list-container"></div>
        </div>
    </div>
</div>
```

### util-iching.html (416 dòng)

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

### util-tarot.html (504 dòng)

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

## festival-calendar.html (918 dòng)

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
                        <i class="festival-svg-icon festival-svg-icon--target" aria-hidden="true"></i>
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
                    <i class="festival-svg-icon festival-svg-icon--bell" aria-hidden="true"></i>
                    <span id="festival-remind-label">Nhắc trước 3 ngày</span>
                </button>

                <button type="button" class="festival-countdown-bar__action-btn" id="festival-share-btn">
                    <i class="festival-svg-icon festival-svg-icon--share" aria-hidden="true"></i>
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
            <!-- Thẻ Bento nhỏ gọn: Tổng quan năm & Mùng 1 / Rằm gần nhất -->
            <section class="festival-summary-card" id="festival-summary-card" aria-label="Tổng quan lễ tết trong năm">
                <header class="festival-summary-card__head">
                    <h3 class="festival-summary-card__title">
                        Tổng Quan Năm <span id="festival-summary-year">2026</span>
                    </h3>
                    <span class="festival-summary-card__canchi" id="festival-summary-canchi">Bính Ngọ</span>
                </header>

                <div class="festival-summary-card__stats">
                    <div class="festival-summary-card__stat">
                        <strong id="festival-stat-total">0</strong>
                        <span>Tổng sự kiện</span>
                    </div>
                    <div class="festival-summary-card__stat">
                        <strong id="festival-stat-dayoff">0</strong>
                        <span>Ngày nghỉ lễ</span>
                    </div>
                    <div class="festival-summary-card__stat">
                        <strong id="festival-stat-lunar">0</strong>
                        <span>Lễ Âm lịch</span>
                    </div>
                    <div class="festival-summary-card__stat">
                        <strong id="festival-stat-buddhism">0</strong>
                        <span>Phật giáo</span>
                    </div>
                </div>

                <div class="festival-summary-card__moon" id="festival-summary-moon">
                    <a href="./day.html" class="festival-summary-card__moon-link" id="festival-next-newmoon">
                        <span class="festival-summary-card__moon-label" id="festival-next-newmoon-label"
                            >Mùng 1 gần nhất</span
                        >
                        <strong id="festival-next-newmoon-date">--/--</strong>
                    </a>
                    <a href="./day.html" class="festival-summary-card__moon-link" id="festival-next-fullmoon">
                        <span class="festival-summary-card__moon-label" id="festival-next-fullmoon-label"
                            >Ngày Rằm gần nhất</span
                        >
                        <strong id="festival-next-fullmoon-date">--/--</strong>
                    </a>
                </div>
            </section>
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
                            <i
                                class="festival-controls__search-icon festival-svg-icon festival-svg-icon--search"
                                aria-hidden="true"
                            ></i>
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
                            <i class="festival-svg-icon festival-svg-icon--reset" aria-hidden="true"></i>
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
                        <i class="festival-svg-icon festival-svg-icon--info" aria-hidden="true"></i>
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
                    <div class="festival-bento-box__footer-actions">
                        <button
                            type="button"
                            class="festival-bento-box__more-btn"
                            id="festival-more-btn"
                            aria-expanded="false"
                            aria-controls="festival-bento-grid"
                        >
                            <span id="festival-more-label">+ Xem thêm 24 sự kiện</span>
                            <img
                                src="./assets/icons/arrow-down.svg"
                                alt=""
                                aria-hidden="true"
                                class="festival-bento-box__more-arrow icon"
                            />
                        </button>

                        <button
                            type="button"
                            class="festival-bento-box__collapse-btn"
                            id="festival-collapse-btn"
                            aria-controls="festival-bento-grid"
                            hidden
                        >
                            <span>Thu gọn</span>
                        </button>
                    </div>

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

## footer.html (375 dòng)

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
                    class="footer__element-dot has-el-icon-hover"
                    data-quick-theme="metal"
                    aria-pressed="false"
                    title="Giao diện Mệnh Kim (Vàng kim)"
                >
                    <img
                        src="./assets/icons/metal.svg"
                        alt=""
                        aria-hidden="true"
                        class="footer__element-icon el-icon"
                        data-element="metal"
                        data-element-anim="hover"
                    />
                    <span>Kim</span>
                </button>
                <button
                    type="button"
                    class="footer__element-dot has-el-icon-hover"
                    data-quick-theme="wood"
                    aria-pressed="false"
                    title="Giao diện Mệnh Mộc (Xanh lục bảo)"
                >
                    <img
                        src="./assets/icons/wood.svg"
                        alt=""
                        aria-hidden="true"
                        class="footer__element-icon el-icon"
                        data-element="wood"
                        data-element-anim="hover"
                    />
                    <span>Mộc</span>
                </button>
                <button
                    type="button"
                    class="footer__element-dot has-el-icon-hover"
                    data-quick-theme="water"
                    aria-pressed="false"
                    title="Giao diện Mệnh Thủy (Xanh đại dương)"
                >
                    <img
                        src="./assets/icons/water.svg"
                        alt=""
                        aria-hidden="true"
                        class="footer__element-icon el-icon"
                        data-element="water"
                        data-element-anim="hover"
                    />
                    <span>Thủy</span>
                </button>
                <button
                    type="button"
                    class="footer__element-dot has-el-icon-hover"
                    data-quick-theme="fire"
                    aria-pressed="false"
                    title="Giao diện Mệnh Hỏa (Đỏ chu sa)"
                >
                    <img
                        src="./assets/icons/fire.svg"
                        alt=""
                        aria-hidden="true"
                        class="footer__element-icon el-icon"
                        data-element="fire"
                        data-element-anim="hover"
                    />
                    <span>Hỏa</span>
                </button>
                <button
                    type="button"
                    class="footer__element-dot has-el-icon-hover is-active"
                    data-quick-theme="earth"
                    aria-pressed="true"
                    title="Giao diện Mệnh Thổ (Cam đất)"
                >
                    <img
                        src="./assets/icons/earth.svg"
                        alt=""
                        aria-hidden="true"
                        class="footer__element-icon el-icon"
                        data-element="earth"
                        data-element-anim="hover"
                    />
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
                                    <img
                                        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='%23000'%3E%3Cpath d='M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z'/%3E%3C%2Fsvg%3E"
                                        alt=""
                                        aria-hidden="true"
                                        class="icon"
                                        style="width: 1.8rem; height: 1.8rem"
                                    />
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
                                    <img
                                        src="./assets/icons/global.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="icon"
                                        style="width: 1.8rem; height: 1.8rem"
                                    />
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
                            <a href="./utilities.html#divination/tarot" class="footer__link">Rút Bài Tarot (78 Lá)</a>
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
                            <a href="./utilities.html#datediff" class="footer__link">
                                Tính Khoảng Cách &amp; Cộng Ngày
                            </a>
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
            <img
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='18 15 12 9 6 15'/%3E%3C%2Fsvg%3E"
                alt=""
                aria-hidden="true"
                class="icon"
                style="width: 1.6rem; height: 1.6rem"
            />
        </button>
    </div>
</div>
```

## header.html (704 dòng)

```html
<!-- templates/header.html -->
<div class="header__container container">
    <div class="header__left">
        <div class="header__logo logo">
            <a href="./index.html" class="header__logo-link" aria-label="Lịch Phong Thủy - Trang chủ"
                title="Về trang chủ Lịch Phong Thủy">
                <img src="./assets/icons/logo.svg" alt="Lịch Phong Thủy - Trang chủ" class="header__logo-img" />
            </a>
        </div>

        <div class="header__widget">
            <button type="button" class="header__widget-btn" id="widget-trigger-btn"
                aria-label="Mở tiện ích đổi ngày Âm Dương nhanh" aria-haspopup="dialog" aria-expanded="false"
                aria-controls="converter-modal" title="Mở hộp thoại quy đổi ngày Âm ⇄ Dương">
                <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="header__widget-icon icon" />
                <span class="header__widget-label">Đổi Âm/Dương</span>
            </button>
        </div>
    </div>

    <div class="header__right">
        <div class="header__datetime-wrapper" id="header-datetime-pill" role="group"
            aria-label="Thời gian và thời tiết hiện tại">
            <div class="header__date-group">
                <img src="./assets/icons/calendar.svg" alt="" aria-hidden="true" class="header__date-icon icon" />
                <time datetime="2026-11-08" class="header__date-text" id="current-date">08/11/2026</time>
            </div>
            <div class="header__time-group">
                <img src="./assets/icons/clock.svg" alt="" aria-hidden="true" class="header__time-icon icon" />
                <time datetime="14:00:00" class="header__time-text" id="current-time">14:00:00</time>
            </div>

            <!-- Thời tiết & Cảnh báo UV / AQI / Mưa (Open-Meteo) -->
            <div class="header__weather-group" id="header-weather-root" data-severity="ok">
                <details class="header__weather-details js-header-dropdown" id="header-weather-dropdown">
                    <summary class="header__weather-summary" id="header-weather-trigger"
                        aria-label="Xem dự báo thời tiết, tia UV và chất lượng không khí" aria-expanded="false"
                        aria-controls="header-weather-popover" title="Dự báo thời tiết, UV &amp; AQI hôm nay">
                        <span class="header__weather-icon-wrap">
                            <img src="./assets/icons/weather/wx-partly-cloudy.svg" alt="" aria-hidden="true"
                                class="header__weather-icon" id="header-weather-icon" />
                            <span class="header__weather-dot" id="header-weather-dot" aria-hidden="true" hidden></span>
                        </span>
                        <span class="header__weather-temp" id="header-weather-temp">--°</span>
                    </summary>

                    <div class="header__weather-popover" id="header-weather-popover" role="region"
                        aria-label="Chi tiết thời tiết, tia UV và chất lượng không khí">
                        <header class="header__weather-head">
                            <div class="header__weather-place">
                                <strong class="header__weather-city" id="header-weather-city">TP. Hồ Chí Minh</strong>
                                <span class="header__weather-desc" id="header-weather-desc">Đang cập nhật thời
                                    tiết...</span>
                            </div>
                            <button type="button" class="header__weather-gps-btn" id="header-weather-gps-btn"
                                title="Định vị thời tiết tại vị trí hiện tại">
                                <span>Vị trí tôi</span>
                            </button>
                        </header>

                        <div class="header__weather-hero">
                            <div class="header__weather-hero-main">
                                <img src="./assets/icons/weather/wx-partly-cloudy.svg" alt="" aria-hidden="true"
                                    class="header__weather-hero-icon" id="header-weather-hero-icon" />
                                <div>
                                    <strong class="header__weather-hero-temp"
                                        id="header-weather-hero-temp">--°C</strong>
                                    <span class="header__weather-feels" id="header-weather-feels">Cảm nhận: --°C</span>
                                </div>
                            </div>
                            <span class="header__weather-status-pill" id="header-weather-status-pill">Đang tải</span>
                        </div>

                        <div class="header__weather-metrics">
                            <div class="header__weather-metric">
                                <span class="header__weather-metric-head">
                                    <img src="./assets/icons/weather/wx-metric-rain.svg" data-fallback="term-rain.svg"
                                        alt="" aria-hidden="true" class="header__weather-metric-icon" />
                                    <span>Khả năng mưa</span>
                                </span>
                                <strong id="header-weather-rain">--%</strong>
                            </div>
                            <div class="header__weather-metric">
                                <span class="header__weather-metric-head">
                                    <img src="./assets/icons/weather/wx-metric-uv.svg"
                                        data-fallback="term-summer-sun.svg" alt="" aria-hidden="true"
                                        class="header__weather-metric-icon" />
                                    <span>Chỉ số UV</span>
                                </span>
                                <strong id="header-weather-uv">--</strong>
                            </div>
                            <div class="header__weather-metric">
                                <span class="header__weather-metric-head">
                                    <img src="./assets/icons/weather/wx-metric-aqi.svg"
                                        data-fallback="term-autumn-cool.svg" alt="" aria-hidden="true"
                                        class="header__weather-metric-icon" />
                                    <span>AQI / PM2.5</span>
                                </span>
                                <strong id="header-weather-aqi">--</strong>
                            </div>
                            <div class="header__weather-metric">
                                <span class="header__weather-metric-head">
                                    <img src="./assets/icons/weather/wx-metric-wind.svg"
                                        data-fallback="term-autumn-wind.svg" alt="" aria-hidden="true"
                                        class="header__weather-metric-icon" />
                                    <span>Độ ẩm / Gió</span>
                                </span>
                                <strong id="header-weather-wind">--</strong>
                            </div>
                        </div>

                        <p class="header__weather-advice" id="header-weather-advice">
                            Đang lấy dữ liệu khí tượng và chất lượng không khí...
                        </p>

                        <div class="header__weather-picker">
                            <div class="header__weather-search">
                                <img src="./assets/icons/search.svg" alt="" aria-hidden="true"
                                    class="header__weather-search-icon" />
                                <label for="header-weather-search-input" class="clock-page__sr-only">
                                    Tìm kiếm thành phố trên toàn thế giới
                                </label>
                                <input type="search" id="header-weather-search-input"
                                    class="header__weather-search-input"
                                    placeholder="Tìm thành phố bất kỳ (VD: Huế, Tokyo, Paris)..." autocomplete="off"
                                    spellcheck="false" />
                                <ul class="header__weather-search-results" id="header-weather-search-results"
                                    role="listbox" aria-label="Gợi ý thành phố" hidden></ul>
                            </div>

                            <div class="segmented-control segmented-control--sm segmented-control--pill header__weather-region-tabs"
                                id="header-weather-region-tabs" role="tablist" aria-label="Chọn khu vực thành phố"
                                style="--seg-count: 2; --seg-index: 0">
                                <button type="button" role="tab" class="segmented-control__item is-active"
                                    data-wx-region="vn" aria-selected="true">
                                    <span>Việt Nam</span>
                                </button>
                                <button type="button" role="tab" class="segmented-control__item" data-wx-region="intl"
                                    aria-selected="false">
                                    <span>Quốc tế</span>
                                </button>
                            </div>

                            <div class="header__weather-cities" id="header-weather-cities" role="group"
                                aria-label="Chọn nhanh thành phố"></div>
                        </div>

                        <footer class="header__weather-foot">
                            <span id="header-weather-updated">Nguồn: Open-Meteo (CC BY 4.0)</span>
                            <button type="button" class="header__weather-refresh" id="header-weather-refresh-btn"
                                title="Làm mới dữ liệu thời tiết">
                                Làm mới &#8635;
                            </button>
                        </footer>
                    </div>
                </details>

                <!-- Tầng 3: Micro-toast cảnh báo chủ động (chỉ hiện 1 lần/phiên khi gặp mưa to, UV cao hoặc AQI xấu) -->
                <div class="header__weather-toast" id="header-weather-toast" role="status" aria-live="polite" hidden>
                    <button type="button" class="header__weather-toast-body" id="header-weather-toast-open">
                        <span class="header__weather-toast-dot" aria-hidden="true"></span>
                        <span class="header__weather-toast-text" id="header-weather-toast-text"></span>
                    </button>
                    <button type="button" class="header__weather-toast-close" id="header-weather-toast-close"
                        aria-label="Đóng thông báo thời tiết">
                        &#10005;
                    </button>
                </div>
            </div>
        </div>

        <!-- 0. Nút Tìm kiếm nhanh (Ctrl + K) -->
        <button type="button" class="header__search-btn" id="header-search-trigger"
            aria-label="Mở tìm kiếm nhanh (Ctrl + K)" aria-haspopup="dialog" aria-expanded="false"
            aria-controls="quick-search-modal" title="Tìm kiếm nhanh ngày, lễ Tết, tiết khí, tiện ích (Ctrl + K)">
            <img src="./assets/icons/search.svg" alt="Tìm kiếm nhanh lễ tết, tiết khí và tiện ích..." aria-hidden="true"
                class="header__search-icon icon" />
            <circle cx="11" cy="11" r="7.5"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <kbd class="header__search-kbd" aria-hidden="true">Ctrl K</kbd>
        </button>

        <!-- 1. Dropdown Ngôn ngữ -->
        <div class="header__lang-group">
            <details class="header__lang-details js-header-dropdown" id="header-lang-dropdown">
                <summary class="header__lang-summary" aria-label="Chọn ngôn ngữ, hiện tại là Tiếng Việt"
                    aria-expanded="false" aria-controls="header-lang-list" title="Chuyển đổi ngôn ngữ hiển thị">
                    <img src="./assets/icons/global.svg" alt="" aria-hidden="true" class="header__lang-icon icon" />
                    <span class="header__lang-current" id="header-lang-current">VN</span>
                    <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true"
                        class="header__lang-arrow icon" />
                </summary>
                <ul class="header__lang-list" id="header-lang-list" role="menu">
                    <li class="header__lang-item" role="none">
                        <a href="#!" role="menuitem" lang="vi" data-lang="vi" aria-current="true"
                            class="header__lang-link header__lang-link--active" title="Hiển thị Tiếng Việt">VN</a>
                    </li>
                    <li class="header__lang-item" role="none">
                        <a href="#!" role="menuitem" lang="en" data-lang="en" class="header__lang-link"
                            title="Switch to English">EN</a>
                    </li>
                    <li class="header__lang-item" role="none">
                        <a href="#!" role="menuitem" lang="ja" data-lang="ja" class="header__lang-link"
                            title="日本語に切り替え">JP</a>
                    </li>
                </ul>
            </details>
        </div>

        <!-- 2. Dropdown Theme Ngũ Hành -->
        <div class="header__theme-group">
            <details class="header__theme-details js-header-dropdown" id="header-theme-dropdown">
                <summary class="header__theme-summary" aria-label="Chọn giao diện Ngũ hành" aria-expanded="false"
                    aria-controls="header-theme-list" title="Đổi giao diện theo 5 bản mệnh Ngũ Hành">
                    <img src="./assets/icons/theme.svg" alt="" aria-hidden="true" class="header__theme-icon icon" />
                </summary>
                <ul class="header__theme-list" id="header-theme-list">
                    <li class="header__theme-item">
                        <button type="button" data-theme="earth" aria-pressed="true"
                            class="btn header__theme-btn has-el-icon-hover is-active" title="Giao diện Mệnh Thổ">
                            <img src="./assets/icons/earth.svg" alt="" aria-hidden="true"
                                class="header__theme-icon el-icon" data-element="earth" data-element-anim="hover" />
                            <span>Thổ</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button type="button" data-theme="fire" aria-pressed="false"
                            class="btn header__theme-btn has-el-icon-hover" title="Giao diện Mệnh Hỏa">
                            <img src="./assets/icons/fire.svg" alt="" aria-hidden="true"
                                class="header__theme-icon el-icon" data-element="fire" data-element-anim="hover" />
                            <span>Hoả</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button type="button" data-theme="metal" aria-pressed="false"
                            class="btn header__theme-btn has-el-icon-hover" title="Giao diện Mệnh Kim">
                            <img src="./assets/icons/metal.svg" alt="" aria-hidden="true"
                                class="header__theme-icon el-icon" data-element="metal" data-element-anim="hover" />
                            <span>Kim</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button type="button" data-theme="water" aria-pressed="false"
                            class="btn header__theme-btn has-el-icon-hover" title="Giao diện Mệnh Thủy">
                            <img src="./assets/icons/water.svg" alt="" aria-hidden="true"
                                class="header__theme-icon el-icon" data-element="water" data-element-anim="hover" />
                            <span>Thuỷ</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button type="button" data-theme="wood" aria-pressed="false"
                            class="btn header__theme-btn has-el-icon-hover" title="Giao diện Mệnh Mộc">
                            <img src="./assets/icons/wood.svg" alt="" aria-hidden="true"
                                class="header__theme-icon el-icon" data-element="wood" data-element-anim="hover" />
                            <span>Mộc</span>
                        </button>
                    </li>
                </ul>
            </details>
        </div>

        <!-- 3. Chuông Thông Báo Thời Vận, Ăn Chay & Nhắc Trước (T-1 / T-0) -->
        <div class="header__notif-group" id="header-notif-root" data-has-unread="false">
            <details class="header__notif-details js-header-dropdown" id="header-notif-dropdown">
                <summary class="header__notif-summary" id="header-notif-trigger"
                    aria-label="Thông báo thời vận và lịch ăn chay" aria-controls="header-notif-popover"
                    title="Nhắc nhở Bản mệnh, Giờ tốt xấu &amp; Lịch ăn chay">
                    <svg class="header__notif-icon" width="20" height="20" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                        aria-hidden="true">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                    </svg>
                    <span class="header__notif-badge" id="header-notif-badge" hidden>0</span>
                </summary>

                <div class="header__notif-popover" id="header-notif-popover" role="region"
                    aria-label="Danh sách nhắc nhở bản mệnh và ăn chay">
                    <header class="header__notif-head">
                        <div class="header__notif-title-wrap">
                            <strong class="header__notif-title">Trợ lý Bản mệnh</strong>
                            <span class="header__notif-sub" id="header-notif-summary-text">
                                Hôm nay &amp; Nhắc trước ngày mai
                            </span>
                        </div>
                        <a href="./profile.html#vegan" class="header__notif-settings"
                            title="Tùy chỉnh lịch ăn chay và mốc giờ nhắc">
                            Cài đặt
                        </a>
                    </header>

                    <ul class="header__notif-list" id="header-notif-list" aria-live="polite">
                        <li class="header__notif-empty">Đang đồng bộ thời vận &amp; lịch ăn chay...</li>
                    </ul>

                    <footer class="header__notif-foot" id="header-notif-foot">
                        <div class="header__notif-actions">
                            <button type="button" class="header__notif-action-btn" data-notif-action="snooze-30"
                                title="Hoãn thông báo 30 phút">
                                Hoãn 30p
                            </button>
                            <button type="button" class="header__notif-action-btn header__notif-action-btn--primary"
                                data-notif-action="mark-done" title="Đánh dấu đã ghi nhớ hôm nay">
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
                <a href="./sign-up.html" class="btn header__auth-register" data-auth-link="signup"
                    title="Tạo tài khoản mới miễn phí">
                    Đăng ký
                </a>
                <a href="./sign-in.html" class="btn btn--login header__auth-btn" data-auth-link="signin"
                    title="Đăng nhập vào tài khoản Lịch Phong Thủy">
                    Đăng nhập
                </a>
            </div>

            <!-- 3B. Trạng thái ĐÃ đăng nhập + Toggle Profile Dropdown (ẩn bằng hidden khi ở chế độ khách) -->
            <details class="header__profile-details js-header-dropdown" id="header-auth-profile" itemscope
                itemtype="https://schema.org/Person" hidden>
                <summary class="header__profile-summary" id="header-profile-trigger"
                    aria-label="Mở menu tài khoản cá nhân" aria-expanded="false" aria-controls="header-profile-popover"
                    title="Tài khoản cá nhân &amp; Cài đặt bản mệnh">
                    <span class="header__profile-avatar" id="header-profile-avatar" aria-hidden="true">TV</span>
                    <span class="header__profile-meta d-md-none">
                        <strong class="header__profile-name" id="header-profile-name" itemprop="name">Thành
                            viên</strong>
                        <small class="header__profile-element" id="header-profile-element">Hành Thổ</small>
                    </span>
                    <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true"
                        class="header__profile-arrow icon" />
                </summary>

                <div class="header__profile-popover" id="header-profile-popover" role="region"
                    aria-label="Bảng điều khiển tài khoản cá nhân">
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
                            <a href="./profile.html" role="menuitem" class="header__profile-link"
                                title="Quản lý thông tin tài khoản, người thân và mật khẩu">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="12" cy="7" r="4"></circle>
                                </svg>
                                <span>Hồ sơ &amp; Bản mệnh của tôi</span>
                            </a>
                        </li>
                        <li role="none">
                            <a href="./profile.html#family" role="menuitem" class="header__profile-link"
                                title="Quản lý danh sách ngày sinh người thân">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="9" cy="7" r="4"></circle>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                </svg>
                                <span>Danh sách Người thân</span>
                            </a>
                        </li>
                        <li role="none">
                            <a href="./bazi.html" role="menuitem" class="header__profile-link"
                                id="header-profile-bazi-link" title="Mở nhanh Lá số Bát Tự theo ngày sinh đã lưu">
                                <img src="./assets/icons/ying-yang-2.svg" alt="" aria-hidden="true" class="icon" />
                                <span>Lá số Bát Tự của tôi</span>
                            </a>
                        </li>
                        <li role="none">
                            <button type="button" role="menuitem" class="header__profile-link"
                                data-auth-action="open-converter" aria-controls="converter-modal"
                                title="Mở nhanh hộp thoại Đổi ngày Âm Dương">
                                <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="icon" />
                                <span>Đổi Ngày Âm &#8644; Dương</span>
                            </button>
                        </li>
                    </ul>

                    <div class="header__profile-foot">
                        <button type="button" class="header__profile-logout" data-auth-action="logout"
                            title="Đăng xuất khỏi phiên làm việc hiện tại">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
        <button type="button" class="header__burger" id="burger-btn" aria-label="Mở danh mục Xem Ngày Tốt"
            aria-expanded="false" aria-controls="calendar-sidebar" title="Mở menu điều hướng">
            <span class="header__burger-bar" aria-hidden="true"></span>
            <span class="header__burger-bar" aria-hidden="true"></span>
            <span class="header__burger-bar" aria-hidden="true"></span>
        </button>
    </div>
</div>

<!-- ==================== MODAL BENTO ĐỔI NGÀY ÂM - DƯƠNG (GIỮ NGUYÊN ĐẦY ĐỦ + ĐÃ VÁ A11Y) ==================== -->
<div class="converter-modal" id="converter-modal" role="dialog" aria-modal="true"
    aria-labelledby="converter-modal-title" hidden>
    <div class="converter-modal__backdrop" id="converter-modal-backdrop" aria-hidden="true"></div>

    <div class="converter-modal__dialog" role="document">
        <header class="converter-modal__header">
            <div class="converter-modal__title-wrap">
                <span class="converter-modal__badge">
                    <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true"
                        class="converter-modal__badge-icon" />
                    <span>Tiện ích Vạn Niên</span>
                </span>
                <h2 class="converter-modal__title" id="converter-modal-title">Đổi Ngày Âm &#8644; Dương</h2>
            </div>

            <div class="converter-modal__tabs" role="tablist" aria-label="Chọn chiều quy đổi lịch">
                <button type="button" role="tab" aria-selected="true" class="converter-modal__tab is-active"
                    data-convert-mode="solar2lunar" id="tab-solar2lunar">
                    Dương lịch &#8594; Âm lịch
                </button>
                <button type="button" role="tab" aria-selected="false" class="converter-modal__tab"
                    data-convert-mode="lunar2solar" id="tab-lunar2solar">
                    Âm lịch &#8594; Dương lịch
                </button>
            </div>

            <button type="button" class="converter-modal__close-btn" id="converter-modal-close"
                aria-label="Đóng hộp thoại đổi ngày" title="Đóng (Esc)">
                &#10005;
            </button>
        </header>

        <div class="converter-modal__control-bar">
            <div class="converter-modal__pickers">
                <div class="converter-modal__field">
                    <span class="converter-modal__label" id="conv-day-label">Ngày Dương</span>
                    <details class="converter-modal__dropdown js-cal-dropdown" id="conv-day-dropdown">
                        <summary class="converter-modal__summary" aria-label="Chọn ngày" aria-expanded="false"
                            aria-controls="conv-day-list">
                            <span class="converter-modal__summary-main">
                                <img src="./assets/icons/calendar.svg" alt="" aria-hidden="true"
                                    class="converter-modal__summary-icon icon" />
                                <span id="conv-day-text">Ngày 07</span>
                            </span>
                            <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true"
                                class="converter-modal__arrow icon" />
                        </summary>
                        <div class="converter-modal__popover converter-modal__popover--day">
                            <div class="converter-modal__popover-head">Chọn ngày trong tháng</div>
                            <ul class="converter-modal__grid-options converter-modal__grid-options--days"
                                id="conv-day-list" role="listbox"></ul>
                        </div>
                    </details>
                </div>

                <div class="converter-modal__field">
                    <span class="converter-modal__label" id="conv-month-label">Tháng Dương</span>
                    <details class="converter-modal__dropdown js-cal-dropdown" id="conv-month-dropdown">
                        <summary class="converter-modal__summary" aria-label="Chọn tháng" aria-expanded="false"
                            aria-controls="conv-month-list">
                            <span class="converter-modal__summary-main">
                                <img src="./assets/icons/calendarCheck.svg" alt="" aria-hidden="true"
                                    class="converter-modal__summary-icon icon" />
                                <span id="conv-month-text">Tháng 11</span>
                            </span>
                            <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true"
                                class="converter-modal__arrow icon" />
                        </summary>
                        <div class="converter-modal__popover converter-modal__popover--month">
                            <div class="converter-modal__popover-head">Chọn tháng (1 - 12)</div>
                            <ul class="converter-modal__grid-options converter-modal__grid-options--months"
                                id="conv-month-list" role="listbox"></ul>
                        </div>
                    </details>
                </div>

                <div class="converter-modal__field">
                    <span class="converter-modal__label" id="conv-year-label">Năm tra cứu</span>
                    <details class="converter-modal__dropdown js-cal-dropdown" id="conv-year-dropdown">
                        <summary class="converter-modal__summary" aria-label="Chọn năm" aria-expanded="false"
                            aria-controls="conv-year-list">
                            <span class="converter-modal__summary-main">
                                <img src="./assets/icons/clock.svg" alt="" aria-hidden="true"
                                    class="converter-modal__summary-icon icon" />
                                <span id="conv-year-text">Năm 2026</span>
                            </span>
                            <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true"
                                class="converter-modal__arrow icon" />
                        </summary>
                        <div class="converter-modal__popover converter-modal__popover--year">
                            <div class="converter-modal__year-nav">
                                <button type="button" class="converter-modal__year-step" id="conv-year-prev-range"
                                    aria-label="Lùi 12 năm" title="Lùi 12 năm">
                                    &#10094;
                                </button>
                                <span class="converter-modal__year-range-label" id="conv-year-range-label">2020 -
                                    2031</span>
                                <button type="button" class="converter-modal__year-step" id="conv-year-next-range"
                                    aria-label="Tiến 12 năm" title="Tiến 12 năm">
                                    &#10095;
                                </button>
                            </div>
                            <ul class="converter-modal__grid-options converter-modal__grid-options--years"
                                id="conv-year-list" role="listbox"></ul>
                        </div>
                    </details>
                </div>

                <div class="converter-modal__field" id="conv-leap-field">
                    <span class="converter-modal__label" id="conv-leap-label">Chế độ tháng Âm</span>
                    <button type="button" class="converter-modal__leap-toggle is-disabled" id="conv-leap-toggle-btn"
                        aria-pressed="false" title="Chỉ dùng khi đổi từ Âm lịch sang Dương lịch">
                        <input type="checkbox" id="conv-leap-checkbox" class="converter-modal__checkbox" tabindex="-1"
                            aria-hidden="true" />
                        <span class="converter-modal__leap-text" id="conv-leap-status-text">Tự động (Tháng
                            thường)</span>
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
                    <span class="converter-modal__date-sub" id="conv-res-solar-full">Tháng Mười Một (November) • Năm
                        2026</span>
                    <img src="./assets/icons/calendar.svg" alt="" aria-hidden="true"
                        class="converter-modal__date-watermark" />
                </article>

                <button type="button" class="converter-modal__swap-btn" id="conv-swap-direction-btn"
                    title="Đảo chiều quy đổi Âm ⇄ Dương" aria-label="Đảo chiều quy đổi Âm Dương">
                    &#8644;
                </button>

                <article class="converter-modal__date-card converter-modal__date-card--lunar">
                    <div class="converter-modal__date-top">
                        <span class="converter-modal__date-tag" id="conv-res-lunar-tag">Âm lịch • Tháng Đủ</span>
                        <span class="converter-modal__date-badge converter-modal__date-badge--primary"
                            id="conv-res-year-canchi">Năm Bính Ngọ</span>
                    </div>
                    <strong class="converter-modal__date-num" id="conv-res-lunar">29/09/2026</strong>
                    <span class="converter-modal__date-sub" id="conv-res-year-napam">Mệnh năm: Thiên Hà Thủy</span>
                    <img src="./assets/icons/zodiac/horse.svg" alt="" aria-hidden="true"
                        class="converter-modal__date-zodiac" id="conv-res-year-zodiac" />
                </article>
            </div>

            <div class="converter-modal__stats-grid">
                <article class="converter-modal__stat-card">
                    <div class="converter-modal__stat-icon-box">
                        <img src="./assets/icons/zodiac/rooster.svg" alt="" aria-hidden="true"
                            class="converter-modal__stat-zodiac" id="conv-icon-day-zodiac" />
                    </div>
                    <div class="converter-modal__stat-content">
                        <span class="converter-modal__stat-label">Can chi ngày</span>
                        <strong class="converter-modal__stat-value" id="conv-res-day-canchi">Ất Dậu</strong>
                        <span class="converter-modal__stat-sub" id="conv-res-day-status-sub">Ngày Hoàng Đạo</span>
                    </div>
                    <img src="./assets/icons/zodiac/rooster.svg" alt="" aria-hidden="true"
                        class="converter-modal__stat-bg-zodiac" id="conv-bg-day-zodiac" />
                </article>

                <article class="converter-modal__stat-card">
                    <div class="converter-modal__stat-icon-box">
                        <img src="./assets/icons/zodiac/dog.svg" alt="" aria-hidden="true"
                            class="converter-modal__stat-zodiac" id="conv-icon-month-zodiac" />
                    </div>
                    <div class="converter-modal__stat-content">
                        <span class="converter-modal__stat-label">Can chi tháng</span>
                        <strong class="converter-modal__stat-value" id="conv-res-month-canchi">Mậu Tuất</strong>
                        <span class="converter-modal__stat-sub" id="conv-res-month-lunar-sub">Tháng Chín (Đủ)</span>
                    </div>
                    <img src="./assets/icons/zodiac/dog.svg" alt="" aria-hidden="true"
                        class="converter-modal__stat-bg-zodiac" id="conv-bg-month-zodiac" />
                </article>

                <article class="converter-modal__stat-card">
                    <div class="converter-modal__stat-icon-box converter-modal__stat-icon-box--element">
                        <img src="./assets/icons/water.svg" alt="" aria-hidden="true"
                            class="converter-modal__stat-element-icon" id="conv-icon-element" />
                    </div>
                    <div class="converter-modal__stat-content">
                        <span class="converter-modal__stat-label">Mệnh ngày (Nạp âm)</span>
                        <strong class="converter-modal__stat-value" id="conv-res-napam">Tuyền Trung Thủy</strong>
                        <span class="converter-modal__stat-sub" id="conv-res-element-sub">Hành Thủy • Linh hoạt</span>
                    </div>
                </article>

                <article class="converter-modal__stat-card">
                    <div class="converter-modal__stat-icon-box">
                        <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true"
                            class="converter-modal__stat-element-icon" />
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

<!-- ==================== MODAL TÌM KIẾM NHANH (CTRL + K) ==================== -->
<div class="quick-search" id="quick-search-modal" role="dialog" aria-modal="true" aria-labelledby="quick-search-label"
    hidden>
    <div class="quick-search__backdrop" id="quick-search-backdrop" aria-hidden="true"></div>

    <div class="quick-search__dialog" role="document">
        <div class="quick-search__bar">
            <label for="quick-search-input" id="quick-search-label" class="clock-page__sr-only">
                Tìm kiếm nhanh ngày, năm, tiết khí, lễ Tết và tiện ích
            </label>
            <img src="./assets/icons/search.svg" alt="" aria-hidden="true" class="quick-search__bar-icon" />
            <input type="search" id="quick-search-input" class="quick-search__input"
                placeholder="Gõ ngày (VD: 15/08/2026), năm (2027), tiết khí, Bát Tự, lễ Tết..." autocomplete="off"
                spellcheck="false" />
            <button type="button" class="quick-search__close" id="quick-search-close"
                aria-label="Đóng hộp tìm kiếm nhanh" title="Đóng (Esc)">
                Esc
            </button>
        </div>

        <div class="quick-search__body">
            <ul class="quick-search__list" id="quick-search-results" role="listbox" aria-label="Kết quả tìm kiếm nhanh">
            </ul>
        </div>

        <footer class="quick-search__foot">
            <span class="quick-search__hint"><kbd>&#8593;</kbd><kbd>&#8595;</kbd> Di chuyển</span>
            <span class="quick-search__hint"><kbd>Enter</kbd> Mở nhanh</span>
            <span class="quick-search__hint"><kbd>Esc</kbd> Đóng</span>
        </footer>
    </div>
</div>
```

## sidebar.html (86 dòng)

```html
<!-- templates/sidebar.html -->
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
