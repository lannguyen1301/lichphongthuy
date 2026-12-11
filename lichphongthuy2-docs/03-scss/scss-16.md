### \_auth.scss (460 dòng)

```scss
// scss/pages/_auth.scss
// Dùng chung cho sign-in.html và sign-up.html
@use "../abstracts" as abs;

.auth-page {
    padding-bottom: abs.$gap-section-default;
}

.auth-bento {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
    align-items: start;
    gap: 2.4rem;

    @include abs.screen(lg) {
        grid-template-columns: 1fr;
        gap: 2rem;
    }
}

.auth-hero {
    position: relative;
    overflow: hidden;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 2.4rem;
    padding: 3.2rem;
    background-color: var(--primary-color);
    border: 1px solid var(--primary-hover);
    border-radius: 2.8rem;
    color: #ffffff;
    box-shadow: 0 1.2rem 3.2rem var(--shadow-color);
    @extend %transTheme;

    @include abs.screen(sm) {
        padding: 2.2rem 1.8rem;
        border-radius: 2rem;
        gap: 1.8rem;
    }

    &__top,
    &__perks,
    &__foot {
        position: relative;
        z-index: 2;
    }

    &__top {
        @extend %flexColumn;
        gap: 1.4rem;
    }

    &__badge {
        @extend %pillBadge;
        gap: 0.7rem;
        width: fit-content;
        padding: 0.45rem 1.3rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);

        .icon {
            width: 1.6rem;
            height: 1.6rem;
            filter: brightness(0) invert(1);
        }
    }

    &__title {
        font-size: clamp(2.6rem, 3.2vw, 3.6rem);
        font-weight: 800;
        line-height: 1.2;
        color: #ffffff;
    }

    &__desc {
        font-size: 1.45rem;
        line-height: 1.6;
        color: var(--hero-text-soft);
    }

    &__perks {
        @extend %flexColumn;
        gap: 1.2rem;
    }

    &__perk {
        display: flex;
        align-items: flex-start;
        gap: 1.2rem;
        padding: 1.4rem 1.6rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);
        border-radius: 1.8rem;

        strong {
            display: block;
            font-size: 1.45rem;
            font-weight: 800;
            color: #ffffff;
            margin-bottom: 0.2rem;
        }

        p {
            font-size: 1.3rem;
            line-height: 1.45;
            color: var(--hero-text-soft);
        }
    }

    &__perk-icon {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 3.4rem;
        height: 3.4rem;
        border-radius: 1rem;
        background-color: var(--hero-chip-bg);
        border: 1px solid var(--hero-border-color);
        font-size: 1.3rem;
        font-weight: 800;
        color: #ffffff;
    }

    &__foot {
        @extend %flexBetween;
        padding-top: 0.6rem;
    }

    &__back-link {
        @extend %inlineFlexCenter;
        gap: 0.8rem;
        height: 4.2rem;
        padding: 0 1.8rem;
        background-color: var(--hero-chip-bg);
        border: 1px solid var(--hero-border-color);
        border-radius: 99.9rem;
        font-size: 1.35rem;
        font-weight: 700;
        color: #ffffff;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: #ffffff;
            color: var(--primary-active);
            transform: translateY(-2px);
        }
    }

    &__watermark {
        @extend %bentoWatermark;
        right: -1.4rem;
        bottom: -1.4rem;
        width: 18rem;
        height: 18rem;
        opacity: 0.14;
        filter: var(--zodiac-filter-active);
        transform: none;
    }
}

.auth-card {
    @extend %bentoCard;
    @extend %flexColumn;
    justify-content: flex-start;
    gap: 2.2rem;
    padding: 3.2rem 3.4rem;
    border-radius: 2.8rem;
    box-shadow: 0 0.8rem 2.8rem var(--shadow-color);

    @include abs.screen(sm) {
        padding: 2.2rem 1.8rem;
        border-radius: 2rem;
        gap: 1.8rem;
    }

    &__head {
        @extend %flexColumn;
        gap: 0.6rem;
    }

    &__eyebrow {
        font-size: 1.25rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--primary-color);
    }

    &__title {
        font-size: clamp(2.3rem, 2.8vw, 2.9rem);
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);
    }

    &__sub {
        font-size: 1.4rem;
        color: var(--text-muted);
    }

    &__switch-link {
        font-weight: 800;
        color: var(--primary-color);

        &:hover {
            text-decoration: underline;
        }
    }
}

.auth-alert {
    padding: 1.2rem 1.6rem;
    border-radius: 1.4rem;
    font-size: 1.35rem;
    font-weight: 700;
    background-color: rgba(239, 68, 68, 0.1);
    border: 1px solid rgba(239, 68, 68, 0.35);
    color: var(--color-danger);

    &[data-type="success"] {
        background-color: rgba(34, 197, 94, 0.1);
        border-color: rgba(34, 197, 94, 0.35);
        color: var(--color-success);
    }
}

.auth-form {
    @extend %flexColumn;
    gap: 1.6rem;

    &__row-2 {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1.4rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__group {
        @extend %flexColumn;
        gap: 0.65rem;
        min-width: 0;
    }

    &__label-row {
        @extend %flexBetween;
        gap: 1rem;
    }

    &__label {
        font-size: 1.3rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__hint {
        font-size: 1.2rem;
        color: var(--text-muted);
    }

    &__forgot {
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--primary-color);

        &:hover {
            text-decoration: underline;
        }
    }

    &__input-wrap {
        position: relative;
        @extend %flexItemCenter;
    }

    &__input {
        @extend %bentoInput;
        height: 4.8rem;
        padding: 0 1.6rem;
        font-size: 1.45rem;
        font-weight: 600;

        &--password {
            padding-right: 4.8rem;
        }

        &[aria-invalid="true"] {
            border-color: var(--color-danger);
        }
    }

    &__select {
        appearance: auto;
        cursor: pointer;
        background-color: var(--body-bg);
    }

    &__eye-btn {
        position: absolute;
        right: 0.6rem;
        @extend %inlineFlexCenter;
        width: 3.6rem;
        height: 3.6rem;
        border-radius: 1rem;
        color: var(--text-muted);
        @extend %transTheme;

        &:hover,
        &[aria-pressed="true"] {
            background-color: var(--body-bg);
            color: var(--primary-color);
        }
    }

    &__error {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--color-danger);
    }

    &__options {
        @extend %flexColumn;
        gap: 0.5rem;
    }

    &__check {
        @extend %flexItemCenter;
        gap: 0.9rem;
        font-size: 1.35rem;
        color: var(--text-muted);
        cursor: pointer;

        input[type="checkbox"] {
            width: 1.8rem;
            height: 1.8rem;
            accent-color: var(--primary-color);
            @extend %flexItemFixed;
        }
    }

    &__submit {
        width: 100%;
        height: 4.8rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.5rem;
        font-weight: 800;
        border-radius: 1.4rem;
        box-shadow: 0 0.8rem 2rem var(--shadow-color);

        &:hover {
            background-color: var(--primary-hover);
            transform: translateY(-2px);
        }
    }

    &__demo-btn {
        width: 100%;
        height: 4.4rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1.5px dashed var(--primary-color);
        border-radius: 1.4rem;
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--primary-color);

        .icon {
            width: 1.8rem;
            height: 1.8rem;
            filter: var(--zodiac-filter);
        }

        &:hover {
            background-color: var(--primary-color);
            color: #ffffff;

            .icon {
                filter: brightness(0) invert(1);
            }
        }
    }
}

.auth-elements {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 0.8rem;

    @include abs.screen(sm) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    &__btn {
        @extend %flexColumnCenterAll;
        gap: 0.4rem;
        padding: 0.9rem 0.6rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 1.3rem;
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %transInteractive;

        img {
            width: 2.2rem;
            height: 2.2rem;
            object-fit: contain;
        }

        &:hover {
            border-color: var(--primary-color);
            transform: translateY(-2px);
        }

        &.is-active {
            background-color: var(--primary-soft-bg, var(--body-bg));
            border-color: var(--primary-color);
            color: var(--primary-color);
            box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        }
    }
}

.auth-strength {
    @extend %flexColumn;
    gap: 0.4rem;
    margin-top: 0.2rem;

    &__meter {
        width: 100%;
        height: 0.8rem;
        border-radius: 99.9rem;
        overflow: hidden;
        accent-color: var(--primary-color);

        &::-webkit-meter-bar {
            background: var(--bg-surface);
            border: 1px solid var(--border-color);
            border-radius: 99.9rem;
        }
        &::-webkit-meter-optimum-value {
            background: var(--color-success);
        }
        &::-webkit-meter-suboptimum-value {
            background: var(--color-warning);
        }
        &::-webkit-meter-even-less-good-value {
            background: var(--color-danger);
        }
    }

    &__label {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-muted);
    }
}
```

### \_year.scss (1154 dòng)

```scss
// scss/pages/_year.scss
@use "../abstracts" as abs;

.year-page {
    padding-bottom: abs.$gap-section-default;
}

.year-cal-app {
    @extend %flexColumn;
    gap: 2.2rem;

    // ==========================================================================
    // 1. THANH ĐIỀU KHIỂN NĂM & DROPDOWN CHỌN NĂM 1900 - 2100
    // ==========================================================================
    &__toolbar-card {
        position: relative;
        z-index: 35;
        overflow: visible;
        padding: 1.6rem 2.4rem;
    }

    &__toolbar {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: 1.6rem;

        @include abs.screen(md) {
            grid-template-columns: 1fr;
            justify-items: center;
            gap: 1.2rem;
        }
    }

    &__side {
        @extend %flexItemCenter;
        gap: 1rem;

        &--left {
            justify-self: start;
        }

        &--right {
            justify-self: end;
        }

        @include abs.screen(md) {
            justify-self: center;
        }
    }

    &__heading-group {
        @extend %flexColumnCenterAll;
        gap: 0.2rem;
        text-align: center;
    }

    &__heading {
        font-size: clamp(2.2rem, 2.6vw, 2.8rem);
        font-weight: 800;
        line-height: 1.15;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
    }

    &__sub-canchi {
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__dropdown {
        min-width: 12.8rem;

        .bento-picker__summary {
            width: 100%;
        }
    }

    // ==========================================================================
    // 2. TẦNG 3: LƯỚI 12 THÁNG (4 CỘT GỌN <-> 3 CỘT THEO 4 QUÝ)
    // ==========================================================================
    &__grid {
        @extend %gridCols4;
        gap: 2rem;

        @include abs.screen(xl) {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        @include abs.screen(lg) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &[data-layout="quarter"] &__grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));

        @include abs.screen(lg) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }

        .month-cal__quarter-tag {
            display: inline-flex;
        }
    }
}

// ==========================================================================
// 3. TẦNG 1: HERO TỔNG QUAN VẬN NIÊN (YEAR BENTO)
// ==========================================================================
.year-hero {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    gap: 2rem;
    align-items: stretch;

    @include abs.screen(lg) {
        grid-template-columns: 1fr;
    }

    &__primary {
        position: relative;
        overflow: hidden;
        @extend %flexColumn;
        justify-content: space-between;
        gap: 2rem;
        padding: 2.6rem 2.8rem;
        border-radius: 2.6rem;
        background-color: var(--primary-color);
        border: 1px solid var(--primary-hover);
        color: #ffffff;
        box-shadow: 0 1rem 2.8rem var(--shadow-color);
        @extend %transTheme;

        @include abs.screen(sm) {
            padding: 2rem;
            border-radius: 2rem;
        }
    }

    &__bg {
        position: absolute;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
        z-index: 0;
    }

    &__watermark {
        @extend %bentoWatermark;
        right: -1.4rem;
        bottom: -1.4rem;
        width: 18rem;
        height: 18rem;
        opacity: 0.14;
        filter: var(--zodiac-filter-active);
        transform: none;
    }

    &__top {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 1.6rem;
    }

    &__badges {
        @extend %flexWrapGap;
        gap: 0.8rem;
    }

    &__pill {
        @extend %pillBadge;
        padding: 0.35rem 1.25rem;
        background-color: #ffffff;
        color: var(--primary-active);
        font-size: 1.25rem;
        font-weight: 800;

        &--soft {
            background-color: var(--hero-box-bg);
            border: 1px solid var(--hero-border-color);
            color: #ffffff;
            font-weight: 700;
        }
    }

    &__title-wrap {
        @extend %flexItemCenter;
        gap: 1.8rem;

        @include abs.screen(sm) {
            gap: 1.2rem;
        }
    }

    &__zodiac-box {
        @extend %flexCenter;
        width: 7.4rem;
        height: 7.4rem;
        border-radius: 2rem;
        background-color: var(--hero-box-bg);
        border: 1.5px solid var(--hero-border-color);
        padding: 1.2rem;
        @extend %flexItemFixed;

        img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            filter: brightness(0) invert(1);
        }
    }

    &__eyebrow {
        font-size: 1.22rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--hero-text-soft);
    }

    &__canchi {
        font-size: clamp(2.6rem, 3.2vw, 3.6rem);
        font-weight: 800;
        line-height: 1.15;
        color: #ffffff;
        margin-top: 0.2rem;
    }

    &__napam {
        margin-top: 0.3rem;
        font-size: 1.45rem;
        font-weight: 600;
        color: var(--hero-text-soft);
    }

    &__meta-strip {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1rem;
        padding-top: 1.6rem;
        border-top: 1px solid var(--hero-border-color);

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__meta-item {
        @extend %flexColumn;
        gap: 0.2rem;
        padding: 1rem 1.2rem;
        border-radius: 1.4rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);

        span {
            font-size: 1.18rem;
            font-weight: 600;
            color: var(--hero-text-soft);
        }

        strong {
            font-size: 1.45rem;
            font-weight: 800;
            color: #ffffff;
            font-variant-numeric: tabular-nums;
        }
    }

    &__side {
        @extend %flexColumn;
        gap: 1.4rem;
    }

    &__stats-row {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1.2rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }
}

.year-stat-card {
    @extend %bentoCard;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 0.35rem;
    padding: 1.7rem 1.8rem;
    border-radius: 2rem;

    &__label {
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &__val {
        font-size: 2.8rem;
        font-weight: 800;
        line-height: 1.15;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;

        &--good {
            color: var(--primary-color);
        }
    }

    &__sub {
        font-size: 1.18rem;
        font-weight: 600;
        color: var(--text-muted);
    }
}

.year-personal-card {
    @extend %bentoCard;
    @extend %flexColumn;
    justify-content: space-between;
    flex: 1;
    gap: 1.1rem;
    padding: 2rem 2.2rem;
    border-radius: 2.2rem;

    &[data-verdict="good"] {
        border-color: color-mix(in srgb, var(--color-success) 45%, var(--border-color));
    }

    &[data-verdict="bad"] {
        border-color: color-mix(in srgb, var(--color-danger) 45%, var(--border-color));
    }

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__eyebrow {
        font-size: 1.22rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--primary-color);
    }

    &__badge {
        @extend %pillBadge;
        padding: 0.3rem 1.1rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__desc {
        font-size: 1.35rem;
        line-height: 1.55;
        color: var(--text-muted);
    }

    &__foot {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
    }

    &__tags {
        @extend %flexWrapGap;
        gap: 0.6rem;
    }

    &__tag {
        @extend %pillBadge;
        padding: 0.3rem 1rem;
        font-size: 1.18rem;
        font-weight: 700;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--text-color);

        &--good {
            background-color: color-mix(in srgb, var(--color-success) 12%, transparent);
            border-color: color-mix(in srgb, var(--color-success) 35%, transparent);
            color: var(--color-success);
        }

        &--warn {
            background-color: color-mix(in srgb, var(--color-danger) 12%, transparent);
            border-color: color-mix(in srgb, var(--color-danger) 35%, transparent);
            color: var(--color-danger);
        }
    }

    &__cta {
        font-size: 1.3rem;
        font-weight: 800;
        color: var(--primary-color);
        text-decoration: none;
        @extend %textNoWrap;

        &:hover {
            text-decoration: underline;
        }
    }
}

// ==========================================================================
// 4. TẦNG 2: THANH LỌC SPOTLIGHT & CHUYỂN LAYOUT 4 CỘT / 4 QUÝ
// ==========================================================================
.year-spotlight {
    @extend %flexBetween;
    flex-wrap: wrap;
    align-items: center;
    gap: 1.4rem;
    padding: 1.6rem 2.2rem;
    border-radius: 2.2rem;

    &__left {
        @extend %flexColumn;
        gap: 0.8rem;
        flex: 1;
        min-width: 0;
    }

    &__filters {
        @extend %flexWrapGap;
        gap: 0.75rem;
    }

    &__pill {
        @extend %pillBadge;
        gap: 0.65rem;
        height: 3.5rem;
        padding: 0 1.35rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.28rem;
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

            .year-dot {
                box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.75);
            }
        }
    }

    &__hint {
        font-size: 1.25rem;
        color: var(--text-muted);
    }

    &__layout-switch {
        @extend %flexItemFixed;
        min-width: 22rem;

        @include abs.screen(lg) {
            display: none;
        }
    }
}

.year-dot {
    display: inline-block;
    width: 0.75rem;
    height: 0.75rem;
    border-radius: 50%;
    @extend %flexItemFixed;

    &--good {
        background-color: #eab308;
    }

    &--bad {
        background-color: #6b7280;
    }

    &--holiday {
        background-color: #ef4444;
    }

    &--lunar {
        background-color: #8b5cf6;
    }

    &--term {
        background-color: #10b981;
    }

    &--weekend {
        background-color: #0ea5e9;
    }
}

// ==========================================================================
// 5. BIẾN THỂ THU GỌN .month-cal--mini (12 THẺ THÁNG SẠCH, KHÔNG Ô THỪA)
// ==========================================================================
.month-cal--mini {
    position: relative;
    overflow: visible;
    gap: 1.1rem;
    padding: 1.8rem 1.4rem;
    border-radius: 2rem;
    z-index: 1;
    transition:
        border-color 0.25s ease,
        box-shadow 0.25s ease;

    &:hover,
    &:focus-within {
        z-index: 25;
    }

    &.is-current-month {
        border: 1.5px solid color-mix(in srgb, var(--primary-color) 55%, var(--border-color));
        box-shadow: 0 0.8rem 2.2rem var(--shadow-color);
    }

    .month-cal__mini-head {
        @extend %flexBetween;
        align-items: flex-start;
        gap: 0.6rem;
        padding: 0 0.4rem 0.6rem;
        border-bottom: 1px dashed var(--border-color);
    }

    .month-cal__mini-title-link {
        @extend %flexColumn;
        gap: 0.15rem;
        text-decoration: none;
        text-align: left;

        &:hover .month-cal__mini-title {
            text-decoration: underline;
        }
    }

    .month-cal__mini-title {
        font-size: 1.65rem;
        font-weight: 800;
        color: var(--primary-color);
        line-height: 1.25;
    }

    .month-cal__mini-lunar {
        font-size: 1.15rem;
        font-weight: 600;
        color: var(--text-muted);
    }

    .month-cal__mini-tags {
        @extend %flexItemCenter;
        gap: 0.4rem;
        flex-shrink: 0;
    }

    .month-cal__quarter-tag {
        display: none;
        padding: 0.2rem 0.75rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.08rem;
        font-weight: 800;
        color: var(--text-muted);
    }

    .month-cal__now-tag {
        padding: 0.2rem 0.8rem;
        border-radius: 99.9rem;
        background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 12%, transparent));
        border: 1px solid color-mix(in srgb, var(--primary-color) 40%, transparent);
        font-size: 1.08rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    .month-cal__leap-tag {
        padding: 0.2rem 0.75rem;
        border-radius: 99.9rem;
        background-color: rgba(139, 92, 246, 0.14);
        border: 1px solid rgba(139, 92, 246, 0.35);
        font-size: 1.08rem;
        font-weight: 800;
        color: #7c3aed;
    }

    .month-cal__weekdays,
    .month-cal__grid {
        gap: 0.35rem;
    }

    .month-cal__weekday {
        height: 2.6rem;
        font-size: 1.12rem;
        border-radius: 0.6rem;
        background-color: transparent;
        border: none;
    }

    .month-cal__cell {
        position: relative;
        @extend %flexColumnCenterAll;
        min-height: 3.7rem;
        padding: 0.35rem 0.2rem;
        border-radius: 0.85rem;
        background-color: transparent;
        border: 1px solid transparent;
        text-decoration: none;
        cursor: pointer;
        transition:
            opacity 0.22s ease,
            transform 0.2s ease,
            background-color 0.2s ease,
            border-color 0.2s ease;

        &--empty {
            pointer-events: none;
            cursor: default;
        }

        &:hover,
        &:focus-visible {
            z-index: 35;
            border-color: var(--primary-color);
            background-color: var(--bg-surface);
        }

        // Tooltip gắn trên từng ô ngày (tự căn trái/phải theo cột thứ để không tràn mép)
        .bento-tooltip {
            pointer-events: none;
            width: 24rem;
            text-align: left;
            white-space: normal;
        }

        &.year-tip--left .bento-tooltip {
            left: 0;
            transform: translate(0, 0.6rem);
        }

        &.year-tip--left:hover .bento-tooltip,
        &.year-tip--left:focus-visible .bento-tooltip {
            transform: translate(0, 0);
        }

        &.year-tip--right .bento-tooltip {
            left: auto;
            right: 0;
            transform: translate(0, 0.6rem);
        }

        &.year-tip--right:hover .bento-tooltip,
        &.year-tip--right:focus-visible .bento-tooltip {
            transform: translate(0, 0);
        }

        &--today,
        &[aria-current="date"] {
            background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 12%, var(--body-bg)));
            border: 2px solid var(--primary-color);
            box-shadow: 0 0.4rem 1.2rem var(--shadow-color);

            .month-cal__solar {
                color: var(--primary-color);
                font-weight: 800;
            }
        }

        &.is-spotlight-match {
            background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 15%, var(--body-bg)));
            border-color: var(--primary-color);

            .month-cal__solar {
                color: var(--primary-color);
                font-weight: 800;
            }
        }

        &.is-spotlight-dimmed {
            opacity: 0.2;
        }

        &.is-flash-focus {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            box-shadow: 0 0 0 4px color-mix(in srgb, var(--primary-color) 32%, transparent);
            animation: pulse 0.7s ease-in-out 3;

            .month-cal__solar {
                color: #ffffff;
                font-weight: 800;
            }
        }
    }

    .month-cal__solar {
        font-size: 1.32rem;
        font-weight: 600;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
    }

    .month-cal__cell--sun .month-cal__solar {
        color: var(--color-danger);
    }

    .month-cal__dots {
        margin-top: 0.2rem;
        justify-content: center;
        gap: 0.25rem;
    }

    .month-cal__dot {
        width: 0.5rem;
        height: 0.5rem;
        box-shadow: none;

        &--lunar {
            background-color: #8b5cf6;
        }

        &--term {
            background-color: #10b981;
        }
    }
}

// ==========================================================================
// 6. TẦNG 4: DẤU MỐC CẢ NĂM (NGÀY LỄ – TẾT & BẢNG 24 TIẾT KHÍ)
// ==========================================================================
.year-milestones {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
    gap: 2rem;
    align-items: stretch;

    @include abs.screen(lg) {
        grid-template-columns: 1fr;
    }
}

.year-milestone-card {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    gap: 1.6rem;
    height: 100%;
    min-height: 0;
    padding: 2.4rem;
    border-radius: 2.4rem;

    @include abs.screen(sm) {
        padding: 1.8rem;
        border-radius: 2rem;
    }

    &__head {
        @extend %flexBetween;
        align-items: flex-start;
        gap: 1rem;
    }

    &__title {
        font-size: 1.9rem;
        font-weight: 800;
        color: var(--text-color);
        line-height: 1.3;
    }

    &__sub {
        margin-top: 0.25rem;
        font-size: 1.28rem;
        color: var(--text-muted);
    }

    &__count {
        @extend %pillBadge;
        padding: 0.35rem 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--primary-color);
        @extend %flexItemFixed;
    }

    &__tabs {
        @extend %flexWrapGap;
        gap: 0.65rem;
    }

    &__tab {
        @extend %pillBadge;
        height: 3.2rem;
        padding: 0 1.25rem;
        background-color: var(--bg-surface);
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

        &.is-active {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }
}

.year-holidays-list {
    @extend %flexColumn;
    flex: 1 1 0;
    height: 0;
    min-height: 24rem;
    gap: 0.85rem;
    overflow-y: auto;
    padding-right: 0.4rem;

    @include abs.screen(lg) {
        flex: none;
        height: auto;
        min-height: 0;
        max-height: 44rem;
    }
}

.year-holiday-item {
    @extend %flexBetween;
    gap: 1.2rem;
    width: 100%;
    padding: 1.15rem 1.4rem;
    border-radius: 1.4rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    text-align: left;
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-1px);
    }

    &.is-past {
        opacity: 0.62;
    }

    &__left {
        @extend %flexItemCenter;
        gap: 1.1rem;
        min-width: 0;
    }

    &__date {
        @extend %flexColumnCenterAll;
        min-width: 5.4rem;
        padding: 0.5rem 0.65rem;
        border-radius: 1.1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        @extend %flexItemFixed;

        strong {
            font-size: 1.45rem;
            font-weight: 800;
            color: var(--primary-color);
            line-height: 1.15;
            font-variant-numeric: tabular-nums;
        }

        span {
            font-size: 1.08rem;
            font-weight: 700;
            color: var(--text-muted);
        }
    }

    &__info {
        @extend %flexColumn;
        gap: 0.15rem;
        min-width: 0;

        strong {
            font-size: 1.38rem;
            font-weight: 800;
            color: var(--text-color);
        }

        span {
            font-size: 1.2rem;
            color: var(--text-muted);
        }
    }

    &__right {
        @extend %flexColumn;
        align-items: flex-end;
        gap: 0.35rem;
        @extend %flexItemFixed;
    }

    &__countdown {
        @extend %pillBadge;
        padding: 0.25rem 0.9rem;
        background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 12%, transparent));
        border: 1px solid color-mix(in srgb, var(--primary-color) 35%, transparent);
        font-size: 1.12rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;

        &--past {
            background-color: var(--body-bg);
            border-color: var(--border-color);
            color: var(--text-muted);
        }
    }

    &__badge {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-muted);

        &--dayoff {
            color: var(--color-danger);
        }
    }
}

// Bảng 24 Tiết Khí chia 4 mùa (mở overflow & nâng z-index khi hover cho Bento Tooltip 3 tầng)
.year-terms-seasons {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    flex: 1;
    gap: 1.2rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.year-season-box {
    @extend %flexColumn;
    position: relative;
    z-index: 1;
    overflow: visible;
    gap: 0.9rem;
    padding: 1.4rem;
    border-radius: 1.6rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);

    &:hover,
    &:focus-within {
        z-index: 25;
    }

    &__head {
        @extend %flexBetween;
        gap: 0.6rem;
        padding-bottom: 0.6rem;
        border-bottom: 1px dashed var(--border-color);

        h3 {
            font-size: 1.4rem;
            font-weight: 800;
            color: var(--text-color);
        }

        span {
            font-size: 1.15rem;
            font-weight: 700;
            color: var(--primary-color);
        }
    }

    &__grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.65rem;
    }
}

.year-term-chip {
    @extend %flexItemCenter;
    gap: 0.7rem;
    padding: 0.75rem 0.9rem;
    border-radius: 1.1rem;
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

    &.is-current-term {
        border-color: var(--primary-color);
        background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 10%, var(--body-bg)));
    }

    img {
        width: 2rem;
        height: 2rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    &__text {
        @extend %flexColumn;
        min-width: 0;

        strong {
            font-size: 1.24rem;
            font-weight: 800;
            color: var(--text-color);
            @extend %textEllipsis;
        }

        small {
            font-size: 1.1rem;
            font-weight: 600;
            color: var(--text-muted);
            font-variant-numeric: tabular-nums;
        }
    }
}

// ==========================================================================
// 7. ANIMATION TRANG LỊCH NĂM (HERO, 12 THÁNG STAGGER & 24 ICON TIẾT KHÍ)
// ==========================================================================
.year-hero {
    &__primary,
    &__side {
        animation: yearCardReveal 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    &__side {
        animation-delay: 80ms;
    }

    &__zodiac-box img {
        will-change: transform;
        animation: yearZodiacFloat 3.6s ease-in-out infinite;
    }

    &__watermark {
        transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &__primary:hover &__watermark {
        transform: scale(1.06) rotate(-4deg);
    }
}

// Làn sóng xuất hiện mượt cho 12 thẻ tháng
.year-cal-app__grid.is-animating .month-cal--mini {
    animation: yearCardReveal 0.48s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--month-idx, 0) * 32ms) both;
}

// Hiệu ứng nhịp cho 24 icon Tiết khí (đồng bộ 6 nhóm keyframes từ base/_keyframes.scss)
.year-term-chip {
    img {
        will-change: transform;
    }

    &:hover,
    &:focus-visible,
    &.is-current-term {
        &[data-term-anim="wind"] img {
            animation: termWindBreeze 2.2s ease-in-out infinite;
        }

        &[data-term-anim="rain"] img {
            animation: termRainDrop 1.8s ease-in-out infinite;
        }

        &[data-term-anim="sun"] img {
            animation: termSunRadiate 2.4s ease-in-out infinite;
        }

        &[data-term-anim="thunder"] img {
            animation: termThunderBolt 1.6s ease-in-out infinite;
        }

        &[data-term-anim="sprout"] img {
            animation: termSproutSway 2.4s ease-in-out infinite;
        }

        &[data-term-anim="snow"] img {
            animation: termSnowFloat 2.6s ease-in-out infinite;
        }
    }
}

@media (prefers-reduced-motion: reduce) {
    .year-hero__primary,
    .year-hero__side,
    .year-hero__zodiac-box img,
    .year-cal-app__grid.is-animating .month-cal--mini,
    .year-term-chip img,
    .month-cal--mini .month-cal__cell.is-flash-focus {
        animation: none !important;
        transition: none !important;
    }
}
```
