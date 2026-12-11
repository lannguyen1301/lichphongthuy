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
