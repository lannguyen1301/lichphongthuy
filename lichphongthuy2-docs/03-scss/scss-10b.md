### \_festival-calendar.scss (2200 dòng)

<!-- (phần 2/2 ) -->

```scss
// ==========================================================================
// CỘT PHẢI (DƯỚI): KHUNG LƯỚI BENTO SỰ KIỆN (KHÔNG CẮT SCROLLBAR NỘI BỘ)
// ==========================================================================
.festival-bento-box {
    @extend %bentoCard;
    @extend %flexColumn;
    gap: 1.6rem;
    padding: 2.2rem 2.4rem;
    border-radius: 2.6rem;
    box-shadow: 0 0.8rem 2.4rem var(--shadow-color);

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 2rem;
    }

    &__bar {
        @extend %flexBetween;
        padding-bottom: 1rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__hint {
        @extend %flexItemCenter;
        gap: 0.65rem;
        font-size: 1.28rem;
        font-weight: 600;
        color: var(--text-muted);

        svg {
            color: var(--primary-color);
        }
    }

    &__empty {
        padding: 3.2rem 2rem;
        text-align: center;
        background-color: var(--bg-surface);
        border: 1px dashed var(--border-color);
        border-radius: 2rem;
    }

    &__empty-text {
        font-size: 1.45rem;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__footer {
        @extend %flexColumn;
        align-items: center;
        gap: 1.2rem;
        padding-top: 0.4rem;
    }

    &__more-btn {
        @extend %inlineFlexCenter;
        gap: 0.8rem;
        width: 100%;
        max-width: 46rem;
        height: 4.4rem;
        padding: 0 2.2rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 99.9rem;
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--text-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            transform: translateY(-2px);
            box-shadow: 0 0.8rem 2rem var(--shadow-color);

            .festival-bento-box__more-arrow {
                filter: brightness(0) invert(1);
            }
        }

        &[aria-expanded="true"] .festival-bento-box__more-arrow {
            transform: rotate(180deg);
        }
    }

    &__more-arrow {
        width: 1.6rem;
        height: 1.6rem;
        transition: transform 0.25s ease;
    }

    &__subnote {
        @extend %flexBetween;
        flex-wrap: wrap;
        width: 100%;
        gap: 1rem;
        padding-top: 1rem;
        border-top: 1px dashed var(--border-color);
        font-size: 1.25rem;
        color: var(--text-muted);
    }

    &__ext-link {
        @extend %inlineFlexCenter;
        gap: 0.4rem;
        font-weight: 700;
        color: var(--primary-color);

        &:hover {
            text-decoration: underline;
        }
    }
}

.festival-bento-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-rows: minmax(14rem, auto);
    grid-auto-flow: dense;
    gap: 1.4rem;

    @include abs.screen(md) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.festival-tile {
    @extend %bentoSubCard;
    @extend %flexColumn;
    position: relative;
    overflow: hidden;
    grid-column: span 1;
    grid-row: span 1;
    width: 100%;
    justify-content: space-between;
    gap: 1.2rem;
    padding: 1.6rem;
    border-width: 1.5px;
    border-radius: 2rem;
    text-align: left;
    color: inherit;
    cursor: pointer;
    @extend %transInteractive;

    &[data-fill-span="2"] {
        grid-column: span 2;

        @include abs.screen(sm) {
            grid-column: span 1;
        }
    }

    &[data-fill-span="3"] {
        grid-column: span 3;

        @include abs.screen(md) {
            grid-column: span 2;
        }

        @include abs.screen(sm) {
            grid-column: span 1;
        }
    }

    &:hover,
    &:focus-visible {
        border-color: color-mix(in srgb, var(--primary-color) 65%, var(--border-color));
        transform: translateY(-2px);
        box-shadow: 0 0.8rem 2rem var(--shadow-color);
    }

    &.is-active {
        background-color: var(--primary-soft-bg, var(--body-bg));
        border: 2px solid var(--primary-color);
        box-shadow: 0 0.8rem 2.2rem var(--shadow-color);
    }

    &[data-major="true"],
    &--major {
        grid-column: span 2;
        grid-row: span 2;
        padding: 2.2rem;
        background-color: var(--primary-color);
        border-color: var(--primary-hover);
        color: #ffffff;
        box-shadow: 0 1rem 2.6rem var(--shadow-color);

        @include abs.screen(sm) {
            grid-column: span 1;
            grid-row: span 1;
            padding: 1.8rem;
        }

        &:hover,
        &:focus-visible {
            background-color: var(--primary-hover);
            border-color: rgba(255, 255, 255, 0.7);
            color: #ffffff;
            transform: translateY(-3px);

            .festival-tile__zodiac {
                opacity: 0.26;
                transform: scale(1.06) rotate(0deg);
            }
        }

        &.is-active {
            background-color: var(--primary-hover);
            border: 2px solid #ffffff;
            box-shadow:
                0 0 0 3px color-mix(in srgb, var(--primary-color) 40%, transparent),
                0 1.2rem 2.8rem var(--shadow-color);
            color: #ffffff;
        }
    }

    &__head {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 0.6rem;
        width: 100%;
    }

    &__head-badges {
        @extend %flexItemCenter;
        gap: 0.45rem;
        flex-wrap: wrap;
        justify-content: flex-end;
    }

    &__day-badge {
        padding: 0.35rem 0.95rem;
        border-radius: 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.42rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;

        &--lunar {
            border-color: rgba(239, 68, 68, 0.4);
            color: var(--color-danger);
        }
    }

    &__badge {
        @extend %pillBadge;
        padding: 0.25rem 0.85rem;
        font-size: 1.12rem;

        &--solar {
            background-color: rgba(37, 99, 235, 0.12);
            color: #1d4ed8;
        }

        &--lunar {
            background-color: rgba(239, 68, 68, 0.12);
            color: #b91c1c;
        }

        &--dayoff {
            background-color: rgba(16, 185, 129, 0.14);
            color: #047857;
        }
    }

    &__body {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.35rem;
        width: 100%;
        margin-top: auto;
    }

    &__name {
        font-size: 1.52rem;
        font-weight: 800;
        line-height: 1.35;
        color: var(--text-color);
        @extend %textClamp2;
    }

    &__meta {
        font-size: 1.24rem;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__major-tag {
        @extend %pillBadge;
        padding: 0.38rem 1.15rem;
        background-color: #ffffff;
        color: var(--primary-active);
    }

    &__type-pill {
        @extend %pillBadge;
        padding: 0.35rem 1.05rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);
        color: #ffffff;
        font-weight: 700;
    }

    &__main {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.6rem;
        margin: auto 0;
    }

    &__title {
        font-size: clamp(1.9rem, 2.1vw, 2.35rem);
        font-weight: 800;
        line-height: 1.25;
        color: #ffffff;
    }

    &__desc {
        font-size: 1.34rem;
        line-height: 1.5;
        color: var(--hero-text-soft);
        @extend %textClamp3;
    }

    &__foot {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        align-items: flex-end;
        width: 100%;
        padding-top: 1.2rem;
        border-top: 1px solid var(--hero-border-color);
    }

    &__big-date {
        @extend %flexColumn;
        gap: 0.2rem;
    }

    &__big-num {
        font-size: clamp(3.1rem, 3.6vw, 4rem);
        font-weight: 800;
        line-height: 1;
        letter-spacing: -0.03em;
        color: #ffffff;
        font-variant-numeric: tabular-nums;
    }

    &__big-sub {
        font-size: 1.24rem;
        font-weight: 700;
        color: var(--hero-text-soft);
    }

    &__cta {
        @extend %inlineFlexCenter;
        width: 3.6rem;
        height: 3.6rem;
        border-radius: 50%;
        background-color: var(--hero-chip-bg);
        border: 1px solid var(--hero-border-color);
        color: #ffffff;
    }

    &__zodiac {
        @extend %bentoWatermark;
        width: 14rem;
        height: 14rem;
        opacity: 0.16;
        filter: var(--zodiac-filter-active);
        transform: rotate(-8deg);
    }
}

// ==========================================================================
// TẦNG MỚI: LỊCH NGHỈ LỄ & MẸO GHÉP PHÉP (HOLIDAY PLANNER)
// ==========================================================================
.festival-planner {
    @extend %bentoCard;
    @extend %flexColumn;
    gap: 2rem;
    padding: 2.6rem 2.8rem;
    border-radius: 2.8rem;
    box-shadow: 0 0.8rem 2.4rem var(--shadow-color);

    @include abs.screen(sm) {
        padding: 1.8rem;
        border-radius: 2rem;
    }

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        align-items: flex-end;
        gap: 1.4rem;
    }

    &__eyebrow {
        display: inline-block;
        margin-bottom: 0.35rem;
        font-size: 1.2rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--primary-color);
    }

    &__title {
        font-size: clamp(2rem, 2.5vw, 2.6rem);
        font-weight: 800;
        line-height: 1.25;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.35rem;
        font-size: 1.32rem;
        color: var(--text-muted);
    }

    &__stat-pill {
        @extend %flexColumn;
        align-items: flex-end;
        gap: 0.1rem;
        padding: 0.9rem 1.6rem;
        border-radius: 1.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);

        span {
            font-size: 1.15rem;
            font-weight: 700;
            color: var(--text-muted);
        }

        strong {
            font-size: 1.85rem;
            font-weight: 800;
            color: var(--primary-color);
            font-variant-numeric: tabular-nums;
        }
    }

    &__grid {
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 1.4rem;

        @include abs.screen(xl) {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        @include abs.screen(md) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }
}

.festival-plan-card {
    @extend %bentoSubCard;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 1.2rem;
    padding: 1.8rem;
    border-radius: 2rem;
    text-align: left;
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-2px);
        box-shadow: 0 0.8rem 2rem var(--shadow-color);
    }

    &__top {
        @extend %flexBetween;
        gap: 0.6rem;
        width: 100%;
    }

    &__date {
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__days-badge {
        @extend %pillBadge;
        padding: 0.25rem 0.85rem;
        background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 12%, var(--body-bg)));
        border: 1px solid color-mix(in srgb, var(--primary-color) 35%, transparent);
        font-size: 1.12rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    &__title {
        font-size: 1.55rem;
        font-weight: 800;
        line-height: 1.3;
        color: var(--text-color);
    }

    &__weekday {
        font-size: 1.22rem;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__tip {
        padding: 1rem 1.1rem;
        border-radius: 1.2rem;
        background-color: var(--body-bg);
        border: 1px dashed var(--border-color);
        font-size: 1.22rem;
        line-height: 1.48;
        color: var(--text-color);

        strong {
            display: block;
            margin-bottom: 0.2rem;
            font-size: 1.12rem;
            text-transform: uppercase;
            letter-spacing: 0.03em;
            color: var(--primary-color);
        }
    }
}

// ==========================================================================
// KHO LỜI CHÚC BÊN TRONG MODAL CẨM NANG LỄ TẾT
// ==========================================================================
.festival-wishes-list {
    @extend %flexColumn;
    gap: 0.8rem;
    margin-top: 0.8rem;
}

.festival-wish-item {
    @extend %flexBetween;
    align-items: flex-start;
    gap: 1rem;
    padding: 1rem 1.2rem;
    border-radius: 1.2rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);

    &__text {
        font-size: 1.28rem;
        line-height: 1.5;
        color: var(--text-color);
        flex: 1;
    }

    &__copy {
        @extend %inlineFlexCenter;
        gap: 0.4rem;
        height: 3.1rem;
        padding: 0 1.1rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        @extend %flexItemFixed;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }

        &.is-copied {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }
}

// ==========================================================================
// THẺ BENTO NHỎ GỌN DƯỚI HERO TRÁI: TỔNG QUAN NĂM & RẰM / MÙNG 1
// ==========================================================================
.festival-summary-card {
    @extend %bentoCard;
    @extend %flexColumn;
    gap: 1.3rem;
    padding: 1.8rem 2rem;
    border-radius: 2.2rem;
    box-shadow: 0 0.8rem 2.2rem var(--shadow-color);

    &__head {
        @extend %flexBetween;
        gap: 0.8rem;
    }

    &__title {
        font-size: 1.5rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__canchi {
        @extend %pillPrimarySoft;
        padding: 0.25rem 1rem;
        font-size: 1.18rem;
        font-weight: 800;
    }

    &__stats {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.8rem;
    }

    &__stat {
        @extend %flexColumn;
        gap: 0.15rem;
        padding: 0.9rem 1.1rem;
        border-radius: 1.3rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);

        strong {
            font-size: 1.95rem;
            font-weight: 800;
            line-height: 1.1;
            color: var(--primary-color);
            font-variant-numeric: tabular-nums;
        }

        span {
            font-size: 1.16rem;
            font-weight: 600;
            color: var(--text-muted);
        }
    }

    &__moon {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.8rem;
        padding-top: 1rem;
        border-top: 1px dashed var(--border-color);
    }

    &__moon-link {
        @extend %flexColumn;
        gap: 0.2rem;
        padding: 0.85rem 1rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        text-decoration: none;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, var(--body-bg));
            transform: translateY(-1px);
        }

        strong {
            font-size: 1.45rem;
            font-weight: 800;
            color: var(--primary-color);
            font-variant-numeric: tabular-nums;
        }
    }

    &__moon-label {
        font-size: 1.12rem;
        font-weight: 700;
        color: var(--text-muted);
    }
}

// ==========================================================================
// NÂNG CẤP 3 CẤP ĐỘ BENTO GRID (2x2 ĐẬM | 2x1 TINT DỊU | 1x1 GỌN)
// ==========================================================================
.festival-tile {
    // Cấp 2: Lễ Nổi Bật (2x1 ngang, nền tint dịu theo bản mệnh)
    &--highlight {
        grid-column: span 2;
        grid-row: span 1;
        padding: 1.7rem 2rem;
        background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 9%, var(--body-bg)));
        border: 1.5px solid color-mix(in srgb, var(--primary-color) 28%, var(--border-color));

        @include abs.screen(sm) {
            grid-column: span 1;
            padding: 1.6rem;
        }

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            transform: translateY(-2px);
        }

        &.is-active {
            border: 2px solid var(--primary-color);
            box-shadow: 0 0.8rem 2.2rem var(--shadow-color);
        }

        .festival-tile__name {
            font-size: 1.65rem;
        }
    }

    &__summary {
        font-size: 1.26rem;
        line-height: 1.45;
        color: var(--text-muted);
        @extend %textClamp2;
    }

    &__badge--highlight {
        background-color: color-mix(in srgb, var(--primary-color) 14%, transparent);
        color: var(--primary-color);
    }

    // Tự động co giãn lấp đầy hàng/cột chống hổng lưới Bento
    &[data-row-span="2"] {
        grid-row: span 2;

        @include abs.screen(md) {
            grid-row: span 1;
        }
    }

    // Xen kẽ trái - phải cho thẻ Đại Lễ 2x2 trên Desktop 3 cột
    &[data-major="true"][data-major-align="right"] {
        grid-column: 2 / span 2;

        @include abs.screen(md) {
            grid-column: span 2;
        }

        @include abs.screen(sm) {
            grid-column: span 1;
        }
    }

    &[data-major="true"][data-major-wide="true"] {
        grid-column: 1 / -1;
        grid-row: span 1;
    }
}

.festival-bento-box {
    &__footer-actions {
        @extend %inlineFlexCenter;
        flex-wrap: wrap;
        gap: 1rem;
        width: 100%;
    }

    &__collapse-btn {
        @extend %inlineFlexCenter;
        height: 4.4rem;
        padding: 0 2rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        border: 1.5px solid var(--border-color);
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-muted);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }
}

// ==========================================================================
// ĐỒNG BỘ MICRO-ANIMATION CHO HỆ THỐNG ICON TRANG FESTIVAL
// ==========================================================================
.festival-svg-icon {
    @extend %transInteractive;
}

// Đồng bộ pulse dot & dấu hai chấm đồng hồ bằng placeholder hệ thống
.festival-countdown-bar {
    &__pulse-dot,
    &__sep {
        @extend %animPulse;
    }

    // Trăng khuyết (hac-dao.svg) nghiêng nhịp đồng bộ day.html
    &__sub-icon--zodiac {
        @extend %animHacDaoMoon;
    }

    // Mục tiêu chọn sự kiện nhún nhẹ khi rê chuột
    &__selector:hover .festival-svg-icon--target {
        animation: baziIconHoverBounce 0.55s ease-in-out;
    }

    // Chuông nhắc lịch lắc nhẹ khi hover & khi bật kích hoạt
    &__action-btn:hover .festival-svg-icon--bell,
    &__action-btn:focus-visible .festival-svg-icon--bell,
    &__action-btn.is-active .festival-svg-icon--bell {
        @extend %animFestivalBell;
    }

    // Icon chia sẻ nhún nhẹ khi hover và nảy pop khi chuyển dấu tick đã sao chép
    &__action-btn:hover .festival-svg-icon--share {
        transform: scale(1.12);
    }

    &__action-btn.is-copied .festival-svg-icon--share {
        @extend %animFestivalPop;
    }
}

// Mặt trời Hoàng Đạo (hoang-dao.svg) xoay chậm đồng bộ toàn dự án
.festival-upcoming-bar__icon,
.festival-controls__filter-icon {
    @extend %animHoangDaoSun;
}

// Thanh bộ lọc, ô tìm kiếm & nút Reset
.festival-controls {
    &__search-wrap:focus-within .festival-controls__search-icon {
        color: var(--primary-color);
        transform: translateY(-50%) scale(1.14);
    }

    &__reset-btn:hover .festival-svg-icon--reset,
    &__reset-btn:focus-visible .festival-svg-icon--reset {
        transform: rotate(-180deg);
    }
}

.festival-seasons-bento__master:hover .festival-seasons-bento__master-icon {
    animation: baziIconHoverBounce 0.55s ease-in-out;
}

.festival-bento-box__bar:hover .festival-svg-icon--info {
    animation: baziIconHoverBounce 0.55s ease-in-out;
}

// Mũi tên điều hướng & Watermark con giáp trên thẻ Hero + Đại Lễ
.festival-hero {
    &__zodiac {
        @extend %transWatermark;
    }

    &:hover &__zodiac {
        opacity: 0.22;
        transform: scale(1.06);
    }

    &__link span[aria-hidden="true"] {
        display: inline-block;
        @extend %transInteractive;
    }

    &__link--primary:hover span[aria-hidden="true"],
    &__link--primary:focus-visible span[aria-hidden="true"] {
        transform: translate(2px, -2px);
    }

    &__link:not(&__link--primary):hover span[aria-hidden="true"],
    &__link:not(&__link--primary):focus-visible span[aria-hidden="true"] {
        transform: translateX(4px);
    }
}

.festival-tile {
    &__cta .festival-svg-icon {
        @extend %transInteractive;
    }

    &--major:hover &__cta .festival-svg-icon,
    &--major:focus-visible &__cta .festival-svg-icon {
        transform: translate(2px, -2px);
    }
}

// Chuẩn a11y: Tắt chuyển động khi người dùng bật Reduce Motion trên hệ điều hành
@media (prefers-reduced-motion: reduce) {
    .festival-cal,
    .festival-cal * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}
```
