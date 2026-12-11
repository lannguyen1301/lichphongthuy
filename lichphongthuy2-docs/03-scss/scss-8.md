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
