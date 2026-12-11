## components folder tổng 11362 dòng

### \_index.scss (22 dòng)

```scss
// Trong scss/components/_index.scss
@forward "./button";
@forward "./logo-header";
@forward "./date-time";
@forward "./bloc-card";
@forward "./fengshui-card";
@forward "./clock-hero";
@forward "./clock-pillars";
@forward "./clock-zodiac";
@forward "./week-calendar";
@forward "./month-calendar";
@forward "./converter-modal";
@forward "./festival-calendar";
@forward "./iching-card";
@forward "./tarot-card";
@forward "./numerology-card";
@forward "./segmented-control";
@forward "./element-icons";
@forward "./bento-picker";
@forward "./bento-tooltip";
@forward "./term-modal";
@forward "./quick-search";
```

### \_bento-picker.scss (286 dòng)

```scss
// scss/components/_bento-picker.scss
// Custom Bento Dropdown Picker dùng chung cho Ngày, Tháng, Năm (Hướng A), Canh Giờ & Danh sách
@use "../abstracts" as abs;

.bento-picker {
    position: relative;
    min-width: 0;

    &__summary {
        @extend %flexBetween;
        gap: 0.8rem;
        height: 4.8rem;
        padding: 0 1.4rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 1.4rem;
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        user-select: none;
        list-style: none;
        @extend %transTheme;

        &::-webkit-details-marker {
            display: none;
        }

        &:hover {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
        }
    }

    &--sm &__summary {
        height: 4rem;
        padding: 0 1.2rem;
        border-radius: 1.2rem;
        font-size: 1.32rem;
    }

    &__summary-text {
        @extend %textEllipsis;
    }

    &__arrow {
        width: 1.5rem;
        height: 1.5rem;
        filter: var(--icon-filter);
        @extend %flexItemFixed;
        @extend %transBurgerBar;
    }

    &[open] &__summary {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &[open] &__arrow {
        transform: rotate(180deg);
    }

    &__popover {
        @extend %bentoCard;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        left: 0;
        z-index: 90;
        width: max-content;
        min-width: 28rem;
        max-width: calc(100vw - 3.2rem);
        padding: 1.4rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 2rem;
        box-shadow:
            0 1.8rem 4rem rgba(15, 23, 42, 0.14),
            0 0.4rem 1.2rem var(--shadow-color);

        &--days {
            min-width: 30.8rem;
        }

        &--months {
            min-width: 31.6rem;
        }

        &--years {
            min-width: 32.8rem;
        }

        &--hours {
            min-width: 36rem;
        }

        &--align-right {
            right: 0;
            left: auto;
            min-width: 31rem;

            @include abs.screen(md) {
                left: 0;
                right: auto;
            }
        }

        @include abs.screen(sm) {
            min-width: 100%;
            width: 100%;
        }
    }

    &__head {
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--text-muted);
        text-align: center;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        margin-bottom: 1rem;
        padding-bottom: 0.7rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__search-wrap {
        margin-bottom: 0.9rem;
    }

    &__search {
        width: 100%;
        height: 3.7rem;
        padding: 0 1.2rem;
        border-radius: 1.1rem;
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
            box-shadow: 0 0 0 3px var(--primary-soft-bg);
        }
    }

    &__nav {
        @extend %flexBetween;
        margin-bottom: 0.9rem;
        padding-bottom: 0.7rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__step {
        @extend %inlineFlexCenter;
        width: 3.1rem;
        height: 3.1rem;
        border-radius: 0.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--text-color);
        cursor: pointer;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__range {
        font-size: 1.32rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__grid {
        display: grid;
        gap: 0.45rem;

        &--days {
            grid-template-columns: repeat(7, 1fr);
        }

        &--months {
            grid-template-columns: repeat(3, 1fr);
            gap: 0.55rem;
        }

        &--years {
            grid-template-columns: repeat(3, 1fr);
            gap: 0.55rem;
        }

        &--hours {
            grid-template-columns: repeat(2, 1fr);
            gap: 0.5rem;

            @include abs.screen(sm) {
                grid-template-columns: 1fr;
            }
        }
    }

    &__list {
        @extend %flexColumn;
        gap: 0.45rem;
    }

    &__full-row {
        grid-column: 1 / -1;
    }

    &__option {
        @extend %inlineFlexCenter;
        width: 100%;
        min-height: 3.7rem;
        padding: 0.55rem 0.75rem;
        background-color: transparent;
        border: 1px solid transparent;
        border-radius: 1.05rem;
        font-size: 1.32rem;
        font-weight: 700;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        transition:
            background-color 0.2s ease,
            border-color 0.2s ease,
            color 0.2s ease;

        &--stack {
            flex-direction: column;
            gap: 0.15rem;
            min-height: 4.8rem;
            padding: 0.65rem 0.6rem;
        }

        &--row {
            justify-content: space-between;
            padding: 0.85rem 1.15rem;
            gap: 1rem;
        }

        &--dashed {
            background-color: var(--bg-surface);
            border: 1px dashed var(--border-color);
            margin-bottom: 0.25rem;
        }

        small {
            font-size: 1.1rem;
            font-weight: 600;
            color: var(--text-muted);
        }

        &:hover:not(:disabled) {
            background-color: var(--primary-soft-bg, var(--bg-surface));
            border-color: color-mix(in srgb, var(--primary-color) 35%, transparent);
            color: var(--primary-color);
        }

        &:disabled {
            opacity: 0.3;
            cursor: not-allowed;
        }

        &.is-selected {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1rem var(--shadow-color);

            small {
                color: rgba(255, 255, 255, 0.88);
            }
        }
    }
}
```

### \_bento-tooltip.scss (122 dòng)

```scss
// scss/components/_bento-tooltip.scss
// Component Bento Tooltip 3 tầng dùng chung toàn web (Day, Year, Bazi, Utilities)
@use "../abstracts" as abs;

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
        max-width: calc(100vw - 3.2rem);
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
            max-width: 100%;
            height: auto;
            white-space: normal;
            text-align: left;
            gap: 0.45rem;
            margin-top: 0.2rem;
            padding: 0.35rem 1.1rem;
            background-color: var(--primary-color);
            color: #ffffff;
            font-size: 1.15rem;
            line-height: 1.3;
            box-shadow: 0 0.3rem 0.8rem var(--shadow-color);
        }
    }

    // Canh mép trái / phải chống tràn khung lưới Bento
    &--left .bento-tooltip {
        left: 0;
        transform: translate(0, 0.6rem);

        &::after {
            left: 2.8rem;
            transform: none;
        }
    }

    &--right .bento-tooltip {
        left: auto;
        right: 0;
        transform: translate(0, 0.6rem);

        &::after {
            left: auto;
            right: 2.8rem;
            transform: none;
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

        &--left:hover > .bento-tooltip,
        &--left:focus-visible > .bento-tooltip,
        &--right:hover > .bento-tooltip,
        &--right:focus-visible > .bento-tooltip {
            transform: translate(0, 0);
        }
    }
}
```

### \_bloc-card.scss (376 dòng)

```scss
// scss/components/_bloc-card.scss
@use "../abstracts" as abs;

.bloc-card {
    @extend %bentoCard;
    @extend %flexColumn;
    gap: 1.4rem;
    padding: 2rem;

    @include abs.screen(sm) {
        padding: 1.4rem;
        border-radius: 1.8rem;
    }

    // 1. Tầng Đầu: Tháng/Năm bên trái - Số Ngày Dương khổng lồ bên phải
    &__top {
        @extend %flexBetween;
        align-items: flex-start;
        gap: 1.6rem;
    }

    &__month-box {
        @extend %flexColumn;
        align-items: flex-start;
        gap: 0.4rem;
    }

    &__year-badge {
        @extend %pillBadge;
        padding: 0.4rem 1.4rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.8rem;
        letter-spacing: 0.05em;
    }

    &__month-vn {
        font-size: 2rem;
        font-weight: 800;
        color: var(--primary-color);
        text-transform: uppercase;
        margin-top: 0.4rem;
        @extend %transTheme;

        @include abs.screen(sm) {
            font-size: 1.7rem;
        }
    }

    &__month-en {
        font-size: 1.5rem;
        font-style: italic;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__day-status {
        @extend %pillBadge;
        margin-top: 0.4rem;
        padding: 0.4rem 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-weight: 600;
        color: var(--text-color);
    }

    &__date-hero {
        position: relative;
        @extend %flexColumn;
        align-items: flex-end;
    }

    &__share-btn {
        @extend %inlineFlexCenter;
        width: 3.6rem;
        height: 3.6rem;
        border-radius: 1rem;
        background-color: var(--bg-surface);
        color: var(--text-muted);
        @extend %transInteractive;

        &:hover {
            color: var(--primary-color);
            transform: translateY(-1px);
        }
    }

    &__solar-num {
        font-size: 8.8rem;
        font-weight: 800;
        line-height: 0.95;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
        @extend %transTheme;

        @include abs.screen(sm) {
            font-size: 6.8rem;
        }
    }

    // 2. Tầng Giữa: Khung Ảnh 16:9 + Overlay Góc Dưới Phải
    &__media {
        position: relative;
        width: 100%;
        aspect-ratio: 16 / 9;
        border-radius: 1.6rem;
        overflow: hidden;
        border: 1px solid var(--border-color);
        background-color: var(--bg-surface);
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);

            .bloc-card__img {
                transform: scale(1.03);
            }
        }
    }

    &__media-link {
        display: block;
        width: 100%;
        height: 100%;
        cursor: pointer;
    }

    &__img {
        @extend %imgCover;
        transition: transform 0.45s ease;
    }

    &__overlay {
        position: absolute;
        right: 1rem;
        bottom: 1rem;
        z-index: 5;
        @extend %flexColumn;
        align-items: flex-end;
        gap: 0.6rem;
        max-width: calc(100% - 2rem);
        pointer-events: none;

        @include abs.screen(sm) {
            right: 0.8rem;
            bottom: 0.8rem;
            gap: 0.4rem;
            max-width: calc(100% - 1.6rem);
        }
    }

    &__event-pills {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 0.6rem;
        pointer-events: auto;
    }

    &__event-btn {
        @extend %inlineFlexCenter;
        gap: 0.6rem;
        height: 3rem;
        padding: 0 1.1rem;
        background-color: var(--body-bg);
        color: var(--text-color);
        border: 1px solid var(--primary-color);
        border-radius: 99.9rem;
        font-size: 1.15rem;
        font-weight: 700;
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        backdrop-filter: blur(8px);
        cursor: pointer;
        @extend %textNoWrap;
        @extend %transInteractive;

        &:hover,
        &:focus-visible,
        &.is-active {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            transform: translateY(-1px);

            .bloc-card__event-dot {
                background-color: #ffffff;
            }
        }

        &--intl {
            border-color: var(--secondary-color);

            .bloc-card__event-dot {
                background-color: var(--secondary-color);
            }

            &:hover,
            &:focus-visible,
            &.is-active {
                background-color: var(--secondary-color);
                border-color: var(--secondary-color);
            }
        }

        @include abs.screen(sm) {
            height: 2.6rem;
            padding: 0 0.8rem;
            font-size: 1.05rem;
        }
    }

    &__event-dot {
        width: 0.65rem;
        height: 0.65rem;
        border-radius: 50%;
        background-color: var(--primary-color);
        @extend %flexItemFixed;
        @extend %transTheme;
    }

    &__caption-btn {
        pointer-events: auto;
        @extend %flexItemCenter;
        gap: 0.8rem;
        max-width: 100%;
        padding: 0.7rem 1.2rem 0.7rem 0.8rem;
        background-color: var(--body-bg);
        color: var(--text-color);
        border: 1.5px solid var(--primary-color);
        border-radius: 1.2rem;
        box-shadow: 0 0.6rem 1.8rem var(--shadow-color);
        backdrop-filter: blur(10px);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            border-color: var(--primary-hover);
            color: #ffffff;
            transform: translateY(-2px);

            .bloc-card__caption-badge {
                background-color: #ffffff;
                color: var(--primary-color);
            }
        }

        @include abs.screen(sm) {
            padding: 0.5rem 0.9rem 0.5rem 0.6rem;
            border-radius: 1rem;
            gap: 0.6rem;
        }
    }

    &__caption-badge {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        padding: 0.25rem 0.7rem;
        background-color: var(--primary-color);
        color: #ffffff;
        border-radius: 0.7rem;
        font-size: 1.05rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        @extend %transTheme;

        @include abs.screen(sm) {
            font-size: 0.95rem;
            padding: 0.2rem 0.55rem;
        }
    }

    &__caption-text {
        font-size: 1.25rem;
        font-weight: 700;
        line-height: 1.3;
        @extend %textClamp2;

        @include abs.screen(sm) {
            font-size: 1.1rem;
        }
    }

    // 3. Tầng Băng Rôn Ngang: Năm Can Chi | Thứ trong tuần
    &__ribbon {
        display: grid;
        grid-template-columns: 4fr 6fr;
        border-radius: 1rem;
        overflow: hidden;
        font-size: 1.3rem;
        font-weight: 700;
        text-transform: uppercase;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__ribbon-year,
    &__ribbon-weekday {
        @extend %flexCenter;
        padding: 0.8rem 1rem;
        color: #ffffff;
        @extend %transTheme;
    }

    &__ribbon-year {
        background-color: var(--secondary-color);
    }

    &__ribbon-weekday {
        background-color: var(--primary-color);
        letter-spacing: 0.04em;
    }

    // 4. Tầng Đáy 3 Cột: Số Ngày Âm | Can Chi | Hành & Tiết Khí
    &__bottom {
        display: grid;
        grid-template-columns: auto 1fr 1.15fr;
        align-items: center;
        gap: 1.4rem;
        padding-top: 0.6rem;

        @include abs.screen(sm) {
            grid-template-columns: auto 1fr;
        }
    }

    &__lunar-num-box {
        @extend %bentoSubCard;
        @extend %flexColumnCenterAll;
        min-width: 7.2rem;
        padding: 0.8rem 1.2rem;
        border-radius: 1.4rem;
    }

    &__lunar-label {
        font-size: 1.1rem;
        font-weight: 600;
        color: var(--text-muted);
        text-transform: uppercase;
    }

    &__lunar-num {
        font-size: 4.2rem;
        font-weight: 800;
        line-height: 1.05;
        color: var(--primary-color);
        @extend %transTheme;
    }

    &__canchi-list {
        @extend %flexColumn;
        gap: 0.3rem;
        font-size: 1.3rem;
        color: var(--text-color);
        padding-right: 1.2rem;
        border-right: 1px solid var(--border-color);

        @include abs.screen(sm) {
            border-right: none;
            padding-right: 0;
        }
    }

    &__lunar-month {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--primary-color);
        @extend %transTheme;
    }

    &__quick-fengshui {
        @extend %flexColumn;
        gap: 0.4rem;
        font-size: 1.3rem;
        color: var(--text-color);

        @include abs.screen(sm) {
            grid-column: 1 / -1;
            padding-top: 0.8rem;
            border-top: 1px dashed var(--border-color);
        }
    }
}
```

### \_button.scss (36 dòng)

```scss
// scss/components/_button.scss
@use "../abstracts" as abs;

.btn {
    @extend %inlineFlexCenter;
    gap: 0.8rem;
    font-size: 1.4rem;
    font-weight: 600;
    border-radius: 1.2rem;
    cursor: pointer;
    @extend %textNoWrap;
    @extend %transInteractive;

    &--login {
        height: 4.2rem;
        padding: 0 2rem;
        background-color: var(--primary-color);
        color: #ffffff;

        &:hover {
            background-color: var(--primary-hover);
            transform: translateY(-1px);
        }

        &:active {
            background-color: var(--primary-active);
            transform: translateY(0);
        }

        @include abs.screen(sm) {
            height: 3.8rem;
            padding: 0 1.4rem;
            font-size: 1.3rem;
        }
    }
}
```

### \_clock-hero.scss (867 dòng)

```scss
// scss/components/_clock-hero.scss
@use "../abstracts" as abs;

.clock-hero {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    justify-content: space-between;
    gap: 2rem;
    padding: 2.8rem 3.2rem;
    border-radius: 2.8rem;
    box-shadow: 0 0.8rem 2.4rem var(--shadow-color);

    @include abs.screen(md) {
        padding: 2rem 1.8rem;
        border-radius: 2rem;
        gap: 1.6rem;
    }

    &__header {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.2rem;
        position: relative;
        z-index: 25;
    }

    &__status-group {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__status-pill {
        @extend %pillBadge;
        gap: 0.8rem;
        height: 4.2rem;
        padding: 0 1.6rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
        }

        &[data-fortune="good"] {
            border-color: var(--status-warn-border, var(--border-color));

            .clock-hero__status-icon {
                @extend %animHoangDaoSun;
            }
        }

        &[data-fortune="bad"] .clock-hero__status-icon {
            @extend %animHacDaoMoon;
        }
    }

    &__status-icon {
        width: 1.85rem;
        height: 1.85rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;
    }

    &__next-pill {
        @extend %pillBadge;
        gap: 0.6rem;
        height: 4.2rem;
        padding: 0 1.4rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1px solid var(--primary-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__next-icon {
        width: 1.5rem;
        height: 1.5rem;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    &__loc-dropdown {
        position: relative;
    }

    &__loc-summary {
        @extend %pillBadge;
        gap: 0.8rem;
        height: 4.2rem;
        padding: 0 1.8rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        user-select: none;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
        }
    }

    &__loc-pin {
        width: 1.8rem;
        height: 1.8rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    &__loc-arrow {
        width: 1.6rem;
        height: 1.6rem;
        @extend %transBurgerBar;
    }

    &__loc-dropdown[open] &__loc-summary {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &__loc-dropdown[open] &__loc-arrow {
        transform: rotate(180deg);
    }

    &__loc-popover {
        @extend %bentoCard;
        @extend %flexColumn;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        left: 50%;
        transform: translateX(-50%);
        z-index: 65;
        width: 33rem;
        max-width: calc(100vw - 3.2rem);
        padding: 1rem;
        border: 1.5px solid var(--primary-color);
        border-radius: 1.8rem;
        box-shadow: 0 1.4rem 3.4rem var(--shadow-color);
        gap: 0.8rem;
    }

    &__loc-search-wrap {
        width: 100%;
    }

    &__loc-search {
        width: 100%;
        height: 3.8rem;
        padding: 0 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.1rem;
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-color);
        @extend %transTheme;

        &:focus {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            outline: none;
        }
    }

    &__loc-menu {
        @extend %flexColumn;
        gap: 0.35rem;
        max-height: 29rem;
        overflow-y: auto;
        padding-right: 0.2rem;
    }

    &__loc-empty {
        padding: 1.4rem 1rem;
        text-align: center;
        font-size: 1.3rem;
        color: var(--text-muted);
    }

    &__loc-option {
        @extend %flexBetween;
        gap: 0.8rem;
        width: 100%;
        padding: 0.85rem 1.1rem;
        border-radius: 1rem;
        font-size: 1.32rem;
        font-weight: 600;
        color: var(--text-color);
        text-align: left;
        @extend %transTheme;

        small {
            font-size: 1.15rem;
            font-weight: 700;
            color: var(--text-muted);
            font-variant-numeric: tabular-nums;
            @extend %textNoWrap;
        }

        &:hover {
            background-color: var(--bg-surface);
            color: var(--primary-color);
        }

        &.is-selected {
            background-color: var(--primary-color);
            color: #ffffff;

            em,
            small {
                color: rgba(255, 255, 255, 0.88);
            }
        }
    }

    &__loc-opt-main {
        @extend %flexColumn;
        gap: 0.1rem;
        min-width: 0;

        strong {
            font-weight: 700;
            @extend %textEllipsis;
        }

        em {
            font-style: normal;
            font-size: 1.12rem;
            color: var(--text-muted);
        }
    }

    &__format-switch {
        @extend %inlineFlexCenter;
        padding: 0.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 99.9rem;
    }

    &__format-btn {
        min-width: 5.2rem;
        height: 3.4rem;
        padding: 0 1.4rem;
        border-radius: 99.9rem;
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %transTheme;

        &:hover {
            color: var(--text-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.3rem 0.9rem var(--shadow-color);
        }
    }

    // Màn hình Đồng hồ Phương án C: Khung thoáng + World Map chuyển động + Vòng cung Mặt trời
    &__stage {
        position: relative;
        overflow: hidden;
        @extend %flexCenter;
        min-height: 41rem;
        padding: 4.8rem 2.4rem 3.2rem;
        border-radius: 2.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        text-align: center;
        @extend %transTheme;

        @include abs.screen(md) {
            min-height: 31rem;
            padding: 3.8rem 1.6rem 2.4rem;
        }

        @include abs.screen(sm) {
            min-height: 25.5rem;
            padding: 3rem 1.2rem 2rem;
            border-radius: 1.8rem;
        }
    }

    // Lớp 1: Khung bản đồ thế giới chuyển động mượt
    &__map-bg {
        position: absolute;
        inset: 0;
        z-index: 1;
        overflow: hidden;
        pointer-events: none;
    }

    &__world-canvas {
        position: absolute;
        left: 0;
        top: 0;
        width: 2000px;
        height: 857px;
        transform-origin: 0 0;
        will-change: transform;
        transition: transform 1.05s cubic-bezier(0.22, 1, 0.36, 1);

        &.is-instant {
            transition: none;
        }
    }

    &__world-svg {
        display: block;
        width: 100%;
        height: 100%;
        overflow: visible;

        // 1A: Lục địa mảng mờ nhẹ + viền mảnh đồng bộ Light/Dark Mode
        path {
            fill: color-mix(in srgb, var(--text-color) 8%, transparent);
            stroke: color-mix(in srgb, var(--text-color) 24%, transparent);
            stroke-width: 0.7;
            stroke-linecap: round;
            stroke-linejoin: round;
            vector-effect: non-scaling-stroke;
            transition:
                fill 0.55s ease,
                stroke 0.55s ease,
                stroke-width 0.55s ease;
        }

        // 2A: Tô sáng nhẹ quốc gia đang chọn theo màu bản mệnh
        path[data-active="true"] {
            fill: color-mix(in srgb, var(--primary-color, #ef4444) 24%, transparent);
            stroke: color-mix(in srgb, var(--primary-color, #ef4444) 70%, transparent);
            stroke-width: 1.15;
        }
    }

    // 2A: Chấm đỏ radar nhấp nháy gắn thẳng vào tọa độ SVG
    &__world-pin {
        transition: opacity 0.35s ease;
    }

    &__pin-pulse {
        fill: none;
        stroke: var(--primary-color, #ef4444);
        stroke-width: 2.2;
        transform-origin: 0 0;
        animation: clockRadarPulse 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;

        &--delay {
            animation-delay: 1.2s;
        }
    }

    &__pin-halo {
        fill: color-mix(in srgb, var(--primary-color, #ef4444) 28%, transparent);
    }

    &__pin-core {
        fill: var(--primary-color, #ef4444);
        stroke: var(--bg-surface);
        stroke-width: 2.5;
    }

    // Lớp 2: Vùng tách nền mờ hình bầu dục ngay sau số (2 cánh trái/phải trong suốt)
    &__vignette {
        position: absolute;
        inset: 0;
        z-index: 2;
        pointer-events: none;
        background: radial-gradient(
            ellipse 34% 52% at 50% 58%,
            var(--bg-surface) 0%,
            color-mix(in srgb, var(--bg-surface) 86%, transparent) 46%,
            color-mix(in srgb, var(--bg-surface) 28%, transparent) 74%,
            transparent 100%
        );

        @include abs.screen(sm) {
            background: radial-gradient(
                ellipse 56% 54% at 50% 60%,
                var(--bg-surface) 0%,
                color-mix(in srgb, var(--bg-surface) 82%, transparent) 52%,
                transparent 100%
            );
        }
    }

    // Lớp 3: Vòng cung quỹ đạo Mặt trời / Mặt trăng (nằm z-index: 5 để Mặt trời/Trăng không bao giờ bị khuất)
    &__solar {
        position: absolute;
        inset: 1.2rem 2rem 1rem;
        z-index: 5;
        pointer-events: none;
        @extend %flexCenter;

        @include abs.screen(md) {
            inset: 1rem 1.2rem 0.8rem;
        }

        @include abs.screen(sm) {
            inset: 0.8rem 0.4rem 0.6rem;
        }

        &.is-night {
            .clock-hero__solar-sun {
                display: none;
            }

            .clock-hero__solar-moon {
                display: block;
            }

            .clock-hero__solar-progress {
                stroke: color-mix(in srgb, var(--primary-color, #ef4444) 36%, var(--text-color));
                opacity: 0.55;
            }

            .clock-hero__solar-halo {
                fill: color-mix(in srgb, var(--primary-color, #ef4444) 22%, var(--text-color));
                opacity: 0.25;
            }

            .clock-hero__solar-orb-bg {
                stroke: color-mix(in srgb, var(--primary-color, #ef4444) 34%, var(--border-color));
            }

            .clock-hero__solar-moon path {
                fill: color-mix(in srgb, var(--primary-color, #ef4444) 48%, var(--text-color));
            }
        }
    }

    &__solar-svg {
        width: 100%;
        height: 100%;
        max-width: 108rem;
        overflow: visible;
    }

    &__solar-track {
        fill: none;
        stroke: color-mix(in srgb, var(--text-color) 15%, transparent);
        stroke-width: 1.8;
        stroke-linecap: round;
    }

    &__solar-progress {
        fill: none;
        stroke: color-mix(in srgb, var(--primary-color, #ef4444) 62%, transparent);
        stroke-width: 2.2;
        stroke-linecap: round;
        transition: stroke 0.35s ease;
    }

    &__solar-anchor {
        fill: color-mix(in srgb, var(--text-color) 28%, transparent);
    }

    &__solar-time {
        font-family: inherit;
        font-size: 15px;
        font-weight: 600;
        letter-spacing: 0.02em;
        fill: color-mix(in srgb, var(--text-color) 56%, transparent);
        font-variant-numeric: tabular-nums;

        @include abs.screen(sm) {
            font-size: 18px;
        }
    }

    &__solar-orb {
        transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &__solar-halo {
        fill: color-mix(in srgb, var(--primary-color, #ef4444) 26%, transparent);
        filter: blur(5px);
    }

    &__solar-orb-bg {
        fill: var(--bg-surface);
        stroke: color-mix(in srgb, var(--primary-color, #ef4444) 42%, transparent);
        stroke-width: 1.4;
    }

    &__solar-sun {
        circle {
            fill: var(--primary-color, #ef4444);
        }

        line {
            stroke: var(--primary-color, #ef4444);
            stroke-width: 1.8;
            stroke-linecap: round;
        }
    }

    &__solar-moon {
        display: none;
    }

    // Lớp 4: Bộ số đồng hồ & Pill tọa độ nằm gọn trong lòng vòng cung
    &__stage-fg {
        position: relative;
        z-index: 4;
        @extend %flexColumnCenterAll;
        gap: 2rem;
        padding-top: 6rem;

        @include abs.screen(md) {
            gap: 1.5rem;
            padding-top: 4.4rem;
        }

        @include abs.screen(sm) {
            gap: 1.1rem;
            padding-top: 3.4rem;
        }
    }

    &__digits-row {
        @extend %inlineFlexCenter;
        align-items: baseline;
        gap: 1.2rem;
    }

    &__digits {
        @extend %inlineFlexCenter;
        align-items: baseline;
        font-size: clamp(5.2rem, 10.6vw, 13.2rem);
        font-weight: 800;
        line-height: 0.92;
        letter-spacing: -0.035em;
        // Màu chữ số đồng bộ theo theme hiện tại và đậm sâu hơn dấu ":"
        color: color-mix(in srgb, var(--primary-color, #ef4444) 74%, var(--text-color));
        font-variant-numeric: tabular-nums;
        text-shadow:
            0 0 2.4rem var(--bg-surface),
            0 0.4rem 1.6rem var(--bg-surface);
    }

    &__colon {
        padding: 0 0.45rem;
        // Cùng tông màu theme nhưng nhạt và dịu hơn chữ số để tạo chiều sâu
        color: color-mix(in srgb, var(--primary-color, #ef4444) 56%, var(--bg-surface));
        animation: pulse 2s ease-in-out infinite;
    }

    &__ampm {
        font-size: clamp(2rem, 3.2vw, 3.4rem);
        font-weight: 800;
        color: color-mix(in srgb, var(--primary-color, #ef4444) 82%, var(--text-color));
        text-transform: uppercase;
    }

    &__coord-badge {
        @extend %pillBadge;
        gap: 0.7rem;
        padding: 0.55rem 1.5rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
        text-decoration: none;
        font-variant-numeric: tabular-nums;
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }
    }

    &__coord-icon {
        width: 1.9rem;
        height: 1.9rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    &__coord-ext {
        font-size: 1.2rem;
        color: var(--primary-color);
        font-weight: 800;
    }

    &__meta {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: 1.6rem;
        padding-top: 1.6rem;
        border-top: 1px solid var(--border-color);
        font-size: 1.35rem;

        @include abs.screen(lg) {
            grid-template-columns: 1fr;
            text-align: center;
        }
    }

    &__meta-col {
        @extend %flexItemCenter;
        gap: 1rem;

        @include abs.screen(lg) {
            justify-content: center;
        }

        &--center {
            @extend %flexColumnCenterAll;
            gap: 0.25rem;
        }

        &--right {
            justify-content: flex-end;

            @include abs.screen(lg) {
                justify-content: center;
            }
        }
    }

    &__meta-icon {
        width: 1.7rem;
        height: 1.7rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    &__meta-label {
        color: var(--text-muted);
        font-weight: 600;
    }

    &__utc-badge,
    &__weather-chip,
    &__lunar-pill {
        @extend %pillBadge;
        gap: 0.55rem;
        padding: 0.45rem 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-color);
        text-decoration: none;
    }

    &__lunar-pill {
        color: var(--primary-color);
    }

    &__sun-line {
        @extend %inlineFlexCenter;
        gap: 0.55rem;
        color: var(--text-color);
        font-weight: 600;
    }

    &__date-line {
        color: var(--text-muted);
        font-weight: 500;
    }
}

// Style bổ sung cho Bento Tooltip gợi ý hành sự (dùng chung ở Hero pill & 12 Canh giờ)
.clock-advice-tooltip {
    width: 34rem !important;
    max-width: calc(100vw - 3.2rem);
}

.clock-tooltip-verdict {
    display: inline-block;
    padding: 0.25rem 0.9rem;
    border-radius: 99.9rem;
    font-size: 1.15rem;
    font-weight: 800;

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

    &--neutral {
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--text-color);
    }
}

.clock-tooltip-actions {
    @extend %flexColumn;
    gap: 0.35rem;
    width: 100%;
    padding: 0.75rem 0.95rem;
    border-radius: 1rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);

    &__row {
        display: block;
        font-size: 1.18rem;
        font-weight: 600;
        line-height: 1.45;
        color: var(--text-color);

        b {
            font-weight: 800;
        }

        &--do b {
            color: var(--status-good-text);
        }

        &--dont b {
            color: var(--status-bad-text);
        }
    }
}

// Dải 6 Thẻ Bento Giờ Quốc Tế
.clock-world-strip {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 1.2rem;
    padding-top: 1.6rem;
    border-top: 1px dashed var(--border-color);

    @include abs.screen(xl) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.8rem;
    }
}

.clock-world-card {
    @extend %bentoSubCard;
    @extend %bentoInteractive;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 0.8rem;
    padding: 1.4rem 1.5rem;
    text-align: left;

    &.is-active {
        background-color: var(--primary-color);
        border-color: var(--primary-hover);
        color: #ffffff;
        box-shadow: 0 0.8rem 2rem var(--shadow-color);

        .clock-world-card__city,
        .clock-world-card__time {
            color: #ffffff;
        }

        .clock-world-card__utc,
        .clock-world-card__tag {
            color: rgba(255, 255, 255, 0.9);
        }

        .clock-world-card__period-icon {
            filter: brightness(0) invert(1);
        }
    }

    &__top,
    &__bottom {
        @extend %flexBetween;
        width: 100%;
        gap: 0.6rem;
    }

    &__bottom {
        align-items: baseline;
    }

    &__city {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__utc {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %textNoWrap;
    }

    &__time {
        font-size: 2.15rem;
        font-weight: 800;
        line-height: 1;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__tag {
        @extend %inlineFlexCenter;
        gap: 0.4rem;
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %textNoWrap;
    }

    &__period-icon {
        width: 1.45rem;
        height: 1.45rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }
}

@media (prefers-reduced-motion: reduce) {
    .clock-hero__status-icon,
    .clock-hero__pin-pulse {
        animation: none !important;
    }

    .clock-hero__world-canvas,
    .clock-hero__solar-orb {
        transition: none !important;
    }
}
```

### \_clock-pillars.scss (505 dòng)

```scss
// scss/components/_clock-pillars.scss
@use "../abstracts" as abs;

@keyframes clockPillarFloat {
    0%,
    100% {
        transform: translateY(0) scale(1);
    }
    50% {
        transform: translateY(-3.5px) scale(1.06);
    }
}

@keyframes clockPillarHoverBounce {
    0%,
    100% {
        transform: translateY(0) rotate(0deg) scale(1);
    }
    50% {
        transform: translateY(-3px) rotate(6deg) scale(1.1);
    }
}

.clock-location-card {
    @extend %bentoCard;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 1.5rem;
    height: 100%;
    padding: 2.4rem 2.6rem;

    &__eyebrow-row {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__eyebrow {
        font-size: 1.2rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--primary-color);
    }

    &__map-link {
        @extend %pillBadge;
        gap: 0.45rem;
        padding: 0.35rem 1.05rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.18rem;
        font-weight: 700;
        color: var(--text-color);
        text-decoration: none;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
            background-color: var(--body-bg);
            transform: translateY(-1px);
        }
    }

    &__map-icon {
        width: 1.4rem;
        height: 1.4rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
    }

    &__city {
        margin-top: 0.6rem;
        font-size: clamp(2.4rem, 2.9vw, 3.3rem);
        font-weight: 800;
        line-height: 1.15;
        color: var(--text-color);
    }

    &__quote {
        margin-top: 0.6rem;
        font-size: 1.3rem;
        line-height: 1.5;
        color: var(--text-muted);
    }

    &__stats {
        @extend %gridCols2;
        gap: 1rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__stat-box {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 0.25rem;
        padding: 1.1rem 1.3rem;
        border-radius: 1.4rem;
    }

    &__stat-label {
        font-size: 1.15rem;
        color: var(--text-muted);
    }

    &__stat-val {
        font-size: 1.32rem;
        font-weight: 700;
        color: var(--text-color);
    }
}

// Khối Đo Năng Lượng Canh Giờ (<meter>)
.clock-energy {
    @extend %flexColumn;
    gap: 0.75rem;
    padding: 1.35rem 1.55rem;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1px solid var(--primary-color);
    border-radius: 1.8rem;
    @extend %transTheme;

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__title-wrap {
        @extend %flexItemCenter;
        gap: 0.8rem;
    }

    &__icon {
        width: 2rem;
        height: 2rem;
        object-fit: contain;
        filter: var(--icon-filter);
    }

    &__label {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__badge {
        @extend %pillBadge;
        padding: 0.3rem 1rem;
        background-color: var(--primary-color);
        color: #ffffff;
    }

    &__meter {
        width: 100%;
        height: 0.95rem;
        border-radius: 99.9rem;
        overflow: hidden;
        accent-color: var(--primary-color);

        &::-webkit-meter-bar {
            background: var(--body-bg);
            border-radius: 99.9rem;
            border: 1px solid var(--border-color);
        }

        &::-webkit-meter-optimum-value,
        &::-webkit-meter-suboptimum-value,
        &::-webkit-meter-even-less-good-value {
            background: var(--primary-color);
            border-radius: 99.9rem;
        }
    }

    &__desc {
        font-size: 1.24rem;
        font-weight: 600;
        line-height: 1.45;
        color: var(--text-muted);
    }
}

// Khối Gợi Ý Hành Sự Cá Nhân Hóa (Thay thế 4 chip địa danh thừa)
.clock-advice-box {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 0.85rem;
    padding: 1.4rem 1.55rem;
    border-radius: 1.8rem;
    border-width: 1.5px;

    &[data-verdict="good"] {
        border-color: var(--status-good-border);

        .clock-advice-box__verdict {
            background-color: var(--status-good-bg);
            border-color: var(--status-good-border);
            color: var(--status-good-text);
        }
    }

    &[data-verdict="bad"] {
        border-color: var(--status-bad-border);

        .clock-advice-box__verdict {
            background-color: var(--status-bad-bg);
            border-color: var(--status-bad-border);
            color: var(--status-bad-text);
        }
    }

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.6rem;
    }

    &__title {
        font-size: 1.25rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--primary-color);
    }

    &__verdict {
        @extend %pillBadge;
        padding: 0.25rem 0.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.12rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__personal {
        font-size: 1.25rem;
        font-weight: 700;
        line-height: 1.45;
        color: var(--text-color);
    }

    &__rows {
        @extend %flexColumn;
        gap: 0.4rem;
    }

    &__line {
        font-size: 1.22rem;
        font-weight: 600;
        line-height: 1.45;
        color: var(--text-muted);

        strong {
            font-weight: 800;
            color: var(--text-color);
        }

        &--do strong {
            color: var(--status-good-text);
        }

        &--dont strong {
            color: var(--status-bad-text);
        }
    }

    &__foot {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
        padding-top: 0.7rem;
        border-top: 1px dashed var(--border-color);
    }

    &__cta {
        font-size: 1.18rem;
        font-weight: 800;
        color: var(--primary-color);
        text-decoration: none;

        &:hover {
            text-decoration: underline;
        }

        &[hidden] {
            display: none !important;
        }
    }

    &__detail-btn {
        margin-left: auto;
        font-size: 1.18rem;
        font-weight: 800;
        color: var(--text-color);
        cursor: pointer;
        @extend %transTheme;

        &:hover {
            color: var(--primary-color);
        }
    }
}

// 4 Ô Bento Tứ Trụ có Animation Icon Con Giáp & Bấm mở Modal giải thích
.clock-pillars {
    height: 100%;

    &__grid {
        @extend %gridCols2;
        gap: 1.6rem;
        height: 100%;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }
}

.clock-pillar-card {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    overflow: hidden;
    justify-content: space-between;
    gap: 1.4rem;
    padding: 2.2rem;
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-3px);
        box-shadow: 0 1rem 2.4rem var(--shadow-color);

        .clock-pillar-card__bg-zodiac {
            opacity: 0.24;
            transform: scale(1.08) rotate(0deg);
        }

        .clock-pillar-card__zodiac {
            animation: clockPillarHoverBounce 0.9s ease-in-out infinite;
        }

        .clock-pillar-card__hint {
            opacity: 1;
            transform: translateX(0);
        }
    }

    &--highlight {
        background-color: var(--primary-color);
        border-color: var(--primary-hover);
        color: #ffffff;
        box-shadow: 0 0.8rem 2.2rem var(--shadow-color);

        .clock-pillar-card__tag,
        .clock-pillar-card__range,
        .clock-pillar-card__canchi,
        .clock-pillar-card__sub,
        .clock-pillar-card__napam,
        .clock-pillar-card__hint {
            color: #ffffff;
        }

        .clock-pillar-card__icon-box {
            background-color: rgba(255, 255, 255, 0.18);
            border-color: rgba(255, 255, 255, 0.35);
        }

        .clock-pillar-card__zodiac {
            filter: brightness(0) invert(1);
            animation: clockPillarFloat 2.8s ease-in-out infinite;
        }

        .clock-pillar-card__badge {
            background-color: rgba(255, 255, 255, 0.22);
            color: #ffffff;
        }

        .clock-pillar-card__bg-zodiac {
            opacity: 0.18;
            filter: var(--zodiac-filter-active);
        }
    }

    &__head,
    &__foot {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__foot-right {
        @extend %flexItemCenter;
        gap: 0.65rem;
    }

    &__hint {
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--primary-color);
        opacity: 0.72;
        transform: translateX(-2px);
        transition:
            opacity 0.2s ease,
            transform 0.2s ease;
    }

    &__body {
        position: relative;
        z-index: 2;
        @extend %flexItemCenter;
        gap: 1.4rem;
    }

    &__icon-box {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 5.4rem;
        height: 5.4rem;
        border-radius: 1.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
    }

    &__zodiac {
        width: 3.6rem;
        height: 3.6rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        will-change: transform;
    }

    &__title-group {
        @extend %flexColumn;
        gap: 0.25rem;
        min-width: 0;
    }

    &__tag {
        font-size: 1.3rem;
        font-weight: 700;
        text-transform: uppercase;
        color: var(--text-muted);
    }

    &__range {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
    }

    &__canchi {
        font-size: 2.6rem;
        font-weight: 800;
        line-height: 1.1;
        color: var(--primary-color);
    }

    &__sub {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &__napam {
        font-size: 1.35rem;
        font-weight: 600;
        color: var(--text-color);
    }

    &__badge {
        @extend %pillBadge;
        padding: 0.4rem 1rem;
        background-color: var(--bg-surface);
        font-weight: 700;
        color: var(--text-color);
    }

    &__bg-zodiac {
        @extend %bentoWatermark;
        right: 0.8rem;
        bottom: 0.6rem;
        width: 6.8rem;
        height: 6.8rem;
        opacity: 0.11;
    }
}

@media (prefers-reduced-motion: reduce) {
    .clock-pillar-card__zodiac {
        animation: none !important;
    }
}
```

### \_clock-zodiac.scss (306 dòng)

```scss
// scss/components/_clock-zodiac.scss
@use "../abstracts" as abs;

.clock-zodiac-section {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    gap: 1.8rem;
    padding: 2.6rem;

    @include abs.screen(sm) {
        padding: 1.6rem;
    }

    &__header {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.4rem;
    }

    &__title {
        font-size: 2rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.4rem;
        font-size: 1.35rem;
        color: var(--text-muted);
    }

    &__filters {
        @extend %flexWrapGap;
    }

    &__filter-btn {
        @extend %filterChip;
        gap: 0.7rem;
        height: 3.8rem;
        border-width: 1px;
        font-size: 1.3rem;
        font-weight: 700;

        &[data-hour-filter="good"] .clock-zodiac-section__dao-icon {
            @extend %animHoangDaoSun;
        }

        &[data-hour-filter="bad"] .clock-zodiac-section__dao-icon {
            @extend %animHacDaoMoon;
        }

        &:hover,
        &.is-active {
            .clock-zodiac-section__dao-icon {
                filter: brightness(0) invert(1);
            }
        }
    }

    &__dao-icon {
        width: 1.75rem;
        height: 1.75rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;
    }
}

.clock-zodiac-grid {
    @extend %gridCols4;
    gap: 1.4rem;

    @include abs.screen(xl) {
        grid-template-columns: repeat(3, 1fr);
    }

    @include abs.screen(md) {
        grid-template-columns: repeat(2, 1fr);
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

// overflow: visible để Bento Tooltip gợi ý hành sự bật lên không bị cắt mép
.clock-zodiac-card {
    @extend %bentoSubCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    justify-content: space-between;
    min-height: 13.4rem;
    padding: 1.7rem 1.8rem;
    border-radius: 2rem;
    text-align: left;
    cursor: pointer;
    @extend %transInteractive;

    &__bg {
        @extend %absCover;
        overflow: hidden;
        border-radius: inherit;
        pointer-events: none;
        z-index: 1;
    }

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-3px);
        box-shadow: 0 0.8rem 2rem var(--shadow-color);
        z-index: 45;

        .clock-zodiac-card__img {
            opacity: 0.45;
            transform: scale(1.08) rotate(0deg);
        }
    }

    &.is-current {
        background-color: var(--primary-color);
        border-color: var(--primary-hover);
        color: #ffffff;
        box-shadow: 0 1rem 2.6rem var(--shadow-color);

        .clock-zodiac-card__name,
        .clock-zodiac-card__canchi,
        .clock-zodiac-card__fortune,
        .clock-zodiac-card__lucdieu {
            color: #ffffff;
        }

        .clock-zodiac-card__utc {
            color: rgba(255, 255, 255, 0.88);
        }

        .clock-zodiac-card__element-tag {
            background-color: rgba(255, 255, 255, 0.2);
            border-color: rgba(255, 255, 255, 0.35);
            color: #ffffff;
        }

        .clock-zodiac-card__dao-icon {
            filter: brightness(0) invert(1);
        }

        .clock-zodiac-card__img {
            opacity: 0.26;
            filter: brightness(0) invert(1);
        }

        // Khóa lại màu chữ bên trong Tooltip khi thẻ nền đang là màu chính
        .bento-tooltip {
            color: var(--tooltip-text, var(--text-color));
        }
    }

    &.is-selected:not(.is-current) {
        border: 2px solid var(--primary-color);
        background-color: var(--primary-soft-bg, var(--body-bg));
        box-shadow: 0 0.6rem 1.8rem var(--shadow-color);
    }

    &.is-dimmed {
        opacity: 0.22;
        transform: scale(0.97);
    }

    &__top,
    &__bottom {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 0.6rem;
        width: 100%;
    }

    &__bottom {
        align-items: flex-end;
        margin-top: auto;
    }

    &__name-wrap {
        @extend %flexItemCenter;
        gap: 0.55rem;
        min-width: 0;
    }

    &__state-pill {
        padding: 0.16rem 0.65rem;
        border-radius: 99.9rem;
        font-size: 1rem;
        font-weight: 800;
        line-height: 1.2;
        @extend %textNoWrap;

        &--live {
            background-color: rgba(255, 255, 255, 0.24);
            border: 1px solid rgba(255, 255, 255, 0.45);
            color: #ffffff;
        }

        &--view {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__mid {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.35rem;
        margin: 0.4rem 0;
    }

    &__name {
        font-size: 1.45rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__utc {
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
        @extend %textNoWrap;
    }

    &__element-tag {
        display: inline-block;
        width: fit-content;
        padding: 0.2rem 0.85rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__lucdieu {
        font-size: 1.22rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__canchi {
        font-size: 2.55rem;
        font-weight: 800;
        line-height: 1.05;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
    }

    &__fortune {
        @extend %inlineFlexCenter;
        gap: 0.45rem;
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-muted);

        &--good {
            color: var(--status-warn-text, #b45309);
        }
    }

    &__dao-icon {
        width: 1.6rem;
        height: 1.6rem;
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

    &__img {
        @extend %bentoWatermark;
        right: 0.8rem;
        bottom: 0.6rem;
        width: 5.4rem;
        height: 5.4rem;
        opacity: 0.16;
        transform: scale(0.88) rotate(-8deg);
    }
}

@media (prefers-reduced-motion: reduce) {
    .clock-zodiac-section__dao-icon,
    .clock-zodiac-card__dao-icon {
        animation: none !important;
    }
}
```

### \_converter-modal.scss (818 dòng)

```scss
// scss/components/_converter-modal.scss
@use "../abstracts" as abs;

.converter-modal {
    @extend %fixedCover;
    @extend %flexCenter;
    z-index: 90;
    padding: 2.4rem;

    @include abs.screen(sm) {
        padding: 1rem;
    }

    &__backdrop {
        @extend %absCover;
        background-color: var(--overlay-bg);
        backdrop-filter: blur(6px);
    }

    &__dialog {
        @extend %bentoCardElevated;
        @extend %flexColumn;
        @extend %animDropdownFadeIn;
        position: relative;
        z-index: 2;
        width: 100%;
        max-width: 112rem;
        max-height: calc(100vh - 4rem);
        overflow-y: auto;
        padding: 3.2rem 3.6rem;
        border-radius: 3rem;
        box-shadow: 0 2.4rem 6.4rem var(--shadow-color);
        gap: 2.2rem;

        @include abs.screen(xl) {
            max-width: 96rem;
            padding: 2.6rem 2.8rem;
        }

        @include abs.screen(lg) {
            max-width: 76rem;
            padding: 2.2rem;
        }

        @include abs.screen(sm) {
            padding: 1.6rem;
            border-radius: 2rem;
            gap: 1.6rem;
            max-height: calc(100vh - 2rem);
        }
    }

    &__header {
        @extend %flexBetween;
        align-items: center;
        flex-wrap: wrap;
        gap: 2rem;
        padding-top: 0.4rem;
        padding-bottom: 2.2rem;
        border-bottom: 1px solid var(--border-color);
    }

    &__title-wrap {
        @extend %flexColumn;
        gap: 1rem;
    }

    &__badge {
        @extend %pillBadge;
        width: fit-content;
        padding: 0.45rem 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-weight: 700;
        color: var(--primary-color);
        text-transform: uppercase;
        letter-spacing: 0.05em;

        &-icon {
            width: 1.5rem;
            height: 1.5rem;
        }
    }

    &__title {
        font-size: 2.6rem;
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);

        @include abs.screen(sm) {
            font-size: 2rem;
        }
    }

    &__tabs {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 0.6rem;
        padding: 0.5rem;
        min-width: 42rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.6rem;

        @include abs.screen(md) {
            order: 3;
            width: 100%;
            min-width: 0;
        }
    }

    &__tab {
        @extend %inlineFlexCenter;
        height: 4.2rem;
        padding: 0 1.8rem;
        border-radius: 1.2rem;
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %textNoWrap;
        @extend %transTheme;

        &:hover {
            color: var(--text-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        }
    }

    &__close-btn {
        @extend %inlineFlexCenter;
        width: 4.4rem;
        height: 4.4rem;
        border-radius: 1.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.7rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: rotate(90deg);
        }
    }

    // Bộ 4 Cột Đồng Phẳng (Ngày | Tháng | Năm | Chế độ Tháng Nhuận)
    &__control-bar {
        @extend %bentoSubCard;
        padding: 1.8rem 2rem;
        border-radius: 2.2rem;
    }

    &__pickers {
        @extend %gridCols4;
        gap: 1.6rem;

        @include abs.screen(lg) {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.2rem;
        }

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__field {
        @extend %flexColumn;
        gap: 0.6rem;
        position: relative;
    }

    &__label {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 0.04em;
        padding-left: 0.4rem;
    }

    &__dropdown {
        position: relative;
    }

    &__summary {
        @extend %flexBetween;
        height: 4.8rem;
        padding: 0 1.6rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 1.4rem;
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        user-select: none;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
        }

        &-main {
            @extend %flexItemCenter;
            gap: 0.9rem;
        }

        &-icon {
            width: 1.9rem;
            height: 1.9rem;
            opacity: 0.8;
        }
    }

    &__arrow {
        width: 1.6rem;
        height: 1.6rem;
        @extend %transBurgerBar;
    }

    &__dropdown[open] &__summary {
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &__dropdown[open] &__arrow {
        transform: rotate(180deg);
    }

    &__leap-toggle {
        @extend %flexYCenterLeft;
        gap: 1rem;
        width: 100%;
        height: 4.8rem;
        padding: 0 1.6rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 1.4rem;
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        @extend %transTheme;

        &:hover:not(.is-disabled) {
            border-color: var(--primary-color);
        }

        &.is-active {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, rgba(245, 158, 11, 0.1));
            color: var(--primary-color);
        }

        &.is-disabled {
            opacity: 0.7;
            cursor: default;
            background-color: var(--body-bg);
            border-style: dashed;
        }
    }

    &__checkbox {
        width: 1.8rem;
        height: 1.8rem;
        accent-color: var(--primary-color);
        pointer-events: none;
        @extend %flexItemFixed;
    }

    &__leap-text {
        @extend %textEllipsis;
    }

    // Popover Lưới Bento cho Ngày / Tháng / Năm
    &__popover {
        @extend %bentoCardElevated;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        left: 0;
        z-index: 80;
        width: 100%;
        min-width: 28rem;
        padding: 1.4rem;
        border-radius: 1.8rem;
        box-shadow: 0 1.6rem 3.6rem var(--shadow-color);

        &--day {
            min-width: 32rem;

            @include abs.screen(sm) {
                min-width: 100%;
            }
        }

        &--year {
            right: 0;
            left: auto;

            @include abs.screen(md) {
                left: 0;
                right: auto;
            }
        }
    }

    &__popover-head {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-muted);
        text-align: center;
        margin-bottom: 1rem;
        padding-bottom: 0.6rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__year-nav {
        @extend %flexBetween;
        margin-bottom: 1rem;
        padding-bottom: 0.6rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__year-step {
        @extend %inlineFlexCenter;
        width: 3.4rem;
        height: 3.4rem;
        border-radius: 0.8rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__year-range-label {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    &__grid-options {
        display: grid;
        gap: 0.6rem;

        &--days {
            grid-template-columns: repeat(7, 1fr);
        }

        &--months {
            grid-template-columns: repeat(3, 1fr);
        }

        &--years {
            grid-template-columns: repeat(4, 1fr);
        }
    }

    &__option-btn {
        @extend %inlineFlexCenter;
        width: 100%;
        height: 3.8rem;
        padding: 0 0.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1rem;
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }

        &.is-selected {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1rem var(--shadow-color);
        }
    }

    // 3. Khối Bento Dashboard Kết quả
    &__bento-body {
        @extend %flexColumn;
        gap: 1.8rem;
    }

    &__hero-compare {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: 1.8rem;

        @include abs.screen(md) {
            grid-template-columns: 1fr;
            gap: 1.2rem;
        }
    }

    &__date-card {
        @extend %bentoSubCard;
        @extend %flexColumn;
        position: relative;
        overflow: hidden;
        justify-content: space-between;
        min-height: 14.2rem;
        gap: 0.8rem;
        padding: 2.2rem 2.4rem;
        border-width: 1.5px;
        border-radius: 2.2rem;

        &--lunar {
            background-color: var(--body-bg);
            border-color: var(--primary-color);
            box-shadow: 0 0.8rem 2.4rem var(--shadow-color);
        }
    }

    &__date-top {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 1rem;
    }

    &__date-tag {
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 0.04em;
    }

    &__date-badge {
        @extend %pillBadge;
        padding: 0.4rem 1.2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        color: var(--text-color);

        &--primary {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__date-num {
        position: relative;
        z-index: 2;
        font-size: 3.8rem;
        font-weight: 800;
        line-height: 1.05;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;

        @include abs.screen(sm) {
            font-size: 2.8rem;
        }
    }

    &__date-sub {
        position: relative;
        z-index: 2;
        font-size: 1.4rem;
        font-weight: 600;
        color: var(--text-color);
    }

    &__date-watermark {
        position: absolute;
        right: 1.6rem;
        bottom: 1rem;
        width: 6.4rem;
        height: 6.4rem;
        opacity: 0.07;
        pointer-events: none;
    }

    &__date-zodiac {
        @extend %bentoWatermark;
        right: 1.4rem;
        bottom: 0.8rem;
        width: 7rem;
        height: 7rem;
        opacity: 0.22;
        transform: rotate(-8deg);
    }

    &__swap-btn {
        @extend %inlineFlexCenter;
        width: 4.8rem;
        height: 4.8rem;
        border-radius: 50%;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 2rem;
        font-weight: 800;
        box-shadow: 0 0.8rem 2rem var(--shadow-color);
        margin: 0 auto;
        @extend %transInteractive;

        &:hover {
            background-color: var(--primary-hover);
            transform: rotate(180deg) scale(1.08);
        }
    }

    &__stats-grid {
        @extend %gridCols4;
        gap: 1.6rem;

        @include abs.screen(lg) {
            grid-template-columns: repeat(2, 1fr);
        }

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__stat-card {
        @extend %bentoSubCard;
        @extend %bentoInteractive;
        @extend %flexItemCenter;
        position: relative;
        overflow: hidden;
        min-height: 11.6rem;
        gap: 1.5rem;
        padding: 1.8rem 2rem;
        border-radius: 2rem;

        &:hover .converter-modal__stat-bg-zodiac {
            opacity: 0.22;
            transform: scale(1.08) rotate(0deg);
        }
    }

    &__stat-icon-box {
        position: relative;
        z-index: 2;
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 5.2rem;
        height: 5.2rem;
        border-radius: 1.5rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
    }

    &__stat-zodiac {
        width: 3.4rem;
        height: 3.4rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
    }

    &__stat-element-icon {
        width: 2.8rem;
        height: 2.8rem;
        object-fit: contain;
    }

    &__stat-content {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        justify-content: center;
        gap: 0.45rem;
        min-width: 0;
    }

    &__stat-label {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %textNoWrap;
    }

    &__stat-value {
        font-size: 1.8rem;
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);
    }

    &__stat-sub {
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--primary-color);
    }

    &__stat-bg-zodiac {
        @extend %bentoWatermark;
        right: 0.6rem;
        bottom: 0.4rem;
        width: 5.6rem;
        height: 5.6rem;
        opacity: 0.1;
    }

    &__hours-section {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 1.6rem;
        padding: 2rem 2.2rem;
        border-radius: 2.2rem;
    }

    &__hours-head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.2rem;
    }

    &__hours-title-group {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 1.2rem;
    }

    &__fortune-pill {
        @extend %pillBadge;
        gap: 0.7rem;
        padding: 0.5rem 1.4rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.3rem;
        color: var(--text-color);

        &[data-fortune="good"] {
            border-color: rgba(234, 179, 8, 0.5);
            background-color: rgba(234, 179, 8, 0.12);

            .converter-modal__fortune-dot {
                background-color: #eab308;
                box-shadow: 0 0 0 3px rgba(234, 179, 8, 0.25);
            }
        }

        &[data-fortune="bad"] {
            border-color: rgba(107, 114, 128, 0.4);

            .converter-modal__fortune-dot {
                background-color: #6b7280;
            }
        }
    }

    &__fortune-dot {
        width: 0.9rem;
        height: 0.9rem;
        border-radius: 50%;
        background-color: var(--primary-color);
    }

    &__hours-heading {
        font-size: 1.65rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__hours-note {
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__hours-grid {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: 1.4rem;

        @include abs.screen(lg) {
            grid-template-columns: repeat(3, 1fr);
        }

        @include abs.screen(sm) {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
        }
    }

    &__hour-card {
        position: relative;
        overflow: hidden;
        @extend %flexColumn;
        justify-content: space-between;
        min-height: 10.4rem;
        padding: 1.5rem 1.6rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 1.6rem;
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            transform: translateY(-3px);
            box-shadow: 0 0.8rem 1.8rem var(--shadow-color);

            .converter-modal__hour-zodiac {
                opacity: 0.45;
                transform: scale(1.1) rotate(0deg);
            }
        }
    }

    &__hour-top {
        position: relative;
        z-index: 2;
        @extend %flexItemCenter;
        gap: 0.7rem;
    }

    &__hour-dot {
        width: 0.8rem;
        height: 0.8rem;
        border-radius: 50%;
        background-color: #eab308;
        box-shadow: 0 0 0 2px rgba(234, 179, 8, 0.22);
        @extend %flexItemFixed;
    }

    &__hour-name {
        font-size: 1.65rem;
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);
    }

    &__hour-time {
        position: relative;
        z-index: 2;
        margin-top: auto;
        padding-top: 0.8rem;
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__hour-zodiac {
        @extend %bentoWatermark;
        right: 0.6rem;
        bottom: 0.5rem;
        width: 4.6rem;
        height: 4.6rem;
        opacity: 0.2;
        transform: rotate(-8deg);
    }

    // 4. Footer Modal
    &__footer {
        @extend %flexBetween;
        gap: 1.4rem;
        padding-top: 0.4rem;

        @include abs.screen(sm) {
            flex-direction: column;

            .btn {
                width: 100%;
            }
        }
    }

    &__today-btn {
        height: 4.8rem;
        padding: 0 2.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.45rem;
        color: var(--text-color);

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__jump-btn {
        @extend %flexItemFluid;
        height: 4.8rem;
        padding: 0 2.6rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.55rem;
        font-weight: 700;
        box-shadow: 0 0.8rem 2rem var(--shadow-color);

        &:hover {
            background-color: var(--primary-hover);
            transform: translateY(-1px);
        }
    }
}
```

### \_date-time.scss (858 dòng)

```scss
// scss/components/_date-time.scss
// Cụm Bento Pill: Ngày + Giờ + Thời tiết (Open-Meteo) với vòng sáng dạ quang 60s & hệ animation thời tiết
@use "../abstracts" as abs;

@property --datetime-orbit-angle {
    syntax: "<angle>";
    inherits: false;
    initial-value: 0deg;
}

@keyframes datetimeOrbitSpin {
    from {
        --datetime-orbit-angle: 0deg;
    }
    to {
        --datetime-orbit-angle: 360deg;
    }
}

@keyframes wxSunSpin {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}

@keyframes wxMoonRock {
    0%,
    100% {
        transform: rotate(-7deg) scale(1);
    }
    50% {
        transform: rotate(7deg) scale(1.06);
    }
}

@keyframes wxCloudDrift {
    0%,
    100% {
        transform: translateX(-2px);
    }
    50% {
        transform: translateX(2.5px);
    }
}

@keyframes wxRainBob {
    0%,
    100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-2.5px);
    }
}

@keyframes wxStormFlash {
    0%,
    84%,
    100% {
        transform: translateY(0) scale(1);
        opacity: 1;
    }
    42% {
        transform: translateY(-2px) scale(1.03);
    }
    88% {
        transform: translateY(-1px) scale(1.08);
        opacity: 0.72;
    }
    92% {
        transform: translateY(0) scale(1.05);
        opacity: 1;
    }
}

@keyframes wxDotPulse {
    0% {
        box-shadow: 0 0 0 0 color-mix(in srgb, var(--wx-alert-color, var(--primary-color)) 55%, transparent);
    }
    70% {
        box-shadow: 0 0 0 5px transparent;
    }
    100% {
        box-shadow: 0 0 0 0 transparent;
    }
}

@keyframes wxMetricRainTilt {
    0%,
    100% {
        transform: translateY(0) rotate(0deg);
    }
    50% {
        transform: translateY(-1.5px) rotate(-6deg);
    }
}

@keyframes wxMetricAqiBreathe {
    0%,
    100% {
        transform: scale(1);
        opacity: 0.88;
    }
    50% {
        transform: scale(1.1);
        opacity: 1;
    }
}

@keyframes wxMetricWindSway {
    0%,
    100% {
        transform: translateX(-1.5px);
    }
    50% {
        transform: translateX(2.5px);
    }
}

@keyframes wxCardStaggerIn {
    from {
        opacity: 0;
        transform: translateY(0.6rem);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.header__datetime-wrapper {
    position: relative;
    @extend %flexItemCenter;
    gap: 1.2rem;
    height: 4.2rem;
    padding: 0 1.3rem;
    // Khóa nền đặc để lớp dạ quang ::after (z-index: -1) chỉ tỏa ra mép ngoài, không lem vào trong chữ
    background: linear-gradient(var(--bg-surface), var(--bg-surface)), var(--body-bg);
    border: 1px solid var(--border-color);
    border-radius: 99.9rem;
    font-size: 1.35rem;
    font-weight: 600;
    color: var(--text-color);
    @extend %transTheme;

    // Phương án A: Vòng sáng 60s gồm lõi viền nét (::before) + vầng dạ quang ngoài (::after)
    &::before,
    &::after {
        content: "";
        position: absolute;
        border-radius: inherit;
        background: conic-gradient(
            from var(--datetime-orbit-angle),
            transparent 0deg,
            transparent 230deg,
            color-mix(in srgb, var(--primary-color) 36%, transparent) 295deg,
            var(--primary-color) 340deg,
            color-mix(in srgb, var(--primary-color) 30%, #ffffff) 354deg,
            transparent 360deg
        );
        pointer-events: none;
        animation: datetimeOrbitSpin 60s linear infinite;
        animation-delay: var(--orbit-delay, 0s);
    }

    // Lõi viền sáng sắc nét ôm sát mép ngoài pill
    &::before {
        inset: -1.5px;
        z-index: 2;
        padding: 2px;
        -webkit-mask:
            linear-gradient(#ffffff 0 0) content-box,
            linear-gradient(#ffffff 0 0);
        -webkit-mask-composite: xor;
        mask:
            linear-gradient(#ffffff 0 0) content-box,
            linear-gradient(#ffffff 0 0);
        mask-composite: exclude;
    }

    // Dạ quang tỏa gọn phía sau pill (bị nền đặc của pill che bên trong nên không lem vào giờ)
    &::after {
        inset: -2.5px;
        z-index: -1;
        filter: blur(5.5px);
        opacity: 0.5;
        transition: opacity 0.25s ease;
    }

    &:hover {
        border-color: color-mix(in srgb, var(--primary-color) 28%, var(--border-color));

        &::after {
            opacity: 0.85;
        }
    }

    @include abs.screen(xl) {
        gap: 1rem;
        padding: 0 1.1rem;
    }

    @include abs.screen(md) {
        height: 3.8rem;
        padding: 0 0.95rem;
    }

    @include abs.screen(sm) {
        display: none;
    }
}

.header__date-group,
.header__time-group {
    @extend %flexItemCenter;
    gap: 0.7rem;
    @extend %textNoWrap;
}

.header__date-group {
    @include abs.screen(xl) {
        display: none;
    }
}

.header__time-group {
    padding-left: 1.2rem;
    border-left: 1px solid var(--border-color);
    font-variant-numeric: tabular-nums;

    @include abs.screen(xl) {
        padding-left: 0;
        border-left: none;
    }

    @include abs.screen(lg) {
        display: none;
    }
}

// ==========================================================================
// CỤM THỜI TIẾT OPEN-METEO (HOVER: BENTO TOOLTIP | CLICK: POPOVER | TOAST)
// ==========================================================================
.header__weather-group {
    position: relative;
    @extend %flexItemCenter;
    padding-left: 1.2rem;
    border-left: 1px solid var(--border-color);

    @include abs.screen(lg) {
        padding-left: 0;
        border-left: none;
    }

    &[data-severity="rain"] {
        --wx-alert-color: #0ea5e9;
    }

    &[data-severity="warn"] {
        --wx-alert-color: #f59e0b;
    }

    &[data-severity="danger"] {
        --wx-alert-color: var(--color-danger);
    }

    // Animation riêng theo từng kiểu thời tiết cho cả icon Header lẫn icon Hero trong Popover
    &[data-wx-kind="clear-day"] .header__weather-icon,
    &[data-wx-kind="clear-day"] .header__weather-hero-icon {
        animation: wxSunSpin 18s linear infinite;
    }

    &[data-wx-kind="clear-night"] .header__weather-icon,
    &[data-wx-kind="clear-night"] .header__weather-hero-icon {
        animation: wxMoonRock 4.5s ease-in-out infinite;
    }

    &[data-wx-kind="cloudy"] .header__weather-icon,
    &[data-wx-kind="cloudy"] .header__weather-hero-icon,
    &[data-wx-kind="fog"] .header__weather-icon,
    &[data-wx-kind="fog"] .header__weather-hero-icon {
        animation: wxCloudDrift 4.2s ease-in-out infinite;
    }

    &[data-wx-kind="rain"] .header__weather-icon,
    &[data-wx-kind="rain"] .header__weather-hero-icon,
    &[data-wx-kind="heavy-rain"] .header__weather-icon,
    &[data-wx-kind="heavy-rain"] .header__weather-hero-icon {
        animation: wxRainBob 2.4s ease-in-out infinite;
    }

    &[data-wx-kind="storm"] .header__weather-icon,
    &[data-wx-kind="storm"] .header__weather-hero-icon {
        animation: wxStormFlash 3s ease-in-out infinite;
    }
}

.header__weather-details {
    position: relative;

    // Trồi mượt từng thẻ bên trong Popover khi bấm mở
    &[open] .header__weather-hero {
        animation: wxCardStaggerIn 0.28s ease both;
    }

    &[open] .header__weather-metric {
        animation: wxCardStaggerIn 0.3s ease both;

        &:nth-child(1) {
            animation-delay: 0.04s;
        }
        &:nth-child(2) {
            animation-delay: 0.08s;
        }
        &:nth-child(3) {
            animation-delay: 0.12s;
        }
        &:nth-child(4) {
            animation-delay: 0.16s;
        }
    }
}

.header__weather-summary {
    @extend %inlineFlexCenter;
    gap: 0.55rem;
    height: 3.2rem;
    padding: 0 0.5rem;
    border-radius: 99.9rem;
    cursor: pointer;
    user-select: none;
    color: var(--text-color);
    font-variant-numeric: tabular-nums;
    @extend %transTheme;

    &:hover,
    &:focus-visible {
        color: var(--primary-color);
    }

    // Bento Tooltip xổ xuống dưới Header (không bay ra ngoài mép trên màn hình)
    &.has-bento-tooltip > .bento-tooltip {
        top: calc(100% + 1.4rem);
        bottom: auto;
        left: auto;
        right: -1.2rem;
        z-index: 80;
        width: 29rem;
        transform: translateY(-0.5rem);

        &::after {
            top: auto;
            bottom: 100%;
            left: auto;
            right: 2.8rem;
            transform: none;
            border-color: transparent transparent var(--tooltip-border, var(--primary-color)) transparent;
        }
    }

    @media (hover: hover) {
        &.has-bento-tooltip:hover > .bento-tooltip,
        &.has-bento-tooltip:focus-visible > .bento-tooltip {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
    }
}

.header__weather-details[open] .header__weather-summary {
    color: var(--primary-color);

    > .bento-tooltip {
        display: none;
    }
}

.header__weather-icon-wrap {
    position: relative;
    @extend %inlineFlexCenter;
    width: 2.1rem;
    height: 2.1rem;
    @extend %flexItemFixed;
}

.header__weather-icon {
    width: 2.1rem;
    height: 2.1rem;
    object-fit: contain;
    filter: var(--zodiac-filter);
    will-change: transform;
}

.header__weather-dot {
    position: absolute;
    top: -0.2rem;
    right: -0.25rem;
    width: 0.85rem;
    height: 0.85rem;
    border-radius: 50%;
    background-color: var(--wx-alert-color, var(--primary-color));
    border: 1.5px solid var(--bg-surface);
    animation: wxDotPulse 2.2s ease-out infinite;
}

.header__weather-temp {
    font-size: 1.35rem;
    font-weight: 800;
    @extend %textNoWrap;
}

// Tầng 2: Popover chi tiết thời tiết (mở khi click)
.header__weather-popover {
    @extend %bentoCardElevated;
    @extend %flexColumn;
    @extend %animDropdownFadeIn;
    position: absolute;
    top: calc(100% + 1.4rem);
    right: -1.2rem;
    z-index: 78;
    width: 34rem;
    max-width: calc(100vw - 2.4rem);
    padding: 1.5rem;
    gap: 1.2rem;
    border-radius: 2rem;
    box-shadow: 0 1.6rem 3.8rem var(--shadow-color);
    text-align: left;
    white-space: normal;
}

.header__weather-head {
    @extend %flexBetween;
    gap: 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--border-color);
}

.header__weather-place {
    @extend %flexColumn;
    gap: 0.2rem;
    min-width: 0;
}

.header__weather-city {
    font-size: 1.5rem;
    font-weight: 800;
    color: var(--text-color);
    @extend %textEllipsis;
}

.header__weather-desc {
    font-size: 1.2rem;
    font-weight: 600;
    color: var(--text-muted);
}

.header__weather-gps-btn {
    @extend %pillBadge;
    @extend %flexItemFixed;
    height: 3rem;
    padding: 0 1rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--primary-color);
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible {
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: #ffffff;
    }

    &:disabled {
        opacity: 0.6;
        cursor: wait;
    }
}

.header__weather-hero {
    @extend %flexBetween;
    gap: 1rem;
    padding: 1.1rem 1.3rem;
    border-radius: 1.5rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    @extend %transInteractive;

    &:hover {
        border-color: color-mix(in srgb, var(--primary-color) 45%, var(--border-color));
    }
}

.header__weather-hero-main {
    @extend %flexItemCenter;
    gap: 1.1rem;
}

.header__weather-hero-icon {
    width: 4.4rem;
    height: 4.4rem;
    object-fit: contain;
    filter: var(--zodiac-filter);
    will-change: transform;
    @extend %flexItemFixed;
}

.header__weather-hero-temp {
    display: block;
    font-size: 2.4rem;
    font-weight: 800;
    line-height: 1.1;
    color: var(--text-color);
    font-variant-numeric: tabular-nums;
}

.header__weather-feels {
    display: block;
    margin-top: 0.2rem;
    font-size: 1.18rem;
    font-weight: 600;
    color: var(--text-muted);
}

.header__weather-status-pill {
    @extend %pillBadge;
    @extend %flexItemFixed;
    padding: 0.35rem 1rem;
    font-size: 1.15rem;
    font-weight: 800;
    background-color: var(--primary-soft-bg, var(--body-bg));
    border: 1px solid color-mix(in srgb, var(--wx-alert-color, var(--primary-color)) 45%, var(--border-color));
    color: var(--wx-alert-color, var(--primary-color));
}

.header__weather-metrics {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.8rem;
}

.header__weather-metric {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 0.45rem;
    padding: 0.95rem 1.1rem;
    border-radius: 1.3rem;
    @extend %transInteractive;

    strong {
        font-size: 1.34rem;
        font-weight: 800;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
    }

    &:hover {
        border-color: color-mix(in srgb, var(--primary-color) 50%, var(--border-color));
        transform: translateY(-2px);
        box-shadow: 0 0.6rem 1.4rem var(--shadow-color);
    }

    // Animation nhẹ riêng cho từng icon trong 4 ô thông số
    &:nth-child(1) .header__weather-metric-icon {
        animation: wxMetricRainTilt 2.8s ease-in-out infinite;
    }

    &:nth-child(2) .header__weather-metric-icon {
        animation: wxSunSpin 16s linear infinite;
    }

    &:nth-child(3) .header__weather-metric-icon {
        animation: wxMetricAqiBreathe 3s ease-in-out infinite;
    }

    &:nth-child(4) .header__weather-metric-icon {
        animation: wxMetricWindSway 2.6s ease-in-out infinite;
    }
}

.header__weather-metric-head {
    @extend %flexItemCenter;
    gap: 0.65rem;
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--text-muted);
}

.header__weather-metric-icon {
    width: 2rem;
    height: 2rem;
    object-fit: contain;
    filter: var(--zodiac-filter);
    will-change: transform;
    @extend %flexItemFixed;
}

.header__weather-advice {
    padding: 1rem 1.2rem;
    border-radius: 1.2rem;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1px solid color-mix(in srgb, var(--wx-alert-color, var(--primary-color)) 40%, var(--border-color));
    font-size: 1.25rem;
    font-weight: 600;
    line-height: 1.5;
    color: var(--text-color);
}

.header__weather-picker {
    @extend %flexColumn;
    gap: 0.85rem;
}

.header__weather-search {
    position: relative;
    @extend %flexItemCenter;
}

.header__weather-search-icon {
    position: absolute;
    left: 1.1rem;
    width: 1.5rem;
    height: 1.5rem;
    opacity: 0.65;
    pointer-events: none;
}

.header__weather-search-input {
    width: 100%;
    height: 3.4rem;
    padding: 0 1.1rem 0 3.3rem;
    border-radius: 1.1rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-size: 1.22rem;
    font-weight: 600;
    color: var(--text-color);
    @extend %transTheme;

    &::placeholder {
        color: var(--text-muted);
        font-weight: 500;
    }

    &:focus {
        outline: none;
        border-color: var(--primary-color);
        background-color: var(--body-bg);
    }
}

.header__weather-search-results {
    @extend %bentoCardElevated;
    @extend %flexColumn;
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    right: 0;
    z-index: 82;
    max-height: 18rem;
    overflow-y: auto;
    padding: 0.45rem;
    gap: 0.25rem;
    border-radius: 1.3rem;
    box-shadow: 0 1.2rem 2.8rem var(--shadow-color);

    &[hidden] {
        display: none;
    }
}

.header__weather-search-item {
    @extend %flexBetween;
    gap: 0.8rem;
    width: 100%;
    padding: 0.7rem 0.9rem;
    border-radius: 0.9rem;
    text-align: left;
    cursor: pointer;
    @extend %transTheme;

    strong {
        font-size: 1.24rem;
        font-weight: 700;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    span {
        font-size: 1.1rem;
        font-weight: 600;
        color: var(--text-muted);
        @extend %flexItemFixed;
    }

    &:hover,
    &:focus-visible {
        background-color: var(--bg-surface);

        strong {
            color: var(--primary-color);
        }
    }
}

.header__weather-search-empty {
    padding: 0.85rem;
    text-align: center;
    font-size: 1.18rem;
    color: var(--text-muted);
}

.header__weather-region-tabs {
    width: 100%;
}

.header__weather-cities {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.6rem;
}

.header__weather-city-chip {
    @extend %inlineFlexCenter;
    width: 100%;
    height: 3rem;
    padding: 0 0.75rem;
    border-radius: 99.9rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-size: 1.18rem;
    font-weight: 700;
    color: var(--text-muted);
    cursor: pointer;
    @extend %textEllipsis;
    @extend %transTheme;

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        color: var(--primary-color);
        transform: translateY(-1px);
    }

    &.is-active {
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: #ffffff;
    }
}

.header__weather-foot {
    @extend %flexBetween;
    gap: 0.8rem;
    padding-top: 0.8rem;
    border-top: 1px dashed var(--border-color);
    font-size: 1.12rem;
    color: var(--text-muted);
}

.header__weather-refresh {
    font-size: 1.18rem;
    font-weight: 800;
    color: var(--primary-color);
    cursor: pointer;

    &:hover {
        text-decoration: underline;
    }
}

// Tầng 3: Micro-toast cảnh báo chủ động (nới rộng để không bị cắt chữ)
.header__weather-toast {
    @extend %flexItemCenter;
    @extend %animDropdownFadeIn;
    position: absolute;
    top: calc(100% + 1.2rem);
    right: -1.2rem;
    z-index: 74;
    gap: 0.7rem;
    width: max-content;
    max-width: min(44rem, calc(100vw - 3.2rem));
    padding: 0.75rem 1rem 0.75rem 1.25rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--wx-alert-color, var(--primary-color));
    border-radius: 1.8rem;
    box-shadow: 0 1rem 2.4rem var(--shadow-color);

    &[hidden] {
        display: none;
    }
}

.header__weather-toast-body {
    @extend %flexItemCenter;
    gap: 0.7rem;
    min-width: 0;
    text-align: left;
    cursor: pointer;
    color: var(--text-color);
}

.header__weather-toast-dot {
    width: 0.85rem;
    height: 0.85rem;
    border-radius: 50%;
    background-color: var(--wx-alert-color, var(--primary-color));
    @extend %flexItemFixed;
}

.header__weather-toast-text {
    font-size: 1.22rem;
    font-weight: 700;
    line-height: 1.38;
    white-space: normal;
}

.header__weather-toast-close {
    @extend %inlineFlexCenter;
    @extend %flexItemFixed;
    width: 2.2rem;
    height: 2.2rem;
    border-radius: 50%;
    font-size: 1.1rem;
    font-weight: 800;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background-color: var(--bg-surface);
        color: var(--text-color);
    }
}

@media (prefers-reduced-motion: reduce) {
    .header__datetime-wrapper::before,
    .header__datetime-wrapper::after,
    .header__weather-icon,
    .header__weather-hero-icon,
    .header__weather-dot,
    .header__weather-metric-icon,
    .header__weather-details[open] .header__weather-hero,
    .header__weather-details[open] .header__weather-metric {
        animation: none !important;
    }

    .header__datetime-wrapper::before,
    .header__datetime-wrapper::after {
        opacity: 0;
    }
}
```

### \_element-icons.scss (98 dòng)

```scss
// scss/components/_element-icons.scss
// Chuẩn hóa màu bản thể & hiệu ứng động cho hệ thống icon Ngũ Hành trên toàn web
@use "../abstracts" as abs;

.el-icon {
    display: inline-block;
    object-fit: contain;
    transition:
        transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
        filter 0.25s ease;

    // Màu bản thể cố định cho từng hành (tương phản rõ trên cả nền sáng & tối)
    &[data-element="fire"] {
        filter: brightness(0) saturate(100%) invert(34%) sepia(92%) saturate(2400%) hue-rotate(346deg) brightness(98%)
            contrast(98%);
    }

    &[data-element="wood"] {
        filter: brightness(0) saturate(100%) invert(52%) sepia(74%) saturate(460%) hue-rotate(114deg) brightness(94%)
            contrast(96%);
    }

    &[data-element="water"] {
        filter: brightness(0) saturate(100%) invert(44%) sepia(93%) saturate(1950%) hue-rotate(206deg) brightness(98%)
            contrast(98%);
    }

    &[data-element="metal"] {
        filter: brightness(0) saturate(100%) invert(66%) sepia(84%) saturate(750%) hue-rotate(6deg) brightness(95%)
            contrast(96%);
    }

    &[data-element="earth"] {
        filter: brightness(0) saturate(100%) invert(45%) sepia(76%) saturate(1100%) hue-rotate(14deg) brightness(94%)
            contrast(95%);
    }

    // Tự đổi sang trắng sắc nét khi nằm trong nút/thẻ đang active nền màu đậm
    &--invert {
        filter: brightness(0) invert(1);
    }

    // Chế độ 1: Chạy hiệu ứng liên tục (Thẻ Nhật Chủ, khung Visual trong Modal)
    &[data-element-anim="always"] {
        &[data-element="fire"] {
            @extend %animBaziFire;
        }

        &[data-element="wood"] {
            @extend %animBaziWood;
        }

        &[data-element="water"] {
            @extend %animBaziWater;
        }

        &[data-element="metal"] {
            @extend %animBaziMetal;
        }

        &[data-element="earth"] {
            @extend %animBaziEarth;
        }
    }
}

// Chế độ 2: Chạy hiệu ứng khi rê chuột vào khối chứa (.has-el-icon-hover)
.has-el-icon-hover:hover,
.has-el-icon-hover:focus-visible {
    .el-icon[data-element-anim="hover"] {
        &[data-element="fire"] {
            @extend %animBaziFire;
        }

        &[data-element="wood"] {
            @extend %animBaziWood;
        }

        &[data-element="water"] {
            @extend %animBaziWater;
        }

        &[data-element="metal"] {
            @extend %animBaziMetal;
        }

        &[data-element="earth"] {
            @extend %animBaziEarth;
        }
    }
}

@media (prefers-reduced-motion: reduce) {
    .el-icon {
        animation: none !important;
        transition-duration: 0.01ms !important;
    }
}
```

### \_fengshui-card.scss (534 dòng)

```scss
// scss/components/_fengshui-card.scss
@use "../abstracts" as abs;

// Hiệu ứng sóng mời tương tác & lắc nhẹ ký tự "?" (không làm rung Bento Tooltip bên trong)
@keyframes helpBtnRingPulse {
    0% {
        transform: scale(1);
        opacity: 0.65;
    }
    70% {
        transform: scale(1.65);
        opacity: 0;
    }
    100% {
        transform: scale(1.65);
        opacity: 0;
    }
}

@keyframes helpBtnCharInvite {
    0%,
    70%,
    100% {
        transform: scale(1) rotate(0deg);
    }
    76% {
        transform: scale(1.16) rotate(-12deg);
    }
    82% {
        transform: scale(1.16) rotate(12deg);
    }
    88% {
        transform: scale(1.08) rotate(-6deg);
    }
    94% {
        transform: scale(1) rotate(0deg);
    }
}

.fengshui-stack {
    @extend %flexColumn;
    gap: 1.6rem;
}

// 1. Hai ô Giờ Hoàng Đạo & Giờ Hắc Đạo (Đồng bộ icon Mặt Trời / Trăng + Nút "?" + 6 chip giờ)
.fengshui-hours {
    @extend %gridCols2;
    gap: 1.2rem;
    overflow: visible;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }

    &__box {
        position: relative;
        overflow: visible;
        padding: 1.5rem 1.6rem;
        border-radius: 1.8rem;
        border: 1px solid var(--border-color);
        z-index: 2;
        @extend %transTheme;

        &:hover,
        &:focus-within {
            z-index: 55;
        }

        &--good {
            background-color: var(--status-warn-bg, rgba(234, 179, 8, 0.12));
            border-color: var(--status-warn-border, rgba(234, 179, 8, 0.4));

            .fengshui-hours__title {
                color: var(--status-warn-text, #b45309);
            }

            .fengshui-hours__icon {
                @extend %animHoangDaoSun;
            }

            // Cột trái: căn Tooltip neo từ lề trái để không bao giờ bị cắt ra ngoài khung màn hình
            .fengshui-hours__chip > .bento-tooltip,
            .fengshui-hours__help > .bento-tooltip {
                left: 0;
                transform: translateY(0.6rem);

                &::after {
                    left: 2.6rem;
                    transform: none;
                }
            }

            @media (hover: hover) {
                .fengshui-hours__chip:hover > .bento-tooltip,
                .fengshui-hours__chip:focus-visible > .bento-tooltip,
                .fengshui-hours__help:hover > .bento-tooltip,
                .fengshui-hours__help:focus-visible > .bento-tooltip {
                    transform: translateY(0);
                }
            }
        }

        &--bad {
            background-color: var(--bg-surface);
            border-color: var(--border-color);

            .fengshui-hours__title {
                color: var(--text-color);
            }

            .fengshui-hours__icon {
                @extend %animHacDaoMoon;
            }

            // Cột phải: nút ? sát mép phải nên neo Tooltip từ lề phải để gọn trong khung
            .fengshui-hours__help > .bento-tooltip {
                left: auto;
                right: 0;
                transform: translateY(0.6rem);

                &::after {
                    left: auto;
                    right: 0.9rem;
                    transform: none;
                }
            }

            @media (hover: hover) {
                .fengshui-hours__help:hover > .bento-tooltip,
                .fengshui-hours__help:focus-visible > .bento-tooltip {
                    transform: translateY(0);
                }
            }
        }
    }

    &__head {
        @extend %flexBetween;
        gap: 0.6rem;
        margin-bottom: 1rem;
    }

    &__title {
        @extend %flexItemCenter;
        gap: 0.75rem;
        font-size: 1.38rem;
        font-weight: 800;
        margin-bottom: 0;
    }

    // Icon Mặt Trời (Hoàng Đạo) & Mặt Trăng (Hắc Đạo) dùng chung toàn site
    &__icon {
        width: 1.9rem;
        height: 1.9rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;
    }

    // Nút dấu "?" có vòng sóng mời & ký tự lắc nhẹ thu hút người dùng rê chuột
    &__help {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 2.4rem;
        height: 2.4rem;
        border-radius: 50%;
        background-color: var(--body-bg);
        border: 1.5px solid var(--primary-color);
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--primary-color);
        cursor: help;
        box-shadow: 0 0.2rem 0.6rem var(--shadow-color);
        @extend %transInteractive;

        &::before {
            content: "";
            position: absolute;
            inset: -2px;
            border-radius: 50%;
            border: 1.5px solid var(--primary-color);
            pointer-events: none;
            animation: helpBtnRingPulse 2.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }

        > span:not(.bento-tooltip) {
            display: inline-block;
            line-height: 1;
            animation: helpBtnCharInvite 3.2s ease-in-out infinite;
        }

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            transform: scale(1.06);

            &::before {
                animation: none;
                opacity: 0;
            }

            > span:not(.bento-tooltip) {
                animation: none;
            }
        }
    }

    // Giữ tương thích ngược nếu nơi nào còn dùng dot tĩnh
    &__dot {
        width: 0.95rem;
        height: 0.95rem;
        border-radius: 50%;
        @extend %flexItemFixed;

        &--good {
            background-color: #eab308;
            box-shadow: 0 0 0 3px rgba(234, 179, 8, 0.25);
        }

        &--bad {
            background-color: #64748b;
            box-shadow: 0 0 0 3px rgba(100, 116, 139, 0.22);
        }
    }

    &__list {
        font-size: 1.3rem;
        line-height: 1.55;
        color: var(--text-color);
    }

    // Lưới 2 cột đều nhau cho 6 chip giờ (3 hàng gọn gàng chuẩn Bento)
    &__chips {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.65rem;
    }

    &__chip {
        @extend %inlineFlexCenter;
        width: 100%;
        padding: 0.5rem 0.6rem;
        border-radius: 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
        text-decoration: none;
        cursor: pointer;
        @extend %textNoWrap;
        @extend %transInteractive;

        &--good {
            border-color: var(--status-warn-border, rgba(234, 179, 8, 0.4));

            &:hover,
            &:focus-visible {
                background-color: var(--primary-color);
                border-color: var(--primary-color);
                color: #ffffff;
                transform: translateY(-1px);
                box-shadow: 0 0.4rem 1rem var(--shadow-color);
            }
        }

        &--bad {
            &:hover,
            &:focus-visible {
                border-color: var(--primary-color);
                background-color: var(--body-bg);
                color: var(--primary-color);
                transform: translateY(-1px);
                box-shadow: 0 0.4rem 1rem var(--shadow-color);
            }
        }

        .bento-tooltip {
            width: 30rem;
            max-width: calc(100vw - 4rem);
            color: var(--tooltip-text, var(--text-color));
        }

        .bento-tooltip__meta {
            display: block;
            font-size: 1.18rem;
            font-weight: 700;
            color: var(--text-muted);
            line-height: 1.4;

            b {
                color: var(--tooltip-text, var(--text-color));
            }
        }

        .bento-tooltip__ages {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            width: 100%;
            margin-top: 0.15rem;
        }

        .bento-tooltip__age {
            padding: 0.25rem 0.75rem;
            border-radius: 0.75rem;
            font-size: 1.15rem;
            font-weight: 700;
            line-height: 1.3;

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
    }
}

// 2. Thẻ Bento thông số Trực, Sao & Việc nên làm
.fengshui-card {
    @extend %bentoCard;
    @extend %flexColumn;
    gap: 1.4rem;
    padding: 2rem;

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 1.8rem;
    }

    &__group {
        padding-bottom: 1.2rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__head {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 0.6rem;
        font-size: 1.4rem;
    }

    &__label {
        font-weight: 700;
        color: var(--text-color);
    }

    &__val {
        color: var(--primary-color);
    }

    &__badge {
        padding: 0.2rem 0.8rem;
        border-radius: 0.6rem;
        font-size: 1.2rem;
        font-weight: 700;

        &--bad {
            background-color: var(--status-bad-bg, rgba(239, 68, 68, 0.15));
            color: var(--status-bad-text, var(--color-danger));
        }

        &--good {
            background-color: var(--status-good-bg, rgba(34, 197, 94, 0.15));
            color: var(--status-good-text, var(--color-success));
        }
    }

    &__desc {
        margin-top: 0.4rem;
        font-size: 1.35rem;
        font-style: italic;
        color: var(--text-muted);
    }

    &__ages {
        @extend %gridCols2;
        gap: 1rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__age-chip {
        @extend %bentoSubCard;
        padding: 1rem 1.2rem;
        border-radius: 1.2rem;
        font-size: 1.35rem;

        &--good strong {
            color: var(--color-success);
        }

        &--bad strong {
            color: var(--color-danger);
        }
    }

    &__section-title {
        font-size: 1.6rem;
        font-weight: 700;
        color: var(--text-color);
    }
}

// 3. Việc Nên Làm / Không Nên Làm (2 Hộp Bento Con + Tag Chips)
.fengshui-actions {
    @extend %gridCols2;
    gap: 1.2rem;
    padding-bottom: 1.4rem;
    border-bottom: 1px solid var(--border-color);

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }

    &__box {
        @extend %flexColumn;
        gap: 1rem;
        padding: 1.4rem;
        border-radius: 1.6rem;
        border: 1px solid var(--border-color);

        &--do {
            background-color: var(--status-good-bg, rgba(34, 197, 94, 0.06));
            border-color: var(--status-good-border, rgba(34, 197, 94, 0.28));

            .fengshui-actions__badge {
                color: var(--status-good-text, var(--color-success));
            }
            .fengshui-actions__icon {
                background-color: var(--status-good-bg, rgba(34, 197, 94, 0.16));
                color: var(--status-good-text, var(--color-success));
            }
            .fengshui-actions__chip {
                background-color: var(--body-bg);
                border-color: var(--status-good-border, rgba(34, 197, 94, 0.35));
                color: var(--status-good-text, var(--color-success));
            }
        }

        &--dont {
            background-color: var(--status-bad-bg, rgba(239, 68, 68, 0.06));
            border-color: var(--status-bad-border, rgba(239, 68, 68, 0.28));

            .fengshui-actions__badge {
                color: var(--status-bad-text, var(--color-danger));
            }
            .fengshui-actions__icon {
                background-color: var(--status-bad-bg, rgba(239, 68, 68, 0.16));
                color: var(--status-bad-text, var(--color-danger));
            }
            .fengshui-actions__chip {
                background-color: var(--body-bg);
                border-color: var(--status-bad-border, rgba(239, 68, 68, 0.35));
                color: var(--status-bad-text, var(--color-danger));
            }
        }
    }

    &__header {
        @extend %flexBetween;
    }

    &__badge {
        font-size: 1.35rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.03em;
    }

    &__icon {
        @extend %inlineFlexCenter;
        width: 2.4rem;
        height: 2.4rem;
        border-radius: 50%;
        font-size: 1.2rem;
        font-weight: 800;
    }

    &__list {
        @extend %flexWrapGap;
        gap: 0.8rem;
    }

    &__chip {
        padding: 0.5rem 1.1rem;
        border-radius: 99.9rem;
        border: 1px solid transparent;
        font-size: 1.3rem;
        font-weight: 600;
        box-shadow: 0 0.2rem 0.6rem var(--shadow-color);
    }
}

.fengshui-quote {
    text-align: center;
    padding-top: 0.4rem;

    &__text {
        font-size: 1.4rem;
        font-style: italic;
        color: var(--text-muted);
    }

    &__author {
        display: block;
        margin-top: 0.4rem;
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-muted);
    }
}

@media (prefers-reduced-motion: reduce) {
    .fengshui-hours__icon,
    .fengshui-hours__help::before,
    .fengshui-hours__help > span:not(.bento-tooltip) {
        animation: none !important;
    }
}
```

### \_festival-calendar.scss (2200 dòng)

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

### \_iching-card.scss (339 dòng)

```scss
// scss/components/_iching-card.scss
// Component Thẻ bài Kinh Dịch 800x1200 (2:3) & Hero Bento cho iching-detail.html
@use "../abstracts" as abs;

.iching-hero-grid {
    display: grid;
    grid-template-columns: 29rem minmax(0, 1fr);
    align-items: stretch;
    gap: 2.4rem;

    @include abs.screen(lg) {
        grid-template-columns: 25rem minmax(0, 1fr);
        gap: 2rem;
    }

    @include abs.screen(md) {
        grid-template-columns: 1fr;
        justify-items: center;
    }

    .detail-hero__info {
        justify-content: flex-start;
        gap: 1.4rem;
        width: 100%;
    }

    .detail-hero__action-row {
        margin-top: auto;
        padding-top: 0.4rem;
        flex-wrap: wrap;
    }
}

.iching-hero-head {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 1.1rem;
    padding: 2rem 2.2rem;
    border-radius: 2rem;

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 1.6rem;
    }

    .detail-hero__occasion-tag,
    .iching-card-meta__keyword {
        background-color: var(--body-bg);
    }
}

.iching-card {
    @extend %flexColumn;
    gap: 1.2rem;
    width: 100%;
    max-width: 29rem;

    &[data-element="metal"] {
        --iching-accent: #eab308;
    }
    &[data-element="wood"] {
        --iching-accent: #10b981;
    }
    &[data-element="water"] {
        --iching-accent: #3b82f6;
    }
    &[data-element="fire"] {
        --iching-accent: #ef4444;
    }
    &[data-element="earth"] {
        --iching-accent: #f59e0b;
    }

    &__poster {
        position: relative;
        width: 100%;
        aspect-ratio: 2 / 3;
        border-radius: 2.2rem;
        overflow: hidden;
        background-color: var(--bg-surface);
        border: 2px solid var(--iching-accent, var(--primary-color));
        box-shadow: 0 1.4rem 3.2rem var(--shadow-color);
        cursor: zoom-in;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            transform: translateY(-4px);
            box-shadow: 0 1.8rem 3.8rem var(--shadow-color);

            .iching-card__img {
                transform: scale(1.03);
            }

            .iching-card__zoom-pill {
                opacity: 1;
                transform: translateY(0);
            }
        }
    }

    &:not(.is-fallback-art) {
        .iching-card__top-meta,
        .iching-card__caption-title,
        .iching-card__focal {
            display: none;
        }

        .iching-card__caption {
            padding: 1.2rem;
            background: none;
            align-items: flex-end;
        }

        .iching-card__zoom-pill {
            opacity: 0;
            transform: translateY(0.4rem);
            background-color: rgba(15, 23, 42, 0.84);
            border-color: rgba(255, 255, 255, 0.28);
            transition:
                opacity 0.25s ease,
                transform 0.25s ease;
        }
    }

    &.is-fallback-art &__poster {
        @extend %flexCenter;
        background-color: var(--bg-surface);
        padding: 4.8rem 3.2rem 6.8rem;
    }

    &.is-fallback-art &__img {
        width: 13rem;
        height: 13rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
    }

    &.is-fallback-art &__caption {
        background: linear-gradient(180deg, transparent 0%, var(--body-bg) 45%);
        color: var(--text-color);
    }

    &.is-fallback-art &__caption-title {
        color: var(--text-color);
    }

    &__top-meta {
        position: absolute;
        top: 1.2rem;
        left: 1.2rem;
        right: 1.2rem;
        z-index: 3;
        @extend %flexBetween;
        gap: 0.6rem;
        pointer-events: none;
    }

    &__num,
    &__hanzi,
    &__status {
        @extend %pillBadge;
        height: 2.8rem;
        padding: 0 0.9rem;
        background-color: rgba(15, 23, 42, 0.8);
        border: 1px solid rgba(255, 255, 255, 0.22);
        color: #ffffff;
        font-size: 1.15rem;
        backdrop-filter: blur(6px);
    }

    &__hanzi {
        font-size: 1.3rem;
        letter-spacing: 0.08em;
    }

    &__status {
        background-color: var(--iching-accent, var(--primary-color));
        border-color: transparent;
    }

    &__img {
        @extend %imgCover;
        display: block;
        transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &__caption {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 3;
        @extend %flexColumn;
        gap: 0.4rem;
        padding: 2.6rem 1.4rem 1.4rem;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.88) 65%);
        color: #ffffff;
        pointer-events: none;
    }

    &__caption-title {
        font-size: 1.6rem;
        font-weight: 800;
        line-height: 1.25;
        color: #ffffff;
    }

    &__focal {
        font-size: 1.15rem;
        line-height: 1.4;
        color: rgba(255, 255, 255, 0.84);
    }

    &__zoom-pill {
        @extend %pillBadge;
        width: fit-content;
        margin-top: 0.3rem;
        padding: 0.5rem 1.2rem;
        background-color: rgba(15, 23, 42, 0.8);
        border: 1px solid rgba(255, 255, 255, 0.32);
        color: #ffffff;
        font-size: 1.15rem;
        backdrop-filter: blur(6px);
    }

    &__lines-box {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 0.65rem;
        padding: 1.4rem 1.6rem;
    }
}

#icd-fortune-badge {
    &[data-status-code="dai_cat"] {
        background-color: #059669;
        border-color: #059669;
        color: #ffffff;
    }
    &[data-status-code="cat"] {
        background-color: #2563eb;
        border-color: #2563eb;
        color: #ffffff;
    }
    &[data-status-code="binh_hoa"] {
        background-color: #d97706;
        border-color: #d97706;
        color: #ffffff;
    }
    &[data-status-code="tieu_hung"] {
        background-color: #ea580c;
        border-color: #ea580c;
        color: #ffffff;
    }
    &[data-status-code="hung"] {
        background-color: #dc2626;
        border-color: #dc2626;
        color: #ffffff;
    }
}

.iching-card-meta {
    @extend %flexColumn;
    gap: 0.85rem;
    margin-top: 0.2rem;

    &__omens,
    &__keywords {
        @extend %flexWrapGap;
        gap: 0.7rem;
    }

    &__omen-pill {
        @extend %pillPrimarySoft;
        padding: 0.4rem 1.2rem;
        font-size: 1.25rem;
    }

    &__keyword {
        @extend %pillBadge;
        padding: 0.35rem 1.1rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
    }
}

// Giải nghĩa 2 vế (hiển thị trực tiếp dạng Bento 2 cột)
.iching-pair-box {
    width: 100%;

    &__panel {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1.4rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__col {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 0.6rem;
        padding: 1.6rem 1.8rem;
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            transform: translateY(-2px);
            box-shadow: 0 0.6rem 1.6rem var(--shadow-color);
        }

        strong {
            font-size: 1.2rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.03em;
            color: var(--primary-color);
        }

        p {
            font-size: 1.45rem;
            line-height: 1.6;
            color: var(--text-color);
        }
    }
}

.iching-lightbox-img {
    aspect-ratio: 2 / 3;
    object-fit: contain;
    background-color: #0b0b0c;
}
```

### \_logo-header.scss (81 dòng)

```scss
// scss/components/_logo-header.scss
@use "../abstracts" as abs;

.header__logo {
    @extend %flexItemFixed;

    &-link {
        @extend %inlineFlexCenter;
    }

    &-img {
        height: 4.2rem;
        width: auto;
        @extend %imgResponsive;

        @include abs.screen(md) {
            height: 3.4rem;
        }
    }
}

// Nút Widget Trigger (Thay thế Icon Home trong đảo Bento trái)
.header__widget {
    @extend %flexItemFixed;
    padding-left: 1.2rem;
    border-left: 1px solid var(--border-color);

    @include abs.screen(sm) {
        padding-left: 0.8rem;
    }

    &-btn {
        @extend %inlineFlexCenter;
        gap: 0.8rem;
        height: 4.2rem;
        padding: 0 1.4rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.4rem;
        font-weight: 600;
        color: var(--text-color);
        @extend %textNoWrap;
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }

        &.is-active {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }

        // Desktop-First: Xuống dưới mốc xl (1200px) thu gọn thành nút Icon vuông để tiết kiệm diện tích
        @include abs.screen(xl) {
            width: 4.2rem;
            padding: 0;
        }

        @include abs.screen(sm) {
            width: 3.8rem;
            height: 3.8rem;
        }
    }

    &-icon {
        width: 2rem;
        height: 2rem;
        @extend %flexItemFixed;
    }

    &-label {
        @include abs.screen(xl) {
            display: none;
        }
    }
}
```

### \_month-calendar.scss (790 dòng)

```scss
// scss/components/_month-calendar.scss
@use "../abstracts" as abs;

.month-cal {
    @extend %bentoCard;
    @extend %flexColumn;
    overflow: visible;
    gap: 1.8rem;
    padding: 2.4rem;

    @include abs.screen(sm) {
        padding: 1.4rem;
        border-radius: 1.8rem;
        gap: 1.2rem;
    }

    // 1. Thanh điều khiển Tháng / Năm
    &__toolbar {
        @extend %flexBetween;
        gap: 1.2rem;
    }

    &__nav-btn {
        @extend %inlineFlexCenter;
        width: 4.2rem;
        height: 4.2rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.4rem;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }
    }

    &__controls {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        justify-content: center;
        gap: 1rem;
    }

    &__today-btn {
        height: 4.2rem;
        padding: 0 1.8rem;
        background-color: var(--primary-color);
        color: #ffffff;
        border-radius: 1.2rem;
        font-size: 1.4rem;
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);

        &:hover {
            background-color: var(--primary-hover);
            transform: translateY(-1px);
        }
    }

    // Custom Dropdown <details>
    &__dropdown {
        position: relative;
    }

    &__summary {
        @extend %inlineFlexCenter;
        gap: 0.8rem;
        height: 4.2rem;
        padding: 0 1.6rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        user-select: none;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
        }
    }

    &__arrow {
        width: 1.5rem;
        height: 1.5rem;
        @extend %transBurgerBar;
    }

    &__dropdown[open] &__summary {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &__dropdown[open] &__arrow {
        transform: rotate(180deg);
    }

    // Popover Bento chuẩn cho Month (3x4) & Year (4x3 động theo cụm 12 năm)
    &__popover {
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        left: 50%;
        transform: translateX(-50%);
        z-index: 70;
        padding: 1.4rem;
        background-color: var(--body-bg);
        border: 1.5px solid var(--primary-color);
        border-radius: 1.8rem;
        box-shadow: 0 1.6rem 3.6rem var(--shadow-color);

        &--month {
            width: 30rem;
            max-width: calc(100vw - 3.2rem);
        }

        &--year {
            width: 31rem;
            max-width: calc(100vw - 3.2rem);
        }
    }

    &__popover-head {
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--text-muted);
        text-align: center;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        margin-bottom: 1rem;
        padding-bottom: 0.7rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__year-nav {
        @extend %flexBetween;
        gap: 0.8rem;
        margin-bottom: 1rem;
        padding-bottom: 0.7rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__year-step {
        @extend %inlineFlexCenter;
        width: 3.2rem;
        height: 3.2rem;
        border-radius: 0.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover:not(:disabled),
        &:focus-visible:not(:disabled) {
            border-color: var(--primary-color);
            color: var(--primary-color);
            background-color: var(--body-bg);
        }

        &:disabled {
            opacity: 0.35;
            cursor: not-allowed;
        }
    }

    &__year-range {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__picker-grid {
        display: grid;
        gap: 0.6rem;

        &--months {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        &--years {
            grid-template-columns: repeat(4, minmax(0, 1fr));
        }
    }

    &__picker-option {
        @extend %inlineFlexCenter;
        width: 100%;
        min-height: 3.8rem;
        padding: 0.6rem 0.5rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1rem;
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
        @extend %textNoWrap;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            color: var(--primary-color);
            transform: translateY(-1px);
        }

        &.is-selected,
        &[aria-selected="true"] {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1.1rem var(--shadow-color);
        }
    }

    // Giữ tương thích ngược cho year.html & festival.html đang dùng .month-cal__dropdown-menu
    &__dropdown-menu {
        @extend %bentoCard;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        left: 50%;
        transform: translateX(-50%);
        z-index: 60;
        padding: 0.8rem;
        border-radius: 1.6rem;
        box-shadow: 0 1.2rem 3rem var(--shadow-color);

        &--grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 0.6rem;
            min-width: 28rem;
        }

        &--year {
            @extend %flexColumn;
            gap: 0.4rem;
            min-width: 13rem;
        }
    }

    &__option {
        @extend %inlineFlexCenter;
        width: 100%;
        padding: 0.8rem 1rem;
        border-radius: 1rem;
        font-size: 1.35rem;
        font-weight: 600;
        color: var(--text-color);
        @extend %textNoWrap;
        @extend %transTheme;

        &:hover {
            background-color: var(--bg-surface);
            color: var(--primary-color);
        }

        &.is-selected {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }

    // 2. Hàng Thứ trong tuần (Bento Header Cells)
    &__weekdays {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 0.8rem;

        @include abs.screen(sm) {
            gap: 0.4rem;
        }
    }

    &__weekday {
        @extend %flexCenter;
        height: 3.8rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-color);

        @include abs.screen(sm) {
            height: 3.2rem;
            font-size: 1.15rem;
            border-radius: 0.8rem;
        }

        &--sat {
            color: var(--primary-color);
        }

        &--sun {
            color: var(--color-danger);
            background-color: rgba(239, 68, 68, 0.08);
            border-color: rgba(239, 68, 68, 0.25);
        }
    }

    // 3. Lưới 42 ô ngày (Bento Góc Đối Xứng + Tooltip chọn lọc cho Ngày Lễ)
    &__grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 0.8rem;

        @include abs.screen(sm) {
            gap: 0.4rem;
        }
    }

    &__bg-wrap {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    }

    &__cell {
        @extend %bentoSubCard;
        @extend %flexTopLeft;
        position: relative;
        overflow: visible;
        flex-direction: column;
        justify-content: space-between;
        min-height: 9.6rem;
        padding: 1rem 1rem 0.8rem;
        border-radius: 1.6rem;
        cursor: pointer;
        z-index: 1;
        @extend %transInteractive;

        @include abs.screen(xl) {
            min-height: 8.6rem;
            padding: 0.8rem;
        }

        @include abs.screen(sm) {
            min-height: 6.8rem;
            border-radius: 1.2rem;
            padding: 0.6rem 0.5rem;
        }

        &--muted {
            opacity: 0.45;
            background-color: transparent;

            .month-cal__zodiac-img {
                opacity: 0.12;
            }

            &:hover,
            &:focus-visible {
                opacity: 1;
            }
        }

        &--today:not(&--active) {
            border: 2px solid var(--primary-color);
            background-color: var(--body-bg);

            .month-cal__solar {
                color: var(--primary-color);
            }
        }

        &:not(&--active):hover,
        &:not(&--active):focus-visible {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            transform: translateY(-2px);
            box-shadow: 0 0.8rem 1.8rem var(--shadow-color);
            z-index: 50;

            .month-cal__zodiac-img {
                opacity: 0.9;
                filter: var(--zodiac-filter);
                transform: scale(1.12) rotate(0deg) translate(-0.2rem, -0.2rem);
            }
        }

        &--active {
            background-color: var(--primary-color);
            border: 2px solid var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.8rem 2rem var(--shadow-color);

            .month-cal__solar,
            .month-cal__lunar {
                color: #ffffff;
            }

            .month-cal__badge {
                background-color: rgba(255, 255, 255, 0.24);
                color: #ffffff;
                border-color: rgba(255, 255, 255, 0.45);
            }

            // Viền trắng mảnh để chấm đỏ/vàng nổi rõ cả khi nền active màu đỏ (Mệnh Hỏa) hoặc vàng (Mệnh Kim/Thổ)
            .month-cal__dot {
                box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.92);
            }

            .month-cal__zodiac-img {
                opacity: 0.58;
                filter: var(--zodiac-filter-active);
                transform: scale(1.06) rotate(0deg);
            }

            &:hover,
            &:focus-visible {
                background-color: var(--primary-color);
                border-color: var(--primary-hover);
                transform: translateY(-2px);
                box-shadow: 0 1rem 2.4rem var(--shadow-color);
                z-index: 55;

                .month-cal__zodiac-img {
                    opacity: 0.78;
                    filter: var(--zodiac-filter-active);
                    transform: scale(1.14) rotate(0deg) translate(-0.2rem, -0.2rem);
                }
            }
        }

        // Định vị Bento Tooltip chọn lọc cho các ô có Ngày Lễ / Ngày Vía (độ ưu tiên cao hơn _day.scss)
        &--has-holiday.has-bento-tooltip {
            &:hover,
            &:focus-visible {
                z-index: 60;
            }

            > .month-cal__tip {
                width: 29.5rem;
                max-width: calc(100vw - 3.6rem);
                color: var(--tooltip-text, var(--text-color));
            }
        }

        &--has-holiday#{&}--tip-left > .month-cal__tip {
            left: 0;
            transform: translateY(0.6rem);

            &::after {
                left: 3rem;
                transform: none;
            }
        }

        &--has-holiday#{&}--tip-right > .month-cal__tip {
            left: auto;
            right: 0;
            transform: translateY(0.6rem);

            &::after {
                left: auto;
                right: 3rem;
                transform: none;
            }
        }

        // Hàng đầu tiên: lật Tooltip xuống dưới ô để không bị Header sticky che khuất
        &--has-holiday#{&}--tip-bottom > .month-cal__tip {
            bottom: auto;
            top: calc(100% + 1.1rem);
            transform: translateX(-50%) translateY(-0.6rem);

            &::after {
                top: auto;
                bottom: 100%;
                border-color: transparent transparent var(--tooltip-border, var(--primary-color)) transparent;
            }
        }

        &--has-holiday#{&}--tip-bottom#{&}--tip-left > .month-cal__tip,
        &--has-holiday#{&}--tip-bottom#{&}--tip-right > .month-cal__tip {
            transform: translateY(-0.6rem);
        }

        @media (hover: hover) {
            &--has-holiday#{&}--tip-left:hover > .month-cal__tip,
            &--has-holiday#{&}--tip-left:focus-visible > .month-cal__tip,
            &--has-holiday#{&}--tip-right:hover > .month-cal__tip,
            &--has-holiday#{&}--tip-right:focus-visible > .month-cal__tip {
                transform: translateY(0);
            }

            &--has-holiday#{&}--tip-bottom:hover > .month-cal__tip,
            &--has-holiday#{&}--tip-bottom:focus-visible > .month-cal__tip {
                transform: translateX(-50%) translateY(0);
            }

            &--has-holiday#{&}--tip-bottom#{&}--tip-left:hover > .month-cal__tip,
            &--has-holiday#{&}--tip-bottom#{&}--tip-left:focus-visible > .month-cal__tip,
            &--has-holiday#{&}--tip-bottom#{&}--tip-right:hover > .month-cal__tip,
            &--has-holiday#{&}--tip-bottom#{&}--tip-right:focus-visible > .month-cal__tip {
                transform: translateY(0);
            }
        }

        &.is-highlighted:not(&--active) {
            opacity: 1 !important;
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            transform: translateY(-3px) scale(1.03);
            box-shadow: 0 0.8rem 2rem var(--shadow-color);
            z-index: 2;

            .month-cal__zodiac-img {
                opacity: 0.9;
                filter: var(--zodiac-filter);
                transform: scale(1.1) rotate(0deg);
            }
        }

        &.is-dimmed {
            opacity: 0.18;
            transform: scale(0.96);
        }
    }

    // Nội dung bên trong Bento Tooltip Ngày Lễ
    &__tip-head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.5rem;
        width: 100%;
    }

    &__tip-pill {
        padding: 0.2rem 0.75rem;
        border-radius: 99.9rem;
        font-size: 1.05rem;
        font-weight: 800;
        line-height: 1.25;

        &--dayoff {
            background-color: var(--status-bad-bg);
            border: 1px solid var(--status-bad-border);
            color: var(--status-bad-text);
        }

        &--buddhism {
            background-color: var(--status-warn-bg);
            border: 1px solid var(--status-warn-border);
            color: var(--status-warn-text);
        }

        &--trad,
        &--vn {
            background-color: var(--status-good-bg);
            border: 1px solid var(--status-good-border);
            color: var(--status-good-text);
        }

        &--intl {
            background-color: var(--status-info-bg);
            border: 1px solid var(--status-info-border);
            color: var(--status-info-text);
        }
    }

    &__tip-date {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
    }

    &__tip-extra {
        @extend %flexColumn;
        gap: 0.3rem;
        width: 100%;
        padding-top: 0.5rem;
        border-top: 1px dashed var(--border-color);
    }

    &__tip-extra-row {
        font-size: 1.15rem;
        line-height: 1.35;
        color: var(--tooltip-text, var(--text-color));

        b {
            font-weight: 700;
        }

        em {
            font-style: normal;
            color: var(--text-muted);
            font-size: 1.05rem;
        }
    }

    &__date-head {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        align-items: flex-start;
        gap: 0.25rem;
        max-width: 55%;
        line-height: 1.05;
    }

    &__solar {
        font-size: 2rem;
        font-weight: 800;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;

        @include abs.screen(xl) {
            font-size: 1.8rem;
        }

        @include abs.screen(sm) {
            font-size: 1.45rem;
        }
    }

    &__lunar {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;

        @include abs.screen(sm) {
            font-size: 1rem;
        }
    }

    // Nhãn lễ giới hạn bề ngang + ellipsis để không bao giờ đội vỡ ô ngày
    &__badge {
        position: absolute;
        top: 0.6rem;
        right: 0.6rem;
        z-index: 3;
        max-width: calc(100% - 4.2rem);
        overflow: hidden;
        text-overflow: ellipsis;
        padding: 0.2rem 0.55rem;
        background-color: var(--status-bad-bg, rgba(239, 68, 68, 0.14));
        border: 1px solid var(--status-bad-border, rgba(239, 68, 68, 0.3));
        color: var(--status-bad-text, var(--color-danger));
        font-size: 0.95rem;
        font-weight: 800;
        border-radius: 0.6rem;
        line-height: 1.2;
        @extend %textNoWrap;

        @include abs.screen(xl) {
            max-width: calc(100% - 3.6rem);
            font-size: 0.9rem;
        }

        @include abs.screen(sm) {
            top: 0.35rem;
            right: 0.35rem;
            max-width: calc(100% - 2.6rem);
            padding: 0.1rem 0.35rem;
            font-size: 0.8rem;
        }
    }

    &__dots {
        position: relative;
        z-index: 2;
        @extend %flexItemCenter;
        gap: 0.5rem;
        margin-top: auto;
    }

    &__dot {
        display: inline-block;
        width: 0.8rem;
        height: 0.8rem;
        border-radius: 50%;

        @include abs.screen(sm) {
            width: 0.6rem;
            height: 0.6rem;
        }

        &--good {
            background-color: #eab308;
            box-shadow: 0 0 0 2px rgba(234, 179, 8, 0.25);
        }

        &--bad {
            background-color: #64748b;
            box-shadow: 0 0 0 2px rgba(100, 116, 139, 0.22);
        }

        &--holiday {
            background-color: #ef4444;
            box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.25);
        }
    }

    &__zodiac-img {
        @extend %bentoWatermark;
        right: 0.5rem;
        bottom: 0.4rem;
        width: 4.6rem;
        height: 4.6rem;
        opacity: 0.2;
        transform: scale(0.78) rotate(-8deg);
        transform-origin: bottom right;
        transition:
            transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.35s ease,
            filter 0.3s ease;

        @include abs.screen(xl) {
            width: 4rem;
            height: 4rem;
        }

        @include abs.screen(sm) {
            width: 2.8rem;
            height: 2.8rem;
            right: 0.2rem;
            bottom: 0.2rem;
        }
    }

    // 4. Chú thích cuối bảng
    &__legend {
        @extend %flexCenter;
        flex-wrap: wrap;
        gap: 1rem;
        padding-top: 0.6rem;
    }

    &__legend-pill {
        @extend %inlineFlexCenter;
        gap: 0.8rem;
        height: 3.8rem;
        padding: 0 1.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible,
        &.is-active {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            transform: translateY(-2px);
            box-shadow: 0 0.6rem 1.4rem var(--shadow-color);
        }
    }

    &__legend-dot {
        display: inline-block;
        width: 1rem;
        height: 1rem;
        border-radius: 50%;

        &--good {
            background-color: #eab308;
        }
        &--bad {
            background-color: #64748b;
        }
        &--holiday {
            background-color: #ef4444;
        }
        &--today {
            border: 2px solid var(--primary-color);
        }
    }
}
```

### \_numerology-card.scss (389 dòng)

```scss
// scss/components/_numerology-card.scss
// Component Thẻ bài Thần Số Học Pythagoras 2:3 (800x1200) & Hero Bento cho numerology-detail.html
@use "../abstracts" as abs;

.numerology-hero-grid {
    display: grid;
    grid-template-columns: 28rem minmax(0, 1fr);
    align-items: stretch;
    gap: 2.4rem;

    @include abs.screen(lg) {
        grid-template-columns: 24rem minmax(0, 1fr);
        gap: 2rem;
    }

    @include abs.screen(md) {
        grid-template-columns: 1fr;
        justify-items: center;
    }

    .detail-hero__info {
        justify-content: flex-start;
        gap: 1.4rem;
        width: 100%;
    }

    .detail-hero__action-row {
        margin-top: auto;
        padding-top: 0.4rem;
        flex-wrap: wrap;
    }
}

.numerology-card {
    @extend %flexColumn;
    gap: 1.2rem;
    width: 100%;
    max-width: 28rem;

    &[data-element="fire"] {
        --num-accent: #ef4444;
    }
    &[data-element="water"] {
        --num-accent: #3b82f6;
    }
    &[data-element="air"] {
        --num-accent: #8b5cf6;
    }
    &[data-element="earth"] {
        --num-accent: #10b981;
    }
    &[data-element="metal"] {
        --num-accent: #eab308;
    }
}

.div-numerology-poster {
    position: relative;
    width: 100%;
    aspect-ratio: 2 / 3;
    border-radius: 2.2rem;
    overflow: hidden;
    background-color: var(--bg-surface);
    border: 2px solid var(--num-accent, var(--primary-color));
    box-shadow: 0 1.4rem 3.2rem var(--shadow-color);
    cursor: zoom-in;
    @extend %transInteractive;

    img {
        @extend %imgCover;
        display: block;
        transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &:hover,
    &:focus-visible {
        transform: translateY(-4px);
        box-shadow: 0 1.8rem 3.8rem var(--shadow-color);

        img {
            transform: scale(1.03);
        }

        .div-numerology-poster__zoom {
            opacity: 1;
            transform: translateY(0);
        }
    }

    &__zoom {
        @extend %pillBadge;
        position: absolute;
        right: 1.2rem;
        bottom: 1.2rem;
        z-index: 3;
        padding: 0.5rem 1.2rem;
        background-color: rgba(15, 23, 42, 0.84);
        border: 1px solid rgba(255, 255, 255, 0.28);
        color: #ffffff;
        font-size: 1.15rem;
        backdrop-filter: blur(6px);
        pointer-events: none;
        opacity: 0;
        transform: translateY(0.4rem);
        transition:
            opacity 0.25s ease,
            transform 0.25s ease;
    }
}

// Công tắc chuyển Style 1 / Style 2
.numerology-style-switch {
    @extend %bentoSubCard;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.6rem;
    padding: 0.5rem;
    border-radius: 1.6rem;

    &__btn {
        @extend %inlineFlexCenter;
        height: 4rem;
        padding: 0 1rem;
        border-radius: 1.2rem;
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
        @extend %textNoWrap;
        @extend %transInteractive;

        &:hover {
            color: var(--text-color);
        }

        &.is-active,
        &[aria-pressed="true"] {
            background-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        }
    }
}

.numerology-hero-head {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 1.1rem;
    padding: 2rem 2.2rem;
    border-radius: 2rem;

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 1.6rem;
    }

    .detail-hero__occasion-tag {
        background-color: var(--body-bg);
    }

    &__subtitle {
        font-size: 1.45rem;
        font-weight: 600;
        color: var(--text-muted);
    }
}

.numerology-hero-meta {
    @extend %flexColumn;
    gap: 0.9rem;
    margin-top: 0.2rem;

    &__row {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__pill,
    &__group-pill {
        @extend %pillBadge;
        gap: 0.5rem;
        padding: 0.42rem 1.2rem;
        font-size: 1.25rem;
    }

    &__pill {
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        color: var(--text-color);
    }

    &__group-pill {
        border: 1px solid transparent;

        &[data-group-code="life_path"] {
            background-color: rgba(16, 185, 129, 0.14);
            border-color: rgba(16, 185, 129, 0.4);
            color: #059669;
        }
        &[data-group-code="master"] {
            background-color: rgba(217, 119, 6, 0.14);
            border-color: rgba(217, 119, 6, 0.42);
            color: #b45309;
        }
        &[data-group-code="karmic_debt"] {
            background-color: rgba(220, 38, 38, 0.13);
            border-color: rgba(220, 38, 38, 0.38);
            color: #b91c1c;
        }
        &[data-group-code="compound"] {
            background-color: rgba(79, 70, 229, 0.13);
            border-color: rgba(79, 70, 229, 0.38);
            color: #4f46e5;
        }
    }

    &__keywords {
        @extend %flexWrapGap;
        gap: 0.7rem;
    }

    &__keyword {
        @extend %pillBadge;
        padding: 0.35rem 1.1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
    }
}

.numerology-couplet {
    @extend %bentoSubCard;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.2rem;
    padding: 1.4rem 1.8rem;
    border-left: 4px solid var(--primary-color);
    border-radius: 1.6rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
        gap: 0.8rem;
    }

    &__item {
        @extend %flexColumn;
        gap: 0.25rem;

        small {
            font-size: 1.1rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            color: var(--text-muted);
        }

        strong {
            font-size: 1.55rem;
            font-weight: 800;
            color: var(--text-color);
            line-height: 1.35;
        }
    }
}

#nmd-group-badge {
    &[data-group-code="life_path"] {
        background-color: #059669;
        color: #ffffff;
    }
    &[data-group-code="master"] {
        background-color: #d97706;
        color: #ffffff;
    }
    &[data-group-code="karmic_debt"] {
        background-color: #b91c1c;
        color: #ffffff;
    }
    &[data-group-code="compound"] {
        background-color: #4f46e5;
        color: #ffffff;
    }
}

#nmd-stat-elem-icon {
    width: 3rem;
    height: 3rem;
    object-fit: contain;
    will-change: transform;
    animation: detailIconFloat 3s ease-in-out infinite;

    &.is-filtered {
        filter: var(--zodiac-filter);
    }
}

.div-related-numerology-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.4rem;

    @include abs.screen(lg) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        gap: 1rem;
    }
}

.num-rel-card {
    @extend %bentoSubCard;
    @extend %bentoInteractive;
    @extend %flexColumn;
    overflow: hidden;

    &:hover,
    &:focus-visible {
        transform: translateY(-3px);
        box-shadow: 0 1rem 2.2rem var(--shadow-color);

        .num-rel-card__img {
            transform: scale(1.04);
        }
    }

    &__thumb {
        position: relative;
        width: 100%;
        aspect-ratio: 2 / 3;
        overflow: hidden;
        background-color: var(--body-bg);
    }

    &__img {
        @extend %imgCover;
        display: block;
        transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &__badge {
        position: absolute;
        top: 0.8rem;
        left: 0.8rem;
        padding: 0.3rem 0.85rem;
        border-radius: 99.9rem;
        background-color: rgba(15, 23, 42, 0.82);
        border: 1px solid rgba(255, 255, 255, 0.24);
        color: #ffffff;
        font-size: 1.1rem;
        font-weight: 800;
        backdrop-filter: blur(6px);
    }

    &__body {
        @extend %flexColumn;
        gap: 0.3rem;
        padding: 1.1rem 1.2rem 1.3rem;
    }

    &__title {
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__sub {
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--text-muted);
        @extend %textEllipsis;
    }
}

.div-lightbox-num-img {
    aspect-ratio: 2 / 3;
    object-fit: contain;
    background-color: #0b0b0c;
}

@media (prefers-reduced-motion: reduce) {
    #nmd-stat-elem-icon {
        animation: none;
    }
}
```

### \_quick-search.scss (285 dòng)

```scss
// scss/components/_quick-search.scss
// Modal Tìm kiếm nhanh (Ctrl + K) dùng chung toàn web
@use "../abstracts" as abs;

.header__search-btn {
    @extend %inlineFlexCenter;
    gap: 0.7rem;
    height: 4.2rem;
    padding: 0 1.2rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-radius: 1.2rem;
    color: var(--text-color);
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        color: var(--primary-color);
    }

    @include abs.screen(xl) {
        width: 4.2rem;
        padding: 0;
    }

    @include abs.screen(sm) {
        width: 3.8rem;
        height: 3.8rem;
    }
}

.header__search-icon {
    width: 1.9rem;
    height: 1.9rem;
    object-fit: contain;
    transition: filter 0.2s ease;
    @extend %flexItemFixed;
}

.header__search-icon {
    width: 1.9rem;
    height: 1.9rem;
    object-fit: contain;
    transition: filter 0.2s ease;
    @extend %flexItemFixed;
}

.header__search-btn:hover .header__search-icon,
.header__search-btn:focus-visible .header__search-icon {
    filter: var(--zodiac-filter);
}

.header__search-kbd {
    padding: 0.2rem 0.6rem;
    border-radius: 0.6rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    font-family: inherit;
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--text-muted);
    line-height: 1.2;
    @extend %textNoWrap;

    @include abs.screen(xl) {
        display: none;
    }
}

.quick-search {
    @extend %fixedCover;
    @extend %flexCenterSafe;
    align-items: flex-start;
    padding: 10vh 1.6rem 2rem;
    z-index: 130;

    &[hidden] {
        display: none;
    }

    &__backdrop {
        @extend %absCover;
        background-color: var(--overlay-bg);
        backdrop-filter: blur(6px);
        @extend %animModalBackdrop;
    }

    &__dialog {
        @extend %bentoCardElevated;
        @extend %animModalDialog;
        @extend %flexColumn;
        position: relative;
        z-index: 1;
        width: 100%;
        max-width: 60rem;
        border-width: 1.5px;
        border-radius: 2.2rem;
        box-shadow: 0 2.4rem 5rem var(--shadow-color);
        overflow: hidden;
    }

    &__bar {
        @extend %flexItemCenter;
        gap: 1.1rem;
        padding: 1.4rem 1.8rem;
        border-bottom: 1px solid var(--border-color);
        background-color: var(--body-bg);
    }

    &__bar-icon {
        width: 2rem;
        height: 2rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    &__input {
        flex: 1;
        min-width: 0;
        border: none;
        background: transparent;
        font-size: 1.55rem;
        font-weight: 600;
        color: var(--text-color);

        &:focus {
            outline: none;
        }

        &::placeholder {
            color: var(--text-muted);
            font-weight: 500;
        }
    }

    &__close {
        @extend %flexItemFixed;
        height: 2.8rem;
        padding: 0 0.9rem;
        border-radius: 0.8rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--text-muted);
        cursor: pointer;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__body {
        max-height: 54vh;
        overflow-y: auto;
        padding: 1rem;
        background-color: var(--body-bg);
    }

    &__list {
        @extend %flexColumn;
        gap: 0.45rem;
    }

    &__group-label {
        padding: 0.6rem 1rem 0.2rem;
        font-size: 1.12rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--text-muted);
    }

    &__item {
        @extend %flexBetween;
        gap: 1.2rem;
        width: 100%;
        padding: 1rem 1.2rem;
        border-radius: 1.2rem;
        background-color: transparent;
        border: 1px solid transparent;
        text-align: left;
        cursor: pointer;
        text-decoration: none;
        @extend %transTheme;

        &:hover,
        &.is-active {
            background-color: var(--bg-surface);
            border-color: color-mix(in srgb, var(--primary-color) 45%, var(--border-color));
        }

        &.is-active .quick-search__item-arrow {
            color: var(--primary-color);
            transform: translateX(2px);
        }
    }

    &__item-main {
        @extend %flexColumn;
        gap: 0.2rem;
        min-width: 0;
    }

    &__item-title {
        font-size: 1.42rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__item-sub {
        font-size: 1.22rem;
        color: var(--text-muted);
        @extend %textEllipsis;
    }

    &__item-meta {
        @extend %flexItemCenter;
        gap: 0.7rem;
        @extend %flexItemFixed;
    }

    &__item-badge {
        @extend %pillBadge;
        padding: 0.25rem 0.85rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1px solid var(--border-color);
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__item-arrow {
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--text-muted);
        transition:
            transform 0.2s ease,
            color 0.2s ease;
    }

    &__empty {
        padding: 2.6rem 1.6rem;
        text-align: center;
        font-size: 1.38rem;
        color: var(--text-muted);
    }

    &__foot {
        @extend %flexItemCenter;
        gap: 1.6rem;
        padding: 1rem 1.8rem;
        background-color: var(--bg-surface);
        border-top: 1px solid var(--border-color);
        font-size: 1.18rem;
        color: var(--text-muted);

        @include abs.screen(sm) {
            display: none;
        }
    }

    &__hint {
        @extend %flexItemCenter;
        gap: 0.45rem;

        kbd {
            padding: 0.15rem 0.55rem;
            border-radius: 0.5rem;
            background-color: var(--body-bg);
            border: 1px solid var(--border-color);
            font-family: inherit;
            font-size: 1.08rem;
            font-weight: 800;
            color: var(--text-color);
        }
    }
}
```

### \_segmented-control.scss (157 dòng)

```scss
// scss/components/_segmented-control.scss
// Component chuyển chế độ có thanh trượt mượt (dùng chung toàn web)
@use "../abstracts" as abs;

.segmented-control {
    --seg-count: 2;
    --seg-index: 0;
    --seg-pad: 0.4rem;
    --seg-radius: 1.4rem;
    --seg-radius-inner: 1rem;

    position: relative;
    display: grid;
    grid-template-columns: repeat(var(--seg-count), minmax(0, 1fr));
    align-items: center;
    height: 4.8rem;
    padding: var(--seg-pad);
    background-color: var(--bg-surface);
    border: 1.5px solid var(--border-color);
    border-radius: var(--seg-radius);
    user-select: none;
    @extend %transTheme;

    &::before {
        content: "";
        position: absolute;
        top: var(--seg-pad);
        bottom: var(--seg-pad);
        left: var(--seg-pad);
        width: calc((100% - (var(--seg-pad) * 2)) / var(--seg-count));
        border-radius: var(--seg-radius-inner);
        background-color: var(--primary-color);
        box-shadow: 0 0.35rem 1rem var(--shadow-color);
        transform: translateX(calc(var(--seg-index) * 100%));
        transition:
            transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
            var(--theme-transition);
        pointer-events: none;
        z-index: 0;
    }

    &__item {
        position: relative;
        z-index: 1;
        @extend %inlineFlexCenter;
        gap: 0.65rem;
        height: 100%;
        padding: 0 1.2rem;
        border-radius: var(--seg-radius-inner);
        background: transparent;
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-muted);
        cursor: pointer;
        @extend %textNoWrap;
        transition: color 0.24s ease;

        &:hover {
            color: var(--text-color);

            .segmented-control__icon {
                transform: scale(1.1);
            }
        }

        &:focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: -2px;
        }

        &.is-active {
            color: #ffffff;

            .segmented-control__dot {
                background-color: #ffffff;
                box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
                @extend %animFestivalPop;
            }

            .segmented-control__icon {
                @extend %animFestivalPop;
            }
        }
    }

    &__dot {
        width: 0.72rem;
        height: 0.72rem;
        border-radius: 50%;
        background-color: var(--text-muted);
        @extend %flexItemFixed;
        transition:
            background-color 0.24s ease,
            box-shadow 0.24s ease;
    }

    // Icon mask-image dùng chung (tự chuyển màu mượt cùng chữ khi thanh trượt đi qua)
    &__icon {
        display: inline-block;
        width: 1.65rem;
        height: 1.65rem;
        @extend %flexItemFixed;
        background-color: currentColor;
        -webkit-mask-image: var(--seg-icon);
        mask-image: var(--seg-icon);
        -webkit-mask-repeat: no-repeat;
        mask-repeat: no-repeat;
        -webkit-mask-position: center;
        mask-position: center;
        -webkit-mask-size: contain;
        mask-size: contain;
        transition:
            background-color 0.24s ease,
            transform 0.22s ease;

        &--male {
            -webkit-mask-image: url("../icons/ui/gender-male.svg");
            mask-image: url("../icons/ui/gender-male.svg");
        }

        &--female {
            -webkit-mask-image: url("../icons/ui/gender-female.svg");
            mask-image: url("../icons/ui/gender-female.svg");
        }
    }

    &--sm {
        --seg-pad: 0.35rem;
        --seg-radius: 1.2rem;
        --seg-radius-inner: 0.85rem;
        height: 3.8rem;

        .segmented-control__item {
            padding: 0 1.3rem;
            font-size: 1.25rem;
        }

        .segmented-control__icon {
            width: 1.45rem;
            height: 1.45rem;
        }
    }

    &--pill {
        --seg-radius: 99.9rem;
        --seg-radius-inner: 99.9rem;
    }
}

@media (prefers-reduced-motion: reduce) {
    .segmented-control::before,
    .segmented-control__item.is-active .segmented-control__dot,
    .segmented-control__item.is-active .segmented-control__icon {
        transition-duration: 0.01ms !important;
        animation-duration: 0.01ms !important;
    }
}
```

### \_tarot-card.scss (365 dòng)

```scss
// scss/components/_tarot-card.scss
// Component Lá bài Tarot Rider-Waite 7:12 & Bento Detail cho tarot-detail.html
@use "../abstracts" as abs;

.tarot-hero-grid {
    display: grid;
    grid-template-columns: 28rem minmax(0, 1fr);
    align-items: stretch;
    gap: 2.4rem;

    @include abs.screen(lg) {
        grid-template-columns: 24rem minmax(0, 1fr);
        gap: 2rem;
    }

    @include abs.screen(md) {
        grid-template-columns: 1fr;
        justify-items: center;
    }

    .detail-hero__info {
        justify-content: flex-start;
        gap: 1.4rem;
        width: 100%;
    }

    .detail-hero__action-row {
        margin-top: auto;
        padding-top: 0.4rem;
        flex-wrap: wrap;
    }
}

.tarot-card {
    @extend %flexColumn;
    gap: 1.2rem;
    width: 100%;
    max-width: 28rem;

    &[data-element="fire"] {
        --tarot-accent: #ef4444;
    }
    &[data-element="water"] {
        --tarot-accent: #3b82f6;
    }
    &[data-element="air"] {
        --tarot-accent: #8b5cf6;
    }
    &[data-element="earth"] {
        --tarot-accent: #10b981;
    }
}

.div-tarot-poster {
    position: relative;
    width: 100%;
    aspect-ratio: 7 / 12;
    border-radius: 2.2rem;
    overflow: hidden;
    background-color: var(--bg-surface);
    border: 2px solid var(--tarot-accent, var(--primary-color));
    box-shadow: 0 1.4rem 3.2rem var(--shadow-color);
    cursor: zoom-in;
    @extend %transInteractive;

    img {
        @extend %imgCover;
        display: block;
        transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &[data-orientation="reversed"] img {
        transform: rotate(180deg);
    }

    &:hover,
    &:focus-visible {
        transform: translateY(-4px);
        box-shadow: 0 1.8rem 3.8rem var(--shadow-color);

        img {
            transform: scale(1.03);
        }

        &[data-orientation="reversed"] img {
            transform: rotate(180deg) scale(1.03);
        }

        .div-tarot-poster__zoom {
            opacity: 1;
            transform: translateY(0);
        }
    }

    &__zoom {
        @extend %pillBadge;
        position: absolute;
        right: 1.2rem;
        bottom: 1.2rem;
        z-index: 3;
        padding: 0.5rem 1.2rem;
        background-color: rgba(15, 23, 42, 0.84);
        border: 1px solid rgba(255, 255, 255, 0.28);
        color: #ffffff;
        font-size: 1.15rem;
        backdrop-filter: blur(6px);
        pointer-events: none;
        opacity: 0;
        transform: translateY(0.4rem);
        transition:
            opacity 0.25s ease,
            transform 0.25s ease;
    }
}

// Công tắc chuyển Chiều Xuôi ⇄ Chiều Ngược
.div-orient-switch {
    @extend %bentoSubCard;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.6rem;
    padding: 0.5rem;
    border-radius: 1.6rem;

    &__btn {
        @extend %inlineFlexCenter;
        height: 4rem;
        padding: 0 1rem;
        border-radius: 1.2rem;
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
        @extend %textNoWrap;
        @extend %transInteractive;

        &:hover {
            color: var(--text-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        }

        &[data-set-orient="reversed"].is-active {
            background-color: #7c3aed;
        }
    }
}

.tarot-hero-head {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 1.1rem;
    padding: 2rem 2.2rem;
    border-radius: 2rem;

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 1.6rem;
    }

    .detail-hero__occasion-tag {
        background-color: var(--body-bg);
    }
}

.tarot-hero-meta {
    @extend %flexColumn;
    gap: 0.9rem;
    margin-top: 0.2rem;

    &__row {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__orient-pill {
        @extend %pillBadge;
        gap: 0.5rem;
        padding: 0.45rem 1.2rem;
        font-size: 1.25rem;
        border: 1px solid transparent;

        &[data-orientation="upright"] {
            background-color: rgba(16, 185, 129, 0.14);
            border-color: rgba(16, 185, 129, 0.4);
            color: #059669;
        }

        &[data-orientation="reversed"] {
            background-color: rgba(124, 58, 237, 0.14);
            border-color: rgba(124, 58, 237, 0.4);
            color: #7c3aed;
        }
    }

    &__keywords {
        @extend %flexWrapGap;
        gap: 0.7rem;
    }

    &__keyword {
        @extend %pillBadge;
        padding: 0.35rem 1.1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
    }
}

#trd-suit-badge {
    &[data-suit="major"] {
        background-color: #d97706;
        color: #ffffff;
    }
    &[data-suit="wands"] {
        background-color: #dc2626;
        color: #ffffff;
    }
    &[data-suit="swords"] {
        background-color: #4f46e5;
        color: #ffffff;
    }
    &[data-suit="cups"] {
        background-color: #0284c7;
        color: #ffffff;
    }
    &[data-suit="pentacles"] {
        background-color: #059669;
        color: #ffffff;
    }
}

#trd-stat-orient-card {
    cursor: pointer;
}

.div-tarot-compare-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.6rem;

    @include abs.screen(md) {
        grid-template-columns: 1fr;
    }

    .div-detail-block {
        cursor: pointer;

        &.is-active-orient {
            background-color: var(--primary-soft-bg, var(--body-bg));
            border-color: var(--primary-color);
            box-shadow: 0 0.8rem 2rem var(--shadow-color);
        }

        &[data-compare-orient="reversed"].is-active-orient {
            border-color: #7c3aed;
        }
    }

    .div-detail-block__kicker {
        font-size: 1.35rem;
        line-height: 1.55;
        color: var(--text-muted);

        strong {
            color: var(--text-color);
        }
    }
}

.div-related-tarot-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.4rem;

    @include abs.screen(lg) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        gap: 1rem;
    }
}

.tarot-rel-card {
    @extend %bentoSubCard;
    @extend %bentoInteractive;
    @extend %flexColumn;
    overflow: hidden;

    &:hover,
    &:focus-visible {
        transform: translateY(-3px);
        box-shadow: 0 1rem 2.2rem var(--shadow-color);

        .tarot-rel-card__img {
            transform: scale(1.04);
        }
    }

    &__thumb {
        position: relative;
        width: 100%;
        aspect-ratio: 7 / 12;
        overflow: hidden;
        background-color: var(--body-bg);
    }

    &__img {
        @extend %imgCover;
        display: block;
        transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &__badge {
        position: absolute;
        top: 0.8rem;
        left: 0.8rem;
        padding: 0.3rem 0.8rem;
        border-radius: 99.9rem;
        background-color: rgba(15, 23, 42, 0.82);
        border: 1px solid rgba(255, 255, 255, 0.24);
        color: #ffffff;
        font-size: 1.1rem;
        font-weight: 800;
        backdrop-filter: blur(6px);
    }

    &__body {
        @extend %flexColumn;
        gap: 0.3rem;
        padding: 1.1rem 1.2rem 1.3rem;
    }

    &__title {
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__sub {
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--text-muted);
        @extend %textEllipsis;
    }
}

.div-lightbox-tarot-img {
    aspect-ratio: 7 / 12;
    object-fit: contain;
    background-color: #0b0b0c;
    transition: transform 0.4s ease;

    &.is-reversed {
        transform: rotate(180deg);
    }
}
```

### \_term-modal.scss (306 dòng)

```scss
// scss/components/_term-modal.scss
// Component Modal Giải Nghĩa Chuyên Sâu dùng chung toàn web (Day, Year, Bazi, Festival, Utilities)
@use "../abstracts" as abs;

.day-term-modal {
    @extend %fixedCover;
    @extend %flexCenterSafe;
    z-index: 120;
    padding: 2rem;

    &__backdrop {
        @extend %absCover;
        background-color: var(--overlay-bg);
        backdrop-filter: blur(6px);
        @extend %animModalBackdrop;
    }

    &__dialog {
        @extend %bentoCardElevated;
        @extend %animModalDialog;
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
        cursor: pointer;
        @extend %transInteractive;

        &:hover {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            transform: rotate(90deg);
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
            will-change: transform;

            &:not(.el-icon) {
                filter: var(--icon-filter);
            }
        }

        &.is-zodiac-filtered img:not(.el-icon) {
            filter: var(--zodiac-filter);
        }

        &.is-zodiac-filtered:not([data-dir-code]):not([data-term-anim]):not([data-lucdieu-slug]) img {
            animation: yearZodiacFloat 3.2s ease-in-out infinite;
        }

        strong {
            font-size: 1.4rem;
            font-weight: 800;
            color: var(--primary-color);
        }

        &[data-dir-code="hy"] img {
            animation: dayDirHyFloat 2.8s ease-in-out infinite;
        }

        &[data-dir-code="tai"] img {
            animation: dayDirTaiBounce 2.6s ease-in-out infinite;
        }

        &[data-dir-code="hac"] img {
            animation: dayDirHacWarn 3.2s ease-in-out infinite;
        }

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

        &[data-modal-kind="time"] img,
        &[data-modal-kind="napam"] img,
        &[data-modal-kind="bagua"] img,
        &[data-modal-kind="remedy"] img {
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
    .day-term-modal__backdrop,
    .day-term-modal__dialog,
    .day-term-modal__visual img {
        animation: none !important;
    }
}
```

### \_week-calendar.scss (1504 dòng)

```scss
// scss/components/_week-calendar.scss
@use "../abstracts" as abs;

.week-cal {
    @extend %bentoCard;
    @extend %flexColumn;
    gap: 2.2rem;
    padding: 2.6rem 2.8rem 3.2rem;
    border-radius: 2.8rem;
    box-shadow: 0 0.8rem 2.4rem var(--shadow-color);
    line-height: 1.5;

    @include abs.screen(md) {
        padding: 1.8rem 1.8rem 2.4rem;
        border-radius: 2rem;
        gap: 1.8rem;
    }

    // ==========================================================================
    // 1. HEADER & THANH ĐIỀU HƯỚNG TUẦN
    // ==========================================================================
    &__header {
        @extend %flexBetween;
        flex-wrap: wrap;
        align-items: flex-end;
        gap: 1.2rem;
        padding-bottom: 0.4rem;
    }

    &__intro {
        @extend %flexColumn;
        gap: 0.4rem;
    }

    &__title-row {
        @extend %flexWrapGap;
    }

    &__week-badge,
    &__lunar-badge {
        @extend %pillBadge;
        font-size: 1.25rem;
        font-weight: 700;
        line-height: 1.5;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--primary-color);
    }

    &__lunar-badge {
        color: var(--text-muted);
    }

    &__heading {
        font-size: clamp(2.2rem, 2.8vw, 3rem);
        font-weight: 800;
        line-height: 1.25;
        color: var(--text-color);
        letter-spacing: -0.02em;
    }

    &__toolbar {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 0.8rem;
        padding: 0.6rem 0.8rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 99.9rem;

        @include abs.screen(md) {
            width: 100%;
            justify-content: space-between;
            border-radius: 1.4rem;
        }
    }

    &__nav-btn {
        @extend %inlineFlexCenter;
        gap: 0.6rem;
        height: 3.6rem;
        padding: 0 1.4rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 99.9rem;
        font-size: 1.3rem;
        font-weight: 700;
        line-height: 1.5;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }
    }

    &__toolbar-center {
        @extend %flexItemCenter;
        gap: 0.8rem;
        padding: 0 0.4rem;
    }

    &__range-label {
        font-size: 1.4rem;
        font-weight: 700;
        line-height: 1.5;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;

        @include abs.screen(sm) {
            display: none;
        }
    }

    &__today-btn {
        height: 3.4rem;
        padding: 0 1.4rem;
        border-radius: 99.9rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.3rem;
        font-weight: 700;
        line-height: 1.5;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-hover);
        }
    }

    // ==========================================================================
    // 2. TẦNG 1: CỘT TRÁI (THẺ DETAIL FLAT UI) + CỘT PHẢI (LƯỚI 7 NGÀY)
    // ==========================================================================
    &__body {
        display: grid;
        grid-template-columns: 39rem 1fr;
        align-items: stretch;
        gap: 2rem;

        @include abs.screen(xl) {
            grid-template-columns: 35rem 1fr;
        }

        @include abs.screen(lg) {
            grid-template-columns: 1fr;
        }
    }

    &__hero {
        position: relative;
        overflow: visible;
        z-index: 12;
        @extend %flexColumn;
        justify-content: space-between;
        gap: 1.4rem;
        padding: 2.4rem;
        background-color: var(--primary-color);
        border: 1px solid var(--primary-hover);
        border-radius: 2.4rem;
        color: #ffffff;
        line-height: 1.5;
        box-shadow: 0 1rem 2.8rem var(--shadow-color);
        @extend %transTheme;

        @include abs.screen(sm) {
            padding: 1.8rem;
            border-radius: 2rem;
        }

        // Reset kế thừa nowrap / chữ trắng từ cột trái cho Bento Tooltip bên trong
        .bento-tooltip {
            white-space: normal;
            text-align: left;
            line-height: 1.5;
            font-weight: 500;
        }

        &-bg {
            position: absolute;
            inset: 0;
            border-radius: inherit;
            overflow: hidden;
            pointer-events: none;
            z-index: 0;
        }

        &-top {
            position: relative;
            z-index: 2;
            @extend %flexColumn;
            gap: 0.75rem;
            padding-bottom: 1.4rem;
            border-bottom: 1px solid var(--hero-border-color);
        }

        &-badges {
            @extend %flexBetween;
            flex-wrap: wrap;
            gap: 0.8rem;
        }

        &-pill,
        &-fortune {
            @extend %pillBadge;
            padding: 0.35rem 1.2rem;
            font-size: 1.25rem;
            line-height: 1.5;
        }

        &-pill {
            background-color: #ffffff;
            color: var(--primary-active);
        }

        &-fortune {
            background-color: var(--hero-box-bg);
            border: 1px solid var(--hero-border-color);
            color: #ffffff;
        }

        &-date {
            @extend %flexItemCenter;
            align-items: baseline;
            flex-wrap: wrap;
            gap: 1rem;
            margin-top: 0.1rem;
        }

        &-solar {
            font-size: clamp(4.8rem, 5.4vw, 6rem);
            font-weight: 800;
            line-height: 1;
            letter-spacing: -0.03em;
            font-variant-numeric: tabular-nums;
        }

        &-weekday {
            font-size: 2.1rem;
            font-weight: 700;
            line-height: 1.3;
            color: var(--hero-text-soft);
        }

        &-lunar {
            font-size: 1.38rem;
            line-height: 1.45;
            color: var(--hero-text-soft);

            strong {
                color: #ffffff;
            }
        }

        &-meta-pills {
            @extend %flexWrapGap;
            gap: 0.7rem;
            margin-top: 0.3rem;
        }

        &-meta-badge {
            @extend %pillBadge;
            gap: 0.55rem;
            padding: 0.38rem 1.1rem;
            background-color: var(--hero-box-bg);
            border: 1px solid var(--hero-border-color);
            font-size: 1.22rem;
            font-weight: 600;
            line-height: 1.45;
            color: #ffffff;

            strong {
                font-weight: 800;
            }

            &--btn {
                cursor: pointer;
                @extend %transInteractive;

                &:hover,
                &:focus-visible {
                    background-color: var(--hero-chip-bg);
                    border-color: #ffffff;
                    transform: translateY(-1px);
                }
            }
        }

        &-subline {
            font-size: 1.22rem;
            font-weight: 600;
            color: var(--hero-text-soft);
            margin-top: 0.15rem;
        }

        // Đặt z-index cao hơn -top và -actions để Tooltip từ 2 hộp Giờ nổi lên không bị che
        &-hours {
            position: relative;
            z-index: 6;
            @extend %flexColumn;
            gap: 1rem;
        }

        &-actions.fengshui-actions {
            position: relative;
            z-index: 2;
            grid-template-columns: 1fr;
            gap: 1rem;
            padding: 0;
            border: none;
        }

        &-footer {
            position: relative;
            z-index: 2;
            @extend %flexBetween;
            padding-top: 0.2rem;
        }

        &-links {
            @extend %flexItemCenter;
            flex-wrap: wrap;
            gap: 0.8rem;
        }

        &-link {
            @extend %inlineFlexCenter;
            gap: 0.65rem;
            height: 3.9rem;
            padding: 0 1.6rem;
            background-color: var(--hero-chip-bg);
            color: #ffffff;
            border: 1px solid transparent;
            border-radius: 99.9rem;
            font-size: 1.3rem;
            font-weight: 700;
            line-height: 1.5;
            text-decoration: none;
            @extend %transInteractive;

            &:hover,
            &:focus-visible {
                background-color: var(--primary-active);
                color: #ffffff;
                transform: translateY(-2px);
            }

            &--ghost {
                background-color: transparent;
                border-color: var(--hero-border-color);

                &:hover,
                &:focus-visible {
                    background-color: var(--hero-box-bg);
                    border-color: #ffffff;
                }
            }
        }

        &-zodiac {
            @extend %bentoWatermark;
            right: -0.8rem;
            bottom: -0.8rem;
            width: 13.5rem;
            height: 13.5rem;
            opacity: 0.14;
            filter: var(--zodiac-filter-active);
            transform: none;
        }
    }

    &__meta-ext {
        font-size: 1.15rem;
        opacity: 0.85;
        font-weight: 800;
    }

    // Hộp Giờ Hoàng Đạo & Hắc Đạo trong cột trái
    &__dao-box {
        position: relative;
        z-index: 1;
        @extend %flexColumn;
        gap: 0.85rem;
        padding: 1.25rem 1.35rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);
        border-radius: 1.6rem;
        @extend %transTheme;

        &:hover,
        &:focus-within {
            z-index: 20;
        }

        &--bad {
            background-color: rgba(0, 0, 0, 0.14);
        }
    }

    &__dao-head {
        @extend %flexBetween;
        gap: 0.8rem;
    }

    &__dao-title {
        @extend %flexItemCenter;
        gap: 0.65rem;

        h2 {
            font-size: 1.28rem;
            font-weight: 800;
            line-height: 1.35;
            color: #ffffff;
        }
    }

    &__dao-icon {
        width: 1.8rem;
        height: 1.8rem;
        object-fit: contain;
        filter: brightness(0) invert(1);
        @extend %flexItemFixed;

        &--sun {
            @extend %animHoangDaoSun;
        }

        &--moon {
            @extend %animHacDaoMoon;
        }
    }

    &__dao-help {
        position: relative;
        @extend %flexCenter;
        width: 2.3rem;
        height: 2.3rem;
        border-radius: 50%;
        background-color: var(--hero-chip-bg);
        border: 1.5px solid var(--hero-border-color);
        color: #ffffff;
        font-size: 1.2rem;
        font-weight: 800;
        cursor: pointer;
        @extend %flexItemFixed;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            z-index: 30;
            background-color: #ffffff;
            border-color: #ffffff;
            color: var(--primary-active);
            transform: scale(1.08);
        }
    }

    &__dao-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.65rem;
    }

    &__hour-chip {
        position: relative;
        @extend %flexCenter;
        height: 3.3rem;
        padding: 0 0.9rem;
        border-radius: 99.9rem;
        background-color: var(--hero-chip-bg);
        border: 1px solid var(--hero-border-color);
        font-size: 1.22rem;
        font-weight: 700;
        color: #ffffff;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        @extend %textNoWrap;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            z-index: 30;
            background-color: rgba(255, 255, 255, 0.28);
            border-color: #ffffff;
            transform: translateY(-1px);
        }

        &--bad {
            background-color: rgba(0, 0, 0, 0.16);
            color: var(--hero-text-soft);

            &:hover,
            &:focus-visible {
                background-color: rgba(0, 0, 0, 0.28);
                color: #ffffff;
            }
        }

        &.is-current-hour {
            background-color: #ffffff;
            border-color: #ffffff;
            color: var(--primary-active);
            font-weight: 800;
            box-shadow: 0 0.4rem 1.2rem rgba(0, 0, 0, 0.18);
        }
    }

    // Giữ nguyên style hộp Việc nên làm / Việc nên tránh Flat UI
    &__flat-action.fengshui-actions__box {
        gap: 0.8rem;
        padding: 1.35rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);
        border-radius: 1.6rem;
        @extend %transTheme;

        .fengshui-actions__header {
            justify-content: flex-start;
            gap: 0.8rem;
            margin-bottom: 0.2rem;
        }

        .fengshui-actions__badge {
            font-size: 1.25rem;
            font-weight: 800;
            line-height: 1.5;
            color: #ffffff;
        }

        .fengshui-actions__icon {
            width: 2.2rem;
            height: 2.2rem;
            font-size: 1.15rem;
            background-color: var(--hero-chip-bg);
            border: 1px solid var(--hero-border-color);
            color: #ffffff;
        }

        .fengshui-actions__list {
            gap: 0.6rem;
        }

        .fengshui-actions__chip {
            padding: 0.38rem 1.05rem;
            font-size: 1.22rem;
            line-height: 1.5;
            background-color: var(--hero-chip-bg);
            border: 1px solid var(--hero-border-color);
            color: #ffffff;
            box-shadow: none;
        }
    }

    // ==========================================================================
    // 3. CỘT PHẢI: LƯỚI 2 CỘT 7 NGÀY & THẺ CHỦ NHẬT .day-card--full-width
    // ==========================================================================
    &__grid {
        @extend %gridCols2;
        gap: 1.4rem;

        @include abs.screen(md) {
            grid-template-columns: 1fr;
        }
    }

    &__card {
        @extend %bentoSubCard;
        @extend %bentoInteractive;
        @extend %flexColumn;
        position: relative;
        overflow: visible;
        justify-content: space-between;
        gap: 1rem;
        padding: 1.8rem;
        border-radius: 2rem;
        text-align: left;
        line-height: 1.5;
        cursor: pointer;

        &:hover,
        &:focus-visible {
            z-index: 6;

            .week-cal__card-zodiac {
                opacity: 0.36;
                transform: scale(1.08) rotate(0deg);
            }
        }

        &--active,
        &[aria-current="date"] {
            background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 9%, var(--body-bg)));
            border: 2px solid var(--primary-color);
            box-shadow: 0 0.8rem 2.2rem var(--shadow-color);

            .week-cal__card-day {
                color: var(--primary-color);
            }

            &:hover,
            &:focus-visible {
                background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 12%, var(--body-bg)));
            }
        }

        &.day-card--full-width {
            grid-column: span 2;
            display: grid;
            grid-template-columns: 1fr 1fr;
            align-items: start;
            gap: 2.4rem;

            @include abs.screen(md) {
                grid-column: span 1;
                grid-template-columns: 1fr;
                gap: 1.2rem;
            }

            .day-card__col-left {
                position: relative;
                z-index: 2;
                @extend %flexColumn;
                justify-content: space-between;
                gap: 1.2rem;
                height: 100%;
                padding-right: 2rem;
                border-right: 1px dashed var(--border-color);

                @include abs.screen(md) {
                    padding-right: 0;
                    border-right: none;
                }
            }

            .day-card__col-right {
                position: relative;
                z-index: 2;
                @extend %flexColumn;
                justify-content: center;
                height: 100%;

                .week-cal__card-meta {
                    padding-top: 0;
                    border-top: none;
                    gap: 1rem;
                }
            }
        }

        &.is-highlighted {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, var(--body-bg));
            transform: translateY(-2px);
        }

        &.is-dimmed {
            opacity: 0.24;
            transform: scale(0.985);
        }

        &-bg {
            position: absolute;
            inset: 0;
            border-radius: inherit;
            overflow: hidden;
            pointer-events: none;
            z-index: 0;
        }

        &-head {
            position: relative;
            z-index: 2;
            @extend %flexBetween;
            align-items: flex-start;
            gap: 0.8rem;
            width: 100%;
        }

        &-title-group {
            @extend %flexColumn;
            gap: 0.2rem;
            min-width: 0;
        }

        &-badges-wrap {
            @extend %flexItemCenter;
            flex-wrap: wrap;
            justify-content: flex-end;
            gap: 0.45rem;
            flex-shrink: 0;
        }

        &-day {
            @extend %inlineFlexCenter;
            gap: 0.55rem;
            font-size: 1.68rem;
            font-weight: 800;
            line-height: 1.35;
            color: var(--text-color);

            &--sun {
                color: var(--color-danger);
            }
        }

        &-note-dot {
            display: inline-block;
            width: 0.75rem;
            height: 0.75rem;
            border-radius: 50%;
            background-color: var(--color-success);
            box-shadow: 0 0 0 2px var(--bg-surface);
            @extend %flexItemFixed;
        }

        &-sub {
            font-size: 1.28rem;
            font-weight: 600;
            line-height: 1.45;
            color: var(--text-muted);
        }

        &-section {
            position: relative;
            z-index: 2;
            @extend %flexColumn;
        }

        &-label,
        &-meta-title {
            display: block;
            margin-bottom: 0.4rem;
            font-size: 1.22rem;
            font-weight: 700;
            line-height: 1.45;
            color: var(--text-color);
        }

        &-hours-wrap {
            position: relative;
            display: block;
        }

        &-hours {
            font-size: 1.28rem;
            line-height: 1.5;
            color: var(--text-muted);
            @extend %textClamp2;
        }

        &-meta {
            position: relative;
            z-index: 2;
            @extend %flexColumn;
            gap: 0.75rem;
            padding-top: 1rem;
            border-top: 1px dashed var(--border-color);
            width: 100%;
        }

        &-meta-group {
            @extend %flexColumn;
        }

        &-do,
        &-dont {
            font-size: 1.28rem;
            font-weight: 600;
            line-height: 1.5;
        }

        &-do {
            color: var(--color-success);
        }

        &-dont {
            color: var(--color-danger);
        }

        &-zodiac {
            @extend %bentoWatermark;
            right: 0.8rem;
            bottom: 0.8rem;
            width: 4.8rem;
            height: 4.8rem;
            opacity: 0.14;
            transform: scale(0.88) rotate(-8deg);
        }
    }

    // ==========================================================================
    // 4. BADGE & CHÚ THÍCH LEGEND
    // ==========================================================================
    &__badge,
    &__legend-badge {
        @extend %pillBadge;
        font-weight: 700;
        line-height: 1.5;
        border: 1px solid transparent;

        &--good {
            background-color: rgba(234, 179, 8, 0.15);
            border-color: rgba(234, 179, 8, 0.35);
            color: #b45309;
        }

        &--bad {
            background-color: rgba(107, 114, 128, 0.14);
            border-color: rgba(107, 114, 128, 0.3);
            color: var(--text-color);
        }

        &--today {
            background-color: var(--primary-soft-bg, rgba(245, 158, 11, 0.14));
            border-color: var(--primary-color);
            color: var(--primary-color);
        }

        &--holiday {
            background-color: color-mix(in srgb, var(--color-danger) 12%, transparent);
            border-color: color-mix(in srgb, var(--color-danger) 30%, transparent);
            color: var(--color-danger);
        }
    }

    &__legend-badge {
        height: 3.6rem;
        padding: 0 1.4rem;
        font-size: 1.3rem;
    }

    &__badge-dot {
        display: inline-block;
        width: 0.8rem;
        height: 0.8rem;
        border-radius: 50%;
        @extend %flexItemFixed;

        &--good {
            background-color: #eab308;
        }

        &--bad {
            background-color: #374151;
        }

        &--today {
            background-color: var(--primary-color);
        }

        &--light {
            background-color: #ffffff;
        }
    }

    &__footer {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.4rem;
        padding-top: 1.2rem;
        border-top: 1px solid var(--border-color);
    }

    &__legend {
        padding-top: 0;
    }

    &__footnote {
        padding: 0.6rem 1.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 99.9rem;
        font-size: 1.25rem;
        line-height: 1.5;
        color: var(--text-muted);
    }
}

// ==========================================================================
// 5. TẦNG 2: BỘ LỌC CHỌN NGÀY VÀNG & TỔNG KẾT VẬN KHÍ TUẦN
// ==========================================================================
.week-tools {
    @extend %flexColumn;
    gap: 1.6rem;
    padding-top: 2rem;
    border-top: 1px dashed var(--border-color);

    &__filter-card {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 1.3rem;
        padding: 2rem 2.2rem;
        border-radius: 2rem;
    }

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        align-items: flex-start;
        gap: 1rem;
    }

    &__title {
        font-size: 1.8rem;
        font-weight: 800;
        color: var(--text-color);
        line-height: 1.3;
    }

    &__sub {
        margin-top: 0.25rem;
        font-size: 1.32rem;
        color: var(--text-muted);
    }

    &__reset-btn {
        height: 3.2rem;
        padding: 0 1.3rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-muted);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__chips {
        @extend %flexWrapGap;
        gap: 0.85rem;
    }

    &__chip {
        @extend %pillBadge;
        height: 3.6rem;
        padding: 0 1.5rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.3rem;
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

        &.is-active {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        }
    }

    &__summary-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1.4rem;

        @include abs.screen(lg) {
            grid-template-columns: 1fr;
        }
    }
}

.week-summary-card {
    @extend %bentoSubCard;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 0.8rem;
    padding: 2rem;
    border-radius: 2rem;
    text-align: left;

    &--best {
        @extend %bentoInteractive;
        background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 8%, var(--bg-surface)));
        border: 1.5px solid var(--primary-color);
        cursor: pointer;
    }

    &__eyebrow {
        font-size: 1.2rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--primary-color);
    }

    &__headline {
        font-size: 1.85rem;
        font-weight: 800;
        line-height: 1.3;
        color: var(--text-color);
    }

    &__desc {
        font-size: 1.3rem;
        line-height: 1.5;
        color: var(--text-muted);
    }

    &__cta {
        margin-top: 0.3rem;
        font-size: 1.28rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    &__bar {
        display: flex;
        width: 100%;
        height: 0.9rem;
        border-radius: 99.9rem;
        overflow: hidden;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
    }

    &__bar-seg {
        display: block;
        height: 100%;
        transition: width 0.45s ease;

        &--good {
            background-color: #eab308;
        }

        &--normal {
            background-color: color-mix(in srgb, var(--primary-color) 42%, var(--border-color));
        }

        &--bad {
            background-color: #6b7280;
        }
    }
}

// ==========================================================================
// 6. TẦNG 3: BIỂU ĐỒ NHỊP CÁT KHÍ 7 NGÀY (WEEKLY PULSE CHART + ANIMATION)
// ==========================================================================
.week-pulse {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 1.8rem;
    padding: 2.2rem 2.4rem;
    border-radius: 2.2rem;

    @include abs.screen(sm) {
        padding: 1.8rem 1.4rem;
    }

    &__header {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
    }

    &__title {
        font-size: 1.85rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.25rem;
        font-size: 1.3rem;
        color: var(--text-muted);
    }

    &__mode-pill {
        @extend %pillBadge;
        padding: 0.4rem 1.3rem;
        background-color: var(--body-bg);
        border: 1px solid var(--primary-color);
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__chart {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        gap: 1.2rem;
        align-items: end;
        padding-top: 0.6rem;

        @include abs.screen(md) {
            gap: 0.65rem;
        }

        @include abs.screen(sm) {
            overflow-x: auto;
            grid-template-columns: repeat(7, minmax(7.6rem, 1fr));
            padding-bottom: 0.6rem;
        }
    }

    &__col {
        @extend %flexColumnCenterAll;
        gap: 0.7rem;
        padding: 1.2rem 0.8rem;
        border-radius: 1.6rem;
        background-color: var(--body-bg);
        border: 1.5px solid var(--border-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            transform: translateY(-2px);
        }

        &.is-active {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 10%, var(--body-bg)));
            box-shadow: 0 0.6rem 1.8rem var(--shadow-color);
        }
    }

    &__score {
        font-size: 1.35rem;
        font-weight: 800;
        font-variant-numeric: tabular-nums;
        color: var(--text-color);
    }

    &__track {
        position: relative;
        width: 100%;
        max-width: 4.2rem;
        height: 11.5rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        display: flex;
        align-items: flex-end;
        padding: 0.35rem;
        overflow: hidden;
    }

    &__fill {
        position: relative;
        overflow: hidden;
        width: 100%;
        height: 0%;
        border-radius: 0.85rem;
        will-change: height;

        &::after {
            content: "";
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, transparent 0%, rgba(255, 255, 255, 0.34) 50%, transparent 100%);
            transform: translateY(130%);
            animation: weekPulseShimmer 3.2s ease-in-out var(--pulse-delay, 0ms) infinite;
        }

        &--high {
            background: linear-gradient(
                180deg,
                var(--primary-color) 0%,
                color-mix(in srgb, var(--primary-color) 72%, #f59e0b) 100%
            );
        }

        &--mid {
            background: linear-gradient(
                180deg,
                color-mix(in srgb, var(--primary-color) 65%, var(--text-muted)) 0%,
                color-mix(in srgb, var(--primary-color) 38%, var(--bg-surface)) 100%
            );
        }

        &--low {
            background: linear-gradient(180deg, #9ca3af 0%, #6b7280 100%);
        }
    }

    // Khi cuộn tới hoặc chuyển tuần -> 7 cột dâng sóng mượt theo thứ tự T2 -> CN
    &.is-animated &__fill {
        height: var(--pulse-target, 50%);
        animation: weekPulseBarRise 0.85s cubic-bezier(0.22, 1, 0.36, 1) var(--pulse-delay, 0ms) both;
    }

    &__day {
        font-size: 1.32rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__meta {
        font-size: 1.15rem;
        font-weight: 600;
        color: var(--text-muted);
        @extend %textNoWrap;
    }
}

// ==========================================================================
// 7. TẦNG 4: SỰ KIỆN ÂM-DƯƠNG LỊCH & NHẮC VIỆC TRONG TUẦN
// ==========================================================================
.week-agenda {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.6rem;

    @include abs.screen(lg) {
        grid-template-columns: 1fr;
    }

    &__card {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 1.4rem;
        padding: 2.2rem;
        border-radius: 2.2rem;

        @include abs.screen(sm) {
            padding: 1.8rem;
        }
    }

    &__head {
        @extend %flexBetween;
        align-items: flex-start;
        gap: 1rem;
    }

    &__title {
        font-size: 1.8rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.25rem;
        font-size: 1.28rem;
        color: var(--text-muted);
    }

    &__count {
        @extend %pillBadge;
        padding: 0.35rem 1.15rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--primary-color);
        @extend %flexItemFixed;
    }

    &__list,
    &__tasks {
        @extend %flexColumn;
        gap: 0.9rem;
    }

    &__event-item {
        @extend %flexBetween;
        gap: 1.2rem;
        width: 100%;
        padding: 1.2rem 1.4rem;
        border-radius: 1.4rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        text-align: left;
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            transform: translateY(-1px);
        }

        &--static {
            cursor: default;

            &:hover {
                border-color: var(--border-color);
                transform: none;
            }
        }
    }

    &__event-left {
        @extend %flexItemCenter;
        gap: 1.1rem;
        min-width: 0;
    }

    &__event-date {
        @extend %flexColumnCenterAll;
        min-width: 5.4rem;
        padding: 0.55rem 0.7rem;
        border-radius: 1.1rem;
        background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 10%, var(--bg-surface)));
        border: 1px solid color-mix(in srgb, var(--primary-color) 30%, transparent);
        color: var(--primary-color);
        @extend %flexItemFixed;

        strong {
            font-size: 1.55rem;
            font-weight: 800;
            line-height: 1.1;
            font-variant-numeric: tabular-nums;
        }

        span {
            font-size: 1.1rem;
            font-weight: 700;
        }
    }

    &__event-info {
        @extend %flexColumn;
        gap: 0.2rem;
        min-width: 0;

        strong {
            font-size: 1.4rem;
            font-weight: 800;
            color: var(--text-color);
        }

        span {
            font-size: 1.22rem;
            color: var(--text-muted);
        }
    }

    &__event-tag {
        @extend %pillBadge;
        padding: 0.3rem 0.95rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %flexItemFixed;
    }

    // Form thêm nhanh nhắc việc trong tuần
    &__form {
        display: grid;
        grid-template-columns: auto 1fr auto;
        gap: 0.8rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__select,
    &__input {
        height: 4rem;
        padding: 0 1.2rem;
        border-radius: 1.2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-color);
        @extend %transTheme;

        &:focus {
            outline: none;
            border-color: var(--primary-color);
        }
    }

    &__submit-btn {
        height: 4rem;
        padding: 0 1.6rem;
        border-radius: 1.2rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.3rem;
        font-weight: 700;
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-hover);
        }
    }

    &__task-item {
        @extend %flexBetween;
        gap: 1rem;
        padding: 1.05rem 1.3rem;
        border-radius: 1.3rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);

        &.is-done {
            opacity: 0.6;

            .week-agenda__task-text {
                text-decoration: line-through;
            }
        }
    }

    &__task-check-wrap {
        @extend %flexItemCenter;
        gap: 0.9rem;
        min-width: 0;
        cursor: pointer;
        flex: 1;

        input[type="checkbox"] {
            width: 1.7rem;
            height: 1.7rem;
            accent-color: var(--primary-color);
            cursor: pointer;
            @extend %flexItemFixed;
        }
    }

    &__task-body {
        @extend %flexColumn;
        gap: 0.15rem;
        min-width: 0;
    }

    &__task-text {
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-color);
        word-break: break-word;
    }

    &__task-meta {
        font-size: 1.18rem;
        font-weight: 600;
        color: var(--primary-color);
    }

    &__task-del {
        @extend %flexCenter;
        width: 2.8rem;
        height: 2.8rem;
        border-radius: 0.8rem;
        background-color: transparent;
        border: 1px solid transparent;
        color: var(--text-muted);
        font-size: 1.25rem;
        cursor: pointer;
        @extend %flexItemFixed;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: color-mix(in srgb, var(--color-danger) 12%, transparent);
            border-color: color-mix(in srgb, var(--color-danger) 30%, transparent);
            color: var(--color-danger);
        }
    }

    &__empty {
        padding: 1.8rem 1.4rem;
        border-radius: 1.4rem;
        background-color: var(--body-bg);
        border: 1px dashed var(--border-color);
        text-align: center;
        font-size: 1.3rem;
        color: var(--text-muted);
    }
}

@media (prefers-reduced-motion: reduce) {
    .week-cal__dao-icon--sun,
    .week-cal__dao-icon--moon {
        animation: none !important;
    }

    .week-pulse__fill {
        height: var(--pulse-target, 50%) !important;
        animation: none !important;

        &::after {
            display: none !important;
        }
    }
}
```
