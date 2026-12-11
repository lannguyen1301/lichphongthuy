### \_bloc-card.scss (376 dòng)

```scss
// scss/components/_bloc-card.scss
@use "../abstracts" as abs;

.bloc-card {
    @extend %bentoCard;
    @extend %flexColumn;
    gap: 1.4rem;
    padding: 2rem;

    @include abs.screen(sm) {
        padding: 1.4rem;
        border-radius: 1.8rem;
    }

    // 1. Tầng Đầu: Tháng/Năm bên trái - Số Ngày Dương khổng lồ bên phải
    &__top {
        @extend %flexBetween;
        align-items: flex-start;
        gap: 1.6rem;
    }

    &__month-box {
        @extend %flexColumn;
        align-items: flex-start;
        gap: 0.4rem;
    }

    &__year-badge {
        @extend %pillBadge;
        padding: 0.4rem 1.4rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.8rem;
        letter-spacing: 0.05em;
    }

    &__month-vn {
        font-size: 2rem;
        font-weight: 800;
        color: var(--primary-color);
        text-transform: uppercase;
        margin-top: 0.4rem;
        @extend %transTheme;

        @include abs.screen(sm) {
            font-size: 1.7rem;
        }
    }

    &__month-en {
        font-size: 1.5rem;
        font-style: italic;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__day-status {
        @extend %pillBadge;
        margin-top: 0.4rem;
        padding: 0.4rem 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-weight: 600;
        color: var(--text-color);
    }

    &__date-hero {
        position: relative;
        @extend %flexColumn;
        align-items: flex-end;
    }

    &__share-btn {
        @extend %inlineFlexCenter;
        width: 3.6rem;
        height: 3.6rem;
        border-radius: 1rem;
        background-color: var(--bg-surface);
        color: var(--text-muted);
        @extend %transInteractive;

        &:hover {
            color: var(--primary-color);
            transform: translateY(-1px);
        }
    }

    &__solar-num {
        font-size: 8.8rem;
        font-weight: 800;
        line-height: 0.95;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
        @extend %transTheme;

        @include abs.screen(sm) {
            font-size: 6.8rem;
        }
    }

    // 2. Tầng Giữa: Khung Ảnh 16:9 + Overlay Góc Dưới Phải
    &__media {
        position: relative;
        width: 100%;
        aspect-ratio: 16 / 9;
        border-radius: 1.6rem;
        overflow: hidden;
        border: 1px solid var(--border-color);
        background-color: var(--bg-surface);
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);

            .bloc-card__img {
                transform: scale(1.03);
            }
        }
    }

    &__media-link {
        display: block;
        width: 100%;
        height: 100%;
        cursor: pointer;
    }

    &__img {
        @extend %imgCover;
        transition: transform 0.45s ease;
    }

    &__overlay {
        position: absolute;
        right: 1rem;
        bottom: 1rem;
        z-index: 5;
        @extend %flexColumn;
        align-items: flex-end;
        gap: 0.6rem;
        max-width: calc(100% - 2rem);
        pointer-events: none;

        @include abs.screen(sm) {
            right: 0.8rem;
            bottom: 0.8rem;
            gap: 0.4rem;
            max-width: calc(100% - 1.6rem);
        }
    }

    &__event-pills {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 0.6rem;
        pointer-events: auto;
    }

    &__event-btn {
        @extend %inlineFlexCenter;
        gap: 0.6rem;
        height: 3rem;
        padding: 0 1.1rem;
        background-color: var(--body-bg);
        color: var(--text-color);
        border: 1px solid var(--primary-color);
        border-radius: 99.9rem;
        font-size: 1.15rem;
        font-weight: 700;
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        backdrop-filter: blur(8px);
        cursor: pointer;
        @extend %textNoWrap;
        @extend %transInteractive;

        &:hover,
        &:focus-visible,
        &.is-active {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            transform: translateY(-1px);

            .bloc-card__event-dot {
                background-color: #ffffff;
            }
        }

        &--intl {
            border-color: var(--secondary-color);

            .bloc-card__event-dot {
                background-color: var(--secondary-color);
            }

            &:hover,
            &:focus-visible,
            &.is-active {
                background-color: var(--secondary-color);
                border-color: var(--secondary-color);
            }
        }

        @include abs.screen(sm) {
            height: 2.6rem;
            padding: 0 0.8rem;
            font-size: 1.05rem;
        }
    }

    &__event-dot {
        width: 0.65rem;
        height: 0.65rem;
        border-radius: 50%;
        background-color: var(--primary-color);
        @extend %flexItemFixed;
        @extend %transTheme;
    }

    &__caption-btn {
        pointer-events: auto;
        @extend %flexItemCenter;
        gap: 0.8rem;
        max-width: 100%;
        padding: 0.7rem 1.2rem 0.7rem 0.8rem;
        background-color: var(--body-bg);
        color: var(--text-color);
        border: 1.5px solid var(--primary-color);
        border-radius: 1.2rem;
        box-shadow: 0 0.6rem 1.8rem var(--shadow-color);
        backdrop-filter: blur(10px);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            border-color: var(--primary-hover);
            color: #ffffff;
            transform: translateY(-2px);

            .bloc-card__caption-badge {
                background-color: #ffffff;
                color: var(--primary-color);
            }
        }

        @include abs.screen(sm) {
            padding: 0.5rem 0.9rem 0.5rem 0.6rem;
            border-radius: 1rem;
            gap: 0.6rem;
        }
    }

    &__caption-badge {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        padding: 0.25rem 0.7rem;
        background-color: var(--primary-color);
        color: #ffffff;
        border-radius: 0.7rem;
        font-size: 1.05rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        @extend %transTheme;

        @include abs.screen(sm) {
            font-size: 0.95rem;
            padding: 0.2rem 0.55rem;
        }
    }

    &__caption-text {
        font-size: 1.25rem;
        font-weight: 700;
        line-height: 1.3;
        @extend %textClamp2;

        @include abs.screen(sm) {
            font-size: 1.1rem;
        }
    }

    // 3. Tầng Băng Rôn Ngang: Năm Can Chi | Thứ trong tuần
    &__ribbon {
        display: grid;
        grid-template-columns: 4fr 6fr;
        border-radius: 1rem;
        overflow: hidden;
        font-size: 1.3rem;
        font-weight: 700;
        text-transform: uppercase;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__ribbon-year,
    &__ribbon-weekday {
        @extend %flexCenter;
        padding: 0.8rem 1rem;
        color: #ffffff;
        @extend %transTheme;
    }

    &__ribbon-year {
        background-color: var(--secondary-color);
    }

    &__ribbon-weekday {
        background-color: var(--primary-color);
        letter-spacing: 0.04em;
    }

    // 4. Tầng Đáy 3 Cột: Số Ngày Âm | Can Chi | Hành & Tiết Khí
    &__bottom {
        display: grid;
        grid-template-columns: auto 1fr 1.15fr;
        align-items: center;
        gap: 1.4rem;
        padding-top: 0.6rem;

        @include abs.screen(sm) {
            grid-template-columns: auto 1fr;
        }
    }

    &__lunar-num-box {
        @extend %bentoSubCard;
        @extend %flexColumnCenterAll;
        min-width: 7.2rem;
        padding: 0.8rem 1.2rem;
        border-radius: 1.4rem;
    }

    &__lunar-label {
        font-size: 1.1rem;
        font-weight: 600;
        color: var(--text-muted);
        text-transform: uppercase;
    }

    &__lunar-num {
        font-size: 4.2rem;
        font-weight: 800;
        line-height: 1.05;
        color: var(--primary-color);
        @extend %transTheme;
    }

    &__canchi-list {
        @extend %flexColumn;
        gap: 0.3rem;
        font-size: 1.3rem;
        color: var(--text-color);
        padding-right: 1.2rem;
        border-right: 1px solid var(--border-color);

        @include abs.screen(sm) {
            border-right: none;
            padding-right: 0;
        }
    }

    &__lunar-month {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--primary-color);
        @extend %transTheme;
    }

    &__quick-fengshui {
        @extend %flexColumn;
        gap: 0.4rem;
        font-size: 1.3rem;
        color: var(--text-color);

        @include abs.screen(sm) {
            grid-column: 1 / -1;
            padding-top: 0.8rem;
            border-top: 1px dashed var(--border-color);
        }
    }
}
```

### \_fengshui-card.scss (534 dòng)

```scss
// scss/components/_fengshui-card.scss
@use "../abstracts" as abs;

// Hiệu ứng sóng mời tương tác & lắc nhẹ ký tự "?" (không làm rung Bento Tooltip bên trong)
@keyframes helpBtnRingPulse {
    0% {
        transform: scale(1);
        opacity: 0.65;
    }
    70% {
        transform: scale(1.65);
        opacity: 0;
    }
    100% {
        transform: scale(1.65);
        opacity: 0;
    }
}

@keyframes helpBtnCharInvite {
    0%,
    70%,
    100% {
        transform: scale(1) rotate(0deg);
    }
    76% {
        transform: scale(1.16) rotate(-12deg);
    }
    82% {
        transform: scale(1.16) rotate(12deg);
    }
    88% {
        transform: scale(1.08) rotate(-6deg);
    }
    94% {
        transform: scale(1) rotate(0deg);
    }
}

.fengshui-stack {
    @extend %flexColumn;
    gap: 1.6rem;
}

// 1. Hai ô Giờ Hoàng Đạo & Giờ Hắc Đạo (Đồng bộ icon Mặt Trời / Trăng + Nút "?" + 6 chip giờ)
.fengshui-hours {
    @extend %gridCols2;
    gap: 1.2rem;
    overflow: visible;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }

    &__box {
        position: relative;
        overflow: visible;
        padding: 1.5rem 1.6rem;
        border-radius: 1.8rem;
        border: 1px solid var(--border-color);
        z-index: 2;
        @extend %transTheme;

        &:hover,
        &:focus-within {
            z-index: 55;
        }

        &--good {
            background-color: var(--status-warn-bg, rgba(234, 179, 8, 0.12));
            border-color: var(--status-warn-border, rgba(234, 179, 8, 0.4));

            .fengshui-hours__title {
                color: var(--status-warn-text, #b45309);
            }

            .fengshui-hours__icon {
                @extend %animHoangDaoSun;
            }

            // Cột trái: căn Tooltip neo từ lề trái để không bao giờ bị cắt ra ngoài khung màn hình
            .fengshui-hours__chip > .bento-tooltip,
            .fengshui-hours__help > .bento-tooltip {
                left: 0;
                transform: translateY(0.6rem);

                &::after {
                    left: 2.6rem;
                    transform: none;
                }
            }

            @media (hover: hover) {
                .fengshui-hours__chip:hover > .bento-tooltip,
                .fengshui-hours__chip:focus-visible > .bento-tooltip,
                .fengshui-hours__help:hover > .bento-tooltip,
                .fengshui-hours__help:focus-visible > .bento-tooltip {
                    transform: translateY(0);
                }
            }
        }

        &--bad {
            background-color: var(--bg-surface);
            border-color: var(--border-color);

            .fengshui-hours__title {
                color: var(--text-color);
            }

            .fengshui-hours__icon {
                @extend %animHacDaoMoon;
            }

            // Cột phải: nút ? sát mép phải nên neo Tooltip từ lề phải để gọn trong khung
            .fengshui-hours__help > .bento-tooltip {
                left: auto;
                right: 0;
                transform: translateY(0.6rem);

                &::after {
                    left: auto;
                    right: 0.9rem;
                    transform: none;
                }
            }

            @media (hover: hover) {
                .fengshui-hours__help:hover > .bento-tooltip,
                .fengshui-hours__help:focus-visible > .bento-tooltip {
                    transform: translateY(0);
                }
            }
        }
    }

    &__head {
        @extend %flexBetween;
        gap: 0.6rem;
        margin-bottom: 1rem;
    }

    &__title {
        @extend %flexItemCenter;
        gap: 0.75rem;
        font-size: 1.38rem;
        font-weight: 800;
        margin-bottom: 0;
    }

    // Icon Mặt Trời (Hoàng Đạo) & Mặt Trăng (Hắc Đạo) dùng chung toàn site
    &__icon {
        width: 1.9rem;
        height: 1.9rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;
    }

    // Nút dấu "?" có vòng sóng mời & ký tự lắc nhẹ thu hút người dùng rê chuột
    &__help {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 2.4rem;
        height: 2.4rem;
        border-radius: 50%;
        background-color: var(--body-bg);
        border: 1.5px solid var(--primary-color);
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--primary-color);
        cursor: help;
        box-shadow: 0 0.2rem 0.6rem var(--shadow-color);
        @extend %transInteractive;

        &::before {
            content: "";
            position: absolute;
            inset: -2px;
            border-radius: 50%;
            border: 1.5px solid var(--primary-color);
            pointer-events: none;
            animation: helpBtnRingPulse 2.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }

        > span:not(.bento-tooltip) {
            display: inline-block;
            line-height: 1;
            animation: helpBtnCharInvite 3.2s ease-in-out infinite;
        }

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            transform: scale(1.06);

            &::before {
                animation: none;
                opacity: 0;
            }

            > span:not(.bento-tooltip) {
                animation: none;
            }
        }
    }

    // Giữ tương thích ngược nếu nơi nào còn dùng dot tĩnh
    &__dot {
        width: 0.95rem;
        height: 0.95rem;
        border-radius: 50%;
        @extend %flexItemFixed;

        &--good {
            background-color: #eab308;
            box-shadow: 0 0 0 3px rgba(234, 179, 8, 0.25);
        }

        &--bad {
            background-color: #64748b;
            box-shadow: 0 0 0 3px rgba(100, 116, 139, 0.22);
        }
    }

    &__list {
        font-size: 1.3rem;
        line-height: 1.55;
        color: var(--text-color);
    }

    // Lưới 2 cột đều nhau cho 6 chip giờ (3 hàng gọn gàng chuẩn Bento)
    &__chips {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.65rem;
    }

    &__chip {
        @extend %inlineFlexCenter;
        width: 100%;
        padding: 0.5rem 0.6rem;
        border-radius: 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
        text-decoration: none;
        cursor: pointer;
        @extend %textNoWrap;
        @extend %transInteractive;

        &--good {
            border-color: var(--status-warn-border, rgba(234, 179, 8, 0.4));

            &:hover,
            &:focus-visible {
                background-color: var(--primary-color);
                border-color: var(--primary-color);
                color: #ffffff;
                transform: translateY(-1px);
                box-shadow: 0 0.4rem 1rem var(--shadow-color);
            }
        }

        &--bad {
            &:hover,
            &:focus-visible {
                border-color: var(--primary-color);
                background-color: var(--body-bg);
                color: var(--primary-color);
                transform: translateY(-1px);
                box-shadow: 0 0.4rem 1rem var(--shadow-color);
            }
        }

        .bento-tooltip {
            width: 30rem;
            max-width: calc(100vw - 4rem);
            color: var(--tooltip-text, var(--text-color));
        }

        .bento-tooltip__meta {
            display: block;
            font-size: 1.18rem;
            font-weight: 700;
            color: var(--text-muted);
            line-height: 1.4;

            b {
                color: var(--tooltip-text, var(--text-color));
            }
        }

        .bento-tooltip__ages {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            width: 100%;
            margin-top: 0.15rem;
        }

        .bento-tooltip__age {
            padding: 0.25rem 0.75rem;
            border-radius: 0.75rem;
            font-size: 1.15rem;
            font-weight: 700;
            line-height: 1.3;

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
        }
    }
}

// 2. Thẻ Bento thông số Trực, Sao & Việc nên làm
.fengshui-card {
    @extend %bentoCard;
    @extend %flexColumn;
    gap: 1.4rem;
    padding: 2rem;

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 1.8rem;
    }

    &__group {
        padding-bottom: 1.2rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__head {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 0.6rem;
        font-size: 1.4rem;
    }

    &__label {
        font-weight: 700;
        color: var(--text-color);
    }

    &__val {
        color: var(--primary-color);
    }

    &__badge {
        padding: 0.2rem 0.8rem;
        border-radius: 0.6rem;
        font-size: 1.2rem;
        font-weight: 700;

        &--bad {
            background-color: var(--status-bad-bg, rgba(239, 68, 68, 0.15));
            color: var(--status-bad-text, var(--color-danger));
        }

        &--good {
            background-color: var(--status-good-bg, rgba(34, 197, 94, 0.15));
            color: var(--status-good-text, var(--color-success));
        }
    }

    &__desc {
        margin-top: 0.4rem;
        font-size: 1.35rem;
        font-style: italic;
        color: var(--text-muted);
    }

    &__ages {
        @extend %gridCols2;
        gap: 1rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__age-chip {
        @extend %bentoSubCard;
        padding: 1rem 1.2rem;
        border-radius: 1.2rem;
        font-size: 1.35rem;

        &--good strong {
            color: var(--color-success);
        }

        &--bad strong {
            color: var(--color-danger);
        }
    }

    &__section-title {
        font-size: 1.6rem;
        font-weight: 700;
        color: var(--text-color);
    }
}

// 3. Việc Nên Làm / Không Nên Làm (2 Hộp Bento Con + Tag Chips)
.fengshui-actions {
    @extend %gridCols2;
    gap: 1.2rem;
    padding-bottom: 1.4rem;
    border-bottom: 1px solid var(--border-color);

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }

    &__box {
        @extend %flexColumn;
        gap: 1rem;
        padding: 1.4rem;
        border-radius: 1.6rem;
        border: 1px solid var(--border-color);

        &--do {
            background-color: var(--status-good-bg, rgba(34, 197, 94, 0.06));
            border-color: var(--status-good-border, rgba(34, 197, 94, 0.28));

            .fengshui-actions__badge {
                color: var(--status-good-text, var(--color-success));
            }
            .fengshui-actions__icon {
                background-color: var(--status-good-bg, rgba(34, 197, 94, 0.16));
                color: var(--status-good-text, var(--color-success));
            }
            .fengshui-actions__chip {
                background-color: var(--body-bg);
                border-color: var(--status-good-border, rgba(34, 197, 94, 0.35));
                color: var(--status-good-text, var(--color-success));
            }
        }

        &--dont {
            background-color: var(--status-bad-bg, rgba(239, 68, 68, 0.06));
            border-color: var(--status-bad-border, rgba(239, 68, 68, 0.28));

            .fengshui-actions__badge {
                color: var(--status-bad-text, var(--color-danger));
            }
            .fengshui-actions__icon {
                background-color: var(--status-bad-bg, rgba(239, 68, 68, 0.16));
                color: var(--status-bad-text, var(--color-danger));
            }
            .fengshui-actions__chip {
                background-color: var(--body-bg);
                border-color: var(--status-bad-border, rgba(239, 68, 68, 0.35));
                color: var(--status-bad-text, var(--color-danger));
            }
        }
    }

    &__header {
        @extend %flexBetween;
    }

    &__badge {
        font-size: 1.35rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.03em;
    }

    &__icon {
        @extend %inlineFlexCenter;
        width: 2.4rem;
        height: 2.4rem;
        border-radius: 50%;
        font-size: 1.2rem;
        font-weight: 800;
    }

    &__list {
        @extend %flexWrapGap;
        gap: 0.8rem;
    }

    &__chip {
        padding: 0.5rem 1.1rem;
        border-radius: 99.9rem;
        border: 1px solid transparent;
        font-size: 1.3rem;
        font-weight: 600;
        box-shadow: 0 0.2rem 0.6rem var(--shadow-color);
    }
}

.fengshui-quote {
    text-align: center;
    padding-top: 0.4rem;

    &__text {
        font-size: 1.4rem;
        font-style: italic;
        color: var(--text-muted);
    }

    &__author {
        display: block;
        margin-top: 0.4rem;
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-muted);
    }
}

@media (prefers-reduced-motion: reduce) {
    .fengshui-hours__icon,
    .fengshui-hours__help::before,
    .fengshui-hours__help > span:not(.bento-tooltip) {
        animation: none !important;
    }
}
```

### \_month-calendar.scss (790 dòng)

```scss
// scss/components/_month-calendar.scss
@use "../abstracts" as abs;

.month-cal {
    @extend %bentoCard;
    @extend %flexColumn;
    overflow: visible;
    gap: 1.8rem;
    padding: 2.4rem;

    @include abs.screen(sm) {
        padding: 1.4rem;
        border-radius: 1.8rem;
        gap: 1.2rem;
    }

    // 1. Thanh điều khiển Tháng / Năm
    &__toolbar {
        @extend %flexBetween;
        gap: 1.2rem;
    }

    &__nav-btn {
        @extend %inlineFlexCenter;
        width: 4.2rem;
        height: 4.2rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.4rem;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }
    }

    &__controls {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        justify-content: center;
        gap: 1rem;
    }

    &__today-btn {
        height: 4.2rem;
        padding: 0 1.8rem;
        background-color: var(--primary-color);
        color: #ffffff;
        border-radius: 1.2rem;
        font-size: 1.4rem;
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);

        &:hover {
            background-color: var(--primary-hover);
            transform: translateY(-1px);
        }
    }

    // Custom Dropdown <details>
    &__dropdown {
        position: relative;
    }

    &__summary {
        @extend %inlineFlexCenter;
        gap: 0.8rem;
        height: 4.2rem;
        padding: 0 1.6rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 1.2rem;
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

    &__arrow {
        width: 1.5rem;
        height: 1.5rem;
        @extend %transBurgerBar;
    }

    &__dropdown[open] &__summary {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &__dropdown[open] &__arrow {
        transform: rotate(180deg);
    }

    // Popover Bento chuẩn cho Month (3x4) & Year (4x3 động theo cụm 12 năm)
    &__popover {
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        left: 50%;
        transform: translateX(-50%);
        z-index: 70;
        padding: 1.4rem;
        background-color: var(--body-bg);
        border: 1.5px solid var(--primary-color);
        border-radius: 1.8rem;
        box-shadow: 0 1.6rem 3.6rem var(--shadow-color);

        &--month {
            width: 30rem;
            max-width: calc(100vw - 3.2rem);
        }

        &--year {
            width: 31rem;
            max-width: calc(100vw - 3.2rem);
        }
    }

    &__popover-head {
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--text-muted);
        text-align: center;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        margin-bottom: 1rem;
        padding-bottom: 0.7rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__year-nav {
        @extend %flexBetween;
        gap: 0.8rem;
        margin-bottom: 1rem;
        padding-bottom: 0.7rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__year-step {
        @extend %inlineFlexCenter;
        width: 3.2rem;
        height: 3.2rem;
        border-radius: 0.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover:not(:disabled),
        &:focus-visible:not(:disabled) {
            border-color: var(--primary-color);
            color: var(--primary-color);
            background-color: var(--body-bg);
        }

        &:disabled {
            opacity: 0.35;
            cursor: not-allowed;
        }
    }

    &__year-range {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__picker-grid {
        display: grid;
        gap: 0.6rem;

        &--months {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        &--years {
            grid-template-columns: repeat(4, minmax(0, 1fr));
        }
    }

    &__picker-option {
        @extend %inlineFlexCenter;
        width: 100%;
        min-height: 3.8rem;
        padding: 0.6rem 0.5rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1rem;
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
        @extend %textNoWrap;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            color: var(--primary-color);
            transform: translateY(-1px);
        }

        &.is-selected,
        &[aria-selected="true"] {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1.1rem var(--shadow-color);
        }
    }

    // Giữ tương thích ngược cho year.html & festival.html đang dùng .month-cal__dropdown-menu
    &__dropdown-menu {
        @extend %bentoCard;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        left: 50%;
        transform: translateX(-50%);
        z-index: 60;
        padding: 0.8rem;
        border-radius: 1.6rem;
        box-shadow: 0 1.2rem 3rem var(--shadow-color);

        &--grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 0.6rem;
            min-width: 28rem;
        }

        &--year {
            @extend %flexColumn;
            gap: 0.4rem;
            min-width: 13rem;
        }
    }

    &__option {
        @extend %inlineFlexCenter;
        width: 100%;
        padding: 0.8rem 1rem;
        border-radius: 1rem;
        font-size: 1.35rem;
        font-weight: 600;
        color: var(--text-color);
        @extend %textNoWrap;
        @extend %transTheme;

        &:hover {
            background-color: var(--bg-surface);
            color: var(--primary-color);
        }

        &.is-selected {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }

    // 2. Hàng Thứ trong tuần (Bento Header Cells)
    &__weekdays {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 0.8rem;

        @include abs.screen(sm) {
            gap: 0.4rem;
        }
    }

    &__weekday {
        @extend %flexCenter;
        height: 3.8rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-color);

        @include abs.screen(sm) {
            height: 3.2rem;
            font-size: 1.15rem;
            border-radius: 0.8rem;
        }

        &--sat {
            color: var(--primary-color);
        }

        &--sun {
            color: var(--color-danger);
            background-color: rgba(239, 68, 68, 0.08);
            border-color: rgba(239, 68, 68, 0.25);
        }
    }

    // 3. Lưới 42 ô ngày (Bento Góc Đối Xứng + Tooltip chọn lọc cho Ngày Lễ)
    &__grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 0.8rem;

        @include abs.screen(sm) {
            gap: 0.4rem;
        }
    }

    &__bg-wrap {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    }

    &__cell {
        @extend %bentoSubCard;
        @extend %flexTopLeft;
        position: relative;
        overflow: visible;
        flex-direction: column;
        justify-content: space-between;
        min-height: 9.6rem;
        padding: 1rem 1rem 0.8rem;
        border-radius: 1.6rem;
        cursor: pointer;
        z-index: 1;
        @extend %transInteractive;

        @include abs.screen(xl) {
            min-height: 8.6rem;
            padding: 0.8rem;
        }

        @include abs.screen(sm) {
            min-height: 6.8rem;
            border-radius: 1.2rem;
            padding: 0.6rem 0.5rem;
        }

        &--muted {
            opacity: 0.45;
            background-color: transparent;

            .month-cal__zodiac-img {
                opacity: 0.12;
            }

            &:hover,
            &:focus-visible {
                opacity: 1;
            }
        }

        &--today:not(&--active) {
            border: 2px solid var(--primary-color);
            background-color: var(--body-bg);

            .month-cal__solar {
                color: var(--primary-color);
            }
        }

        &:not(&--active):hover,
        &:not(&--active):focus-visible {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            transform: translateY(-2px);
            box-shadow: 0 0.8rem 1.8rem var(--shadow-color);
            z-index: 50;

            .month-cal__zodiac-img {
                opacity: 0.9;
                filter: var(--zodiac-filter);
                transform: scale(1.12) rotate(0deg) translate(-0.2rem, -0.2rem);
            }
        }

        &--active {
            background-color: var(--primary-color);
            border: 2px solid var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.8rem 2rem var(--shadow-color);

            .month-cal__solar,
            .month-cal__lunar {
                color: #ffffff;
            }

            .month-cal__badge {
                background-color: rgba(255, 255, 255, 0.24);
                color: #ffffff;
                border-color: rgba(255, 255, 255, 0.45);
            }

            // Viền trắng mảnh để chấm đỏ/vàng nổi rõ cả khi nền active màu đỏ (Mệnh Hỏa) hoặc vàng (Mệnh Kim/Thổ)
            .month-cal__dot {
                box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.92);
            }

            .month-cal__zodiac-img {
                opacity: 0.58;
                filter: var(--zodiac-filter-active);
                transform: scale(1.06) rotate(0deg);
            }

            &:hover,
            &:focus-visible {
                background-color: var(--primary-color);
                border-color: var(--primary-hover);
                transform: translateY(-2px);
                box-shadow: 0 1rem 2.4rem var(--shadow-color);
                z-index: 55;

                .month-cal__zodiac-img {
                    opacity: 0.78;
                    filter: var(--zodiac-filter-active);
                    transform: scale(1.14) rotate(0deg) translate(-0.2rem, -0.2rem);
                }
            }
        }

        // Định vị Bento Tooltip chọn lọc cho các ô có Ngày Lễ / Ngày Vía (độ ưu tiên cao hơn _day.scss)
        &--has-holiday.has-bento-tooltip {
            &:hover,
            &:focus-visible {
                z-index: 60;
            }

            > .month-cal__tip {
                width: 29.5rem;
                max-width: calc(100vw - 3.6rem);
                color: var(--tooltip-text, var(--text-color));
            }
        }

        &--has-holiday#{&}--tip-left > .month-cal__tip {
            left: 0;
            transform: translateY(0.6rem);

            &::after {
                left: 3rem;
                transform: none;
            }
        }

        &--has-holiday#{&}--tip-right > .month-cal__tip {
            left: auto;
            right: 0;
            transform: translateY(0.6rem);

            &::after {
                left: auto;
                right: 3rem;
                transform: none;
            }
        }

        // Hàng đầu tiên: lật Tooltip xuống dưới ô để không bị Header sticky che khuất
        &--has-holiday#{&}--tip-bottom > .month-cal__tip {
            bottom: auto;
            top: calc(100% + 1.1rem);
            transform: translateX(-50%) translateY(-0.6rem);

            &::after {
                top: auto;
                bottom: 100%;
                border-color: transparent transparent var(--tooltip-border, var(--primary-color)) transparent;
            }
        }

        &--has-holiday#{&}--tip-bottom#{&}--tip-left > .month-cal__tip,
        &--has-holiday#{&}--tip-bottom#{&}--tip-right > .month-cal__tip {
            transform: translateY(-0.6rem);
        }

        @media (hover: hover) {
            &--has-holiday#{&}--tip-left:hover > .month-cal__tip,
            &--has-holiday#{&}--tip-left:focus-visible > .month-cal__tip,
            &--has-holiday#{&}--tip-right:hover > .month-cal__tip,
            &--has-holiday#{&}--tip-right:focus-visible > .month-cal__tip {
                transform: translateY(0);
            }

            &--has-holiday#{&}--tip-bottom:hover > .month-cal__tip,
            &--has-holiday#{&}--tip-bottom:focus-visible > .month-cal__tip {
                transform: translateX(-50%) translateY(0);
            }

            &--has-holiday#{&}--tip-bottom#{&}--tip-left:hover > .month-cal__tip,
            &--has-holiday#{&}--tip-bottom#{&}--tip-left:focus-visible > .month-cal__tip,
            &--has-holiday#{&}--tip-bottom#{&}--tip-right:hover > .month-cal__tip,
            &--has-holiday#{&}--tip-bottom#{&}--tip-right:focus-visible > .month-cal__tip {
                transform: translateY(0);
            }
        }

        &.is-highlighted:not(&--active) {
            opacity: 1 !important;
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            transform: translateY(-3px) scale(1.03);
            box-shadow: 0 0.8rem 2rem var(--shadow-color);
            z-index: 2;

            .month-cal__zodiac-img {
                opacity: 0.9;
                filter: var(--zodiac-filter);
                transform: scale(1.1) rotate(0deg);
            }
        }

        &.is-dimmed {
            opacity: 0.18;
            transform: scale(0.96);
        }
    }

    // Nội dung bên trong Bento Tooltip Ngày Lễ
    &__tip-head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.5rem;
        width: 100%;
    }

    &__tip-pill {
        padding: 0.2rem 0.75rem;
        border-radius: 99.9rem;
        font-size: 1.05rem;
        font-weight: 800;
        line-height: 1.25;

        &--dayoff {
            background-color: var(--status-bad-bg);
            border: 1px solid var(--status-bad-border);
            color: var(--status-bad-text);
        }

        &--buddhism {
            background-color: var(--status-warn-bg);
            border: 1px solid var(--status-warn-border);
            color: var(--status-warn-text);
        }

        &--trad,
        &--vn {
            background-color: var(--status-good-bg);
            border: 1px solid var(--status-good-border);
            color: var(--status-good-text);
        }

        &--intl {
            background-color: var(--status-info-bg);
            border: 1px solid var(--status-info-border);
            color: var(--status-info-text);
        }
    }

    &__tip-date {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
    }

    &__tip-extra {
        @extend %flexColumn;
        gap: 0.3rem;
        width: 100%;
        padding-top: 0.5rem;
        border-top: 1px dashed var(--border-color);
    }

    &__tip-extra-row {
        font-size: 1.15rem;
        line-height: 1.35;
        color: var(--tooltip-text, var(--text-color));

        b {
            font-weight: 700;
        }

        em {
            font-style: normal;
            color: var(--text-muted);
            font-size: 1.05rem;
        }
    }

    &__date-head {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        align-items: flex-start;
        gap: 0.25rem;
        max-width: 55%;
        line-height: 1.05;
    }

    &__solar {
        font-size: 2rem;
        font-weight: 800;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;

        @include abs.screen(xl) {
            font-size: 1.8rem;
        }

        @include abs.screen(sm) {
            font-size: 1.45rem;
        }
    }

    &__lunar {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;

        @include abs.screen(sm) {
            font-size: 1rem;
        }
    }

    // Nhãn lễ giới hạn bề ngang + ellipsis để không bao giờ đội vỡ ô ngày
    &__badge {
        position: absolute;
        top: 0.6rem;
        right: 0.6rem;
        z-index: 3;
        max-width: calc(100% - 4.2rem);
        overflow: hidden;
        text-overflow: ellipsis;
        padding: 0.2rem 0.55rem;
        background-color: var(--status-bad-bg, rgba(239, 68, 68, 0.14));
        border: 1px solid var(--status-bad-border, rgba(239, 68, 68, 0.3));
        color: var(--status-bad-text, var(--color-danger));
        font-size: 0.95rem;
        font-weight: 800;
        border-radius: 0.6rem;
        line-height: 1.2;
        @extend %textNoWrap;

        @include abs.screen(xl) {
            max-width: calc(100% - 3.6rem);
            font-size: 0.9rem;
        }

        @include abs.screen(sm) {
            top: 0.35rem;
            right: 0.35rem;
            max-width: calc(100% - 2.6rem);
            padding: 0.1rem 0.35rem;
            font-size: 0.8rem;
        }
    }

    &__dots {
        position: relative;
        z-index: 2;
        @extend %flexItemCenter;
        gap: 0.5rem;
        margin-top: auto;
    }

    &__dot {
        display: inline-block;
        width: 0.8rem;
        height: 0.8rem;
        border-radius: 50%;

        @include abs.screen(sm) {
            width: 0.6rem;
            height: 0.6rem;
        }

        &--good {
            background-color: #eab308;
            box-shadow: 0 0 0 2px rgba(234, 179, 8, 0.25);
        }

        &--bad {
            background-color: #64748b;
            box-shadow: 0 0 0 2px rgba(100, 116, 139, 0.22);
        }

        &--holiday {
            background-color: #ef4444;
            box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.25);
        }
    }

    &__zodiac-img {
        @extend %bentoWatermark;
        right: 0.5rem;
        bottom: 0.4rem;
        width: 4.6rem;
        height: 4.6rem;
        opacity: 0.2;
        transform: scale(0.78) rotate(-8deg);
        transform-origin: bottom right;
        transition:
            transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.35s ease,
            filter 0.3s ease;

        @include abs.screen(xl) {
            width: 4rem;
            height: 4rem;
        }

        @include abs.screen(sm) {
            width: 2.8rem;
            height: 2.8rem;
            right: 0.2rem;
            bottom: 0.2rem;
        }
    }

    // 4. Chú thích cuối bảng
    &__legend {
        @extend %flexCenter;
        flex-wrap: wrap;
        gap: 1rem;
        padding-top: 0.6rem;
    }

    &__legend-pill {
        @extend %inlineFlexCenter;
        gap: 0.8rem;
        height: 3.8rem;
        padding: 0 1.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible,
        &.is-active {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            transform: translateY(-2px);
            box-shadow: 0 0.6rem 1.4rem var(--shadow-color);
        }
    }

    &__legend-dot {
        display: inline-block;
        width: 1rem;
        height: 1rem;
        border-radius: 50%;

        &--good {
            background-color: #eab308;
        }
        &--bad {
            background-color: #64748b;
        }
        &--holiday {
            background-color: #ef4444;
        }
        &--today {
            border: 2px solid var(--primary-color);
        }
    }
}
```
