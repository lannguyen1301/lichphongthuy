```scss
// scss/pages/_profile.scss
@use "../abstracts" as abs;

.profile-skip-link {
    @extend %srOnly;

    &:focus {
        position: fixed;
        top: 1.2rem;
        left: 1.2rem;
        z-index: 200;
        width: auto;
        height: auto;
        padding: 1rem 1.8rem;
        clip: auto;
        background-color: var(--primary-color);
        color: #ffffff;
        border-radius: 1.2rem;
        font-size: 1.4rem;
        font-weight: 800;
        box-shadow: 0 0.8rem 2rem var(--shadow-color);
    }
}

.profile-page {
    padding-bottom: abs.$gap-section-default;
}

// ==========================================================================
// TẦNG 1: BANNER BẢN MỆNH FULL-WIDTH
// ==========================================================================
.profile-banner {
    position: relative;
    overflow: hidden;
    @extend %flexBetween;
    flex-wrap: wrap;
    gap: 2rem;
    padding: 2.8rem 3.2rem;
    background-color: var(--primary-color);
    border: 1px solid var(--primary-hover);
    border-radius: 2.8rem;
    color: #ffffff;
    box-shadow: 0 1rem 2.8rem var(--shadow-color);
    @extend %transTheme;

    @include abs.screen(md) {
        padding: 2rem;
        border-radius: 2rem;
    }

    &__left {
        position: relative;
        z-index: 2;
        @extend %flexItemCenter;
        gap: 2rem;
        min-width: 0;

        @include abs.screen(sm) {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.4rem;
        }
    }

    &__avatar-wrap {
        position: relative;
        @extend %flexItemFixed;
    }

    &__avatar {
        @extend %inlineFlexCenter;
        width: 7.4rem;
        height: 7.4rem;
        border-radius: 2.2rem;
        background-color: #ffffff;
        color: var(--primary-active);
        font-size: 2.6rem;
        font-weight: 800;
        box-shadow: 0 0.8rem 2rem rgba(0, 0, 0, 0.18);
    }

    &__zodiac-badge {
        position: absolute;
        right: -0.6rem;
        bottom: -0.6rem;
        @extend %inlineFlexCenter;
        width: 3.2rem;
        height: 3.2rem;
        border-radius: 50%;
        background-color: var(--body-bg);
        border: 2px solid var(--primary-color);
        box-shadow: 0 0.4rem 1rem rgba(0, 0, 0, 0.2);

        img {
            width: 2rem;
            height: 2rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
        }
    }

    &__identity {
        @extend %flexColumn;
        gap: 0.6rem;
        min-width: 0;
    }

    &__eyebrow-row {
        @extend %flexWrapGap;
        gap: 0.7rem;
    }

    &__pill {
        @extend %pillBadge;
        padding: 0.35rem 1.2rem;
        background-color: #ffffff;
        color: var(--primary-active);

        &--soft {
            background-color: var(--hero-box-bg);
            border: 1px solid var(--hero-border-color);
            color: #ffffff;
        }
    }

    &__name {
        font-size: clamp(2.4rem, 2.8vw, 3.2rem);
        font-weight: 800;
        line-height: 1.15;
        color: #ffffff;
    }

    &__meta {
        @extend %flexWrapGap;
        gap: 0.8rem;
        font-size: 1.4rem;
        color: var(--hero-text-soft);

        strong {
            color: #ffffff;
        }
    }

    &__actions {
        position: relative;
        z-index: 2;
        @extend %flexWrapGap;
        gap: 1rem;
    }

    &__btn {
        height: 4.4rem;
        padding: 0 1.8rem;
        border-radius: 1.4rem;
        font-size: 1.35rem;
        font-weight: 800;

        .icon {
            width: 1.8rem;
            height: 1.8rem;
        }

        &--primary {
            background-color: #ffffff;
            color: var(--primary-active);

            .icon {
                filter: var(--zodiac-filter);
            }

            &:hover {
                transform: translateY(-2px);
                box-shadow: 0 0.6rem 1.6rem rgba(0, 0, 0, 0.18);
            }
        }

        &--soft {
            background-color: var(--hero-chip-bg);
            border: 1px solid var(--hero-border-color);
            color: #ffffff;

            .icon {
                filter: brightness(0) invert(1);
            }

            &:hover {
                background-color: var(--primary-active);
            }
        }

        &--ghost {
            background-color: transparent;
            border: 1px solid var(--hero-border-color);
            color: #ffffff;

            &:hover {
                background-color: rgba(239, 68, 68, 0.25);
                border-color: #ffffff;
            }
        }
    }

    &__watermark {
        position: absolute;
        right: 1.2rem;
        bottom: -1.4rem;
        width: 16rem;
        height: 16rem;
        object-fit: contain;
        opacity: 0.14;
        filter: var(--zodiac-filter-active);
        pointer-events: none;
        z-index: 1;
    }
}

// ==========================================================================
// THANH NHẮC THÔNG MINH GHIM ĐẦU TRANG (T-1 & T-0)
// ==========================================================================
.profile-digest {
    @extend %flexBetween;
    flex-wrap: wrap;
    gap: 1.6rem;
    margin-top: 2rem;
    padding: 1.8rem 2.2rem;
    background-color: var(--tooltip-bg, var(--bg-surface));
    border: 1.5px solid var(--primary-color);
    border-radius: 2.2rem;
    box-shadow: 0 0.6rem 1.8rem var(--shadow-color);
    @extend %animDropdownFadeIn;

    &__main {
        flex: 1 1 42rem;
        @extend %flexColumn;
        gap: 0.6rem;
    }

    &__head {
        @extend %flexWrapGap;
        gap: 0.8rem;
    }

    &__badge {
        @extend %pillBadge;
        padding: 0.3rem 1.1rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.15rem;
        text-transform: uppercase;
    }

    &__title {
        font-size: 1.55rem;
        font-weight: 800;
        color: var(--tooltip-text, var(--text-color));
    }

    &__body {
        @extend %flexColumn;
        gap: 0.45rem;
        font-size: 1.35rem;
        line-height: 1.55;
        color: var(--tooltip-text, var(--text-color));
    }

    &__actions {
        @extend %flexWrapGap;
        gap: 0.8rem;
    }

    &__btn {
        height: 3.8rem;
        padding: 0 1.4rem;
        border-radius: 1.1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }

        &--done {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;

            &:hover {
                background-color: var(--primary-hover);
                color: #ffffff;
            }
        }
    }
}

// ==========================================================================
// TẦNG 2: RADAR THỜI VẬN & ĂN CHAY (4 THẺ BENTO / CAROUSEL MOBILE)
// ==========================================================================
.profile-radar {
    margin-top: 2.4rem;
    @extend %flexColumn;
    gap: 1.6rem;

    &__header {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.2rem;
    }

    &__title {
        font-size: 2rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.3rem;
        font-size: 1.35rem;
        color: var(--text-muted);
    }

    &__switch {
        @extend %inlineFlexCenter;
        gap: 0.4rem;
        padding: 0.45rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 99.9rem;
    }

    &__switch-btn {
        height: 3.6rem;
        padding: 0 1.6rem;
        border-radius: 99.9rem;
        font-size: 1.3rem;
        font-weight: 800;
        color: var(--text-muted);
        @extend %transTheme;

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__grid {
        @extend %hideScrollbar;
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 1.6rem;

        @include abs.screen(xl) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        // Dưới 768px: cuộn ngang dạng App Carousel
        @include abs.screen(md) {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 1.2rem;
            padding-bottom: 0.6rem;
        }
    }
}

.profile-radar-card {
    @extend %bentoCard;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 1.1rem;
    padding: 2rem;
    border-width: 1.5px;
    border-radius: 2.2rem;

    @include abs.screen(md) {
        flex: 0 0 86%;
        scroll-snap-align: start;
    }

    &[data-status="cat"] {
        border-color: rgba(34, 197, 94, 0.45);
    }

    &[data-status="xau"] {
        border-color: rgba(239, 68, 68, 0.45);
    }

    &--vegan.is-vegan-day {
        border-color: var(--primary-color);
        background-color: var(--primary-soft-bg, var(--body-bg));
    }

    &__head {
        @extend %flexBetween;
        gap: 0.8rem;
    }

    &__label {
        font-size: 1.2rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--text-muted);
    }

    &__badge,
    &__tag {
        @extend %pillBadge;
        padding: 0.25rem 0.9rem;
        font-size: 1.15rem;
    }

    &__badge {
        background-color: var(--primary-color);
        color: #ffffff;

        &.is-good {
            background-color: var(--color-success);
        }

        &.is-bad {
            background-color: var(--color-danger);
        }
    }

    &__tag {
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--primary-color);
    }

    &__title {
        font-size: 1.7rem;
        font-weight: 800;
        line-height: 1.3;
        color: var(--text-color);
    }

    &__desc {
        font-size: 1.3rem;
        line-height: 1.5;
        color: var(--text-muted);
    }

    &__remedy {
        padding: 1rem 1.2rem;
        background-color: rgba(239, 68, 68, 0.08);
        border: 1px dashed rgba(239, 68, 68, 0.4);
        border-radius: 1.2rem;
        font-size: 1.25rem;
        line-height: 1.45;
        color: var(--text-color);

        strong {
            display: block;
            margin-bottom: 0.3rem;
            color: var(--color-danger);
        }
    }

    &__hours-group {
        @extend %flexColumn;
        gap: 0.8rem;
    }

    &__hour-block {
        @extend %flexColumn;
        gap: 0.25rem;
        padding: 0.9rem 1.1rem;
        border-radius: 1.2rem;
        font-size: 1.25rem;

        span {
            font-size: 1.15rem;
            font-weight: 700;
        }

        strong {
            line-height: 1.45;
            color: var(--text-color);
        }

        &--good {
            background-color: rgba(34, 197, 94, 0.09);
            border: 1px solid rgba(34, 197, 94, 0.3);

            span {
                color: var(--color-success);
            }
        }

        &--bad {
            background-color: rgba(239, 68, 68, 0.07);
            border: 1px solid rgba(239, 68, 68, 0.26);

            span {
                color: var(--color-danger);
            }
        }
    }

    &__dir-row {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.8rem;
        padding: 1rem 1.2rem;
        background-color: var(--bg-surface);
        border-radius: 1.4rem;

        small {
            display: block;
            font-size: 1.15rem;
            color: var(--text-muted);
        }

        strong {
            font-size: 1.4rem;
            font-weight: 800;
            color: var(--color-success);

            &.is-danger {
                color: var(--color-danger);
            }
        }
    }

    &__chips-wrap {
        @extend %flexColumn;
        gap: 0.65rem;
    }

    &__chips-line {
        @extend %flexColumn;
        gap: 0.35rem;

        small {
            font-size: 1.15rem;
            font-weight: 700;
            color: var(--text-muted);
        }
    }

    &__chips {
        @extend %flexWrapGap;
        gap: 0.5rem;

        span {
            padding: 0.25rem 0.85rem;
            border-radius: 99.9rem;
            background-color: var(--bg-surface);
            border: 1px solid var(--border-color);
            font-size: 1.15rem;
            font-weight: 700;
            color: var(--text-color);
        }
    }

    &__foot {
        margin-top: auto;
        padding-top: 0.9rem;
        border-top: 1px dashed var(--border-color);
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--primary-color);
    }
}

// ==========================================================================
// TẦNG 2B: CHECKLIST ĐỜI SỐNG (LIFE TODO) & 4 CHỈ SỐ BẢN MỆNH MỞ RỘNG
// ==========================================================================
.profile-life-hub {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    align-items: stretch;
    gap: 1.8rem;
    margin-top: 2rem;
    margin-bottom: 2.2rem;

    @include abs.screen(xl) {
        grid-template-columns: 1fr;
    }
}

.profile-life-todo {
    @extend %bentoCard;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 1.4rem;
    padding: 2.2rem;
    border-width: 1.5px;
    box-shadow: 0 0.6rem 2rem var(--shadow-color);

    @include abs.screen(md) {
        padding: 1.6rem;
        border-radius: 1.8rem;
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
        margin-top: 0.3rem;
        font-size: 1.25rem;
        color: var(--text-muted);
    }

    &__badge {
        @extend %pillPrimarySoft;
        @extend %flexItemFixed;
        padding: 0.4rem 1.1rem;
        font-variant-numeric: tabular-nums;
    }

    &__list {
        @extend %flexColumn;
        gap: 0.85rem;
        flex: 1;
    }

    &__add {
        @extend %flexItemCenter;
        gap: 0.8rem;
        padding-top: 1rem;
        border-top: 1px dashed var(--border-color);

        .profile-form__input {
            @extend %flexItemFluid;
            height: 4.2rem;
        }

        .btn {
            @extend %flexItemFixed;
            height: 4.2rem;
            padding: 0 1.6rem;
        }
    }
}

.profile-todo-item {
    @extend %bentoSubCard;
    @extend %flexBetween;
    gap: 0.8rem;
    padding: 1rem 1.2rem;
    border-radius: 1.4rem;

    &.is-done {
        opacity: 0.62;

        .profile-todo-item__text {
            text-decoration: line-through;
            color: var(--text-muted);
        }
    }

    &__label {
        @extend %flexItemCenter;
        @extend %flexItemFluid;
        gap: 0.85rem;
        cursor: pointer;

        input[type="checkbox"] {
            @extend %flexItemFixed;
            width: 1.8rem;
            height: 1.8rem;
            accent-color: var(--primary-color);
        }
    }

    &__tag {
        @extend %flexItemFixed;
        padding: 0.22rem 0.75rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.05rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    &__text {
        font-size: 1.32rem;
        font-weight: 600;
        line-height: 1.45;
        color: var(--text-color);
    }

    &__del {
        @extend %flexItemFixed;
        width: 2.8rem;
        height: 2.8rem;
        border-radius: 0.8rem;
        color: var(--text-muted);

        &:hover {
            background-color: rgba(239, 68, 68, 0.12);
            color: var(--color-danger);
        }
    }
}

.profile-insights-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.4rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.profile-insight-card {
    @extend %bentoCard;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 0.9rem;
    padding: 1.8rem 2rem;
    border-width: 1.5px;
    border-radius: 2.2rem;

    @include abs.screen(md) {
        padding: 1.6rem;
        border-radius: 1.8rem;
    }

    &__head {
        @extend %flexBetween;
        gap: 0.8rem;
    }

    &__label {
        font-size: 1.15rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--text-muted);
    }

    &__tag {
        @extend %pillBadge;
        padding: 0.25rem 0.9rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        color: var(--primary-color);
        font-size: 1.1rem;
    }

    &__link,
    &__foot-link {
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--primary-color);

        &:hover {
            text-decoration: underline;
        }
    }

    &__title {
        font-size: 1.75rem;
        font-weight: 800;
        line-height: 1.25;
        color: var(--text-color);
    }

    &__desc {
        font-size: 1.3rem;
        line-height: 1.5;
        color: var(--text-muted);
    }

    &__foot {
        padding-top: 0.8rem;
        border-top: 1px dashed var(--border-color);
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-muted);
    }
}

.profile-bio-mini-list {
    @extend %flexColumn;
    gap: 0.65rem;
}

.profile-bio-mini-row {
    display: grid;
    grid-template-columns: 7.2rem 1fr 4.4rem;
    align-items: center;
    gap: 0.8rem;
    padding: 0.25rem 0.4rem;
    border-radius: 0.8rem;
    font-size: 1.2rem;
    @extend %transInteractive;

    &:hover {
        background-color: var(--bg-surface);
        transform: translateX(0.2rem);

        .profile-bio-mini-row__fill {
            filter: brightness(1.12);
        }
    }

    &.is-critical &__val {
        animation: profileBioCriticalPulse 1.6s ease-in-out infinite;
    }

    &__name {
        font-weight: 700;
        color: var(--text-color);
    }

    &__bar {
        position: relative;
        height: 0.7rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        overflow: hidden;
    }

    &__fill {
        position: relative;
        display: block;
        height: 100%;
        width: 0;
        border-radius: 99.9rem;
        background-color: var(--bio-color, var(--primary-color));
        overflow: hidden;
        animation: profileBioBarFill 0.9s cubic-bezier(0.22, 1, 0.36, 1) var(--bio-delay, 0s) forwards;
        transition: filter 0.25s ease;

        &::after {
            content: "";
            position: absolute;
            inset: 0;
            background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.45) 50%, transparent 100%);
            transform: translateX(-100%);
            animation: profileBioShimmer 2.8s ease-in-out calc(var(--bio-delay, 0s) + 0.8s) infinite;
        }
    }

    &__val {
        text-align: right;
        font-weight: 800;
        color: var(--bio-color, var(--primary-color));
        font-variant-numeric: tabular-nums;
    }
}

@media (prefers-reduced-motion: reduce) {
    .profile-bio-mini-row__fill {
        width: var(--bio-target, 50%);
        animation: none;

        &::after {
            animation: none;
            display: none;
        }
    }

    .profile-bio-mini-row.is-critical .profile-bio-mini-row__val {
        animation: none;
    }
}

.profile-cungphi-dirs {
    @extend %flexWrapGap;
    gap: 0.55rem;
}

.profile-dir-chip {
    padding: 0.3rem 0.85rem;
    border-radius: 99.9rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-size: 1.15rem;
    font-weight: 600;
    color: var(--text-color);

    strong {
        color: var(--primary-color);
    }
}

// ==========================================================================
// TẦNG 3: WORKSPACE 3 CỘT MENU DỌC (APP BAR TRƯỢT NGANG TRÊN MOBILE) + 9 CỘT NỘI DUNG
// ==========================================================================
.profile-workspace {
    --grid-gutter-y: 2.2rem;
    margin-top: 2.4rem;
    align-items: start;
}

.profile-nav-card {
    @extend %bentoCard;
    position: sticky;
    top: calc(#{abs.$header-top-offset} + #{abs.$header-height-pc} + 2rem);
    z-index: 25;
    padding: 1.4rem;

    @include abs.screen(lg) {
        top: calc(#{abs.$header-top-offset} + #{abs.$header-height-pc} + 1rem);
        padding: 0.8rem;
        border-radius: 1.8rem;
        backdrop-filter: blur(10px);
    }

    @include abs.screen(md) {
        top: calc(#{abs.$header-top-offset} + #{abs.$header-height-mobile} + 1rem);
    }
}

.profile-nav-list {
    @extend %flexColumn;
    @extend %hideScrollbar;
    gap: 0.6rem;

    @include abs.screen(lg) {
        flex-direction: row;
        flex-wrap: nowrap;
        overflow-x: auto;
    }
}

.profile-nav-btn {
    @extend %flexBetween;
    gap: 1rem;
    width: 100%;
    min-height: 4.6rem;
    padding: 0 1.6rem;
    border-radius: 1.4rem;
    background-color: transparent;
    font-size: 1.4rem;
    font-weight: 700;
    color: var(--text-color);
    text-align: left;
    @extend %transInteractive;

    @include abs.screen(lg) {
        width: auto;
        flex: 0 0 auto;
        min-height: 4rem;
        padding: 0.85rem 1.3rem;
        border-radius: 99.9rem;
        font-size: 1.3rem;
        white-space: nowrap;
    }

    &:hover {
        background-color: var(--bg-surface);
        color: var(--primary-color);
    }

    &.is-active,
    &[aria-selected="true"] {
        background-color: var(--primary-color);
        color: #ffffff;
        box-shadow: 0 0.6rem 1.4rem var(--shadow-color);

        .profile-nav-btn__count {
            background-color: rgba(255, 255, 255, 0.25);
            color: #ffffff;
        }
    }

    &__count {
        padding: 0.2rem 0.8rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--primary-color);
    }
}

.profile-content-card {
    @extend %bentoCard;
    padding: 2.8rem 3rem;
    border-radius: 2.6rem;
    box-shadow: 0 0.6rem 2rem var(--shadow-color);

    @include abs.screen(sm) {
        padding: 1.8rem;
        border-radius: 2rem;
    }
}

.profile-tabpanel {
    @extend %flexColumn;
    gap: 2.2rem;
}

.profile-panel-head {
    @extend %flexBetween;
    flex-wrap: wrap;
    gap: 1.4rem;
    padding-bottom: 1.6rem;
    border-bottom: 1px solid var(--border-color);

    &__title {
        font-size: 2rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.35rem;
        font-size: 1.35rem;
        line-height: 1.5;
        color: var(--text-muted);
    }
}

.profile-alert {
    margin-bottom: 1.8rem;
    padding: 1.2rem 1.6rem;
    border-radius: 1.4rem;
    font-size: 1.35rem;
    font-weight: 700;

    &[data-type="success"] {
        background-color: rgba(34, 197, 94, 0.12);
        border: 1px solid rgba(34, 197, 94, 0.4);
        color: var(--color-success);
    }

    &[data-type="error"] {
        background-color: rgba(239, 68, 68, 0.12);
        border: 1px solid rgba(239, 68, 68, 0.4);
        color: var(--color-danger);
    }
}

// ==========================================================================
// FORM, SUBCARD, ELEMENTS & FAMILY 2X2 GRID
// ==========================================================================
.profile-form {
    @extend %flexColumn;
    gap: 1.8rem;

    &__row-2 {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1.6rem;

        @include abs.screen(md) {
            grid-template-columns: 1fr;
        }
    }

    &__row-3 {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1.4rem;

        @include abs.screen(md) {
            grid-template-columns: 1fr;
        }
    }

    &__picker-grid {
        display: grid;
        grid-template-columns: 0.9fr 0.95fr 0.95fr 1.5fr;
        gap: 1.4rem;

        @include abs.screen(xl) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__group {
        @extend %flexColumn;
        gap: 0.65rem;
        min-width: 0;
    }

    &__label {
        font-size: 1.25rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--text-muted);
    }

    &__input {
        @extend %bentoInput;
        height: 4.8rem;
        padding: 0 1.4rem;
        font-size: 1.45rem;
        font-weight: 600;

        &[aria-invalid="true"] {
            border-color: var(--color-danger);
        }
    }

    &__error {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--color-danger);
    }

    &__hint {
        font-size: 1.25rem;
        color: var(--text-muted);
    }

    &__actions {
        @extend %flexYCenterRight;
        gap: 1rem;
        padding-top: 0.4rem;
    }
}

// Thanh chuyển Dương/Âm lịch + checkbox không nhớ giờ sinh (Tab 1)
.profile-birth-controls {
    @extend %bentoSubCard;
    @extend %flexBetween;
    flex-wrap: wrap;
    gap: 1.2rem;
    padding: 1.1rem 1.4rem;
    border-radius: 1.5rem;
}

.profile-cal-switch {
    @extend %inlineFlexCenter;
    padding: 0.35rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    border-radius: 1.1rem;
    gap: 0.4rem;

    &__btn {
        height: 3.4rem;
        padding: 0 1.3rem;
        border-radius: 0.85rem;
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
        @extend %transTheme;

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }
}

.bazi-picker.is-disabled {
    opacity: 0.55;
    pointer-events: none;
}

.profile-btn-primary {
    height: 4.6rem;
    padding: 0 2.2rem;
    background-color: var(--primary-color);
    color: #ffffff;
    border-radius: 1.4rem;
    font-size: 1.4rem;
    font-weight: 800;
    box-shadow: 0 0.6rem 1.6rem var(--shadow-color);

    &:hover {
        background-color: var(--primary-hover);
        transform: translateY(-2px);
    }
}

.profile-btn-outline {
    height: 4.2rem;
    padding: 0 1.8rem;
    background-color: var(--bg-surface);
    border: 1.5px solid var(--border-color);
    border-radius: 1.3rem;
    font-size: 1.35rem;
    font-weight: 700;
    color: var(--text-color);

    &:hover {
        border-color: var(--primary-color);
        color: var(--primary-color);
    }
}

.profile-gender-group {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.6rem;
    height: 4.8rem;
    padding: 0.45rem;
    background-color: var(--bg-surface);
    border: 1.5px solid var(--border-color);
    border-radius: 1.4rem;
}

.profile-gender-btn {
    border-radius: 1rem;
    font-size: 1.35rem;
    font-weight: 800;
    color: var(--text-muted);
    @extend %transTheme;

    &.is-active {
        background-color: var(--primary-color);
        color: #ffffff;
    }
}

.profile-elements {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 0.6rem;

    @include abs.screen(sm) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    &__btn {
        @extend %inlineFlexCenter;
        gap: 0.5rem;
        height: 4.8rem;
        padding: 0 0.6rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-color);
        @extend %transInteractive;

        img {
            width: 1.8rem;
            height: 1.8rem;
        }

        &:hover {
            border-color: var(--primary-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;

            img {
                filter: brightness(0) invert(1);
            }
        }
    }
}

.profile-subcard {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 1.6rem;
    padding: 2rem 2.2rem;
    border-radius: 2rem;

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
    }

    &__title {
        font-size: 1.6rem;
        font-weight: 800;
        color: var(--text-color);
    }
}

// Lưới 2x2 Người thân & Ngày giỗ
.profile-family-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.6rem;

    @include abs.screen(md) {
        grid-template-columns: 1fr;
    }
}

.profile-member-card {
    @extend %bentoSubCard;
    @extend %bentoInteractive;
    position: relative;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 1.4rem;
    padding: 1.8rem 2rem;
    border-width: 1.5px;
    border-radius: 2rem;

    &__top {
        @extend %flexItemCenter;
        gap: 1.4rem;
    }

    &__icon {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 4.8rem;
        height: 4.8rem;
        border-radius: 1.4rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);

        img {
            width: 3rem;
            height: 3rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
        }
    }

    &__info {
        @extend %flexColumn;
        gap: 0.25rem;
        min-width: 0;
    }

    &__name-row {
        @extend %flexWrapGap;
        gap: 0.6rem;
    }

    &__name {
        font-size: 1.6rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__rel {
        padding: 0.2rem 0.85rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__sub {
        font-size: 1.3rem;
        color: var(--text-muted);
    }

    &__harmony {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
    }

    &__foot {
        @extend %flexBetween;
        gap: 1rem;
        padding-top: 1.1rem;
        border-top: 1px dashed var(--border-color);
    }

    &__bazi-link {
        height: 3.6rem;
        padding: 0 1.4rem;
        background-color: var(--primary-color);
        color: #ffffff;
        border-radius: 1rem;
        font-size: 1.25rem;
        font-weight: 800;

        &:hover {
            background-color: var(--primary-hover);
        }
    }

    &__del {
        @extend %inlineFlexCenter;
        width: 3.6rem;
        height: 3.6rem;
        border-radius: 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        color: var(--text-muted);
        @extend %transTheme;

        &:hover {
            background-color: var(--color-danger);
            border-color: var(--color-danger);
            color: #ffffff;
        }
    }
}

.profile-compat-badge {
    display: inline-block;
    margin-top: 0.35rem;
    padding: 0.35rem 0.9rem;
    border-radius: 0.9rem;
    font-size: 1.18rem;
    line-height: 1.4;
    border: 1px solid transparent;

    &--good {
        background-color: rgba(16, 185, 129, 0.12);
        border-color: rgba(16, 185, 129, 0.35);
        color: #059669;
    }

    &--neutral {
        background-color: var(--bg-surface);
        border-color: var(--border-color);
        color: var(--text-color);
    }

    &--caution {
        background-color: rgba(245, 158, 11, 0.13);
        border-color: rgba(245, 158, 11, 0.38);
        color: #b45309;
    }
}

.profile-empty {
    grid-column: 1 / -1;
    padding: 2.8rem;
    text-align: center;
    background-color: var(--bg-surface);
    border: 1.5px dashed var(--border-color);
    border-radius: 2rem;
    font-size: 1.4rem;
    color: var(--text-muted);
}

// ==========================================================================
// ĂN CHAY, NHẮC NHỞ & TOAST NỔI
// ==========================================================================
.profile-switch {
    @extend %inlineFlexCenter;
    gap: 0.9rem;
    cursor: pointer;

    input {
        @extend %srOnly;
    }

    &__track {
        position: relative;
        width: 4.6rem;
        height: 2.6rem;
        border-radius: 99.9rem;
        background-color: var(--border-color);
        @extend %transTheme;

        &::after {
            content: "";
            position: absolute;
            top: 0.3rem;
            left: 0.3rem;
            width: 2rem;
            height: 2rem;
            border-radius: 50%;
            background-color: #ffffff;
            transition: transform 0.25s ease;
        }
    }

    input:checked + &__track {
        background-color: var(--primary-color);

        &::after {
            transform: translateX(2rem);
        }
    }

    &__label {
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-color);
    }
}

.profile-veg-plans {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1rem;

    @include abs.screen(xl) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.profile-plan-card {
    @extend %flexColumn;
    align-items: flex-start;
    gap: 0.35rem;
    padding: 1.3rem 1.4rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 1.5rem;
    text-align: left;
    @extend %transInteractive;

    strong {
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--text-color);
    }

    small {
        font-size: 1.2rem;
        color: var(--text-muted);
    }

    &:hover {
        border-color: var(--primary-color);
    }

    &.is-active {
        background-color: var(--primary-soft-bg, var(--body-bg));
        border-color: var(--primary-color);
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);

        strong {
            color: var(--primary-color);
        }
    }
}

.profile-custom-days {
    @extend %flexColumn;
    gap: 1rem;

    &__grid {
        display: grid;
        grid-template-columns: repeat(10, minmax(0, 1fr));
        gap: 0.6rem;

        @include abs.screen(md) {
            grid-template-columns: repeat(6, minmax(0, 1fr));
        }
    }

    &__btn {
        height: 3.6rem;
        border-radius: 0.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-color);

        &.is-selected {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }
}

.profile-check-row,
.profile-slot-row {
    @extend %flexWrapGap;
    gap: 1.4rem;
}

.profile-check-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;

    @include abs.screen(md) {
        grid-template-columns: 1fr;
    }
}

.profile-check {
    @extend %inlineFlexCenter;
    gap: 0.8rem;
    font-size: 1.35rem;
    font-weight: 600;
    color: var(--text-color);
    cursor: pointer;

    input {
        width: 1.8rem;
        height: 1.8rem;
        accent-color: var(--primary-color);
    }
}

.profile-mode-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;

    @include abs.screen(md) {
        grid-template-columns: 1fr;
    }
}

.profile-radio-card {
    display: flex;
    align-items: flex-start;
    gap: 0.9rem;
    padding: 1.3rem 1.4rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 1.4rem;
    cursor: pointer;
    @extend %transTheme;

    input {
        margin-top: 0.3rem;
        accent-color: var(--primary-color);
    }

    strong {
        display: block;
        font-size: 1.35rem;
        color: var(--text-color);
    }

    small {
        display: block;
        margin-top: 0.2rem;
        font-size: 1.2rem;
        color: var(--text-muted);
    }

    &:has(input:checked) {
        border-color: var(--primary-color);
        background-color: var(--primary-soft-bg, var(--body-bg));
    }
}

.profile-mode-detail {
    @extend %flexColumn;
    gap: 0.9rem;
    padding: 1.4rem;
    background-color: var(--body-bg);
    border: 1px dashed var(--border-color);
    border-radius: 1.4rem;
}

.profile-upcoming-list {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;

    @include abs.screen(md) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.profile-upcoming-pill {
    @extend %flexColumn;
    gap: 0.3rem;
    padding: 1.1rem 1.3rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    border-radius: 1.4rem;

    strong {
        font-size: 1.35rem;
        color: var(--primary-color);
    }

    span {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
    }

    small {
        font-size: 1.15rem;
        color: var(--text-muted);
    }
}

.profile-pw-meter {
    width: 100%;
    height: 0.8rem;
    margin-top: 0.2rem;
    accent-color: var(--primary-color);
}

.profile-backup-box {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    margin-top: 1rem;

    &__actions {
        @extend %flexWrapGap;
        gap: 1rem;
    }
}

// Toast nhắc nhở nổi góc dưới phải (Dùng chung toàn site cho reminder-engine.js)
.fs-reminder-toast {
    @extend %bentoCardElevated;
    @extend %flexColumn;
    position: fixed;
    right: 2rem;
    bottom: 2rem;
    z-index: 160;
    width: min(42rem, calc(100vw - 3.2rem));
    padding: 1.8rem 2rem;
    border-width: 2px;
    border-radius: 2rem;
    box-shadow: 0 1.6rem 3.8rem var(--shadow-color);
    gap: 1rem;
    @extend %animDropdownFadeIn;

    &__head {
        @extend %flexBetween;
        gap: 1rem;
    }

    &__title {
        font-size: 1.5rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    &__close {
        width: 3rem;
        height: 3rem;
        border-radius: 50%;
        background-color: var(--bg-surface);
        font-weight: 800;
        color: var(--text-color);
    }

    &__body {
        font-size: 1.35rem;
        line-height: 1.55;
        color: var(--text-color);
    }

    &__actions {
        @extend %flexWrapGap;
        gap: 0.8rem;
    }
}

// ==========================================================================
// MỞ RỘNG: ICON HOÀNG ĐẠO TẦNG 3 & TAB "BẢN ĐỒ HUYỀN HỌC" (TẦNG 4)
// ==========================================================================
.profile-inline-note {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
}

.profile-zodiac-row {
    @extend %flexItemCenter;
    gap: 1.2rem;

    &__icon {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 4.4rem;
        height: 4.4rem;
        border-radius: 1.3rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);

        img {
            width: 2.8rem;
            height: 2.8rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
        }
    }

    &__body {
        @extend %flexColumn;
        gap: 0.25rem;
        min-width: 0;
    }
}

.profile-num-mini-pills {
    @extend %flexWrapGap;
    gap: 0.5rem;

    a {
        padding: 0.24rem 0.8rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-color);
        @extend %transInteractive;

        strong {
            color: var(--primary-color);
        }

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }
}

// 1. Bát Tự 4 Trụ thu gọn & Phân bổ 5 Hành
.profile-bazi-pillars {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1rem;

    @include abs.screen(md) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.profile-bazi-pillar {
    @extend %flexColumn;
    align-items: center;
    gap: 0.45rem;
    padding: 1.3rem 1rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 1.5rem;
    text-align: center;

    &.is-day-master {
        border-color: var(--primary-color);
        background-color: var(--primary-soft-bg, var(--body-bg));
    }

    &.is-hidden-pillar {
        opacity: 0.65;
        border-style: dashed;
    }

    &__label {
        font-size: 1.12rem;
        font-weight: 800;
        text-transform: uppercase;
        color: var(--text-muted);
    }

    &__canchi {
        font-size: 1.85rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__elems {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--primary-color);
    }
}

.profile-bazi-elements {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 0.8rem;

    @include abs.screen(sm) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.profile-bazi-el-bar {
    @extend %flexColumn;
    gap: 0.45rem;
    padding: 1rem 1.1rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    border-radius: 1.2rem;

    &__top {
        @extend %flexBetween;
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--text-color);

        small {
            color: var(--text-muted);
            font-variant-numeric: tabular-nums;
        }
    }

    &__track {
        height: 0.65rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        overflow: hidden;

        span {
            display: block;
            height: 100%;
            border-radius: 99.9rem;
            background-color: var(--el-bar-color, var(--primary-color));
            transition: width 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }
    }
}

.profile-bazi-summary-pills {
    @extend %flexWrapGap;
    gap: 0.7rem;

    span {
        padding: 0.35rem 1.1rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-color);

        strong {
            color: var(--primary-color);
        }
    }
}

// 2. Tử Vi cơ bản (Mệnh – Thân – Cục) & 4 Hạn Năm Nay
.profile-tuvi-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;

    @include abs.screen(md) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.profile-tuvi-tile {
    @extend %flexColumn;
    gap: 0.3rem;
    padding: 1.2rem 1.4rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    border-radius: 1.4rem;

    small {
        font-size: 1.12rem;
        font-weight: 700;
        text-transform: uppercase;
        color: var(--text-muted);
    }

    strong {
        font-size: 1.55rem;
        font-weight: 800;
        color: var(--text-color);
    }

    span {
        font-size: 1.2rem;
        color: var(--primary-color);
        font-weight: 700;
    }
}

.profile-afflictions-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;

    @include abs.screen(md) {
        grid-template-columns: 1fr;
    }
}

.profile-affliction-card {
    @extend %flexColumn;
    gap: 0.5rem;
    padding: 1.3rem 1.5rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 1.5rem;

    &[data-status="safe"] {
        border-color: rgba(16, 185, 129, 0.38);

        .profile-affliction-card__badge {
            background-color: rgba(16, 185, 129, 0.14);
            color: #059669;
        }
    }

    &[data-status="warn"] {
        border-color: rgba(245, 158, 11, 0.45);
        background-color: rgba(245, 158, 11, 0.05);

        .profile-affliction-card__badge {
            background-color: rgba(245, 158, 11, 0.18);
            color: #b45309;
        }
    }

    &__head {
        @extend %flexBetween;
        gap: 0.8rem;

        strong {
            font-size: 1.45rem;
            font-weight: 800;
            color: var(--text-color);
        }
    }

    &__badge {
        @extend %inlineFlexCenter;
        gap: 0.4rem;
        padding: 0.25rem 0.9rem;
        border-radius: 99.9rem;
        font-size: 1.15rem;
        font-weight: 800;
    }

    p {
        font-size: 1.26rem;
        line-height: 1.5;
        color: var(--text-muted);
    }
}

// 3. Thần Số Học 6 Chỉ Số Đầy Đủ
.profile-meta-num-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;

    @include abs.screen(md) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.profile-meta-num-card {
    @extend %flexColumn;
    gap: 0.35rem;
    padding: 1.35rem 1.45rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 1.5rem;
    @extend %transInteractive;

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-2px);
        box-shadow: 0 0.8rem 1.8rem var(--shadow-color);
    }

    &__top {
        @extend %flexBetween;
        gap: 0.6rem;

        span {
            font-size: 1.18rem;
            font-weight: 800;
            color: var(--text-muted);
        }
    }

    strong {
        font-size: 2.5rem;
        font-weight: 800;
        line-height: 1.1;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    small {
        font-size: 1.2rem;
        line-height: 1.4;
        color: var(--text-color);
    }
}

// 4. Nhật ký Gieo Quẻ & Rút Bài (Divination Journal)
.profile-journal-form {
    display: grid;
    grid-template-columns: 14rem minmax(0, 1fr) auto;
    gap: 0.9rem;

    @include abs.screen(md) {
        grid-template-columns: 1fr;
    }

    .profile-form__input {
        height: 4.4rem;
    }

    .btn {
        height: 4.4rem;
        padding: 0 1.8rem;
    }
}

.profile-journal-list {
    @extend %flexColumn;
    gap: 0.9rem;
}

.profile-journal-item {
    @extend %flexBetween;
    align-items: flex-start;
    gap: 1rem;
    padding: 1.25rem 1.45rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    border-radius: 1.4rem;

    &__main {
        @extend %flexColumn;
        gap: 0.35rem;
        min-width: 0;
    }

    &__meta {
        @extend %flexWrapGap;
        gap: 0.6rem;
        font-size: 1.15rem;
        color: var(--text-muted);
    }

    &__tag {
        padding: 0.18rem 0.75rem;
        border-radius: 99.9rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        color: var(--primary-color);
        font-weight: 800;
    }

    &__title {
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__note {
        font-size: 1.28rem;
        line-height: 1.5;
        color: var(--text-muted);
    }

    &__actions {
        @extend %flexItemCenter;
        gap: 0.6rem;
        flex-shrink: 0;
    }
}
```
