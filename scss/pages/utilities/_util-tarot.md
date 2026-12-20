```scss
// scss/pages/utilities/_util-tarot.scss
// Mục 4.2: Tarot 78 Lá (Quạt 9 lá tráo 3 pha tách Tráo/Rút, Lật 3D, Gạt chiều trượt mượt, 2x2 Khía cạnh + 4 Thông số)
@use "../../abstracts" as abs;

.util-tarot-bento {
    grid-template-columns: minmax(0, 4.2fr) minmax(0, 7.8fr);

    &[data-element="fire"] {
        --tr-accent: #ef4444;
    }
    &[data-element="water"] {
        --tr-accent: #3b82f6;
    }
    &[data-element="air"] {
        --tr-accent: #8b5cf6;
    }
    &[data-element="earth"] {
        --tr-accent: #10b981;
    }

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
    gap: 1.4rem;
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

.util-tr-deck-status {
    font-size: 1.32rem;
    font-weight: 700;
    color: var(--text-muted);
    text-align: center;
    line-height: 1.45;
}

.util-tr-history-chip {
    @extend %inlineFlexCenter;
    gap: 0.5rem;
}

.util-tarot-fan {
    --fan-step: 5.6rem;
    --cut-dx: 5.4rem;
    @extend %flexCenter;
    position: relative;
    height: 17.6rem;
    padding: 1.8rem 0 1.2rem;
    width: 100%;

    &::before {
        content: "";
        position: absolute;
        width: 28rem;
        height: 12rem;
        border-radius: 50%;
        background: radial-gradient(
            circle,
            color-mix(in srgb, var(--primary-color) 32%, transparent) 0%,
            transparent 72%
        );
        opacity: 0;
        pointer-events: none;
        z-index: 0;
    }

    &[data-deck-state="ready"]::before {
        animation: tarotFanReadyGlow 0.85s ease-out forwards;
    }

    &[data-deck-state="shuffling"] {
        .util-tarot-back {
            pointer-events: none;
            will-change: transform;
            animation-duration: 1.05s;
            animation-timing-function: cubic-bezier(0.42, 0, 0.2, 1);
            animation-fill-mode: both;
            animation-delay: calc(var(--card-i, 0) * 10ms);

            &:nth-child(odd) {
                animation-name: tarotShuffleEven;
            }

            &:nth-child(even) {
                animation-name: tarotShuffleOdd;
            }
        }
    }

    @include abs.screen(sm) {
        --fan-step: 4.2rem;
        --cut-dx: 3.8rem;
        height: 14.6rem;
    }
}

.util-tarot-back {
    --card-i: 4;
    --fan-angle: 0deg;
    --fan-y: 0px;
    --stack-x: calc((4 - var(--card-i)) * var(--fan-step));
    position: relative;
    width: 8.8rem;
    height: 13.2rem;
    margin-left: -3.2rem;
    border-radius: 1rem;
    overflow: hidden;
    border: 2px solid var(--border-color);
    background-color: #111827;
    box-shadow: 0 0.8rem 1.8rem var(--shadow-color);
    transform: translate3d(0, var(--fan-y), 0) rotate(var(--fan-angle));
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
        --card-i: 0;
        --fan-angle: -20deg;
        --fan-y: 1.8rem;
    }
    &[data-fan-idx="1"] {
        --card-i: 1;
        --fan-angle: -15deg;
        --fan-y: 1rem;
    }
    &[data-fan-idx="2"] {
        --card-i: 2;
        --fan-angle: -10deg;
        --fan-y: 0.4rem;
    }
    &[data-fan-idx="3"] {
        --card-i: 3;
        --fan-angle: -5deg;
        --fan-y: 0.1rem;
    }
    &[data-fan-idx="4"] {
        --card-i: 4;
        --fan-angle: 0deg;
        --fan-y: 0px;
    }
    &[data-fan-idx="5"] {
        --card-i: 5;
        --fan-angle: 5deg;
        --fan-y: 0.1rem;
    }
    &[data-fan-idx="6"] {
        --card-i: 6;
        --fan-angle: 10deg;
        --fan-y: 0.4rem;
    }
    &[data-fan-idx="7"] {
        --card-i: 7;
        --fan-angle: 15deg;
        --fan-y: 1rem;
    }
    &[data-fan-idx="8"] {
        --card-i: 8;
        --fan-angle: 20deg;
        --fan-y: 1.8rem;
    }

    img {
        @extend %imgCover;
        display: block;
    }

    &:hover,
    &:focus-visible,
    &.is-picked {
        border-color: var(--primary-color);
        transform: translate3d(0, calc(var(--fan-y) - 1.7rem), 0) rotate(var(--fan-angle)) scale(1.06);
        box-shadow: 0 1.4rem 2.6rem var(--shadow-color);
        z-index: 10;
    }

    &.is-picked {
        box-shadow:
            0 1.4rem 2.6rem var(--shadow-color),
            0 0 0 2px color-mix(in srgb, var(--primary-color) 45%, transparent);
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
    border-radius: 1.4rem;

    &:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 4px;
    }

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
        border-color: color-mix(in srgb, var(--tr-accent, var(--primary-color)) 55%, var(--border-color));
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

// Thanh chuyển Chiều Xuôi / Chiều Ngược trượt mượt như Segmented Control
.util-tr-orient-switch {
    @extend %bentoSubCard;
    position: relative;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.45rem;
    padding: 0.4rem;
    border-width: 1.5px;
    border-radius: 1.2rem;

    &::before {
        content: "";
        position: absolute;
        top: 0.4rem;
        bottom: 0.4rem;
        left: 0.4rem;
        width: calc(50% - 0.625rem);
        border-radius: 0.85rem;
        background-color: var(--primary-color);
        box-shadow: 0 0.3rem 0.9rem var(--shadow-color);
        transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        z-index: 1;
    }

    &[data-active-orient="reversed"]::before {
        transform: translateX(calc(100% + 0.45rem));
    }

    &__btn {
        @extend %inlineFlexCenter;
        position: relative;
        z-index: 2;
        gap: 0.55rem;
        height: 3.6rem;
        border-radius: 0.85rem;
        background-color: transparent;
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
        cursor: pointer;
        transition: color 0.22s ease;

        &:hover {
            color: var(--text-color);
        }

        &.is-active,
        &[aria-pressed="true"] {
            color: #ffffff;
        }
    }
}

.util-tr-reading-sheet {
    flex: 1;
    justify-content: space-between;
    gap: 1.4rem;
    padding: 2rem 2.2rem;

    .util-iching-result__num {
        @extend %inlineFlexCenter;
        gap: 0.55rem;
    }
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
        color: var(--tr-accent, var(--primary-color));
        border-color: color-mix(in srgb, var(--tr-accent, var(--primary-color)) 55%, var(--border-color));
        background-color: color-mix(in srgb, var(--tr-accent, var(--primary-color)) 10%, var(--bg-surface));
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
    margin-bottom: 0.45rem;
}

.util-tr-message-callout {
    padding: 1.4rem 1.6rem;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1px solid color-mix(in srgb, var(--tr-accent, var(--primary-color)) 45%, var(--border-color));
    border-left: 4px solid var(--tr-accent, var(--primary-color));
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
    padding: 1.35rem 1.55rem;
    border-radius: 1.4rem;

    &--caution {
        border-color: color-mix(in srgb, var(--tr-accent, var(--primary-color)) 35%, var(--border-color));
    }

    p {
        font-size: 1.36rem;
        line-height: 1.58;
        color: var(--text-color);
    }
}

.util-tr-stats-strip {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1rem;
    margin-top: auto;
    padding-top: 0.4rem;

    @include abs.screen(xl) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.util-tr-stat-tile {
    @extend %flexColumn;
    gap: 0.3rem;
    padding: 1.15rem 1.35rem;
    background-color: var(--bg-surface);
    border: 1.5px solid var(--border-color);
    border-radius: 1.4rem;

    span {
        font-size: 1.12rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    strong {
        font-size: 1.36rem;
        font-weight: 800;
        line-height: 1.3;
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

.util-tr-inline-heading {
    @extend %inlineFlexCenter;
    gap: 0.55rem;
}

.util-tr-flip-link {
    @extend %inlineFlexCenter;
    gap: 0.45rem;
    font-size: 1.22rem;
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
    .util-tarot-fan::before,
    .util-tarot-back,
    .util-tarot-stage__inner,
    .util-tr-orient-switch::before,
    .util-tarot-bento.is-sliding .util-iching-cards-stack {
        animation: none !important;
        transition-duration: 0.01ms !important;
        opacity: 1 !important;
    }
}
```
