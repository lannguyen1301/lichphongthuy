## pages folder tổng 13033 dòng

### \_index.scss (13 dòng)

```scss
// Trong scss/pages/_index.scss
@forward "./home";
@forward "./clock";
@forward "./day";
@forward "./week";
@forward "./year";
@forward "./detail";
@forward "./festival";
@forward "./bazi";
@forward "./utilities";
@forward "./divination-detail";
@forward "./auth";
@forward "./profile";
```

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

### \_bazi.scss (1616 dòng)

```scss
// scss/pages/_bazi.scss
// Bàn lá số Bát Tự (Tứ Trụ, Ngũ Hành, Thập Thần, Dụng Thần & 8 Đại Vận)
@use "../abstracts" as abs;

.bazi-page {
    padding-bottom: abs.$gap-section-default;
    overflow-x: clip;

    &__pairs-wrapper {
        @extend %flexColumn;
        gap: 2.2rem;
        margin-top: 2.2rem;
    }

    &__pair-row {
        --grid-gutter-y: 2.2rem;
        align-items: stretch;
    }

    &__pair-col {
        @extend %flexColumn;
        gap: 2.2rem;
        min-width: 0;
    }
}

.bazi-card {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    min-width: 0;
    gap: 1.8rem;
    padding: 2.2rem 2.4rem;
    border-radius: 2.6rem;
    box-shadow: 0 0.6rem 2rem var(--shadow-color);

    &--grow {
        flex: 1;
        height: 100%;
        justify-content: space-between;
    }

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 2rem;
        gap: 1.4rem;
    }

    &__head {
        @extend %flexBetween;
        align-items: flex-start;
        flex-wrap: nowrap;
        gap: 1.4rem;
        padding-bottom: 1.2rem;
        border-bottom: 1px solid var(--border-color);

        > div:first-child {
            flex: 1 1 0%;
            min-width: 0;
        }

        @include abs.screen(sm) {
            flex-wrap: wrap;
        }
    }

    &__title {
        font-size: 1.9rem;
        font-weight: 800;
        line-height: 1.25;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.35rem;
        font-size: 1.3rem;
        font-weight: 600;
        line-height: 1.45;
        color: var(--text-muted);
    }

    &__tag,
    &__badge {
        @extend %pillBadge;
        @extend %flexItemFixed;
        padding: 0.45rem 1.3rem;
    }

    &__tag {
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--primary-color);
    }

    &__badge {
        background-color: var(--primary-color);
        color: #ffffff;
    }
}

// ==========================================================================
// 1. THANH CÔNG CỤ LẬP LÁ SỐ BÁT TỰ (.bazi-toolbar) & CUSTOM BENTO PICKER
// ==========================================================================
.bazi-toolbar {
    gap: 2rem;
    z-index: 35;

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.6rem;
        padding-bottom: 1.6rem;
        border-bottom: 1px solid var(--border-color);
    }

    &__title-wrap {
        @extend %flexColumn;
        gap: 0.6rem;
    }

    &__eyebrow {
        @extend %pillBadge;
        width: fit-content;
        padding: 0.4rem 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--primary-color);
        text-transform: uppercase;
        letter-spacing: 0.04em;

        &-icon {
            width: 1.6rem;
            height: 1.6rem;
        }
    }

    &__title {
        font-size: clamp(2.1rem, 2.5vw, 2.7rem);
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);
    }

    &__quick-actions {
        @extend %flexWrapGap;
        gap: 1rem;
    }

    &__preset-btn {
        height: 4.4rem;
        padding: 0 1.8rem 0 0.8rem;
        border-radius: 1.4rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1.5px solid var(--primary-color);
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--primary-color);
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);

        &:hover {
            background-color: var(--primary-color);
            color: #ffffff;
            transform: translateY(-2px);

            .bazi-toolbar__preset-icon-box {
                background-color: #ffffff;
            }

            .bazi-toolbar__preset-icon {
                transform: rotate(360deg) scale(1.1);
            }
        }
    }

    &__preset-icon-box {
        @extend %inlineFlexCenter;
        width: 3rem;
        height: 3rem;
        border-radius: 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        @extend %transTheme;
    }

    &__preset-icon {
        width: 1.8rem;
        height: 1.8rem;
        filter: var(--zodiac-filter);
        transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &__share-btn {
        height: 4.4rem;
        padding: 0 2rem;
        border-radius: 1.4rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.4rem;
        font-weight: 800;
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);

        &:hover {
            background-color: var(--primary-hover);
            transform: translateY(-2px);
        }
    }

    &__form {
        display: grid;
        grid-template-columns: 0.85fr 0.9fr 0.9fr 1.35fr 1.25fr 1.45fr;
        align-items: end;
        gap: 1.4rem;

        @include abs.screen(xl) {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        @include abs.screen(md) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__field {
        @extend %flexColumn;
        gap: 0.6rem;
        min-width: 0;
        position: relative;
    }

    &__label {
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 0.03em;
        padding-left: 0.2rem;
    }

    &__gender-group {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.5rem;
        height: 4.8rem;
        padding: 0.45rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 1.4rem;
    }

    &__gender-btn {
        @extend %inlineFlexCenter;
        gap: 0.6rem;
        height: 100%;
        border-radius: 1rem;
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-muted);
        @extend %textNoWrap;
        @extend %transTheme;

        &:hover {
            color: var(--text-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.3rem 0.8rem var(--shadow-color);

            .bazi-toolbar__gender-dot {
                background-color: #ffffff;
                box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
            }
        }
    }

    &__gender-dot {
        width: 0.75rem;
        height: 0.75rem;
        border-radius: 50%;
        background-color: var(--text-muted);
        @extend %flexItemFixed;
    }
}

// ==========================================================================
// 2. CỘT TRÁI CẶP 1: HỒ SƠ BẢN MỆNH & NHẬT CHỦ (.bazi-master-card)
// ==========================================================================
.bazi-master-card {
    flex: 1;
    height: 100%;
    overflow: hidden;
    justify-content: space-between;
    background-color: var(--primary-color);
    border-color: var(--primary-hover);
    color: #ffffff;
    box-shadow: 0 1rem 2.8rem var(--shadow-color);

    &__top {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 1.4rem;
    }

    &__badges {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__pill,
    &__term-pill {
        @extend %pillBadge;
        padding: 0.4rem 1.2rem;
    }

    &__pill {
        background-color: #ffffff;
        color: var(--primary-active);
    }

    &__term-pill {
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);
        color: #ffffff;
    }

    &__hero {
        @extend %flexItemCenter;
        gap: 1.5rem;
        padding-top: 0.4rem;
    }

    &__icon-box {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 6.4rem;
        height: 6.4rem;
        border-radius: 2rem;
        background-color: #ffffff;
        box-shadow: 0 0.8rem 2rem rgba(0, 0, 0, 0.18);
    }

    &__elem-icon {
        width: 3.8rem;
        height: 3.8rem;
        object-fit: contain;
    }

    &__title-group {
        @extend %flexColumn;
        gap: 0.25rem;
        min-width: 0;
    }

    &__label {
        font-size: 1.2rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--hero-text-soft);
    }

    &__name {
        font-size: 2.6rem;
        font-weight: 800;
        line-height: 1.15;
        color: #ffffff;
    }

    &__archetype {
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--hero-text-soft);
    }

    &__desc {
        padding: 1.3rem 1.5rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);
        border-radius: 1.6rem;
        font-size: 1.35rem;
        line-height: 1.55;
        color: #ffffff;
    }

    &__meta-grid {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__meta-item {
        @extend %flexColumn;
        gap: 0.25rem;
        min-width: 0;
        padding: 1.1rem 1.3rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);
        border-radius: 1.4rem;
    }

    &__meta-label {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--hero-text-soft);
    }

    &__meta-val {
        font-size: 1.35rem;
        font-weight: 800;
        color: #ffffff;
    }

    &__footer {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        padding-top: 0.4rem;
    }

    &__day-link {
        height: 4.2rem;
        padding: 0 1.8rem;
        background-color: var(--hero-chip-bg);
        border: 1px solid var(--hero-border-color);
        border-radius: 99.9rem;
        color: #ffffff;
        font-size: 1.35rem;
        font-weight: 800;

        img {
            width: 1.8rem;
            height: 1.8rem;
            filter: brightness(0) invert(1);
        }

        &:hover {
            background-color: #ffffff;
            color: var(--primary-active);

            img {
                filter: var(--zodiac-filter);
            }
        }
    }

    &__watermark {
        @extend %bentoWatermark;
        right: -1rem;
        bottom: -1rem;
        width: 14rem;
        height: 14rem;
        opacity: 0.15;
        filter: var(--zodiac-filter-active);
        transform: none;
    }
}

// ==========================================================================
// 3. CỘT PHẢI CẶP 1: BÀN LÁ SỐ TỨ TRỤ 4 CỘT
// ==========================================================================
.bazi-pillars-grid {
    flex: 1;
    width: 100%;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    align-items: stretch;
    gap: 1.2rem;

    @include abs.screen(xl) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.bazi-pillar-col {
    @extend %bentoSubCard;
    @extend %flexColumn;
    position: relative;
    min-width: 0;
    justify-content: flex-start;
    height: 100%;
    gap: 1rem;
    padding: 1.4rem 1.2rem;
    border-width: 1.5px;
    border-radius: 2rem;
    text-align: center;
    cursor: pointer;
    @extend %transInteractive;

    &--daymaster {
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 2px solid var(--primary-color);
        box-shadow: 0 0.8rem 2.2rem var(--shadow-color);
    }

    &__bg-wrap {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    }

    &__watermark {
        @extend %bentoWatermark;
        width: 6rem;
        height: 6rem;
        opacity: 0.1;
    }

    &:hover {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        transform: translateY(-3px);
        box-shadow: 0 1rem 2.4rem var(--shadow-color);

        .bazi-pillar-col__watermark {
            opacity: 0.24;
            transform: scale(1.1) rotate(0deg);
        }

        .bazi-pillar-col__char-icon img {
            transform: scale(1.14) rotate(8deg);
        }
    }

    &__head {
        position: relative;
        z-index: 2;
        @extend %flexColumnCenterAll;
        gap: 0.45rem;
        padding-bottom: 0.9rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__pillar-name {
        font-size: 1.3rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-color);
        @extend %textNoWrap;
    }

    &__ten-god {
        @extend %pillBadge;
        padding: 0.25rem 1.1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        color: var(--primary-color);

        &--master {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__main-chars {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.8rem;
        min-width: 0;
    }

    &__stem-box,
    &__branch-box {
        @extend %flexBetween;
        gap: 0.6rem;
        min-width: 0;
        padding: 0.9rem 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 1.4rem;
        text-align: left;
    }

    &__char-info {
        @extend %flexColumn;
        gap: 0.2rem;
        flex: 1 1 0%;
        min-width: 0;

        small {
            font-size: 1.05rem;
            font-weight: 700;
            line-height: 1.25;
            color: var(--text-muted);
            white-space: normal;
        }

        strong {
            font-size: 2rem;
            font-weight: 800;
            line-height: 1.1;
            color: var(--text-color);
        }
    }

    &__char-icon {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 3.4rem;
        height: 3.4rem;
        border-radius: 1rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);

        img {
            width: 2.1rem;
            height: 2.1rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
            transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        &--zodiac img {
            filter: var(--zodiac-filter);
        }
    }

    &__hidden-stems {
        flex: 1;
        position: relative;
        z-index: 2;
        min-width: 0;
        @extend %flexColumn;
        justify-content: flex-start;
        gap: 0.5rem;
        padding: 0.9rem;
        background-color: var(--body-bg);
        border: 1px dashed var(--border-color);
        border-radius: 1.4rem;
        text-align: left;
    }

    &__section-label {
        font-size: 1.05rem;
        font-weight: 800;
        text-transform: uppercase;
        color: var(--text-muted);
    }

    &__hidden-list {
        @extend %flexWrapGap;
        gap: 0.4rem;
    }

    &__hidden-chip {
        padding: 0.2rem 0.65rem;
        border-radius: 0.75rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-color);

        em {
            font-style: normal;
            color: var(--primary-color);
            font-weight: 800;
        }
    }

    &__foot {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.4rem;
        margin-top: auto;
        padding-top: 0.8rem;
        border-top: 1px dashed var(--border-color);
    }

    &__napam {
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__stage-pill {
        display: inline-block;
        width: fit-content;
        max-width: 100%;
        margin: 0 auto;
        padding: 0.2rem 0.9rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--primary-color);
        @extend %textEllipsis;
    }
}

// ==========================================================================
// 4. CỘT TRÁI CẶP 2: BIỂU ĐỒ NGŨ HÀNH & THẬP THẦN
// ==========================================================================
.bazi-wuxing-card {
    &__stage {
        @extend %bentoSubCard;
        display: grid;
        grid-template-columns: auto 1fr;
        align-items: center;
        gap: 1.8rem;
        padding: 1.4rem 1.6rem;
        border-radius: 2rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
            justify-items: center;
            text-align: center;
        }
    }

    &__svg-box {
        @extend %flexCenter;
    }

    &__legend {
        @extend %flexColumn;
        gap: 0.8rem;
        min-width: 0;
    }

    &__legend-item {
        @extend %flexItemCenter;
        gap: 0.8rem;
        font-size: 1.3rem;
        color: var(--text-color);

        @include abs.screen(sm) {
            justify-content: center;
        }
    }

    &__dot {
        width: 1.2rem;
        height: 1.2rem;
        border-radius: 50%;
        @extend %flexItemFixed;

        &--gen {
            border: 2px dashed #10b981;
        }

        &--ctrl {
            background-color: #ef4444;
        }
    }

    &__summary-note {
        padding-top: 0.6rem;
        border-top: 1px dashed var(--border-color);
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--primary-color);
    }
}

.bazi-elements-bars {
    @extend %flexColumn;
    gap: 0.9rem;

    &.is-in-view .bazi-element-row__fill {
        width: var(--target-w, 8%);
    }
}

.bazi-element-row {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 0.45rem;
    padding: 0.95rem 1.3rem;
    border-radius: 1.4rem;
    @extend %transInteractive;

    &:hover {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        transform: translateX(3px);
    }

    &__top {
        @extend %flexBetween;
        gap: 0.8rem;
        font-size: 1.3rem;
    }

    &__name {
        @extend %flexItemCenter;
        gap: 0.7rem;
        font-weight: 800;
        color: var(--text-color);

        img {
            width: 2rem;
            height: 2rem;
            object-fit: contain;
        }
    }

    &__meta {
        @extend %flexItemCenter;
        gap: 0.8rem;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
    }

    &__state {
        @extend %pillBadge;
        padding: 0.15rem 0.8rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        color: var(--primary-color);
    }

    &__track {
        width: 100%;
        height: 0.9rem;
        background-color: var(--body-bg);
        border-radius: 99.9rem;
        overflow: hidden;
        border: 1px solid var(--border-color);
    }

    &__fill {
        position: relative;
        width: 0;
        height: 100%;
        border-radius: 99.9rem;
        transition: width 1.05s cubic-bezier(0.22, 1, 0.36, 1);

        &--metal {
            background: linear-gradient(90deg, #ca8a04, #facc15);
        }
        &--wood {
            background: linear-gradient(90deg, #059669, #34d399);
        }
        &--water {
            background: linear-gradient(90deg, #2563eb, #60a5fa);
        }
        &--fire {
            background: linear-gradient(90deg, #dc2626, #f87171);
        }
        &--earth {
            background: linear-gradient(90deg, #b45309, #fbbf24);
        }
    }
}

.bazi-tengods-summary {
    @extend %flexColumn;
    gap: 0.9rem;
    margin-top: auto;
    padding: 1.3rem 1.4rem;
    background-color: var(--bg-surface);
    border: 1px dashed var(--border-color);
    border-radius: 1.8rem;

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.6rem;
    }

    &__title {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__hint {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__grid {
        @extend %flexColumn;
        gap: 0.65rem;

        &.is-in-view .bazi-tengods-row__fill {
            width: var(--target-w, 10%);
        }
    }
}

.bazi-tengods-row {
    display: grid;
    grid-template-columns: 12.6rem minmax(0, 1fr) auto;
    align-items: center;
    gap: 1.2rem;
    font-size: 1.2rem;

    @include abs.screen(sm) {
        grid-template-columns: 11rem minmax(0, 1fr) auto;
        gap: 0.8rem;
    }

    &__label {
        @extend %flexColumn;
        gap: 0.12rem;
        min-width: 0;
        line-height: 1.25;

        span {
            font-size: 1.24rem;
            font-weight: 800;
            color: var(--text-color);
            @extend %textEllipsis;
        }

        small {
            font-size: 1.08rem;
            font-weight: 600;
            color: var(--text-muted);
            @extend %textEllipsis;
        }
    }

    &__track {
        height: 0.75rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 99.9rem;
        overflow: hidden;
    }

    &__fill {
        width: 0;
        height: 100%;
        background-color: var(--primary-color);
        border-radius: 99.9rem;
        transition: width 1.1s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &__val {
        min-width: 3.4rem;
        text-align: right;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }
}

// ==========================================================================
// 5. CỘT PHẢI CẶP 2: DỤNG THẦN, HỶ THẦN, KỴ THẦN & 4 HỘP CẢI VẬN
// ==========================================================================
.bazi-gods-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-items: stretch;
    gap: 1.2rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.bazi-god-box {
    @extend %flexColumn;
    position: relative;
    min-width: 0;
    justify-content: space-between;
    height: 100%;
    gap: 0.8rem;
    padding: 1.5rem;
    border-radius: 1.8rem;
    border: 1.5px solid var(--border-color);
    cursor: pointer;
    @extend %transInteractive;

    &__bg-wrap {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    }

    &__watermark {
        position: absolute;
        right: -0.6rem;
        bottom: -0.6rem;
        width: 6.2rem;
        height: 6.2rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        opacity: 0.1;
        transform: rotate(-10deg);
        @extend %transWatermark;
    }

    &:hover {
        transform: translateY(-3px);
        box-shadow: 0 0.8rem 2rem var(--shadow-color);

        .bazi-god-box__watermark {
            opacity: 0.24;
            transform: scale(1.1) rotate(0deg);
        }
    }

    &--yong {
        background-color: var(--status-good-bg);
        border-color: var(--status-good-border);

        .bazi-god-box__role,
        .bazi-god-box__elem {
            color: var(--status-good-text);
        }
    }

    &--xi {
        background-color: var(--status-info-bg);
        border-color: var(--status-info-border);

        .bazi-god-box__role,
        .bazi-god-box__elem {
            color: var(--status-info-text);
        }
    }

    &--ji {
        background-color: var(--status-bad-bg);
        border-color: var(--status-bad-border);

        .bazi-god-box__role,
        .bazi-god-box__elem {
            color: var(--status-bad-text);
        }
    }

    &__top {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 0.8rem;
    }

    &__icon-wrap {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 4.2rem;
        height: 4.2rem;
        border-radius: 1.2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        box-shadow: 0 0.4rem 1rem var(--shadow-color);

        img {
            width: 2.5rem;
            height: 2.5rem;
            object-fit: contain;
            transition: transform 0.3s ease;
        }
    }

    &__role {
        font-size: 1.15rem;
        font-weight: 800;
        line-height: 1.3;
        text-transform: uppercase;
        letter-spacing: 0.02em;
        text-align: right;
    }

    &__elem {
        position: relative;
        z-index: 2;
        font-size: 1.95rem;
        font-weight: 800;
        line-height: 1.2;
    }

    &__desc {
        position: relative;
        z-index: 2;
        font-size: 1.25rem;
        font-weight: 600;
        line-height: 1.5;
        color: var(--text-color);
    }
}

.bazi-remedy-grid {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
    gap: 1.2rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.bazi-remedy-box {
    @extend %bentoSubCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    min-width: 0;
    justify-content: space-between;
    height: 100%;
    gap: 0.8rem;
    padding: 1.5rem 1.6rem;
    border-width: 1.5px;
    cursor: pointer;
    @extend %transInteractive;

    &__bg-wrap {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    }

    &:hover {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        transform: translateY(-2px);
        box-shadow: 0 0.8rem 1.8rem var(--shadow-color);

        .bazi-remedy-box__icon-wrap img {
            animation: baziIconHoverBounce 0.85s ease-in-out infinite;
        }

        .bazi-remedy-box__watermark {
            opacity: 0.22;
            transform: scale(1.1) rotate(0deg);
        }
    }

    &__head {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 0.8rem;
    }

    &__title-wrap {
        @extend %flexItemCenter;
        gap: 0.8rem;
        min-width: 0;
    }

    &__icon-wrap {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 3.6rem;
        height: 3.6rem;
        border-radius: 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);

        img {
            width: 2rem;
            height: 2rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
        }
    }

    &__label {
        font-size: 1.2rem;
        font-weight: 800;
        text-transform: uppercase;
        color: var(--text-muted);
    }

    &__tag {
        @extend %pillBadge;
        @extend %flexItemFixed;
        padding: 0.25rem 0.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.1rem;
        color: var(--primary-color);
    }

    &__val {
        position: relative;
        z-index: 2;
        font-size: 1.6rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        position: relative;
        z-index: 2;
        font-size: 1.25rem;
        font-weight: 600;
        line-height: 1.45;
        color: var(--text-muted);
    }

    &__watermark {
        @extend %bentoWatermark;
        right: -0.5rem;
        bottom: -0.5rem;
        width: 5.4rem;
        height: 5.4rem;
        opacity: 0.08;
    }
}

// ==========================================================================
// 6. TẦNG 4: CHU KỲ 8 ĐẠI VẬN (BENTO SOLE 3 - 4 - 1)
// ==========================================================================
.bazi-luck-section {
    margin-top: 2.2rem;
}

.bazi-luck-grid {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    align-items: stretch;
    gap: 1.5rem;

    @include abs.screen(sm) {
        gap: 1.2rem;
    }
}

.bazi-luck-card {
    @extend %bentoSubCard;
    @extend %flexColumn;
    position: relative;
    min-width: 0;
    grid-column: span 3;
    justify-content: space-between;
    height: 100%;
    min-height: 17.4rem;
    gap: 1rem;
    padding: 1.8rem 2rem;
    border-width: 1.5px;
    border-radius: 2.2rem;
    text-align: left;
    cursor: pointer;
    @extend %transInteractive;

    &:nth-child(-n + 3) {
        grid-column: span 4;
    }

    @include abs.screen(lg) {
        grid-column: span 6;

        &:nth-child(-n + 3) {
            grid-column: span 6;
        }

        &:nth-child(7) {
            grid-column: span 12;
        }
    }

    @include abs.screen(sm) {
        grid-column: span 12;
        min-height: auto;
        padding: 1.6rem;

        &:nth-child(-n + 3),
        &:nth-child(7) {
            grid-column: span 12;
        }
    }

    &--wide,
    &:nth-child(8) {
        grid-column: span 12;
        display: grid;
        grid-template-columns: 1.15fr 1fr;
        align-items: center;
        gap: 2.4rem;
        min-height: 14rem;
        padding: 2rem 2.4rem;

        @include abs.screen(md) {
            grid-template-columns: 1fr;
            gap: 1.2rem;
            padding: 1.6rem;
        }
    }

    &__bg-wrap {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    }

    &__watermark {
        @extend %bentoWatermark;
        right: 0.6rem;
        bottom: 0.4rem;
        width: 6.4rem;
        height: 6.4rem;
        transform: scale(0.9) rotate(-10deg);
    }

    &.is-current-luck {
        background-color: var(--primary-soft-bg, var(--body-bg));
        border: 2px solid var(--primary-color);
        box-shadow: 0 0.8rem 2.2rem var(--shadow-color);
    }

    &:hover {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        transform: translateY(-3px);
        box-shadow: 0 1rem 2.4rem var(--shadow-color);

        .bazi-luck-card__watermark {
            opacity: 0.32;
            transform: scale(1.1) rotate(0deg);
        }

        .bazi-luck-card__zodiac-box img {
            transform: scale(1.15) rotate(8deg);
        }
    }

    &__top {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
        width: 100%;
    }

    &__step {
        font-size: 1.25rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--text-muted);
        @extend %textNoWrap;
    }

    &__ages {
        @extend %pillBadge;
        padding: 0.3rem 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__mid {
        position: relative;
        z-index: 2;
        @extend %flexItemCenter;
        gap: 1.3rem;
        margin: 0.2rem 0;
    }

    &__zodiac-box {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 4.8rem;
        height: 4.8rem;
        border-radius: 1.4rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        box-shadow: 0 0.4rem 1rem var(--shadow-color);

        img {
            width: 3rem;
            height: 3rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
            transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }
    }

    &__canchi-group {
        @extend %flexColumn;
        gap: 0.2rem;
        min-width: 0;
    }

    &__canchi {
        font-size: 2.2rem;
        font-weight: 800;
        line-height: 1.15;
        color: var(--text-color);
        @extend %textNoWrap;
    }

    &__tengod {
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    &__foot {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
        width: 100%;
        margin-top: auto;
        padding-top: 0.9rem;
        border-top: 1px dashed var(--border-color);
    }

    &__napam {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
    }

    &__stage {
        @extend %pillBadge;
        padding: 0.2rem 0.85rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &__wide-left {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 1rem;
        padding-right: 2rem;
        border-right: 1px dashed var(--border-color);

        @include abs.screen(md) {
            padding-right: 0;
            border-right: none;
        }
    }

    &__wide-right {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.6rem;

        strong {
            font-size: 1.45rem;
            font-weight: 800;
            color: var(--primary-color);
        }

        p {
            font-size: 1.35rem;
            line-height: 1.55;
            color: var(--text-color);
        }
    }
}

// ==========================================================================
// 7. BỔ SUNG UX BÁT TỰ: CHUYỂN DƯƠNG/ÂM, HỒ SƠ, CẢNH BÁO RANH GIỚI, 5 HÀNH ĐỘNG
// ==========================================================================
.bazi-toolbar {
    &__mode-bar {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
        padding: 1rem 1.3rem;
        border-radius: 1.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
    }

    &__mode-left {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 1rem;
    }

    &__mode-label {
        font-size: 1.22rem;
        font-weight: 800;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 0.03em;
    }

    &__mode-preview {
        @extend %pillBadge;
        padding: 0.42rem 1.25rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.24rem;
        font-weight: 700;
        color: var(--text-color);

        strong {
            color: var(--primary-color);
            font-variant-numeric: tabular-nums;
        }
    }

    &__profile-btn {
        height: 4.4rem;
        padding: 0 1.6rem;
        border-radius: 1.4rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        font-size: 1.36rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-2px);
        }

        &.is-filled {
            background-color: var(--primary-soft-bg, var(--body-bg));
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }
}

// Khung ghi chú thông minh (Ranh giới Lập Xuân / Giờ Tý / Chế độ Tam Trụ)
.bazi-boundary-notice {
    @extend %flexColumn;
    gap: 0.65rem;

    &__item {
        display: flex;
        align-items: flex-start;
        gap: 0.9rem;
        padding: 1.05rem 1.35rem;
        border-radius: 1.4rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1px solid color-mix(in srgb, var(--primary-color) 32%, var(--border-color));
        font-size: 1.28rem;
        line-height: 1.5;
        color: var(--text-color);

        strong {
            color: var(--primary-color);
        }
    }

    &__badge {
        @extend %pillBadge;
        @extend %flexItemFixed;
        padding: 0.22rem 0.85rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.1rem;
        margin-top: 0.1rem;
    }
}

// Trạng thái cột Trụ Giờ khi chọn "Chưa rõ giờ sinh" (Tam Trụ)
.bazi-pillar-col--unknown {
    background-color: var(--body-bg);
    border-style: dashed;
    opacity: 0.88;

    .bazi-pillar-col__unknown-body {
        position: relative;
        z-index: 2;
        flex: 1;
        @extend %flexColumnCenterAll;
        gap: 0.8rem;
        padding: 1.6rem 1rem;
        border-radius: 1.4rem;
        background-color: var(--bg-surface);
        border: 1px dashed var(--border-color);
        text-align: center;

        strong {
            font-size: 1.5rem;
            font-weight: 800;
            color: var(--text-color);
        }

        p {
            font-size: 1.2rem;
            line-height: 1.5;
            color: var(--text-muted);
        }
    }
}
```

### \_clock.scss (20 dòng)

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

### \_day.scss (1360 dòng)

```scss
// scss/pages/_day.scss
@use "../abstracts" as abs;

// Animation riêng cho 3 vị thần Hướng Xuất Hành (chạy đồng bộ cả trên Card lẫn Modal)
@keyframes dayDirHyFloat {
    0%,
    100% {
        transform: translateY(0) scale(1) rotate(0deg);
    }
    50% {
        transform: translateY(-3px) scale(1.06) rotate(3deg);
    }
}

@keyframes dayDirTaiBounce {
    0%,
    100% {
        transform: translateY(0) scale(1);
    }
    35% {
        transform: translateY(-3.5px) scale(1.08);
    }
    65% {
        transform: translateY(0.5px) scale(0.98);
    }
}

@keyframes dayDirHacWarn {
    0%,
    65%,
    100% {
        transform: rotate(0deg) scale(1);
    }
    74% {
        transform: rotate(-7deg) scale(1.05);
    }
    82% {
        transform: rotate(7deg) scale(1.05);
    }
    90% {
        transform: rotate(-4deg) scale(1.02);
    }
}

@keyframes dayModalFloatSoft {
    0%,
    100% {
        transform: translateY(0) scale(1);
    }
    50% {
        transform: translateY(-4px) scale(1.04);
    }
}

.day-page {
    padding-bottom: abs.$gap-section-default;

    // 1. Thanh điều hướng Ngày trước / Hôm nay / Ngày sau
    &__toolbar {
        @extend %bentoCard;
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.4rem;
        margin-bottom: 2.4rem;
        padding: 1.4rem 2rem;
        border-radius: 2.2rem;

        @include abs.screen(sm) {
            padding: 1.2rem;
            border-radius: 1.8rem;
        }
    }

    &__nav-btn {
        height: 4.2rem;
        padding: 0 1.8rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-color);

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }
    }

    &__center-group {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        justify-content: center;
        gap: 1.2rem;
    }

    &__today-btn {
        height: 4rem;
        padding: 0 1.6rem;
        background-color: var(--primary-color);
        color: #ffffff;
        border-radius: 1.2rem;
        font-size: 1.35rem;
        font-weight: 800;
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);

        &:hover {
            background-color: var(--primary-hover);
        }
    }

    &__current-heading {
        font-size: 2rem;
        font-weight: 800;
        color: var(--text-color);

        @include abs.screen(sm) {
            font-size: 1.6rem;
        }
    }

    // Phản hồi trực quan cho nút Chia sẻ trên Tờ Lịch Bloc
    .bloc-card__date-hero {
        position: relative;
    }

    .bloc-card__share-btn.is-copied {
        background-color: var(--color-success);
        border-color: var(--color-success);
        color: #ffffff;
        transform: scale(1.06);
    }

    // ==========================================================================
    // 2. HỆ THỐNG 3 CẶP HÀNG NGANG KHÓA CHẶT 2 NGÃ TƯ
    // ==========================================================================
    &__pairs-wrapper {
        @extend %flexColumn;
        gap: 2rem;
    }

    &__pair-row {
        --grid-gutter-y: 2rem;
        align-items: stretch;
    }

    // Nâng z-index cột khi rê chuột để Tooltip ở cột Trái không bao giờ bị cột Phải đè khuất
    &__pair-col {
        @extend %flexColumn;
        position: relative;
        z-index: 1;
        gap: 2rem;

        &:hover,
        &:focus-within {
            z-index: 35;
        }
    }

    // Khóa nhịp thẻ Trực / Nhị Thập Bát Tú / Tuổi hợp-xung cân đối (hết khoảng trống "lỗ")
    &__fill-card {
        @extend %flexColumn;
        flex: 1;
        height: 100%;
        justify-content: flex-start;

        .fengshui-card__group {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

        .fengshui-card__ages {
            margin-top: auto;
        }
    }

    &__hours-boxes {
        align-items: stretch;

        .fengshui-hours__box {
            @extend %flexColumn;
            justify-content: flex-start;
            height: 100%;
        }

        .fengshui-hours__box--good .day-page__hours-icon {
            @extend %animHoangDaoSun;
        }

        .fengshui-hours__box--bad .day-page__hours-icon {
            @extend %animHacDaoMoon;
        }
    }

    &__hours-icon {
        width: 1.9rem;
        height: 1.9rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;
    }

    &__actions-card {
        @extend %flexColumn;
        flex: 1;
        height: 100%;
        justify-content: flex-start;
        gap: 1.6rem;
    }

    &__actions-grid {
        flex: 1;
        align-items: stretch;
        padding-bottom: 0;
        border-bottom: none;

        .fengshui-actions__box {
            height: 100%;
            justify-content: flex-start;
        }

        .fengshui-actions__list {
            align-content: flex-start;
        }
    }

    &__quote-box {
        margin-top: auto;
        padding: 1.4rem 1.8rem;
        background-color: var(--bg-surface);
        border: 1px dashed var(--border-color);
        border-radius: 1.6rem;
    }

    &__sun-card {
        justify-content: flex-start;
        gap: 1.5rem;
    }
}

// Pill thông báo sao chép link ngay phía trên nút Chia sẻ
.day-share-toast {
    position: absolute;
    bottom: calc(100% + 0.7rem);
    right: 0;
    z-index: 60;
    padding: 0.45rem 1.15rem;
    border-radius: 99.9rem;
    background-color: var(--color-success);
    color: #ffffff;
    font-size: 1.18rem;
    font-weight: 800;
    line-height: 1.25;
    white-space: nowrap;
    box-shadow: 0 0.6rem 1.6rem var(--shadow-color);
    pointer-events: none;
    @extend %animDropdownFadeIn;

    &[hidden] {
        display: none !important;
    }
}

.day-bento-card {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    gap: 1.5rem;
    padding: 2.2rem 2.4rem;

    &--grow {
        flex: 1;
        justify-content: space-between;
    }

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 1.8rem;
    }

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
        padding-bottom: 1.2rem;
        border-bottom: 1px solid var(--border-color);
    }

    &__title {
        font-size: 1.85rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.3rem;
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__tag,
    &__badge {
        @extend %pillBadge;
        padding: 0.4rem 1.2rem;
        font-weight: 700;
    }

    &__tag {
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--primary-color);
    }

    &__badge {
        background-color: var(--primary-color);
        color: #ffffff;
    }
}

// ==========================================================================
// 1. HƯỚNG XUẤT HÀNH (CÓ ANIMATION RIÊNG CHO HỶ THẦN, TÀI THẦN, HẠC THẦN)
// ==========================================================================
.day-directions-grid {
    flex: 1;
    @extend %gridCols3;
    align-items: stretch;
    gap: 1.4rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.day-dir-box {
    @extend %flexColumn;
    position: relative;
    justify-content: space-between;
    height: 100%;
    min-height: 12.8rem;
    gap: 0.8rem;
    padding: 1.5rem 1.6rem;
    border-radius: 1.8rem;
    border: 1.5px solid var(--border-color);
    text-decoration: none;
    color: inherit;
    cursor: pointer;
    @extend %transInteractive;

    &__card-bg {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    }

    &__watermark {
        @extend %bentoWatermark;
        width: 6.2rem;
        height: 6.2rem;
    }

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 0.8rem 2rem var(--shadow-color);

        .day-dir-box__watermark {
            opacity: 0.25;
            transform: scale(1.08) rotate(0deg);
        }
    }

    &__top {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 0.8rem;
    }

    &__icon-wrap {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 4.2rem;
        height: 4.2rem;
        border-radius: 1.2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        box-shadow: 0 0.4rem 1rem var(--shadow-color);

        img {
            width: 2.6rem;
            height: 2.6rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
            will-change: transform;
        }
    }

    &[data-dir-code="hy"] &__icon-wrap img {
        animation: dayDirHyFloat 2.8s ease-in-out infinite;
    }

    &[data-dir-code="tai"] &__icon-wrap img {
        animation: dayDirTaiBounce 2.6s ease-in-out infinite;
    }

    &[data-dir-code="hac"] &__icon-wrap img {
        animation: dayDirHacWarn 3.2s ease-in-out infinite;
    }

    &__body {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.25rem;
        margin-top: auto;
        padding-right: 2.4rem;
    }

    &--hy {
        background-color: var(--status-info-bg);
        border-color: var(--status-info-border);

        .day-dir-box__label,
        .day-dir-box__value {
            color: var(--status-info-text);
        }
    }

    &--tai {
        background-color: var(--status-good-bg);
        border-color: var(--status-good-border);

        .day-dir-box__label,
        .day-dir-box__value {
            color: var(--status-good-text);
        }
    }

    &--hac {
        background-color: var(--status-bad-bg);
        border-color: var(--status-bad-border);

        .day-dir-box__label,
        .day-dir-box__value {
            color: var(--status-bad-text);
        }
    }

    &__label {
        font-size: 1.2rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
    }

    &__value {
        font-size: 2.1rem;
        font-weight: 800;
        line-height: 1.2;
    }

    &__sub {
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--text-muted);
    }
}

// ==========================================================================
// 2. THÔNG TIN TIẾT KHÍ (24 ICON WEATHER + 6 NHÓM ANIMATION THỜI TIẾT)
// ==========================================================================
.day-solarterm-grid {
    flex: 1;
    @extend %gridCols3;
    align-items: stretch;
    gap: 1.4rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.day-solarterm-box {
    @extend %bentoSubCard;
    @extend %flexColumn;
    position: relative;
    justify-content: space-between;
    height: 100%;
    min-height: 11.4rem;
    gap: 0.8rem;
    padding: 1.5rem 1.6rem;
    border-width: 1.5px;
    text-decoration: none;
    color: inherit;
    cursor: pointer;
    @extend %transInteractive;

    &--primary {
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border-color: var(--primary-color);
    }

    &__card-bg {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    }

    &__watermark {
        @extend %bentoWatermark;
        right: -0.8rem;
        bottom: -0.8rem;
        width: 5.2rem;
        height: 5.2rem;
        opacity: 0.11;
        transform: rotate(-8deg);
    }

    &:hover {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        transform: translateY(-2px);
        box-shadow: 0 0.8rem 1.8rem var(--shadow-color);

        .day-solarterm-box__watermark {
            opacity: 0.24;
            transform: scale(1.08) rotate(0deg);
        }
    }

    &__top {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 0.8rem;
    }

    &__icon-wrap {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 3.8rem;
        height: 3.8rem;
        border-radius: 1.1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);

        img {
            width: 2.4rem;
            height: 2.4rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
            will-change: transform;
        }
    }

    &--primary[data-term-anim="wind"] &__icon-wrap img,
    &:hover[data-term-anim="wind"] &__icon-wrap img {
        @extend %animTermWind;
    }

    &--primary[data-term-anim="rain"] &__icon-wrap img,
    &:hover[data-term-anim="rain"] &__icon-wrap img {
        @extend %animTermRain;
    }

    &--primary[data-term-anim="sun"] &__icon-wrap img,
    &:hover[data-term-anim="sun"] &__icon-wrap img {
        @extend %animTermSun;
    }

    &--primary[data-term-anim="thunder"] &__icon-wrap img,
    &:hover[data-term-anim="thunder"] &__icon-wrap img {
        @extend %animTermThunder;
    }

    &--primary[data-term-anim="sprout"] &__icon-wrap img,
    &:hover[data-term-anim="sprout"] &__icon-wrap img {
        @extend %animTermSprout;
    }

    &--primary[data-term-anim="snow"] &__icon-wrap img,
    &:hover[data-term-anim="snow"] &__icon-wrap img {
        @extend %animTermSnow;
    }

    &__body {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.2rem;
        margin-top: auto;
        padding-right: 2.8rem;
    }

    &__label {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &__val {
        font-size: 1.75rem;
        font-weight: 800;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
    }

    &__sub {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--primary-color);
    }
}

// ==========================================================================
// 3. KHỔNG MINH LỤC DIỆU (12 Ô + 6 %animLucDieu*)
// ==========================================================================
.day-lucdieu-grid {
    flex: 1;
    @extend %gridCols4;
    grid-auto-rows: 1fr;
    align-items: stretch;
    gap: 1.1rem;

    @include abs.screen(md) {
        grid-template-columns: repeat(3, 1fr);
    }

    @include abs.screen(sm) {
        grid-template-columns: repeat(2, 1fr);
    }
}

.day-lucdieu-cell {
    @extend %flexColumn;
    position: relative;
    justify-content: space-between;
    height: 100%;
    min-height: 10.6rem;
    gap: 0.5rem;
    padding: 1.25rem 1.35rem;
    border-radius: 1.6rem;
    border: 1.5px solid var(--border-color);
    text-decoration: none;
    color: inherit;
    cursor: pointer;
    @extend %transInteractive;

    &__card-bg {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    }

    &__watermark {
        @extend %bentoWatermark;
        right: -0.4rem;
        bottom: -0.4rem;
        width: 4.6rem;
        height: 4.6rem;
        opacity: 0.1;
        transform: rotate(-8deg);
    }

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 0.8rem 1.8rem var(--shadow-color);

        .day-lucdieu-cell__watermark {
            opacity: 0.22;
            transform: scale(1.08) rotate(0deg);
        }
    }

    &--good {
        background-color: var(--status-good-bg);
        border-color: var(--status-good-border);

        .day-lucdieu-cell__name {
            color: var(--status-good-text);
        }
    }

    &--bad {
        background-color: var(--status-bad-bg);
        border-color: var(--status-bad-border);

        .day-lucdieu-cell__name {
            color: var(--status-bad-text);
        }
    }

    &__head {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 0.6rem;
    }

    &__icon {
        width: 2.3rem;
        height: 2.3rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;
    }

    &[data-lucdieu-slug="dai-an"] &__icon {
        @extend %animLucDieuDaiAn;
    }

    &[data-lucdieu-slug="luu-nien"] &__icon {
        @extend %animLucDieuLuuNien;
    }

    &[data-lucdieu-slug="toc-hy"] &__icon {
        @extend %animLucDieuTocHy;
    }

    &[data-lucdieu-slug="xich-khau"] &__icon {
        @extend %animLucDieuXichKhau;
    }

    &[data-lucdieu-slug="tieu-cat"] &__icon {
        @extend %animLucDieuTieuCat;
    }

    &[data-lucdieu-slug="khong-vong"] &__icon {
        @extend %animLucDieuKhongVong;
    }

    &__name {
        font-size: 1.45rem;
        font-weight: 800;
    }

    &__time {
        position: relative;
        z-index: 2;
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-color);
    }

    &__harmony {
        position: relative;
        z-index: 2;
        display: inline-block;
        width: fit-content;
        padding: 0.2rem 0.7rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 99.9rem;
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-muted);

        strong {
            color: var(--primary-color);
            font-weight: 800;
        }
    }
}

// ==========================================================================
// 4. THÔNG TIN MẶT TRỜI
// ==========================================================================
.day-sun-summary {
    @extend %gridCols2;
    gap: 1.2rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }

    &__pill {
        @extend %flexBetween;
        padding: 1.15rem 1.6rem;
        background-color: var(--primary-soft-bg, rgba(59, 130, 246, 0.1));
        border: 1px solid var(--primary-color);
        border-radius: 1.4rem;
        font-size: 1.35rem;

        span {
            font-weight: 600;
            color: var(--text-muted);
        }

        strong {
            font-weight: 800;
            color: var(--text-color);
        }
    }
}

.day-sun-table {
    @extend %flexColumn;
    flex: 1;
    border: 1px solid var(--border-color);
    border-radius: 1.6rem;
    overflow: hidden;

    &__head,
    &__row {
        display: grid;
        grid-template-columns: 0.85fr 2.2fr 1.05fr 1.05fr;
        align-items: center;
        gap: 1rem;
        padding: 1.25rem 1.6rem;

        @include abs.screen(sm) {
            grid-template-columns: 0.8fr 1.5fr 1fr 1fr;
            padding: 1rem;
            font-size: 1.2rem;
        }
    }

    &__head {
        background-color: var(--bg-surface);
        border-bottom: 1px solid var(--border-color);
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--text-muted);
        text-transform: uppercase;
    }

    &__th {
        @extend %flexItemCenter;
        gap: 0.55rem;
    }

    &__th-icon {
        width: 1.8rem;
        height: 1.8rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    .day-sun-rows-wrap {
        @extend %flexColumn;
        flex: 1;
    }

    &__row {
        flex: 1;
        background-color: var(--body-bg);
        border-bottom: 1px solid var(--border-color);
        font-size: 1.35rem;

        &:last-child {
            border-bottom: none;
        }
    }

    &__region {
        font-weight: 800;
        color: var(--primary-color);
    }

    &__place {
        font-weight: 600;
        color: var(--text-color);
    }

    &__time {
        @extend %flexItemCenter;
        gap: 0.6rem;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        color: var(--text-color);
    }

    &__time-icon {
        width: 2rem;
        height: 2rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }
}

// ==========================================================================
// 5. TẦNG DƯỚI (12 CANH GIỜ FULL-WIDTH)
// ==========================================================================
.day-hourly-section {
    margin-top: 2.8rem;

    &__header {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.4rem;
        padding-bottom: 1.4rem;
        border-bottom: 1px solid var(--border-color);
    }

    &__filters {
        @extend %flexWrapGap;
    }

    &__filter-btn {
        @extend %filterChip;
        gap: 0.7rem;
        height: 4rem;
        padding: 0 1.6rem;
        border-width: 1px;
        font-size: 1.35rem;
        font-weight: 700;

        &[data-day-hour-filter="good"] .day-hourly-section__dao-icon {
            @extend %animHoangDaoSun;
        }

        &[data-day-hour-filter="bad"] .day-hourly-section__dao-icon {
            @extend %animHacDaoMoon;
        }

        &:hover,
        &.is-active {
            .day-hourly-section__dao-icon {
                filter: brightness(0) invert(1);
            }
        }
    }

    &__dao-icon {
        width: 1.8rem;
        height: 1.8rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;
    }
}

.day-hourly-table {
    @extend %flexColumn;
    gap: 1.2rem;

    &__head {
        display: grid;
        grid-template-columns: 1.15fr 1.45fr 1.25fr 1.15fr 1.35fr;
        align-items: center;
        gap: 1.6rem;
        padding: 1.2rem 2.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.6rem;
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 0.03em;

        span:nth-child(4) {
            text-align: center;
        }

        @include abs.screen(lg) {
            display: none;
        }
    }

    &__list {
        @extend %flexColumn;
        gap: 1.4rem;
    }
}

.day-hour-row {
    @extend %bentoSubCard;
    position: relative;
    overflow: visible;
    display: grid;
    grid-template-columns: 1.15fr 1.45fr 1.25fr 1.15fr 1.35fr;
    align-items: center;
    gap: 1.6rem;
    min-height: 10.8rem;
    padding: 1.6rem 2.2rem;
    border-width: 1.5px;
    border-radius: 2.2rem;
    @extend %transInteractive;

    &:hover {
        background-color: var(--body-bg);
        border-color: var(--primary-color);
        box-shadow: 0 1rem 2.6rem var(--shadow-color);
        z-index: 20;
    }

    &.is-dimmed {
        opacity: 0.22;
        transform: scale(0.99);
    }

    @include abs.screen(lg) {
        grid-template-columns: repeat(2, 1fr);
        padding: 1.6rem;
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }

    &__col-link {
        position: relative;
        padding: 0.8rem 1rem;
        border-radius: 1.4rem;
        text-decoration: none;
        color: inherit;
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--tooltip-bg, var(--bg-surface));
            box-shadow: inset 0 0 0 1px var(--tooltip-border, var(--primary-color));
            z-index: 30;
        }
    }

    &__col-time {
        @extend %flexColumn;
        gap: 0.35rem;

        strong {
            font-size: 1.8rem;
            font-weight: 800;
            color: var(--text-color);
            @extend %transTheme;
        }

        span:not(.bento-tooltip):not(.bento-tooltip__desc):not(.bento-tooltip__tag) {
            display: inline-block;
            width: fit-content;
            padding: 0.25rem 0.9rem;
            background-color: var(--body-bg);
            border: 1px solid var(--border-color);
            border-radius: 99.9rem;
            font-size: 1.25rem;
            font-weight: 700;
            color: var(--primary-color);
            font-variant-numeric: tabular-nums;
        }

        &:hover > strong {
            color: var(--primary-color);
        }
    }

    &__col-napam {
        @extend %flexItemCenter;
        gap: 1.2rem;
    }

    &__napam-icon-box {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 4.6rem;
        height: 4.6rem;
        border-radius: 1.4rem;
        background-color: var(--body-bg);
        border: 1.5px solid var(--border-color);
        box-shadow: 0 0.4rem 1rem var(--shadow-color);
        @extend %transTheme;

        img {
            width: 2.6rem;
            height: 2.6rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
        }
    }

    &__napam-info {
        @extend %flexColumn;
        gap: 0.2rem;

        strong {
            font-size: 1.55rem;
            font-weight: 800;
            color: var(--text-color);
        }

        small {
            font-size: 1.2rem;
            font-weight: 600;
            color: var(--text-muted);
        }
    }

    &__col-lucdieu {
        @extend %flexColumn;
        align-items: flex-start;
        gap: 0.45rem;
    }

    &__badge {
        @extend %pillBadge;
        gap: 0.55rem;
        padding: 0.4rem 1.2rem;
        font-size: 1.35rem;

        img {
            width: 1.7rem;
            height: 1.7rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
            will-change: transform;
        }

        &[data-lucdieu-slug="dai-an"] img {
            @extend %animLucDieuDaiAn;
        }

        &[data-lucdieu-slug="luu-nien"] img {
            @extend %animLucDieuLuuNien;
        }

        &[data-lucdieu-slug="toc-hy"] img {
            @extend %animLucDieuTocHy;
        }

        &[data-lucdieu-slug="xich-khau"] img {
            @extend %animLucDieuXichKhau;
        }

        &[data-lucdieu-slug="tieu-cat"] img {
            @extend %animLucDieuTieuCat;
        }

        &[data-lucdieu-slug="khong-vong"] img {
            @extend %animLucDieuKhongVong;
        }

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

    &__dao-sub {
        @extend %flexItemCenter;
        gap: 0.5rem;
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &__dao-icon {
        width: 1.8rem;
        height: 1.8rem;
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

    &__col-wuxing {
        @extend %flexCenter;
    }

    &__col-bagua {
        @extend %flexItemCenter;
        justify-content: flex-start;
        gap: 1.2rem;
    }

    &__bagua-ring {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 5.6rem;
        height: 5.6rem;
        border-radius: 50%;
        background-color: var(--body-bg);
        border: 2px dashed var(--primary-color);
        padding: 0.8rem;
        box-shadow: 0 0.6rem 1.4rem var(--shadow-color);
        @extend %transInteractive;

        img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            filter: var(--zodiac-filter);
        }
    }

    &__col-bagua:hover &__bagua-ring {
        transform: scale(1.08) rotate(6deg);
        border-style: solid;
    }

    &__bagua-text {
        @extend %flexColumn;
        gap: 0.25rem;

        strong {
            font-size: 1.55rem;
            font-weight: 800;
            color: var(--text-color);
        }

        small {
            font-size: 1.25rem;
            color: var(--primary-color);
            font-weight: 700;
        }
    }
}

// VÒNG TRÒN SVG NGŨ HÀNH ĐỘNG
.wuxing-mini {
    width: 9.2rem;
    height: 9.2rem;
    overflow: visible;
    @extend %flexItemFixed;

    &--lg {
        width: 14rem;
        height: 14rem;
    }

    &__cycle {
        fill: none;
        stroke: #10b981;
        stroke-width: 1.8;
        stroke-dasharray: 6 4;
        opacity: 0.65;
        transform-origin: 60px 60px;
        @extend %animWuXingSpin;
    }

    &__star {
        fill: none;
        stroke: #ef4444;
        stroke-width: 1.3;
        opacity: 0.45;
    }

    &__node {
        @extend %transWuXingNode;

        text {
            font-size: 10.5px;
            font-weight: 800;
            text-anchor: middle;
            dominant-baseline: central;
            user-select: none;
        }

        &.is-dimmed {
            opacity: 0.18;
        }

        &.is-active {
            opacity: 1;
            filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.22));
            @extend %animWuXingPulse;
        }

        &.is-hour-element {
            circle {
                stroke: #ffffff;
                stroke-width: 2;
            }
        }

        &--fire {
            transform-origin: 60px 21px;
            circle {
                fill: #ef4444;
            }
            text {
                fill: #ffffff;
            }
        }

        &--earth {
            transform-origin: 97px 48px;
            circle {
                fill: #f59e0b;
            }
            text {
                fill: #ffffff;
            }
        }

        &--metal {
            transform-origin: 83px 91px;
            circle {
                fill: #e2e8f0;
                stroke: #64748b;
                stroke-width: 1.2;
            }
            text {
                fill: #0f172a;
            }
        }

        &--water {
            transform-origin: 37px 91px;
            circle {
                fill: #3b82f6;
            }
            text {
                fill: #ffffff;
            }
        }

        &--wood {
            transform-origin: 23px 48px;
            circle {
                fill: #10b981;
            }
            text {
                fill: #ffffff;
            }
        }
    }
}

// ==========================================================================
// 6. BENTO MODAL QUICK-VIEW GIẢI NGHĨA CHUYÊN SÂU (#day-term-modal)
// ==========================================================================

@media (prefers-reduced-motion: reduce) {
    .day-dir-box__icon-wrap img,
    .day-term-modal__visual img {
        animation: none !important;
    }
}
```

### \_detail.scss (812 dòng)

```scss
// scss/pages/_detail.scss
@use "../abstracts" as abs;

.detail-page {
    padding-bottom: abs.$gap-section-default;

    // 1. Thanh điều hướng đầu trang (Back + Breadcrumb + Prev/Next)
    &__top-bar {
        @extend %bentoCard;
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.4rem;
        margin-bottom: 2.2rem;
        padding: 1.4rem 1.8rem;
        border-radius: 2rem;
    }

    &__top-left,
    &__top-right,
    &__badges {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 1rem;
    }

    &__back-btn,
    &__step-btn,
    &__share-btn {
        height: 4rem;
        padding: 0 1.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-color);

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }
    }

    &__share-btn {
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: #ffffff;

        &:hover {
            background-color: var(--primary-hover);
            color: #ffffff;
        }
    }

    &__step-text {
        @include abs.screen(sm) {
            display: none;
        }
    }

    &__cat-pill,
    &__date-pill {
        @extend %pillBadge;
        height: 3.6rem;
        padding: 0 1.4rem;
        font-size: 1.3rem;
        font-weight: 700;
    }

    &__cat-pill {
        background-color: var(--primary-color);
        color: #ffffff;
    }

    &__date-pill {
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--text-color);
    }

    &__content-row {
        --grid-gutter-y: 2.4rem;
        margin-top: 2.4rem;
        align-items: flex-start;
    }
}

// 2. Tầng 1: Khối Hero Bento
.detail-hero {
    @extend %bentoCard;
    @extend %flexColumn;
    gap: 2.2rem;
    padding: 2.6rem;
    border-radius: 2.8rem;
    box-shadow: 0 0.8rem 2.4rem var(--shadow-color);

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 2rem;
        gap: 1.6rem;
    }

    &__row {
        --grid-gutter-y: 2.2rem;
        align-items: stretch;
    }

    &__media {
        position: relative;
        width: 100%;
        height: 100%;
        aspect-ratio: 16 / 9;
        border-radius: 2rem;
        overflow: hidden;
        border: 1.5px solid var(--border-color);
        background-color: var(--bg-surface);
        cursor: zoom-in;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);

            .detail-hero__img {
                transform: scale(1.03);
            }
        }
    }

    &__img {
        @extend %imgCover;
        transition: transform 0.45s ease;
    }

    &__zoom-badge {
        @extend %pillBadge;
        position: absolute;
        right: 1.2rem;
        bottom: 1.2rem;
        z-index: 3;
        padding: 0.6rem 1.2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--primary-color);
        font-weight: 700;
        color: var(--text-color);
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        backdrop-filter: blur(8px);
        @extend %transInteractive;

        &:hover {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__info {
        @extend %flexColumn;
        justify-content: space-between;
        height: 100%;
        gap: 1.8rem;
    }

    &__eyebrow-group {
        @extend %flexColumn;
        gap: 1.2rem;
    }

    &__occasion-tag {
        @extend %pillBadge;
        width: fit-content;
        padding: 0.55rem 1.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--primary-color);

        &-icon {
            width: 1.6rem;
            height: 1.6rem;
        }
    }

    &__title {
        font-size: clamp(2.6rem, 3.2vw, 3.6rem);
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);
    }

    &__quote-box {
        padding: 1.8rem 2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-left: 4px solid var(--primary-color);
        border-radius: 0 1.8rem 1.8rem 0;
    }

    &__quote-text {
        font-size: 1.55rem;
        font-style: italic;
        line-height: 1.6;
        color: var(--text-color);
    }

    &__quote-author {
        display: block;
        margin-top: 0.8rem;
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    &__action-row {
        @extend %flexItemCenter;
        gap: 1rem;
    }

    &__calendar-btn {
        height: 4.4rem;
        padding: 0 2rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.4rem;
        font-weight: 700;
        box-shadow: 0 0.6rem 1.6rem var(--shadow-color);

        .icon {
            filter: brightness(0) invert(1);
            width: 1.8rem;
            height: 1.8rem;
        }

        &:hover {
            background-color: var(--primary-hover);
            transform: translateY(-2px);
        }
    }

    &__stats-grid {
        @extend %gridCols4;
        gap: 1.6rem;
        padding-top: 2rem;
        border-top: 1px solid var(--border-color);

        @include abs.screen(lg) {
            grid-template-columns: repeat(2, 1fr);
        }

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }
}

.detail-stat-card {
    @extend %bentoSubCard;
    @extend %bentoInteractive;
    @extend %flexItemCenter;
    position: relative;
    overflow: hidden;
    min-height: 11rem;
    gap: 1.5rem;
    padding: 1.6rem 1.8rem;
    border-radius: 2rem;

    &:hover .detail-stat-card__bg-zodiac {
        opacity: 0.22;
        transform: scale(1.08) rotate(0deg);
    }

    &__icon-box {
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

    &__zodiac {
        width: 3.4rem;
        height: 3.4rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        will-change: transform;

        &--spin {
            animation: detailIconSpin 14s linear infinite;
        }

        &--twinkle {
            animation: detailIconTwinkle 2.4s ease-in-out infinite;
        }

        &--float {
            animation: detailIconFloat 3s ease-in-out infinite;
        }

        &--sun {
            animation: detailIconSpin 20s linear infinite;
        }
    }

    &__icon {
        width: 2.6rem;
        height: 2.6rem;
        object-fit: contain;
    }

    &__content {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.35rem;
        min-width: 0;
    }

    &__label {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &__value {
        font-size: 1.75rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__bg-zodiac {
        @extend %bentoWatermark;
        right: 0.6rem;
        bottom: 0.4rem;
        width: 5.6rem;
        height: 5.6rem;
        opacity: 0.1;
    }
}

@media (prefers-reduced-motion: reduce) {
    .detail-stat-card__zodiac {
        &--spin,
        &--twinkle,
        &--float,
        &--sun {
            animation: none;
        }
    }
}

// 3. Cột Trái (8 cột): Nội dung Bài viết, Bento Luận Giải & Thư viện Ảnh
.detail-article {
    @extend %bentoCard;
    @extend %flexColumn;
    gap: 2.4rem;
    padding: 3rem;
    border-radius: 2.6rem;

    @include abs.screen(sm) {
        padding: 1.8rem;
        border-radius: 2rem;
    }

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
        padding-bottom: 1.4rem;
        border-bottom: 1px solid var(--border-color);
    }

    &__heading {
        font-size: 2.3rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__type-tag {
        @extend %pillBadge;
        padding: 0.45rem 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__body {
        @extend %flexColumn;
        gap: 1.6rem;
        font-size: 1.65rem;
        line-height: 1.8;
        color: var(--text-color);

        p:first-of-type::first-letter {
            font-size: 3.4rem;
            font-weight: 800;
            color: var(--primary-color);
            float: left;
            line-height: 1;
            margin-right: 1rem;
            margin-top: 0.4rem;
        }
    }

    .div-detail-blocks {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1.6rem;

        @include abs.screen(md) {
            grid-template-columns: 1fr;
        }
    }

    .div-detail-block {
        @extend %bentoSubCard;
        @extend %bentoInteractive;
        @extend %flexColumn;
        gap: 0.9rem;
        height: 100%;
        padding: 2rem 2.2rem;
        border-radius: 2rem;

        &--highlight {
            grid-column: 1 / -1;
            background-color: var(--primary-soft-bg, var(--bg-surface));
            border-color: var(--primary-color);
        }
    }
}

.detail-gallery {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 1.6rem;
    padding: 2.2rem;
    border-radius: 2.2rem;

    @include abs.screen(sm) {
        padding: 1.4rem;
        border-radius: 1.8rem;
    }

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
    }

    &__title {
        font-size: 1.8rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.2rem;
        font-size: 1.3rem;
        color: var(--text-muted);
    }

    &__hint-badge {
        @extend %pillBadge;
        padding: 0.5rem 1.2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__grid {
        @extend %gridCols2;
        gap: 1.6rem;

        &--single {
            grid-template-columns: 1fr;
        }

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__item {
        position: relative;
        width: 100%;
        aspect-ratio: 16 / 9;
        overflow: hidden;
        border-radius: 1.8rem;
        border: 1.5px solid var(--border-color);
        background-color: var(--body-bg);
        cursor: zoom-in;
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            transform: translateY(-2px);
            box-shadow: 0 1rem 2.4rem var(--shadow-color);

            .detail-gallery__img {
                transform: scale(1.03);
            }

            .detail-gallery__caption {
                background-color: var(--primary-color);
                border-color: var(--primary-hover);
                color: #ffffff;

                .detail-gallery__caption-badge {
                    background-color: #ffffff;
                    color: var(--primary-color);
                }
            }
        }
    }

    &__img {
        @extend %imgCover;
        transition: transform 0.45s ease;
    }

    &__caption {
        position: absolute;
        right: 1.2rem;
        bottom: 1.2rem;
        z-index: 3;
        @extend %flexItemCenter;
        gap: 0.8rem;
        max-width: calc(100% - 2.4rem);
        padding: 0.65rem 1.2rem 0.65rem 0.8rem;
        background-color: var(--body-bg);
        color: var(--text-color);
        border: 1.5px solid var(--primary-color);
        border-radius: 1.2rem;
        box-shadow: 0 0.6rem 1.8rem var(--shadow-color);
        backdrop-filter: blur(10px);
        font-size: 1.3rem;
        font-weight: 700;
        line-height: 1.3;
        pointer-events: none;
        @extend %transTheme;

        @include abs.screen(sm) {
            right: 0.8rem;
            bottom: 0.8rem;
            max-width: calc(100% - 1.6rem);
            padding: 0.5rem 0.9rem 0.5rem 0.6rem;
            font-size: 1.15rem;
        }

        &-badge {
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
        }

        &-text {
            @extend %textClamp2;
        }
    }
}

.detail-sources {
    padding: 2rem 2.2rem;
    background-color: var(--bg-surface);
    border: 1px dashed var(--border-color);
    border-radius: 2rem;

    &__title {
        font-size: 1.65rem;
        font-weight: 800;
        color: var(--text-color);
        margin-bottom: 1.2rem;
    }

    &__list {
        @extend %flexColumn;
        gap: 0.8rem;
    }

    &__item {
        font-size: 1.45rem;
        color: var(--text-color);
        padding-left: 1.6rem;
        position: relative;

        &::before {
            content: "•";
            position: absolute;
            left: 0;
            color: var(--primary-color);
            font-weight: 800;
        }
    }
}

// 4. Cột Phải Sticky: Danh sách tra cứu & Bộ lọc
.detail-sidebar {
    position: sticky;
    top: calc(#{abs.$header-top-offset} + #{abs.$header-height-pc} + 2rem);

    @include abs.screen(lg) {
        position: static;
    }

    &__card {
        @extend %bentoCard;
        @extend %flexColumn;
        gap: 1.6rem;
        padding: 2.4rem;
        border-radius: 2.6rem;
    }

    &__head {
        @extend %flexBetween;
        padding-bottom: 1.2rem;
        border-bottom: 1px solid var(--border-color);
    }

    &__title {
        font-size: 1.9rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__count {
        @extend %pillBadge;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__filters {
        @extend %gridCols3;
        gap: 0.6rem;
        padding: 0.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.2rem;
    }

    &__filter-btn {
        height: 3.4rem;
        border-radius: 0.9rem;
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %transTheme;

        &:hover {
            color: var(--text-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__list {
        @extend %flexColumn;
        gap: 1rem;
        max-height: 60rem;
        overflow-y: auto;
        padding: 0.6rem 0.6rem 1rem 0.2rem;
    }

    &__item {
        @extend %bentoSubCard;
        @extend %flexItemCenter;
        gap: 1.2rem;
        padding: 1.1rem 1.2rem;
        border-radius: 1.6rem;
        @extend %transInteractive;

        &:hover,
        &.is-current {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            transform: translateY(-2px);
            box-shadow: 0 0.6rem 1.4rem var(--shadow-color);
        }

        &.is-current {
            border-width: 1.5px;
        }
    }

    &__date-box {
        @extend %flexColumnCenterAll;
        @extend %flexItemFixed;
        width: 5rem;
        height: 5rem;
        border-radius: 1.4rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-weight: 800;
        line-height: 1.1;

        small {
            font-size: 1.05rem;
            opacity: 0.9;
        }

        strong {
            font-size: 1.7rem;
        }
    }

    &__item-info {
        @extend %flexColumn;
        gap: 0.3rem;
        min-width: 0;
    }

    &__item-name {
        font-size: 1.45rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__item-occasion {
        font-size: 1.25rem;
        color: var(--text-muted);
        @extend %textClamp2;
    }
}

// 5. Hộp thoại Lightbox phóng to ảnh tư liệu
.detail-lightbox {
    @extend %fixedCover;
    @extend %flexCenter;
    z-index: 95;
    padding: 2.4rem;

    &__backdrop {
        @extend %absCover;
        background-color: rgba(0, 0, 0, 0.82);
        backdrop-filter: blur(6px);
    }

    &__figure {
        @extend %flexColumnCenterAll;
        @extend %animDropdownFadeIn;
        position: relative;
        z-index: 2;
        max-width: 102rem;
        width: 100%;
        gap: 1.4rem;
    }

    &__close {
        position: absolute;
        top: -1.6rem;
        right: -1.6rem;
        @extend %inlineFlexCenter;
        width: 4.4rem;
        height: 4.4rem;
        border-radius: 50%;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.8rem;
        font-weight: 800;
        box-shadow: 0 0.6rem 1.8rem rgba(0, 0, 0, 0.4);

        @include abs.screen(sm) {
            top: 0.8rem;
            right: 0.8rem;
        }
    }

    &__img {
        max-height: 78vh;
        width: auto;
        border-radius: 2rem;
        border: 2px solid var(--primary-color);
        box-shadow: 0 2rem 5rem rgba(0, 0, 0, 0.5);
    }

    &__caption {
        padding: 0.8rem 2rem;
        background-color: var(--body-bg);
        border-radius: 99.9rem;
        font-size: 1.45rem;
        font-weight: 700;
        color: var(--text-color);
    }
}
```

### \_divination-detail.scss (104 dòng)

```scss
// scss/pages/_divination-detail.scss
// Thành phần dùng chung cho iching-detail.html, tarot-detail.html & numerology-detail.html
@use "../abstracts" as abs;

.div-detail-hero__subtitle {
    font-size: 1.45rem;
    font-weight: 600;
    line-height: 1.5;
    color: var(--text-muted);
}

.div-detail-block {
    &__title {
        font-size: 1.65rem;
        font-weight: 800;
        line-height: 1.35;
        color: var(--primary-color);
    }

    &__text {
        font-size: 1.5rem;
        line-height: 1.75;
        color: var(--text-color);
    }
}

.div-related-section {
    @extend %flexColumn;
    gap: 1.6rem;
    padding-top: 2rem;
    border-top: 1px dashed var(--border-color);

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
    }

    &__title {
        font-size: 1.9rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.3rem;
        font-size: 1.35rem;
        color: var(--text-muted);
    }
}

// Lưới 3 Quẻ Biến Kinh Dịch (Hỗ • Thác • Tống)
.div-related-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.4rem;

    @include abs.screen(md) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.div-sidebar-search {
    width: 100%;

    .util-field__input {
        height: 4.4rem;
        font-size: 1.4rem;
    }
}

.div-sidebar-chips {
    @extend %flexWrapGap;
    gap: 0.65rem;
}

.div-sidebar-chip {
    @extend %pillBadge;
    height: 3.4rem;
    padding: 0 1.25rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--text-muted);
    cursor: pointer;

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        color: var(--primary-color);
    }

    &.is-active,
    &[aria-pressed="true"] {
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: #ffffff;
    }
}
```

### \_festival.scss (13 dòng)

```scss
// scss/pages/_festival.scss
@use "../abstracts" as abs;

// Tắt sticky của Header tổng chỉ riêng trên trang Festival (các trang khác giữ nguyên 100%)
body[data-page="festival"] .header,
.festival-body .header {
    position: relative;
    top: 0;
}

.festival-page {
    padding-bottom: abs.$gap-section-default;
}
```

### \_home.scss (25 dòng)

```scss
// scss/pages/_home.scss
@use "../abstracts" as abs;

.home-page {
    padding-bottom: abs.$gap-section-default;

    &__row {
        --grid-gutter-y: 2.4rem;
        align-items: flex-start;
    }

    &__left {
        @extend %flexColumn;
        gap: 1.6rem;
    }

    &__right {
        position: sticky;
        top: calc(#{abs.$header-top-offset} + #{abs.$header-height-pc} + 2rem);

        @include abs.screen(lg) {
            position: static;
        }
    }
}
```

### \_profile.scss (1769 dòng)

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
```

### \_week.scss (6 dòng)

```scss
// scss/pages/_week.scss
@use "../abstracts" as abs;

.week-page {
    padding-bottom: abs.$gap-section-default;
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

### folder utilities tổng 5620 dòng

<!-- scss/pages/utilities -->

#### \_index.scss (8 dòng)

```scss
// scss/pages/utilities/_index.scss
@forward "./util-base";
@forward "./util-clock";
@forward "./util-calendar";
@forward "./util-iching";
@forward "./util-tarot";
@forward "./util-numerology";
@forward "./util-explore";
```

#### \_util-base.scss (936 dòng)

```scss
// scss/pages/utilities/_util-base.scss
// Khung trang, Header Bento 2 tầng, Card/Form/Stepper dùng chung, Icon Mask, Modal & Lightbox
@use "../../abstracts" as abs;

.util-page {
    padding-bottom: abs.$gap-section-default;
    overflow-x: clip;

    &__spotlight-row {
        --grid-gutter-y: 2.2rem;
        align-items: stretch;
    }

    &__col {
        @extend %flexColumn;
        gap: 2rem;
        min-width: 0;
    }
}

.util-sr-only {
    @extend %srOnly;
}

// ==========================================================================
// 1. HEADER & BENTO DUAL-NAVBAR 2 TẦNG (.util-header)
// ==========================================================================
.util-header {
    position: relative;
    z-index: 30;
    @extend %flexColumn;
    gap: 1.2rem;
    margin-bottom: 2.4rem;

    &__top-card {
        @extend %flexColumn;
        gap: 1.5rem;
        padding: 2rem 2.4rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 2.6rem;
        box-shadow: 0 0.6rem 2rem var(--shadow-color);
        @extend %transHeaderScroll;

        @include abs.screen(sm) {
            padding: 1.5rem 1.6rem;
            border-radius: 2rem;
        }
    }

    &--scrolled &__top-card {
        box-shadow: 0 1.2rem 3rem var(--shadow-color);
        border-color: var(--primary-color);
        backdrop-filter: blur(10px);
    }

    &__brand-row {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.6rem;
        padding-bottom: 1.4rem;
        border-bottom: 1px solid var(--border-color);
    }

    &__brand-box,
    &__brand-link {
        @extend %flexItemCenter;
        gap: 1.4rem;
        min-width: 0;
    }

    &__logo-box {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 5.2rem;
        height: 5.2rem;
        border-radius: 1.5rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1.5px solid var(--primary-color);
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover {
            transform: translateY(-2px);

            .util-header__logo-img {
                animation: baziIconHoverBounce 0.85s ease-in-out infinite;
            }
        }
    }

    &__logo-img {
        width: 2.8rem;
        height: 2.8rem;
        filter: var(--zodiac-filter);
    }

    &__title-group {
        @extend %flexColumn;
        gap: 0.3rem;
        min-width: 0;
    }

    &__eyebrow {
        @extend %inlineFlexCenter;
        gap: 0.6rem;
        width: fit-content;
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--primary-color);
        text-transform: uppercase;
        letter-spacing: 0.04em;

        &-icon {
            width: 1.6rem;
            height: 1.6rem;
            filter: var(--zodiac-filter);
        }
    }

    &__title {
        font-size: clamp(2rem, 2.4vw, 2.5rem);
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__actions {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 1rem;
    }

    &__modal-trigger {
        height: 4.4rem;
        padding: 0 1.8rem;
        border-radius: 1.4rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1.5px solid var(--primary-color);
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--primary-color);

        .icon {
            width: 1.8rem;
            height: 1.8rem;
            filter: var(--zodiac-filter);
        }

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            color: #ffffff;
            transform: translateY(-2px);

            .icon {
                filter: brightness(0) invert(1);
            }
        }

        @include abs.screen(sm) {
            width: 4.4rem;
            height: 4.4rem;
            padding: 0;

            span {
                position: absolute;
                width: 1px;
                height: 1px;
                padding: 0;
                margin: -1px;
                overflow: hidden;
                clip: rect(0, 0, 0, 0);
                white-space: nowrap;
                border: 0;
            }
        }
    }

    &__burger {
        display: none;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 0.5rem;
        width: 4.4rem;
        height: 4.4rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        @extend %transTheme;

        @include abs.screen(md) {
            display: inline-flex;
        }

        &-bar {
            width: 2rem;
            height: 0.2rem;
            background-color: var(--text-color);
            border-radius: 0.2rem;
            @extend %transBurgerBar;
        }

        &.is-active {
            border-color: var(--primary-color);
        }
        &.is-active &-bar:nth-child(1) {
            transform: translateY(0.7rem) rotate(45deg);
        }
        &.is-active &-bar:nth-child(2) {
            opacity: 0;
        }
        &.is-active &-bar:nth-child(3) {
            transform: translateY(-0.7rem) rotate(-45deg);
        }
    }

    &__sub-bar {
        @extend %flexCenter;
    }
}

.util-primary-nav-shell {
    position: relative;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: 0.8rem;

    @include abs.screen(md) {
        grid-template-columns: 1fr;
    }
}

.util-primary-nav {
    width: 100%;
    min-width: 0;

    &.is-open {
        @extend %animDropdownFadeIn;
    }

    &__step {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 3.8rem;
        height: 4.6rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        font-size: 1.3rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
            background-color: var(--body-bg);
        }

        @include abs.screen(md) {
            display: none;
        }
    }

    &__list {
        @extend %hideScrollbar;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: 1rem;
        overflow-x: auto;
        overflow-y: hidden;
        padding: 0.3rem 0.2rem;
        cursor: grab;
        user-select: none;
        scroll-behavior: smooth;

        &.is-dragging {
            cursor: grabbing;
            scroll-behavior: auto;

            .util-primary-nav__link {
                pointer-events: none;
            }
        }
    }

    &__item {
        @extend %flexItemFixed;
    }

    &__link {
        @extend %inlineFlexCenter;
        gap: 0.9rem;
        height: 4.8rem;
        padding: 0 1.6rem 0 1rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 1.5rem;
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--text-color);
        -webkit-user-drag: none;
        @extend %textNoWrap;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            color: var(--primary-color);
            transform: translateY(-2px);

            .util-primary-nav__icon {
                animation: baziIconHoverBounce 0.85s ease-in-out infinite;
            }
        }

        &.is-active,
        &[aria-current="page"] {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.6rem 1.6rem var(--shadow-color);

            .util-primary-nav__icon-box {
                background-color: rgba(255, 255, 255, 0.2);
                border-color: rgba(255, 255, 255, 0.35);
            }

            .util-primary-nav__icon {
                filter: brightness(0) invert(1);
            }
        }
    }

    &__icon-box {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 3.4rem;
        height: 3.4rem;
        border-radius: 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        pointer-events: none;
        @extend %transTheme;
    }

    &__icon {
        width: 2.1rem;
        height: 2.1rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        pointer-events: none;
    }

    @include abs.screen(md) {
        display: none;
        padding-top: 0.8rem;

        &.is-open {
            display: block;
        }

        &__list {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            overflow: visible;
            cursor: default;
            gap: 0.8rem;
        }

        &__link {
            width: 100%;
            justify-content: flex-start;
        }
    }

    @include abs.screen(sm) {
        &__list {
            grid-template-columns: 1fr;
        }
    }
}

.util-mobile-backdrop {
    @extend %fixedCover;
    z-index: 25;
    background-color: var(--overlay-bg);
    backdrop-filter: blur(2px);
    opacity: 0;
    visibility: hidden;
    @extend %transBackdrop;

    &.is-active {
        opacity: 1;
        visibility: visible;
    }
}

.util-sub-nav {
    @extend %hideScrollbar;
    display: inline-flex;
    max-width: 100%;
    overflow-x: auto;
    padding: 0.2rem;

    &__segmented {
        flex-shrink: 0;
        background-color: var(--body-bg);
        border: 1.5px solid var(--border-color);
        box-shadow: 0 0.6rem 1.8rem var(--shadow-color);
    }

    &__link {
        height: 4rem;
        padding: 0 2rem;
        font-size: 1.35rem;
        font-weight: 800;
        text-decoration: none;
        @extend %textNoWrap;

        @include abs.screen(sm) {
            height: 3.6rem;
            padding: 0 1.4rem;
            font-size: 1.25rem;
        }
    }
}

// ==========================================================================
// 2. KHUNG CARD CHUNG & HỆ THỐNG FORM / BENTO STEPPER / ICON MASK
// ==========================================================================
.util-card {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    min-width: 0;
    gap: 2.2rem;
    padding: 2.6rem 2.8rem;
    border-radius: 2.6rem;
    box-shadow: 0 0.6rem 2rem var(--shadow-color);

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 2rem;
        gap: 1.6rem;
    }

    &__head {
        @extend %flexBetween;
        align-items: flex-start;
        flex-wrap: wrap;
        gap: 1.4rem;
        padding-bottom: 1.4rem;
        border-bottom: 1px solid var(--border-color);
    }

    &__title {
        font-size: 2rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.35rem;
        font-size: 1.35rem;
        font-weight: 600;
        line-height: 1.5;
        color: var(--text-muted);
    }

    &__tag {
        @extend %pillPrimarySoft;
        padding: 0.5rem 1.5rem;
        border-width: 1.5px;
        font-size: 1.25rem;
    }
}

.util-section-subtitle {
    font-size: 1.55rem;
    font-weight: 800;
    color: var(--text-color);
    margin-bottom: 1rem;
}

.util-search-wrap {
    flex: 1 1 32rem;
    max-width: 42rem;
}

.util-ico {
    display: inline-block;
    width: 1.5rem;
    height: 1.5rem;
    @extend %flexItemFixed;
    background-color: currentColor;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
    -webkit-mask-size: contain;
    mask-size: contain;

    &--search {
        -webkit-mask-image: url("../icons/search.svg");
        mask-image: url("../icons/search.svg");
    }
}

.util-form-grid {
    display: grid;
    gap: 1.4rem;
    align-items: end;

    &--2cols {
        grid-template-columns: repeat(2, minmax(0, 1fr));

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &--4cols {
        grid-template-columns: repeat(4, minmax(0, 1fr));

        @include abs.screen(lg) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }
}

.util-field {
    @extend %flexColumn;
    gap: 0.6rem;
    min-width: 0;

    &__label {
        font-size: 1.2rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--text-muted);
    }

    &__input {
        @extend %bentoInput;
        height: 4.8rem;
        font-size: 1.45rem;
        font-variant-numeric: tabular-nums;
    }

    &__hint {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
    }
}

.util-btn {
    gap: 0.7rem;
    height: 4.8rem;
    padding: 0 2.4rem;
    border-radius: 1.4rem;
    font-size: 1.45rem;
    font-weight: 800;

    &__icon {
        width: 1.85rem;
        height: 1.85rem;
        object-fit: contain;
        transition: filter 0.2s ease;
        @extend %flexItemFixed;
    }

    &--primary &__icon {
        filter: brightness(0) invert(1);
    }

    &--secondary &__icon {
        filter: var(--zodiac-filter);
    }

    &--secondary:hover:not(:disabled) &__icon,
    &--secondary:focus-visible:not(:disabled) &__icon {
        filter: brightness(0) invert(1);
    }

    &--outline:hover:not(:disabled) &__icon,
    &--outline:focus-visible:not(:disabled) &__icon {
        filter: var(--zodiac-filter);
    }

    &--sm {
        height: 3.8rem;
        padding: 0 1.4rem;
        border-radius: 1.1rem;
        font-size: 1.25rem;
    }

    &__svg-icon {
        width: 2rem;
        height: 2rem;
        filter: brightness(0) invert(1);
    }

    &--primary {
        background-color: var(--primary-color);
        color: #ffffff;
        box-shadow: 0 0.6rem 1.6rem var(--shadow-color);

        &:hover:not(:disabled),
        &:focus-visible:not(:disabled) {
            background-color: var(--primary-hover);
            transform: translateY(-2px);
        }
    }

    &--secondary {
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1.5px solid var(--primary-color);
        color: var(--primary-color);

        &:hover:not(:disabled),
        &:focus-visible:not(:disabled) {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &--outline {
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        color: var(--text-color);

        &:hover:not(:disabled),
        &:focus-visible:not(:disabled) {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
}

.util-data-table__empty {
    padding: 2rem 1.6rem;
    text-align: center;
    font-size: 1.35rem;
    font-weight: 600;
    line-height: 1.55;
    color: var(--text-muted);

    strong {
        color: var(--text-color);
        font-weight: 800;
    }
}

.util-stepper-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.2rem;

    &--2cols {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    &--4cols {
        grid-template-columns: repeat(4, minmax(0, 1fr));

        @include abs.screen(lg) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.util-stepper-box {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 0.8rem;
    padding: 1.4rem;
    border-width: 1.5px;
    text-align: center;

    &:hover,
    &:focus-within {
        border-color: var(--primary-color);
    }

    &__label {
        font-size: 1.15rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-muted);
    }

    &__ctrl {
        display: grid;
        grid-template-columns: 3.8rem 1fr 3.8rem;
        align-items: center;
        gap: 0.6rem;
    }

    &__btn {
        @extend %inlineFlexCenter;
        width: 3.8rem;
        height: 3.8rem;
        border-radius: 1.1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.8rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__input {
        width: 100%;
        text-align: center;
        font-size: 2.4rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
        appearance: textfield;

        &::-webkit-outer-spin-button,
        &::-webkit-inner-spin-button {
            appearance: none;
            margin: 0;
        }
    }
}

// ==========================================================================
// 3. SINGLETON MODAL & LIGHTBOX PHÓNG TO LÁ BÀI DÙNG CHUNG
// ==========================================================================
.util-modal-dialog {
    max-width: 78rem;
    max-height: calc(100vh - 3.2rem);
    overflow-y: auto;
}

.day-term-modal__body {
    align-items: stretch;
}

.day-term-modal__visual {
    @extend %flexColumnCenterAll;
    gap: 1rem;
    height: 100%;

    .util-modal-card-img {
        width: 16.4rem;
        height: auto;
        aspect-ratio: 2 / 3;
        object-fit: cover;
        border-radius: 1.4rem;
        box-shadow: 0 1rem 2.4rem var(--shadow-color);

        &.is-fallback-svg {
            width: 9rem;
            height: 9rem;
            aspect-ratio: 1 / 1;
            object-fit: contain;
            box-shadow: none;
            filter: var(--zodiac-filter);
        }

        &.is-reversed {
            transform: rotate(180deg);
        }
    }
}

.util-modal-media {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    background-color: #000000;
    border-bottom: 1px solid var(--border-color);
    overflow: hidden;

    img,
    video {
        @extend %imgCover;
    }

    &__controls {
        position: absolute;
        right: 1.4rem;
        bottom: 1.4rem;
        z-index: 3;
        @extend %flexItemCenter;
        gap: 0.8rem;
    }

    &__slide-btn {
        @extend %inlineFlexCenter;
        height: 3.6rem;
        padding: 0 1.4rem;
        border-radius: 99.9rem;
        background-color: rgba(0, 0, 0, 0.68);
        border: 1px solid rgba(255, 255, 255, 0.4);
        color: #ffffff;
        font-size: 1.25rem;
        font-weight: 800;
        backdrop-filter: blur(6px);

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
        }
    }
}

.util-card-lightbox {
    @extend %fixedCover;
    @extend %flexCenter;
    z-index: 9999;
    padding: 2rem;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition:
        opacity 0.25s ease,
        visibility 0.25s ease;

    &.is-open {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
    }

    &__backdrop {
        @extend %absCover;
        background-color: rgba(15, 23, 42, 0.86);
        backdrop-filter: blur(8px);
    }

    &__stage {
        @extend %flexColumnCenterAll;
        position: relative;
        z-index: 2;
        gap: 1.2rem;
        max-height: 92vh;
        transform: scale(0.95);
        transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &.is-open &__stage {
        transform: scale(1);
    }

    &__img {
        display: block;
        width: auto;
        height: auto;
        max-width: min(92vw, 56rem);
        max-height: 82vh;
        object-fit: contain;
        border-radius: 1.6rem;
        box-shadow: 0 2rem 5rem rgba(0, 0, 0, 0.55);

        &.is-reversed {
            transform: rotate(180deg);
        }
    }

    &__caption {
        padding: 0.5rem 1.4rem;
        border-radius: 99.9rem;
        background-color: rgba(15, 23, 42, 0.78);
        border: 1px solid rgba(255, 255, 255, 0.18);
        color: #f8fafc;
        font-size: 1.4rem;
        font-weight: 700;
    }

    &__close {
        position: absolute;
        top: -1.4rem;
        right: -1.4rem;
        width: 3.8rem;
        height: 3.8rem;
        border-radius: 50%;
        background-color: #ffffff;
        color: #0f172a;
        font-size: 2.2rem;
        font-weight: 700;
        line-height: 1;
        box-shadow: 0 0.6rem 1.8rem rgba(0, 0, 0, 0.35);
        cursor: pointer;

        &:hover {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }
}

@media (prefers-reduced-motion: reduce) {
    .util-header__logo-img,
    .util-primary-nav__icon {
        animation: none !important;
        transition-duration: 0.01ms !important;
    }
}
```

#### \_util-calendar.scss (533 dòng)

```scss
// scss/pages/utilities/_util-calendar.scss
// Mục 2, 3 & 7: Đổi Ngày Âm-Dương, 24 Tiết Khí (SolarTermsShared), Tính Khoảng Cách Thời Gian & Bento Item dùng chung
@use "../../abstracts" as abs;

.util-form-grid--3cols {
    grid-template-columns: repeat(3, minmax(0, 1fr));

    @include abs.screen(md) {
        grid-template-columns: 1fr;
    }
}

// ==========================================================================
// MỤC 2: ĐỔI NGÀY ÂM ⇄ DƯƠNG (SEGMENTED + CÔNG TẮC THÁNG NHUẬN)
// ==========================================================================
.util-conv-mode-bar {
    @extend %flexBetween;
    flex-wrap: wrap;
    gap: 1.2rem;

    &__seg {
        min-width: min(100%, 38rem);
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
    }
}

.util-conv-leap {
    @extend %inlineFlexCenter;
    gap: 1rem;
    padding: 0.65rem 1.4rem;
    background-color: var(--bg-surface);
    border: 1.5px solid var(--border-color);
    border-radius: 99.9rem;

    &[hidden] {
        display: none;
    }

    &__label {
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-color);
        user-select: none;
    }

    &__switch {
        position: relative;
        width: 4.8rem;
        height: 2.6rem;
        border-radius: 99.9rem;
        background-color: var(--border-color);
        cursor: pointer;
        transition:
            background-color 0.25s ease,
            box-shadow 0.25s ease;

        &::after {
            content: "";
            position: absolute;
            top: 0.3rem;
            left: 0.3rem;
            width: 2rem;
            height: 2rem;
            border-radius: 99.9rem;
            background-color: #ffffff;
            box-shadow: 0 0.2rem 0.5rem rgba(15, 23, 42, 0.2);
            transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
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
        }
    }
}

.util-conv-note {
    padding: 1rem 1.4rem;
    border-radius: 1.3rem;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1px solid color-mix(in srgb, var(--primary-color) 42%, var(--border-color));
    font-size: 1.3rem;
    font-weight: 700;
    color: var(--primary-color);

    &[hidden] {
        display: none;
    }
}

.util-conv-dashboard {
    @extend %flexColumn;
    gap: 1.8rem;
}

// ==========================================================================
// MỤC 3: 24 TIẾT KHÍ & THẺ BENTO ITEM DÙNG CHUNG
// ==========================================================================
.util-season-filters {
    @extend %flexWrapGap;
    gap: 0.8rem;
}

.util-subfilter-btn {
    @extend %filterChip;
    height: 3.8rem;
    padding: 0 1.6rem;
    font-size: 1.3rem;

    &:hover,
    &:focus-visible,
    &.is-active {
        transform: translateY(-1px);
    }
}

.util-year-step-bar {
    @extend %flexItemCenter;
    gap: 0.8rem;
    padding: 0.45rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-radius: 1.4rem;
}

.util-year-step {
    &__btn {
        @extend %inlineFlexCenter;
        width: 3.6rem;
        height: 3.6rem;
        border-radius: 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-weight: 800;
        color: var(--text-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__label {
        padding: 0 0.8rem;
        font-size: 1.45rem;
        font-weight: 800;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
    }

    &__today {
        height: 3.8rem;
        padding: 0 1.6rem;
        border-radius: 1.1rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.3rem;
        font-weight: 800;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-hover);
        }
    }
}

.util-solarterms-grid,
.util-catalog-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-items: stretch;
    gap: 1.5rem;

    @include abs.screen(lg) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

// Thẻ Bento Item (dùng cho Đổi ngày, 24 Tiết Khí, 12 Cung Hoàng Đạo & Từ điển Cổ học)
.util-bento-item {
    @extend %bentoSubCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    min-width: 0;
    justify-content: space-between;
    height: 100%;
    min-height: 16.8rem;
    gap: 1rem;
    padding: 1.8rem 2rem;
    border-width: 1.5px;
    border-radius: 2.2rem;
    text-align: left;
    cursor: pointer;
    @extend %transInteractive;

    &.is-current-highlight {
        background-color: var(--primary-soft-bg, var(--body-bg));
        border: 2px solid var(--primary-color);
        box-shadow: 0 0.8rem 2.2rem var(--shadow-color);
    }

    &__bg-wrap {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    }

    &__watermark {
        @extend %bentoWatermark;
        width: 6.4rem;
        height: 6.4rem;
        opacity: 0.11;
    }

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        transform: translateY(-3px);
        box-shadow: 0 1rem 2.4rem var(--shadow-color);

        .util-bento-item__watermark {
            opacity: 0.25;
            transform: scale(1.1) rotate(0deg);
        }
    }

    &[data-term-anim="wind"]:hover &__icon-box img,
    &.is-current-highlight[data-term-anim="wind"] &__icon-box img {
        @extend %animTermWind;
    }
    &[data-term-anim="rain"]:hover &__icon-box img,
    &.is-current-highlight[data-term-anim="rain"] &__icon-box img {
        @extend %animTermRain;
    }
    &[data-term-anim="sun"]:hover &__icon-box img,
    &.is-current-highlight[data-term-anim="sun"] &__icon-box img {
        @extend %animTermSun;
    }
    &[data-term-anim="thunder"]:hover &__icon-box img,
    &.is-current-highlight[data-term-anim="thunder"] &__icon-box img {
        @extend %animTermThunder;
    }
    &[data-term-anim="sprout"]:hover &__icon-box img,
    &.is-current-highlight[data-term-anim="sprout"] &__icon-box img {
        @extend %animTermSprout;
    }
    &[data-term-anim="snow"]:hover &__icon-box img,
    &.is-current-highlight[data-term-anim="snow"] &__icon-box img {
        @extend %animTermSnow;
    }

    &:not([data-term-anim]):hover &__icon-box img {
        animation: baziIconHoverBounce 0.85s ease-in-out infinite;
    }

    &__top {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 1rem;
    }

    &__icon-box {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 4.6rem;
        height: 4.6rem;
        border-radius: 1.4rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        box-shadow: 0 0.4rem 1rem var(--shadow-color);

        img,
        svg {
            width: 2.7rem;
            height: 2.7rem;
            object-fit: contain;
        }

        &--filtered img {
            filter: var(--zodiac-filter);
        }
    }

    &__badge {
        @extend %pillBadge;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__body {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.3rem;
    }

    &__title {
        font-size: 1.85rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__desc {
        position: relative;
        z-index: 2;
        font-size: 1.3rem;
        line-height: 1.55;
        color: var(--text-muted);
    }

    &__foot {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        margin-top: auto;
        padding-top: 0.8rem;
        border-top: 1px dashed var(--border-color);
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--primary-color);
    }
}

// ==========================================================================
// MỤC 7: TÍNH KHOẢNG CÁCH & CỘNG / TRỪ NGÀY
// ==========================================================================
.util-inline-custom-pickers,
.util-inline-birth-picker {
    @extend %flexItemCenter;
    flex-wrap: wrap;
    gap: 1rem;
}

.util-date-picker-card {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 1rem;
    padding: 1.8rem 2rem;
    border-width: 1.5px;
    border-radius: 2rem;

    .util-inline-custom-pickers {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    .bento-picker__summary {
        background-color: var(--body-bg);
    }
}

.util-diff-actions {
    @extend %flexItemCenter;
    flex-wrap: wrap;
    gap: 0.9rem;
}

.util-diff-breakdown {
    @extend %flexBetween;
    flex-wrap: wrap;
    gap: 1rem;
    padding: 1.4rem 2rem;
    border-radius: 1.8rem;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1.5px solid color-mix(in srgb, var(--primary-color) 42%, var(--border-color));

    &__tag {
        @extend %pillBadge;
        padding: 0.35rem 1.2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.2rem;
        color: var(--primary-color);
    }

    &__val {
        font-size: 1.9rem;
        font-weight: 800;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
    }
}

.util-diff-stats-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.4rem;

    @include abs.screen(md) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.util-diff-stat {
    @extend %bentoSubCard;
    @extend %flexColumn;
    position: relative;
    overflow: hidden;
    justify-content: space-between;
    min-height: 13.6rem;
    gap: 0.6rem;
    padding: 2rem 2.2rem;
    border-width: 1.5px;
    border-radius: 2.2rem;
    @extend %transInteractive;

    &--highlight {
        background-color: var(--primary-soft-bg, var(--body-bg));
        border: 2px solid var(--primary-color);
    }

    &:hover {
        border-color: var(--primary-color);
        transform: translateY(-2px);
    }

    &__tag {
        @extend %pillBadge;
        width: fit-content;
        padding: 0.25rem 0.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        color: var(--text-muted);
    }

    strong {
        font-size: 3.6rem;
        font-weight: 800;
        line-height: 1;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    span:last-child {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-color);
    }
}

.util-as-presets {
    @extend %flexItemCenter;
    flex-wrap: wrap;
    gap: 0.8rem;

    &__label {
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
    }
}

.util-date-result-banner {
    @extend %flexBetween;
    flex-wrap: wrap;
    gap: 1.6rem;
    padding: 2.2rem 2.4rem;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1.5px solid var(--primary-color);
    border-radius: 2.2rem;

    &__main {
        @extend %flexColumn;
        gap: 0.45rem;
    }

    &__tag {
        font-size: 1.2rem;
        font-weight: 800;
        text-transform: uppercase;
        color: var(--primary-color);
    }

    &__solar {
        font-size: 2.2rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__lunar {
        font-size: 1.4rem;
        font-weight: 600;
        color: var(--text-muted);
    }
}

@media (prefers-reduced-motion: reduce) {
    .util-bento-item__icon-box img {
        animation: none !important;
        transition-duration: 0.01ms !important;
    }
}
```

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

#### \_util-explore.scss (842 dòng)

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

@media (prefers-reduced-motion: reduce) {
    .util-bio-chart-stage .util-bio-wave-path {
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

#### \_util-iching.scss (776 dòng)

```scss
// scss/pages/utilities/_util-iching.scss
// Mục 4.1: Kinh Dịch 64 Quẻ (3 Xu SVG 3D, Đồ hình 6 Hào, Lưới 4 cột Variant 2B) + Khung Bento chung Bộ bài
@use "../../abstracts" as abs;

// ==========================================================================
// KHUNG BENTO & LƯỚI TRA CỨU 4 CỘT DÙNG CHUNG CHO KINH DỊCH & TAROT
// ==========================================================================
.util-divination-actions {
    @extend %flexCenter;
    flex-wrap: wrap;
    gap: 1.2rem;
}

.util-iching-bento,
.util-tarot-bento {
    @extend %bentoSubCard;
    display: grid;
    align-items: stretch;
    gap: 1.8rem;
    padding: 2rem;
    border-width: 1.5px;
    border-radius: 2.4rem;

    @include abs.screen(lg) {
        grid-template-columns: 1fr;
    }

    @include abs.screen(md) {
        padding: 1.5rem;
        gap: 1.5rem;
    }
}

.util-ic-poster-col,
.util-tr-poster-col {
    @extend %flexColumn;
    position: sticky;
    top: calc(var(--header-height, 8.4rem) + 5.6rem);
    justify-content: flex-start;
    gap: 1.2rem;
    padding: 1.4rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 2rem;

    @include abs.screen(lg) {
        position: static;
        max-width: none;
        width: 100%;
        align-items: center;
        padding: 1.8rem;

        .util-ic-poster,
        .util-tarot-stage,
        .util-tr-orient-switch,
        .util-ic-poster-actions {
            width: 100%;
            max-width: 38rem;
        }
    }
}

.util-ic-poster-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.8rem;
    padding-top: 0.4rem;
}

.util-iching-cards-stack {
    @extend %flexColumn;
    gap: 1.2rem;
    min-width: 0;
}

.util-div-detail-card {
    @extend %flexColumn;
    gap: 0.7rem;
    padding: 1.6rem 1.8rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 1.8rem;
    @extend %transTheme;

    &--highlight {
        flex: 1;
        justify-content: center;
        background-color: var(--primary-soft-bg, var(--body-bg));
        border-color: var(--primary-color);
    }

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    > strong {
        font-size: 1.25rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--primary-color);
    }

    p {
        font-size: 1.4rem;
        line-height: 1.6;
        color: var(--text-color);
    }
}

.util-iching-result__num {
    @extend %pillBadge;
    padding: 0.35rem 1.2rem;
    background-color: var(--primary-color);
    color: #ffffff;

    &[data-orientation="upright"] {
        background-color: #059669;
    }

    &[data-orientation="reversed"] {
        background-color: #d97706;
    }
}

.util-iching-result__name {
    font-size: clamp(2.1rem, 2.4vw, 2.7rem);
    font-weight: 800;
    line-height: 1.2;
    color: var(--text-color);
}

// ==========================================================================
// KINH DỊCH 64 QUẺ: 3 ĐỒNG XU + ĐỒ HÌNH 6 HÀO + 4 THÔNG SỐ + BỘ MÀU ẤN TRIỆN
// ==========================================================================
.util-iching-bento {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);

    @include abs.screen(xl) {
        grid-template-columns: minmax(0, 4.4fr) minmax(0, 7.6fr);
        align-items: start;
    }

    @include abs.screen(lg) {
        grid-template-columns: 1fr;
    }

    &[data-element="metal"] {
        --ic-accent: #eab308;
    }
    &[data-element="wood"] {
        --ic-accent: #10b981;
    }
    &[data-element="water"] {
        --ic-accent: #3b82f6;
    }
    &[data-element="fire"] {
        --ic-accent: #ef4444;
    }
    &[data-element="earth"] {
        --ic-accent: #f59e0b;
    }

    &.is-sliding .util-iching-cards-stack {
        animation: tarotResultSlideIn 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }
}

.util-coins-stage {
    @extend %flexCenter;
    gap: 1.2rem;
    perspective: 900px;

    &--compact {
        gap: 0.8rem;

        .util-coin {
            width: 4.8rem;
            height: 4.8rem;
        }
    }
}

.util-coin {
    width: 6.8rem;
    height: 6.8rem;
    transform-style: preserve-3d;

    &__inner {
        position: relative;
        width: 100%;
        height: 100%;
        transform-style: preserve-3d;
        transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &[data-face="yin"] &__inner {
        transform: rotateY(180deg);
    }

    &.is-tossing {
        animation: coinToss3D 0.82s cubic-bezier(0.25, 0.8, 0.25, 1) forwards;
    }

    &__face {
        @extend %absCover;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        border-radius: 50%;

        img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            filter: var(--zodiac-filter);
        }

        &--yin {
            transform: rotateY(180deg);
        }
    }
}

.util-ic-poster {
    position: relative;
    width: 100%;
    aspect-ratio: 2 / 3;
    border-radius: 1.4rem;
    overflow: hidden;
    background-color: var(--bg-surface);
    border: none;
    box-shadow: 0 0.8rem 2rem var(--shadow-color);
    cursor: zoom-in;
    @extend %transInteractive;

    img {
        @extend %imgCover;
        display: block;
    }

    &.is-fallback-art {
        @extend %flexCenter;
        padding: 3.6rem;

        img {
            width: 13rem;
            height: 13rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
        }
    }

    &__zoom {
        @extend %pillBadge;
        gap: 0.55rem;
        position: absolute;
        right: 1rem;
        bottom: 1rem;
        z-index: 3;
        padding: 0.4rem 1.1rem;
        background-color: rgba(15, 23, 42, 0.84);
        border: 1px solid rgba(255, 255, 255, 0.28);
        color: #ffffff;
        font-size: 1.15rem;
        backdrop-filter: blur(6px);
        opacity: 0;
        transform: translateY(0.4rem);
        pointer-events: none;
        transition:
            opacity 0.25s ease,
            transform 0.25s ease;
    }

    &:hover .util-ic-poster__zoom,
    &:focus-visible .util-ic-poster__zoom {
        opacity: 1;
        transform: translateY(0);
    }
}

.util-ic-cast-strip {
    @extend %flexColumn;
    gap: 1rem;
    padding: 1.3rem 1.6rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 1.8rem;

    &__row {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.2rem;
    }

    &__left,
    &__actions {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__left {
        gap: 1.2rem;
    }

    &__status {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-color);
    }
}

.util-ic-history {
    @extend %flexItemCenter;
    flex-wrap: wrap;
    gap: 0.7rem;
    padding-top: 0.9rem;
    border-top: 1px dashed var(--border-color);

    &__label {
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--text-muted);
    }

    &__list {
        @extend %flexWrapGap;
        gap: 0.55rem;
    }
}

.util-ic-mid-bento {
    display: grid;
    align-items: stretch;
    grid-template-columns: 1.35fr 1fr;
    gap: 1.2rem;

    @include abs.screen(md) {
        grid-template-columns: 1fr;
    }
}

.util-ic-identity-card {
    justify-content: center;
    gap: 0.9rem;
}

.util-ic-structure-box {
    justify-content: flex-start;
    gap: 1.2rem;
}

.util-ic-structure-card__code {
    @extend %pillBadge;
    padding: 0.25rem 0.9rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-size: 1.15rem;
    color: var(--primary-color);
    font-variant-numeric: tabular-nums;
}

.util-ic-structure-card__lines {
    @extend %bentoSubCard;
    @extend %flexColumn;
    flex: 1;
    justify-content: center;
    gap: 0.7rem;
    padding: 1.2rem 1.4rem;
    border-radius: 1.3rem;
}

.util-ic-hao-row {
    display: grid;
    grid-template-columns: 2.4rem 1fr 4.4rem;
    align-items: center;
    gap: 0.8rem;

    &__num,
    &__type {
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--text-muted);
    }

    &__type {
        text-align: right;
        color: var(--primary-color);
    }
}

.util-hex-line {
    @extend %flexItemCenter;
    gap: 0.9rem;
    width: 100%;
    height: 0.95rem;
    animation: hexLineReveal 0.35s ease both;

    span {
        display: block;
        height: 100%;
        border-radius: 99.9rem;
        background-color: var(--primary-color);
    }

    &--yang span {
        width: 100%;
    }

    &--yin span {
        flex: 1;
    }
}

.util-ic-stats-strip {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1rem;

    @include abs.screen(xl) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.util-ic-stat-tile {
    @extend %flexColumn;
    gap: 0.35rem;
    padding: 1.2rem 1.4rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 1.5rem;

    span {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    strong {
        font-size: 1.5rem;
        font-weight: 800;
        color: var(--text-color);
        line-height: 1.25;
    }
}

.util-ic-hanzi-badge {
    @extend %pillBadge;
    padding: 0.35rem 1.2rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-size: 1.4rem;
    color: var(--text-color);
    letter-spacing: 0.06em;
}

.util-ic-tags-row,
.util-ic-keywords {
    @extend %flexWrapGap;
    gap: 0.6rem;
}

.util-ic-omen-pill {
    @extend %pillPrimarySoft;
    padding: 0.3rem 1rem;
    font-size: 1.15rem;
}

.util-ic-keyword {
    @extend %pillBadge;
    padding: 0.32rem 1rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-weight: 700;
    color: var(--text-color);
}

.util-ic-couplet {
    @extend %flexColumn;
    gap: 0.3rem;
    margin-top: 0.2rem;
    padding: 1rem 1.3rem;
    background-color: var(--bg-surface);
    border-left: 3.5px solid var(--ic-accent, var(--primary-color));
    border-radius: 0 1.2rem 1.2rem 0;

    p {
        font-size: 1.3rem;
        line-height: 1.5;

        &:first-child {
            font-weight: 800;
        }

        &:last-child {
            font-style: italic;
            color: var(--text-muted);
        }
    }
}

.util-ic-meaning-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.2rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.util-iching-result__num,
.util-hex-card__status-tag {
    &[data-status-code="dai_cat"] {
        background-color: #a3261d; // Đỏ son Đại Cát
        color: #ffffff;
    }
    &[data-status-code="cat"],
    &[data-status-code="cat_hanh"] {
        background-color: #1f6b4b; // Xanh ngọc đậm Cát
        color: #ffffff;
    }
    &[data-status-code="binh_hoa"] {
        background-color: #966d2f; // Vàng nâu đồng Bình Hòa
        color: #ffffff;
    }
    &[data-status-code="tieu_hung"],
    &[data-status-code="than_trong"] {
        background-color: #7c482b; // Nâu đất trầm Tiểu Hung
        color: #ffffff;
    }
    &[data-status-code="hung"] {
        background-color: #333c47; // Xám than đậm Hung
        color: #ffffff;
    }
}

// ==========================================================================
// BẢNG TRA CỨU 4 CỘT KHUNG VIỀN TRONG (CHUNG KINH DỊCH 64 QUẺ & TAROT 78 LÁ)
// ==========================================================================
.util-iching-catalog,
.util-tarot-catalog {
    @extend %flexColumn;
    gap: 1.6rem;
    padding-top: 2rem;
    border-top: 1px dashed var(--border-color);
}

.util-iching-catalog__tools {
    @extend %flexItemCenter;
    flex-wrap: wrap;
    gap: 1rem;
}

.util-ic-filter-bar {
    @extend %flexBetween;
    flex-wrap: wrap;
    gap: 1.2rem;
}

.util-ic-filter-group {
    @extend %flexWrapGap;
    gap: 0.7rem;

    .util-al-quick-chip.is-active {
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: #ffffff;
    }
}

.util-iching-catalog-grid,
.util-tarot-catalog-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.6rem;

    @include abs.screen(xl) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1rem;
    }
}

.util-hex-card,
.util-tr-card {
    @extend %flexColumn;
    gap: 1rem;
    padding: 1rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 2rem;
    text-align: left;
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible,
    &.is-current-highlight {
        border-color: var(--primary-color);
        transform: translateY(-4px);
        box-shadow: 0 1.2rem 2.6rem var(--shadow-color);
    }

    &.is-current-highlight {
        border-width: 2px;
        background-color: var(--primary-soft-bg, var(--body-bg));
    }

    &__thumb {
        width: 100%;
        aspect-ratio: 2 / 3;
        border-radius: 1.2rem;
        overflow: hidden;
        border: 1px solid var(--border-color);
        background-color: var(--bg-surface);

        img {
            @extend %imgCover;
            display: block;
            transition: transform 0.35s ease;
        }

        &.is-fallback-svg {
            @extend %flexCenter;
            padding: 3rem;

            img {
                width: 7.2rem;
                height: 7.2rem;
                object-fit: contain;
                filter: var(--zodiac-filter);
            }
        }
    }

    &:hover &__thumb img {
        transform: scale(1.015);
    }

    &__body {
        @extend %flexColumn;
        gap: 0.45rem;
        padding: 0.2rem 0.4rem 0.4rem;
    }
}

.util-tr-card {
    &__meta {
        @extend %flexBetween;
        align-items: center;
        gap: 0.6rem;
    }

    &__num {
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
    }

    &__suit {
        @extend %pillBadge;
        padding: 0.22rem 0.85rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.1rem;
        color: var(--primary-color);
    }

    &__title {
        font-size: 1.55rem;
        font-weight: 800;
        line-height: 1.25;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__en {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--text-muted);
        @extend %textEllipsis;
    }
}

// Chân thẻ 2 hàng (Variant 2B) riêng cho Kinh Dịch
.util-hex-card {
    gap: 1.2rem;
    padding: 1.2rem;

    &__body {
        gap: 0.75rem;
        padding: 0.3rem 0.4rem 0.5rem;
    }

    &__meta {
        @extend %flexBetween;
        align-items: center;
        gap: 0.8rem;
        min-width: 0;
    }

    &__meta-left {
        @extend %flexItemCenter;
        gap: 0.65rem;
        min-width: 0;
    }

    &__trigrams {
        font-size: 1.35rem;
        font-weight: 600;
        line-height: 1.3;
        color: var(--text-muted);
        @extend %textEllipsis;
    }

    &__title-row {
        @extend %flexBetween;
        align-items: baseline;
        gap: 0.8rem;
        min-width: 0;
    }

    &__title {
        font-size: 1.75rem;
        font-weight: 800;
        line-height: 1.3;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__hanzi {
        @extend %flexItemFixed;
        font-size: 1.6rem;
        font-weight: 700;
        line-height: 1.2;
        color: var(--text-muted);
    }

    &__sub {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--text-muted);
        @extend %textEllipsis;
    }

    .util-tr-card__num {
        @extend %flexItemFixed;
        font-size: 1.35rem;
        color: var(--text-color);
    }

    &__status-tag {
        @extend %pillBadge;
        @extend %flexItemFixed;
        padding: 0.3rem 0.95rem;
        border: 1px solid transparent;
        line-height: 1.2;
    }
}

@media (prefers-reduced-motion: reduce) {
    .util-coin__inner,
    .util-hex-line,
    .util-iching-bento.is-sliding .util-iching-cards-stack {
        animation: none !important;
        transition-duration: 0.01ms !important;
        opacity: 1 !important;
    }
}
```

#### \_util-numerology.scss (420 dòng)

```scss
// scss/pages/utilities/_util-numerology.scss
// Mục 8: Thần Số Học Pythagoras (Hero kèm Thẻ bài 2:3, Chu kỳ, Biểu đồ 3x3, Lịch tháng & Kho 60 lá)
@use "../../abstracts" as abs;

.util-num-hero {
    @extend %bentoSubCard;
    @extend %flexColumn;
    justify-content: space-between;
    height: 100%;
    gap: 1.8rem;
    padding: 2.2rem;
    border-width: 1.5px;
    border-radius: 2.2rem;

    @include abs.screen(sm) {
        padding: 1.6rem;
    }

    &__showcase {
        display: grid;
        grid-template-columns: 15.6rem minmax(0, 1fr);
        align-items: start;
        gap: 1.8rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
            justify-items: center;
        }
    }

    &__card-poster {
        position: relative;
        width: 100%;
        max-width: 18rem;
        aspect-ratio: 2 / 3;
        border-radius: 1.6rem;
        overflow: hidden;
        background-color: var(--body-bg);
        border: 2px solid var(--primary-color);
        box-shadow: 0 1rem 2.4rem var(--shadow-color);
        @extend %transInteractive;

        img {
            @extend %imgCover;
            display: block;
            transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }

        &:hover,
        &:focus-visible {
            transform: translateY(-3px);

            img {
                transform: scale(1.04);
            }
        }
    }

    &__card-badge {
        @extend %pillBadge;
        position: absolute;
        top: 0.8rem;
        left: 0.8rem;
        min-width: 3.4rem;
        height: 2.8rem;
        padding: 0 0.9rem;
        background-color: rgba(15, 23, 42, 0.84);
        border: 1px solid rgba(255, 255, 255, 0.28);
        color: #ffffff;
        font-size: 1.25rem;
        font-variant-numeric: tabular-nums;
        backdrop-filter: blur(6px);
    }

    &__main {
        @extend %flexColumn;
        gap: 0.85rem;
        min-width: 0;
        width: 100%;
    }

    &__eyebrow {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__title {
        font-size: 2.1rem;
        font-weight: 800;
        line-height: 1.25;
        color: var(--text-color);
    }

    &__pills {
        @extend %flexWrapGap;
        gap: 0.6rem;
    }

    &__pill {
        @extend %pillBadge;
        padding: 0.3rem 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.18rem;
        font-weight: 700;
        color: var(--text-color);

        &--accent {
            background-color: var(--primary-soft-bg, var(--body-bg));
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__desc {
        font-size: 1.4rem;
        line-height: 1.6;
        color: var(--text-color);
    }

    &__actions {
        @extend %flexWrapGap;
        gap: 0.8rem;
        margin-top: 0.2rem;
    }
}

.util-num-Cycles-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.util-num-cycle-box {
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    gap: 0.25rem;
    padding: 1.3rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 1.4rem;
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-2px);
    }

    span:first-child {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    strong {
        font-size: 2rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    small {
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--text-color);
    }
}

.util-birth-chart-box {
    @extend %bentoSubCard;
    @extend %flexColumn;
    justify-content: space-between;
    height: 100%;
    gap: 1.2rem;
    padding: 2.2rem;
    border-width: 1.5px;
    border-radius: 2.2rem;

    &__note {
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--primary-color);
    }
}

.util-pythagoras-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.8rem;
}

.util-pythagoras-cell {
    @extend %flexColumnCenterAll;
    position: relative;
    overflow: visible;
    min-height: 7.4rem;
    padding: 0.8rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 1.4rem;
    cursor: pointer;
    @extend %transInteractive;

    &.has-val {
        border-color: var(--primary-color);
        background-color: var(--primary-soft-bg);
    }

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-2px);
    }

    small {
        font-size: 1.05rem;
        color: var(--text-muted);
    }

    strong {
        font-size: 2rem;
        font-weight: 800;
        color: var(--primary-color);
        letter-spacing: 0.08em;
    }
}

// ==========================================================================
// LỊCH NĂNG LƯỢNG THẦN SỐ HỌC THEO THÁNG
// ==========================================================================
.util-num-month-grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 0.8rem;
}

.util-num-day-cell {
    @extend %bentoSubCard;
    @extend %flexColumnCenterAll;
    gap: 0.3rem;
    min-height: 7.4rem;
    padding: 0.8rem;
    border-width: 1.5px;
    border-radius: 1.4rem;
    @extend %transInteractive;

    small {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    strong {
        font-size: 2.2rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    &.is-muted {
        opacity: 0.35;
    }

    &:hover,
    &:focus-visible,
    &.is-active {
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: #ffffff;

        small,
        strong {
            color: #ffffff;
        }
    }
}

// ==========================================================================
// KHO TRA CỨU 60 LÁ BÀI THẦN SỐ HỌC
// ==========================================================================
.util-num-catalog {
    @extend %flexColumn;
    gap: 1.6rem;
    padding-top: 2rem;
    border-top: 1px dashed var(--border-color);

    &__tools {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.2rem;
    }
}

.util-num-filters {
    @extend %flexWrapGap;
    gap: 0.7rem;
}

.util-num-filter-btn {
    @extend %filterChip;
}

.util-num-catalog-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.6rem;

    @include abs.screen(xl) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1rem;
    }
}

.util-num-card {
    @extend %flexColumn;
    gap: 1rem;
    padding: 1rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--border-color);
    border-radius: 2rem;
    text-align: left;
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible,
    &.is-current-highlight {
        border-color: var(--primary-color);
        transform: translateY(-4px);
        box-shadow: 0 1.2rem 2.6rem var(--shadow-color);
    }

    &.is-current-highlight {
        border-width: 2px;
        background-color: var(--primary-soft-bg, var(--body-bg));
    }

    &__thumb {
        width: 100%;
        aspect-ratio: 2 / 3;
        border-radius: 1.2rem;
        overflow: hidden;
        border: 1px solid var(--border-color);
        background-color: var(--bg-surface);

        img {
            @extend %imgCover;
            display: block;
            transition: transform 0.35s ease;
        }
    }

    &:hover &__thumb img {
        transform: scale(1.02);
    }

    &__body {
        @extend %flexColumn;
        gap: 0.45rem;
        padding: 0.2rem 0.4rem 0.4rem;
    }

    &__meta {
        @extend %flexBetween;
        align-items: center;
        gap: 0.6rem;
    }

    &__num {
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
    }

    &__group-tag {
        @extend %pillBadge;
        padding: 0.22rem 0.85rem;
        font-size: 1.1rem;
        color: #ffffff;

        &[data-group-code="life_path"] {
            background-color: #059669;
        }
        &[data-group-code="master"] {
            background-color: #d97706;
        }
        &[data-group-code="karmic_debt"] {
            background-color: #b91c1c;
        }
        &[data-group-code="compound"] {
            background-color: #4f46e5;
        }
    }

    &__title {
        font-size: 1.6rem;
        font-weight: 800;
        line-height: 1.25;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__sub {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--text-muted);
        @extend %textEllipsis;
    }
}
```

#### \_util-tarot.scss (370 dòng)

```scss
// scss/pages/utilities/_util-tarot.scss
// Mục 4.2: Tarot 78 Lá (Quạt 9/7 lá, Lật 3D, Bảng luận giải liền mạch)
@use "../../abstracts" as abs;

.util-tarot-bento {
    grid-template-columns: minmax(0, 4.2fr) minmax(0, 7.8fr);

    @include abs.screen(xl) {
        grid-template-columns: minmax(0, 4.4fr) minmax(0, 7.6fr);
        align-items: start;
    }

    @include abs.screen(lg) {
        grid-template-columns: 1fr;
    }

    &.is-sliding .util-iching-cards-stack {
        animation: tarotResultSlideIn 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }
}

.util-tr-deck-bar {
    @extend %bentoSubCard;
    @extend %flexColumnCenterAll;
    gap: 1.6rem;
    padding: 2rem;
    border-width: 1.5px;
    border-radius: 2.4rem;
    overflow: hidden;

    .util-ic-history {
        border-top: none;
        padding-top: 0;
        justify-content: center;
    }
}

.util-tarot-fan {
    @extend %flexCenter;
    height: 16rem;
    padding-top: 1.4rem;
    width: 100%;

    &[data-deck-state="shuffling"] .util-tarot-back {
        animation: tarotShufflePulse 0.42s ease-in-out;
    }
}

.util-tarot-back {
    --fan-angle: 0deg;
    --fan-y: 0px;
    --shuffle-dx: 0px;
    position: relative;
    width: 8.8rem;
    height: 13.2rem;
    margin-left: -3.2rem;
    border-radius: 1rem;
    overflow: hidden;
    border: 2px solid var(--border-color);
    background-color: #111827;
    box-shadow: 0 0.8rem 1.8rem var(--shadow-color);
    transform: translateY(var(--fan-y)) rotate(var(--fan-angle));
    transform-origin: bottom center;
    cursor: pointer;
    z-index: 1;
    @extend %flexItemFixed;
    transition:
        transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
        border-color 0.25s ease,
        box-shadow 0.25s ease;

    &:first-child {
        margin-left: 0;
    }

    &[data-fan-idx="0"] {
        --fan-angle: -20deg;
        --fan-y: 1.8rem;
        --shuffle-dx: 5rem;
    }
    &[data-fan-idx="1"] {
        --fan-angle: -15deg;
        --fan-y: 1rem;
        --shuffle-dx: 3.5rem;
    }
    &[data-fan-idx="2"] {
        --fan-angle: -10deg;
        --fan-y: 0.4rem;
        --shuffle-dx: 2rem;
    }
    &[data-fan-idx="3"] {
        --fan-angle: -5deg;
        --fan-y: 0.1rem;
        --shuffle-dx: 1rem;
    }
    &[data-fan-idx="4"] {
        --fan-angle: 0deg;
        --fan-y: 0px;
        --shuffle-dx: 0px;
    }
    &[data-fan-idx="5"] {
        --fan-angle: 5deg;
        --fan-y: 0.1rem;
        --shuffle-dx: -1rem;
    }
    &[data-fan-idx="6"] {
        --fan-angle: 10deg;
        --fan-y: 0.4rem;
        --shuffle-dx: -2rem;
    }
    &[data-fan-idx="7"] {
        --fan-angle: 15deg;
        --fan-y: 1rem;
        --shuffle-dx: -3.5rem;
    }
    &[data-fan-idx="8"] {
        --fan-angle: 20deg;
        --fan-y: 1.8rem;
        --shuffle-dx: -5rem;
    }

    img {
        @extend %imgCover;
        display: block;
    }

    &:hover,
    &:focus-visible,
    &.is-picked {
        border-color: var(--primary-color);
        transform: translateY(calc(var(--fan-y) - 1.6rem)) rotate(var(--fan-angle)) scale(1.06);
        box-shadow: 0 1.4rem 2.6rem var(--shadow-color);
        z-index: 10;
    }

    @include abs.screen(sm) {
        width: 7rem;
        height: 10.5rem;
        margin-left: -2.8rem;

        &--edge {
            display: none;
        }
    }
}

.util-tarot-stage {
    position: relative;
    width: 100%;
    aspect-ratio: 2 / 3;
    perspective: 1200px;
    cursor: zoom-in;

    &__inner {
        position: relative;
        width: 100%;
        height: 100%;
        transform-style: preserve-3d;
        transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &[data-flipped="true"] &__inner {
        transform: rotateY(180deg);
    }

    &__face {
        @extend %absCover;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        border-radius: 1.4rem;
        overflow: hidden;
        border: 1.5px solid var(--border-color);
        box-shadow: 0 0.8rem 2rem var(--shadow-color);
        background-color: #111827;

        img {
            @extend %imgCover;
            display: block;
            transition: transform 0.45s ease;
        }

        &--back {
            transform: rotateY(0deg);
            z-index: 2;
        }

        &--front {
            transform: rotateY(180deg);
            z-index: 1;
        }
    }

    &[data-flipped="true"] &__face--back {
        z-index: 1;
    }

    &[data-flipped="true"] &__face--front {
        z-index: 3;
    }

    &[data-orientation="reversed"] &__face--front img {
        transform: rotate(180deg);
    }

    &:hover .util-ic-poster__zoom,
    &:focus-visible .util-ic-poster__zoom {
        opacity: 1;
        transform: translateY(0);
    }
}

.util-tr-orient-switch {
    @extend %bentoSubCard;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.45rem;
    padding: 0.4rem;
    border-width: 1.5px;
    border-radius: 1.2rem;

    &__btn {
        height: 3.4rem;
        border-radius: 0.85rem;
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--text-muted);
        @extend %transTheme;

        &:hover {
            color: var(--text-color);
        }

        &.is-active,
        &[aria-pressed="true"] {
            background-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.3rem 0.9rem var(--shadow-color);
        }
    }
}

.util-tr-reading-sheet {
    flex: 1;
    gap: 1.2rem;
    padding: 2rem 2.2rem;
}

.util-tr-title-block {
    @extend %flexColumn;
    gap: 0.2rem;
}

.util-tr-meta-pills {
    @extend %flexWrapGap;
    gap: 0.6rem;
}

.util-tr-pill {
    @extend %pillBadge;
    padding: 0.32rem 1.1rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    color: var(--text-color);

    &--elem {
        color: var(--primary-color);
        border-color: var(--primary-color);
        background-color: var(--primary-soft-bg, var(--bg-surface));
    }
}

.util-tr-en-sub {
    font-size: 1.35rem;
    font-weight: 700;
    color: var(--text-muted);
}

.util-tr-section-label {
    display: block;
    font-size: 1.15rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--primary-color);
    margin-bottom: 0.4rem;
}

.util-tr-message-callout {
    padding: 1.4rem 1.6rem;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1px solid var(--primary-color);
    border-left: 4px solid var(--primary-color);
    border-radius: 1.4rem;

    p {
        font-size: 1.5rem;
        font-weight: 600;
        line-height: 1.6;
        color: var(--text-color);
    }
}

.util-tr-aspects-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.2rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.util-tr-aspect-box {
    @extend %bentoSubCard;
    padding: 1.3rem 1.5rem;
    border-radius: 1.4rem;

    p {
        font-size: 1.38rem;
        line-height: 1.58;
        color: var(--text-color);
    }
}

.util-tr-secondary-grid {
    display: grid;
    grid-template-columns: 1.25fr 1fr;
    gap: 1.2rem;

    @include abs.screen(xl) {
        grid-template-columns: 1fr;
    }
}

.util-tr-flip-link {
    font-size: 1.2rem;
    font-weight: 800;
    color: var(--primary-color);
    cursor: pointer;

    &:hover {
        text-decoration: underline;
    }
}

.util-tr-alt-kws {
    @extend %flexWrapGap;
    gap: 0.5rem;
    margin-top: 0.2rem;

    span {
        @extend %pillBadge;
        padding: 0.2rem 0.8rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.12rem;
        font-weight: 700;
        color: var(--text-muted);
    }
}

@media (prefers-reduced-motion: reduce) {
    .util-tarot-back,
    .util-tarot-stage__inner,
    .util-tarot-bento.is-sliding .util-iching-cards-stack {
        animation: none !important;
        transition-duration: 0.01ms !important;
        opacity: 1 !important;
    }
}
```
