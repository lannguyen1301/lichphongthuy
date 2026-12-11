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
