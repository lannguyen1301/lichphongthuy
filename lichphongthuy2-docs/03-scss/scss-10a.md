### \_festival-calendar.scss (2200 dòng)

<!-- (phần 1/2 - Mục 1-1288) -->

```scss
// scss/components/_festival-calendar.scss
@use "../abstracts" as abs;

.festival-svg-icon {
    width: 1.55rem;
    height: 1.55rem;
    flex-shrink: 0;
    display: inline-block;
}

.festival-cal {
    @extend %flexColumn;
    gap: 2rem;
    line-height: 1.5;

    &__dot {
        display: inline-block;
        width: 0.75rem;
        height: 0.75rem;
        border-radius: 50%;
        @extend %flexItemFixed;

        &--lunar {
            background-color: #ef4444;
        }

        &--solar {
            background-color: #2563eb;
        }

        &--dayoff {
            background-color: #10b981;
        }

        &--buddhism {
            background-color: #d97706;
        }
    }

    &__workspace {
        display: grid;
        grid-template-columns: 38rem minmax(0, 1fr);
        align-items: start;
        gap: 2rem;

        @include abs.screen(xl) {
            grid-template-columns: 34rem minmax(0, 1fr);
        }

        @include abs.screen(lg) {
            grid-template-columns: 1fr;
        }
    }

    &__sticky-left {
        @extend %flexColumn;
        gap: 1.6rem;
        position: sticky;
        top: calc(1.6rem + var(--countdown-exact-h, 17.6rem) + 1.8rem);
        z-index: 20;

        @include abs.screen(xl) {
            top: 2rem;
        }

        @include abs.screen(lg) {
            position: static;
        }
    }

    &__main-right {
        @extend %flexColumn;
        gap: 2rem;
        min-width: 0;
    }
}

// ==========================================================================
// ROW 1 (STICKY): THANH ĐỒNG HỒ ĐẾM NGƯỢC + NHẮC LỊCH + CHIA SẺ
// ==========================================================================
.festival-countdown-bar {
    @extend %bentoCardElevated;
    position: sticky;
    top: 1.6rem;
    z-index: 45;
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    align-items: center;
    gap: 2.2rem;
    padding: 2rem 2.6rem;

    @include abs.screen(xl) {
        position: relative;
        top: 0;
        grid-template-columns: 1fr;
        gap: 1.6rem;
    }

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 2rem;
        gap: 1.4rem;
    }

    &__info {
        @extend %flexColumn;
        justify-content: space-between;
        gap: 0.85rem;
        min-width: 0;
    }

    &__top-row {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        gap: 1.2rem;

        @include abs.screen(md) {
            grid-template-columns: 1fr;
            gap: 1rem;
        }
    }

    &__badge {
        @extend %pillPrimarySoft;
        @extend %flexItemFixed;
        gap: 0.65rem;
        width: fit-content;
        height: 3.5rem;
        padding: 0 1.25rem;
    }

    &__pulse-dot {
        width: 0.8rem;
        height: 0.8rem;
        border-radius: 50%;
        background-color: var(--primary-color);
        animation: pulse 2s ease-in-out infinite;
    }

    &__selector {
        @extend %flexYCenterRight;
        gap: 0.75rem;
        width: 100%;
        min-width: 0;

        @include abs.screen(md) {
            justify-content: flex-start;
        }
    }

    &__select-label {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        gap: 0.45rem;
        font-size: 1.28rem;
        font-weight: 800;
        color: var(--text-muted);
        @extend %textNoWrap;

        svg {
            color: var(--primary-color);
        }
    }

    &__heading {
        font-size: clamp(1.85rem, 2.2vw, 2.4rem);
        font-weight: 800;
        line-height: 1.3;
        color: var(--text-color);

        strong {
            color: var(--primary-color);
        }
    }

    &__subtitles {
        @extend %flexColumn;
        gap: 0.3rem;
        min-width: 0;
    }

    &__sub-line {
        @extend %flexItemCenter;
        gap: 0.65rem;
        font-size: 1.32rem;
        font-weight: 600;
        line-height: 1.45;
        color: var(--text-color);

        span {
            @extend %textEllipsisFlex;

            @include abs.screen(md) {
                white-space: normal;
                overflow: visible;
            }
        }

        &--lunar {
            color: var(--text-muted);
        }
    }

    &__sub-icon {
        width: 1.65rem;
        height: 1.65rem;
        object-fit: contain;
        opacity: 0.85;
        @extend %flexItemFixed;

        &--zodiac {
            filter: var(--zodiac-filter);
            opacity: 1;
        }
    }

    &__actions {
        @extend %flexWrapGap;
        gap: 0.8rem;
        margin-top: 0.15rem;
    }

    &__action-btn {
        @extend %inlineFlexCenter;
        gap: 0.55rem;
        height: 3.3rem;
        padding: 0 1.25rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }

        &.is-active,
        &.is-copied {
            background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 12%, var(--body-bg)));
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__clock-wrap {
        @extend %flexYCenterRight;
        width: 100%;
    }

    &__timer {
        display: grid;
        grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr;
        align-items: center;
        gap: 0.8rem;
        width: 100%;
        padding: 1.4rem 1.8rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 2.2rem;
        font-family: abs.$body-font-family;

        @include abs.screen(sm) {
            padding: 1rem;
            gap: 0.4rem;
            border-radius: 1.6rem;
        }
    }

    &__unit {
        @extend %bentoCard;
        @extend %flexColumnCenterAll;
        gap: 0.35rem;
        height: 9.4rem;
        padding: 1rem 0.6rem;
        border-width: 1.5px;
        border-radius: 1.6rem;
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);

        @include abs.screen(sm) {
            height: 7.2rem;
            padding: 0.6rem 0.2rem;
            border-radius: 1.2rem;
        }

        &--sec {
            background-color: var(--primary-soft-bg, var(--body-bg));
            border-color: var(--primary-color);
        }
    }

    &__num {
        font-family: abs.$body-font-family;
        font-size: clamp(2.5rem, 3.6vw, 4.2rem);
        font-weight: 800;
        line-height: 1;
        letter-spacing: -0.03em;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
        @extend %transTheme;

        @include abs.screen(sm) {
            font-size: 2.2rem;
        }

        &--sec {
            color: var(--primary-active);
        }
    }

    &__unit-label {
        font-size: 1.12rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-muted);

        @include abs.screen(sm) {
            font-size: 1rem;
        }
    }

    &__sep {
        font-size: 2.5rem;
        font-weight: 800;
        color: var(--primary-color);
        animation: pulse 2s ease-in-out infinite;

        @include abs.screen(sm) {
            font-size: 1.8rem;
        }
    }
}

// ==========================================================================
// DẢI 3 SỰ KIỆN SẮP TỚI NHẤT (TIMELINE MINI)
// ==========================================================================
.festival-upcoming-bar {
    @extend %bentoCard;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 1.4rem;
    padding: 1.2rem 1.8rem;
    border-radius: 2rem;

    @include abs.screen(lg) {
        grid-template-columns: 1fr;
        gap: 1rem;
    }

    &__label {
        @extend %inlineFlexCenter;
        gap: 0.65rem;
        font-size: 1.3rem;
        font-weight: 800;
        color: var(--primary-color);
        @extend %textNoWrap;
    }

    &__icon {
        width: 1.8rem;
        height: 1.8rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
    }

    &__list {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1rem;

        @include abs.screen(md) {
            grid-template-columns: 1fr;
        }
    }

    &__item {
        @extend %flexBetween;
        gap: 1rem;
        padding: 0.85rem 1.2rem;
        border-radius: 1.3rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        text-align: left;
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible,
        &.is-active {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, var(--body-bg));
            transform: translateY(-1px);
        }
    }

    &__item-main {
        @extend %flexColumn;
        min-width: 0;

        strong {
            font-size: 1.32rem;
            font-weight: 800;
            color: var(--text-color);
            @extend %textEllipsis;
        }

        small {
            font-size: 1.15rem;
            font-weight: 600;
            color: var(--text-muted);
            font-variant-numeric: tabular-nums;
        }
    }

    &__days {
        @extend %pillBadge;
        padding: 0.25rem 0.85rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.12rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
        @extend %flexItemFixed;
    }
}

// ==========================================================================
// CUSTOM DROPDOWN CHỌN SỰ KIỆN
// ==========================================================================
.festival-picker {
    position: relative;
    width: 30rem;
    max-width: 100%;
    min-width: 0;

    @include abs.screen(md) {
        flex: 1 1 0%;
        width: auto;
    }

    &__sr-only {
        @extend %srOnly;
    }

    &__summary {
        @extend %flexBetween;
        gap: 0.6rem;
        width: 100%;
        height: 3.8rem;
        padding: 0 1.2rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.32rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        user-select: none;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
        }
    }

    &[open] &__summary {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &__summary-name {
        @extend %textEllipsisFlex;
        text-align: left;
        font-weight: 800;
        color: var(--text-color);
    }

    &__summary-date {
        @extend %flexItemFixed;
        padding: 0.2rem 0.65rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 0.7rem;
        font-size: 1.12rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__arrow {
        @extend %flexItemFixed;
        width: 1.5rem;
        height: 1.5rem;
        @extend %transBurgerBar;
    }

    &[open] &__arrow {
        transform: rotate(180deg);
    }

    &__popover {
        @extend %bentoCardElevated;
        @extend %flexColumn;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        right: 0;
        z-index: 85;
        width: 38rem;
        max-width: calc(100vw - 3.2rem);
        padding: 1.2rem;
        border-radius: 2rem;
        box-shadow: 0 1.6rem 3.8rem var(--shadow-color);
        gap: 1rem;

        @include abs.screen(md) {
            left: 0;
            right: 0;
            width: 100%;
        }
    }

    &__search-box {
        width: 100%;
    }

    &__search-input {
        @extend %bentoInput;
        height: 3.8rem;
        padding: 0 1.2rem;
        border-width: 1px;
        border-radius: 1.1rem;
        font-size: 1.3rem;
        font-weight: 600;
    }

    &__tabs {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 0.4rem;
        padding: 0.35rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.1rem;
    }

    &__tab {
        @extend %inlineFlexCenter;
        height: 3rem;
        border-radius: 0.8rem;
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-muted);
        cursor: pointer;
        @extend %transTheme;

        &:hover {
            color: var(--text-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__list {
        @extend %flexColumn;
        gap: 0.35rem;
        max-height: 24rem;
        overflow-y: auto;
        padding-right: 0.3rem;
    }

    &__option {
        @extend %flexBetween;
        gap: 1rem;
        width: 100%;
        padding: 0.85rem 1.1rem;
        border-radius: 1rem;
        font-size: 1.32rem;
        font-weight: 600;
        color: var(--text-color);
        text-align: left;
        cursor: pointer;
        @extend %transTheme;

        &:hover,
        &:focus-visible {
            background-color: var(--bg-surface);
            color: var(--primary-color);
        }

        &.is-selected {
            background-color: var(--primary-color);
            color: #ffffff;

            .festival-picker__opt-name,
            .festival-picker__opt-date {
                color: #ffffff;
            }

            .festival-picker__opt-date {
                background-color: rgba(255, 255, 255, 0.2);
                border-color: rgba(255, 255, 255, 0.35);
            }
        }
    }

    &__opt-name {
        @extend %textEllipsisFlex;
        font-weight: 700;
    }

    &__opt-date {
        @extend %flexItemFixed;
        padding: 0.2rem 0.65rem;
        border-radius: 0.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
    }

    &__foot {
        padding-top: 0.6rem;
        border-top: 1px dashed var(--border-color);
        text-align: center;
        font-size: 1.15rem;
        font-weight: 600;
        color: var(--text-muted);
    }
}

// ==========================================================================
// CỘT TRÁI: THẺ HERO TIÊU ĐIỂM (HIỂN THỊ TRỌN VẸN, KHÔNG CẮT CHỮ)
// ==========================================================================
.festival-hero {
    position: relative;
    overflow: hidden;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 1.6rem;
    padding: 2.4rem;
    background-color: var(--primary-color);
    border: 1px solid var(--primary-hover);
    border-radius: 2.6rem;
    color: #ffffff;
    box-shadow: 0 1rem 2.8rem var(--shadow-color);
    @extend %transTheme;

    @include abs.screen(sm) {
        padding: 1.8rem;
        border-radius: 2rem;
    }

    &__top {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.85rem;
        padding-bottom: 1.4rem;
        border-bottom: 1px solid var(--hero-border-color);
    }

    &__badges {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: center;
        gap: 0.7rem;
    }

    &__pill {
        @extend %pillBadge;
        justify-self: start;
        max-width: 100%;
        padding: 0.4rem 1.15rem;
        font-size: 1.16rem;
        font-weight: 800;
        background-color: #ffffff;
        color: var(--primary-active);
        line-height: 1.35;
        @extend %textEllipsis;
    }

    &__type-badge {
        @extend %pillBadge;
        @extend %flexItemFixed;
        padding: 0.38rem 1.05rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);
        color: #ffffff;
        font-size: 1.16rem;
        @extend %textNoWrap;

        .festival-cal__dot {
            box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.88);
        }
    }

    &__date-row {
        @extend %flexItemCenter;
        align-items: baseline;
        flex-wrap: wrap;
        gap: 1rem;
        margin-top: 0.2rem;
    }

    &__solar {
        font-size: clamp(4.4rem, 5vw, 5.6rem);
        font-weight: 800;
        line-height: 1;
        letter-spacing: -0.03em;
        font-variant-numeric: tabular-nums;
    }

    &__weekday-group {
        @extend %flexColumn;
        gap: 0.15rem;
    }

    &__weekday {
        font-size: 1.9rem;
        font-weight: 800;
        line-height: 1.2;
        color: #ffffff;
    }

    &__year {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--hero-text-soft);
    }

    &__title {
        font-size: 2.05rem;
        font-weight: 800;
        line-height: 1.3;
        color: #ffffff;
    }

    &__lunar {
        font-size: 1.35rem;
        line-height: 1.45;
        color: var(--hero-text-soft);

        strong {
            color: #ffffff;
        }
    }

    &__detail-box {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 1rem;
        padding: 1.4rem 1.5rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);
        border-radius: 1.6rem;
    }

    &__desc {
        font-size: 1.32rem;
        line-height: 1.55;
        color: #ffffff;
    }

    &__hours-line {
        @extend %flexColumn;
        gap: 0.3rem;
        padding-top: 0.85rem;
        border-top: 1px dashed var(--hero-border-color);
    }

    &__hours-label {
        font-size: 1.15rem;
        font-weight: 700;
        text-transform: uppercase;
        color: var(--hero-text-soft);
    }

    &__hours-val {
        font-size: 1.28rem;
        font-weight: 700;
        line-height: 1.5;
        color: #ffffff;
    }

    &__footer {
        position: relative;
        z-index: 2;
        padding-top: 0.2rem;
    }

    &__actions {
        @extend %flexColumn;
        gap: 0.8rem;
    }

    &__link {
        @extend %flexBetween;
        gap: 0.8rem;
        width: 100%;
        height: 4.1rem;
        padding: 0 1.6rem;
        background-color: var(--hero-chip-bg);
        color: #ffffff;
        border: 1px solid var(--hero-border-color);
        border-radius: 99.9rem;
        font-size: 1.32rem;
        font-weight: 700;
        text-decoration: none;
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-active);
            border-color: #ffffff;
            transform: translateY(-1px);
        }

        &--primary {
            background-color: #ffffff;
            border-color: #ffffff;
            color: var(--primary-active);

            &:hover,
            &:focus-visible {
                background-color: var(--body-bg);
                color: var(--primary-color);
            }
        }
    }

    &__zodiac {
        @extend %bentoWatermark;
        right: -0.8rem;
        bottom: -0.8rem;
        width: 14rem;
        height: 14rem;
        opacity: 0.14;
        filter: var(--zodiac-filter-active);
        transform: none;
    }
}

// ==========================================================================
// CỘT PHẢI (TRÊN): BỘ ĐIỀU KHIỂN NĂM 1900-2100 + TÌM KIẾM + BENTO 4 QUÝ
// ==========================================================================
.festival-controls {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    z-index: 30;
    overflow: visible;
    justify-content: space-between;
    gap: 1.4rem;
    padding: 2.2rem 2.4rem;
    border-radius: 2.6rem;
    box-shadow: 0 0.8rem 2.4rem var(--shadow-color);

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 2rem;
    }

    &__head {
        @extend %flexBetween;
        align-items: center;
        flex-wrap: wrap;
        gap: 1.4rem;
    }

    &__intro {
        @extend %flexColumn;
        gap: 0.4rem;
    }

    &__eyebrow-row {
        @extend %flexWrapGap;
    }

    &__badge,
    &__count-pill {
        @extend %pillBadge;
        padding: 0.35rem 1.2rem;
        font-size: 1.25rem;
        font-weight: 700;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--primary-color);
    }

    &__count-pill {
        color: var(--text-muted);
    }

    &__heading {
        font-size: clamp(2.1rem, 2.4vw, 2.6rem);
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);
    }

    &__year-toolbar {
        @extend %flexItemCenter;
        gap: 0.6rem;
        padding: 0.45rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.5rem;
    }

    &__year-dropdown {
        position: relative;
    }

    &__year-popover {
        @extend %bentoCard;
        @extend %flexColumn;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        right: 0;
        z-index: 75;
        width: 24rem;
        max-width: calc(100vw - 3.2rem);
        padding: 1rem;
        gap: 0.8rem;
        border: 1.5px solid var(--primary-color);
        border-radius: 1.8rem;
        box-shadow: 0 1.4rem 3.4rem var(--shadow-color);
    }

    &__year-search-wrap {
        width: 100%;
    }

    &__year-search {
        width: 100%;
        height: 3.6rem;
        padding: 0 1.1rem;
        border-radius: 1rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.28rem;
        font-weight: 600;
        color: var(--text-color);

        &:focus {
            outline: none;
            border-color: var(--primary-color);
            background-color: var(--body-bg);
        }
    }

    &__year-list {
        @extend %flexColumn;
        gap: 0.3rem;
        max-height: 26rem;
        overflow-y: auto;
        padding-right: 0.2rem;
    }

    &__year-opt {
        @extend %flexBetween;
        gap: 0.8rem;
        width: 100%;
        padding: 0.72rem 1rem;
        border-radius: 0.9rem;
        font-size: 1.28rem;
        font-weight: 700;
        color: var(--text-color);
        text-align: left;
        cursor: pointer;
        font-variant-numeric: tabular-nums;
        @extend %transTheme;

        small {
            font-size: 1.12rem;
            font-weight: 600;
            color: var(--text-muted);
        }

        &:hover,
        &:focus-visible {
            background-color: var(--bg-surface);
            color: var(--primary-color);
        }

        &.is-selected {
            background-color: var(--primary-color);
            color: #ffffff;

            small {
                color: rgba(255, 255, 255, 0.88);
            }
        }
    }

    &__year-empty {
        padding: 1.2rem 0.6rem;
        text-align: center;
        font-size: 1.22rem;
        color: var(--text-muted);
    }

    &__filter-row {
        @extend %flexColumn;
        gap: 1rem;
        padding-top: 1.2rem;
        border-top: 1px dashed var(--border-color);
    }

    &__filter-bar {
        @extend %flexWrapGap;
        gap: 0.65rem;
    }

    &__filter-btn {
        @extend %inlineFlexCenter;
        gap: 0.6rem;
        height: 3.7rem;
        padding: 0 1.35rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 99.9rem;
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        @extend %transInteractive;

        small {
            padding: 0.1rem 0.55rem;
            border-radius: 99.9rem;
            background-color: var(--body-bg);
            font-size: 1.12rem;
            font-weight: 800;
            color: var(--text-muted);
            font-variant-numeric: tabular-nums;
        }

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;

            small {
                background-color: rgba(255, 255, 255, 0.22);
                color: #ffffff;
            }

            .festival-controls__filter-icon {
                filter: brightness(0) invert(1);
            }
        }
    }

    &__filter-icon {
        width: 1.5rem;
        height: 1.5rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
    }

    &__search-group {
        @extend %flexItemCenter;
        gap: 0.8rem;
        width: 100%;

        @include abs.screen(sm) {
            flex-direction: column;
            align-items: stretch;
        }
    }

    &__search-wrap {
        position: relative;
        flex: 1;
        min-width: 0;
    }

    &__search-icon {
        position: absolute;
        left: 1.15rem;
        top: 50%;
        transform: translateY(-50%);
        width: 1.55rem;
        height: 1.55rem;
        color: var(--text-muted);
        pointer-events: none;
    }

    &__search-input {
        width: 100%;
        height: 3.7rem;
        padding: 0 1.2rem 0 3.5rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.28rem;
        font-weight: 600;
        color: var(--text-color);
        @extend %transTheme;

        &:focus {
            outline: none;
            border-color: var(--primary-color);
            background-color: var(--body-bg);
        }
    }

    &__reset-btn {
        @extend %pillPrimarySoft;
        gap: 0.5rem;
        height: 3.7rem;
        padding: 0 1.3rem;
        font-size: 1.24rem;
        cursor: pointer;
        @extend %transInteractive;

        &:hover {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }
}

.festival-seasons-bento {
    display: grid;
    grid-template-columns: auto repeat(4, minmax(0, 1fr));
    align-items: stretch;
    gap: 0.8rem;

    @include abs.screen(xxl) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }

    &__master {
        @extend %inlineFlexCenter;
        gap: 0.7rem;
        min-width: 10.6rem;
        padding: 1rem 1.4rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 1.6rem;
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-color);
        cursor: pointer;
        @extend %textNoWrap;
        @extend %transInteractive;

        @include abs.screen(xxl) {
            grid-column: 1 / -1;
            min-height: 4.2rem;
        }

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.6rem 1.6rem var(--shadow-color);

            .festival-seasons-bento__master-icon {
                filter: brightness(0) invert(1);
            }
        }
    }

    &__master-icon {
        width: 1.8rem;
        height: 1.8rem;
        opacity: 0.85;
    }

    &__quarter {
        @extend %bentoSubCard;
        @extend %flexColumn;
        justify-content: space-between;
        gap: 0.55rem;
        padding: 0.8rem 0.9rem 0.9rem;
        border-width: 1.5px;
        border-radius: 1.6rem;

        &:has(.is-active),
        &.is-quarter-active {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, var(--bg-surface));
        }
    }

    &__q-label {
        display: block;
        text-align: center;
        font-size: 1.1rem;
        font-weight: 800;
        color: var(--text-muted);
        @extend %textNoWrap;
    }

    &__q-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0.45rem;
    }

    &__btn {
        position: relative;
        @extend %inlineFlexCenter;
        height: 3.2rem;
        padding: 0 0.4rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 0.9rem;
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        @extend %transInteractive;

        &[data-has-major="true"]::after {
            content: "";
            position: absolute;
            top: 0.3rem;
            right: 0.3rem;
            width: 0.45rem;
            height: 0.45rem;
            border-radius: 50%;
            background-color: var(--primary-color);
        }

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }

        &.is-active {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1rem var(--shadow-color);

            &[data-has-major="true"]::after {
                background-color: #ffffff;
            }
        }
    }
}
```
