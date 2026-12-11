### \_iching-card.scss (339 dòng)

```scss
// scss/components/_iching-card.scss
// Component Thẻ bài Kinh Dịch 800x1200 (2:3) & Hero Bento cho iching-detail.html
@use "../abstracts" as abs;

.iching-hero-grid {
    display: grid;
    grid-template-columns: 29rem minmax(0, 1fr);
    align-items: stretch;
    gap: 2.4rem;

    @include abs.screen(lg) {
        grid-template-columns: 25rem minmax(0, 1fr);
        gap: 2rem;
    }

    @include abs.screen(md) {
        grid-template-columns: 1fr;
        justify-items: center;
    }

    .detail-hero__info {
        justify-content: flex-start;
        gap: 1.4rem;
        width: 100%;
    }

    .detail-hero__action-row {
        margin-top: auto;
        padding-top: 0.4rem;
        flex-wrap: wrap;
    }
}

.iching-hero-head {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 1.1rem;
    padding: 2rem 2.2rem;
    border-radius: 2rem;

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 1.6rem;
    }

    .detail-hero__occasion-tag,
    .iching-card-meta__keyword {
        background-color: var(--body-bg);
    }
}

.iching-card {
    @extend %flexColumn;
    gap: 1.2rem;
    width: 100%;
    max-width: 29rem;

    &[data-element="metal"] {
        --iching-accent: #eab308;
    }
    &[data-element="wood"] {
        --iching-accent: #10b981;
    }
    &[data-element="water"] {
        --iching-accent: #3b82f6;
    }
    &[data-element="fire"] {
        --iching-accent: #ef4444;
    }
    &[data-element="earth"] {
        --iching-accent: #f59e0b;
    }

    &__poster {
        position: relative;
        width: 100%;
        aspect-ratio: 2 / 3;
        border-radius: 2.2rem;
        overflow: hidden;
        background-color: var(--bg-surface);
        border: 2px solid var(--iching-accent, var(--primary-color));
        box-shadow: 0 1.4rem 3.2rem var(--shadow-color);
        cursor: zoom-in;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            transform: translateY(-4px);
            box-shadow: 0 1.8rem 3.8rem var(--shadow-color);

            .iching-card__img {
                transform: scale(1.03);
            }

            .iching-card__zoom-pill {
                opacity: 1;
                transform: translateY(0);
            }
        }
    }

    &:not(.is-fallback-art) {
        .iching-card__top-meta,
        .iching-card__caption-title,
        .iching-card__focal {
            display: none;
        }

        .iching-card__caption {
            padding: 1.2rem;
            background: none;
            align-items: flex-end;
        }

        .iching-card__zoom-pill {
            opacity: 0;
            transform: translateY(0.4rem);
            background-color: rgba(15, 23, 42, 0.84);
            border-color: rgba(255, 255, 255, 0.28);
            transition:
                opacity 0.25s ease,
                transform 0.25s ease;
        }
    }

    &.is-fallback-art &__poster {
        @extend %flexCenter;
        background-color: var(--bg-surface);
        padding: 4.8rem 3.2rem 6.8rem;
    }

    &.is-fallback-art &__img {
        width: 13rem;
        height: 13rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
    }

    &.is-fallback-art &__caption {
        background: linear-gradient(180deg, transparent 0%, var(--body-bg) 45%);
        color: var(--text-color);
    }

    &.is-fallback-art &__caption-title {
        color: var(--text-color);
    }

    &__top-meta {
        position: absolute;
        top: 1.2rem;
        left: 1.2rem;
        right: 1.2rem;
        z-index: 3;
        @extend %flexBetween;
        gap: 0.6rem;
        pointer-events: none;
    }

    &__num,
    &__hanzi,
    &__status {
        @extend %pillBadge;
        height: 2.8rem;
        padding: 0 0.9rem;
        background-color: rgba(15, 23, 42, 0.8);
        border: 1px solid rgba(255, 255, 255, 0.22);
        color: #ffffff;
        font-size: 1.15rem;
        backdrop-filter: blur(6px);
    }

    &__hanzi {
        font-size: 1.3rem;
        letter-spacing: 0.08em;
    }

    &__status {
        background-color: var(--iching-accent, var(--primary-color));
        border-color: transparent;
    }

    &__img {
        @extend %imgCover;
        display: block;
        transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &__caption {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 3;
        @extend %flexColumn;
        gap: 0.4rem;
        padding: 2.6rem 1.4rem 1.4rem;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.88) 65%);
        color: #ffffff;
        pointer-events: none;
    }

    &__caption-title {
        font-size: 1.6rem;
        font-weight: 800;
        line-height: 1.25;
        color: #ffffff;
    }

    &__focal {
        font-size: 1.15rem;
        line-height: 1.4;
        color: rgba(255, 255, 255, 0.84);
    }

    &__zoom-pill {
        @extend %pillBadge;
        width: fit-content;
        margin-top: 0.3rem;
        padding: 0.5rem 1.2rem;
        background-color: rgba(15, 23, 42, 0.8);
        border: 1px solid rgba(255, 255, 255, 0.32);
        color: #ffffff;
        font-size: 1.15rem;
        backdrop-filter: blur(6px);
    }

    &__lines-box {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 0.65rem;
        padding: 1.4rem 1.6rem;
    }
}

#icd-fortune-badge {
    &[data-status-code="dai_cat"] {
        background-color: #059669;
        border-color: #059669;
        color: #ffffff;
    }
    &[data-status-code="cat"] {
        background-color: #2563eb;
        border-color: #2563eb;
        color: #ffffff;
    }
    &[data-status-code="binh_hoa"] {
        background-color: #d97706;
        border-color: #d97706;
        color: #ffffff;
    }
    &[data-status-code="tieu_hung"] {
        background-color: #ea580c;
        border-color: #ea580c;
        color: #ffffff;
    }
    &[data-status-code="hung"] {
        background-color: #dc2626;
        border-color: #dc2626;
        color: #ffffff;
    }
}

.iching-card-meta {
    @extend %flexColumn;
    gap: 0.85rem;
    margin-top: 0.2rem;

    &__omens,
    &__keywords {
        @extend %flexWrapGap;
        gap: 0.7rem;
    }

    &__omen-pill {
        @extend %pillPrimarySoft;
        padding: 0.4rem 1.2rem;
        font-size: 1.25rem;
    }

    &__keyword {
        @extend %pillBadge;
        padding: 0.35rem 1.1rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
    }
}

// Giải nghĩa 2 vế (hiển thị trực tiếp dạng Bento 2 cột)
.iching-pair-box {
    width: 100%;

    &__panel {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1.4rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__col {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 0.6rem;
        padding: 1.6rem 1.8rem;
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            transform: translateY(-2px);
            box-shadow: 0 0.6rem 1.6rem var(--shadow-color);
        }

        strong {
            font-size: 1.2rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.03em;
            color: var(--primary-color);
        }

        p {
            font-size: 1.45rem;
            line-height: 1.6;
            color: var(--text-color);
        }
    }
}

.iching-lightbox-img {
    aspect-ratio: 2 / 3;
    object-fit: contain;
    background-color: #0b0b0c;
}
```

### \_tarot-card.scss (365 dòng)

```scss
// scss/components/_tarot-card.scss
// Component Lá bài Tarot Rider-Waite 7:12 & Bento Detail cho tarot-detail.html
@use "../abstracts" as abs;

.tarot-hero-grid {
    display: grid;
    grid-template-columns: 28rem minmax(0, 1fr);
    align-items: stretch;
    gap: 2.4rem;

    @include abs.screen(lg) {
        grid-template-columns: 24rem minmax(0, 1fr);
        gap: 2rem;
    }

    @include abs.screen(md) {
        grid-template-columns: 1fr;
        justify-items: center;
    }

    .detail-hero__info {
        justify-content: flex-start;
        gap: 1.4rem;
        width: 100%;
    }

    .detail-hero__action-row {
        margin-top: auto;
        padding-top: 0.4rem;
        flex-wrap: wrap;
    }
}

.tarot-card {
    @extend %flexColumn;
    gap: 1.2rem;
    width: 100%;
    max-width: 28rem;

    &[data-element="fire"] {
        --tarot-accent: #ef4444;
    }
    &[data-element="water"] {
        --tarot-accent: #3b82f6;
    }
    &[data-element="air"] {
        --tarot-accent: #8b5cf6;
    }
    &[data-element="earth"] {
        --tarot-accent: #10b981;
    }
}

.div-tarot-poster {
    position: relative;
    width: 100%;
    aspect-ratio: 7 / 12;
    border-radius: 2.2rem;
    overflow: hidden;
    background-color: var(--bg-surface);
    border: 2px solid var(--tarot-accent, var(--primary-color));
    box-shadow: 0 1.4rem 3.2rem var(--shadow-color);
    cursor: zoom-in;
    @extend %transInteractive;

    img {
        @extend %imgCover;
        display: block;
        transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &[data-orientation="reversed"] img {
        transform: rotate(180deg);
    }

    &:hover,
    &:focus-visible {
        transform: translateY(-4px);
        box-shadow: 0 1.8rem 3.8rem var(--shadow-color);

        img {
            transform: scale(1.03);
        }

        &[data-orientation="reversed"] img {
            transform: rotate(180deg) scale(1.03);
        }

        .div-tarot-poster__zoom {
            opacity: 1;
            transform: translateY(0);
        }
    }

    &__zoom {
        @extend %pillBadge;
        position: absolute;
        right: 1.2rem;
        bottom: 1.2rem;
        z-index: 3;
        padding: 0.5rem 1.2rem;
        background-color: rgba(15, 23, 42, 0.84);
        border: 1px solid rgba(255, 255, 255, 0.28);
        color: #ffffff;
        font-size: 1.15rem;
        backdrop-filter: blur(6px);
        pointer-events: none;
        opacity: 0;
        transform: translateY(0.4rem);
        transition:
            opacity 0.25s ease,
            transform 0.25s ease;
    }
}

// Công tắc chuyển Chiều Xuôi ⇄ Chiều Ngược
.div-orient-switch {
    @extend %bentoSubCard;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.6rem;
    padding: 0.5rem;
    border-radius: 1.6rem;

    &__btn {
        @extend %inlineFlexCenter;
        height: 4rem;
        padding: 0 1rem;
        border-radius: 1.2rem;
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
        @extend %textNoWrap;
        @extend %transInteractive;

        &:hover {
            color: var(--text-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        }

        &[data-set-orient="reversed"].is-active {
            background-color: #7c3aed;
        }
    }
}

.tarot-hero-head {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 1.1rem;
    padding: 2rem 2.2rem;
    border-radius: 2rem;

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 1.6rem;
    }

    .detail-hero__occasion-tag {
        background-color: var(--body-bg);
    }
}

.tarot-hero-meta {
    @extend %flexColumn;
    gap: 0.9rem;
    margin-top: 0.2rem;

    &__row {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__orient-pill {
        @extend %pillBadge;
        gap: 0.5rem;
        padding: 0.45rem 1.2rem;
        font-size: 1.25rem;
        border: 1px solid transparent;

        &[data-orientation="upright"] {
            background-color: rgba(16, 185, 129, 0.14);
            border-color: rgba(16, 185, 129, 0.4);
            color: #059669;
        }

        &[data-orientation="reversed"] {
            background-color: rgba(124, 58, 237, 0.14);
            border-color: rgba(124, 58, 237, 0.4);
            color: #7c3aed;
        }
    }

    &__keywords {
        @extend %flexWrapGap;
        gap: 0.7rem;
    }

    &__keyword {
        @extend %pillBadge;
        padding: 0.35rem 1.1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
    }
}

#trd-suit-badge {
    &[data-suit="major"] {
        background-color: #d97706;
        color: #ffffff;
    }
    &[data-suit="wands"] {
        background-color: #dc2626;
        color: #ffffff;
    }
    &[data-suit="swords"] {
        background-color: #4f46e5;
        color: #ffffff;
    }
    &[data-suit="cups"] {
        background-color: #0284c7;
        color: #ffffff;
    }
    &[data-suit="pentacles"] {
        background-color: #059669;
        color: #ffffff;
    }
}

#trd-stat-orient-card {
    cursor: pointer;
}

.div-tarot-compare-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.6rem;

    @include abs.screen(md) {
        grid-template-columns: 1fr;
    }

    .div-detail-block {
        cursor: pointer;

        &.is-active-orient {
            background-color: var(--primary-soft-bg, var(--body-bg));
            border-color: var(--primary-color);
            box-shadow: 0 0.8rem 2rem var(--shadow-color);
        }

        &[data-compare-orient="reversed"].is-active-orient {
            border-color: #7c3aed;
        }
    }

    .div-detail-block__kicker {
        font-size: 1.35rem;
        line-height: 1.55;
        color: var(--text-muted);

        strong {
            color: var(--text-color);
        }
    }
}

.div-related-tarot-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.4rem;

    @include abs.screen(lg) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        gap: 1rem;
    }
}

.tarot-rel-card {
    @extend %bentoSubCard;
    @extend %bentoInteractive;
    @extend %flexColumn;
    overflow: hidden;

    &:hover,
    &:focus-visible {
        transform: translateY(-3px);
        box-shadow: 0 1rem 2.2rem var(--shadow-color);

        .tarot-rel-card__img {
            transform: scale(1.04);
        }
    }

    &__thumb {
        position: relative;
        width: 100%;
        aspect-ratio: 7 / 12;
        overflow: hidden;
        background-color: var(--body-bg);
    }

    &__img {
        @extend %imgCover;
        display: block;
        transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &__badge {
        position: absolute;
        top: 0.8rem;
        left: 0.8rem;
        padding: 0.3rem 0.8rem;
        border-radius: 99.9rem;
        background-color: rgba(15, 23, 42, 0.82);
        border: 1px solid rgba(255, 255, 255, 0.24);
        color: #ffffff;
        font-size: 1.1rem;
        font-weight: 800;
        backdrop-filter: blur(6px);
    }

    &__body {
        @extend %flexColumn;
        gap: 0.3rem;
        padding: 1.1rem 1.2rem 1.3rem;
    }

    &__title {
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__sub {
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--text-muted);
        @extend %textEllipsis;
    }
}

.div-lightbox-tarot-img {
    aspect-ratio: 7 / 12;
    object-fit: contain;
    background-color: #0b0b0c;
    transition: transform 0.4s ease;

    &.is-reversed {
        transform: rotate(180deg);
    }
}
```

### \_numerology-card.scss (389 dòng)

```scss
// scss/components/_numerology-card.scss
// Component Thẻ bài Thần Số Học Pythagoras 2:3 (800x1200) & Hero Bento cho numerology-detail.html
@use "../abstracts" as abs;

.numerology-hero-grid {
    display: grid;
    grid-template-columns: 28rem minmax(0, 1fr);
    align-items: stretch;
    gap: 2.4rem;

    @include abs.screen(lg) {
        grid-template-columns: 24rem minmax(0, 1fr);
        gap: 2rem;
    }

    @include abs.screen(md) {
        grid-template-columns: 1fr;
        justify-items: center;
    }

    .detail-hero__info {
        justify-content: flex-start;
        gap: 1.4rem;
        width: 100%;
    }

    .detail-hero__action-row {
        margin-top: auto;
        padding-top: 0.4rem;
        flex-wrap: wrap;
    }
}

.numerology-card {
    @extend %flexColumn;
    gap: 1.2rem;
    width: 100%;
    max-width: 28rem;

    &[data-element="fire"] {
        --num-accent: #ef4444;
    }
    &[data-element="water"] {
        --num-accent: #3b82f6;
    }
    &[data-element="air"] {
        --num-accent: #8b5cf6;
    }
    &[data-element="earth"] {
        --num-accent: #10b981;
    }
    &[data-element="metal"] {
        --num-accent: #eab308;
    }
}

.div-numerology-poster {
    position: relative;
    width: 100%;
    aspect-ratio: 2 / 3;
    border-radius: 2.2rem;
    overflow: hidden;
    background-color: var(--bg-surface);
    border: 2px solid var(--num-accent, var(--primary-color));
    box-shadow: 0 1.4rem 3.2rem var(--shadow-color);
    cursor: zoom-in;
    @extend %transInteractive;

    img {
        @extend %imgCover;
        display: block;
        transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &:hover,
    &:focus-visible {
        transform: translateY(-4px);
        box-shadow: 0 1.8rem 3.8rem var(--shadow-color);

        img {
            transform: scale(1.03);
        }

        .div-numerology-poster__zoom {
            opacity: 1;
            transform: translateY(0);
        }
    }

    &__zoom {
        @extend %pillBadge;
        position: absolute;
        right: 1.2rem;
        bottom: 1.2rem;
        z-index: 3;
        padding: 0.5rem 1.2rem;
        background-color: rgba(15, 23, 42, 0.84);
        border: 1px solid rgba(255, 255, 255, 0.28);
        color: #ffffff;
        font-size: 1.15rem;
        backdrop-filter: blur(6px);
        pointer-events: none;
        opacity: 0;
        transform: translateY(0.4rem);
        transition:
            opacity 0.25s ease,
            transform 0.25s ease;
    }
}

// Công tắc chuyển Style 1 / Style 2
.numerology-style-switch {
    @extend %bentoSubCard;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.6rem;
    padding: 0.5rem;
    border-radius: 1.6rem;

    &__btn {
        @extend %inlineFlexCenter;
        height: 4rem;
        padding: 0 1rem;
        border-radius: 1.2rem;
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
        @extend %textNoWrap;
        @extend %transInteractive;

        &:hover {
            color: var(--text-color);
        }

        &.is-active,
        &[aria-pressed="true"] {
            background-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        }
    }
}

.numerology-hero-head {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 1.1rem;
    padding: 2rem 2.2rem;
    border-radius: 2rem;

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 1.6rem;
    }

    .detail-hero__occasion-tag {
        background-color: var(--body-bg);
    }

    &__subtitle {
        font-size: 1.45rem;
        font-weight: 600;
        color: var(--text-muted);
    }
}

.numerology-hero-meta {
    @extend %flexColumn;
    gap: 0.9rem;
    margin-top: 0.2rem;

    &__row {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__pill,
    &__group-pill {
        @extend %pillBadge;
        gap: 0.5rem;
        padding: 0.42rem 1.2rem;
        font-size: 1.25rem;
    }

    &__pill {
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        color: var(--text-color);
    }

    &__group-pill {
        border: 1px solid transparent;

        &[data-group-code="life_path"] {
            background-color: rgba(16, 185, 129, 0.14);
            border-color: rgba(16, 185, 129, 0.4);
            color: #059669;
        }
        &[data-group-code="master"] {
            background-color: rgba(217, 119, 6, 0.14);
            border-color: rgba(217, 119, 6, 0.42);
            color: #b45309;
        }
        &[data-group-code="karmic_debt"] {
            background-color: rgba(220, 38, 38, 0.13);
            border-color: rgba(220, 38, 38, 0.38);
            color: #b91c1c;
        }
        &[data-group-code="compound"] {
            background-color: rgba(79, 70, 229, 0.13);
            border-color: rgba(79, 70, 229, 0.38);
            color: #4f46e5;
        }
    }

    &__keywords {
        @extend %flexWrapGap;
        gap: 0.7rem;
    }

    &__keyword {
        @extend %pillBadge;
        padding: 0.35rem 1.1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
    }
}

.numerology-couplet {
    @extend %bentoSubCard;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.2rem;
    padding: 1.4rem 1.8rem;
    border-left: 4px solid var(--primary-color);
    border-radius: 1.6rem;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
        gap: 0.8rem;
    }

    &__item {
        @extend %flexColumn;
        gap: 0.25rem;

        small {
            font-size: 1.1rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            color: var(--text-muted);
        }

        strong {
            font-size: 1.55rem;
            font-weight: 800;
            color: var(--text-color);
            line-height: 1.35;
        }
    }
}

#nmd-group-badge {
    &[data-group-code="life_path"] {
        background-color: #059669;
        color: #ffffff;
    }
    &[data-group-code="master"] {
        background-color: #d97706;
        color: #ffffff;
    }
    &[data-group-code="karmic_debt"] {
        background-color: #b91c1c;
        color: #ffffff;
    }
    &[data-group-code="compound"] {
        background-color: #4f46e5;
        color: #ffffff;
    }
}

#nmd-stat-elem-icon {
    width: 3rem;
    height: 3rem;
    object-fit: contain;
    will-change: transform;
    animation: detailIconFloat 3s ease-in-out infinite;

    &.is-filtered {
        filter: var(--zodiac-filter);
    }
}

.div-related-numerology-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.4rem;

    @include abs.screen(lg) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        gap: 1rem;
    }
}

.num-rel-card {
    @extend %bentoSubCard;
    @extend %bentoInteractive;
    @extend %flexColumn;
    overflow: hidden;

    &:hover,
    &:focus-visible {
        transform: translateY(-3px);
        box-shadow: 0 1rem 2.2rem var(--shadow-color);

        .num-rel-card__img {
            transform: scale(1.04);
        }
    }

    &__thumb {
        position: relative;
        width: 100%;
        aspect-ratio: 2 / 3;
        overflow: hidden;
        background-color: var(--body-bg);
    }

    &__img {
        @extend %imgCover;
        display: block;
        transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &__badge {
        position: absolute;
        top: 0.8rem;
        left: 0.8rem;
        padding: 0.3rem 0.85rem;
        border-radius: 99.9rem;
        background-color: rgba(15, 23, 42, 0.82);
        border: 1px solid rgba(255, 255, 255, 0.24);
        color: #ffffff;
        font-size: 1.1rem;
        font-weight: 800;
        backdrop-filter: blur(6px);
    }

    &__body {
        @extend %flexColumn;
        gap: 0.3rem;
        padding: 1.1rem 1.2rem 1.3rem;
    }

    &__title {
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__sub {
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--text-muted);
        @extend %textEllipsis;
    }
}

.div-lightbox-num-img {
    aspect-ratio: 2 / 3;
    object-fit: contain;
    background-color: #0b0b0c;
}

@media (prefers-reduced-motion: reduce) {
    #nmd-stat-elem-icon {
        animation: none;
    }
}
```
