```scss
// scss/layout/_footer.scss
@use "../abstracts" as abs;

.footer {
    margin-top: 0;
    padding-bottom: 4rem;
    color: var(--text-color);

    // ==========================================================================
    // TẦNG 1: THANH TIỆN ÍCH 12 CỘT (BẢN TIN + CHỌN NHANH 5 BẢN MỆNH)
    // ==========================================================================
    &__top-tier {
        display: grid;
        grid-template-columns: 1.15fr 1fr;
        gap: 2rem;
        margin-bottom: 2.4rem;

        @include abs.screen(lg) {
            grid-template-columns: 1fr;
            gap: 1.6rem;
        }
    }

    &__top-box {
        @extend %bentoCard;
        @extend %flexColumn;
        justify-content: space-between;
        gap: 1.4rem;
        padding: 2.4rem 2.8rem;

        @include abs.screen(md) {
            padding: 2rem;
            border-radius: 1.8rem;
        }
    }

    &__top-head {
        .footer__heading {
            margin-bottom: 0.4rem;
        }

        .footer__sub-desc {
            margin-bottom: 0;
        }
    }

    &__elements-list {
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 0.8rem;

        @include abs.screen(sm) {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }
    }

    &__element-dot {
        @extend %flexColumnCenterAll;
        gap: 0.55rem;
        min-height: 6.8rem;
        padding: 0.9rem 0.6rem;
        border-radius: 1.4rem;
        font-size: 1.3rem;
        font-weight: 700;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        color: var(--text-color);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            color: var(--primary-color);
            transform: translateY(-2px);

            .footer__element-icon {
                filter: var(--zodiac-filter);
            }
        }

        &.is-active,
        &[aria-pressed="true"] {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.6rem 1.4rem var(--shadow-color);

            .footer__element-icon {
                filter: brightness(0) invert(1);
            }
        }
    }

    &__element-icon {
        width: 2.2rem;
        height: 2.2rem;
        object-fit: contain;
        filter: var(--icon-filter);
        transition: filter 0.2s ease;
        @extend %flexItemFixed;
    }

    // ==========================================================================
    // TẦNG 2: BENTO CHÍNH TỶ LỆ 4 - 8 (THƯƠNG HIỆU & SITEMAP 3 CỘT)
    // ==========================================================================
    &__bento-row {
        --grid-gutter-y: 2.4rem;
        align-items: stretch;
    }

    &__card {
        @extend %bentoCard;
        @extend %flexColumn;
        justify-content: space-between;
        height: 100%;
        padding: 2.8rem;

        @include abs.screen(md) {
            padding: 2rem;
            border-radius: 1.8rem;
        }

        &--brand {
            gap: 2rem;
        }

        &--links {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 2.4rem;
            align-content: start;

            @include abs.screen(md) {
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 2rem;
            }

            @include abs.screen(sm) {
                grid-template-columns: 1fr;
            }
        }
    }

    &__brand-top,
    &__brand-bottom {
        @extend %flexColumn;
        gap: 1.4rem;
    }

    &__logo-link {
        @extend %inlineFlexCenter;
        width: fit-content;
        gap: 1rem;
        font-size: 1.9rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__logo-img {
        height: 3.8rem;
        width: auto;
        @extend %imgResponsive;
    }

    &__desc,
    &__sub-desc {
        font-size: 1.4rem;
        line-height: 1.6;
        color: var(--text-muted);
    }

    &__converter-btn {
        width: 100%;
        height: 4.4rem;
        padding: 0 1.6rem;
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
    }

    &__contact {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
        font-style: normal;
        font-size: 1.3rem;
        color: var(--text-muted);
        padding-top: 1.4rem;
        border-top: 1px dashed var(--border-color);

        &-item {
            @extend %flexItemCenter;
            gap: 0.6rem;
        }

        &-icon {
            width: 1.7rem;
            height: 1.7rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
            @extend %flexItemFixed;
        }

        &-link {
            font-weight: 700;
            color: var(--primary-color);

            &:hover {
                text-decoration: underline;
            }
        }
    }

    &__social {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
        padding-top: 1.2rem;
        border-top: 1px dashed var(--border-color);

        &-label {
            font-size: 1.3rem;
            color: var(--text-muted);
        }

        &-list {
            @extend %flexItemCenter;
            gap: 0.8rem;
        }

        &-link {
            @extend %inlineFlexCenter;
            width: 3.6rem;
            height: 3.6rem;
            border-radius: 1rem;
            background-color: var(--bg-surface);
            border: 1px solid var(--border-color);
            color: var(--text-color);
            @extend %transInteractive;

            &:hover,
            &:focus-visible {
                background-color: var(--primary-color);
                border-color: var(--primary-color);
                color: #ffffff;
                transform: translateY(-2px);
            }
        }
    }

    // ==========================================================================
    // SITEMAP 3 CỘT & FORM EMAIL
    // ==========================================================================
    &__heading {
        font-size: 1.6rem;
        font-weight: 800;
        color: var(--text-color);
        margin-bottom: 1.4rem;
    }

    &__nav .footer__heading {
        position: relative;
        padding-bottom: 0.9rem;
        margin-bottom: 1.4rem;
        border-bottom: 1px dashed var(--border-color);

        &::after {
            content: "";
            position: absolute;
            left: 0;
            bottom: -1px;
            width: 3.2rem;
            height: 0.25rem;
            border-radius: 99.9rem;
            background-color: var(--primary-color);
        }
    }

    &__list {
        @extend %flexColumn;
        gap: 1.05rem;
    }

    &__link {
        display: inline-block;
        font-size: 1.4rem;
        font-weight: 500;
        color: var(--text-muted);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            color: var(--primary-color);
            transform: translateX(0.3rem);
        }
    }

    &__sr-only {
        @extend %srOnly;
    }

    &__input-group {
        @extend %flexItemCenter;
        gap: 0.8rem;
        padding: 0.5rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 1.4rem;
        @extend %transTheme;

        &:focus-within {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            box-shadow: 0 0 0 3px var(--primary-soft-bg);
        }

        @include abs.screen(sm) {
            flex-direction: column;
            align-items: stretch;
            padding: 0.8rem;
        }
    }

    &__input {
        @extend %flexItemFluid;
        min-height: 3.8rem;
        padding: 0 1.2rem;
        font-size: 1.4rem;
        font-weight: 600;
        color: var(--text-color);
    }

    &__submit-btn {
        height: 4rem;
        padding: 0 2rem;
        background-color: var(--primary-color);
        color: #ffffff;
        border-radius: 1.1rem;
        font-size: 1.4rem;
        font-weight: 700;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-hover);
            transform: translateY(-1px);
        }
    }

    &__feedback {
        margin-top: 0.8rem;
        font-size: 1.3rem;
        font-weight: 700;

        &--success {
            color: var(--color-success);
        }

        &--error {
            color: var(--color-danger);
        }
    }

    // ==========================================================================
    // THANH BENTO BAR DƯỚI CÙNG
    // ==========================================================================
    &__bottom-bar {
        @extend %bentoCard;
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.6rem;
        margin-top: 2.4rem;
        padding: 1.6rem 2.4rem;
        border-radius: 2rem;

        @include abs.screen(sm) {
            padding: 1.4rem 1.6rem;
            border-radius: 1.6rem;
        }
    }

    &__copyright {
        font-size: 1.3rem;
        line-height: 1.5;
        color: var(--text-muted);
    }

    &__top-btn {
        @extend %inlineFlexCenter;
        gap: 0.6rem;
        padding: 0.8rem 1.4rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-2px);
        }
    }
}
```
