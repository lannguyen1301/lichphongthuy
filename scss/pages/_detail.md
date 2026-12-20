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

        &.is-loading {
            cursor: default;

            &::after {
                content: "";
                position: absolute;
                inset: 0;
                z-index: 2;
                pointer-events: none;
                background: linear-gradient(110deg, transparent 25%, rgba(255, 255, 255, 0.32) 50%, transparent 75%);
                background-size: 200% 100%;
                animation: detailSkeletonShimmer 1.3s ease-in-out infinite;
            }

            .detail-hero__img,
            .detail-hero__zoom-badge {
                opacity: 0;
            }
        }

        &:hover:not(.is-loading) {
            border-color: var(--primary-color);

            .detail-hero__img {
                transform: scale(1.03);
            }
        }
    }

    &__img {
        @extend %imgCover;
        opacity: 1;
        transition:
            transform 0.45s ease,
            opacity 0.28s ease;
    }

    &__zoom-badge {
        @extend %pillBadge;
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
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

            .detail-hero__zoom-icon {
                filter: brightness(0) invert(1);
            }
        }
    }

    &__zoom-icon {
        width: 1.5rem;
        height: 1.5rem;
        object-fit: contain;
        flex-shrink: 0;
    }

    &__info {
        @extend %flexColumn;
        justify-content: space-between;
        height: 100%;
        min-width: 0;
        gap: 1.8rem;
    }

    &__eyebrow-group {
        @extend %flexColumn;
        min-width: 0;
        gap: 1.1rem;
    }

    &__occasion-tag {
        @extend %pillBadge;
        display: inline-flex;
        align-items: flex-start;
        justify-content: flex-start;
        gap: 0.7rem;
        width: fit-content;
        max-width: 100%;
        height: auto;
        padding: 0.75rem 1.4rem;
        border-radius: 1.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.3rem;
        font-weight: 700;
        line-height: 1.45;
        text-align: left;
        white-space: normal;
        overflow-wrap: break-word;
        color: var(--primary-color);
    }

    &__occasion-icon {
        width: 1.6rem;
        height: 1.6rem;
        margin-top: 0.15rem;
        flex-shrink: 0;
        object-fit: contain;
    }

    &__title {
        font-size: clamp(2.6rem, 3.2vw, 3.6rem);
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);
    }

    &__quote-box {
        position: relative;
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 1.8rem 2rem 1.8rem 2.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.6rem;
        overflow: hidden;

        &::before {
            content: "";
            position: absolute;
            top: 0;
            bottom: 0;
            left: 0;
            width: 0.4rem;
            background-color: var(--primary-color);
        }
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

// 3. Cột Trái (8 cột): Nội dung Bài viết, Bento Luận Giải, Thư viện Ảnh & Video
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

// 3a. Thư viện Hình ảnh Lưu trữ (Slider)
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

    &__controls {
        @extend %flexItemCenter;
        gap: 0.8rem;
        flex-shrink: 0;
    }

    &__counter {
        @extend %pillBadge;
        padding: 0.45rem 1.2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__nav-btn {
        @extend %inlineFlexCenter;
        width: 3.6rem;
        height: 3.6rem;
        border-radius: 50%;
        border: 1px solid var(--border-color);
        background-color: var(--body-bg);
        color: var(--text-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover:not(:disabled) {
            border-color: var(--primary-color);
            background-color: var(--primary-color);
            color: #ffffff;
        }

        &:disabled {
            opacity: 0.35;
            cursor: not-allowed;
        }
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

        &--slider {
            display: flex;
            flex-wrap: nowrap;
            gap: 1.6rem;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            scroll-behavior: smooth;
            scrollbar-width: none;
            -ms-overflow-style: none;

            &::-webkit-scrollbar {
                display: none;
            }

            .detail-gallery__item {
                flex: 0 0 calc(50% - 0.8rem);
                scroll-snap-align: start;
                margin: 0;

                @include abs.screen(sm) {
                    flex: 0 0 88%;
                }
            }

            &.detail-gallery__grid--single .detail-gallery__item {
                flex: 0 0 100%;
            }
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

// 3b. Video Player (YouTube Facade + MP4) & Playlist (1 hàng trượt ngang + Hover Preview)
.detail-video {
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

    &__controls {
        @extend %flexItemCenter;
        gap: 0.8rem;
        flex-shrink: 0;
    }

    &__count-badge {
        @extend %pillBadge;
        padding: 0.45rem 1.2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__nav-btn {
        @extend %inlineFlexCenter;
        width: 3.6rem;
        height: 3.6rem;
        border-radius: 50%;
        border: 1px solid var(--border-color);
        background-color: var(--body-bg);
        color: var(--text-color);
        cursor: pointer;
        @extend %transInteractive;

        &[hidden] {
            display: none;
        }

        &:hover:not(:disabled) {
            border-color: var(--primary-color);
            background-color: var(--primary-color);
            color: #ffffff;
        }

        &:disabled {
            opacity: 0.35;
            cursor: not-allowed;
        }
    }

    &__player-wrap {
        border-radius: 1.8rem;
        overflow: hidden;
        background-color: var(--body-bg);
        border: 1.5px solid var(--border-color);
    }

    &__stage {
        position: relative;
        width: 100%;
        aspect-ratio: 16 / 9;
        background: radial-gradient(circle at center, #1d2028 0%, #0d0f14 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;

        // Tự động đổi bố cục khi phát video dọc 9:16 (cả MP4 lẫn YouTube Facade)
        &[data-ratio="9:16"] {
            aspect-ratio: auto;
            height: 52rem;
            padding: 1.2rem 0;

            .detail-video__player,
            .detail-video__poster,
            .detail-video__embed {
                width: auto;
                height: 100%;
                max-width: 100%;
                aspect-ratio: 9 / 16;
                border-radius: 1.2rem;
                box-shadow: 0 1.2rem 3.2rem rgba(0, 0, 0, 0.45);
            }

            @include abs.screen(sm) {
                height: auto;
                padding: 0;
                aspect-ratio: 9 / 16;
                max-height: 76vh;

                .detail-video__player,
                .detail-video__poster,
                .detail-video__embed {
                    width: 100%;
                    height: 100%;
                    border-radius: 0;
                    box-shadow: none;
                }
            }
        }
    }

    &__player,
    &__poster,
    &__embed {
        display: block;
        width: 100%;
        height: 100%;
        background-color: #000000;

        &[hidden] {
            display: none;
        }
    }

    &__player {
        object-fit: contain;
    }

    &__poster {
        object-fit: cover;
        cursor: pointer;
    }

    &__embed {
        position: relative;
        z-index: 2;
        overflow: hidden;

        iframe {
            display: block;
            width: 100%;
            height: 100%;
            border: 0;
        }
    }

    &__big-play {
        position: absolute;
        inset: 0;
        margin: auto;
        width: 6.8rem;
        height: 6.8rem;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.85);
        background-color: var(--primary-color);
        box-shadow: 0 1rem 2.8rem rgba(0, 0, 0, 0.45);
        @extend %inlineFlexCenter;
        cursor: pointer;
        z-index: 3;
        transition:
            transform 0.2s ease,
            background-color 0.2s ease,
            opacity 0.2s ease;

        &:hover {
            transform: scale(1.08);
            background-color: var(--primary-hover);
        }

        &[hidden] {
            display: none;
        }
    }

    &__big-play-icon {
        display: block;
        width: 0;
        height: 0;
        margin-left: 0.5rem;
        border-style: solid;
        border-width: 1.2rem 0 1.2rem 2rem;
        border-color: transparent transparent transparent #ffffff;
    }

    &__error {
        position: absolute;
        inset: 0;
        z-index: 4;
        @extend %flexColumnCenterAll;
        gap: 0.6rem;
        padding: 2rem;
        text-align: center;
        background-color: rgba(14, 16, 21, 0.88);
        color: #ffffff;
        font-size: 1.35rem;
        line-height: 1.5;

        &[hidden] {
            display: none;
        }

        code {
            padding: 0.3rem 0.8rem;
            border-radius: 0.6rem;
            background-color: rgba(255, 255, 255, 0.12);
            font-size: 1.2rem;
            word-break: break-all;
        }
    }

    &__now-playing {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 1rem;
        padding: 1.2rem 1.6rem;
        background-color: var(--body-bg);
        border-top: 1px solid var(--border-color);
    }

    &__now-badge {
        @extend %pillBadge;
        padding: 0.35rem 1.1rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.2rem;
        font-weight: 800;
    }

    &__now-title {
        font-size: 1.45rem;
        font-weight: 700;
        color: var(--text-color);
    }

    // 1 hàng trượt ngang đồng bộ với Gallery Slider
    &__playlist {
        display: flex;
        flex-wrap: nowrap;
        gap: 1.2rem;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        scroll-behavior: smooth;
        scrollbar-width: none;
        -ms-overflow-style: none;
        padding: 0.2rem 0 0.4rem;

        &::-webkit-scrollbar {
            display: none;
        }
    }

    &__item {
        flex: 0 0 calc((100% - 2.4rem) / 3);
        scroll-snap-align: start;
        @extend %flexColumn;
        text-align: left;
        padding: 0;
        border-radius: 1.4rem;
        overflow: hidden;
        border: 1.5px solid var(--border-color);
        background-color: var(--body-bg);
        cursor: pointer;
        @extend %transInteractive;

        @include abs.screen(md) {
            flex: 0 0 calc(50% - 0.6rem);
        }

        @include abs.screen(sm) {
            flex: 0 0 80%;
        }

        &:hover {
            transform: translateY(-2px);
            border-color: var(--primary-color);
            box-shadow: 0 0.6rem 1.6rem var(--shadow-color);

            .detail-video__thumb {
                transform: scale(1.06);
            }

            .detail-video__play-badge {
                background-color: var(--primary-color);
                border-color: #ffffff;
                transform: scale(1.08);
            }
        }

        &.is-active {
            border-color: var(--primary-color);
            box-shadow: 0 0.6rem 1.8rem var(--shadow-color);

            .detail-video__play-badge {
                background-color: var(--primary-color);
            }
        }

        &.is-previewing {
            .detail-video__play-badge {
                opacity: 0;
                transform: scale(0.85);
            }

            .detail-video__preview-pill {
                opacity: 1;
                transform: translateY(0);
            }
        }
    }

    &__thumb-wrap {
        position: relative;
        width: 100%;
        aspect-ratio: 16 / 9;
        background-color: #16181d;
        overflow: hidden;
    }

    &__thumb {
        @extend %imgCover;
        transition: transform 0.35s ease;
    }

    &__hover-preview {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        z-index: 1;
        background-color: #000000;
        pointer-events: none;
    }

    &__play-badge {
        position: absolute;
        inset: 0;
        margin: auto;
        z-index: 2;
        width: 3.4rem;
        height: 3.4rem;
        border-radius: 50%;
        background-color: rgba(0, 0, 0, 0.65);
        border: 1.5px solid rgba(255, 255, 255, 0.85);
        @extend %inlineFlexCenter;
        transition:
            background-color 0.2s ease,
            transform 0.2s ease,
            opacity 0.2s ease;

        &::after {
            content: "";
            display: block;
            width: 0;
            height: 0;
            margin-left: 0.3rem;
            border-style: solid;
            border-width: 0.55rem 0 0.55rem 0.95rem;
            border-color: transparent transparent transparent #ffffff;
        }
    }

    &__preview-pill {
        position: absolute;
        left: 0.6rem;
        bottom: 0.6rem;
        z-index: 3;
        padding: 0.2rem 0.65rem;
        border-radius: 0.6rem;
        background-color: rgba(0, 0, 0, 0.78);
        color: #ffffff;
        font-size: 1.05rem;
        font-weight: 700;
        line-height: 1.2;
        opacity: 0;
        transform: translateY(4px);
        pointer-events: none;
        transition:
            opacity 0.2s ease,
            transform 0.2s ease;
    }

    &__ratio-badge {
        position: absolute;
        left: 0.6rem;
        top: 0.6rem;
        z-index: 3;
        padding: 0.2rem 0.6rem;
        border-radius: 0.6rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.05rem;
        font-weight: 800;
        line-height: 1.2;
    }

    &__source-badge {
        position: absolute;
        right: 0.6rem;
        top: 0.6rem;
        z-index: 3;
        padding: 0.2rem 0.6rem;
        border-radius: 0.6rem;
        background-color: #e11d48;
        color: #ffffff;
        font-size: 1rem;
        font-weight: 800;
        letter-spacing: 0.02em;
        line-height: 1.2;
    }

    &__duration {
        position: absolute;
        right: 0.6rem;
        bottom: 0.6rem;
        z-index: 3;
        padding: 0.25rem 0.65rem;
        border-radius: 0.6rem;
        background-color: rgba(0, 0, 0, 0.78);
        color: #ffffff;
        font-size: 1.1rem;
        font-weight: 700;
        line-height: 1.2;

        &[hidden] {
            display: none;
        }
    }

    &__meta {
        @extend %flexColumn;
        gap: 0.35rem;
        padding: 1rem 1.2rem;
    }

    &__item-order {
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    &__item-title {
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-color);
        @extend %textClamp2;
    }
}

// 3c. Nguồn sử liệu tham khảo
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

        a {
            color: var(--primary-color);
            text-decoration: underline;
            text-underline-offset: 0.3rem;

            &:hover {
                color: var(--primary-hover);
            }
        }
    }
}

// 4. Cột Phải Sticky: Danh sách tra cứu & Bộ lọc Segmented Control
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

    &__segmented {
        width: 100%;

        .segmented-control__item {
            padding: 0 0.8rem;
        }
    }

    &__reset-btn {
        @extend %inlineFlexCenter;
        height: 3.8rem;
        padding: 0 1.8rem;
        border-radius: 1.1rem;
        background-color: var(--primary-color);
        border: 1px solid var(--primary-color);
        color: #ffffff;
        font-size: 1.3rem;
        font-weight: 700;
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-hover);
            border-color: var(--primary-hover);
            transform: translateY(-2px);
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

    &__empty {
        padding: 2.4rem 1.4rem;
        text-align: center;
        font-size: 1.35rem;
        color: var(--text-muted);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.2rem;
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
        z-index: 4;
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

    &__nav {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        z-index: 3;
        @extend %inlineFlexCenter;
        width: 4.4rem;
        height: 4.4rem;
        border-radius: 50%;
        border: 1.5px solid rgba(255, 255, 255, 0.7);
        background-color: rgba(15, 23, 42, 0.72);
        color: #ffffff;
        cursor: pointer;
        @extend %transInteractive;

        &[hidden] {
            display: none;
        }

        &:hover {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
        }

        &--prev {
            left: 1.2rem;
        }

        &--next {
            right: 1.2rem;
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

@keyframes detailSkeletonShimmer {
    0% {
        background-position: 200% 0;
    }
    100% {
        background-position: -200% 0;
    }
}

@media (prefers-reduced-motion: reduce) {
    .detail-hero__media.is-loading::after {
        animation: none;
    }

    .detail-stat-card__zodiac {
        &--spin,
        &--twinkle,
        &--float,
        &--sun {
            animation: none;
        }
    }
}
```
