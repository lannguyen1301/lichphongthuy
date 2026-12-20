# \_util-base.scss & util-iching.scss

## \_util-base.scss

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
        position: relative;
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

        // Khi có viên thuốc trượt trên desktop, tab active nhường nền cho indicator trượt phía dưới
        &.has-indicator {
            .util-primary-nav__link.is-active,
            .util-primary-nav__link[aria-current="page"] {
                background-color: transparent;
                border-color: transparent;
                box-shadow: none;
            }
        }
    }

    &__indicator {
        position: absolute;
        top: 0.3rem;
        left: 0;
        height: 4.8rem;
        border-radius: 1.5rem;
        background-color: var(--primary-color);
        box-shadow: 0 0.6rem 1.6rem var(--shadow-color);
        pointer-events: none;
        z-index: 1;
        opacity: 0;
        will-change: transform, width;
        transition:
            transform 0.38s cubic-bezier(0.22, 1, 0.36, 1),
            width 0.38s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.2s ease;

        &.is-ready {
            opacity: 1;
        }

        &.is-instant {
            transition: none !important;
        }

        @include abs.screen(md) {
            display: none;
        }
    }

    &__item {
        @extend %flexItemFixed;
        position: relative;
        z-index: 2;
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

        &__list.has-indicator {
            .util-primary-nav__link.is-active,
            .util-primary-nav__link[aria-current="page"] {
                background-color: var(--primary-color);
                border-color: var(--primary-color);
                box-shadow: 0 0.6rem 1.6rem var(--shadow-color);
            }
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
    width: 1.65rem;
    height: 1.65rem;
    vertical-align: middle;
    @extend %flexItemFixed;
    background-color: currentColor;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
    -webkit-mask-size: contain;
    mask-size: contain;

    &--sm {
        width: 1.4rem;
        height: 1.4rem;
    }

    &--lg {
        width: 1.9rem;
        height: 1.9rem;
    }

    &--search {
        -webkit-mask-image: url("../icons/search.svg");
        mask-image: url("../icons/search.svg");
    }

    &--sparkle {
        -webkit-mask-image: url("../icons/sparkle.svg");
        mask-image: url("../icons/sparkle.svg");
    }

    &--rotate-ccw {
        -webkit-mask-image: url("../icons/rotate-ccw.svg");
        mask-image: url("../icons/rotate-ccw.svg");
    }

    &--arrow-right {
        -webkit-mask-image: url("../icons/arrow-right.svg");
        mask-image: url("../icons/arrow-right.svg");
    }

    &--arrow-left {
        -webkit-mask-image: url("../icons/arrow-left.svg");
        mask-image: url("../icons/arrow-left.svg");
    }

    &--arrow-down {
        -webkit-mask-image: url("../icons/arrow-down.svg");
        mask-image: url("../icons/arrow-down.svg");
    }

    &--arrow-up-right {
        -webkit-mask-image: url("../icons/arrow-up-right.svg");
        mask-image: url("../icons/arrow-up-right.svg");
    }

    &--shuffle {
        -webkit-mask-image: url("../icons/shuffle.svg");
        mask-image: url("../icons/shuffle.svg");
    }

    &--check-circle {
        -webkit-mask-image: url("../icons/check-circle.svg");
        mask-image: url("../icons/check-circle.svg");
    }

    &--alert-triangle {
        -webkit-mask-image: url("../icons/alert-triangle.svg");
        mask-image: url("../icons/alert-triangle.svg");
    }

    &--play {
        -webkit-mask-image: url("../icons/play.svg");
        mask-image: url("../icons/play.svg");
    }

    &--pause {
        -webkit-mask-image: url("../icons/pause.svg");
        mask-image: url("../icons/pause.svg");
    }

    &--flag {
        -webkit-mask-image: url("../icons/flag.svg");
        mask-image: url("../icons/flag.svg");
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

    &--outline &__icon {
        filter: var(--icon-filter);
    }

    &--outline:hover:not(:disabled) &__icon,
    &--outline:focus-visible:not(:disabled) &__icon {
        filter: var(--zodiac-filter);
    }

    &.is-copied {
        background-color: var(--status-good-bg, var(--primary-soft-bg));
        border-color: var(--status-good-border, var(--primary-color));
        color: var(--status-good-text, var(--primary-color));
        animation: utilPopConfirm 0.28s ease;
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

.util-ico--trend-down {
    transform: rotate(90deg);
}

// Thanh cuộn mảnh bo tròn không cắt góc Modal + ghim Header khi cuộn
#util-detail-modal .day-term-modal__dialog {
    scrollbar-width: thin;
    scrollbar-color: color-mix(in srgb, var(--primary-color) 48%, transparent) transparent;
    overscroll-behavior: contain;

    &::-webkit-scrollbar {
        width: 1.2rem;
    }

    &::-webkit-scrollbar-track {
        background: transparent;
        margin: 1.6rem 0;
    }

    &::-webkit-scrollbar-thumb {
        background-color: color-mix(in srgb, var(--primary-color) 45%, var(--border-color));
        border: 3px solid transparent;
        background-clip: content-box;
        border-radius: 99.9rem;

        &:hover {
            background-color: var(--primary-color);
        }
    }

    .day-term-modal__header {
        position: sticky;
        top: 0;
        z-index: 6;
    }
}

.util-cd-history-tile__replay {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
}
```

## util-iching.scss

```scss
// scss/pages/utilities/_util-iching.scss
// Mục 4.1: Kinh Dịch 64 Quẻ (3 Xu SVG 3D, Đồ hình 6 Hào + Hào Động/Quẻ Biến, Lưới 4 cột Variant 2B)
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
// KINH DỊCH 64 QUẺ: 3 ĐỒNG XU + ĐỒ HÌNH 6 HÀO + HÀO ĐỘNG / QUẺ BIẾN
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
    gap: 1rem;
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
    grid-template-columns: 2.6rem minmax(0, 1fr) auto;
    align-items: center;
    gap: 0.8rem;

    &__num,
    &__type {
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--text-muted);
        white-space: nowrap;
    }

    &__type {
        @extend %inlineFlexCenter;
        justify-content: flex-end;
        gap: 0.45rem;
        color: var(--primary-color);
    }

    &__dot {
        width: 0.65rem;
        height: 0.65rem;
        border-radius: 50%;
        background-color: var(--ic-accent, var(--primary-color));
        animation: utilHolidayDotPulse 1.8s ease-out infinite;
    }

    &.is-moving {
        .util-ic-hao-row__num,
        .util-ic-hao-row__type {
            color: var(--ic-accent, var(--primary-color));
        }

        .util-hex-line span {
            background-color: var(--ic-accent, var(--primary-color));
            box-shadow: 0 0 0.8rem color-mix(in srgb, var(--ic-accent, var(--primary-color)) 45%, transparent);
        }
    }
}

.util-ic-changed-bar {
    @extend %flexBetween;
    flex-wrap: wrap;
    gap: 0.6rem;
    padding-top: 0.4rem;

    &[hidden] {
        display: none;
    }

    &__meta,
    &__note {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &__btn {
        @extend %inlineFlexCenter;
        gap: 0.45rem;
        padding: 0.35rem 1rem;
        border-radius: 99.9rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1px solid var(--primary-color);
        color: var(--primary-color);
        font-size: 1.18rem;
        font-weight: 800;
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            color: #ffffff;
            transform: translateY(-1px);
        }

        &--back {
            background-color: var(--bg-surface);
            border-color: var(--border-color);
            color: var(--text-color);

            &:hover,
            &:focus-visible {
                border-color: var(--primary-color);
                background-color: var(--primary-color);
                color: #ffffff;
            }
        }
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

// Trạng thái trống full bề ngang lưới 4 cột (dùng chung Kinh Dịch, Tarot, Thần Số Học)
.util-catalog-empty {
    grid-column: 1 / -1;
    @extend %flexColumnCenterAll;
    gap: 1.2rem;
    padding: 3.6rem 2rem;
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

.util-hex-card,
.util-tr-card {
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    gap: 1rem;
    padding: 1rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 2rem;
    text-align: left;
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible {
        z-index: 25;
    }

    &.has-bento-tooltip--delayed {
        .bento-tooltip {
            transition-delay: 0s;
        }

        &:hover .bento-tooltip,
        &:focus-visible .bento-tooltip {
            transition-delay: 0.18s;
        }
    }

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
    .util-ic-hao-row__dot,
    .util-iching-bento.is-sliding .util-iching-cards-stack {
        animation: none !important;
        transition-duration: 0.01ms !important;
        opacity: 1 !important;
    }
}
```
