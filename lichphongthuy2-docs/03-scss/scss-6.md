### \_clock-hero.scss (867 dòng)

```scss
// scss/components/_clock-hero.scss
@use "../abstracts" as abs;

.clock-hero {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    justify-content: space-between;
    gap: 2rem;
    padding: 2.8rem 3.2rem;
    border-radius: 2.8rem;
    box-shadow: 0 0.8rem 2.4rem var(--shadow-color);

    @include abs.screen(md) {
        padding: 2rem 1.8rem;
        border-radius: 2rem;
        gap: 1.6rem;
    }

    &__header {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.2rem;
        position: relative;
        z-index: 25;
    }

    &__status-group {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__status-pill {
        @extend %pillBadge;
        gap: 0.8rem;
        height: 4.2rem;
        padding: 0 1.6rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
        }

        &[data-fortune="good"] {
            border-color: var(--status-warn-border, var(--border-color));

            .clock-hero__status-icon {
                @extend %animHoangDaoSun;
            }
        }

        &[data-fortune="bad"] .clock-hero__status-icon {
            @extend %animHacDaoMoon;
        }
    }

    &__status-icon {
        width: 1.85rem;
        height: 1.85rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;
    }

    &__next-pill {
        @extend %pillBadge;
        gap: 0.6rem;
        height: 4.2rem;
        padding: 0 1.4rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1px solid var(--primary-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__next-icon {
        width: 1.5rem;
        height: 1.5rem;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    &__loc-dropdown {
        position: relative;
    }

    &__loc-summary {
        @extend %pillBadge;
        gap: 0.8rem;
        height: 4.2rem;
        padding: 0 1.8rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        user-select: none;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
        }
    }

    &__loc-pin {
        width: 1.8rem;
        height: 1.8rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    &__loc-arrow {
        width: 1.6rem;
        height: 1.6rem;
        @extend %transBurgerBar;
    }

    &__loc-dropdown[open] &__loc-summary {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &__loc-dropdown[open] &__loc-arrow {
        transform: rotate(180deg);
    }

    &__loc-popover {
        @extend %bentoCard;
        @extend %flexColumn;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        left: 50%;
        transform: translateX(-50%);
        z-index: 65;
        width: 33rem;
        max-width: calc(100vw - 3.2rem);
        padding: 1rem;
        border: 1.5px solid var(--primary-color);
        border-radius: 1.8rem;
        box-shadow: 0 1.4rem 3.4rem var(--shadow-color);
        gap: 0.8rem;
    }

    &__loc-search-wrap {
        width: 100%;
    }

    &__loc-search {
        width: 100%;
        height: 3.8rem;
        padding: 0 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.1rem;
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-color);
        @extend %transTheme;

        &:focus {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            outline: none;
        }
    }

    &__loc-menu {
        @extend %flexColumn;
        gap: 0.35rem;
        max-height: 29rem;
        overflow-y: auto;
        padding-right: 0.2rem;
    }

    &__loc-empty {
        padding: 1.4rem 1rem;
        text-align: center;
        font-size: 1.3rem;
        color: var(--text-muted);
    }

    &__loc-option {
        @extend %flexBetween;
        gap: 0.8rem;
        width: 100%;
        padding: 0.85rem 1.1rem;
        border-radius: 1rem;
        font-size: 1.32rem;
        font-weight: 600;
        color: var(--text-color);
        text-align: left;
        @extend %transTheme;

        small {
            font-size: 1.15rem;
            font-weight: 700;
            color: var(--text-muted);
            font-variant-numeric: tabular-nums;
            @extend %textNoWrap;
        }

        &:hover {
            background-color: var(--bg-surface);
            color: var(--primary-color);
        }

        &.is-selected {
            background-color: var(--primary-color);
            color: #ffffff;

            em,
            small {
                color: rgba(255, 255, 255, 0.88);
            }
        }
    }

    &__loc-opt-main {
        @extend %flexColumn;
        gap: 0.1rem;
        min-width: 0;

        strong {
            font-weight: 700;
            @extend %textEllipsis;
        }

        em {
            font-style: normal;
            font-size: 1.12rem;
            color: var(--text-muted);
        }
    }

    &__format-switch {
        @extend %inlineFlexCenter;
        padding: 0.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 99.9rem;
    }

    &__format-btn {
        min-width: 5.2rem;
        height: 3.4rem;
        padding: 0 1.4rem;
        border-radius: 99.9rem;
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %transTheme;

        &:hover {
            color: var(--text-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.3rem 0.9rem var(--shadow-color);
        }
    }

    // Màn hình Đồng hồ Phương án C: Khung thoáng + World Map chuyển động + Vòng cung Mặt trời
    &__stage {
        position: relative;
        overflow: hidden;
        @extend %flexCenter;
        min-height: 41rem;
        padding: 4.8rem 2.4rem 3.2rem;
        border-radius: 2.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        text-align: center;
        @extend %transTheme;

        @include abs.screen(md) {
            min-height: 31rem;
            padding: 3.8rem 1.6rem 2.4rem;
        }

        @include abs.screen(sm) {
            min-height: 25.5rem;
            padding: 3rem 1.2rem 2rem;
            border-radius: 1.8rem;
        }
    }

    // Lớp 1: Khung bản đồ thế giới chuyển động mượt
    &__map-bg {
        position: absolute;
        inset: 0;
        z-index: 1;
        overflow: hidden;
        pointer-events: none;
    }

    &__world-canvas {
        position: absolute;
        left: 0;
        top: 0;
        width: 2000px;
        height: 857px;
        transform-origin: 0 0;
        will-change: transform;
        transition: transform 1.05s cubic-bezier(0.22, 1, 0.36, 1);

        &.is-instant {
            transition: none;
        }
    }

    &__world-svg {
        display: block;
        width: 100%;
        height: 100%;
        overflow: visible;

        // 1A: Lục địa mảng mờ nhẹ + viền mảnh đồng bộ Light/Dark Mode
        path {
            fill: color-mix(in srgb, var(--text-color) 8%, transparent);
            stroke: color-mix(in srgb, var(--text-color) 24%, transparent);
            stroke-width: 0.7;
            stroke-linecap: round;
            stroke-linejoin: round;
            vector-effect: non-scaling-stroke;
            transition:
                fill 0.55s ease,
                stroke 0.55s ease,
                stroke-width 0.55s ease;
        }

        // 2A: Tô sáng nhẹ quốc gia đang chọn theo màu bản mệnh
        path[data-active="true"] {
            fill: color-mix(in srgb, var(--primary-color, #ef4444) 24%, transparent);
            stroke: color-mix(in srgb, var(--primary-color, #ef4444) 70%, transparent);
            stroke-width: 1.15;
        }
    }

    // 2A: Chấm đỏ radar nhấp nháy gắn thẳng vào tọa độ SVG
    &__world-pin {
        transition: opacity 0.35s ease;
    }

    &__pin-pulse {
        fill: none;
        stroke: var(--primary-color, #ef4444);
        stroke-width: 2.2;
        transform-origin: 0 0;
        animation: clockRadarPulse 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;

        &--delay {
            animation-delay: 1.2s;
        }
    }

    &__pin-halo {
        fill: color-mix(in srgb, var(--primary-color, #ef4444) 28%, transparent);
    }

    &__pin-core {
        fill: var(--primary-color, #ef4444);
        stroke: var(--bg-surface);
        stroke-width: 2.5;
    }

    // Lớp 2: Vùng tách nền mờ hình bầu dục ngay sau số (2 cánh trái/phải trong suốt)
    &__vignette {
        position: absolute;
        inset: 0;
        z-index: 2;
        pointer-events: none;
        background: radial-gradient(
            ellipse 34% 52% at 50% 58%,
            var(--bg-surface) 0%,
            color-mix(in srgb, var(--bg-surface) 86%, transparent) 46%,
            color-mix(in srgb, var(--bg-surface) 28%, transparent) 74%,
            transparent 100%
        );

        @include abs.screen(sm) {
            background: radial-gradient(
                ellipse 56% 54% at 50% 60%,
                var(--bg-surface) 0%,
                color-mix(in srgb, var(--bg-surface) 82%, transparent) 52%,
                transparent 100%
            );
        }
    }

    // Lớp 3: Vòng cung quỹ đạo Mặt trời / Mặt trăng (nằm z-index: 5 để Mặt trời/Trăng không bao giờ bị khuất)
    &__solar {
        position: absolute;
        inset: 1.2rem 2rem 1rem;
        z-index: 5;
        pointer-events: none;
        @extend %flexCenter;

        @include abs.screen(md) {
            inset: 1rem 1.2rem 0.8rem;
        }

        @include abs.screen(sm) {
            inset: 0.8rem 0.4rem 0.6rem;
        }

        &.is-night {
            .clock-hero__solar-sun {
                display: none;
            }

            .clock-hero__solar-moon {
                display: block;
            }

            .clock-hero__solar-progress {
                stroke: color-mix(in srgb, var(--primary-color, #ef4444) 36%, var(--text-color));
                opacity: 0.55;
            }

            .clock-hero__solar-halo {
                fill: color-mix(in srgb, var(--primary-color, #ef4444) 22%, var(--text-color));
                opacity: 0.25;
            }

            .clock-hero__solar-orb-bg {
                stroke: color-mix(in srgb, var(--primary-color, #ef4444) 34%, var(--border-color));
            }

            .clock-hero__solar-moon path {
                fill: color-mix(in srgb, var(--primary-color, #ef4444) 48%, var(--text-color));
            }
        }
    }

    &__solar-svg {
        width: 100%;
        height: 100%;
        max-width: 108rem;
        overflow: visible;
    }

    &__solar-track {
        fill: none;
        stroke: color-mix(in srgb, var(--text-color) 15%, transparent);
        stroke-width: 1.8;
        stroke-linecap: round;
    }

    &__solar-progress {
        fill: none;
        stroke: color-mix(in srgb, var(--primary-color, #ef4444) 62%, transparent);
        stroke-width: 2.2;
        stroke-linecap: round;
        transition: stroke 0.35s ease;
    }

    &__solar-anchor {
        fill: color-mix(in srgb, var(--text-color) 28%, transparent);
    }

    &__solar-time {
        font-family: inherit;
        font-size: 15px;
        font-weight: 600;
        letter-spacing: 0.02em;
        fill: color-mix(in srgb, var(--text-color) 56%, transparent);
        font-variant-numeric: tabular-nums;

        @include abs.screen(sm) {
            font-size: 18px;
        }
    }

    &__solar-orb {
        transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &__solar-halo {
        fill: color-mix(in srgb, var(--primary-color, #ef4444) 26%, transparent);
        filter: blur(5px);
    }

    &__solar-orb-bg {
        fill: var(--bg-surface);
        stroke: color-mix(in srgb, var(--primary-color, #ef4444) 42%, transparent);
        stroke-width: 1.4;
    }

    &__solar-sun {
        circle {
            fill: var(--primary-color, #ef4444);
        }

        line {
            stroke: var(--primary-color, #ef4444);
            stroke-width: 1.8;
            stroke-linecap: round;
        }
    }

    &__solar-moon {
        display: none;
    }

    // Lớp 4: Bộ số đồng hồ & Pill tọa độ nằm gọn trong lòng vòng cung
    &__stage-fg {
        position: relative;
        z-index: 4;
        @extend %flexColumnCenterAll;
        gap: 2rem;
        padding-top: 6rem;

        @include abs.screen(md) {
            gap: 1.5rem;
            padding-top: 4.4rem;
        }

        @include abs.screen(sm) {
            gap: 1.1rem;
            padding-top: 3.4rem;
        }
    }

    &__digits-row {
        @extend %inlineFlexCenter;
        align-items: baseline;
        gap: 1.2rem;
    }

    &__digits {
        @extend %inlineFlexCenter;
        align-items: baseline;
        font-size: clamp(5.2rem, 10.6vw, 13.2rem);
        font-weight: 800;
        line-height: 0.92;
        letter-spacing: -0.035em;
        // Màu chữ số đồng bộ theo theme hiện tại và đậm sâu hơn dấu ":"
        color: color-mix(in srgb, var(--primary-color, #ef4444) 74%, var(--text-color));
        font-variant-numeric: tabular-nums;
        text-shadow:
            0 0 2.4rem var(--bg-surface),
            0 0.4rem 1.6rem var(--bg-surface);
    }

    &__colon {
        padding: 0 0.45rem;
        // Cùng tông màu theme nhưng nhạt và dịu hơn chữ số để tạo chiều sâu
        color: color-mix(in srgb, var(--primary-color, #ef4444) 56%, var(--bg-surface));
        animation: pulse 2s ease-in-out infinite;
    }

    &__ampm {
        font-size: clamp(2rem, 3.2vw, 3.4rem);
        font-weight: 800;
        color: color-mix(in srgb, var(--primary-color, #ef4444) 82%, var(--text-color));
        text-transform: uppercase;
    }

    &__coord-badge {
        @extend %pillBadge;
        gap: 0.7rem;
        padding: 0.55rem 1.5rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
        text-decoration: none;
        font-variant-numeric: tabular-nums;
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }
    }

    &__coord-icon {
        width: 1.9rem;
        height: 1.9rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    &__coord-ext {
        font-size: 1.2rem;
        color: var(--primary-color);
        font-weight: 800;
    }

    &__meta {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: 1.6rem;
        padding-top: 1.6rem;
        border-top: 1px solid var(--border-color);
        font-size: 1.35rem;

        @include abs.screen(lg) {
            grid-template-columns: 1fr;
            text-align: center;
        }
    }

    &__meta-col {
        @extend %flexItemCenter;
        gap: 1rem;

        @include abs.screen(lg) {
            justify-content: center;
        }

        &--center {
            @extend %flexColumnCenterAll;
            gap: 0.25rem;
        }

        &--right {
            justify-content: flex-end;

            @include abs.screen(lg) {
                justify-content: center;
            }
        }
    }

    &__meta-icon {
        width: 1.7rem;
        height: 1.7rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    &__meta-label {
        color: var(--text-muted);
        font-weight: 600;
    }

    &__utc-badge,
    &__weather-chip,
    &__lunar-pill {
        @extend %pillBadge;
        gap: 0.55rem;
        padding: 0.45rem 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-color);
        text-decoration: none;
    }

    &__lunar-pill {
        color: var(--primary-color);
    }

    &__sun-line {
        @extend %inlineFlexCenter;
        gap: 0.55rem;
        color: var(--text-color);
        font-weight: 600;
    }

    &__date-line {
        color: var(--text-muted);
        font-weight: 500;
    }
}

// Style bổ sung cho Bento Tooltip gợi ý hành sự (dùng chung ở Hero pill & 12 Canh giờ)
.clock-advice-tooltip {
    width: 34rem !important;
    max-width: calc(100vw - 3.2rem);
}

.clock-tooltip-verdict {
    display: inline-block;
    padding: 0.25rem 0.9rem;
    border-radius: 99.9rem;
    font-size: 1.15rem;
    font-weight: 800;

    &--good {
        background-color: var(--status-good-bg);
        border: 1px solid var(--status-good-border);
        color: var(--status-good-text);
    }

    &--bad {
        background-color: var(--status-bad-bg);
        border: 1px solid var(--status-bad-border);
        color: var(--status-bad-text);
    }

    &--neutral {
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--text-color);
    }
}

.clock-tooltip-actions {
    @extend %flexColumn;
    gap: 0.35rem;
    width: 100%;
    padding: 0.75rem 0.95rem;
    border-radius: 1rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);

    &__row {
        display: block;
        font-size: 1.18rem;
        font-weight: 600;
        line-height: 1.45;
        color: var(--text-color);

        b {
            font-weight: 800;
        }

        &--do b {
            color: var(--status-good-text);
        }

        &--dont b {
            color: var(--status-bad-text);
        }
    }
}

// Dải 6 Thẻ Bento Giờ Quốc Tế
.clock-world-strip {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 1.2rem;
    padding-top: 1.6rem;
    border-top: 1px dashed var(--border-color);

    @include abs.screen(xl) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.8rem;
    }
}

.clock-world-card {
    @extend %bentoSubCard;
    @extend %bentoInteractive;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 0.8rem;
    padding: 1.4rem 1.5rem;
    text-align: left;

    &.is-active {
        background-color: var(--primary-color);
        border-color: var(--primary-hover);
        color: #ffffff;
        box-shadow: 0 0.8rem 2rem var(--shadow-color);

        .clock-world-card__city,
        .clock-world-card__time {
            color: #ffffff;
        }

        .clock-world-card__utc,
        .clock-world-card__tag {
            color: rgba(255, 255, 255, 0.9);
        }

        .clock-world-card__period-icon {
            filter: brightness(0) invert(1);
        }
    }

    &__top,
    &__bottom {
        @extend %flexBetween;
        width: 100%;
        gap: 0.6rem;
    }

    &__bottom {
        align-items: baseline;
    }

    &__city {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__utc {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %textNoWrap;
    }

    &__time {
        font-size: 2.15rem;
        font-weight: 800;
        line-height: 1;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__tag {
        @extend %inlineFlexCenter;
        gap: 0.4rem;
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %textNoWrap;
    }

    &__period-icon {
        width: 1.45rem;
        height: 1.45rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }
}

@media (prefers-reduced-motion: reduce) {
    .clock-hero__status-icon,
    .clock-hero__pin-pulse {
        animation: none !important;
    }

    .clock-hero__world-canvas,
    .clock-hero__solar-orb {
        transition: none !important;
    }
}
```

### \_clock-pillars.scss (505 dòng)

```scss
// scss/components/_clock-pillars.scss
@use "../abstracts" as abs;

@keyframes clockPillarFloat {
    0%,
    100% {
        transform: translateY(0) scale(1);
    }
    50% {
        transform: translateY(-3.5px) scale(1.06);
    }
}

@keyframes clockPillarHoverBounce {
    0%,
    100% {
        transform: translateY(0) rotate(0deg) scale(1);
    }
    50% {
        transform: translateY(-3px) rotate(6deg) scale(1.1);
    }
}

.clock-location-card {
    @extend %bentoCard;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 1.5rem;
    height: 100%;
    padding: 2.4rem 2.6rem;

    &__eyebrow-row {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__eyebrow {
        font-size: 1.2rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--primary-color);
    }

    &__map-link {
        @extend %pillBadge;
        gap: 0.45rem;
        padding: 0.35rem 1.05rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.18rem;
        font-weight: 700;
        color: var(--text-color);
        text-decoration: none;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
            background-color: var(--body-bg);
            transform: translateY(-1px);
        }
    }

    &__map-icon {
        width: 1.4rem;
        height: 1.4rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
    }

    &__city {
        margin-top: 0.6rem;
        font-size: clamp(2.4rem, 2.9vw, 3.3rem);
        font-weight: 800;
        line-height: 1.15;
        color: var(--text-color);
    }

    &__quote {
        margin-top: 0.6rem;
        font-size: 1.3rem;
        line-height: 1.5;
        color: var(--text-muted);
    }

    &__stats {
        @extend %gridCols2;
        gap: 1rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__stat-box {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 0.25rem;
        padding: 1.1rem 1.3rem;
        border-radius: 1.4rem;
    }

    &__stat-label {
        font-size: 1.15rem;
        color: var(--text-muted);
    }

    &__stat-val {
        font-size: 1.32rem;
        font-weight: 700;
        color: var(--text-color);
    }
}

// Khối Đo Năng Lượng Canh Giờ (<meter>)
.clock-energy {
    @extend %flexColumn;
    gap: 0.75rem;
    padding: 1.35rem 1.55rem;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1px solid var(--primary-color);
    border-radius: 1.8rem;
    @extend %transTheme;

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__title-wrap {
        @extend %flexItemCenter;
        gap: 0.8rem;
    }

    &__icon {
        width: 2rem;
        height: 2rem;
        object-fit: contain;
        filter: var(--icon-filter);
    }

    &__label {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__badge {
        @extend %pillBadge;
        padding: 0.3rem 1rem;
        background-color: var(--primary-color);
        color: #ffffff;
    }

    &__meter {
        width: 100%;
        height: 0.95rem;
        border-radius: 99.9rem;
        overflow: hidden;
        accent-color: var(--primary-color);

        &::-webkit-meter-bar {
            background: var(--body-bg);
            border-radius: 99.9rem;
            border: 1px solid var(--border-color);
        }

        &::-webkit-meter-optimum-value,
        &::-webkit-meter-suboptimum-value,
        &::-webkit-meter-even-less-good-value {
            background: var(--primary-color);
            border-radius: 99.9rem;
        }
    }

    &__desc {
        font-size: 1.24rem;
        font-weight: 600;
        line-height: 1.45;
        color: var(--text-muted);
    }
}

// Khối Gợi Ý Hành Sự Cá Nhân Hóa (Thay thế 4 chip địa danh thừa)
.clock-advice-box {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 0.85rem;
    padding: 1.4rem 1.55rem;
    border-radius: 1.8rem;
    border-width: 1.5px;

    &[data-verdict="good"] {
        border-color: var(--status-good-border);

        .clock-advice-box__verdict {
            background-color: var(--status-good-bg);
            border-color: var(--status-good-border);
            color: var(--status-good-text);
        }
    }

    &[data-verdict="bad"] {
        border-color: var(--status-bad-border);

        .clock-advice-box__verdict {
            background-color: var(--status-bad-bg);
            border-color: var(--status-bad-border);
            color: var(--status-bad-text);
        }
    }

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.6rem;
    }

    &__title {
        font-size: 1.25rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--primary-color);
    }

    &__verdict {
        @extend %pillBadge;
        padding: 0.25rem 0.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.12rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__personal {
        font-size: 1.25rem;
        font-weight: 700;
        line-height: 1.45;
        color: var(--text-color);
    }

    &__rows {
        @extend %flexColumn;
        gap: 0.4rem;
    }

    &__line {
        font-size: 1.22rem;
        font-weight: 600;
        line-height: 1.45;
        color: var(--text-muted);

        strong {
            font-weight: 800;
            color: var(--text-color);
        }

        &--do strong {
            color: var(--status-good-text);
        }

        &--dont strong {
            color: var(--status-bad-text);
        }
    }

    &__foot {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
        padding-top: 0.7rem;
        border-top: 1px dashed var(--border-color);
    }

    &__cta {
        font-size: 1.18rem;
        font-weight: 800;
        color: var(--primary-color);
        text-decoration: none;

        &:hover {
            text-decoration: underline;
        }

        &[hidden] {
            display: none !important;
        }
    }

    &__detail-btn {
        margin-left: auto;
        font-size: 1.18rem;
        font-weight: 800;
        color: var(--text-color);
        cursor: pointer;
        @extend %transTheme;

        &:hover {
            color: var(--primary-color);
        }
    }
}

// 4 Ô Bento Tứ Trụ có Animation Icon Con Giáp & Bấm mở Modal giải thích
.clock-pillars {
    height: 100%;

    &__grid {
        @extend %gridCols2;
        gap: 1.6rem;
        height: 100%;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }
}

.clock-pillar-card {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    overflow: hidden;
    justify-content: space-between;
    gap: 1.4rem;
    padding: 2.2rem;
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-3px);
        box-shadow: 0 1rem 2.4rem var(--shadow-color);

        .clock-pillar-card__bg-zodiac {
            opacity: 0.24;
            transform: scale(1.08) rotate(0deg);
        }

        .clock-pillar-card__zodiac {
            animation: clockPillarHoverBounce 0.9s ease-in-out infinite;
        }

        .clock-pillar-card__hint {
            opacity: 1;
            transform: translateX(0);
        }
    }

    &--highlight {
        background-color: var(--primary-color);
        border-color: var(--primary-hover);
        color: #ffffff;
        box-shadow: 0 0.8rem 2.2rem var(--shadow-color);

        .clock-pillar-card__tag,
        .clock-pillar-card__range,
        .clock-pillar-card__canchi,
        .clock-pillar-card__sub,
        .clock-pillar-card__napam,
        .clock-pillar-card__hint {
            color: #ffffff;
        }

        .clock-pillar-card__icon-box {
            background-color: rgba(255, 255, 255, 0.18);
            border-color: rgba(255, 255, 255, 0.35);
        }

        .clock-pillar-card__zodiac {
            filter: brightness(0) invert(1);
            animation: clockPillarFloat 2.8s ease-in-out infinite;
        }

        .clock-pillar-card__badge {
            background-color: rgba(255, 255, 255, 0.22);
            color: #ffffff;
        }

        .clock-pillar-card__bg-zodiac {
            opacity: 0.18;
            filter: var(--zodiac-filter-active);
        }
    }

    &__head,
    &__foot {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__foot-right {
        @extend %flexItemCenter;
        gap: 0.65rem;
    }

    &__hint {
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--primary-color);
        opacity: 0.72;
        transform: translateX(-2px);
        transition:
            opacity 0.2s ease,
            transform 0.2s ease;
    }

    &__body {
        position: relative;
        z-index: 2;
        @extend %flexItemCenter;
        gap: 1.4rem;
    }

    &__icon-box {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 5.4rem;
        height: 5.4rem;
        border-radius: 1.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
    }

    &__zodiac {
        width: 3.6rem;
        height: 3.6rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        will-change: transform;
    }

    &__title-group {
        @extend %flexColumn;
        gap: 0.25rem;
        min-width: 0;
    }

    &__tag {
        font-size: 1.3rem;
        font-weight: 700;
        text-transform: uppercase;
        color: var(--text-muted);
    }

    &__range {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
    }

    &__canchi {
        font-size: 2.6rem;
        font-weight: 800;
        line-height: 1.1;
        color: var(--primary-color);
    }

    &__sub {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &__napam {
        font-size: 1.35rem;
        font-weight: 600;
        color: var(--text-color);
    }

    &__badge {
        @extend %pillBadge;
        padding: 0.4rem 1rem;
        background-color: var(--bg-surface);
        font-weight: 700;
        color: var(--text-color);
    }

    &__bg-zodiac {
        @extend %bentoWatermark;
        right: 0.8rem;
        bottom: 0.6rem;
        width: 6.8rem;
        height: 6.8rem;
        opacity: 0.11;
    }
}

@media (prefers-reduced-motion: reduce) {
    .clock-pillar-card__zodiac {
        animation: none !important;
    }
}
```

### \_clock-zodiac.scss (306 dòng)

```scss
// scss/components/_clock-zodiac.scss
@use "../abstracts" as abs;

.clock-zodiac-section {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    gap: 1.8rem;
    padding: 2.6rem;

    @include abs.screen(sm) {
        padding: 1.6rem;
    }

    &__header {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.4rem;
    }

    &__title {
        font-size: 2rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.4rem;
        font-size: 1.35rem;
        color: var(--text-muted);
    }

    &__filters {
        @extend %flexWrapGap;
    }

    &__filter-btn {
        @extend %filterChip;
        gap: 0.7rem;
        height: 3.8rem;
        border-width: 1px;
        font-size: 1.3rem;
        font-weight: 700;

        &[data-hour-filter="good"] .clock-zodiac-section__dao-icon {
            @extend %animHoangDaoSun;
        }

        &[data-hour-filter="bad"] .clock-zodiac-section__dao-icon {
            @extend %animHacDaoMoon;
        }

        &:hover,
        &.is-active {
            .clock-zodiac-section__dao-icon {
                filter: brightness(0) invert(1);
            }
        }
    }

    &__dao-icon {
        width: 1.75rem;
        height: 1.75rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;
    }
}

.clock-zodiac-grid {
    @extend %gridCols4;
    gap: 1.4rem;

    @include abs.screen(xl) {
        grid-template-columns: repeat(3, 1fr);
    }

    @include abs.screen(md) {
        grid-template-columns: repeat(2, 1fr);
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

// overflow: visible để Bento Tooltip gợi ý hành sự bật lên không bị cắt mép
.clock-zodiac-card {
    @extend %bentoSubCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    justify-content: space-between;
    min-height: 13.4rem;
    padding: 1.7rem 1.8rem;
    border-radius: 2rem;
    text-align: left;
    cursor: pointer;
    @extend %transInteractive;

    &__bg {
        @extend %absCover;
        overflow: hidden;
        border-radius: inherit;
        pointer-events: none;
        z-index: 1;
    }

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-3px);
        box-shadow: 0 0.8rem 2rem var(--shadow-color);
        z-index: 45;

        .clock-zodiac-card__img {
            opacity: 0.45;
            transform: scale(1.08) rotate(0deg);
        }
    }

    &.is-current {
        background-color: var(--primary-color);
        border-color: var(--primary-hover);
        color: #ffffff;
        box-shadow: 0 1rem 2.6rem var(--shadow-color);

        .clock-zodiac-card__name,
        .clock-zodiac-card__canchi,
        .clock-zodiac-card__fortune,
        .clock-zodiac-card__lucdieu {
            color: #ffffff;
        }

        .clock-zodiac-card__utc {
            color: rgba(255, 255, 255, 0.88);
        }

        .clock-zodiac-card__element-tag {
            background-color: rgba(255, 255, 255, 0.2);
            border-color: rgba(255, 255, 255, 0.35);
            color: #ffffff;
        }

        .clock-zodiac-card__dao-icon {
            filter: brightness(0) invert(1);
        }

        .clock-zodiac-card__img {
            opacity: 0.26;
            filter: brightness(0) invert(1);
        }

        // Khóa lại màu chữ bên trong Tooltip khi thẻ nền đang là màu chính
        .bento-tooltip {
            color: var(--tooltip-text, var(--text-color));
        }
    }

    &.is-selected:not(.is-current) {
        border: 2px solid var(--primary-color);
        background-color: var(--primary-soft-bg, var(--body-bg));
        box-shadow: 0 0.6rem 1.8rem var(--shadow-color);
    }

    &.is-dimmed {
        opacity: 0.22;
        transform: scale(0.97);
    }

    &__top,
    &__bottom {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 0.6rem;
        width: 100%;
    }

    &__bottom {
        align-items: flex-end;
        margin-top: auto;
    }

    &__name-wrap {
        @extend %flexItemCenter;
        gap: 0.55rem;
        min-width: 0;
    }

    &__state-pill {
        padding: 0.16rem 0.65rem;
        border-radius: 99.9rem;
        font-size: 1rem;
        font-weight: 800;
        line-height: 1.2;
        @extend %textNoWrap;

        &--live {
            background-color: rgba(255, 255, 255, 0.24);
            border: 1px solid rgba(255, 255, 255, 0.45);
            color: #ffffff;
        }

        &--view {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__mid {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.35rem;
        margin: 0.4rem 0;
    }

    &__name {
        font-size: 1.45rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__utc {
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
        @extend %textNoWrap;
    }

    &__element-tag {
        display: inline-block;
        width: fit-content;
        padding: 0.2rem 0.85rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__lucdieu {
        font-size: 1.22rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__canchi {
        font-size: 2.55rem;
        font-weight: 800;
        line-height: 1.05;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
    }

    &__fortune {
        @extend %inlineFlexCenter;
        gap: 0.45rem;
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-muted);

        &--good {
            color: var(--status-warn-text, #b45309);
        }
    }

    &__dao-icon {
        width: 1.6rem;
        height: 1.6rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;

        &[data-dao-type="good"] {
            @extend %animHoangDaoSun;
        }

        &[data-dao-type="bad"] {
            @extend %animHacDaoMoon;
        }
    }

    &__img {
        @extend %bentoWatermark;
        right: 0.8rem;
        bottom: 0.6rem;
        width: 5.4rem;
        height: 5.4rem;
        opacity: 0.16;
        transform: scale(0.88) rotate(-8deg);
    }
}

@media (prefers-reduced-motion: reduce) {
    .clock-zodiac-section__dao-icon,
    .clock-zodiac-card__dao-icon {
        animation: none !important;
    }
}
```
