# \_tuvi-reader.scss

```scss
// scss/pages/_tuvi-reader.scss
// Tổng quan dễ hiểu, Thẻ Chính Tinh SVG 3D, Glider Tab, 6 Trụ Cột Animation & Tooltip
@use "../abstracts" as abs;

@keyframes tuviCardRise {
    from {
        opacity: 0;
        transform: translateY(1rem);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes tuviDashFlow {
    to {
        stroke-dashoffset: -12;
    }
}

@keyframes tuviOrbitSpin {
    from {
        transform: translate(-50%, -50%) rotate(0deg);
    }
    to {
        transform: translate(-50%, -50%) rotate(360deg);
    }
}

@keyframes tuviDotBeat {
    0%,
    100% {
        transform: scale(1);
        opacity: 0.9;
    }
    50% {
        transform: scale(1.25);
        opacity: 1;
    }
}

@keyframes tuviShimmer {
    0% {
        background-position: 200% 0;
    }
    100% {
        background-position: -200% 0;
    }
}

.tuvi-anim-rise {
    animation: tuviCardRise 0.36s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.tuvi-ico-img {
    display: inline-block;
    flex-shrink: 0;
    object-fit: contain;
    filter: var(--zodiac-filter);
}

// ==================== 1. THANH CHUYỂN 2 GÓC NHÌN (CÓ GLIDER TRƯỢT) ====================
.tuvi-mode-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1.2rem;
    margin-bottom: 1.6rem;
    padding: 0.85rem 1.2rem;
    border-radius: 1.8rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    box-shadow: 0 0.4rem 1.4rem var(--shadow-color);

    &__tabs {
        position: relative;
        display: inline-flex;
        align-items: center;
        padding: 0.35rem;
        border-radius: 1.3rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        gap: 0.35rem;

        .tuvi-glider {
            top: 0.35rem;
            bottom: 0.35rem;
        }

        &.has-glider {
            .tuvi-glider {
                opacity: 1;
            }
            .tuvi-mode-bar__tab.is-active {
                background-color: transparent;
                box-shadow: none;
            }
        }

        @include abs.screen(sm) {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    &__tab {
        position: relative;
        z-index: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.65rem;
        height: 3.8rem;
        padding: 0 1.6rem;
        border-radius: 1rem;
        font-size: 1.32rem;
        font-weight: 800;
        color: var(--text-muted);
        cursor: pointer;
        transition: color 0.22s ease;

        &:hover {
            color: var(--primary-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        }

        @include abs.screen(sm) {
            padding: 0 0.8rem;
            font-size: 1.22rem;
        }
    }

    &__hint {
        font-size: 1.26rem;
        font-weight: 600;
        color: var(--text-muted);

        @include abs.screen(md) {
            display: none;
        }
    }
}

.tuvi-view-pane[hidden] {
    display: none;
}

// ==================== 2. POPUP TOOLTIP SAO (TÁI SỬ DỤNG TOKEN --tooltip-* TOÀN SITE) ====================
.tuvi-star-tooltip {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 950;
    width: min(30rem, calc(100vw - 2.4rem));
    padding: 1.15rem 1.35rem;
    border-radius: 1.5rem;
    background-color: var(--tooltip-bg);
    border: 1.5px solid var(--tooltip-border);
    color: var(--tooltip-text);
    box-shadow: 0 1.2rem 3rem var(--shadow-color);
    pointer-events: none;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    animation: tuviCardRise 0.16s ease both;

    &[hidden] {
        display: none;
    }

    &__head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.6rem;
    }

    &__name {
        font-size: 1.42rem;
        font-weight: 800;
        color: var(--tooltip-text);
    }

    &__tag {
        padding: 0.15rem 0.7rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        color: var(--primary-color);
        font-size: 1.08rem;
        font-weight: 800;
        white-space: nowrap;
    }

    &__text {
        font-size: 1.25rem;
        line-height: 1.48;
        color: var(--tooltip-text);
    }

    &__hint {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-muted);
    }
}

// ==================== 3. VÒNG QUỸ ĐẠO CSS + FOCUS THIÊN BÀN + TAB CỘT PHẢI CÓ GLIDER ====================
.tuvi-center__orbit {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 34rem;
    height: 34rem;
    border-radius: 50%;
    border: 1.5px dashed color-mix(in srgb, var(--primary-color) 18%, transparent);
    pointer-events: none;
    z-index: 0;
    animation: tuviOrbitSpin 90s linear infinite;

    &::after {
        content: "";
        position: absolute;
        inset: 4.5rem;
        border-radius: 50%;
        border: 1px solid color-mix(in srgb, var(--primary-color) 11%, transparent);
    }

    @include abs.screen(lg) {
        display: none;
    }
}

.tuvi-line-flow {
    animation: tuviDashFlow 1.8s linear infinite;
}

.tuvi-node-beat {
    transform-box: fill-box;
    transform-origin: center;
    animation: tuviDotBeat 2s ease-in-out infinite;
}

.tuvi-center__focus {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    text-align: left;

    &-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.8rem;
    }

    &-title {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        font-size: 1.42rem;
        font-weight: 800;
        color: var(--text-color);

        img {
            width: 1.85rem;
            height: 1.85rem;
        }

        small {
            font-size: 1.15rem;
            font-weight: 700;
            color: var(--text-muted);
        }
    }

    &-score {
        padding: 0.22rem 0.8rem;
        border-radius: 99.9rem;
        background-color: var(--primary-soft-bg);
        color: var(--primary-color);
        font-size: 1.18rem;
        font-weight: 800;
        white-space: nowrap;
    }

    &-desc {
        font-size: 1.24rem;
        line-height: 1.48;
        color: var(--text-muted);
    }

    &-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 0.6rem;
        padding-top: 0.35rem;
        border-top: 1px dashed var(--border-color);
    }

    &-meta {
        font-size: 1.14rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &-btn {
        font-size: 1.18rem;
        font-weight: 800;
        color: var(--primary-color);
        cursor: pointer;

        &:hover {
            text-decoration: underline;
        }
    }
}

.tuvi-side-tabs {
    position: relative;
    display: inline-flex;
    padding: 0.3rem;
    border-radius: 1.2rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    gap: 0.3rem;

    .tuvi-glider {
        border-radius: 0.95rem;
        background-color: var(--body-bg);
        box-shadow: 0 0.2rem 0.7rem var(--shadow-color);
    }

    &.has-glider {
        .tuvi-glider {
            opacity: 1;
        }
        .tuvi-side-tabs__btn.is-active {
            background-color: transparent;
            box-shadow: none;
        }
    }

    &__btn {
        position: relative;
        z-index: 1;
        height: 3.3rem;
        padding: 0 1.25rem;
        border-radius: 0.95rem;
        font-size: 1.22rem;
        font-weight: 800;
        color: var(--text-muted);
        white-space: nowrap;
        cursor: pointer;
        transition: color 0.22s ease;

        &.is-active {
            background-color: var(--body-bg);
            color: var(--primary-color);
            box-shadow: 0 0.2rem 0.7rem var(--shadow-color);
        }
    }
}

.tuvi-side-pane[hidden] {
    display: none;
}

.tuvi-detail__deep-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.8rem;
    padding-top: 0.4rem;
}

// ==================== 4. HERO 2 CỘT: THẺ SVG CHÍNH TINH + TÓM TẮT 30 GIÂY ====================
.tuvi-hero-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    width: 100%;
    max-width: 28rem;
    margin: 0 auto;

    &__stage {
        position: relative;
        width: 100%;
        aspect-ratio: 2 / 3;
        perspective: 1200px;
    }

    &__tilt {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 1.6rem;
        overflow: hidden;
        background-color: #0f1a2e;
        box-shadow:
            0 1.6rem 3.4rem rgba(9, 17, 32, 0.34),
            0 0 0 1px rgba(212, 175, 55, 0.35);
        transform: rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg));
        transform-style: preserve-3d;
        transition:
            transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.32s ease;
        cursor: pointer;

        &:hover {
            box-shadow:
                0 2.2rem 4.2rem rgba(9, 17, 32, 0.44),
                0 0 0 1px rgba(245, 225, 164, 0.58);
        }

        // Vệt sáng nhẹ khi rê chuột trên thẻ
        &::after {
            content: "";
            position: absolute;
            inset: 0;
            pointer-events: none;
            background: radial-gradient(
                circle at var(--glare-x, 50%) var(--glare-y, 30%),
                rgba(255, 244, 204, 0.16),
                transparent 58%
            );
            opacity: 0;
            transition: opacity 0.25s ease;
        }

        &:hover::after {
            opacity: 1;
        }

        > svg.tuvi-svg {
            display: block;
            width: 100%;
            height: 100%;
        }
    }

    &__skeleton {
        width: 100%;
        height: 100%;
        background: linear-gradient(100deg, #0f1a2e 25%, #1d3154 50%, #0f1a2e 75%);
        background-size: 200% 100%;
        animation: tuviShimmer 1.4s ease-in-out infinite;
    }

    &__fallback {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0.6rem;
        height: 100%;
        padding: 2rem;
        text-align: center;
        color: #f5e1a4;
        background: radial-gradient(circle at 50% 40%, #192a49 0%, #0f1a2e 75%);

        strong {
            font-size: 2.2rem;
            font-weight: 800;
            letter-spacing: 0.08em;
        }

        span {
            font-size: 1.24rem;
            color: #d8c8a0;
        }

        small {
            margin-top: 0.6rem;
            font-size: 1.1rem;
            opacity: 0.72;
        }
    }

    &__switcher {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.35rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
    }

    &__switch-btn {
        height: 3rem;
        padding: 0 1.2rem;
        border-radius: 99.9rem;
        font-size: 1.18rem;
        font-weight: 800;
        color: var(--text-muted);
        cursor: pointer;
        transition:
            background-color 0.2s ease,
            color 0.2s ease;

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__caption {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-muted);
        text-align: center;
    }
}

// Trên thiết bị cảm ứng: tắt filter feTurbulence nặng để giữ cuộn 60fps
@media (hover: none) {
    .tuvi-hero-card__tilt > svg.tuvi-svg rect[filter] {
        display: none;
    }
}

// ==================== 5. 6 TRỤ CỘT CỐT LÕI (CÓ ANIMATION QUÉT THANH & ĐẾM SỐ) ====================
.tuvi-pillars {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.4rem;

    @include abs.screen(lg) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }

    &__card {
        display: flex;
        flex-direction: column;
        gap: 0.9rem;
        padding: 1.8rem;
        border-radius: 2rem;
        background-color: var(--body-bg);
        border: 1.5px solid var(--border-color);
        box-shadow: 0 0.6rem 1.8rem var(--shadow-color);
        text-align: left;
        cursor: pointer;
        animation: tuviCardRise 0.38s cubic-bezier(0.22, 1, 0.36, 1) both;
        transition:
            border-color 0.2s ease,
            transform 0.2s ease,
            box-shadow 0.2s ease;

        &:nth-child(2) {
            animation-delay: 0.04s;
        }
        &:nth-child(3) {
            animation-delay: 0.08s;
        }
        &:nth-child(4) {
            animation-delay: 0.12s;
        }
        &:nth-child(5) {
            animation-delay: 0.16s;
        }
        &:nth-child(6) {
            animation-delay: 0.2s;
        }

        &:hover {
            border-color: var(--primary-color);
            transform: translateY(-3px);
            box-shadow: 0 1.2rem 2.6rem var(--shadow-color);

            .tuvi-pillars__icon-box {
                transform: scale(1.08) rotate(-4deg);
            }
        }
    }

    &__top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }

    &__brand {
        display: flex;
        align-items: center;
        gap: 1rem;
        min-width: 0;
    }

    &__icon-box {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 4.4rem;
        height: 4.4rem;
        border-radius: 1.35rem;
        background-color: var(--primary-soft-bg);
        transition: transform 0.25s ease;

        img {
            width: 2.3rem;
            height: 2.3rem;
        }
    }

    &__name {
        display: block;
        font-size: 1.6rem;
        font-weight: 800;
        color: var(--text-color);
        line-height: 1.2;
    }

    &__sub {
        display: block;
        margin-top: 0.15rem;
        font-size: 1.18rem;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__score {
        font-size: 2rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__track {
        width: 100%;
        height: 0.8rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        overflow: hidden;
    }

    // Khởi tạo 0% để JS kích hoạt animation trượt 0% -> score% mượt mà
    &__fill {
        display: block;
        width: 0%;
        height: 100%;
        border-radius: 99.9rem;
        background-color: var(--primary-color);
        transition: width 0.78s cubic-bezier(0.22, 1, 0.36, 1);

        &.is-high {
            background-color: var(--color-success);
        }
        &.is-mid {
            background-color: var(--primary-color);
        }
        &.is-low {
            background-color: var(--color-warning);
        }
    }

    &__desc {
        font-size: 1.28rem;
        line-height: 1.48;
        color: var(--text-muted);
    }

    &__cta {
        margin-top: auto;
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--primary-color);
    }
}

.tuvi-plain {
    display: flex;
    flex-direction: column;
    gap: 1.8rem;

    &__hero {
        display: grid;
        grid-template-columns: minmax(22rem, 28rem) minmax(0, 1fr);
        align-items: center;
        gap: 2.8rem;
        padding: 2.4rem 2.6rem;
        border-radius: 2.4rem;
        background:
            radial-gradient(
                circle at 100% 0%,
                color-mix(in srgb, var(--primary-color) 11%, transparent),
                transparent 55%
            ),
            var(--body-bg);
        border: 1.5px solid color-mix(in srgb, var(--primary-color) 35%, var(--border-color));
        box-shadow: 0 0.8rem 2.4rem var(--shadow-color);

        @include abs.screen(md) {
            grid-template-columns: 1fr;
            gap: 2rem;
            padding: 1.8rem;
            border-radius: 2rem;
        }
    }

    &__hero-info {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        min-width: 0;
    }

    &__eyebrow {
        font-size: 1.15rem;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--primary-color);
    }

    &__title {
        font-size: 2.5rem;
        font-weight: 800;
        color: var(--text-color);
        line-height: 1.24;

        @include abs.screen(sm) {
            font-size: 1.95rem;
        }
    }

    &__lead {
        font-size: 1.44rem;
        line-height: 1.62;
        color: var(--text-muted);

        strong {
            color: var(--text-color);
        }
    }

    &__star-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 0.6rem;
    }

    &__star-chip {
        padding: 0.35rem 1.05rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-color);

        &--accent {
            background-color: var(--primary-soft-bg);
            border-color: color-mix(in srgb, var(--primary-color) 40%, transparent);
            color: var(--primary-color);
        }
    }

    &__hero-actions {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.85rem;
        padding-top: 0.4rem;

        @include abs.screen(sm) {
            width: 100%;

            .tuvi-btn {
                flex: 1 1 auto;
            }
        }
    }

    &__grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1.8rem;

        @include abs.screen(lg) {
            grid-template-columns: 1fr;
        }
    }
}

.tuvi-chapter {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1.4rem;
    padding: 2.2rem;
    border-radius: 2.2rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    box-shadow: 0 0.8rem 2.2rem var(--shadow-color);
    animation: tuviCardRise 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;

    &--wide {
        grid-column: 1 / -1;
    }

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 1.8rem;
    }

    &__head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 1rem;
        padding-bottom: 1.2rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__title-wrap {
        display: flex;
        align-items: flex-start;
        gap: 1.1rem;
        min-width: 0;
    }

    &__num {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 4.4rem;
        height: 4.4rem;
        border-radius: 1.35rem;
        background-color: var(--primary-soft-bg);
        border: 1px solid color-mix(in srgb, var(--primary-color) 35%, transparent);

        img {
            width: 2.2rem;
            height: 2.2rem;
        }
    }

    &__tag {
        display: block;
        font-size: 1.15rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--primary-color);
        margin-bottom: 0.25rem;
    }

    &__title {
        font-size: 1.8rem;
        font-weight: 800;
        line-height: 1.3;
        color: var(--text-color);
    }

    &__score-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.4rem 1.05rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--text-color);
        white-space: nowrap;

        strong {
            color: var(--primary-color);
        }
    }

    &__body {
        display: flex;
        flex-direction: column;
        gap: 0.9rem;

        p {
            font-size: 1.42rem;
            line-height: 1.65;
            color: var(--text-color);
        }
    }

    &__takeaway {
        padding: 1.2rem 1.4rem;
        border-radius: 1.4rem;
        background-color: var(--primary-soft-bg);
        border-left: 4px solid var(--primary-color);
        font-size: 1.34rem;
        line-height: 1.55;
        color: var(--text-color);

        strong {
            color: var(--primary-color);
        }
    }

    &__foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 0.8rem;
        padding-top: 1rem;
        border-top: 1px solid var(--border-color);
    }

    &__source {
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &__actions {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.65rem;
    }
}

// ==================== 6. MODAL MỞ RỘNG ====================
.tuvi-modal__dialog--lg {
    max-width: 74rem;
    max-height: min(88vh, 84rem);
    overflow: hidden;
}

.tuvi-modal__scroll {
    display: flex;
    flex-direction: column;
    gap: 1.4rem;
    overflow-y: auto;
    padding-right: 0.4rem;
}

.tuvi-guide {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.2rem;

    @include abs.screen(md) {
        grid-template-columns: 1fr;
    }

    &__card {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        padding: 1.5rem;
        border-radius: 1.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
    }

    &__head {
        display: flex;
        align-items: center;
        gap: 0.9rem;
    }

    &__step {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 3.2rem;
        height: 3.2rem;
        border-radius: 1rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.3rem;
        font-weight: 800;
    }

    &__title {
        font-size: 1.5rem;
        font-weight: 800;
        line-height: 1.3;
        color: var(--text-color);
    }

    &__summary {
        font-size: 1.28rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__list {
        display: flex;
        flex-direction: column;
        gap: 0.55rem;
        padding-left: 1.6rem;
        list-style: disc;

        li {
            font-size: 1.28rem;
            line-height: 1.5;
            color: var(--text-muted);
        }
    }
}

.tuvi-deep {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;

    &__box {
        display: flex;
        flex-direction: column;
        gap: 0.7rem;
        padding: 1.5rem 1.6rem;
        border-radius: 1.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);

        &--good {
            border-left: 4px solid var(--color-success);
        }

        &--caution {
            border-left: 4px solid var(--color-danger);
        }

        &--advice {
            background-color: var(--primary-soft-bg);
            border-left: 4px solid var(--primary-color);
        }

        h4 {
            font-size: 1.45rem;
            font-weight: 800;
            color: var(--text-color);
        }

        p {
            font-size: 1.36rem;
            line-height: 1.6;
            color: var(--text-color);
        }

        ul {
            display: flex;
            flex-direction: column;
            gap: 0.55rem;
            padding-left: 1.8rem;
            list-style: disc;

            li {
                font-size: 1.34rem;
                line-height: 1.55;
                color: var(--text-color);
            }
        }
    }

    &__cols {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1.2rem;

        @include abs.screen(md) {
            grid-template-columns: 1fr;
        }
    }
}

@media (prefers-reduced-motion: reduce) {
    .tuvi-anim-rise,
    .tuvi-pillars__card,
    .tuvi-chapter,
    .tuvi-line-flow,
    .tuvi-node-beat,
    .tuvi-center__orbit,
    .tuvi-star-tooltip,
    .tuvi-hero-card__skeleton {
        animation: none !important;
    }

    .tuvi-glider,
    .tuvi-pillars__fill,
    .tuvi-hero-card__tilt {
        transition: none !important;
    }
}

@media print {
    .tuvi-mode-bar,
    .tuvi-modal,
    .tuvi-star-tooltip,
    .tuvi-hero-card__switcher {
        display: none !important;
    }
}
```
