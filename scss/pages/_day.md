```scss
// scss/pages/_day.scss
@use "../abstracts" as abs;

// Animation riêng cho 3 vị thần Hướng Xuất Hành (chạy đồng bộ cả trên Card lẫn Modal)
@keyframes dayDirHyFloat {
    0%,
    100% {
        transform: translateY(0) scale(1) rotate(0deg);
    }
    50% {
        transform: translateY(-3px) scale(1.06) rotate(3deg);
    }
}

@keyframes dayDirTaiBounce {
    0%,
    100% {
        transform: translateY(0) scale(1);
    }
    35% {
        transform: translateY(-3.5px) scale(1.08);
    }
    65% {
        transform: translateY(0.5px) scale(0.98);
    }
}

@keyframes dayDirHacWarn {
    0%,
    65%,
    100% {
        transform: rotate(0deg) scale(1);
    }
    74% {
        transform: rotate(-7deg) scale(1.05);
    }
    82% {
        transform: rotate(7deg) scale(1.05);
    }
    90% {
        transform: rotate(-4deg) scale(1.02);
    }
}

@keyframes dayModalFloatSoft {
    0%,
    100% {
        transform: translateY(0) scale(1);
    }
    50% {
        transform: translateY(-4px) scale(1.04);
    }
}

.day-page {
    padding-bottom: abs.$gap-section-default;

    // 1. Thanh điều hướng Ngày trước / Hôm nay / Ngày sau
    &__toolbar {
        @extend %bentoCard;
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.4rem;
        margin-bottom: 2.4rem;
        padding: 1.4rem 2rem;
        border-radius: 2.2rem;

        @include abs.screen(sm) {
            padding: 1.2rem;
            border-radius: 1.8rem;
        }
    }

    &__nav-btn {
        height: 4.2rem;
        padding: 0 1.8rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-color);

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }
    }

    &__center-group {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        justify-content: center;
        gap: 1.2rem;
    }

    &__today-btn {
        height: 4rem;
        padding: 0 1.6rem;
        background-color: var(--primary-color);
        color: #ffffff;
        border-radius: 1.2rem;
        font-size: 1.35rem;
        font-weight: 800;
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);

        &:hover {
            background-color: var(--primary-hover);
        }
    }

    &__current-heading {
        font-size: 2rem;
        font-weight: 800;
        color: var(--text-color);

        @include abs.screen(sm) {
            font-size: 1.6rem;
        }
    }

    // Phản hồi trực quan cho nút Chia sẻ trên Tờ Lịch Bloc
    .bloc-card__date-hero {
        position: relative;
    }

    .bloc-card__share-btn.is-copied {
        background-color: var(--color-success);
        border-color: var(--color-success);
        color: #ffffff;
        transform: scale(1.06);
    }

    // ==========================================================================
    // 2. HỆ THỐNG 3 CẶP HÀNG NGANG KHÓA CHẶT 2 NGÃ TƯ
    // ==========================================================================
    &__pairs-wrapper {
        @extend %flexColumn;
        gap: 2rem;
    }

    &__pair-row {
        --grid-gutter-y: 2rem;
        align-items: stretch;
    }

    // Nâng z-index cột khi rê chuột để Tooltip ở cột Trái không bao giờ bị cột Phải đè khuất
    &__pair-col {
        @extend %flexColumn;
        position: relative;
        z-index: 1;
        gap: 2rem;

        &:hover,
        &:focus-within {
            z-index: 35;
        }
    }

    // Khóa nhịp thẻ Trực / Nhị Thập Bát Tú / Tuổi hợp-xung cân đối (hết khoảng trống "lỗ")
    &__fill-card {
        @extend %flexColumn;
        flex: 1;
        height: 100%;
        justify-content: flex-start;

        .fengshui-card__group {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

        .fengshui-card__ages {
            margin-top: auto;
        }
    }

    &__hours-boxes {
        align-items: stretch;

        .fengshui-hours__box {
            @extend %flexColumn;
            justify-content: flex-start;
            height: 100%;
        }

        .fengshui-hours__box--good .day-page__hours-icon {
            @extend %animHoangDaoSun;
        }

        .fengshui-hours__box--bad .day-page__hours-icon {
            @extend %animHacDaoMoon;
        }
    }

    &__hours-icon {
        width: 1.9rem;
        height: 1.9rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;
    }

    &__actions-card {
        @extend %flexColumn;
        flex: 1;
        height: 100%;
        justify-content: flex-start;
        gap: 1.6rem;
    }

    &__actions-grid {
        flex: 1;
        align-items: stretch;
        padding-bottom: 0;
        border-bottom: none;

        .fengshui-actions__box {
            height: 100%;
            justify-content: flex-start;
        }

        .fengshui-actions__list {
            align-content: flex-start;
        }
    }

    &__quote-box {
        margin-top: auto;
        padding: 1.4rem 1.8rem;
        background-color: var(--bg-surface);
        border: 1px dashed var(--border-color);
        border-radius: 1.6rem;
    }

    &__sun-card {
        justify-content: flex-start;
        gap: 1.5rem;
    }
}

// Pill thông báo sao chép link ngay phía trên nút Chia sẻ
.day-share-toast {
    position: absolute;
    bottom: calc(100% + 0.7rem);
    right: 0;
    z-index: 60;
    padding: 0.45rem 1.15rem;
    border-radius: 99.9rem;
    background-color: var(--color-success);
    color: #ffffff;
    font-size: 1.18rem;
    font-weight: 800;
    line-height: 1.25;
    white-space: nowrap;
    box-shadow: 0 0.6rem 1.6rem var(--shadow-color);
    pointer-events: none;
    @extend %animDropdownFadeIn;

    &[hidden] {
        display: none !important;
    }
}

.day-bento-card {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    gap: 1.5rem;
    padding: 2.2rem 2.4rem;

    &--grow {
        flex: 1;
        justify-content: space-between;
    }

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 1.8rem;
    }

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
        padding-bottom: 1.2rem;
        border-bottom: 1px solid var(--border-color);
    }

    &__title {
        font-size: 1.85rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.3rem;
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__tag,
    &__badge {
        @extend %pillBadge;
        padding: 0.4rem 1.2rem;
        font-weight: 700;
    }

    &__tag {
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--primary-color);
    }

    &__badge {
        background-color: var(--primary-color);
        color: #ffffff;
    }
}

// ==========================================================================
// COMPONENT DÙNG CHUNG TOÀN SITE: BENTO TOOLTIP 3 TẦNG (DAY, BAZI, UTILITIES)
// ==========================================================================
.has-bento-tooltip {
    position: relative;
    overflow: visible;

    .bento-tooltip {
        @extend %flexColumn;
        @extend %transBentoTooltip;
        position: absolute;
        bottom: calc(100% + 1.1rem);
        left: 50%;
        transform: translateX(-50%) translateY(0.6rem);
        z-index: 80;
        width: 31rem;
        padding: 1.3rem 1.5rem;
        background-color: var(--tooltip-bg, var(--body-bg));
        color: var(--tooltip-text, var(--text-color));
        border: 1.5px solid var(--tooltip-border, var(--primary-color));
        border-radius: 1.6rem;
        box-shadow:
            0 1.4rem 3rem var(--shadow-color),
            0 0 0 3px var(--body-bg);
        align-items: flex-start;
        gap: 0.65rem;
        text-align: left;
        white-space: normal;
        opacity: 0;
        visibility: hidden;
        pointer-events: none;

        &::after {
            content: "";
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translateX(-50%);
            border-width: 0.65rem;
            border-style: solid;
            border-color: var(--tooltip-border, var(--primary-color)) transparent transparent transparent;
        }

        &__title {
            display: block;
            font-size: 1.35rem;
            font-weight: 800;
            line-height: 1.3;
            color: var(--primary-color);
        }

        &__desc {
            display: block;
            font-size: 1.25rem;
            font-weight: 600;
            line-height: 1.5;
            color: var(--tooltip-text, var(--text-color));
        }

        &__tag {
            @extend %pillBadge;
            gap: 0.45rem;
            margin-top: 0.2rem;
            padding: 0.35rem 1.1rem;
            background-color: var(--primary-color);
            color: #ffffff;
            font-size: 1.15rem;
            line-height: 1.2;
            box-shadow: 0 0.3rem 0.8rem var(--shadow-color);
        }
    }

    @media (hover: hover) {
        &:hover,
        &:focus-visible {
            z-index: 45;

            > .bento-tooltip {
                opacity: 1;
                visibility: visible;
                transform: translateX(-50%) translateY(0);
                transition-delay: 0.14s;
            }
        }
    }
}

// ==========================================================================
// 1. HƯỚNG XUẤT HÀNH (CÓ ANIMATION RIÊNG CHO HỶ THẦN, TÀI THẦN, HẠC THẦN)
// ==========================================================================
.day-directions-grid {
    flex: 1;
    @extend %gridCols3;
    align-items: stretch;
    gap: 1.4rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.day-dir-box {
    @extend %flexColumn;
    position: relative;
    justify-content: space-between;
    height: 100%;
    min-height: 12.8rem;
    gap: 0.8rem;
    padding: 1.5rem 1.6rem;
    border-radius: 1.8rem;
    border: 1.5px solid var(--border-color);
    text-decoration: none;
    color: inherit;
    cursor: pointer;
    @extend %transInteractive;

    &__card-bg {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    }

    &__watermark {
        @extend %bentoWatermark;
        width: 6.2rem;
        height: 6.2rem;
    }

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 0.8rem 2rem var(--shadow-color);

        .day-dir-box__watermark {
            opacity: 0.25;
            transform: scale(1.08) rotate(0deg);
        }
    }

    &__top {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 0.8rem;
    }

    &__icon-wrap {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 4.2rem;
        height: 4.2rem;
        border-radius: 1.2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        box-shadow: 0 0.4rem 1rem var(--shadow-color);

        img {
            width: 2.6rem;
            height: 2.6rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
            will-change: transform;
        }
    }

    &[data-dir-code="hy"] &__icon-wrap img {
        animation: dayDirHyFloat 2.8s ease-in-out infinite;
    }

    &[data-dir-code="tai"] &__icon-wrap img {
        animation: dayDirTaiBounce 2.6s ease-in-out infinite;
    }

    &[data-dir-code="hac"] &__icon-wrap img {
        animation: dayDirHacWarn 3.2s ease-in-out infinite;
    }

    &__body {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.25rem;
        margin-top: auto;
        padding-right: 2.4rem;
    }

    &--hy {
        background-color: var(--status-info-bg);
        border-color: var(--status-info-border);

        .day-dir-box__label,
        .day-dir-box__value {
            color: var(--status-info-text);
        }
    }

    &--tai {
        background-color: var(--status-good-bg);
        border-color: var(--status-good-border);

        .day-dir-box__label,
        .day-dir-box__value {
            color: var(--status-good-text);
        }
    }

    &--hac {
        background-color: var(--status-bad-bg);
        border-color: var(--status-bad-border);

        .day-dir-box__label,
        .day-dir-box__value {
            color: var(--status-bad-text);
        }
    }

    &__label {
        font-size: 1.2rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
    }

    &__value {
        font-size: 2.1rem;
        font-weight: 800;
        line-height: 1.2;
    }

    &__sub {
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--text-muted);
    }
}

// ==========================================================================
// 2. THÔNG TIN TIẾT KHÍ (24 ICON WEATHER + 6 NHÓM ANIMATION THỜI TIẾT)
// ==========================================================================
.day-solarterm-grid {
    flex: 1;
    @extend %gridCols3;
    align-items: stretch;
    gap: 1.4rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.day-solarterm-box {
    @extend %bentoSubCard;
    @extend %flexColumn;
    position: relative;
    justify-content: space-between;
    height: 100%;
    min-height: 11.4rem;
    gap: 0.8rem;
    padding: 1.5rem 1.6rem;
    border-width: 1.5px;
    text-decoration: none;
    color: inherit;
    cursor: pointer;
    @extend %transInteractive;

    &--primary {
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border-color: var(--primary-color);
    }

    &__card-bg {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    }

    &__watermark {
        @extend %bentoWatermark;
        right: -0.8rem;
        bottom: -0.8rem;
        width: 5.2rem;
        height: 5.2rem;
        opacity: 0.11;
        transform: rotate(-8deg);
    }

    &:hover {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        transform: translateY(-2px);
        box-shadow: 0 0.8rem 1.8rem var(--shadow-color);

        .day-solarterm-box__watermark {
            opacity: 0.24;
            transform: scale(1.08) rotate(0deg);
        }
    }

    &__top {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 0.8rem;
    }

    &__icon-wrap {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 3.8rem;
        height: 3.8rem;
        border-radius: 1.1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);

        img {
            width: 2.4rem;
            height: 2.4rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
            will-change: transform;
        }
    }

    &--primary[data-term-anim="wind"] &__icon-wrap img,
    &:hover[data-term-anim="wind"] &__icon-wrap img {
        @extend %animTermWind;
    }

    &--primary[data-term-anim="rain"] &__icon-wrap img,
    &:hover[data-term-anim="rain"] &__icon-wrap img {
        @extend %animTermRain;
    }

    &--primary[data-term-anim="sun"] &__icon-wrap img,
    &:hover[data-term-anim="sun"] &__icon-wrap img {
        @extend %animTermSun;
    }

    &--primary[data-term-anim="thunder"] &__icon-wrap img,
    &:hover[data-term-anim="thunder"] &__icon-wrap img {
        @extend %animTermThunder;
    }

    &--primary[data-term-anim="sprout"] &__icon-wrap img,
    &:hover[data-term-anim="sprout"] &__icon-wrap img {
        @extend %animTermSprout;
    }

    &--primary[data-term-anim="snow"] &__icon-wrap img,
    &:hover[data-term-anim="snow"] &__icon-wrap img {
        @extend %animTermSnow;
    }

    &__body {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.2rem;
        margin-top: auto;
        padding-right: 2.8rem;
    }

    &__label {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &__val {
        font-size: 1.75rem;
        font-weight: 800;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
    }

    &__sub {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--primary-color);
    }
}

// ==========================================================================
// 3. KHỔNG MINH LỤC DIỆU (12 Ô + 6 %animLucDieu*)
// ==========================================================================
.day-lucdieu-grid {
    flex: 1;
    @extend %gridCols4;
    grid-auto-rows: 1fr;
    align-items: stretch;
    gap: 1.1rem;

    @include abs.screen(md) {
        grid-template-columns: repeat(3, 1fr);
    }

    @include abs.screen(sm) {
        grid-template-columns: repeat(2, 1fr);
    }
}

.day-lucdieu-cell {
    @extend %flexColumn;
    position: relative;
    justify-content: space-between;
    height: 100%;
    min-height: 10.6rem;
    gap: 0.5rem;
    padding: 1.25rem 1.35rem;
    border-radius: 1.6rem;
    border: 1.5px solid var(--border-color);
    text-decoration: none;
    color: inherit;
    cursor: pointer;
    @extend %transInteractive;

    &__card-bg {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    }

    &__watermark {
        @extend %bentoWatermark;
        right: -0.4rem;
        bottom: -0.4rem;
        width: 4.6rem;
        height: 4.6rem;
        opacity: 0.1;
        transform: rotate(-8deg);
    }

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 0.8rem 1.8rem var(--shadow-color);

        .day-lucdieu-cell__watermark {
            opacity: 0.22;
            transform: scale(1.08) rotate(0deg);
        }
    }

    &--good {
        background-color: var(--status-good-bg);
        border-color: var(--status-good-border);

        .day-lucdieu-cell__name {
            color: var(--status-good-text);
        }
    }

    &--bad {
        background-color: var(--status-bad-bg);
        border-color: var(--status-bad-border);

        .day-lucdieu-cell__name {
            color: var(--status-bad-text);
        }
    }

    &__head {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 0.6rem;
    }

    &__icon {
        width: 2.3rem;
        height: 2.3rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;
    }

    &[data-lucdieu-slug="dai-an"] &__icon {
        @extend %animLucDieuDaiAn;
    }

    &[data-lucdieu-slug="luu-nien"] &__icon {
        @extend %animLucDieuLuuNien;
    }

    &[data-lucdieu-slug="toc-hy"] &__icon {
        @extend %animLucDieuTocHy;
    }

    &[data-lucdieu-slug="xich-khau"] &__icon {
        @extend %animLucDieuXichKhau;
    }

    &[data-lucdieu-slug="tieu-cat"] &__icon {
        @extend %animLucDieuTieuCat;
    }

    &[data-lucdieu-slug="khong-vong"] &__icon {
        @extend %animLucDieuKhongVong;
    }

    &__name {
        font-size: 1.45rem;
        font-weight: 800;
    }

    &__time {
        position: relative;
        z-index: 2;
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-color);
    }

    &__harmony {
        position: relative;
        z-index: 2;
        display: inline-block;
        width: fit-content;
        padding: 0.2rem 0.7rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 99.9rem;
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-muted);

        strong {
            color: var(--primary-color);
            font-weight: 800;
        }
    }
}

// ==========================================================================
// 4. THÔNG TIN MẶT TRỜI
// ==========================================================================
.day-sun-summary {
    @extend %gridCols2;
    gap: 1.2rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }

    &__pill {
        @extend %flexBetween;
        padding: 1.15rem 1.6rem;
        background-color: var(--primary-soft-bg, rgba(59, 130, 246, 0.1));
        border: 1px solid var(--primary-color);
        border-radius: 1.4rem;
        font-size: 1.35rem;

        span {
            font-weight: 600;
            color: var(--text-muted);
        }

        strong {
            font-weight: 800;
            color: var(--text-color);
        }
    }
}

.day-sun-table {
    @extend %flexColumn;
    flex: 1;
    border: 1px solid var(--border-color);
    border-radius: 1.6rem;
    overflow: hidden;

    &__head,
    &__row {
        display: grid;
        grid-template-columns: 0.85fr 2.2fr 1.05fr 1.05fr;
        align-items: center;
        gap: 1rem;
        padding: 1.25rem 1.6rem;

        @include abs.screen(sm) {
            grid-template-columns: 0.8fr 1.5fr 1fr 1fr;
            padding: 1rem;
            font-size: 1.2rem;
        }
    }

    &__head {
        background-color: var(--bg-surface);
        border-bottom: 1px solid var(--border-color);
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--text-muted);
        text-transform: uppercase;
    }

    &__th {
        @extend %flexItemCenter;
        gap: 0.55rem;
    }

    &__th-icon {
        width: 1.8rem;
        height: 1.8rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    .day-sun-rows-wrap {
        @extend %flexColumn;
        flex: 1;
    }

    &__row {
        flex: 1;
        background-color: var(--body-bg);
        border-bottom: 1px solid var(--border-color);
        font-size: 1.35rem;

        &:last-child {
            border-bottom: none;
        }
    }

    &__region {
        font-weight: 800;
        color: var(--primary-color);
    }

    &__place {
        font-weight: 600;
        color: var(--text-color);
    }

    &__time {
        @extend %flexItemCenter;
        gap: 0.6rem;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        color: var(--text-color);
    }

    &__time-icon {
        width: 2rem;
        height: 2rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }
}

// ==========================================================================
// 5. TẦNG DƯỚI (12 CANH GIỜ FULL-WIDTH)
// ==========================================================================
.day-hourly-section {
    margin-top: 2.8rem;

    &__header {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.4rem;
        padding-bottom: 1.4rem;
        border-bottom: 1px solid var(--border-color);
    }

    &__filters {
        @extend %flexWrapGap;
    }

    &__filter-btn {
        @extend %filterChip;
        gap: 0.7rem;
        height: 4rem;
        padding: 0 1.6rem;
        border-width: 1px;
        font-size: 1.35rem;
        font-weight: 700;

        &[data-day-hour-filter="good"] .day-hourly-section__dao-icon {
            @extend %animHoangDaoSun;
        }

        &[data-day-hour-filter="bad"] .day-hourly-section__dao-icon {
            @extend %animHacDaoMoon;
        }

        &:hover,
        &.is-active {
            .day-hourly-section__dao-icon {
                filter: brightness(0) invert(1);
            }
        }
    }

    &__dao-icon {
        width: 1.8rem;
        height: 1.8rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;
    }
}

.day-hourly-table {
    @extend %flexColumn;
    gap: 1.2rem;

    &__head {
        display: grid;
        grid-template-columns: 1.15fr 1.45fr 1.25fr 1.15fr 1.35fr;
        align-items: center;
        gap: 1.6rem;
        padding: 1.2rem 2.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.6rem;
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 0.03em;

        span:nth-child(4) {
            text-align: center;
        }

        @include abs.screen(lg) {
            display: none;
        }
    }

    &__list {
        @extend %flexColumn;
        gap: 1.4rem;
    }
}

.day-hour-row {
    @extend %bentoSubCard;
    position: relative;
    overflow: visible;
    display: grid;
    grid-template-columns: 1.15fr 1.45fr 1.25fr 1.15fr 1.35fr;
    align-items: center;
    gap: 1.6rem;
    min-height: 10.8rem;
    padding: 1.6rem 2.2rem;
    border-width: 1.5px;
    border-radius: 2.2rem;
    @extend %transInteractive;

    &:hover {
        background-color: var(--body-bg);
        border-color: var(--primary-color);
        box-shadow: 0 1rem 2.6rem var(--shadow-color);
        z-index: 20;
    }

    &.is-dimmed {
        opacity: 0.22;
        transform: scale(0.99);
    }

    @include abs.screen(lg) {
        grid-template-columns: repeat(2, 1fr);
        padding: 1.6rem;
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }

    &__col-link {
        position: relative;
        padding: 0.8rem 1rem;
        border-radius: 1.4rem;
        text-decoration: none;
        color: inherit;
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--tooltip-bg, var(--bg-surface));
            box-shadow: inset 0 0 0 1px var(--tooltip-border, var(--primary-color));
            z-index: 30;
        }
    }

    &__col-time {
        @extend %flexColumn;
        gap: 0.35rem;

        strong {
            font-size: 1.8rem;
            font-weight: 800;
            color: var(--text-color);
            @extend %transTheme;
        }

        span:not(.bento-tooltip):not(.bento-tooltip__desc):not(.bento-tooltip__tag) {
            display: inline-block;
            width: fit-content;
            padding: 0.25rem 0.9rem;
            background-color: var(--body-bg);
            border: 1px solid var(--border-color);
            border-radius: 99.9rem;
            font-size: 1.25rem;
            font-weight: 700;
            color: var(--primary-color);
            font-variant-numeric: tabular-nums;
        }

        &:hover > strong {
            color: var(--primary-color);
        }
    }

    &__col-napam {
        @extend %flexItemCenter;
        gap: 1.2rem;
    }

    &__napam-icon-box {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 4.6rem;
        height: 4.6rem;
        border-radius: 1.4rem;
        background-color: var(--body-bg);
        border: 1.5px solid var(--border-color);
        box-shadow: 0 0.4rem 1rem var(--shadow-color);
        @extend %transTheme;

        img {
            width: 2.6rem;
            height: 2.6rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
        }
    }

    &__napam-info {
        @extend %flexColumn;
        gap: 0.2rem;

        strong {
            font-size: 1.55rem;
            font-weight: 800;
            color: var(--text-color);
        }

        small {
            font-size: 1.2rem;
            font-weight: 600;
            color: var(--text-muted);
        }
    }

    &__col-lucdieu {
        @extend %flexColumn;
        align-items: flex-start;
        gap: 0.45rem;
    }

    &__badge {
        @extend %pillBadge;
        gap: 0.55rem;
        padding: 0.4rem 1.2rem;
        font-size: 1.35rem;

        img {
            width: 1.7rem;
            height: 1.7rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
            will-change: transform;
        }

        &[data-lucdieu-slug="dai-an"] img {
            @extend %animLucDieuDaiAn;
        }

        &[data-lucdieu-slug="luu-nien"] img {
            @extend %animLucDieuLuuNien;
        }

        &[data-lucdieu-slug="toc-hy"] img {
            @extend %animLucDieuTocHy;
        }

        &[data-lucdieu-slug="xich-khau"] img {
            @extend %animLucDieuXichKhau;
        }

        &[data-lucdieu-slug="tieu-cat"] img {
            @extend %animLucDieuTieuCat;
        }

        &[data-lucdieu-slug="khong-vong"] img {
            @extend %animLucDieuKhongVong;
        }

        &--good {
            background-color: var(--status-good-bg);
            border: 1px solid var(--status-good-border);
            color: var(--status-good-text);
        }

        &--bad {
            background-color: var(--status-bad-bg);
            border: 1px solid var(--status-bad-border);
            color: var(--status-bad-text);
        }
    }

    &__dao-sub {
        @extend %flexItemCenter;
        gap: 0.5rem;
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &__dao-icon {
        width: 1.8rem;
        height: 1.8rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;

        &[data-dao-type="good"] {
            @extend %animHoangDaoSun;
        }

        &[data-dao-type="bad"] {
            @extend %animHacDaoMoon;
        }
    }

    &__col-wuxing {
        @extend %flexCenter;
    }

    &__col-bagua {
        @extend %flexItemCenter;
        justify-content: flex-start;
        gap: 1.2rem;
    }

    &__bagua-ring {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 5.6rem;
        height: 5.6rem;
        border-radius: 50%;
        background-color: var(--body-bg);
        border: 2px dashed var(--primary-color);
        padding: 0.8rem;
        box-shadow: 0 0.6rem 1.4rem var(--shadow-color);
        @extend %transInteractive;

        img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            filter: var(--zodiac-filter);
        }
    }

    &__col-bagua:hover &__bagua-ring {
        transform: scale(1.08) rotate(6deg);
        border-style: solid;
    }

    &__bagua-text {
        @extend %flexColumn;
        gap: 0.25rem;

        strong {
            font-size: 1.55rem;
            font-weight: 800;
            color: var(--text-color);
        }

        small {
            font-size: 1.25rem;
            color: var(--primary-color);
            font-weight: 700;
        }
    }
}

// VÒNG TRÒN SVG NGŨ HÀNH ĐỘNG
.wuxing-mini {
    width: 9.2rem;
    height: 9.2rem;
    overflow: visible;
    @extend %flexItemFixed;

    &--lg {
        width: 14rem;
        height: 14rem;
    }

    &__cycle {
        fill: none;
        stroke: #10b981;
        stroke-width: 1.8;
        stroke-dasharray: 6 4;
        opacity: 0.65;
        transform-origin: 60px 60px;
        @extend %animWuXingSpin;
    }

    &__star {
        fill: none;
        stroke: #ef4444;
        stroke-width: 1.3;
        opacity: 0.45;
    }

    &__node {
        @extend %transWuXingNode;

        text {
            font-size: 10.5px;
            font-weight: 800;
            text-anchor: middle;
            dominant-baseline: central;
            user-select: none;
        }

        &.is-dimmed {
            opacity: 0.18;
        }

        &.is-active {
            opacity: 1;
            filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.22));
            @extend %animWuXingPulse;
        }

        &.is-hour-element {
            circle {
                stroke: #ffffff;
                stroke-width: 2;
            }
        }

        &--fire {
            transform-origin: 60px 21px;
            circle {
                fill: #ef4444;
            }
            text {
                fill: #ffffff;
            }
        }

        &--earth {
            transform-origin: 97px 48px;
            circle {
                fill: #f59e0b;
            }
            text {
                fill: #ffffff;
            }
        }

        &--metal {
            transform-origin: 83px 91px;
            circle {
                fill: #e2e8f0;
                stroke: #64748b;
                stroke-width: 1.2;
            }
            text {
                fill: #0f172a;
            }
        }

        &--water {
            transform-origin: 37px 91px;
            circle {
                fill: #3b82f6;
            }
            text {
                fill: #ffffff;
            }
        }

        &--wood {
            transform-origin: 23px 48px;
            circle {
                fill: #10b981;
            }
            text {
                fill: #ffffff;
            }
        }
    }
}

// ==========================================================================
// 6. BENTO MODAL QUICK-VIEW GIẢI NGHĨA CHUYÊN SÂU (#day-term-modal)
// ==========================================================================
.day-term-modal {
    @extend %fixedCover;
    @extend %flexCenterSafe;
    z-index: 120;
    padding: 2rem;

    &__backdrop {
        @extend %absCover;
        background-color: var(--overlay-bg);
        backdrop-filter: blur(6px);
    }

    &__dialog {
        @extend %bentoCardElevated;
        @extend %animDropdownFadeIn;
        position: relative;
        z-index: 1;
        width: 100%;
        max-width: 68rem;
        border-width: 2px;
        border-radius: 2.8rem;
        box-shadow: 0 2.4rem 5rem var(--shadow-color);
        overflow: hidden;
    }

    &__header {
        @extend %flexBetween;
        gap: 1.6rem;
        padding: 2rem 2.6rem;
        background-color: var(--tooltip-bg, var(--bg-surface));
        border-bottom: 1px solid var(--tooltip-border, var(--border-color));
    }

    &__title-group {
        @extend %flexColumn;
        gap: 0.4rem;
    }

    &__category {
        @extend %pillBadge;
        width: fit-content;
        padding: 0.3rem 1.2rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.15rem;
        text-transform: uppercase;
        letter-spacing: 0.04em;
    }

    &__title {
        font-size: 2.4rem;
        font-weight: 800;
        color: var(--tooltip-text, var(--text-color));
    }

    &__close {
        @extend %inlineFlexCenter;
        width: 4.2rem;
        height: 4.2rem;
        border-radius: 50%;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.6rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__body {
        display: grid;
        grid-template-columns: 18rem 1fr;
        gap: 2.2rem;
        padding: 2.4rem 2.6rem;
        align-items: center;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
            padding: 1.8rem;
        }
    }

    // Khung hình ảnh lớn trong Modal: đồng bộ animation của Hướng Xuất Hành, 6 Tiết Khí & 6 Lục Diệu
    &__visual {
        @extend %flexColumnCenterAll;
        gap: 1.2rem;
        min-height: 18rem;
        padding: 1.6rem;
        background-color: var(--bg-surface);
        border: 1.5px dashed var(--primary-color);
        border-radius: 2.2rem;
        text-align: center;

        img {
            width: 8.4rem;
            height: 8.4rem;
            object-fit: contain;
            filter: var(--icon-filter);
            will-change: transform;
        }

        &.is-zodiac-filtered img {
            filter: var(--zodiac-filter);
        }

        strong {
            font-size: 1.4rem;
            font-weight: 800;
            color: var(--primary-color);
        }

        // Animation đồng bộ 3 vị thần Hướng Xuất Hành
        &[data-dir-code="hy"] img {
            animation: dayDirHyFloat 2.8s ease-in-out infinite;
        }

        &[data-dir-code="tai"] img {
            animation: dayDirTaiBounce 2.6s ease-in-out infinite;
        }

        &[data-dir-code="hac"] img {
            animation: dayDirHacWarn 3.2s ease-in-out infinite;
        }

        // Animation đồng bộ 6 nhóm 24 Tiết Khí
        &[data-term-anim="wind"] img {
            @extend %animTermWind;
        }

        &[data-term-anim="rain"] img {
            @extend %animTermRain;
        }

        &[data-term-anim="sun"] img {
            @extend %animTermSun;
        }

        &[data-term-anim="thunder"] img {
            @extend %animTermThunder;
        }

        &[data-term-anim="sprout"] img {
            @extend %animTermSprout;
        }

        &[data-term-anim="snow"] img {
            @extend %animTermSnow;
        }

        // Animation đồng bộ 6 cung Khổng Minh Lục Diệu
        &[data-lucdieu-slug="dai-an"] img {
            @extend %animLucDieuDaiAn;
        }

        &[data-lucdieu-slug="luu-nien"] img {
            @extend %animLucDieuLuuNien;
        }

        &[data-lucdieu-slug="toc-hy"] img {
            @extend %animLucDieuTocHy;
        }

        &[data-lucdieu-slug="xich-khau"] img {
            @extend %animLucDieuXichKhau;
        }

        &[data-lucdieu-slug="tieu-cat"] img {
            @extend %animLucDieuTieuCat;
        }

        &[data-lucdieu-slug="khong-vong"] img {
            @extend %animLucDieuKhongVong;
        }

        // Animation mềm cho Canh Giờ / Nạp Âm / Bát Quái
        &[data-modal-kind="time"] img,
        &[data-modal-kind="napam"] img,
        &[data-modal-kind="bagua"] img {
            animation: dayModalFloatSoft 3s ease-in-out infinite;
        }
    }

    &__content {
        @extend %flexColumn;
        gap: 1.4rem;
    }

    &__meta-pills {
        @extend %flexWrapGap;
    }

    &__pill {
        @extend %pillBadge;
        gap: 0.5rem;
        padding: 0.45rem 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);

        img {
            width: 1.6rem;
            height: 1.6rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
        }

        &--highlight {
            background-color: var(--tooltip-bg, var(--bg-surface));
            border-color: var(--tooltip-border, var(--primary-color));
            color: var(--tooltip-text, var(--primary-color));
        }
    }

    &__box {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 0.5rem;
        padding: 1.4rem 1.6rem;
        border-radius: 1.6rem;

        &--advice {
            background-color: var(--tooltip-bg, var(--bg-surface));
            border-color: var(--tooltip-border, var(--primary-color));
        }
    }

    &__box-title {
        font-size: 1.3rem;
        font-weight: 800;
        text-transform: uppercase;
        color: var(--primary-color);
    }

    &__desc,
    &__advice {
        font-size: 1.45rem;
        line-height: 1.6;
        color: var(--text-color);
    }

    &__footer {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.2rem;
        padding: 1.6rem 2.6rem;
        background-color: var(--bg-surface);
        border-top: 1px solid var(--border-color);
    }

    &__btn-close {
        height: 4.2rem;
        padding: 0 1.8rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-color);

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__btn-seo {
        height: 4.2rem;
        padding: 0 2rem;
        background-color: var(--primary-color);
        color: #ffffff;
        border-radius: 1.2rem;
        font-size: 1.4rem;
        font-weight: 800;
        box-shadow: 0 0.4rem 1.4rem var(--shadow-color);

        &:hover {
            background-color: var(--primary-hover);
            transform: translateY(-1px);
        }
    }
}

@media (prefers-reduced-motion: reduce) {
    .day-dir-box__icon-wrap img,
    .day-term-modal__visual img {
        animation: none !important;
    }
}
```
