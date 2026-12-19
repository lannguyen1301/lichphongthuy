# _festival.scss

```scss
// scss/pages/_festival.scss
@use "../abstracts" as abs;

// Chỉ tắt sticky Header trên Desktop; Mobile vẫn dùng Smart Auto-Hide Header đồng bộ toàn site
@media (min-width: 768px) {
    body[data-page="festival"] .header,
    .festival-body .header {
        position: relative;
        top: 0;
    }
}

.festival-page {
    padding-bottom: abs.$gap-section-default;
    overflow-x: clip;
}

@keyframes festivalSheetUp {
    from {
        opacity: 0;
        transform: translateY(2.4rem);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

// ==================== FIX MOBILE (< 768PX): TRÀN "SẮP DIỄN RA" & BOTTOM SHEET CHỌN NĂM / SỰ KIỆN ====================
@include abs.screen(md) {
    // 1. Chống tràn layout khối "Sắp diễn ra:" (Ảnh 5)
    .festival-upcoming-bar,
    .festival-page :has(> #festival-upcoming-strip) {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 1rem;
        width: 100%;
        max-width: 100%;
        min-width: 0;
        box-sizing: border-box;
        overflow: hidden;
        text-align: left;
    }

    .festival-upcoming-bar__label,
    .festival-upcoming-bar__title,
    .festival-upcoming-bar > :first-child:not(#festival-upcoming-strip) {
        align-self: flex-start;
        margin-left: 0;
        text-align: left;
    }

    #festival-upcoming-strip {
        display: flex;
        flex-direction: column;
        gap: 0.85rem;
        width: 100%;
        max-width: 100%;
        min-width: 0;
        overflow: visible;
    }

    #festival-upcoming-strip .festival-upcoming-bar__item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        width: 100%;
        max-width: 100%;
        min-width: 0;
        box-sizing: border-box;
        white-space: normal;
        text-align: left;
    }

    #festival-upcoming-strip .festival-upcoming-bar__item-main {
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
        flex: 1 1 0%;
        min-width: 0;

        strong,
        small {
            display: block;
            white-space: normal;
            overflow-wrap: anywhere;
            line-height: 1.38;
        }
    }

    #festival-upcoming-strip .festival-upcoming-bar__days {
        flex-shrink: 0;
        white-space: nowrap;
    }

    // 2. Chuyển bộ chọn Năm & bộ chọn Sự kiện đếm ngược sang Bottom Sheet toàn chiều ngang (Ảnh 6)
    #festival-year-dropdown[open] > :not(summary),
    #festival-countdown-dropdown[open] > :not(summary) {
        position: fixed !important;
        top: auto !important;
        left: 0 !important;
        right: 0 !important;
        bottom: 0 !important;
        z-index: 1000 !important;
        display: flex;
        flex-direction: column;
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100vw !important;
        max-height: min(74dvh, 52rem);
        padding: 1.2rem 1.6rem calc(1.6rem + env(safe-area-inset-bottom, 0px));
        box-sizing: border-box;
        border-radius: 2.2rem 2.2rem 0 0;
        border-bottom: none;
        background-color: var(--body-bg);
        box-shadow: 0 -1.2rem 3.6rem rgba(15, 23, 42, 0.22);
        overflow: hidden;
        overscroll-behavior: contain;
        transform: none !important;
        animation: festivalSheetUp 0.24s cubic-bezier(0.22, 1, 0.36, 1) both;

        &::before {
            content: "";
            display: block;
            width: 4.2rem;
            height: 0.45rem;
            margin: 0 auto 1.2rem;
            border-radius: 99.9rem;
            background-color: var(--border-color);
            flex-shrink: 0;
        }
    }

    #festival-year-search,
    #festival-picker-search {
        width: 100%;
        max-width: 100%;
        box-sizing: border-box;
        font-size: 1.6rem; // Chặn Safari iOS tự zoom khi người dùng chạm ô tìm kiếm
    }

    #festival-year-list,
    #festival-picker-list {
        flex: 1 1 auto;
        min-height: 0;
        max-height: none !important;
        overflow-y: auto;
        overscroll-behavior: contain;
        -webkit-overflow-scrolling: touch;
        touch-action: pan-y;
    }

    // Nâng tạm stacking context của thẻ cha chứa dropdown đang mở để không bị backdrop che
    .has-open-festival-sheet {
        z-index: 995 !important;
    }
}

.festival-sheet-backdrop {
    @extend %fixedCover;
    @extend %transBackdrop;
    display: none;
    background-color: var(--overlay-bg);
    backdrop-filter: blur(2px);
    z-index: 990;
    opacity: 0;
    visibility: hidden;
    touch-action: none;

    @include abs.screen(md) {
        display: block;

        &.is-active {
            opacity: 1;
            visibility: visible;
        }
    }
}

html.is-festival-sheet-open,
body.is-festival-sheet-open {
    overflow: hidden !important;
    overscroll-behavior: none;
}

@media (prefers-reduced-motion: reduce) {
    #festival-year-dropdown[open] > :not(summary),
    #festival-countdown-dropdown[open] > :not(summary) {
        animation: none !important;
    }
}
```