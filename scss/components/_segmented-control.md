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
