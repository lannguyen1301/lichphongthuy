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
