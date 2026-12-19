<!-- templates/week-calendar.html -->
<section class="week-cal" id="week-cal-app" aria-label="Lịch tuần phong thủy" data-week-number="" data-week-start=""
    data-week-end="" data-active-date="">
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
                Tuần từ <time datetime="2026-12-14" id="week-start-text">--/--/----</time> đến
                <time datetime="2026-12-14" id="week-end-text">--/--/----</time>
            </h1>
        </div>

        <div class="week-cal__toolbar" role="group" aria-label="Điều hướng chuyển tuần">
            <button type="button" class="week-cal__nav-btn" id="week-prev-btn" data-week-step="-1"
                aria-label="Xem tuần trước" title="Chuyển về tuần trước">
                <span aria-hidden="true"><i class="ui-ico ui-ico--chev-left" aria-hidden="true"></i></span>
                <span>Tuần trước</span>
            </button>

            <div class="week-cal__toolbar-center">
                <strong class="week-cal__range-label" id="week-range-short" aria-live="polite">
                    Thứ Hai, --/-- – Chủ Nhật, --/--
                </strong>
                <button type="button" class="btn week-cal__today-btn" id="week-today-btn"
                    title="Quay về tuần hiện tại và chọn ngày hôm nay">
                    Hôm nay
                </button>
            </div>

            <button type="button" class="week-cal__nav-btn" id="week-next-btn" data-week-step="1"
                aria-label="Xem tuần sau" title="Chuyển sang tuần tiếp theo">
                <span>Tuần sau</span>
                <span aria-hidden="true"><i class="ui-ico ui-ico--chev-right" aria-hidden="true"></i></span>
            </button>
        </div>
    </header>

    <!-- ==================== TẦNG 1: THẺ TIÊU ĐIỂM (TRÁI) & LƯỚI 7 NGÀY (PHẢI) ==================== -->
    <div class="week-cal__body">
        <!-- CỘT TRÁI: THẺ DETAIL FLAT UI (ĐỒNG BỘ GIỜ HOÀNG/HẮC ĐẠO + TOOLTIP + MODAL TIẾT KHÍ & TRỰC) -->
        <article class="week-cal__hero" id="week-hero-card" aria-label="Chi tiết ngày đang chọn trong tuần">
            <!-- Lớp nền riêng khóa bo góc cho watermark con giáp (để thẻ ngoài overflow: visible không cắt Tooltip) -->
            <span class="week-cal__hero-bg" aria-hidden="true">
                <img src="./assets/icons/zodiac/dragon.svg" alt="" class="week-cal__hero-zodiac" id="hero-zodiac-img" />
            </span>

            <!-- Nhóm 1: Badges trạng thái + Số Ngày Lớn + Âm lịch + 2 Nút Modal Tiết khí & Trực -->
            <div class="week-cal__hero-top">
                <div class="week-cal__hero-badges">
                    <span class="week-cal__hero-pill" id="hero-day-tag">Đang chọn</span>
                    <span class="week-cal__hero-fortune" id="hero-day-fortune" data-fortune="normal"
                        title="Trạng thái cát hung của ngày">
                        <i class="week-cal__badge-dot week-cal__badge-dot--light" aria-hidden="true"></i>
                        <span id="hero-day-fortune-text">Ngày Bình Thường</span>
                    </span>
                </div>

                <div class="week-cal__hero-date">
                    <time datetime="2026-12-14" class="week-cal__hero-solar" id="hero-solar-display">--/--</time>
                    <strong class="week-cal__hero-weekday" id="hero-weekday-display">---</strong>
                </div>

                <p class="week-cal__hero-lunar" id="hero-lunar-display">
                    Ngày --/-- Âm lịch • <strong>--</strong> (--)
                </p>

                <!-- 2 Nút mở Modal giải nghĩa Tiết khí & Trực -->
                <div class="week-cal__hero-meta-pills" aria-label="Tiết khí và Trực trong ngày (bấm để xem giải thích)">
                    <button type="button" class="week-cal__hero-meta-badge week-cal__hero-meta-badge--btn"
                        id="hero-term-badge" data-week-modal="solarterm" aria-haspopup="dialog"
                        aria-controls="week-term-modal"
                        title="Bấm xem giải nghĩa Tiết khí, thời gian bắt đầu – kết thúc và lời khuyên">
                        <i class="week-cal__badge-dot week-cal__badge-dot--light" aria-hidden="true"></i>
                        <span>Tiết khí: <strong id="hero-term-val">--</strong></span>
                        <span class="week-cal__meta-ext" aria-hidden="true"><i class="ui-ico ui-ico--arrow-up-right"
                                aria-hidden="true"></i></span>
                    </button>

                    <button type="button" class="week-cal__hero-meta-badge week-cal__hero-meta-badge--btn"
                        id="hero-truc-badge" data-week-modal="truc" aria-haspopup="dialog"
                        aria-controls="week-term-modal" title="Bấm xem giải nghĩa Thập Nhị Kiến Trừ (Trực của ngày)">
                        <i class="week-cal__badge-dot week-cal__badge-dot--light" aria-hidden="true"></i>
                        <span>Trực: <strong id="hero-truc-val">--</strong></span>
                        <span class="week-cal__meta-ext" aria-hidden="true"><i class="ui-ico ui-ico--arrow-up-right"
                                aria-hidden="true"></i></span>
                    </button>
                </div>

                <p class="week-cal__hero-subline" id="hero-direction-line">Tài Thần: -- • Hỷ Thần: -- • Xung: --</p>
            </div>

            <!-- Nhóm 2: Giờ Hoàng Đạo (Tốt) & Giờ Hắc Đạo (Xấu) đồng bộ 100% Tooltip & Modal với trang day.html -->
            <div class="week-cal__hero-hours" aria-label="Khung giờ Hoàng Đạo và Hắc Đạo trong ngày">
                <div class="week-cal__dao-box week-cal__dao-box--good">
                    <div class="week-cal__dao-head">
                        <div class="week-cal__dao-title">
                            <img src="./assets/icons/fengshui/hoang-dao.svg" alt="" aria-hidden="true"
                                class="week-cal__dao-icon week-cal__dao-icon--sun" />
                            <h2>Giờ Hoàng Đạo (Tốt)</h2>
                        </div>
                        <button type="button" class="week-cal__dao-help has-bento-tooltip" data-week-modal="dao-good"
                            aria-haspopup="dialog" aria-controls="week-term-modal"
                            aria-label="Giải thích ý nghĩa 6 Giờ Hoàng Đạo">
                            <span>?</span>
                            <span class="bento-tooltip" role="tooltip">
                                <strong class="bento-tooltip__title">✦ Giờ Hoàng Đạo tốt cho ai?</strong>
                                <span class="bento-tooltip__desc">
                                    Đây là khung giờ cát lành chung theo Thiên thời trong ngày. Tuy nhiên, người có tuổi
                                    Lục Xung với Địa Chi giờ đó vẫn nên thận trọng khi làm việc đại sự. Rê chuột vào
                                    từng giờ bên dưới để xem tuổi hợp &amp; tuổi xung cụ thể.
                                </span>
                                <span class="bento-tooltip__tag">Bấm để mở giải thích chi tiết <i
                                        class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i></span>
                            </span>
                        </button>
                    </div>
                    <div class="week-cal__dao-grid" id="hero-good-hours-grid"></div>
                </div>

                <div class="week-cal__dao-box week-cal__dao-box--bad">
                    <div class="week-cal__dao-head">
                        <div class="week-cal__dao-title">
                            <img src="./assets/icons/fengshui/hac-dao.svg" alt="" aria-hidden="true"
                                class="week-cal__dao-icon week-cal__dao-icon--moon" />
                            <h2>Giờ Hắc Đạo (Xấu)</h2>
                        </div>
                        <button type="button" class="week-cal__dao-help has-bento-tooltip" data-week-modal="dao-bad"
                            aria-haspopup="dialog" aria-controls="week-term-modal"
                            aria-label="Giải thích ý nghĩa 6 Giờ Hắc Đạo">
                            <span>?</span>
                            <span class="bento-tooltip" role="tooltip">
                                <strong class="bento-tooltip__title">✦ Giờ Hắc Đạo cần lưu ý gì?</strong>
                                <span class="bento-tooltip__desc">
                                    Đây là 6 khung giờ có hung tinh trực chiếu theo Thiên thời, nên hạn chế khởi công
                                    lớn hoặc ký kết gấp. Tuy nhiên, người có tuổi Tam Hợp / Lục Hợp với Địa Chi giờ vẫn
                                    có thể xử lý công việc thường ngày nhẹ nhàng.
                                </span>
                                <span class="bento-tooltip__tag">Bấm để mở giải thích chi tiết <i
                                        class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i></span>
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
                        <span class="fengshui-actions__icon" aria-hidden="true"><i class="ui-ico ui-ico--check"
                                aria-hidden="true"></i></span>
                    </div>
                    <ul class="fengshui-actions__list" id="hero-do-list" aria-label="Danh sách việc nên làm"></ul>
                </div>

                <div class="fengshui-actions__box fengshui-actions__box--dont week-cal__flat-action">
                    <div class="fengshui-actions__header">
                        <h3 class="fengshui-actions__badge">Việc nên tránh</h3>
                        <span class="fengshui-actions__icon" aria-hidden="true"><i class="ui-ico ui-ico--close"
                                aria-hidden="true"></i></span>
                    </div>
                    <ul class="fengshui-actions__list" id="hero-dont-list" aria-label="Danh sách việc nên tránh"></ul>
                </div>
            </div>

            <!-- Nhóm 4: Footer liên kết sang Lịch Bloc & Chi tiết ngày -->
            <footer class="week-cal__hero-footer">
                <div class="week-cal__hero-links">
                    <a href="./index.html" class="week-cal__hero-link" id="hero-detail-link"
                        title="Mở Tờ Lịch Bloc của ngày này">
                        <span>Xem trên Lịch Bloc</span>
                        <span aria-hidden="true"><i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i></span>
                    </a>

                    <a href="./day.html" class="week-cal__hero-link week-cal__hero-link--ghost" id="hero-day-page-link"
                        title="Mở trang phân tích Chi Tiết Ngày đầy đủ 12 canh giờ">
                        <span>Chi tiết ngày</span>
                        <span aria-hidden="true"><i class="ui-ico ui-ico--arrow-up-right" aria-hidden="true"></i></span>
                    </a>
                </div>
            </footer>
        </article>

        <!-- CỘT PHẢI: LƯỚI 2 CỘT 7 NGÀY TRONG TUẦN (RENDER ĐỘNG 100%) -->
        <div class="week-cal__grid" id="week-days-grid" role="group"
            aria-label="Danh sách 7 ngày trong tuần (Dùng phím mũi tên để di chuyển)"></div>
    </div>

    <!-- THANH LEGEND LỌC NHANH CƠ BẢN -->
    <footer class="week-cal__footer" aria-label="Bộ lọc nhanh và ghi chú lịch tuần">
        <div class="month-cal__legend week-cal__legend" role="group" aria-label="Lọc nhanh ngày trong tuần">
            <button type="button" class="month-cal__legend-pill week-cal__legend-badge week-cal__legend-badge--good"
                data-filter="good" aria-pressed="false" title="Làm sáng các ngày Hoàng Đạo trong tuần">
                <i class="week-cal__badge-dot week-cal__badge-dot--good" aria-hidden="true"></i>
                <span>Hoàng Đạo</span>
            </button>
            <button type="button" class="month-cal__legend-pill week-cal__legend-badge week-cal__legend-badge--bad"
                data-filter="bad" aria-pressed="false" title="Làm sáng các ngày Hắc Đạo trong tuần">
                <i class="week-cal__badge-dot week-cal__badge-dot--bad" aria-hidden="true"></i>
                <span>Hắc Đạo</span>
            </button>
            <button type="button" class="month-cal__legend-pill week-cal__legend-badge week-cal__legend-badge--today"
                data-filter="today" aria-pressed="false" title="Làm sáng ngày Hôm Nay">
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
                    Bỏ lọc <i class="ui-ico ui-ico--close" aria-hidden="true"></i>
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
                    <span class="week-summary-card__bar-seg week-summary-card__bar-seg--normal"
                        id="week-bar-normal"></span>
                    <span class="week-summary-card__bar-seg week-summary-card__bar-seg--bad" id="week-bar-bad"></span>
                </div>
                <p class="week-summary-card__desc" id="week-stat-breakdown">Đang tổng hợp dữ liệu 7 ngày...</p>
            </article>

            <!-- Ô 2: Ngày Vượng nhất tuần (Bấm nhảy thẳng tới ngày đó) -->
            <button type="button" class="week-summary-card week-summary-card--best" id="week-best-day-btn"
                title="Bấm để chọn ngay Ngày Vượng Nhất Tuần trên lưới lịch">
                <span class="week-summary-card__eyebrow" id="week-best-eyebrow">✦ Ngày vượng khí nhất tuần</span>
                <strong class="week-summary-card__headline" id="week-best-day-title">---</strong>
                <p class="week-summary-card__desc" id="week-best-day-reason">Đang chấm điểm cát khí...</p>
                <span class="week-summary-card__cta">Chuyển tới ngày này <i class="ui-ico ui-ico--arrow-right"
                        aria-hidden="true"></i></span>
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

        <div class="week-pulse__chart" id="week-pulse-chart" role="group" aria-label="Biểu đồ cột điểm cát khí 7 ngày">
        </div>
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
                <select id="week-task-day-select" class="week-agenda__select"
                    aria-label="Chọn ngày gắn nhắc việc"></select>

                <label for="week-task-input" class="clock-page__sr-only">Nội dung nhắc việc</label>
                <input type="text" id="week-task-input" class="week-agenda__input" maxlength="120"
                    placeholder="VD: Ký hợp đồng giờ Thìn, cúng Rằm, họp đối tác..." required />

                <button type="submit" class="week-agenda__submit-btn">+ Thêm</button>
            </form>

            <ul class="week-agenda__tasks" id="week-tasks-list" aria-label="Danh sách nhắc việc trong tuần"></ul>
        </article>
    </section>

    <!-- ==================== MODAL GIẢI NGHĨA TIẾT KHÍ / TRỰC / GIỜ HOÀNG-HẮC ĐẠO ==================== -->
    <div class="day-term-modal" id="week-term-modal" role="dialog" aria-modal="true"
        aria-labelledby="week-term-modal-title" hidden>
        <div class="day-term-modal__backdrop" id="week-term-modal-backdrop" aria-hidden="true"></div>

        <div class="day-term-modal__dialog" role="document">
            <header class="day-term-modal__header">
                <div class="day-term-modal__title-group">
                    <span class="day-term-modal__category" id="week-term-modal-category">Giải Nghĩa Phong Thủy</span>
                    <h3 class="day-term-modal__title" id="week-term-modal-title">---</h3>
                </div>

                <button type="button" class="day-term-modal__close" id="week-term-modal-close"
                    aria-label="Đóng hộp thoại giải nghĩa" title="Đóng (Esc)">
                    <i class="ui-ico ui-ico--close" aria-hidden="true"></i>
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
                    <span aria-hidden="true"><i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i></span>
                </a>
            </footer>
        </div>
    </div>
</section>