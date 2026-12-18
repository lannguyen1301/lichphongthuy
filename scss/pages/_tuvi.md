# \_tuvi.scss

```scss
// scss/pages/_tuvi.scss
// Hệ nền tảng Bento Tử Vi — dùng token --el-* và --status-* từ abstracts/_theme-engine.scss
@use "../abstracts" as abs;

.tuvi-page {
    padding-bottom: 4.8rem;

    .is-kim {
        color: var(--el-kim);
    }
    .is-moc {
        color: var(--el-moc);
    }
    .is-thuy {
        color: var(--el-thuy);
    }
    .is-hoa {
        color: var(--el-hoa);
    }
    .is-tho {
        color: var(--el-tho);
    }
    .is-luu {
        color: var(--el-luu);
    }
}

// ==================== GLIDER TRƯỢT DÙNG CHUNG CHO CÁC CỤM TAB ====================
.tuvi-glider {
    position: absolute;
    top: 0.3rem;
    bottom: 0.3rem;
    left: 0;
    width: 0;
    border-radius: 1rem;
    background-color: var(--primary-color);
    box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
    transform: translateX(0);
    pointer-events: none;
    opacity: 0;
    z-index: 0;
    transition:
        transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
        width 0.32s cubic-bezier(0.22, 1, 0.36, 1),
        opacity 0.2s ease;
}

// ==================== 1. BENTO CONTROL BAR & COLLAPSIBLE FORM ====================
.tuvi-control {
    display: flex;
    flex-direction: column;
    margin-bottom: 1.6rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    border-radius: 2.2rem;
    box-shadow: 0 0.8rem 2.4rem var(--shadow-color);
    overflow: visible;

    &__bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 1.4rem;
        padding: 1.6rem 2rem;

        @include abs.screen(sm) {
            padding: 1.4rem;
        }
    }

    &__brand {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 1.2rem;
        min-width: 0;
        flex: 1 1 32rem;
    }

    &__badge {
        display: inline-flex;
        align-items: center;
        gap: 0.55rem;
        padding: 0.45rem 1.1rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--primary-color);
        text-transform: uppercase;
        letter-spacing: 0.04em;
        white-space: nowrap;

        img {
            width: 1.45rem;
            height: 1.45rem;
            filter: var(--zodiac-filter);
        }
    }

    &__headline {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        min-width: 0;
    }

    &__title {
        font-size: 2rem;
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);

        @include abs.screen(sm) {
            font-size: 1.75rem;
        }
    }

    &__summary {
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-muted);
        line-height: 1.4;
    }

    &__actions {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.75rem;

        @include abs.screen(sm) {
            width: 100%;

            .tuvi-btn {
                flex: 1 1 auto;
            }
        }
    }

    &__body {
        padding: 0 2rem 2rem;
        border-top: 1px dashed var(--border-color);

        &[hidden] {
            display: none;
        }

        @include abs.screen(sm) {
            padding: 0 1.4rem 1.4rem;
        }
    }
}

.tuvi-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    height: 4rem;
    padding: 0 1.5rem;
    border-radius: 1.2rem;
    font-size: 1.3rem;
    font-weight: 700;
    white-space: nowrap;
    cursor: pointer;
    transition:
        background-color 0.2s ease,
        border-color 0.2s ease,
        color 0.2s ease,
        transform 0.15s ease;

    &--primary {
        background-color: var(--primary-color);
        color: #ffffff;
        box-shadow: 0 0.5rem 1.6rem var(--shadow-color);

        &:hover {
            background-color: var(--primary-hover);
            transform: translateY(-1px);
        }
    }

    &--soft {
        background-color: var(--primary-soft-bg);
        border: 1px solid color-mix(in srgb, var(--primary-color) 35%, var(--border-color));
        color: var(--primary-color);

        &:hover {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &--ghost {
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--text-color);

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }
}

.tuvi-form {
    display: flex;
    flex-direction: column;
    gap: 1.4rem;
    padding-top: 1.8rem;

    &__row {
        display: grid;
        gap: 1.2rem;

        &--top {
            grid-template-columns: 1.5fr 1fr 1fr;
        }

        &--bottom {
            grid-template-columns: 2.1fr 1.25fr 1fr;
        }

        @include abs.screen(lg) {
            &--top,
            &--bottom {
                grid-template-columns: 1fr;
            }
        }
    }

    &__footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 1rem;
        padding-top: 1.2rem;
        border-top: 1px solid var(--border-color);
    }

    &__submit-group {
        display: flex;
        align-items: center;
        gap: 0.8rem;
        margin-left: auto;

        @include abs.screen(sm) {
            width: 100%;
            margin-left: 0;

            .tuvi-btn {
                flex: 1;
            }
        }
    }
}

.tuvi-field,
.tuvi-date-grid .util-field {
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
    min-width: 0;
}

.tuvi-field__label,
.tuvi-date-grid .util-field__label {
    font-size: 1.15rem;
    font-weight: 800;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.04em;
    padding-left: 0.2rem;
}

.tuvi-date-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.9rem;
    min-width: 0;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.tuvi-input {
    width: 100%;
    height: 4.8rem;
    padding: 0 1.4rem;
    border-radius: 1.4rem;
    background-color: var(--bg-surface);
    border: 1.5px solid var(--border-color);
    font-size: 1.45rem;
    font-weight: 700;
    color: var(--text-color);
    transition:
        background-color 0.25s ease,
        border-color 0.25s ease,
        box-shadow 0.25s ease;

    &:focus {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }
}

.tuvi-year-stepper {
    display: grid;
    grid-template-columns: 4.2rem minmax(0, 1fr) 4.2rem;
    align-items: center;
    height: 4.8rem;
    padding: 0.4rem;
    border-radius: 1.4rem;
    background-color: var(--bg-surface);
    border: 1.5px solid var(--border-color);

    &__btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 100%;
        border-radius: 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        color: var(--text-color);
        font-size: 1.5rem;
        cursor: pointer;
        transition:
            border-color 0.2s ease,
            color 0.2s ease;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__value {
        text-align: center;
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--primary-color);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        padding: 0 0.5rem;
        font-variant-numeric: tabular-nums;
    }
}

.tuvi-check {
    display: inline-flex;
    align-items: center;
    gap: 0.7rem;
    font-size: 1.3rem;
    font-weight: 700;
    color: var(--text-color);
    cursor: pointer;

    input[type="checkbox"] {
        width: 1.7rem;
        height: 1.7rem;
        accent-color: var(--primary-color);
        cursor: pointer;
    }
}

// ==================== 2. STRIP ĐIỀU KHIỂN — KHÓA ĐỒNG NHẤT HEIGHT 3.8REM ====================
.tuvi-strip {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
    margin-bottom: 1.4rem;

    &__controls {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.7rem;
    }
}

.tuvi-legend {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 1.25rem;
    min-height: 3.8rem;
    padding: 0.55rem 1.5rem;
    border-radius: 99.9rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    box-sizing: border-box;

    &__item {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 1.22rem;
        font-weight: 800;
        line-height: 1;
    }

    // Mask-image giúp cả 6 icon SVG tự nhận đúng màu --el-* của hành (Light & Dark Mode)
    &__ico {
        display: inline-block;
        width: 1.6rem;
        height: 1.6rem;
        flex-shrink: 0;
        background-color: currentColor;
        -webkit-mask-repeat: no-repeat;
        mask-repeat: no-repeat;
        -webkit-mask-position: center;
        mask-position: center;
        -webkit-mask-size: contain;
        mask-size: contain;

        &--kim {
            -webkit-mask-image: url("../icons/metal.svg");
            mask-image: url("../icons/metal.svg");
        }
        &--moc {
            -webkit-mask-image: url("../icons/wood.svg");
            mask-image: url("../icons/wood.svg");
        }
        &--thuy {
            -webkit-mask-image: url("../icons/water.svg");
            mask-image: url("../icons/water.svg");
        }
        &--hoa {
            -webkit-mask-image: url("../icons/fire.svg");
            mask-image: url("../icons/fire.svg");
        }
        &--tho {
            -webkit-mask-image: url("../icons/earth.svg");
            mask-image: url("../icons/earth.svg");
        }
        &--luu {
            -webkit-mask-image: url("../icons/sparkle.svg");
            mask-image: url("../icons/sparkle.svg");
        }
    }
}

.tuvi-density {
    position: relative;
    display: inline-flex;
    align-items: center;
    height: 3.8rem;
    padding: 0.3rem;
    border-radius: 99.9rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    box-sizing: border-box;
    gap: 0.25rem;

    .tuvi-glider {
        border-radius: 99.9rem;
    }

    &.has-glider {
        .tuvi-glider {
            opacity: 1;
        }
        .tuvi-density__btn.is-active {
            background-color: transparent;
        }
    }

    &__btn {
        position: relative;
        z-index: 1;
        height: 100%;
        padding: 0 1.35rem;
        border-radius: 99.9rem;
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-muted);
        white-space: nowrap;
        cursor: pointer;
        transition: color 0.22s ease;

        &:hover {
            color: var(--primary-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }
}

.tuvi-chip-toggle {
    display: inline-flex;
    align-items: center;
    height: 3.8rem;
    padding: 0 1.35rem;
    border-radius: 99.9rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    box-sizing: border-box;
    font-size: 1.22rem;
    font-weight: 700;
    color: var(--text-muted);
    white-space: nowrap;
    cursor: pointer;
    transition:
        background-color 0.2s ease,
        border-color 0.2s ease,
        color 0.2s ease;

    &:hover {
        border-color: var(--primary-color);
        color: var(--primary-color);
    }

    &.is-active {
        background-color: var(--primary-soft-bg);
        border-color: var(--primary-color);
        color: var(--primary-color);
    }

    &--desktop {
        @include abs.screen(lg) {
            display: none;
        }
    }
}

.tuvi-palace-pills {
    display: none;
    align-items: center;
    gap: 0.55rem;
    overflow-x: auto;
    padding-bottom: 0.6rem;
    margin-bottom: 1.2rem;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        display: none;
    }

    @include abs.screen(lg) {
        display: flex;
    }

    &__btn {
        flex-shrink: 0;
        height: 3.4rem;
        padding: 0 1.2rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-muted);
        white-space: nowrap;
        cursor: pointer;
        transition:
            background-color 0.2s ease,
            border-color 0.2s ease,
            color 0.2s ease;

        &.is-active {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }
}

// ==================== 3. BÀN LÁ SỐ BENTO 12 CUNG + THIÊN BÀN KÍNH MỜ ====================
.tuvi-board-wrap {
    margin-bottom: 2.2rem;
}

.tuvi-board {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1rem;
    padding: 1.2rem;
    border-radius: 2.6rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    box-shadow: 0 1rem 3rem var(--shadow-color);

    &.hide-luunien .tuvi-star--luu {
        display: none;
    }

    &.hide-phutinh .tuvi-star--minor {
        display: none;
    }

    &.hide-lines .tuvi-center__svg {
        opacity: 0;
    }

    @include abs.screen(lg) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        padding: 1rem;
        border-radius: 2rem;
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
        padding: 0.85rem;
        border-radius: 1.8rem;
    }
}

@media (min-width: 992px) {
    .tuvi-palace[data-tuvi-chi="5"] {
        grid-column: 1;
        grid-row: 1;
    }
    .tuvi-palace[data-tuvi-chi="6"] {
        grid-column: 2;
        grid-row: 1;
    }
    .tuvi-palace[data-tuvi-chi="7"] {
        grid-column: 3;
        grid-row: 1;
    }
    .tuvi-palace[data-tuvi-chi="8"] {
        grid-column: 4;
        grid-row: 1;
    }
    .tuvi-palace[data-tuvi-chi="4"] {
        grid-column: 1;
        grid-row: 2;
    }
    .tuvi-palace[data-tuvi-chi="9"] {
        grid-column: 4;
        grid-row: 2;
    }
    .tuvi-palace[data-tuvi-chi="3"] {
        grid-column: 1;
        grid-row: 3;
    }
    .tuvi-palace[data-tuvi-chi="10"] {
        grid-column: 4;
        grid-row: 3;
    }
    .tuvi-palace[data-tuvi-chi="2"] {
        grid-column: 1;
        grid-row: 4;
    }
    .tuvi-palace[data-tuvi-chi="1"] {
        grid-column: 2;
        grid-row: 4;
    }
    .tuvi-palace[data-tuvi-chi="0"] {
        grid-column: 3;
        grid-row: 4;
    }
    .tuvi-palace[data-tuvi-chi="11"] {
        grid-column: 4;
        grid-row: 4;
    }

    .tuvi-center {
        grid-column: 2 / 4;
        grid-row: 2 / 4;
    }
}

.tuvi-center {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 1.8rem;
    border-radius: 2rem;
    background:
        radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--primary-color) 7%, transparent), transparent 68%),
        var(--body-bg);
    border: 1px solid var(--border-color);

    @include abs.screen(lg) {
        grid-column: 1 / -1;
        order: -1;
        padding: 1.4rem;
    }

    &__svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
        transition: opacity 0.25s ease;

        @include abs.screen(lg) {
            display: none;
        }
    }

    &__bento {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    // Hạ độ đục kính mờ xuống 82% để nhìn xuyên nhẹ thấy sơ đồ Tam Hợp / Xung Chiếu
    &__glass {
        padding: 1.2rem 1.4rem;
        border-radius: 1.5rem;
        background-color: color-mix(in srgb, var(--body-bg) 82%, transparent);
        border: 1px solid color-mix(in srgb, var(--border-color) 82%, transparent);
        backdrop-filter: blur(5px);
        box-shadow: 0 0.4rem 1.2rem color-mix(in srgb, var(--shadow-color) 55%, transparent);
    }

    &__head {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 0.5rem;
    }

    &__eyebrow {
        font-size: 1.05rem;
        font-weight: 800;
        letter-spacing: 0.1em;
        color: var(--primary-color);
    }

    &__name {
        font-size: 2.1rem;
        font-weight: 800;
        color: var(--text-color);
        line-height: 1.2;
    }

    &__chips {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 0.55rem;
    }

    &__chip {
        padding: 0.28rem 0.9rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-color);

        &--accent {
            background-color: var(--primary-soft-bg);
            border-color: color-mix(in srgb, var(--primary-color) 45%, transparent);
            color: var(--primary-color);
        }
    }

    &__bottom {
        display: flex;
        flex-direction: column;
        gap: 0.85rem;
    }

    &__tuhoa-list {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0.5rem;
    }

    &__tuhoa-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        padding: 0.3rem 0.85rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.14rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        transition: border-color 0.2s ease;

        &:hover {
            border-color: var(--primary-color);
        }
    }

    &__han {
        font-size: 1.22rem;
        line-height: 1.45;
        text-align: center;
        color: var(--text-muted);

        strong {
            color: var(--primary-color);
        }
    }

    // Dải chú thích trực tiếp đường tia Tam Hợp & Xung Chiếu
    &__ray-legend {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 0.6rem 1.2rem;
        padding-top: 0.7rem;
        border-top: 1px dashed var(--border-color);
        font-size: 1.12rem;
        font-weight: 700;
        color: var(--text-muted);

        @include abs.screen(lg) {
            display: none;
        }
    }

    &__ray-item {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;

        strong {
            color: var(--text-color);
        }
    }

    &__ray-swatch {
        display: inline-block;
        width: 2rem;
        height: 0;
        border-top: 2px dashed var(--primary-color);

        &--opp {
            border-top-color: var(--color-danger);
        }
    }
}

// Ô CUNG TỬ VI MICRO-BENTO (1 hàng "Cha Mẹ - Phụ Mẫu" + pill "ĐV: 12–21 tuổi" + Footer thoáng)
.tuvi-palace {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 0.8rem;
    min-height: 26rem;
    padding: 1.15rem;
    border-radius: 1.9rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    cursor: pointer;
    transition:
        border-color 0.2s ease,
        box-shadow 0.2s ease,
        background-color 0.2s ease,
        transform 0.18s ease;

    &:hover {
        border-color: color-mix(in srgb, var(--primary-color) 60%, var(--border-color));
        transform: translateY(-2px);
    }

    &.is-selected {
        border-color: var(--primary-color);
        box-shadow:
            0 0 0 2.5px var(--primary-soft-bg),
            0 1rem 2.2rem var(--shadow-color);
        z-index: 2;
    }

    &.is-opposite {
        border-color: var(--status-bad-border);
        background-color: color-mix(in srgb, var(--color-danger) 3%, var(--body-bg));
    }

    &.is-triad {
        border-color: color-mix(in srgb, var(--primary-color) 52%, var(--border-color));
        background-color: color-mix(in srgb, var(--primary-color) 3%, var(--body-bg));
    }

    @include abs.screen(sm) {
        min-height: auto;
        padding: 1.25rem;
    }

    &__head {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    &__head-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
    }

    &__title-line {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        min-width: 0;
        flex: 1 1 auto;
    }

    &__ico {
        width: 1.6rem;
        height: 1.6rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        flex-shrink: 0;
    }

    &__name {
        font-size: 1.28rem;
        font-weight: 800;
        color: var(--text-color);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;

        .tuvi-palace__classical {
            font-size: 1.12rem;
            font-weight: 700;
            color: var(--text-muted);
        }
    }

    &.is-menh &__name {
        color: var(--primary-color);
    }

    &__zodiac {
        display: inline-flex;
        align-items: center;
        gap: 0.3rem;
        flex-shrink: 0;
        padding: 0.25rem 0.65rem 0.25rem 0.35rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.12rem;
        font-weight: 800;
        color: var(--text-muted);
        white-space: nowrap;

        img {
            width: 1.65rem;
            height: 1.65rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
        }
    }

    &__head-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.45rem;
        flex-wrap: wrap;
    }

    &__daivan {
        display: inline-flex;
        align-items: center;
        padding: 0.22rem 0.75rem;
        border-radius: 99.9rem;
        background-color: var(--primary-soft-bg);
        font-size: 1.12rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
    }

    &__than-tag {
        padding: 0.18rem 0.65rem;
        border-radius: 99.9rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1rem;
        font-weight: 800;
        letter-spacing: 0.03em;
        line-height: 1.25;
    }

    &__chinh {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0.15rem;
        min-height: 5rem;
        padding: 0.65rem 0.75rem;
        border-radius: 1.35rem;
        background-color: var(--bg-surface);
        border: 1px solid color-mix(in srgb, var(--border-color) 75%, transparent);
        text-align: center;
    }

    &.is-selected &__chinh {
        background-color: var(--primary-soft-bg);
        border-color: color-mix(in srgb, var(--primary-color) 35%, transparent);
    }

    &__vcd {
        font-size: 1.16rem;
        font-weight: 700;
        font-style: italic;
        color: var(--text-muted);
        opacity: 0.88;
    }

    &__body {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.55rem;
        flex: 1;
    }

    &__col {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 0.22rem;
        min-width: 0;
        padding: 0.65rem 0.7rem;
        border-radius: 1.2rem;

        &--good {
            background-color: color-mix(in srgb, var(--status-good-bg) 55%, var(--bg-surface));
            border: 1px solid color-mix(in srgb, var(--status-good-border) 55%, transparent);
        }

        &--challenge {
            background-color: color-mix(in srgb, var(--status-bad-bg) 55%, var(--bg-surface));
            border: 1px solid color-mix(in srgb, var(--status-bad-border) 48%, transparent);
        }
    }

    &__col-empty {
        font-size: 1.1rem;
        color: var(--text-muted);
        opacity: 0.55;
    }

    &__foot {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        padding-top: 0.2rem;
    }

    &__badges {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 0.4rem;
    }

    &__tag {
        padding: 0.22rem 0.75rem;
        border-radius: 99.9rem;
        font-size: 1.06rem;
        font-weight: 800;
        letter-spacing: 0.02em;

        &--tuan {
            background-color: color-mix(in srgb, var(--text-color) 10%, transparent);
            color: var(--text-color);
        }

        &--triet {
            background-color: var(--status-bad-bg);
            color: var(--status-bad-text);
        }

        &--han {
            background-color: color-mix(in srgb, var(--el-luu) 14%, transparent);
            color: var(--el-luu);
        }
    }

    // Footer rõ ràng, nâng chiều cao và cỡ chữ dễ nhìn hơn
    &__foot-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        min-height: 3.6rem;
        padding: 0.5rem 0.85rem;
        border-radius: 1.1rem;
        background-color: var(--bg-surface);
        border: 1px solid color-mix(in srgb, var(--border-color) 70%, transparent);
        font-size: 1.16rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &__ts {
        padding: 0.24rem 0.75rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.12rem;
        font-weight: 700;
        color: var(--text-color);
    }
}

.tuvi-star {
    display: inline-flex;
    align-items: baseline;
    gap: 0.2rem;
    max-width: 100%;
    padding: 0.1rem 0.3rem;
    border-radius: 0.45rem;
    text-align: left;
    line-height: 1.28;
    cursor: pointer;
    transition: background-color 0.15s ease;

    &:hover {
        background-color: var(--body-bg);
        text-decoration: underline;
    }

    &--chinh {
        font-size: 1.42rem;
        font-weight: 800;
        justify-content: center;
    }

    &--sub {
        font-size: 1.15rem;
        font-weight: 700;
    }

    &--minor {
        font-size: 1.08rem;
        font-weight: 600;
        opacity: 0.85;
    }

    &--luu {
        font-size: 1.1rem;
        font-weight: 800;
        font-style: italic;
    }

    &__bright {
        font-size: 0.96rem;
        font-weight: 800;
        opacity: 0.85;
    }
}

// ==================== 4. BENTO DASHBOARD LUẬN GIẢI ====================
.tuvi-dashboard {
    display: flex;
    flex-direction: column;
    gap: 1.8rem;
}

.tuvi-kpi-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.4rem;

    @include abs.screen(xl) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.tuvi-kpi {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 0.7rem;
    padding: 1.8rem;
    border-radius: 2rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    box-shadow: 0 0.6rem 2rem var(--shadow-color);

    &__label {
        font-size: 1.12rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--text-muted);
    }

    &__value {
        font-size: 1.75rem;
        font-weight: 800;
        line-height: 1.25;
        color: var(--text-color);
    }

    &__sub {
        font-size: 1.25rem;
        line-height: 1.45;
        color: var(--text-muted);
    }

    &__pill {
        display: inline-flex;
        align-items: center;
        width: fit-content;
        padding: 0.25rem 0.9rem;
        border-radius: 99.9rem;
        background-color: var(--primary-soft-bg);
        color: var(--primary-color);
        font-size: 1.15rem;
        font-weight: 800;
    }

    &__pills-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 0.45rem;
    }

    &__mini-btn {
        padding: 0.28rem 0.75rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }
}

.tuvi-card {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    padding: 2.2rem;
    border-radius: 2.2rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    box-shadow: 0 0.8rem 2.2rem var(--shadow-color);

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 1.8rem;
    }

    &__head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__title {
        font-size: 1.85rem;
        font-weight: 800;
        color: var(--text-color);
        line-height: 1.25;
    }

    &__sub {
        margin-top: 0.3rem;
        font-size: 1.28rem;
        color: var(--text-muted);
    }

    &__badge {
        padding: 0.35rem 1.05rem;
        border-radius: 99.9rem;
        background-color: var(--primary-soft-bg);
        border: 1px solid color-mix(in srgb, var(--primary-color) 35%, var(--border-color));
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--primary-color);
        white-space: nowrap;
    }
}

// TIMELINE 12 ĐẠI VẬN: LƯỚI BENTO 4×3 SO LE
.tuvi-timeline {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.1rem;
    padding-bottom: 1.2rem;

    @include abs.screen(lg) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        padding-bottom: 0;
    }

    @include abs.screen(md) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }

    &__item {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        padding: 1.35rem 1.45rem;
        border-radius: 1.7rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        text-align: left;
        cursor: pointer;
        transition:
            border-color 0.2s ease,
            background-color 0.2s ease,
            transform 0.22s ease,
            box-shadow 0.22s ease;

        @media (min-width: 992px) {
            &:nth-child(even) {
                transform: translateY(1rem);

                &:hover {
                    transform: translateY(0.7rem);
                }
            }
        }

        &:hover {
            border-color: var(--primary-color);
            box-shadow: 0 0.8rem 2rem var(--shadow-color);
            transform: translateY(-3px);

            .tuvi-timeline__ico-box img {
                transform: scale(1.1) rotate(-5deg);
            }
        }

        &.is-current {
            border-color: var(--el-luu);
            background-color: color-mix(in srgb, var(--el-luu) 7%, var(--body-bg));
        }

        &.is-selected {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg);
            box-shadow: 0 0.6rem 1.8rem var(--shadow-color);
        }
    }

    &__top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.6rem;
    }

    &__age {
        padding: 0.22rem 0.75rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.24rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__score {
        font-size: 1.24rem;
        font-weight: 800;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;

        &.is-high {
            color: var(--color-success);
        }
        &.is-low {
            color: var(--color-warning);
        }
    }

    &__main {
        display: flex;
        align-items: center;
        gap: 0.9rem;
    }

    &__ico-box {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 3.6rem;
        height: 3.6rem;
        border-radius: 1.1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);

        img {
            width: 1.95rem;
            height: 1.95rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
            transition: transform 0.25s ease;
        }
    }

    &__palace {
        display: block;
        font-size: 1.42rem;
        font-weight: 800;
        color: var(--text-color);
        line-height: 1.2;
    }

    &__meta {
        display: block;
        margin-top: 0.15rem;
        font-size: 1.14rem;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__bar {
        width: 100%;
        height: 0.55rem;
        border-radius: 99.9rem;
        background-color: color-mix(in srgb, var(--border-color) 85%, transparent);
        overflow: hidden;

        span {
            display: block;
            height: 100%;
            border-radius: 99.9rem;
            background-color: var(--primary-color);
            transition: width 0.55s cubic-bezier(0.22, 1, 0.36, 1);

            &.is-high {
                background-color: var(--color-success);
            }
            &.is-low {
                background-color: var(--color-warning);
            }
        }
    }
}

.tuvi-insights {
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    gap: 1.8rem;
    align-items: start;

    @include abs.screen(lg) {
        grid-template-columns: 1fr;
    }

    &__side {
        display: flex;
        flex-direction: column;
        gap: 1.8rem;
    }
}

// CHI TIẾT CUNG: VÒNG ĐIỂM LỚN 10.8REM + ANIMATION QUÉT & ĐẾM SỐ
.tuvi-detail {
    &__hero {
        display: flex;
        align-items: center;
        gap: 2rem;
        padding: 1.8rem 2rem;
        border-radius: 1.8rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);

        @include abs.screen(sm) {
            flex-direction: column;
            align-items: center;
            text-align: center;
        }
    }

    &__ring {
        position: relative;
        flex-shrink: 0;
        width: 10.8rem;
        height: 10.8rem;
        display: flex;
        align-items: center;
        justify-content: center;
        --ring-color: var(--primary-color);

        &.is-high {
            --ring-color: var(--color-success);
        }
        &.is-low {
            --ring-color: var(--color-warning);
        }

        svg {
            width: 100%;
            height: 100%;
            transform: rotate(-90deg);
            filter: drop-shadow(0 0.4rem 0.9rem color-mix(in srgb, var(--ring-color) 28%, transparent));
        }

        &-track {
            fill: none;
            stroke: var(--border-color);
            stroke-width: 6.5;
        }

        &-progress {
            fill: none;
            stroke: var(--ring-color);
            stroke-width: 6.5;
            stroke-linecap: round;
        }

        &-center {
            position: absolute;
            display: flex;
            flex-direction: column;
            align-items: center;
            line-height: 1;
        }

        &-val {
            font-size: 2.7rem;
            font-weight: 800;
            color: var(--text-color);
            font-variant-numeric: tabular-nums;
        }

        &-max {
            margin-top: 0.25rem;
            font-size: 1.1rem;
            font-weight: 700;
            color: var(--text-muted);
        }
    }

    &__hero-info {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
        min-width: 0;

        @include abs.screen(sm) {
            align-items: center;
        }
    }

    &__rating {
        display: inline-flex;
        width: fit-content;
        padding: 0.3rem 1rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.24rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    &__role {
        font-size: 1.4rem;
        line-height: 1.58;
        color: var(--text-muted);
    }

    &__rel-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 0.6rem;
    }

    &__rel-chip {
        padding: 0.45rem 1.05rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        transition:
            border-color 0.2s ease,
            color 0.2s ease;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__tabs {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        padding: 0.35rem;
        border-radius: 1.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        width: fit-content;
    }

    &__tab {
        height: 3.3rem;
        padding: 0 1.2rem;
        border-radius: 1.05rem;
        font-size: 1.24rem;
        font-weight: 700;
        color: var(--text-muted);
        cursor: pointer;

        &.is-active {
            background-color: var(--body-bg);
            color: var(--primary-color);
            box-shadow: 0 0.2rem 0.8rem var(--shadow-color);
        }
    }

    &__star-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.85rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__star-card {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        padding: 1.15rem 1.3rem;
        border-radius: 1.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        text-align: left;
        cursor: pointer;
        transition:
            border-color 0.2s ease,
            transform 0.15s ease;

        &:hover {
            border-color: var(--primary-color);
            transform: translateY(-1px);
        }

        &-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.6rem;
            font-size: 1.34rem;

            strong {
                font-weight: 800;
            }

            span {
                font-size: 1.1rem;
                font-weight: 700;
                color: var(--text-muted);
            }
        }

        p {
            font-size: 1.24rem;
            line-height: 1.45;
            color: var(--text-muted);
        }
    }
}

.tuvi-pattern-list {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
}

.tuvi-pattern {
    padding: 1.25rem 1.4rem;
    border-radius: 1.5rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-left-width: 4px;

    &--good {
        border-left-color: var(--color-success);
    }
    &--special {
        border-left-color: var(--primary-color);
    }
    &--caution {
        border-left-color: var(--color-danger);
    }
    &--neutral {
        border-left-color: var(--el-kim);
    }

    &__name {
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--text-color);
        margin-bottom: 0.3rem;
    }

    &__desc {
        font-size: 1.26rem;
        line-height: 1.5;
        color: var(--text-muted);
    }
}

.tuvi-han-summary {
    display: flex;
    flex-direction: column;
    gap: 1rem;

    &__note {
        padding: 1.15rem 1.3rem;
        border-radius: 1.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.3rem;
        line-height: 1.5;
        color: var(--text-color);
    }

    &__luu-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.65rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__luu-btn {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        padding: 0.8rem 1rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.2rem;
        color: var(--text-muted);
        cursor: pointer;
        transition: border-color 0.2s ease;

        strong {
            color: var(--el-luu);
            font-weight: 800;
        }

        &:hover {
            border-color: var(--el-luu);
        }
    }
}

// ==================== 5. MODAL GIẢI NGHĨA SAO ====================
.tuvi-modal {
    position: fixed;
    inset: 0;
    z-index: 980;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.6rem;

    &__backdrop {
        position: absolute;
        inset: 0;
        background-color: var(--overlay-bg);
        backdrop-filter: blur(5px);
    }

    &__dialog {
        position: relative;
        z-index: 2;
        width: 100%;
        max-width: 54rem;
        display: flex;
        flex-direction: column;
        gap: 1.4rem;
        padding: 2.2rem 2.4rem;
        border-radius: 2.2rem;
        background-color: var(--body-bg);
        border: 1.5px solid var(--border-color);
        box-shadow: 0 2rem 5rem var(--shadow-color);
    }

    &__head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 1.2rem;
        padding-bottom: 1.2rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__title-group {
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
    }

    &__group-badge {
        display: inline-block;
        width: fit-content;
        padding: 0.25rem 0.9rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    &__title {
        font-size: 2.2rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 3.8rem;
        height: 3.8rem;
        border-radius: 1.1rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--text-muted);
        font-size: 1.5rem;
        cursor: pointer;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__meta {
        display: flex;
        flex-wrap: wrap;
        gap: 0.65rem;
    }

    &__pill {
        padding: 0.35rem 1rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-color);
    }

    &__short {
        font-size: 1.48rem;
        font-weight: 700;
        line-height: 1.45;
        color: var(--text-color);
    }

    &__context {
        padding: 1.15rem 1.4rem;
        border-radius: 1.4rem;
        background-color: var(--primary-soft-bg);
        border-left: 4px solid var(--primary-color);
        font-size: 1.34rem;
        line-height: 1.55;
        color: var(--text-color);
    }

    &__desc {
        font-size: 1.36rem;
        line-height: 1.65;
        color: var(--text-muted);
    }

    &__foot {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        flex-wrap: wrap;
        gap: 0.9rem;
        padding-top: 1rem;
        border-top: 1px solid var(--border-color);
    }
}

// ==================== 6. CHẾ ĐỘ IN / LƯU PDF ====================
@media print {
    @page {
        size: A4 landscape;
        margin: 8mm;
    }

    .header,
    .sidebar,
    .sidebar-backdrop,
    .footer,
    .ad-rails,
    .tts-dock,
    .pwa-banner,
    .tuvi-control,
    .tuvi-strip,
    .tuvi-palace-pills,
    .tuvi-timeline-card,
    .tuvi-glider {
        display: none !important;
    }

    .tuvi-page {
        padding: 0 !important;
    }

    .tuvi-board {
        display: grid !important;
        grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
        gap: 4px !important;
        padding: 4px !important;
        box-shadow: none !important;
        break-inside: avoid;
    }

    .tuvi-palace {
        min-height: 165px !important;
        padding: 6px !important;
        border-radius: 6px !important;
    }
}
```
