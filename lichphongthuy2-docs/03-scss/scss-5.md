### \_converter-modal.scss (818 dòng)

```scss
// scss/components/_converter-modal.scss
@use "../abstracts" as abs;

.converter-modal {
    @extend %fixedCover;
    @extend %flexCenter;
    z-index: 90;
    padding: 2.4rem;

    @include abs.screen(sm) {
        padding: 1rem;
    }

    &__backdrop {
        @extend %absCover;
        background-color: var(--overlay-bg);
        backdrop-filter: blur(6px);
    }

    &__dialog {
        @extend %bentoCardElevated;
        @extend %flexColumn;
        @extend %animDropdownFadeIn;
        position: relative;
        z-index: 2;
        width: 100%;
        max-width: 112rem;
        max-height: calc(100vh - 4rem);
        overflow-y: auto;
        padding: 3.2rem 3.6rem;
        border-radius: 3rem;
        box-shadow: 0 2.4rem 6.4rem var(--shadow-color);
        gap: 2.2rem;

        @include abs.screen(xl) {
            max-width: 96rem;
            padding: 2.6rem 2.8rem;
        }

        @include abs.screen(lg) {
            max-width: 76rem;
            padding: 2.2rem;
        }

        @include abs.screen(sm) {
            padding: 1.6rem;
            border-radius: 2rem;
            gap: 1.6rem;
            max-height: calc(100vh - 2rem);
        }
    }

    &__header {
        @extend %flexBetween;
        align-items: center;
        flex-wrap: wrap;
        gap: 2rem;
        padding-top: 0.4rem;
        padding-bottom: 2.2rem;
        border-bottom: 1px solid var(--border-color);
    }

    &__title-wrap {
        @extend %flexColumn;
        gap: 1rem;
    }

    &__badge {
        @extend %pillBadge;
        width: fit-content;
        padding: 0.45rem 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-weight: 700;
        color: var(--primary-color);
        text-transform: uppercase;
        letter-spacing: 0.05em;

        &-icon {
            width: 1.5rem;
            height: 1.5rem;
        }
    }

    &__title {
        font-size: 2.6rem;
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);

        @include abs.screen(sm) {
            font-size: 2rem;
        }
    }

    &__tabs {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 0.6rem;
        padding: 0.5rem;
        min-width: 42rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.6rem;

        @include abs.screen(md) {
            order: 3;
            width: 100%;
            min-width: 0;
        }
    }

    &__tab {
        @extend %inlineFlexCenter;
        height: 4.2rem;
        padding: 0 1.8rem;
        border-radius: 1.2rem;
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %textNoWrap;
        @extend %transTheme;

        &:hover {
            color: var(--text-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        }
    }

    &__close-btn {
        @extend %inlineFlexCenter;
        width: 4.4rem;
        height: 4.4rem;
        border-radius: 1.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.7rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: rotate(90deg);
        }
    }

    // Bộ 4 Cột Đồng Phẳng (Ngày | Tháng | Năm | Chế độ Tháng Nhuận)
    &__control-bar {
        @extend %bentoSubCard;
        padding: 1.8rem 2rem;
        border-radius: 2.2rem;
    }

    &__pickers {
        @extend %gridCols4;
        gap: 1.6rem;

        @include abs.screen(lg) {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.2rem;
        }

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__field {
        @extend %flexColumn;
        gap: 0.6rem;
        position: relative;
    }

    &__label {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 0.04em;
        padding-left: 0.4rem;
    }

    &__dropdown {
        position: relative;
    }

    &__summary {
        @extend %flexBetween;
        height: 4.8rem;
        padding: 0 1.6rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 1.4rem;
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        user-select: none;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
        }

        &-main {
            @extend %flexItemCenter;
            gap: 0.9rem;
        }

        &-icon {
            width: 1.9rem;
            height: 1.9rem;
            opacity: 0.8;
        }
    }

    &__arrow {
        width: 1.6rem;
        height: 1.6rem;
        @extend %transBurgerBar;
    }

    &__dropdown[open] &__summary {
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &__dropdown[open] &__arrow {
        transform: rotate(180deg);
    }

    &__leap-toggle {
        @extend %flexYCenterLeft;
        gap: 1rem;
        width: 100%;
        height: 4.8rem;
        padding: 0 1.6rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 1.4rem;
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        @extend %transTheme;

        &:hover:not(.is-disabled) {
            border-color: var(--primary-color);
        }

        &.is-active {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, rgba(245, 158, 11, 0.1));
            color: var(--primary-color);
        }

        &.is-disabled {
            opacity: 0.7;
            cursor: default;
            background-color: var(--body-bg);
            border-style: dashed;
        }
    }

    &__checkbox {
        width: 1.8rem;
        height: 1.8rem;
        accent-color: var(--primary-color);
        pointer-events: none;
        @extend %flexItemFixed;
    }

    &__leap-text {
        @extend %textEllipsis;
    }

    // Popover Lưới Bento cho Ngày / Tháng / Năm
    &__popover {
        @extend %bentoCardElevated;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        left: 0;
        z-index: 80;
        width: 100%;
        min-width: 28rem;
        padding: 1.4rem;
        border-radius: 1.8rem;
        box-shadow: 0 1.6rem 3.6rem var(--shadow-color);

        &--day {
            min-width: 32rem;

            @include abs.screen(sm) {
                min-width: 100%;
            }
        }

        &--year {
            right: 0;
            left: auto;

            @include abs.screen(md) {
                left: 0;
                right: auto;
            }
        }
    }

    &__popover-head {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-muted);
        text-align: center;
        margin-bottom: 1rem;
        padding-bottom: 0.6rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__year-nav {
        @extend %flexBetween;
        margin-bottom: 1rem;
        padding-bottom: 0.6rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__year-step {
        @extend %inlineFlexCenter;
        width: 3.4rem;
        height: 3.4rem;
        border-radius: 0.8rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__year-range-label {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    &__grid-options {
        display: grid;
        gap: 0.6rem;

        &--days {
            grid-template-columns: repeat(7, 1fr);
        }

        &--months {
            grid-template-columns: repeat(3, 1fr);
        }

        &--years {
            grid-template-columns: repeat(4, 1fr);
        }
    }

    &__option-btn {
        @extend %inlineFlexCenter;
        width: 100%;
        height: 3.8rem;
        padding: 0 0.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1rem;
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }

        &.is-selected {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1rem var(--shadow-color);
        }
    }

    // 3. Khối Bento Dashboard Kết quả
    &__bento-body {
        @extend %flexColumn;
        gap: 1.8rem;
    }

    &__hero-compare {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: 1.8rem;

        @include abs.screen(md) {
            grid-template-columns: 1fr;
            gap: 1.2rem;
        }
    }

    &__date-card {
        @extend %bentoSubCard;
        @extend %flexColumn;
        position: relative;
        overflow: hidden;
        justify-content: space-between;
        min-height: 14.2rem;
        gap: 0.8rem;
        padding: 2.2rem 2.4rem;
        border-width: 1.5px;
        border-radius: 2.2rem;

        &--lunar {
            background-color: var(--body-bg);
            border-color: var(--primary-color);
            box-shadow: 0 0.8rem 2.4rem var(--shadow-color);
        }
    }

    &__date-top {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 1rem;
    }

    &__date-tag {
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 0.04em;
    }

    &__date-badge {
        @extend %pillBadge;
        padding: 0.4rem 1.2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        color: var(--text-color);

        &--primary {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__date-num {
        position: relative;
        z-index: 2;
        font-size: 3.8rem;
        font-weight: 800;
        line-height: 1.05;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;

        @include abs.screen(sm) {
            font-size: 2.8rem;
        }
    }

    &__date-sub {
        position: relative;
        z-index: 2;
        font-size: 1.4rem;
        font-weight: 600;
        color: var(--text-color);
    }

    &__date-watermark {
        position: absolute;
        right: 1.6rem;
        bottom: 1rem;
        width: 6.4rem;
        height: 6.4rem;
        opacity: 0.07;
        pointer-events: none;
    }

    &__date-zodiac {
        @extend %bentoWatermark;
        right: 1.4rem;
        bottom: 0.8rem;
        width: 7rem;
        height: 7rem;
        opacity: 0.22;
        transform: rotate(-8deg);
    }

    &__swap-btn {
        @extend %inlineFlexCenter;
        width: 4.8rem;
        height: 4.8rem;
        border-radius: 50%;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 2rem;
        font-weight: 800;
        box-shadow: 0 0.8rem 2rem var(--shadow-color);
        margin: 0 auto;
        @extend %transInteractive;

        &:hover {
            background-color: var(--primary-hover);
            transform: rotate(180deg) scale(1.08);
        }
    }

    &__stats-grid {
        @extend %gridCols4;
        gap: 1.6rem;

        @include abs.screen(lg) {
            grid-template-columns: repeat(2, 1fr);
        }

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__stat-card {
        @extend %bentoSubCard;
        @extend %bentoInteractive;
        @extend %flexItemCenter;
        position: relative;
        overflow: hidden;
        min-height: 11.6rem;
        gap: 1.5rem;
        padding: 1.8rem 2rem;
        border-radius: 2rem;

        &:hover .converter-modal__stat-bg-zodiac {
            opacity: 0.22;
            transform: scale(1.08) rotate(0deg);
        }
    }

    &__stat-icon-box {
        position: relative;
        z-index: 2;
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 5.2rem;
        height: 5.2rem;
        border-radius: 1.5rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
    }

    &__stat-zodiac {
        width: 3.4rem;
        height: 3.4rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
    }

    &__stat-element-icon {
        width: 2.8rem;
        height: 2.8rem;
        object-fit: contain;
    }

    &__stat-content {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        justify-content: center;
        gap: 0.45rem;
        min-width: 0;
    }

    &__stat-label {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %textNoWrap;
    }

    &__stat-value {
        font-size: 1.8rem;
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);
    }

    &__stat-sub {
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--primary-color);
    }

    &__stat-bg-zodiac {
        @extend %bentoWatermark;
        right: 0.6rem;
        bottom: 0.4rem;
        width: 5.6rem;
        height: 5.6rem;
        opacity: 0.1;
    }

    &__hours-section {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 1.6rem;
        padding: 2rem 2.2rem;
        border-radius: 2.2rem;
    }

    &__hours-head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.2rem;
    }

    &__hours-title-group {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 1.2rem;
    }

    &__fortune-pill {
        @extend %pillBadge;
        gap: 0.7rem;
        padding: 0.5rem 1.4rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.3rem;
        color: var(--text-color);

        &[data-fortune="good"] {
            border-color: rgba(234, 179, 8, 0.5);
            background-color: rgba(234, 179, 8, 0.12);

            .converter-modal__fortune-dot {
                background-color: #eab308;
                box-shadow: 0 0 0 3px rgba(234, 179, 8, 0.25);
            }
        }

        &[data-fortune="bad"] {
            border-color: rgba(107, 114, 128, 0.4);

            .converter-modal__fortune-dot {
                background-color: #6b7280;
            }
        }
    }

    &__fortune-dot {
        width: 0.9rem;
        height: 0.9rem;
        border-radius: 50%;
        background-color: var(--primary-color);
    }

    &__hours-heading {
        font-size: 1.65rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__hours-note {
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__hours-grid {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: 1.4rem;

        @include abs.screen(lg) {
            grid-template-columns: repeat(3, 1fr);
        }

        @include abs.screen(sm) {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
        }
    }

    &__hour-card {
        position: relative;
        overflow: hidden;
        @extend %flexColumn;
        justify-content: space-between;
        min-height: 10.4rem;
        padding: 1.5rem 1.6rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 1.6rem;
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            transform: translateY(-3px);
            box-shadow: 0 0.8rem 1.8rem var(--shadow-color);

            .converter-modal__hour-zodiac {
                opacity: 0.45;
                transform: scale(1.1) rotate(0deg);
            }
        }
    }

    &__hour-top {
        position: relative;
        z-index: 2;
        @extend %flexItemCenter;
        gap: 0.7rem;
    }

    &__hour-dot {
        width: 0.8rem;
        height: 0.8rem;
        border-radius: 50%;
        background-color: #eab308;
        box-shadow: 0 0 0 2px rgba(234, 179, 8, 0.22);
        @extend %flexItemFixed;
    }

    &__hour-name {
        font-size: 1.65rem;
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);
    }

    &__hour-time {
        position: relative;
        z-index: 2;
        margin-top: auto;
        padding-top: 0.8rem;
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__hour-zodiac {
        @extend %bentoWatermark;
        right: 0.6rem;
        bottom: 0.5rem;
        width: 4.6rem;
        height: 4.6rem;
        opacity: 0.2;
        transform: rotate(-8deg);
    }

    // 4. Footer Modal
    &__footer {
        @extend %flexBetween;
        gap: 1.4rem;
        padding-top: 0.4rem;

        @include abs.screen(sm) {
            flex-direction: column;

            .btn {
                width: 100%;
            }
        }
    }

    &__today-btn {
        height: 4.8rem;
        padding: 0 2.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.45rem;
        color: var(--text-color);

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__jump-btn {
        @extend %flexItemFluid;
        height: 4.8rem;
        padding: 0 2.6rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.55rem;
        font-weight: 700;
        box-shadow: 0 0.8rem 2rem var(--shadow-color);

        &:hover {
            background-color: var(--primary-hover);
            transform: translateY(-1px);
        }
    }
}
```

### \_date-time.scss (858 dòng)

```scss
// scss/components/_date-time.scss
// Cụm Bento Pill: Ngày + Giờ + Thời tiết (Open-Meteo) với vòng sáng dạ quang 60s & hệ animation thời tiết
@use "../abstracts" as abs;

@property --datetime-orbit-angle {
    syntax: "<angle>";
    inherits: false;
    initial-value: 0deg;
}

@keyframes datetimeOrbitSpin {
    from {
        --datetime-orbit-angle: 0deg;
    }
    to {
        --datetime-orbit-angle: 360deg;
    }
}

@keyframes wxSunSpin {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}

@keyframes wxMoonRock {
    0%,
    100% {
        transform: rotate(-7deg) scale(1);
    }
    50% {
        transform: rotate(7deg) scale(1.06);
    }
}

@keyframes wxCloudDrift {
    0%,
    100% {
        transform: translateX(-2px);
    }
    50% {
        transform: translateX(2.5px);
    }
}

@keyframes wxRainBob {
    0%,
    100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-2.5px);
    }
}

@keyframes wxStormFlash {
    0%,
    84%,
    100% {
        transform: translateY(0) scale(1);
        opacity: 1;
    }
    42% {
        transform: translateY(-2px) scale(1.03);
    }
    88% {
        transform: translateY(-1px) scale(1.08);
        opacity: 0.72;
    }
    92% {
        transform: translateY(0) scale(1.05);
        opacity: 1;
    }
}

@keyframes wxDotPulse {
    0% {
        box-shadow: 0 0 0 0 color-mix(in srgb, var(--wx-alert-color, var(--primary-color)) 55%, transparent);
    }
    70% {
        box-shadow: 0 0 0 5px transparent;
    }
    100% {
        box-shadow: 0 0 0 0 transparent;
    }
}

@keyframes wxMetricRainTilt {
    0%,
    100% {
        transform: translateY(0) rotate(0deg);
    }
    50% {
        transform: translateY(-1.5px) rotate(-6deg);
    }
}

@keyframes wxMetricAqiBreathe {
    0%,
    100% {
        transform: scale(1);
        opacity: 0.88;
    }
    50% {
        transform: scale(1.1);
        opacity: 1;
    }
}

@keyframes wxMetricWindSway {
    0%,
    100% {
        transform: translateX(-1.5px);
    }
    50% {
        transform: translateX(2.5px);
    }
}

@keyframes wxCardStaggerIn {
    from {
        opacity: 0;
        transform: translateY(0.6rem);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.header__datetime-wrapper {
    position: relative;
    @extend %flexItemCenter;
    gap: 1.2rem;
    height: 4.2rem;
    padding: 0 1.3rem;
    // Khóa nền đặc để lớp dạ quang ::after (z-index: -1) chỉ tỏa ra mép ngoài, không lem vào trong chữ
    background: linear-gradient(var(--bg-surface), var(--bg-surface)), var(--body-bg);
    border: 1px solid var(--border-color);
    border-radius: 99.9rem;
    font-size: 1.35rem;
    font-weight: 600;
    color: var(--text-color);
    @extend %transTheme;

    // Phương án A: Vòng sáng 60s gồm lõi viền nét (::before) + vầng dạ quang ngoài (::after)
    &::before,
    &::after {
        content: "";
        position: absolute;
        border-radius: inherit;
        background: conic-gradient(
            from var(--datetime-orbit-angle),
            transparent 0deg,
            transparent 230deg,
            color-mix(in srgb, var(--primary-color) 36%, transparent) 295deg,
            var(--primary-color) 340deg,
            color-mix(in srgb, var(--primary-color) 30%, #ffffff) 354deg,
            transparent 360deg
        );
        pointer-events: none;
        animation: datetimeOrbitSpin 60s linear infinite;
        animation-delay: var(--orbit-delay, 0s);
    }

    // Lõi viền sáng sắc nét ôm sát mép ngoài pill
    &::before {
        inset: -1.5px;
        z-index: 2;
        padding: 2px;
        -webkit-mask:
            linear-gradient(#ffffff 0 0) content-box,
            linear-gradient(#ffffff 0 0);
        -webkit-mask-composite: xor;
        mask:
            linear-gradient(#ffffff 0 0) content-box,
            linear-gradient(#ffffff 0 0);
        mask-composite: exclude;
    }

    // Dạ quang tỏa gọn phía sau pill (bị nền đặc của pill che bên trong nên không lem vào giờ)
    &::after {
        inset: -2.5px;
        z-index: -1;
        filter: blur(5.5px);
        opacity: 0.5;
        transition: opacity 0.25s ease;
    }

    &:hover {
        border-color: color-mix(in srgb, var(--primary-color) 28%, var(--border-color));

        &::after {
            opacity: 0.85;
        }
    }

    @include abs.screen(xl) {
        gap: 1rem;
        padding: 0 1.1rem;
    }

    @include abs.screen(md) {
        height: 3.8rem;
        padding: 0 0.95rem;
    }

    @include abs.screen(sm) {
        display: none;
    }
}

.header__date-group,
.header__time-group {
    @extend %flexItemCenter;
    gap: 0.7rem;
    @extend %textNoWrap;
}

.header__date-group {
    @include abs.screen(xl) {
        display: none;
    }
}

.header__time-group {
    padding-left: 1.2rem;
    border-left: 1px solid var(--border-color);
    font-variant-numeric: tabular-nums;

    @include abs.screen(xl) {
        padding-left: 0;
        border-left: none;
    }

    @include abs.screen(lg) {
        display: none;
    }
}

// ==========================================================================
// CỤM THỜI TIẾT OPEN-METEO (HOVER: BENTO TOOLTIP | CLICK: POPOVER | TOAST)
// ==========================================================================
.header__weather-group {
    position: relative;
    @extend %flexItemCenter;
    padding-left: 1.2rem;
    border-left: 1px solid var(--border-color);

    @include abs.screen(lg) {
        padding-left: 0;
        border-left: none;
    }

    &[data-severity="rain"] {
        --wx-alert-color: #0ea5e9;
    }

    &[data-severity="warn"] {
        --wx-alert-color: #f59e0b;
    }

    &[data-severity="danger"] {
        --wx-alert-color: var(--color-danger);
    }

    // Animation riêng theo từng kiểu thời tiết cho cả icon Header lẫn icon Hero trong Popover
    &[data-wx-kind="clear-day"] .header__weather-icon,
    &[data-wx-kind="clear-day"] .header__weather-hero-icon {
        animation: wxSunSpin 18s linear infinite;
    }

    &[data-wx-kind="clear-night"] .header__weather-icon,
    &[data-wx-kind="clear-night"] .header__weather-hero-icon {
        animation: wxMoonRock 4.5s ease-in-out infinite;
    }

    &[data-wx-kind="cloudy"] .header__weather-icon,
    &[data-wx-kind="cloudy"] .header__weather-hero-icon,
    &[data-wx-kind="fog"] .header__weather-icon,
    &[data-wx-kind="fog"] .header__weather-hero-icon {
        animation: wxCloudDrift 4.2s ease-in-out infinite;
    }

    &[data-wx-kind="rain"] .header__weather-icon,
    &[data-wx-kind="rain"] .header__weather-hero-icon,
    &[data-wx-kind="heavy-rain"] .header__weather-icon,
    &[data-wx-kind="heavy-rain"] .header__weather-hero-icon {
        animation: wxRainBob 2.4s ease-in-out infinite;
    }

    &[data-wx-kind="storm"] .header__weather-icon,
    &[data-wx-kind="storm"] .header__weather-hero-icon {
        animation: wxStormFlash 3s ease-in-out infinite;
    }
}

.header__weather-details {
    position: relative;

    // Trồi mượt từng thẻ bên trong Popover khi bấm mở
    &[open] .header__weather-hero {
        animation: wxCardStaggerIn 0.28s ease both;
    }

    &[open] .header__weather-metric {
        animation: wxCardStaggerIn 0.3s ease both;

        &:nth-child(1) {
            animation-delay: 0.04s;
        }
        &:nth-child(2) {
            animation-delay: 0.08s;
        }
        &:nth-child(3) {
            animation-delay: 0.12s;
        }
        &:nth-child(4) {
            animation-delay: 0.16s;
        }
    }
}

.header__weather-summary {
    @extend %inlineFlexCenter;
    gap: 0.55rem;
    height: 3.2rem;
    padding: 0 0.5rem;
    border-radius: 99.9rem;
    cursor: pointer;
    user-select: none;
    color: var(--text-color);
    font-variant-numeric: tabular-nums;
    @extend %transTheme;

    &:hover,
    &:focus-visible {
        color: var(--primary-color);
    }

    // Bento Tooltip xổ xuống dưới Header (không bay ra ngoài mép trên màn hình)
    &.has-bento-tooltip > .bento-tooltip {
        top: calc(100% + 1.4rem);
        bottom: auto;
        left: auto;
        right: -1.2rem;
        z-index: 80;
        width: 29rem;
        transform: translateY(-0.5rem);

        &::after {
            top: auto;
            bottom: 100%;
            left: auto;
            right: 2.8rem;
            transform: none;
            border-color: transparent transparent var(--tooltip-border, var(--primary-color)) transparent;
        }
    }

    @media (hover: hover) {
        &.has-bento-tooltip:hover > .bento-tooltip,
        &.has-bento-tooltip:focus-visible > .bento-tooltip {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
    }
}

.header__weather-details[open] .header__weather-summary {
    color: var(--primary-color);

    > .bento-tooltip {
        display: none;
    }
}

.header__weather-icon-wrap {
    position: relative;
    @extend %inlineFlexCenter;
    width: 2.1rem;
    height: 2.1rem;
    @extend %flexItemFixed;
}

.header__weather-icon {
    width: 2.1rem;
    height: 2.1rem;
    object-fit: contain;
    filter: var(--zodiac-filter);
    will-change: transform;
}

.header__weather-dot {
    position: absolute;
    top: -0.2rem;
    right: -0.25rem;
    width: 0.85rem;
    height: 0.85rem;
    border-radius: 50%;
    background-color: var(--wx-alert-color, var(--primary-color));
    border: 1.5px solid var(--bg-surface);
    animation: wxDotPulse 2.2s ease-out infinite;
}

.header__weather-temp {
    font-size: 1.35rem;
    font-weight: 800;
    @extend %textNoWrap;
}

// Tầng 2: Popover chi tiết thời tiết (mở khi click)
.header__weather-popover {
    @extend %bentoCardElevated;
    @extend %flexColumn;
    @extend %animDropdownFadeIn;
    position: absolute;
    top: calc(100% + 1.4rem);
    right: -1.2rem;
    z-index: 78;
    width: 34rem;
    max-width: calc(100vw - 2.4rem);
    padding: 1.5rem;
    gap: 1.2rem;
    border-radius: 2rem;
    box-shadow: 0 1.6rem 3.8rem var(--shadow-color);
    text-align: left;
    white-space: normal;
}

.header__weather-head {
    @extend %flexBetween;
    gap: 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--border-color);
}

.header__weather-place {
    @extend %flexColumn;
    gap: 0.2rem;
    min-width: 0;
}

.header__weather-city {
    font-size: 1.5rem;
    font-weight: 800;
    color: var(--text-color);
    @extend %textEllipsis;
}

.header__weather-desc {
    font-size: 1.2rem;
    font-weight: 600;
    color: var(--text-muted);
}

.header__weather-gps-btn {
    @extend %pillBadge;
    @extend %flexItemFixed;
    height: 3rem;
    padding: 0 1rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--primary-color);
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible {
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: #ffffff;
    }

    &:disabled {
        opacity: 0.6;
        cursor: wait;
    }
}

.header__weather-hero {
    @extend %flexBetween;
    gap: 1rem;
    padding: 1.1rem 1.3rem;
    border-radius: 1.5rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    @extend %transInteractive;

    &:hover {
        border-color: color-mix(in srgb, var(--primary-color) 45%, var(--border-color));
    }
}

.header__weather-hero-main {
    @extend %flexItemCenter;
    gap: 1.1rem;
}

.header__weather-hero-icon {
    width: 4.4rem;
    height: 4.4rem;
    object-fit: contain;
    filter: var(--zodiac-filter);
    will-change: transform;
    @extend %flexItemFixed;
}

.header__weather-hero-temp {
    display: block;
    font-size: 2.4rem;
    font-weight: 800;
    line-height: 1.1;
    color: var(--text-color);
    font-variant-numeric: tabular-nums;
}

.header__weather-feels {
    display: block;
    margin-top: 0.2rem;
    font-size: 1.18rem;
    font-weight: 600;
    color: var(--text-muted);
}

.header__weather-status-pill {
    @extend %pillBadge;
    @extend %flexItemFixed;
    padding: 0.35rem 1rem;
    font-size: 1.15rem;
    font-weight: 800;
    background-color: var(--primary-soft-bg, var(--body-bg));
    border: 1px solid color-mix(in srgb, var(--wx-alert-color, var(--primary-color)) 45%, var(--border-color));
    color: var(--wx-alert-color, var(--primary-color));
}

.header__weather-metrics {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.8rem;
}

.header__weather-metric {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 0.45rem;
    padding: 0.95rem 1.1rem;
    border-radius: 1.3rem;
    @extend %transInteractive;

    strong {
        font-size: 1.34rem;
        font-weight: 800;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
    }

    &:hover {
        border-color: color-mix(in srgb, var(--primary-color) 50%, var(--border-color));
        transform: translateY(-2px);
        box-shadow: 0 0.6rem 1.4rem var(--shadow-color);
    }

    // Animation nhẹ riêng cho từng icon trong 4 ô thông số
    &:nth-child(1) .header__weather-metric-icon {
        animation: wxMetricRainTilt 2.8s ease-in-out infinite;
    }

    &:nth-child(2) .header__weather-metric-icon {
        animation: wxSunSpin 16s linear infinite;
    }

    &:nth-child(3) .header__weather-metric-icon {
        animation: wxMetricAqiBreathe 3s ease-in-out infinite;
    }

    &:nth-child(4) .header__weather-metric-icon {
        animation: wxMetricWindSway 2.6s ease-in-out infinite;
    }
}

.header__weather-metric-head {
    @extend %flexItemCenter;
    gap: 0.65rem;
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--text-muted);
}

.header__weather-metric-icon {
    width: 2rem;
    height: 2rem;
    object-fit: contain;
    filter: var(--zodiac-filter);
    will-change: transform;
    @extend %flexItemFixed;
}

.header__weather-advice {
    padding: 1rem 1.2rem;
    border-radius: 1.2rem;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1px solid color-mix(in srgb, var(--wx-alert-color, var(--primary-color)) 40%, var(--border-color));
    font-size: 1.25rem;
    font-weight: 600;
    line-height: 1.5;
    color: var(--text-color);
}

.header__weather-picker {
    @extend %flexColumn;
    gap: 0.85rem;
}

.header__weather-search {
    position: relative;
    @extend %flexItemCenter;
}

.header__weather-search-icon {
    position: absolute;
    left: 1.1rem;
    width: 1.5rem;
    height: 1.5rem;
    opacity: 0.65;
    pointer-events: none;
}

.header__weather-search-input {
    width: 100%;
    height: 3.4rem;
    padding: 0 1.1rem 0 3.3rem;
    border-radius: 1.1rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-size: 1.22rem;
    font-weight: 600;
    color: var(--text-color);
    @extend %transTheme;

    &::placeholder {
        color: var(--text-muted);
        font-weight: 500;
    }

    &:focus {
        outline: none;
        border-color: var(--primary-color);
        background-color: var(--body-bg);
    }
}

.header__weather-search-results {
    @extend %bentoCardElevated;
    @extend %flexColumn;
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    right: 0;
    z-index: 82;
    max-height: 18rem;
    overflow-y: auto;
    padding: 0.45rem;
    gap: 0.25rem;
    border-radius: 1.3rem;
    box-shadow: 0 1.2rem 2.8rem var(--shadow-color);

    &[hidden] {
        display: none;
    }
}

.header__weather-search-item {
    @extend %flexBetween;
    gap: 0.8rem;
    width: 100%;
    padding: 0.7rem 0.9rem;
    border-radius: 0.9rem;
    text-align: left;
    cursor: pointer;
    @extend %transTheme;

    strong {
        font-size: 1.24rem;
        font-weight: 700;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    span {
        font-size: 1.1rem;
        font-weight: 600;
        color: var(--text-muted);
        @extend %flexItemFixed;
    }

    &:hover,
    &:focus-visible {
        background-color: var(--bg-surface);

        strong {
            color: var(--primary-color);
        }
    }
}

.header__weather-search-empty {
    padding: 0.85rem;
    text-align: center;
    font-size: 1.18rem;
    color: var(--text-muted);
}

.header__weather-region-tabs {
    width: 100%;
}

.header__weather-cities {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.6rem;
}

.header__weather-city-chip {
    @extend %inlineFlexCenter;
    width: 100%;
    height: 3rem;
    padding: 0 0.75rem;
    border-radius: 99.9rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-size: 1.18rem;
    font-weight: 700;
    color: var(--text-muted);
    cursor: pointer;
    @extend %textEllipsis;
    @extend %transTheme;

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
    }
}

.header__weather-foot {
    @extend %flexBetween;
    gap: 0.8rem;
    padding-top: 0.8rem;
    border-top: 1px dashed var(--border-color);
    font-size: 1.12rem;
    color: var(--text-muted);
}

.header__weather-refresh {
    font-size: 1.18rem;
    font-weight: 800;
    color: var(--primary-color);
    cursor: pointer;

    &:hover {
        text-decoration: underline;
    }
}

// Tầng 3: Micro-toast cảnh báo chủ động (nới rộng để không bị cắt chữ)
.header__weather-toast {
    @extend %flexItemCenter;
    @extend %animDropdownFadeIn;
    position: absolute;
    top: calc(100% + 1.2rem);
    right: -1.2rem;
    z-index: 74;
    gap: 0.7rem;
    width: max-content;
    max-width: min(44rem, calc(100vw - 3.2rem));
    padding: 0.75rem 1rem 0.75rem 1.25rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--wx-alert-color, var(--primary-color));
    border-radius: 1.8rem;
    box-shadow: 0 1rem 2.4rem var(--shadow-color);

    &[hidden] {
        display: none;
    }
}

.header__weather-toast-body {
    @extend %flexItemCenter;
    gap: 0.7rem;
    min-width: 0;
    text-align: left;
    cursor: pointer;
    color: var(--text-color);
}

.header__weather-toast-dot {
    width: 0.85rem;
    height: 0.85rem;
    border-radius: 50%;
    background-color: var(--wx-alert-color, var(--primary-color));
    @extend %flexItemFixed;
}

.header__weather-toast-text {
    font-size: 1.22rem;
    font-weight: 700;
    line-height: 1.38;
    white-space: normal;
}

.header__weather-toast-close {
    @extend %inlineFlexCenter;
    @extend %flexItemFixed;
    width: 2.2rem;
    height: 2.2rem;
    border-radius: 50%;
    font-size: 1.1rem;
    font-weight: 800;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background-color: var(--bg-surface);
        color: var(--text-color);
    }
}

@media (prefers-reduced-motion: reduce) {
    .header__datetime-wrapper::before,
    .header__datetime-wrapper::after,
    .header__weather-icon,
    .header__weather-hero-icon,
    .header__weather-dot,
    .header__weather-metric-icon,
    .header__weather-details[open] .header__weather-hero,
    .header__weather-details[open] .header__weather-metric {
        animation: none !important;
    }

    .header__datetime-wrapper::before,
    .header__datetime-wrapper::after {
        opacity: 0;
    }
}
```
