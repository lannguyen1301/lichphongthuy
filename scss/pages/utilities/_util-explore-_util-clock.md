# \_util-explore.scss & \_clock.scss

## \_util-explore.scss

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

// ==========================================================================
// 5. BENTO TAB 5 (NỔI BẬT 2 CỘT), TOOLTIP Z-INDEX, TAB 9 & TAB 10 ANIMATIONS
// ==========================================================================
.util-history-card--featured {
    grid-column: span 2;

    .util-history-card__title {
        font-size: 2.3rem;
    }

    .util-history-card__date-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
    }

    @include abs.screen(sm) {
        grid-column: auto;
    }
}

.util-history-card:hover,
.util-history-card:focus-visible,
.util-bio-stat-card:hover,
.util-bio-stat-card:focus-visible,
.util-bento-item:hover,
.util-bento-item:focus-visible {
    z-index: 25;
}

.util-bio-inline-label {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    margin-right: 0.35rem;

    &--good {
        color: #059669;
    }

    &--warn {
        color: #b45309;
    }
}

.util-bio-stat-card.is-critical {
    animation: utilBioCriticalPulse 2.2s ease-in-out infinite;
}

.util-bio-meter__fill--sheen {
    position: relative;
    overflow: hidden;
    transition: width 0.42s cubic-bezier(0.22, 1, 0.36, 1);

    &::after {
        content: "";
        position: absolute;
        inset: 0;
        width: 45%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent);
        animation: utilBarSheen 2.8s ease-in-out infinite;
    }
}

.util-fs-card[data-fs-anim="metal"]:hover .util-bento-item__icon-box img {
    animation: utilFsMetal 0.9s ease-in-out infinite;
}
.util-fs-card[data-fs-anim="fire"]:hover .util-bento-item__icon-box img {
    animation: utilFsFire 0.85s ease-in-out infinite;
}
.util-fs-card[data-fs-anim="wood"]:hover .util-bento-item__icon-box img {
    animation: utilFsWood 1.1s ease-in-out infinite;
}
.util-fs-card[data-fs-anim="water"]:hover .util-bento-item__icon-box img {
    animation: utilFsWater 1s ease-in-out infinite;
}
.util-fs-card[data-fs-anim="earth"]:hover .util-bento-item__icon-box img {
    animation: utilFsEarth 0.95s ease-in-out infinite;
}
.util-fs-card[data-fs-anim="sacred"]:hover .util-bento-item__icon-box img {
    animation: utilFsSacred 1.05s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
    .util-bio-chart-stage .util-bio-wave-path,
    .util-bio-stat-card.is-critical,
    .util-bio-meter__fill--sheen::after,
    .util-fs-card:hover .util-bento-item__icon-box img {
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

## \_clock.scss

```scss
// scss/pages/_clock.scss
@use "../abstracts" as abs;

.clock-page {
    padding-bottom: abs.$gap-section-default;

    &__sr-only {
        @extend %srOnly;
    }

    &__wrapper {
        @extend %flexColumn;
        gap: 2.4rem;
    }

    &__mid-row {
        --grid-gutter-y: 2.4rem;
        align-items: stretch;
    }
}
```
