### folder utilities tổng 5620 dòng

<!-- scss/pages/utilities -->

#### \_index.scss (8 dòng)

```scss
// scss/pages/utilities/_index.scss
@forward "./util-base";
@forward "./util-clock";
@forward "./util-calendar";
@forward "./util-iching";
@forward "./util-tarot";
@forward "./util-numerology";
@forward "./util-explore";
```

#### \_util-base.scss (936 dòng)

```scss
// scss/pages/utilities/_util-base.scss
// Khung trang, Header Bento 2 tầng, Card/Form/Stepper dùng chung, Icon Mask, Modal & Lightbox
@use "../../abstracts" as abs;

.util-page {
    padding-bottom: abs.$gap-section-default;
    overflow-x: clip;

    &__spotlight-row {
        --grid-gutter-y: 2.2rem;
        align-items: stretch;
    }

    &__col {
        @extend %flexColumn;
        gap: 2rem;
        min-width: 0;
    }
}

.util-sr-only {
    @extend %srOnly;
}

// ==========================================================================
// 1. HEADER & BENTO DUAL-NAVBAR 2 TẦNG (.util-header)
// ==========================================================================
.util-header {
    position: relative;
    z-index: 30;
    @extend %flexColumn;
    gap: 1.2rem;
    margin-bottom: 2.4rem;

    &__top-card {
        @extend %flexColumn;
        gap: 1.5rem;
        padding: 2rem 2.4rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 2.6rem;
        box-shadow: 0 0.6rem 2rem var(--shadow-color);
        @extend %transHeaderScroll;

        @include abs.screen(sm) {
            padding: 1.5rem 1.6rem;
            border-radius: 2rem;
        }
    }

    &--scrolled &__top-card {
        box-shadow: 0 1.2rem 3rem var(--shadow-color);
        border-color: var(--primary-color);
        backdrop-filter: blur(10px);
    }

    &__brand-row {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.6rem;
        padding-bottom: 1.4rem;
        border-bottom: 1px solid var(--border-color);
    }

    &__brand-box,
    &__brand-link {
        @extend %flexItemCenter;
        gap: 1.4rem;
        min-width: 0;
    }

    &__logo-box {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 5.2rem;
        height: 5.2rem;
        border-radius: 1.5rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1.5px solid var(--primary-color);
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover {
            transform: translateY(-2px);

            .util-header__logo-img {
                animation: baziIconHoverBounce 0.85s ease-in-out infinite;
            }
        }
    }

    &__logo-img {
        width: 2.8rem;
        height: 2.8rem;
        filter: var(--zodiac-filter);
    }

    &__title-group {
        @extend %flexColumn;
        gap: 0.3rem;
        min-width: 0;
    }

    &__eyebrow {
        @extend %inlineFlexCenter;
        gap: 0.6rem;
        width: fit-content;
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--primary-color);
        text-transform: uppercase;
        letter-spacing: 0.04em;

        &-icon {
            width: 1.6rem;
            height: 1.6rem;
            filter: var(--zodiac-filter);
        }
    }

    &__title {
        font-size: clamp(2rem, 2.4vw, 2.5rem);
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__actions {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 1rem;
    }

    &__modal-trigger {
        height: 4.4rem;
        padding: 0 1.8rem;
        border-radius: 1.4rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1.5px solid var(--primary-color);
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--primary-color);

        .icon {
            width: 1.8rem;
            height: 1.8rem;
            filter: var(--zodiac-filter);
        }

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            color: #ffffff;
            transform: translateY(-2px);

            .icon {
                filter: brightness(0) invert(1);
            }
        }

        @include abs.screen(sm) {
            width: 4.4rem;
            height: 4.4rem;
            padding: 0;

            span {
                position: absolute;
                width: 1px;
                height: 1px;
                padding: 0;
                margin: -1px;
                overflow: hidden;
                clip: rect(0, 0, 0, 0);
                white-space: nowrap;
                border: 0;
            }
        }
    }

    &__burger {
        display: none;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 0.5rem;
        width: 4.4rem;
        height: 4.4rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        @extend %transTheme;

        @include abs.screen(md) {
            display: inline-flex;
        }

        &-bar {
            width: 2rem;
            height: 0.2rem;
            background-color: var(--text-color);
            border-radius: 0.2rem;
            @extend %transBurgerBar;
        }

        &.is-active {
            border-color: var(--primary-color);
        }
        &.is-active &-bar:nth-child(1) {
            transform: translateY(0.7rem) rotate(45deg);
        }
        &.is-active &-bar:nth-child(2) {
            opacity: 0;
        }
        &.is-active &-bar:nth-child(3) {
            transform: translateY(-0.7rem) rotate(-45deg);
        }
    }

    &__sub-bar {
        @extend %flexCenter;
    }
}

.util-primary-nav-shell {
    position: relative;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: 0.8rem;

    @include abs.screen(md) {
        grid-template-columns: 1fr;
    }
}

.util-primary-nav {
    width: 100%;
    min-width: 0;

    &.is-open {
        @extend %animDropdownFadeIn;
    }

    &__step {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 3.8rem;
        height: 4.6rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        font-size: 1.3rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
            background-color: var(--body-bg);
        }

        @include abs.screen(md) {
            display: none;
        }
    }

    &__list {
        @extend %hideScrollbar;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: 1rem;
        overflow-x: auto;
        overflow-y: hidden;
        padding: 0.3rem 0.2rem;
        cursor: grab;
        user-select: none;
        scroll-behavior: smooth;

        &.is-dragging {
            cursor: grabbing;
            scroll-behavior: auto;

            .util-primary-nav__link {
                pointer-events: none;
            }
        }
    }

    &__item {
        @extend %flexItemFixed;
    }

    &__link {
        @extend %inlineFlexCenter;
        gap: 0.9rem;
        height: 4.8rem;
        padding: 0 1.6rem 0 1rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 1.5rem;
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--text-color);
        -webkit-user-drag: none;
        @extend %textNoWrap;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            color: var(--primary-color);
            transform: translateY(-2px);

            .util-primary-nav__icon {
                animation: baziIconHoverBounce 0.85s ease-in-out infinite;
            }
        }

        &.is-active,
        &[aria-current="page"] {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.6rem 1.6rem var(--shadow-color);

            .util-primary-nav__icon-box {
                background-color: rgba(255, 255, 255, 0.2);
                border-color: rgba(255, 255, 255, 0.35);
            }

            .util-primary-nav__icon {
                filter: brightness(0) invert(1);
            }
        }
    }

    &__icon-box {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 3.4rem;
        height: 3.4rem;
        border-radius: 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        pointer-events: none;
        @extend %transTheme;
    }

    &__icon {
        width: 2.1rem;
        height: 2.1rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        pointer-events: none;
    }

    @include abs.screen(md) {
        display: none;
        padding-top: 0.8rem;

        &.is-open {
            display: block;
        }

        &__list {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            overflow: visible;
            cursor: default;
            gap: 0.8rem;
        }

        &__link {
            width: 100%;
            justify-content: flex-start;
        }
    }

    @include abs.screen(sm) {
        &__list {
            grid-template-columns: 1fr;
        }
    }
}

.util-mobile-backdrop {
    @extend %fixedCover;
    z-index: 25;
    background-color: var(--overlay-bg);
    backdrop-filter: blur(2px);
    opacity: 0;
    visibility: hidden;
    @extend %transBackdrop;

    &.is-active {
        opacity: 1;
        visibility: visible;
    }
}

.util-sub-nav {
    @extend %hideScrollbar;
    display: inline-flex;
    max-width: 100%;
    overflow-x: auto;
    padding: 0.2rem;

    &__segmented {
        flex-shrink: 0;
        background-color: var(--body-bg);
        border: 1.5px solid var(--border-color);
        box-shadow: 0 0.6rem 1.8rem var(--shadow-color);
    }

    &__link {
        height: 4rem;
        padding: 0 2rem;
        font-size: 1.35rem;
        font-weight: 800;
        text-decoration: none;
        @extend %textNoWrap;

        @include abs.screen(sm) {
            height: 3.6rem;
            padding: 0 1.4rem;
            font-size: 1.25rem;
        }
    }
}

// ==========================================================================
// 2. KHUNG CARD CHUNG & HỆ THỐNG FORM / BENTO STEPPER / ICON MASK
// ==========================================================================
.util-card {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    min-width: 0;
    gap: 2.2rem;
    padding: 2.6rem 2.8rem;
    border-radius: 2.6rem;
    box-shadow: 0 0.6rem 2rem var(--shadow-color);

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 2rem;
        gap: 1.6rem;
    }

    &__head {
        @extend %flexBetween;
        align-items: flex-start;
        flex-wrap: wrap;
        gap: 1.4rem;
        padding-bottom: 1.4rem;
        border-bottom: 1px solid var(--border-color);
    }

    &__title {
        font-size: 2rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.35rem;
        font-size: 1.35rem;
        font-weight: 600;
        line-height: 1.5;
        color: var(--text-muted);
    }

    &__tag {
        @extend %pillPrimarySoft;
        padding: 0.5rem 1.5rem;
        border-width: 1.5px;
        font-size: 1.25rem;
    }
}

.util-section-subtitle {
    font-size: 1.55rem;
    font-weight: 800;
    color: var(--text-color);
    margin-bottom: 1rem;
}

.util-search-wrap {
    flex: 1 1 32rem;
    max-width: 42rem;
}

.util-ico {
    display: inline-block;
    width: 1.5rem;
    height: 1.5rem;
    @extend %flexItemFixed;
    background-color: currentColor;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
    -webkit-mask-size: contain;
    mask-size: contain;

    &--search {
        -webkit-mask-image: url("../icons/search.svg");
        mask-image: url("../icons/search.svg");
    }
}

.util-form-grid {
    display: grid;
    gap: 1.4rem;
    align-items: end;

    &--2cols {
        grid-template-columns: repeat(2, minmax(0, 1fr));

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &--4cols {
        grid-template-columns: repeat(4, minmax(0, 1fr));

        @include abs.screen(lg) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }
}

.util-field {
    @extend %flexColumn;
    gap: 0.6rem;
    min-width: 0;

    &__label {
        font-size: 1.2rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--text-muted);
    }

    &__input {
        @extend %bentoInput;
        height: 4.8rem;
        font-size: 1.45rem;
        font-variant-numeric: tabular-nums;
    }

    &__hint {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
    }
}

.util-btn {
    gap: 0.7rem;
    height: 4.8rem;
    padding: 0 2.4rem;
    border-radius: 1.4rem;
    font-size: 1.45rem;
    font-weight: 800;

    &__icon {
        width: 1.85rem;
        height: 1.85rem;
        object-fit: contain;
        transition: filter 0.2s ease;
        @extend %flexItemFixed;
    }

    &--primary &__icon {
        filter: brightness(0) invert(1);
    }

    &--secondary &__icon {
        filter: var(--zodiac-filter);
    }

    &--secondary:hover:not(:disabled) &__icon,
    &--secondary:focus-visible:not(:disabled) &__icon {
        filter: brightness(0) invert(1);
    }

    &--outline:hover:not(:disabled) &__icon,
    &--outline:focus-visible:not(:disabled) &__icon {
        filter: var(--zodiac-filter);
    }

    &--sm {
        height: 3.8rem;
        padding: 0 1.4rem;
        border-radius: 1.1rem;
        font-size: 1.25rem;
    }

    &__svg-icon {
        width: 2rem;
        height: 2rem;
        filter: brightness(0) invert(1);
    }

    &--primary {
        background-color: var(--primary-color);
        color: #ffffff;
        box-shadow: 0 0.6rem 1.6rem var(--shadow-color);

        &:hover:not(:disabled),
        &:focus-visible:not(:disabled) {
            background-color: var(--primary-hover);
            transform: translateY(-2px);
        }
    }

    &--secondary {
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1.5px solid var(--primary-color);
        color: var(--primary-color);

        &:hover:not(:disabled),
        &:focus-visible:not(:disabled) {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &--outline {
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        color: var(--text-color);

        &:hover:not(:disabled),
        &:focus-visible:not(:disabled) {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
}

.util-data-table__empty {
    padding: 2rem 1.6rem;
    text-align: center;
    font-size: 1.35rem;
    font-weight: 600;
    line-height: 1.55;
    color: var(--text-muted);

    strong {
        color: var(--text-color);
        font-weight: 800;
    }
}

.util-stepper-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.2rem;

    &--2cols {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    &--4cols {
        grid-template-columns: repeat(4, minmax(0, 1fr));

        @include abs.screen(lg) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.util-stepper-box {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 0.8rem;
    padding: 1.4rem;
    border-width: 1.5px;
    text-align: center;

    &:hover,
    &:focus-within {
        border-color: var(--primary-color);
    }

    &__label {
        font-size: 1.15rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-muted);
    }

    &__ctrl {
        display: grid;
        grid-template-columns: 3.8rem 1fr 3.8rem;
        align-items: center;
        gap: 0.6rem;
    }

    &__btn {
        @extend %inlineFlexCenter;
        width: 3.8rem;
        height: 3.8rem;
        border-radius: 1.1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.8rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__input {
        width: 100%;
        text-align: center;
        font-size: 2.4rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
        appearance: textfield;

        &::-webkit-outer-spin-button,
        &::-webkit-inner-spin-button {
            appearance: none;
            margin: 0;
        }
    }
}

// ==========================================================================
// 3. SINGLETON MODAL & LIGHTBOX PHÓNG TO LÁ BÀI DÙNG CHUNG
// ==========================================================================
.util-modal-dialog {
    max-width: 78rem;
    max-height: calc(100vh - 3.2rem);
    overflow-y: auto;
}

.day-term-modal__body {
    align-items: stretch;
}

.day-term-modal__visual {
    @extend %flexColumnCenterAll;
    gap: 1rem;
    height: 100%;

    .util-modal-card-img {
        width: 16.4rem;
        height: auto;
        aspect-ratio: 2 / 3;
        object-fit: cover;
        border-radius: 1.4rem;
        box-shadow: 0 1rem 2.4rem var(--shadow-color);

        &.is-fallback-svg {
            width: 9rem;
            height: 9rem;
            aspect-ratio: 1 / 1;
            object-fit: contain;
            box-shadow: none;
            filter: var(--zodiac-filter);
        }

        &.is-reversed {
            transform: rotate(180deg);
        }
    }
}

.util-modal-media {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    background-color: #000000;
    border-bottom: 1px solid var(--border-color);
    overflow: hidden;

    img,
    video {
        @extend %imgCover;
    }

    &__controls {
        position: absolute;
        right: 1.4rem;
        bottom: 1.4rem;
        z-index: 3;
        @extend %flexItemCenter;
        gap: 0.8rem;
    }

    &__slide-btn {
        @extend %inlineFlexCenter;
        height: 3.6rem;
        padding: 0 1.4rem;
        border-radius: 99.9rem;
        background-color: rgba(0, 0, 0, 0.68);
        border: 1px solid rgba(255, 255, 255, 0.4);
        color: #ffffff;
        font-size: 1.25rem;
        font-weight: 800;
        backdrop-filter: blur(6px);

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
        }
    }
}

.util-card-lightbox {
    @extend %fixedCover;
    @extend %flexCenter;
    z-index: 9999;
    padding: 2rem;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition:
        opacity 0.25s ease,
        visibility 0.25s ease;

    &.is-open {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
    }

    &__backdrop {
        @extend %absCover;
        background-color: rgba(15, 23, 42, 0.86);
        backdrop-filter: blur(8px);
    }

    &__stage {
        @extend %flexColumnCenterAll;
        position: relative;
        z-index: 2;
        gap: 1.2rem;
        max-height: 92vh;
        transform: scale(0.95);
        transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &.is-open &__stage {
        transform: scale(1);
    }

    &__img {
        display: block;
        width: auto;
        height: auto;
        max-width: min(92vw, 56rem);
        max-height: 82vh;
        object-fit: contain;
        border-radius: 1.6rem;
        box-shadow: 0 2rem 5rem rgba(0, 0, 0, 0.55);

        &.is-reversed {
            transform: rotate(180deg);
        }
    }

    &__caption {
        padding: 0.5rem 1.4rem;
        border-radius: 99.9rem;
        background-color: rgba(15, 23, 42, 0.78);
        border: 1px solid rgba(255, 255, 255, 0.18);
        color: #f8fafc;
        font-size: 1.4rem;
        font-weight: 700;
    }

    &__close {
        position: absolute;
        top: -1.4rem;
        right: -1.4rem;
        width: 3.8rem;
        height: 3.8rem;
        border-radius: 50%;
        background-color: #ffffff;
        color: #0f172a;
        font-size: 2.2rem;
        font-weight: 700;
        line-height: 1;
        box-shadow: 0 0.6rem 1.8rem rgba(0, 0, 0, 0.35);
        cursor: pointer;

        &:hover {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }
}

@media (prefers-reduced-motion: reduce) {
    .util-header__logo-img,
    .util-primary-nav__icon {
        animation: none !important;
        transition-duration: 0.01ms !important;
    }
}
```

#### \_util-calendar.scss (533 dòng)

```scss
// scss/pages/utilities/_util-calendar.scss
// Mục 2, 3 & 7: Đổi Ngày Âm-Dương, 24 Tiết Khí (SolarTermsShared), Tính Khoảng Cách Thời Gian & Bento Item dùng chung
@use "../../abstracts" as abs;

.util-form-grid--3cols {
    grid-template-columns: repeat(3, minmax(0, 1fr));

    @include abs.screen(md) {
        grid-template-columns: 1fr;
    }
}

// ==========================================================================
// MỤC 2: ĐỔI NGÀY ÂM ⇄ DƯƠNG (SEGMENTED + CÔNG TẮC THÁNG NHUẬN)
// ==========================================================================
.util-conv-mode-bar {
    @extend %flexBetween;
    flex-wrap: wrap;
    gap: 1.2rem;

    &__seg {
        min-width: min(100%, 38rem);
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
    }
}

.util-conv-leap {
    @extend %inlineFlexCenter;
    gap: 1rem;
    padding: 0.65rem 1.4rem;
    background-color: var(--bg-surface);
    border: 1.5px solid var(--border-color);
    border-radius: 99.9rem;

    &[hidden] {
        display: none;
    }

    &__label {
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-color);
        user-select: none;
    }

    &__switch {
        position: relative;
        width: 4.8rem;
        height: 2.6rem;
        border-radius: 99.9rem;
        background-color: var(--border-color);
        cursor: pointer;
        transition:
            background-color 0.25s ease,
            box-shadow 0.25s ease;

        &::after {
            content: "";
            position: absolute;
            top: 0.3rem;
            left: 0.3rem;
            width: 2rem;
            height: 2rem;
            border-radius: 99.9rem;
            background-color: #ffffff;
            box-shadow: 0 0.2rem 0.5rem rgba(15, 23, 42, 0.2);
            transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        &:focus-visible {
            outline: none;
            box-shadow: 0 0 0 3px var(--primary-soft-bg);
        }

        &.is-on,
        &[aria-checked="true"] {
            background-color: var(--primary-color);

            &::after {
                transform: translateX(2.2rem);
            }
        }
    }
}

.util-conv-note {
    padding: 1rem 1.4rem;
    border-radius: 1.3rem;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1px solid color-mix(in srgb, var(--primary-color) 42%, var(--border-color));
    font-size: 1.3rem;
    font-weight: 700;
    color: var(--primary-color);

    &[hidden] {
        display: none;
    }
}

.util-conv-dashboard {
    @extend %flexColumn;
    gap: 1.8rem;
}

// ==========================================================================
// MỤC 3: 24 TIẾT KHÍ & THẺ BENTO ITEM DÙNG CHUNG
// ==========================================================================
.util-season-filters {
    @extend %flexWrapGap;
    gap: 0.8rem;
}

.util-subfilter-btn {
    @extend %filterChip;
    height: 3.8rem;
    padding: 0 1.6rem;
    font-size: 1.3rem;

    &:hover,
    &:focus-visible,
    &.is-active {
        transform: translateY(-1px);
    }
}

.util-year-step-bar {
    @extend %flexItemCenter;
    gap: 0.8rem;
    padding: 0.45rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-radius: 1.4rem;
}

.util-year-step {
    &__btn {
        @extend %inlineFlexCenter;
        width: 3.6rem;
        height: 3.6rem;
        border-radius: 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-weight: 800;
        color: var(--text-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__label {
        padding: 0 0.8rem;
        font-size: 1.45rem;
        font-weight: 800;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
    }

    &__today {
        height: 3.8rem;
        padding: 0 1.6rem;
        border-radius: 1.1rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.3rem;
        font-weight: 800;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-hover);
        }
    }
}

.util-solarterms-grid,
.util-catalog-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-items: stretch;
    gap: 1.5rem;

    @include abs.screen(lg) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

// Thẻ Bento Item (dùng cho Đổi ngày, 24 Tiết Khí, 12 Cung Hoàng Đạo & Từ điển Cổ học)
.util-bento-item {
    @extend %bentoSubCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    min-width: 0;
    justify-content: space-between;
    height: 100%;
    min-height: 16.8rem;
    gap: 1rem;
    padding: 1.8rem 2rem;
    border-width: 1.5px;
    border-radius: 2.2rem;
    text-align: left;
    cursor: pointer;
    @extend %transInteractive;

    &.is-current-highlight {
        background-color: var(--primary-soft-bg, var(--body-bg));
        border: 2px solid var(--primary-color);
        box-shadow: 0 0.8rem 2.2rem var(--shadow-color);
    }

    &__bg-wrap {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    }

    &__watermark {
        @extend %bentoWatermark;
        width: 6.4rem;
        height: 6.4rem;
        opacity: 0.11;
    }

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        transform: translateY(-3px);
        box-shadow: 0 1rem 2.4rem var(--shadow-color);

        .util-bento-item__watermark {
            opacity: 0.25;
            transform: scale(1.1) rotate(0deg);
        }
    }

    &[data-term-anim="wind"]:hover &__icon-box img,
    &.is-current-highlight[data-term-anim="wind"] &__icon-box img {
        @extend %animTermWind;
    }
    &[data-term-anim="rain"]:hover &__icon-box img,
    &.is-current-highlight[data-term-anim="rain"] &__icon-box img {
        @extend %animTermRain;
    }
    &[data-term-anim="sun"]:hover &__icon-box img,
    &.is-current-highlight[data-term-anim="sun"] &__icon-box img {
        @extend %animTermSun;
    }
    &[data-term-anim="thunder"]:hover &__icon-box img,
    &.is-current-highlight[data-term-anim="thunder"] &__icon-box img {
        @extend %animTermThunder;
    }
    &[data-term-anim="sprout"]:hover &__icon-box img,
    &.is-current-highlight[data-term-anim="sprout"] &__icon-box img {
        @extend %animTermSprout;
    }
    &[data-term-anim="snow"]:hover &__icon-box img,
    &.is-current-highlight[data-term-anim="snow"] &__icon-box img {
        @extend %animTermSnow;
    }

    &:not([data-term-anim]):hover &__icon-box img {
        animation: baziIconHoverBounce 0.85s ease-in-out infinite;
    }

    &__top {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 1rem;
    }

    &__icon-box {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 4.6rem;
        height: 4.6rem;
        border-radius: 1.4rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        box-shadow: 0 0.4rem 1rem var(--shadow-color);

        img,
        svg {
            width: 2.7rem;
            height: 2.7rem;
            object-fit: contain;
        }

        &--filtered img {
            filter: var(--zodiac-filter);
        }
    }

    &__badge {
        @extend %pillBadge;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__body {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.3rem;
    }

    &__title {
        font-size: 1.85rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__desc {
        position: relative;
        z-index: 2;
        font-size: 1.3rem;
        line-height: 1.55;
        color: var(--text-muted);
    }

    &__foot {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        margin-top: auto;
        padding-top: 0.8rem;
        border-top: 1px dashed var(--border-color);
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--primary-color);
    }
}

// ==========================================================================
// MỤC 7: TÍNH KHOẢNG CÁCH & CỘNG / TRỪ NGÀY
// ==========================================================================
.util-inline-custom-pickers,
.util-inline-birth-picker {
    @extend %flexItemCenter;
    flex-wrap: wrap;
    gap: 1rem;
}

.util-date-picker-card {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 1rem;
    padding: 1.8rem 2rem;
    border-width: 1.5px;
    border-radius: 2rem;

    .util-inline-custom-pickers {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    .bento-picker__summary {
        background-color: var(--body-bg);
    }
}

.util-diff-actions {
    @extend %flexItemCenter;
    flex-wrap: wrap;
    gap: 0.9rem;
}

.util-diff-breakdown {
    @extend %flexBetween;
    flex-wrap: wrap;
    gap: 1rem;
    padding: 1.4rem 2rem;
    border-radius: 1.8rem;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1.5px solid color-mix(in srgb, var(--primary-color) 42%, var(--border-color));

    &__tag {
        @extend %pillBadge;
        padding: 0.35rem 1.2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.2rem;
        color: var(--primary-color);
    }

    &__val {
        font-size: 1.9rem;
        font-weight: 800;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
    }
}

.util-diff-stats-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.4rem;

    @include abs.screen(md) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.util-diff-stat {
    @extend %bentoSubCard;
    @extend %flexColumn;
    position: relative;
    overflow: hidden;
    justify-content: space-between;
    min-height: 13.6rem;
    gap: 0.6rem;
    padding: 2rem 2.2rem;
    border-width: 1.5px;
    border-radius: 2.2rem;
    @extend %transInteractive;

    &--highlight {
        background-color: var(--primary-soft-bg, var(--body-bg));
        border: 2px solid var(--primary-color);
    }

    &:hover {
        border-color: var(--primary-color);
        transform: translateY(-2px);
    }

    &__tag {
        @extend %pillBadge;
        width: fit-content;
        padding: 0.25rem 0.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        color: var(--text-muted);
    }

    strong {
        font-size: 3.6rem;
        font-weight: 800;
        line-height: 1;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    span:last-child {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-color);
    }
}

.util-as-presets {
    @extend %flexItemCenter;
    flex-wrap: wrap;
    gap: 0.8rem;

    &__label {
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
    }
}

.util-date-result-banner {
    @extend %flexBetween;
    flex-wrap: wrap;
    gap: 1.6rem;
    padding: 2.2rem 2.4rem;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1.5px solid var(--primary-color);
    border-radius: 2.2rem;

    &__main {
        @extend %flexColumn;
        gap: 0.45rem;
    }

    &__tag {
        font-size: 1.2rem;
        font-weight: 800;
        text-transform: uppercase;
        color: var(--primary-color);
    }

    &__solar {
        font-size: 2.2rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__lunar {
        font-size: 1.4rem;
        font-weight: 600;
        color: var(--text-muted);
    }
}

@media (prefers-reduced-motion: reduce) {
    .util-bento-item__icon-box img {
        animation: none !important;
        transition-duration: 0.01ms !important;
    }
}
```

#### \_util-clock.scss (1692 dòng)

```scss
// scss/pages/utilities/_util-clock.scss
// Mục 1: Bộ 3 Đồng Hồ Bento (Stopwatch, Countdown, Alarm)
@use "../../abstracts" as abs;

.util-live-dot {
    width: 0.85rem;
    height: 0.85rem;
    border-radius: 50%;
    background-color: var(--text-muted);
    @extend %flexItemFixed;
    @extend %transTheme;
}

.util-clock-stage__tag {
    @extend %pillBadge;
    gap: 0.75rem;
    min-height: 3.6rem;
    padding: 0.55rem 1.6rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    font-size: 1.25rem;
    color: var(--text-color);
    text-transform: uppercase;
    letter-spacing: 0.04em;
}

// Phím tắt nhỏ hiển thị trên desktop
.util-sw-hero__hint kbd,
.util-cd-presets-card__hint kbd {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 2rem;
    height: 2rem;
    padding: 0 0.5rem;
    margin: 0 0.15rem;
    border-radius: 0.55rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-family: inherit;
    font-size: 1.05rem;
    font-weight: 800;
    color: var(--text-color);
    vertical-align: middle;
}

// Hiệu ứng chuông rung 3 cấp độ (hover nhích nhẹ / đang nghe thử rung dịu / đổ chuông rung mạnh)
.util-btn--bell {
    .util-btn__icon {
        transform-origin: top center;
    }

    &:hover:not(:disabled) .util-btn__icon,
    &:focus-visible:not(:disabled) .util-btn__icon {
        animation: utilBellNudge 0.48s ease-in-out;
    }

    &[data-testing="true"] .util-btn__icon {
        animation: utilBellRingGentle 0.65s ease-in-out infinite;
    }
}

// --------------------------------------------------------------------------
// 1.1. STOPWATCH BENTO
// --------------------------------------------------------------------------
.util-sw-bento {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    align-items: stretch;
    gap: 1.6rem;

    &[data-clock-state="running"] {
        .util-sw-hero {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, var(--bg-surface));
        }

        .util-clock-stage__tag {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }

        .util-live-dot {
            background-color: var(--primary-color);
            box-shadow: 0 0 0 4px var(--primary-soft-bg);
            animation: pulse 1.2s ease-in-out infinite;
        }
    }

    &[data-clock-state="paused"] {
        .util-live-dot {
            background-color: var(--color-warning);
        }
    }
}

.util-sw-hero {
    @extend %bentoSubCard;
    @extend %flexColumn;
    grid-column: span 7;
    justify-content: space-between;
    gap: 2.2rem;
    padding: 2.6rem 2.8rem;
    border-width: 1.5px;
    border-radius: 2.4rem;

    @include abs.screen(lg) {
        grid-column: span 12;
        padding: 2rem;
    }

    &__top {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
    }

    &__hint {
        @extend %pillBadge;
        gap: 0.3rem;
        padding: 0.45rem 1.2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.18rem;
        font-weight: 700;
        color: var(--text-muted);

        @include abs.screen(sm) {
            display: none;
        }
    }

    &__stage {
        @extend %flexCenter;
        padding: 3.4rem 1rem;
        text-align: center;
    }

    &__digits {
        @extend %inlineFlexCenter;
        align-items: baseline;
        gap: 1.4rem;
        font-size: clamp(5.8rem, 7.6vw, 9.6rem);
        font-weight: 800;
        line-height: 1;
        letter-spacing: -0.03em;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;

        @include abs.screen(sm) {
            gap: 0.8rem;
        }

        small {
            @extend %inlineFlexCenter;
            min-width: 7.4rem;
            padding: 0.55rem 1.2rem;
            border-radius: 1.4rem;
            background-color: var(--body-bg);
            border: 2px solid var(--primary-color);
            font-size: 0.38em;
            font-weight: 800;
            letter-spacing: 0;
            color: var(--primary-color);
            box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        }
    }

    &__dock {
        display: grid;
        grid-template-columns: 1.4fr 1fr 0.9fr;
        gap: 1rem;
        padding-top: 1.8rem;
        border-top: 1px dashed var(--border-color);

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }
}

.util-sw-side {
    grid-column: span 5;
    @extend %flexColumn;
    gap: 1.4rem;
    min-width: 0;

    @include abs.screen(lg) {
        grid-column: span 12;
    }
}

.util-sw-stats {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 1rem;
}

.util-sw-stat {
    @extend %bentoSubCard;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 0.5rem;
    padding: 1.4rem 1.6rem;
    border-width: 1.5px;
    border-radius: 1.9rem;

    &--accent {
        grid-column: span 5;
        grid-row: span 2;
        background-color: var(--primary-color);
        border-color: var(--primary-hover);
        color: #ffffff;
        box-shadow: 0 0.8rem 2rem var(--shadow-color);

        .util-sw-stat__label,
        .util-sw-stat__sub {
            color: var(--hero-text-soft);
        }

        .util-sw-stat__val {
            font-size: 5.2rem;
            line-height: 1;
            color: #ffffff;
        }

        @include abs.screen(sm) {
            grid-column: span 12;
            grid-row: span 1;
            flex-direction: row;
            align-items: center;
        }
    }

    &--best {
        grid-column: span 7;
        border-color: rgba(34, 197, 94, 0.4);
        background-color: rgba(34, 197, 94, 0.07);

        .util-sw-stat__val {
            color: var(--color-success);
        }

        @include abs.screen(sm) {
            grid-column: span 12;
        }
    }

    &--worst {
        grid-column: span 7;
        border-color: rgba(239, 68, 68, 0.35);
        background-color: rgba(239, 68, 68, 0.06);

        .util-sw-stat__val {
            color: var(--color-danger);
        }

        @include abs.screen(sm) {
            grid-column: span 12;
        }
    }

    &--avg {
        grid-column: span 12;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        padding: 1.35rem 1.8rem;
    }

    &__head {
        @extend %flexBetween;
        gap: 0.6rem;
    }

    &__avg-info {
        @extend %flexColumn;
        gap: 0.2rem;
    }

    &__label {
        font-size: 1.15rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--text-muted);
    }

    &__pill {
        @extend %pillBadge;
        padding: 0.2rem 0.8rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.1rem;
        color: var(--text-muted);
    }

    &__val {
        font-size: 2.75rem;
        font-weight: 800;
        line-height: 1.1;
        letter-spacing: -0.02em;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
    }

    &__sub {
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--text-muted);
    }
}

.util-sw-laps {
    @extend %bentoSubCard;
    @extend %flexColumn;
    flex: 1;
    gap: 1rem;
    padding: 1.5rem 1.6rem;
    border-width: 1.5px;
    border-radius: 2rem;
    min-height: 20rem;

    &__head {
        @extend %flexBetween;
        padding-bottom: 0.9rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__title {
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__col-hint {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &__body {
        @extend %flexColumn;
        gap: 0.7rem;
        max-height: 24rem;
        overflow-y: auto;
        padding-right: 0.3rem;
    }
}

.util-sw-lap-row {
    @extend %flexColumn;
    gap: 0.5rem;
    padding: 1rem 1.2rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    border-radius: 1.3rem;
    font-variant-numeric: tabular-nums;
    @extend %transTheme;

    &[data-lap-rank="best"] {
        border-color: rgba(34, 197, 94, 0.45);

        .util-sw-lap-row__badge {
            background-color: rgba(34, 197, 94, 0.14);
            color: var(--color-success);
        }

        .util-sw-lap-row__bar-fill {
            background-color: var(--color-success);
        }
    }

    &[data-lap-rank="worst"] {
        border-color: rgba(239, 68, 68, 0.38);

        .util-sw-lap-row__badge {
            background-color: rgba(239, 68, 68, 0.12);
            color: var(--color-danger);
        }

        .util-sw-lap-row__bar-fill {
            background-color: var(--color-danger);
        }
    }

    &__top {
        @extend %flexBetween;
        gap: 0.8rem;
        font-size: 1.35rem;
    }

    &__left {
        @extend %flexItemCenter;
        gap: 0.65rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__badge {
        @extend %pillBadge;
        padding: 0.15rem 0.7rem;
        font-size: 1.05rem;
    }

    &__times {
        @extend %flexItemCenter;
        gap: 0.9rem;

        span {
            font-weight: 800;
            color: var(--primary-color);
        }

        small {
            font-size: 1.2rem;
            font-weight: 600;
            color: var(--text-muted);
        }
    }

    &__bar {
        width: 100%;
        height: 0.45rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        overflow: hidden;
    }

    &__bar-fill {
        width: var(--lap-ratio, 35%);
        height: 100%;
        border-radius: 99.9rem;
        background-color: var(--primary-color);
        transition: width 0.35s ease;
    }
}

// --------------------------------------------------------------------------
// 1.2. COUNTDOWN BENTO
// --------------------------------------------------------------------------
.util-cd-bento {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    align-items: stretch;
    gap: 1.6rem;

    &[data-clock-state="running"] {
        .util-cd-hero {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, var(--bg-surface));
        }

        .util-cd-hero__pct {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }

    // Cảnh báo 10 giây cuối
    &[data-clock-warning="true"] {
        .util-cd-ring__fill {
            stroke: var(--color-danger);
        }

        .util-cd-hero__digits {
            color: var(--color-danger);
            animation: pulse 0.9s ease-in-out infinite;
        }

        .util-cd-hero__pct {
            background-color: var(--color-danger);
            border-color: var(--color-danger);
            color: #ffffff;
        }

        .util-cd-hero__end-at {
            background-color: rgba(239, 68, 68, 0.1);
            border-color: rgba(239, 68, 68, 0.35);
            color: var(--color-danger);
        }
    }

    &[data-clock-state="done"] {
        .util-cd-hero {
            border-color: var(--color-danger);
        }

        .util-cd-ring__fill {
            stroke: var(--color-danger);
        }

        .util-cd-hero__end-at {
            background-color: rgba(239, 68, 68, 0.12);
            border-color: rgba(239, 68, 68, 0.42);
            color: var(--color-danger);
        }
    }
}

.util-cd-hero {
    @extend %bentoSubCard;
    @extend %flexColumn;
    grid-column: span 7;
    justify-content: space-between;
    gap: 1.6rem;
    padding: 2.4rem 2.6rem;
    border-width: 1.5px;
    border-radius: 2.4rem;

    @include abs.screen(lg) {
        grid-column: span 12;
    }

    &__top {
        @extend %flexBetween;
        align-items: center;
        gap: 1rem;
    }

    &__pct {
        @extend %inlineFlexCenter;
        min-height: 4.2rem;
        padding: 0.6rem 1.8rem;
        border-radius: 1.4rem;
        background-color: var(--body-bg);
        border: 1.5px solid var(--primary-color);
        font-size: 2rem;
        font-weight: 800;
        line-height: 1;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        @extend %transTheme;
    }

    &__bell-wrap {
        position: relative;
        @extend %inlineFlexCenter;
        width: 3.8rem;
        height: 3.8rem;
        border-radius: 50%;
        background-color: rgba(239, 68, 68, 0.12);
        border: 1.5px solid rgba(239, 68, 68, 0.42);

        &[hidden] {
            display: none;
        }

        &::before {
            content: "";
            position: absolute;
            inset: -2px;
            border-radius: inherit;
            border: 2px solid var(--color-danger);
            animation: utilBellWave 1.25s ease-out infinite;
        }
    }

    &__bell-icon {
        width: 2rem;
        height: 2rem;
        object-fit: contain;
        transform-origin: top center;
        filter: brightness(0) saturate(100%) invert(37%) sepia(85%) saturate(3012%) hue-rotate(340deg) brightness(98%)
            contrast(94%);
        animation: utilBellRingStrong 0.85s ease-in-out infinite;
    }

    &__digits {
        font-size: clamp(3.6rem, 3.8vw, 4.8rem);
        font-weight: 800;
        line-height: 1;
        letter-spacing: -0.02em;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
        @extend %transTheme;
    }

    // Pill trạng thái có nền nhạt + viền nhạt lấy theo theme hiện tại
    &__end-at {
        @extend %inlineFlexCenter;
        max-width: 100%;
        padding: 0.5rem 1.35rem;
        border-radius: 99.9rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1px solid color-mix(in srgb, var(--primary-color) 32%, var(--border-color));
        font-size: 1.2rem;
        font-weight: 700;
        line-height: 1.35;
        color: var(--primary-color);
        @extend %transTheme;
    }

    &__dock {
        display: grid;
        grid-template-columns: 1.5fr 1fr;
        gap: 1rem;
        padding-top: 1.4rem;
        border-top: 1px dashed var(--border-color);

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }
}

.util-cd-ring-stage {
    position: relative;
    width: 31rem;
    height: 31rem;
    margin: 0.6rem auto;
    @extend %flexCenter;

    @include abs.screen(sm) {
        width: 26rem;
        height: 26rem;
    }

    &__inner {
        position: relative;
        z-index: 2;
        @extend %flexColumnCenterAll;
        gap: 1rem;
        text-align: center;
        padding: 0 3rem;
    }
}

.util-cd-ring {
    @extend %absCover;
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);

    &__track {
        fill: var(--body-bg);
        stroke: var(--border-color);
        stroke-width: 11;
    }

    &__fill {
        fill: none;
        stroke: var(--primary-color);
        stroke-width: 11;
        stroke-linecap: round;
        stroke-dasharray: 728.85;
        stroke-dashoffset: 0;
        transition:
            stroke-dashoffset 0.55s cubic-bezier(0.22, 1, 0.36, 1),
            stroke 0.3s ease;
    }
}

.util-cd-presets-card {
    @extend %bentoSubCard;
    @extend %flexColumn;
    grid-column: span 5;
    gap: 1.2rem;
    padding: 2rem;
    border-width: 1.5px;
    border-radius: 2.4rem;

    @include abs.screen(lg) {
        grid-column: span 12;
    }

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
    }

    &__title {
        font-size: 1.5rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__hint {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-muted);
    }
}

.util-cd-presets-bento {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-auto-flow: dense;
    gap: 1rem;

    @include abs.screen(sm) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.util-preset-tile {
    position: relative;
    grid-column: span 2;
    @extend %flexColumn;
    justify-content: space-between;
    align-items: flex-start;
    gap: 0.45rem;
    min-height: 11.4rem;
    padding: 1.4rem 1.5rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 1.8rem;
    text-align: left;
    color: var(--text-color);
    @extend %transInteractive;

    &:not(&--wide) {
        grid-column: span 1;
        align-items: center;
        justify-content: center;
        text-align: center;
        gap: 0.25rem;
        padding: 1.2rem 0.6rem;
        min-height: 10.6rem;

        .util-preset-tile__num {
            font-size: 3rem;
        }
    }

    @include abs.screen(sm) {
        &--wide {
            grid-column: span 2;
        }

        &:not(&--wide) {
            grid-column: span 1;
        }
    }

    &__head {
        @extend %flexBetween;
        width: 100%;
        gap: 0.6rem;
    }

    &__tag {
        @extend %pillBadge;
        padding: 0.2rem 0.8rem;
        background-color: var(--bg-surface);
        font-size: 1.05rem;
        text-transform: uppercase;
        color: var(--primary-color);
    }

    &__unit {
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
    }

    &__num {
        font-size: 4rem;
        font-weight: 800;
        line-height: 1;
        letter-spacing: -0.03em;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
    }

    &__desc {
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--text-muted);
    }

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-2px);
        box-shadow: 0 0.6rem 1.6rem var(--shadow-color);
    }

    &.is-active,
    &[aria-pressed="true"] {
        background-color: var(--primary-color);
        border-color: var(--primary-hover);
        color: #ffffff;
        box-shadow: 0 0.8rem 2rem var(--shadow-color);

        .util-preset-tile__tag {
            background-color: rgba(255, 255, 255, 0.22);
            color: #ffffff;
        }

        .util-preset-tile__num,
        .util-preset-tile__unit,
        .util-preset-tile__desc {
            color: #ffffff;
        }

        .util-preset-tile__desc,
        .util-preset-tile__unit {
            opacity: 0.9;
        }
    }
}

.util-cd-steppers-card {
    @extend %bentoSubCard;
    @extend %flexColumn;
    grid-column: span 7;
    justify-content: space-between;
    gap: 1.2rem;
    padding: 1.8rem 2rem;
    border-width: 1.5px;
    border-radius: 2.2rem;

    @include abs.screen(lg) {
        grid-column: span 12;
    }

    .util-stepper-box {
        background-color: var(--body-bg);
    }
}

.util-cd-sound-card {
    grid-column: span 5;
    border-radius: 2.2rem;

    @include abs.screen(lg) {
        grid-column: span 12;
    }
}

.util-sound-bento {
    @extend %bentoSubCard;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 1.4rem;
    padding: 1.8rem 2rem;
    border-width: 1.5px;
    border-radius: 2rem;

    .util-field__input {
        background-color: var(--body-bg);
    }

    &__row {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.2rem;
        padding-top: 1.2rem;
        border-top: 1px dashed var(--border-color);
    }

    &__info {
        @extend %flexColumn;
        gap: 0.35rem;
        min-width: 0;
        flex: 1 1 16rem;
    }

    &__label-wrap {
        @extend %flexItemCenter;
        gap: 0.65rem;
        min-width: 0;
    }

    &__icon {
        width: 1.85rem;
        height: 1.85rem;
        object-fit: contain;
        transform-origin: top center;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;

        &.is-ringing {
            animation: utilBellRingGentle 0.65s ease-in-out infinite;
        }
    }

    &__name {
        font-size: 1.3rem;
        font-weight: 800;
        color: var(--primary-color);
        @extend %textEllipsis;
    }

    &__actions {
        @extend %flexWrapGap;
        gap: 0.7rem;
    }
}

.util-cd-history-card {
    @extend %bentoSubCard;
    @extend %flexColumn;
    grid-column: span 12;
    gap: 1.2rem;
    padding: 1.8rem 2rem;
    border-width: 1.5px;
    border-radius: 2.2rem;

    &__actions {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 1rem;
    }

    &__clear {
        padding: 0.35rem 1rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--color-danger);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--color-danger);
            border-color: var(--color-danger);
            color: #ffffff;
        }
    }
}

.util-cd-history-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;

    @include abs.screen(lg) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }

    .util-data-table__empty {
        grid-column: 1 / -1;
        padding: 1.6rem;
    }
}

.util-cd-history-tile {
    @extend %flexBetween;
    gap: 1.2rem;
    padding: 1.3rem 1.5rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    border-radius: 1.6rem;
    @extend %transInteractive;

    &:hover {
        border-color: var(--primary-color);
        transform: translateY(-2px);
    }

    &__info {
        @extend %flexColumn;
        gap: 0.25rem;
        min-width: 0;

        strong {
            font-size: 1.4rem;
            font-weight: 800;
            color: var(--text-color);
            @extend %textEllipsis;
        }

        small {
            font-size: 1.2rem;
            font-weight: 700;
            color: var(--text-muted);
            font-variant-numeric: tabular-nums;
        }
    }

    &__replay {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        height: 3.4rem;
        padding: 0 1.2rem;
        border-radius: 1rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1px solid var(--primary-color);
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--primary-color);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }
}

// --------------------------------------------------------------------------
// 1.3. ALARM BENTO
// --------------------------------------------------------------------------
.util-alarm-ring-banner {
    @extend %flexBetween;
    flex-wrap: wrap;
    gap: 1.4rem;
    padding: 1.8rem 2.2rem;
    background-color: var(--primary-soft-bg);
    border: 2px solid var(--primary-color);
    border-radius: 2rem;

    &__left {
        @extend %flexItemCenter;
        gap: 1.4rem;
        min-width: 0;
    }

    &__bell {
        position: relative;
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 4.8rem;
        height: 4.8rem;
        border-radius: 50%;
        background-color: var(--primary-color);

        &::before {
            content: "";
            position: absolute;
            inset: -2px;
            border-radius: inherit;
            border: 2px solid var(--primary-color);
            animation: utilBellWave 1.25s ease-out infinite;
        }
    }

    &__bell-icon {
        width: 2.4rem;
        height: 2.4rem;
        object-fit: contain;
        transform-origin: top center;
        filter: brightness(0) invert(1);
        animation: utilBellRingStrong 0.85s ease-in-out infinite;
    }

    &__info {
        @extend %flexColumn;
        gap: 0.3rem;

        strong {
            font-size: 2rem;
            font-weight: 800;
            color: var(--text-color);
        }
    }

    &__tag {
        font-size: 1.2rem;
        font-weight: 800;
        text-transform: uppercase;
        color: var(--primary-color);
    }

    &__btns {
        @extend %flexWrapGap;
        gap: 1rem;
    }
}

.util-al-bento {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    align-items: stretch;
    gap: 1.6rem;
}

.util-al-hero {
    position: relative;
    overflow: hidden;
    grid-column: span 5;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 1.8rem;
    padding: 2.6rem;
    background-color: var(--primary-color);
    border: 1.5px solid var(--primary-hover);
    border-radius: 2.4rem;
    color: #ffffff;
    box-shadow: 0 1rem 2.6rem var(--shadow-color);
    @extend %transTheme;

    @include abs.screen(lg) {
        grid-column: span 12;
    }

    &[data-empty="true"] {
        background-color: var(--bg-surface);
        border-color: var(--border-color);
        color: var(--text-color);
        box-shadow: none;

        .util-al-hero__pill,
        .util-al-hero__badge,
        .util-al-hero__countdown {
            background-color: var(--body-bg);
            border-color: var(--border-color);
            color: var(--text-muted);
        }

        .util-al-hero__eyebrow,
        .util-al-hero__title {
            color: var(--text-muted);
        }

        .util-al-hero__time {
            color: var(--text-color);
        }

        .util-al-hero__countdown-icon {
            filter: none;
            opacity: 0.65;
        }
    }

    &__top,
    &__body,
    &__foot {
        position: relative;
        z-index: 2;
    }

    &__top {
        @extend %flexBetween;
        gap: 0.8rem;
    }

    &__pill {
        @extend %pillBadge;
        padding: 0.4rem 1.3rem;
        background-color: #ffffff;
        color: var(--primary-active);
        font-size: 1.25rem;
    }

    &__badge {
        @extend %pillBadge;
        padding: 0.4rem 1.2rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);
        color: #ffffff;
        text-transform: uppercase;
    }

    &__body {
        @extend %flexColumn;
        gap: 0.65rem;
    }

    &__eyebrow {
        font-size: 1.25rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--hero-text-soft);
    }

    &__time {
        font-size: clamp(6.4rem, 7.2vw, 8.8rem);
        font-weight: 800;
        line-height: 0.95;
        letter-spacing: -0.03em;
        color: #ffffff;
        font-variant-numeric: tabular-nums;
    }

    &__title {
        font-size: 1.65rem;
        font-weight: 700;
        color: #ffffff;
        @extend %textClamp2;
    }

    &__countdown {
        @extend %inlineFlexCenter;
        gap: 0.7rem;
        padding: 0.8rem 1.4rem;
        border-radius: 1.3rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);
        font-size: 1.35rem;
        font-weight: 700;
        color: #ffffff;
    }

    &__countdown-icon {
        width: 1.7rem;
        height: 1.7rem;
        object-fit: contain;
        filter: brightness(0) invert(1);
        @extend %flexItemFixed;
    }

    &__watermark {
        position: absolute;
        right: -1.4rem;
        bottom: -1.4rem;
        width: 13rem;
        height: 13rem;
        opacity: 0.14;
        filter: brightness(0) invert(1);
        pointer-events: none;
        z-index: 1;
    }
}

.util-al-composer {
    @extend %bentoSubCard;
    @extend %flexColumn;
    grid-column: span 7;
    justify-content: space-between;
    gap: 1.4rem;
    padding: 2.2rem 2.4rem;
    border-width: 1.5px;
    border-radius: 2.4rem;

    @include abs.screen(lg) {
        grid-column: span 12;
        padding: 1.6rem;
    }

    &[data-editing="true"] {
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    .util-stepper-box,
    .util-field__input,
    .bento-picker__summary {
        background-color: var(--body-bg);
    }

    .bento-picker__popover {
        min-width: 26rem;
    }

    &__top {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
    }

    &__preview {
        display: block;
        margin-top: 0.3rem;
        font-size: 3.2rem;
        font-weight: 800;
        line-height: 1;
        letter-spacing: -0.02em;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__time-row {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: stretch;
        gap: 1rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    // Căn thẳng hàng ngang với cặp số Giờ / Phút bên trong .util-stepper-box
    &__colon {
        @extend %inlineFlexCenter;
        align-self: end;
        height: 3.8rem;
        margin-bottom: 1.45rem;
        font-size: 3.2rem;
        font-weight: 800;
        line-height: 1;
        color: var(--primary-color);
        transform: translateY(-0.18rem);

        @include abs.screen(sm) {
            display: none;
        }
    }

    &__footer {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.2rem;
        padding-top: 1.2rem;
        border-top: 1px dashed var(--border-color);
    }

    &__sound {
        @extend %flexColumn;
        gap: 0.65rem;
        flex: 1 1 22rem;
        min-width: 0;
    }

    &__submit-group {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__hint {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
    }
}

.util-al-quick-chips {
    @extend %flexWrapGap;
    gap: 0.6rem;
}

.util-al-quick-chip {
    @extend %filterChip;
    height: 3.4rem;
    padding: 0 1.2rem;
    background-color: var(--body-bg);
    border-width: 1px;
    font-variant-numeric: tabular-nums;
}

.util-al-deck {
    @extend %flexColumn;
    gap: 1.2rem;
}

.util-alarms-bento {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 1.4rem;

    .util-data-table__empty {
        grid-column: span 12;
        background-color: var(--bg-surface);
        border: 1px dashed var(--border-color);
        border-radius: 2rem;
    }
}

.util-alarm-item {
    @extend %bentoSubCard;
    @extend %flexColumn;
    position: relative;
    grid-column: span 4;
    justify-content: space-between;
    gap: 1.4rem;
    padding: 2rem 2.2rem;
    border-width: 1.5px;
    border-radius: 2.2rem;
    @extend %transInteractive;

    &[data-bento-span="4"] {
        grid-column: span 4;
    }
    &[data-bento-span="5"] {
        grid-column: span 5;
    }
    &[data-bento-span="6"] {
        grid-column: span 6;
    }
    &[data-bento-span="7"] {
        grid-column: span 7;
    }
    &[data-bento-span="12"] {
        grid-column: span 12;
    }

    &[data-is-next="true"] {
        background-color: var(--primary-soft-bg, var(--body-bg));
        border: 2px solid var(--primary-color);
        box-shadow: 0 0.8rem 2.2rem var(--shadow-color);

        .util-alarm-item__time {
            font-size: 5rem;
        }
    }

    &[data-editing="true"] {
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &[data-alarm-period="morning"] {
        --period-dot: #f59e0b;
    }
    &[data-alarm-period="noon"] {
        --period-dot: #ef4444;
    }
    &[data-alarm-period="afternoon"] {
        --period-dot: #0ea5e9;
    }
    &[data-alarm-period="evening"] {
        --period-dot: #8b5cf6;
    }
    &[data-alarm-period="night"] {
        --period-dot: #334155;
    }

    @include abs.screen(xl) {
        &[data-bento-span="4"],
        &[data-bento-span="5"],
        &[data-bento-span="6"],
        &[data-bento-span="7"] {
            grid-column: span 6;
        }
    }

    @include abs.screen(md) {
        &[data-bento-span="4"],
        &[data-bento-span="5"],
        &[data-bento-span="6"],
        &[data-bento-span="7"],
        &[data-bento-span="12"] {
            grid-column: span 12;
        }

        &[data-is-next="true"] .util-alarm-item__time {
            font-size: 4.2rem;
        }
    }

    &.is-disabled {
        opacity: 0.56;
        border-style: dashed;
    }

    &:hover {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        transform: translateY(-2px);
    }

    &__head {
        @extend %flexBetween;
        gap: 0.8rem;
    }

    &__period {
        @extend %pillBadge;
        gap: 0.6rem;
        padding: 0.3rem 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        color: var(--text-color);

        &::before {
            content: "";
            width: 0.75rem;
            height: 0.75rem;
            border-radius: 50%;
            background-color: var(--period-dot, var(--primary-color));
            @extend %flexItemFixed;
        }
    }

    &__next-tag {
        @extend %pillBadge;
        padding: 0.3rem 1rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.15rem;
    }

    &__main {
        @extend %flexColumn;
        align-items: flex-start;
        gap: 0.45rem;
    }

    // Bấm vào khung giờ/tên trên thẻ để nạp ngược lên Composer sửa nhanh
    &__edit-trigger {
        @extend %flexColumn;
        align-items: flex-start;
        gap: 0.45rem;
        width: 100%;
        padding: 0;
        text-align: left;
        cursor: pointer;

        &:hover .util-alarm-item__time,
        &:focus-visible .util-alarm-item__time {
            opacity: 0.84;
        }

        &:hover .util-alarm-item__title,
        &:focus-visible .util-alarm-item__title {
            color: var(--primary-color);
        }
    }

    &__time {
        font-size: 4.2rem;
        font-weight: 800;
        line-height: 1;
        letter-spacing: -0.025em;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
        transition: opacity 0.2s ease;
    }

    &__title {
        max-width: 100%;
        font-size: 1.55rem;
        font-weight: 800;
        color: var(--text-color);
        transition: color 0.2s ease;
        @extend %textEllipsis;
    }

    &__remain {
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__foot {
        @extend %flexBetween;
        gap: 1rem;
        padding-top: 1.1rem;
        border-top: 1px dashed var(--border-color);
    }

    // Nút bấm đổi nhanh chế độ lặp 1 chạm
    &__meta {
        @extend %inlineFlexCenter;
        gap: 0.55rem;
        height: 3.3rem;
        padding: 0 1.15rem;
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
            background-color: var(--primary-soft-bg, var(--body-bg));
            color: var(--primary-color);

            .util-alarm-item__meta-icon {
                opacity: 1;
                filter: var(--zodiac-filter);
            }
        }

        &:active {
            transform: scale(0.96);
        }

        &.is-spinning .util-alarm-item__meta-icon {
            opacity: 1;
            filter: var(--zodiac-filter);
            animation: utilRepeatSpin 0.34s cubic-bezier(0.22, 1, 0.36, 1);
        }
    }

    &__meta-icon {
        width: 1.55rem;
        height: 1.55rem;
        object-fit: contain;
        opacity: 0.78;
        transition:
            filter 0.2s ease,
            opacity 0.2s ease;
        @extend %flexItemFixed;
    }

    &__right {
        @extend %flexItemCenter;
        gap: 0.8rem;
    }

    // Nút gạt mượt có độ nảy nhẹ + dẹt viên bi khi nhấn giữ
    &__toggle {
        position: relative;
        width: 5rem;
        height: 2.8rem;
        border-radius: 99.9rem;
        background-color: var(--border-color);
        cursor: pointer;
        transition:
            background-color 0.28s ease,
            box-shadow 0.28s ease;

        &::after {
            content: "";
            position: absolute;
            top: 0.3rem;
            left: 0.3rem;
            width: 2.2rem;
            height: 2.2rem;
            border-radius: 99.9rem;
            background-color: #ffffff;
            box-shadow: 0 0.2rem 0.6rem rgba(15, 23, 42, 0.22);
            transition:
                transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
                width 0.16s ease;
        }

        &:active::after {
            width: 2.6rem;
        }

        &:focus-visible {
            outline: none;
            box-shadow: 0 0 0 3px var(--primary-soft-bg);
        }

        &.is-on,
        &[aria-checked="true"] {
            background-color: var(--primary-color);

            &::after {
                transform: translateX(2.2rem);
            }

            &:active::after {
                transform: translateX(1.8rem);
            }
        }
    }

    &__del {
        @extend %inlineFlexCenter;
        width: 3.8rem;
        height: 3.8rem;
        border-radius: 1.1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        color: var(--color-danger);
        cursor: pointer;
        @extend %transInteractive;

        &-icon {
            width: 1.8rem;
            height: 1.8rem;
            object-fit: contain;
            filter: brightness(0) saturate(100%) invert(37%) sepia(85%) saturate(3012%) hue-rotate(340deg)
                brightness(98%) contrast(94%);
            transition: filter 0.2s ease;
        }

        &:hover,
        &:focus-visible {
            background-color: var(--color-danger);
            border-color: var(--color-danger);
            color: #ffffff;
            transform: scale(1.05);
        }

        &:hover &-icon,
        &:focus-visible &-icon {
            filter: brightness(0) invert(1);
        }
    }
}

@media (prefers-reduced-motion: reduce) {
    .util-live-dot,
    .util-btn--bell .util-btn__icon,
    .util-sound-bento__icon,
    .util-cd-hero__bell-wrap::before,
    .util-cd-hero__bell-icon,
    .util-cd-hero__digits,
    .util-alarm-ring-banner__bell::before,
    .util-alarm-ring-banner__bell-icon,
    .util-alarm-item__meta.is-spinning .util-alarm-item__meta-icon {
        animation: none !important;
        transition-duration: 0.01ms !important;
    }
}
```

#### \_util-explore.scss (842 dòng)

```scss
// scss/pages/utilities/_util-explore.scss
// Mục 5, 6, 9 & 10: Ngày Này Năm Xưa, 12 Cung Hoàng Đạo, Nhịp Sinh Học & Từ Điển Cổ Học
@use "../../abstracts" as abs;

// ==========================================================================
// 1. NGÀY NÀY NĂM XƯA & PHÂN TRANG
// ==========================================================================
.util-history-controls {
    @extend %flexItemCenter;
    flex-wrap: wrap;
    gap: 1.2rem;
}

.util-history-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.8rem;

    @include abs.screen(lg) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.util-history-card {
    position: relative;
    overflow: visible;
    min-height: 25rem;
    border-radius: 2.2rem;
    border: 1.5px solid var(--border-color);
    cursor: pointer;
    @extend %flexColumn;
    justify-content: flex-end;
    padding: 1.8rem;
    color: #ffffff;
    @extend %transInteractive;

    &__media {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        z-index: 1;

        img {
            @extend %imgCover;
            filter: brightness(0.68);
            transition:
                transform 0.5s ease,
                filter 0.4s ease;
        }

        &::after {
            content: "";
            @extend %absCover;
            background: linear-gradient(180deg, rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0.86) 100%);
        }
    }

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-4px);
        box-shadow: 0 1.2rem 2.8rem var(--shadow-color);

        .util-history-card__media img {
            transform: scale(1.06);
            filter: brightness(0.88);
        }
    }

    &__top {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        margin-bottom: auto;
    }

    &__date-pill {
        @extend %pillBadge;
        padding: 0.4rem 1.2rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.25rem;
    }

    &__scope-pill {
        @extend %pillBadge;
        padding: 0.35rem 1rem;
        background-color: rgba(255, 255, 255, 0.2);
        backdrop-filter: blur(6px);
        font-size: 1.15rem;
        font-weight: 700;
    }

    &__body {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.45rem;
    }

    &__title {
        font-size: 2rem;
        font-weight: 800;
        line-height: 1.25;
        color: #ffffff;
    }

    &__sub {
        font-size: 1.3rem;
        line-height: 1.45;
        color: rgba(255, 255, 255, 0.88);
        @extend %textClamp2;
    }
}

.util-pagination {
    @extend %flexCenter;
    flex-wrap: wrap;
    gap: 0.8rem;
    padding-top: 0.8rem;

    &__btn {
        @extend %inlineFlexCenter;
        min-width: 4rem;
        height: 4rem;
        padding: 0 1.2rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover,
        &:focus-visible,
        &.is-active {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }
}

// ==========================================================================
// 2. 12 CUNG HOÀNG ĐẠO (HOROSCOPE HERO & GRID)
// ==========================================================================
.util-horoscope-hero {
    position: relative;
    overflow: hidden;
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: center;
    gap: 2.2rem;
    padding: 2.4rem 2.6rem;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1.5px solid var(--primary-color);
    border-radius: 2.4rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
        text-align: center;
    }

    &__bg-wrap {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;

        img {
            @extend %bentoWatermark;
            right: -1rem;
            bottom: -1rem;
            width: 14rem;
            height: 14rem;
        }
    }

    &:hover &__bg-wrap img {
        opacity: 0.22;
        transform: scale(1.06) rotate(0deg);
    }

    &__badge {
        position: relative;
        z-index: 2;
        @extend %inlineFlexCenter;
        width: 8.8rem;
        height: 8.8rem;
        border-radius: 2.4rem;
        background-color: var(--primary-color);
        color: #ffffff;
        margin: 0 auto;
        box-shadow: 0 0.8rem 2rem var(--shadow-color);

        svg,
        img {
            width: 5.6rem;
            height: 5.6rem;
            object-fit: contain;
            filter: brightness(0) invert(1);
        }
    }

    &__main {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.7rem;
    }

    &__pills {
        @extend %flexWrapGap;
    }

    &__pill {
        @extend %pillBadge;
        padding: 0.35rem 1.2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        color: var(--primary-color);
    }

    &__name {
        font-size: 2.4rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__traits {
        font-size: 1.4rem;
        line-height: 1.6;
        color: var(--text-color);
    }

    &__daily {
        padding: 1.2rem 1.5rem;
        background-color: var(--body-bg);
        border-radius: 1.4rem;
        border: 1px solid var(--border-color);
        font-size: 1.35rem;
        line-height: 1.55;
    }

    &__watermark {
        position: absolute;
        right: -1rem;
        bottom: -1rem;
        width: 14rem;
        height: 14rem;
        opacity: 0.12;
        pointer-events: none;
        z-index: 1;

        svg,
        img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            filter: var(--zodiac-filter);
        }
    }
}

.util-horoscope-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.3rem;

    @include abs.screen(lg) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

// ==========================================================================
// 3. NHỊP SINH HỌC (BIORHYTHM TƯƠNG TÁC, BÌNH SÓNG NƯỚC & ECG)
// ==========================================================================
.util-bio-toolbar {
    @extend %bentoSubCard;
    display: grid;
    grid-template-columns: auto minmax(18rem, 1fr) auto;
    align-items: center;
    gap: 1.4rem;
    padding: 1.2rem 1.6rem;
    border-width: 1.5px;
    border-radius: 1.6rem;

    @include abs.screen(md) {
        grid-template-columns: 1fr;
        gap: 1rem;
    }

    &__info {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 0.6rem;
    }

    &__label {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &__date {
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__slider-wrap {
        @extend %flexColumn;
        align-items: stretch;
        gap: 0.45rem;
    }

    &__nav {
        @extend %inlineFlexCenter;
        gap: 0.6rem;
    }
}

.util-bio-slider {
    width: 100%;
    height: 0.6rem;
    accent-color: var(--primary-color);
    cursor: pointer;
}

.util-bio-slider-ticks {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--text-muted);
    font-variant-numeric: tabular-nums;

    > span:first-child {
        justify-self: start;
    }

    > span:last-child {
        justify-self: end;
    }

    &__today {
        justify-self: center;
        padding: 0.2rem 0.85rem;
        border: none;
        border-radius: 99.9rem;
        background-color: var(--primary-soft-bg, rgba(245, 158, 11, 0.14));
        color: var(--primary-color);
        font-size: 1.15rem;
        font-weight: 800;
        cursor: pointer;
        @extend %transTheme;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }
}

.util-bio-nav-btn {
    @extend %inlineFlexCenter;
    min-width: 3.4rem;
    height: 3.4rem;
    padding: 0 1rem;
    border-radius: 1rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    color: var(--text-color);
    font-size: 1.25rem;
    font-weight: 800;
    cursor: pointer;
    @extend %transInteractive;

    &:hover:not(:disabled),
    &:focus-visible,
    &.is-active {
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: #ffffff;
    }

    &:disabled {
        opacity: 0.4;
        cursor: not-allowed;
    }
}

.util-bio-stats-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.2rem;

    @include abs.screen(lg) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.util-bio-stat-card {
    @extend %bentoSubCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    gap: 0.5rem;
    padding: 1.6rem 1.8rem;
    border-width: 1.5px;
    cursor: pointer;
    @extend %transInteractive;

    &.is-critical {
        border-color: #f59e0b;
    }

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-2px);
    }

    &__head {
        @extend %flexBetween;
        gap: 0.6rem;
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
    }

    &__trend {
        font-size: 1.12rem;
        font-weight: 800;
        @extend %textNoWrap;

        &.is-up {
            color: #10b981;
        }
        &.is-down {
            color: #f97316;
        }
    }

    &__val {
        font-size: 2.8rem;
        font-weight: 800;
        font-variant-numeric: tabular-nums;
    }

    &__advice {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
    }
}

.util-bio-meter {
    position: relative;
    width: 100%;
    height: 0.55rem;
    border-radius: 99.9rem;
    background-color: var(--border-color);
    overflow: hidden;
    margin: 0.4rem 0 0.2rem;

    &__mid {
        position: absolute;
        left: 50%;
        top: 0;
        bottom: 0;
        width: 1.5px;
        background-color: var(--text-muted);
        opacity: 0.5;
        z-index: 2;
    }

    &__fill {
        display: block;
        height: 100%;
        border-radius: 99.9rem;
        transition: width 0.3s ease;
    }
}

.util-bio-chart-stage {
    @extend %bentoSubCard;
    width: 100%;
    padding: 1.8rem;
    border-width: 1.5px;
    border-radius: 2.2rem;
    overflow-x: auto;

    svg {
        width: 100%;
        min-width: 68rem;
        height: auto;
    }

    .util-bio-wave-path {
        stroke-dasharray: 1400;
        stroke-dashoffset: 1400;
        animation: utilWaveDraw 1.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
}

.util-bio-svg {
    width: 100%;
    height: auto;
    display: block;
    cursor: crosshair;
}

.util-bio-legend {
    @extend %flexWrapGap;
    justify-content: center;
    gap: 1.8rem;
    font-size: 1.3rem;

    &__item {
        @extend %flexItemCenter;
        gap: 0.6rem;
    }

    &__dot {
        width: 1.2rem;
        height: 1.2rem;
        border-radius: 50%;

        &--phys {
            background-color: #2563eb;
        }
        &--emo {
            background-color: #10b981;
        }
        &--intel {
            background-color: #f97316;
        }
        &--intuit {
            background-color: #8b5cf6;
        }
    }
}

.util-bio-advice-list {
    @extend %flexColumn;
    gap: 0.8rem;
}

.util-bio-jumps {
    @extend %flexColumn;
    gap: 1.1rem;

    &__group {
        @extend %flexColumn;
        gap: 0.6rem;
    }

    &__label {
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__chips {
        @extend %flexWrapGap;
        gap: 0.6rem;
    }
}

.util-bio-jump-chip {
    @extend %pillBadge;
    gap: 0.5rem;
    padding: 0.45rem 1rem;
    font-weight: 700;
    border: 1.5px solid var(--border-color);
    background-color: var(--body-bg);
    color: var(--text-color);
    cursor: pointer;

    &--peak {
        border-color: rgba(16, 185, 129, 0.4);
        color: #059669;
    }

    &--critical {
        border-color: rgba(245, 158, 11, 0.45);
        color: #b45309;
    }

    &:hover,
    &:focus-visible,
    &.is-active {
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: #ffffff;
    }
}

.util-bio-jump-empty {
    font-size: 1.25rem;
    color: var(--text-muted);
}

// Bình năng lượng sóng nước dâng (Liquid Capsule) + Huy hiệu chu kỳ + Nhịp tim ECG
.util-bio-capsule {
    @extend %flexCenter;
    position: relative;
    width: 100%;
    min-height: 23rem;
    border-radius: 1.8rem;
    overflow: hidden;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.25);
    isolation: isolate;

    &__content {
        @extend %flexColumnCenterAll;
        position: relative;
        z-index: 2;
        width: 100%;
        padding: 1.8rem 1.4rem 1.4rem;
        gap: 1rem;
    }

    &__metric {
        @extend %flexColumnCenterAll;
        gap: 0.25rem;
    }

    &__val {
        font-size: 3.4rem;
        font-weight: 800;
        line-height: 1;
        color: var(--bio-color);
        font-variant-numeric: tabular-nums;
        text-shadow: 0 2px 10px rgba(255, 255, 255, 0.7);
    }

    &__phase {
        font-size: 1.15rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-color);
    }

    &__date {
        @extend %pillBadge;
        padding: 0.32rem 1.1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        color: var(--bio-color);
        font-variant-numeric: tabular-nums;
    }
}

.util-bio-liquid {
    @extend %absCover;
    z-index: 1;
    pointer-events: none;

    &__layer {
        @extend %flexColumn;
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: var(--bio-fill, 50%);
        animation: bioLiquidRise 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;

        &--back {
            opacity: 0.16;

            .util-bio-liquid__wave {
                animation: bioWaveFlow 5.6s linear infinite reverse;
            }
        }

        &--front {
            opacity: 0.28;

            .util-bio-liquid__wave {
                animation: bioWaveFlow 3.8s linear infinite;
            }
        }
    }

    &__wave {
        @extend %flexItemFixed;
        width: 200%;
        height: 1.8rem;
        margin-bottom: -1px;
        fill: var(--bio-color);
    }

    &__body {
        flex: 1;
        width: 100%;
        background-color: var(--bio-color);
    }
}

.util-bio-emblem {
    width: 4.8rem;
    height: 4.8rem;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background-color: var(--body-bg);
    border: 2px solid var(--bio-color);
    box-shadow: 0 0.6rem 1.6rem rgba(15, 23, 42, 0.1);
    animation: bioHeartbeat 2.2s ease-in-out infinite;

    svg {
        width: 2.4rem;
        height: 2.4rem;
        fill: none;
        stroke: var(--bio-color);
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
    }
}

.util-bio-ecg {
    width: 100%;
    height: 3.2rem;
    margin-top: 0.2rem;

    svg {
        width: 100%;
        height: 100%;
        display: block;
    }

    &__track {
        fill: none;
        stroke: var(--bio-color);
        stroke-width: 1.8;
        opacity: 0.22;
    }

    &__pulse {
        fill: none;
        stroke: var(--bio-color);
        stroke-width: 2.4;
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke-dasharray: 38 100;
        stroke-dashoffset: 138;
        animation: bioEcgSweep 2.2s linear infinite;
    }
}

// ==========================================================================
// 4. TỪ ĐIỂN CỔ HỌC (MỤC 10)
// ==========================================================================
.util-fs-toolbar {
    @extend %flexBetween;
    flex-wrap: wrap;
    gap: 1rem;
    padding-bottom: 0.4rem;
}

.util-fs-chips {
    @extend %flexWrapGap;
    gap: 0.7rem;
}

.util-fs-chip {
    @extend %filterChip;
}

.util-fs-badge {
    &--napam {
        background-color: rgba(217, 119, 6, 0.14);
        color: #b45309;
    }
    &--lucdieu {
        background-color: rgba(16, 185, 129, 0.14);
        color: #059669;
    }
    &--bagua {
        background-color: rgba(79, 70, 229, 0.14);
        color: #4f46e5;
    }
}

.util-fs-empty {
    grid-column: 1 / -1;
    @extend %flexColumnCenterAll;
    gap: 1.2rem;
    padding: 4rem 2rem;
    text-align: center;
    background-color: var(--bg-surface);
    border: 1.5px dashed var(--border-color);
    border-radius: 2rem;

    p {
        font-size: 1.45rem;
        font-weight: 600;
        color: var(--text-muted);
    }
}

@media (prefers-reduced-motion: reduce) {
    .util-bio-chart-stage .util-bio-wave-path {
        animation: none !important;
        stroke-dashoffset: 0;
    }

    .util-bio-liquid__layer,
    .util-bio-liquid__wave,
    .util-bio-emblem,
    .util-bio-ecg__pulse {
        animation: none;
    }

    .util-bio-ecg__pulse {
        stroke-dasharray: none;
        stroke-dashoffset: 0;
    }
}
```

#### \_util-iching.scss (776 dòng)

```scss
// scss/pages/utilities/_util-iching.scss
// Mục 4.1: Kinh Dịch 64 Quẻ (3 Xu SVG 3D, Đồ hình 6 Hào, Lưới 4 cột Variant 2B) + Khung Bento chung Bộ bài
@use "../../abstracts" as abs;

// ==========================================================================
// KHUNG BENTO & LƯỚI TRA CỨU 4 CỘT DÙNG CHUNG CHO KINH DỊCH & TAROT
// ==========================================================================
.util-divination-actions {
    @extend %flexCenter;
    flex-wrap: wrap;
    gap: 1.2rem;
}

.util-iching-bento,
.util-tarot-bento {
    @extend %bentoSubCard;
    display: grid;
    align-items: stretch;
    gap: 1.8rem;
    padding: 2rem;
    border-width: 1.5px;
    border-radius: 2.4rem;

    @include abs.screen(lg) {
        grid-template-columns: 1fr;
    }

    @include abs.screen(md) {
        padding: 1.5rem;
        gap: 1.5rem;
    }
}

.util-ic-poster-col,
.util-tr-poster-col {
    @extend %flexColumn;
    position: sticky;
    top: calc(var(--header-height, 8.4rem) + 5.6rem);
    justify-content: flex-start;
    gap: 1.2rem;
    padding: 1.4rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 2rem;

    @include abs.screen(lg) {
        position: static;
        max-width: none;
        width: 100%;
        align-items: center;
        padding: 1.8rem;

        .util-ic-poster,
        .util-tarot-stage,
        .util-tr-orient-switch,
        .util-ic-poster-actions {
            width: 100%;
            max-width: 38rem;
        }
    }
}

.util-ic-poster-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.8rem;
    padding-top: 0.4rem;
}

.util-iching-cards-stack {
    @extend %flexColumn;
    gap: 1.2rem;
    min-width: 0;
}

.util-div-detail-card {
    @extend %flexColumn;
    gap: 0.7rem;
    padding: 1.6rem 1.8rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 1.8rem;
    @extend %transTheme;

    &--highlight {
        flex: 1;
        justify-content: center;
        background-color: var(--primary-soft-bg, var(--body-bg));
        border-color: var(--primary-color);
    }

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    > strong {
        font-size: 1.25rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--primary-color);
    }

    p {
        font-size: 1.4rem;
        line-height: 1.6;
        color: var(--text-color);
    }
}

.util-iching-result__num {
    @extend %pillBadge;
    padding: 0.35rem 1.2rem;
    background-color: var(--primary-color);
    color: #ffffff;

    &[data-orientation="upright"] {
        background-color: #059669;
    }

    &[data-orientation="reversed"] {
        background-color: #d97706;
    }
}

.util-iching-result__name {
    font-size: clamp(2.1rem, 2.4vw, 2.7rem);
    font-weight: 800;
    line-height: 1.2;
    color: var(--text-color);
}

// ==========================================================================
// KINH DỊCH 64 QUẺ: 3 ĐỒNG XU + ĐỒ HÌNH 6 HÀO + 4 THÔNG SỐ + BỘ MÀU ẤN TRIỆN
// ==========================================================================
.util-iching-bento {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);

    @include abs.screen(xl) {
        grid-template-columns: minmax(0, 4.4fr) minmax(0, 7.6fr);
        align-items: start;
    }

    @include abs.screen(lg) {
        grid-template-columns: 1fr;
    }

    &[data-element="metal"] {
        --ic-accent: #eab308;
    }
    &[data-element="wood"] {
        --ic-accent: #10b981;
    }
    &[data-element="water"] {
        --ic-accent: #3b82f6;
    }
    &[data-element="fire"] {
        --ic-accent: #ef4444;
    }
    &[data-element="earth"] {
        --ic-accent: #f59e0b;
    }

    &.is-sliding .util-iching-cards-stack {
        animation: tarotResultSlideIn 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }
}

.util-coins-stage {
    @extend %flexCenter;
    gap: 1.2rem;
    perspective: 900px;

    &--compact {
        gap: 0.8rem;

        .util-coin {
            width: 4.8rem;
            height: 4.8rem;
        }
    }
}

.util-coin {
    width: 6.8rem;
    height: 6.8rem;
    transform-style: preserve-3d;

    &__inner {
        position: relative;
        width: 100%;
        height: 100%;
        transform-style: preserve-3d;
        transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &[data-face="yin"] &__inner {
        transform: rotateY(180deg);
    }

    &.is-tossing {
        animation: coinToss3D 0.82s cubic-bezier(0.25, 0.8, 0.25, 1) forwards;
    }

    &__face {
        @extend %absCover;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        border-radius: 50%;

        img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            filter: var(--zodiac-filter);
        }

        &--yin {
            transform: rotateY(180deg);
        }
    }
}

.util-ic-poster {
    position: relative;
    width: 100%;
    aspect-ratio: 2 / 3;
    border-radius: 1.4rem;
    overflow: hidden;
    background-color: var(--bg-surface);
    border: none;
    box-shadow: 0 0.8rem 2rem var(--shadow-color);
    cursor: zoom-in;
    @extend %transInteractive;

    img {
        @extend %imgCover;
        display: block;
    }

    &.is-fallback-art {
        @extend %flexCenter;
        padding: 3.6rem;

        img {
            width: 13rem;
            height: 13rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
        }
    }

    &__zoom {
        @extend %pillBadge;
        gap: 0.55rem;
        position: absolute;
        right: 1rem;
        bottom: 1rem;
        z-index: 3;
        padding: 0.4rem 1.1rem;
        background-color: rgba(15, 23, 42, 0.84);
        border: 1px solid rgba(255, 255, 255, 0.28);
        color: #ffffff;
        font-size: 1.15rem;
        backdrop-filter: blur(6px);
        opacity: 0;
        transform: translateY(0.4rem);
        pointer-events: none;
        transition:
            opacity 0.25s ease,
            transform 0.25s ease;
    }

    &:hover .util-ic-poster__zoom,
    &:focus-visible .util-ic-poster__zoom {
        opacity: 1;
        transform: translateY(0);
    }
}

.util-ic-cast-strip {
    @extend %flexColumn;
    gap: 1rem;
    padding: 1.3rem 1.6rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 1.8rem;

    &__row {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.2rem;
    }

    &__left,
    &__actions {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__left {
        gap: 1.2rem;
    }

    &__status {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-color);
    }
}

.util-ic-history {
    @extend %flexItemCenter;
    flex-wrap: wrap;
    gap: 0.7rem;
    padding-top: 0.9rem;
    border-top: 1px dashed var(--border-color);

    &__label {
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--text-muted);
    }

    &__list {
        @extend %flexWrapGap;
        gap: 0.55rem;
    }
}

.util-ic-mid-bento {
    display: grid;
    align-items: stretch;
    grid-template-columns: 1.35fr 1fr;
    gap: 1.2rem;

    @include abs.screen(md) {
        grid-template-columns: 1fr;
    }
}

.util-ic-identity-card {
    justify-content: center;
    gap: 0.9rem;
}

.util-ic-structure-box {
    justify-content: flex-start;
    gap: 1.2rem;
}

.util-ic-structure-card__code {
    @extend %pillBadge;
    padding: 0.25rem 0.9rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-size: 1.15rem;
    color: var(--primary-color);
    font-variant-numeric: tabular-nums;
}

.util-ic-structure-card__lines {
    @extend %bentoSubCard;
    @extend %flexColumn;
    flex: 1;
    justify-content: center;
    gap: 0.7rem;
    padding: 1.2rem 1.4rem;
    border-radius: 1.3rem;
}

.util-ic-hao-row {
    display: grid;
    grid-template-columns: 2.4rem 1fr 4.4rem;
    align-items: center;
    gap: 0.8rem;

    &__num,
    &__type {
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--text-muted);
    }

    &__type {
        text-align: right;
        color: var(--primary-color);
    }
}

.util-hex-line {
    @extend %flexItemCenter;
    gap: 0.9rem;
    width: 100%;
    height: 0.95rem;
    animation: hexLineReveal 0.35s ease both;

    span {
        display: block;
        height: 100%;
        border-radius: 99.9rem;
        background-color: var(--primary-color);
    }

    &--yang span {
        width: 100%;
    }

    &--yin span {
        flex: 1;
    }
}

.util-ic-stats-strip {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1rem;

    @include abs.screen(xl) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.util-ic-stat-tile {
    @extend %flexColumn;
    gap: 0.35rem;
    padding: 1.2rem 1.4rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 1.5rem;

    span {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    strong {
        font-size: 1.5rem;
        font-weight: 800;
        color: var(--text-color);
        line-height: 1.25;
    }
}

.util-ic-hanzi-badge {
    @extend %pillBadge;
    padding: 0.35rem 1.2rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-size: 1.4rem;
    color: var(--text-color);
    letter-spacing: 0.06em;
}

.util-ic-tags-row,
.util-ic-keywords {
    @extend %flexWrapGap;
    gap: 0.6rem;
}

.util-ic-omen-pill {
    @extend %pillPrimarySoft;
    padding: 0.3rem 1rem;
    font-size: 1.15rem;
}

.util-ic-keyword {
    @extend %pillBadge;
    padding: 0.32rem 1rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-weight: 700;
    color: var(--text-color);
}

.util-ic-couplet {
    @extend %flexColumn;
    gap: 0.3rem;
    margin-top: 0.2rem;
    padding: 1rem 1.3rem;
    background-color: var(--bg-surface);
    border-left: 3.5px solid var(--ic-accent, var(--primary-color));
    border-radius: 0 1.2rem 1.2rem 0;

    p {
        font-size: 1.3rem;
        line-height: 1.5;

        &:first-child {
            font-weight: 800;
        }

        &:last-child {
            font-style: italic;
            color: var(--text-muted);
        }
    }
}

.util-ic-meaning-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.2rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.util-iching-result__num,
.util-hex-card__status-tag {
    &[data-status-code="dai_cat"] {
        background-color: #a3261d; // Đỏ son Đại Cát
        color: #ffffff;
    }
    &[data-status-code="cat"],
    &[data-status-code="cat_hanh"] {
        background-color: #1f6b4b; // Xanh ngọc đậm Cát
        color: #ffffff;
    }
    &[data-status-code="binh_hoa"] {
        background-color: #966d2f; // Vàng nâu đồng Bình Hòa
        color: #ffffff;
    }
    &[data-status-code="tieu_hung"],
    &[data-status-code="than_trong"] {
        background-color: #7c482b; // Nâu đất trầm Tiểu Hung
        color: #ffffff;
    }
    &[data-status-code="hung"] {
        background-color: #333c47; // Xám than đậm Hung
        color: #ffffff;
    }
}

// ==========================================================================
// BẢNG TRA CỨU 4 CỘT KHUNG VIỀN TRONG (CHUNG KINH DỊCH 64 QUẺ & TAROT 78 LÁ)
// ==========================================================================
.util-iching-catalog,
.util-tarot-catalog {
    @extend %flexColumn;
    gap: 1.6rem;
    padding-top: 2rem;
    border-top: 1px dashed var(--border-color);
}

.util-iching-catalog__tools {
    @extend %flexItemCenter;
    flex-wrap: wrap;
    gap: 1rem;
}

.util-ic-filter-bar {
    @extend %flexBetween;
    flex-wrap: wrap;
    gap: 1.2rem;
}

.util-ic-filter-group {
    @extend %flexWrapGap;
    gap: 0.7rem;

    .util-al-quick-chip.is-active {
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: #ffffff;
    }
}

.util-iching-catalog-grid,
.util-tarot-catalog-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.6rem;

    @include abs.screen(xl) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1rem;
    }
}

.util-hex-card,
.util-tr-card {
    @extend %flexColumn;
    gap: 1rem;
    padding: 1rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 2rem;
    text-align: left;
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible,
    &.is-current-highlight {
        border-color: var(--primary-color);
        transform: translateY(-4px);
        box-shadow: 0 1.2rem 2.6rem var(--shadow-color);
    }

    &.is-current-highlight {
        border-width: 2px;
        background-color: var(--primary-soft-bg, var(--body-bg));
    }

    &__thumb {
        width: 100%;
        aspect-ratio: 2 / 3;
        border-radius: 1.2rem;
        overflow: hidden;
        border: 1px solid var(--border-color);
        background-color: var(--bg-surface);

        img {
            @extend %imgCover;
            display: block;
            transition: transform 0.35s ease;
        }

        &.is-fallback-svg {
            @extend %flexCenter;
            padding: 3rem;

            img {
                width: 7.2rem;
                height: 7.2rem;
                object-fit: contain;
                filter: var(--zodiac-filter);
            }
        }
    }

    &:hover &__thumb img {
        transform: scale(1.015);
    }

    &__body {
        @extend %flexColumn;
        gap: 0.45rem;
        padding: 0.2rem 0.4rem 0.4rem;
    }
}

.util-tr-card {
    &__meta {
        @extend %flexBetween;
        align-items: center;
        gap: 0.6rem;
    }

    &__num {
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
    }

    &__suit {
        @extend %pillBadge;
        padding: 0.22rem 0.85rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.1rem;
        color: var(--primary-color);
    }

    &__title {
        font-size: 1.55rem;
        font-weight: 800;
        line-height: 1.25;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__en {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--text-muted);
        @extend %textEllipsis;
    }
}

// Chân thẻ 2 hàng (Variant 2B) riêng cho Kinh Dịch
.util-hex-card {
    gap: 1.2rem;
    padding: 1.2rem;

    &__body {
        gap: 0.75rem;
        padding: 0.3rem 0.4rem 0.5rem;
    }

    &__meta {
        @extend %flexBetween;
        align-items: center;
        gap: 0.8rem;
        min-width: 0;
    }

    &__meta-left {
        @extend %flexItemCenter;
        gap: 0.65rem;
        min-width: 0;
    }

    &__trigrams {
        font-size: 1.35rem;
        font-weight: 600;
        line-height: 1.3;
        color: var(--text-muted);
        @extend %textEllipsis;
    }

    &__title-row {
        @extend %flexBetween;
        align-items: baseline;
        gap: 0.8rem;
        min-width: 0;
    }

    &__title {
        font-size: 1.75rem;
        font-weight: 800;
        line-height: 1.3;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__hanzi {
        @extend %flexItemFixed;
        font-size: 1.6rem;
        font-weight: 700;
        line-height: 1.2;
        color: var(--text-muted);
    }

    &__sub {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--text-muted);
        @extend %textEllipsis;
    }

    .util-tr-card__num {
        @extend %flexItemFixed;
        font-size: 1.35rem;
        color: var(--text-color);
    }

    &__status-tag {
        @extend %pillBadge;
        @extend %flexItemFixed;
        padding: 0.3rem 0.95rem;
        border: 1px solid transparent;
        line-height: 1.2;
    }
}

@media (prefers-reduced-motion: reduce) {
    .util-coin__inner,
    .util-hex-line,
    .util-iching-bento.is-sliding .util-iching-cards-stack {
        animation: none !important;
        transition-duration: 0.01ms !important;
        opacity: 1 !important;
    }
}
```

#### \_util-numerology.scss (420 dòng)

```scss
// scss/pages/utilities/_util-numerology.scss
// Mục 8: Thần Số Học Pythagoras (Hero kèm Thẻ bài 2:3, Chu kỳ, Biểu đồ 3x3, Lịch tháng & Kho 60 lá)
@use "../../abstracts" as abs;

.util-num-hero {
    @extend %bentoSubCard;
    @extend %flexColumn;
    justify-content: space-between;
    height: 100%;
    gap: 1.8rem;
    padding: 2.2rem;
    border-width: 1.5px;
    border-radius: 2.2rem;

    @include abs.screen(sm) {
        padding: 1.6rem;
    }

    &__showcase {
        display: grid;
        grid-template-columns: 15.6rem minmax(0, 1fr);
        align-items: start;
        gap: 1.8rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
            justify-items: center;
        }
    }

    &__card-poster {
        position: relative;
        width: 100%;
        max-width: 18rem;
        aspect-ratio: 2 / 3;
        border-radius: 1.6rem;
        overflow: hidden;
        background-color: var(--body-bg);
        border: 2px solid var(--primary-color);
        box-shadow: 0 1rem 2.4rem var(--shadow-color);
        @extend %transInteractive;

        img {
            @extend %imgCover;
            display: block;
            transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }

        &:hover,
        &:focus-visible {
            transform: translateY(-3px);

            img {
                transform: scale(1.04);
            }
        }
    }

    &__card-badge {
        @extend %pillBadge;
        position: absolute;
        top: 0.8rem;
        left: 0.8rem;
        min-width: 3.4rem;
        height: 2.8rem;
        padding: 0 0.9rem;
        background-color: rgba(15, 23, 42, 0.84);
        border: 1px solid rgba(255, 255, 255, 0.28);
        color: #ffffff;
        font-size: 1.25rem;
        font-variant-numeric: tabular-nums;
        backdrop-filter: blur(6px);
    }

    &__main {
        @extend %flexColumn;
        gap: 0.85rem;
        min-width: 0;
        width: 100%;
    }

    &__eyebrow {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__title {
        font-size: 2.1rem;
        font-weight: 800;
        line-height: 1.25;
        color: var(--text-color);
    }

    &__pills {
        @extend %flexWrapGap;
        gap: 0.6rem;
    }

    &__pill {
        @extend %pillBadge;
        padding: 0.3rem 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.18rem;
        font-weight: 700;
        color: var(--text-color);

        &--accent {
            background-color: var(--primary-soft-bg, var(--body-bg));
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__desc {
        font-size: 1.4rem;
        line-height: 1.6;
        color: var(--text-color);
    }

    &__actions {
        @extend %flexWrapGap;
        gap: 0.8rem;
        margin-top: 0.2rem;
    }
}

.util-num-Cycles-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.util-num-cycle-box {
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    gap: 0.25rem;
    padding: 1.3rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 1.4rem;
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-2px);
    }

    span:first-child {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    strong {
        font-size: 2rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    small {
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--text-color);
    }
}

.util-birth-chart-box {
    @extend %bentoSubCard;
    @extend %flexColumn;
    justify-content: space-between;
    height: 100%;
    gap: 1.2rem;
    padding: 2.2rem;
    border-width: 1.5px;
    border-radius: 2.2rem;

    &__note {
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--primary-color);
    }
}

.util-pythagoras-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.8rem;
}

.util-pythagoras-cell {
    @extend %flexColumnCenterAll;
    position: relative;
    overflow: visible;
    min-height: 7.4rem;
    padding: 0.8rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 1.4rem;
    cursor: pointer;
    @extend %transInteractive;

    &.has-val {
        border-color: var(--primary-color);
        background-color: var(--primary-soft-bg);
    }

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-2px);
    }

    small {
        font-size: 1.05rem;
        color: var(--text-muted);
    }

    strong {
        font-size: 2rem;
        font-weight: 800;
        color: var(--primary-color);
        letter-spacing: 0.08em;
    }
}

// ==========================================================================
// LỊCH NĂNG LƯỢNG THẦN SỐ HỌC THEO THÁNG
// ==========================================================================
.util-num-month-grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 0.8rem;
}

.util-num-day-cell {
    @extend %bentoSubCard;
    @extend %flexColumnCenterAll;
    gap: 0.3rem;
    min-height: 7.4rem;
    padding: 0.8rem;
    border-width: 1.5px;
    border-radius: 1.4rem;
    @extend %transInteractive;

    small {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    strong {
        font-size: 2.2rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    &.is-muted {
        opacity: 0.35;
    }

    &:hover,
    &:focus-visible,
    &.is-active {
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: #ffffff;

        small,
        strong {
            color: #ffffff;
        }
    }
}

// ==========================================================================
// KHO TRA CỨU 60 LÁ BÀI THẦN SỐ HỌC
// ==========================================================================
.util-num-catalog {
    @extend %flexColumn;
    gap: 1.6rem;
    padding-top: 2rem;
    border-top: 1px dashed var(--border-color);

    &__tools {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.2rem;
    }
}

.util-num-filters {
    @extend %flexWrapGap;
    gap: 0.7rem;
}

.util-num-filter-btn {
    @extend %filterChip;
}

.util-num-catalog-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.6rem;

    @include abs.screen(xl) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1rem;
    }
}

.util-num-card {
    @extend %flexColumn;
    gap: 1rem;
    padding: 1rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 2rem;
    text-align: left;
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible,
    &.is-current-highlight {
        border-color: var(--primary-color);
        transform: translateY(-4px);
        box-shadow: 0 1.2rem 2.6rem var(--shadow-color);
    }

    &.is-current-highlight {
        border-width: 2px;
        background-color: var(--primary-soft-bg, var(--body-bg));
    }

    &__thumb {
        width: 100%;
        aspect-ratio: 2 / 3;
        border-radius: 1.2rem;
        overflow: hidden;
        border: 1px solid var(--border-color);
        background-color: var(--bg-surface);

        img {
            @extend %imgCover;
            display: block;
            transition: transform 0.35s ease;
        }
    }

    &:hover &__thumb img {
        transform: scale(1.02);
    }

    &__body {
        @extend %flexColumn;
        gap: 0.45rem;
        padding: 0.2rem 0.4rem 0.4rem;
    }

    &__meta {
        @extend %flexBetween;
        align-items: center;
        gap: 0.6rem;
    }

    &__num {
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
    }

    &__group-tag {
        @extend %pillBadge;
        padding: 0.22rem 0.85rem;
        font-size: 1.1rem;
        color: #ffffff;

        &[data-group-code="life_path"] {
            background-color: #059669;
        }
        &[data-group-code="master"] {
            background-color: #d97706;
        }
        &[data-group-code="karmic_debt"] {
            background-color: #b91c1c;
        }
        &[data-group-code="compound"] {
            background-color: #4f46e5;
        }
    }

    &__title {
        font-size: 1.6rem;
        font-weight: 800;
        line-height: 1.25;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__sub {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--text-muted);
        @extend %textEllipsis;
    }
}
```

#### \_util-tarot.scss (370 dòng)

```scss
// scss/pages/utilities/_util-tarot.scss
// Mục 4.2: Tarot 78 Lá (Quạt 9/7 lá, Lật 3D, Bảng luận giải liền mạch)
@use "../../abstracts" as abs;

.util-tarot-bento {
    grid-template-columns: minmax(0, 4.2fr) minmax(0, 7.8fr);

    @include abs.screen(xl) {
        grid-template-columns: minmax(0, 4.4fr) minmax(0, 7.6fr);
        align-items: start;
    }

    @include abs.screen(lg) {
        grid-template-columns: 1fr;
    }

    &.is-sliding .util-iching-cards-stack {
        animation: tarotResultSlideIn 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }
}

.util-tr-deck-bar {
    @extend %bentoSubCard;
    @extend %flexColumnCenterAll;
    gap: 1.6rem;
    padding: 2rem;
    border-width: 1.5px;
    border-radius: 2.4rem;
    overflow: hidden;

    .util-ic-history {
        border-top: none;
        padding-top: 0;
        justify-content: center;
    }
}

.util-tarot-fan {
    @extend %flexCenter;
    height: 16rem;
    padding-top: 1.4rem;
    width: 100%;

    &[data-deck-state="shuffling"] .util-tarot-back {
        animation: tarotShufflePulse 0.42s ease-in-out;
    }
}

.util-tarot-back {
    --fan-angle: 0deg;
    --fan-y: 0px;
    --shuffle-dx: 0px;
    position: relative;
    width: 8.8rem;
    height: 13.2rem;
    margin-left: -3.2rem;
    border-radius: 1rem;
    overflow: hidden;
    border: 2px solid var(--border-color);
    background-color: #111827;
    box-shadow: 0 0.8rem 1.8rem var(--shadow-color);
    transform: translateY(var(--fan-y)) rotate(var(--fan-angle));
    transform-origin: bottom center;
    cursor: pointer;
    z-index: 1;
    @extend %flexItemFixed;
    transition:
        transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
        border-color 0.25s ease,
        box-shadow 0.25s ease;

    &:first-child {
        margin-left: 0;
    }

    &[data-fan-idx="0"] {
        --fan-angle: -20deg;
        --fan-y: 1.8rem;
        --shuffle-dx: 5rem;
    }
    &[data-fan-idx="1"] {
        --fan-angle: -15deg;
        --fan-y: 1rem;
        --shuffle-dx: 3.5rem;
    }
    &[data-fan-idx="2"] {
        --fan-angle: -10deg;
        --fan-y: 0.4rem;
        --shuffle-dx: 2rem;
    }
    &[data-fan-idx="3"] {
        --fan-angle: -5deg;
        --fan-y: 0.1rem;
        --shuffle-dx: 1rem;
    }
    &[data-fan-idx="4"] {
        --fan-angle: 0deg;
        --fan-y: 0px;
        --shuffle-dx: 0px;
    }
    &[data-fan-idx="5"] {
        --fan-angle: 5deg;
        --fan-y: 0.1rem;
        --shuffle-dx: -1rem;
    }
    &[data-fan-idx="6"] {
        --fan-angle: 10deg;
        --fan-y: 0.4rem;
        --shuffle-dx: -2rem;
    }
    &[data-fan-idx="7"] {
        --fan-angle: 15deg;
        --fan-y: 1rem;
        --shuffle-dx: -3.5rem;
    }
    &[data-fan-idx="8"] {
        --fan-angle: 20deg;
        --fan-y: 1.8rem;
        --shuffle-dx: -5rem;
    }

    img {
        @extend %imgCover;
        display: block;
    }

    &:hover,
    &:focus-visible,
    &.is-picked {
        border-color: var(--primary-color);
        transform: translateY(calc(var(--fan-y) - 1.6rem)) rotate(var(--fan-angle)) scale(1.06);
        box-shadow: 0 1.4rem 2.6rem var(--shadow-color);
        z-index: 10;
    }

    @include abs.screen(sm) {
        width: 7rem;
        height: 10.5rem;
        margin-left: -2.8rem;

        &--edge {
            display: none;
        }
    }
}

.util-tarot-stage {
    position: relative;
    width: 100%;
    aspect-ratio: 2 / 3;
    perspective: 1200px;
    cursor: zoom-in;

    &__inner {
        position: relative;
        width: 100%;
        height: 100%;
        transform-style: preserve-3d;
        transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &[data-flipped="true"] &__inner {
        transform: rotateY(180deg);
    }

    &__face {
        @extend %absCover;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        border-radius: 1.4rem;
        overflow: hidden;
        border: 1.5px solid var(--border-color);
        box-shadow: 0 0.8rem 2rem var(--shadow-color);
        background-color: #111827;

        img {
            @extend %imgCover;
            display: block;
            transition: transform 0.45s ease;
        }

        &--back {
            transform: rotateY(0deg);
            z-index: 2;
        }

        &--front {
            transform: rotateY(180deg);
            z-index: 1;
        }
    }

    &[data-flipped="true"] &__face--back {
        z-index: 1;
    }

    &[data-flipped="true"] &__face--front {
        z-index: 3;
    }

    &[data-orientation="reversed"] &__face--front img {
        transform: rotate(180deg);
    }

    &:hover .util-ic-poster__zoom,
    &:focus-visible .util-ic-poster__zoom {
        opacity: 1;
        transform: translateY(0);
    }
}

.util-tr-orient-switch {
    @extend %bentoSubCard;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.45rem;
    padding: 0.4rem;
    border-width: 1.5px;
    border-radius: 1.2rem;

    &__btn {
        height: 3.4rem;
        border-radius: 0.85rem;
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--text-muted);
        @extend %transTheme;

        &:hover {
            color: var(--text-color);
        }

        &.is-active,
        &[aria-pressed="true"] {
            background-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.3rem 0.9rem var(--shadow-color);
        }
    }
}

.util-tr-reading-sheet {
    flex: 1;
    gap: 1.2rem;
    padding: 2rem 2.2rem;
}

.util-tr-title-block {
    @extend %flexColumn;
    gap: 0.2rem;
}

.util-tr-meta-pills {
    @extend %flexWrapGap;
    gap: 0.6rem;
}

.util-tr-pill {
    @extend %pillBadge;
    padding: 0.32rem 1.1rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    color: var(--text-color);

    &--elem {
        color: var(--primary-color);
        border-color: var(--primary-color);
        background-color: var(--primary-soft-bg, var(--bg-surface));
    }
}

.util-tr-en-sub {
    font-size: 1.35rem;
    font-weight: 700;
    color: var(--text-muted);
}

.util-tr-section-label {
    display: block;
    font-size: 1.15rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--primary-color);
    margin-bottom: 0.4rem;
}

.util-tr-message-callout {
    padding: 1.4rem 1.6rem;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1px solid var(--primary-color);
    border-left: 4px solid var(--primary-color);
    border-radius: 1.4rem;

    p {
        font-size: 1.5rem;
        font-weight: 600;
        line-height: 1.6;
        color: var(--text-color);
    }
}

.util-tr-aspects-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.2rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.util-tr-aspect-box {
    @extend %bentoSubCard;
    padding: 1.3rem 1.5rem;
    border-radius: 1.4rem;

    p {
        font-size: 1.38rem;
        line-height: 1.58;
        color: var(--text-color);
    }
}

.util-tr-secondary-grid {
    display: grid;
    grid-template-columns: 1.25fr 1fr;
    gap: 1.2rem;

    @include abs.screen(xl) {
        grid-template-columns: 1fr;
    }
}

.util-tr-flip-link {
    font-size: 1.2rem;
    font-weight: 800;
    color: var(--primary-color);
    cursor: pointer;

    &:hover {
        text-decoration: underline;
    }
}

.util-tr-alt-kws {
    @extend %flexWrapGap;
    gap: 0.5rem;
    margin-top: 0.2rem;

    span {
        @extend %pillBadge;
        padding: 0.2rem 0.8rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.12rem;
        font-weight: 700;
        color: var(--text-muted);
    }
}

@media (prefers-reduced-motion: reduce) {
    .util-tarot-back,
    .util-tarot-stage__inner,
    .util-tarot-bento.is-sliding .util-iching-cards-stack {
        animation: none !important;
        transition-duration: 0.01ms !important;
        opacity: 1 !important;
    }
}
```
