# \_header.scss va lunar-engine.js

## \_header.scss

```scss
// scss/layout/_header.scss
@use "../abstracts" as abs;

.header {
    @extend %stickyTop;
    top: abs.$header-top-offset;
    margin-top: abs.$header-top-offset;
    margin-bottom: abs.$gap-header-main;
    z-index: 50;
    height: abs.$header-height-pc;
    background-color: transparent;
    border-bottom: none;

    @include abs.screen(md) {
        height: abs.$header-height-mobile;
    }

    &__container {
        @extend %flexBetween;
        position: relative;
        isolation: isolate;
        height: 100%;
        padding-left: 2.4rem;
        padding-right: 2.4rem;
        gap: 2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 2.4rem;
        box-shadow: 0 0.4rem 1.6rem var(--shadow-color);
        @extend %transHeaderScroll;

        @include abs.screen(xl) {
            padding-left: 2rem;
            padding-right: 2rem;
        }

        @include abs.screen(md) {
            padding-left: 1.6rem;
            padding-right: 1.6rem;
            border-radius: 1.6rem;
            gap: 1.2rem;
        }

        @include abs.screen(sm) {
            padding-left: 1.2rem !important;
            padding-right: 1.2rem !important;
            border-radius: 1.4rem;
            gap: 0.8rem;
        }
    }

    &--scrolled &__container {
        box-shadow: 0 1rem 2.8rem var(--shadow-color);
        border-color: var(--primary-color);
        backdrop-filter: blur(10px);
    }

    &__left,
    &__right {
        @extend %flexItemCenter;
        gap: 1.2rem;

        @include abs.screen(md) {
            gap: 1rem;
        }

        @include abs.screen(sm) {
            gap: 0.6rem;
        }
    }

    &__lang-details,
    &__theme-details,
    &__notif-details,
    &__profile-details {
        position: relative;
    }

    &__lang-summary,
    &__theme-summary {
        @extend %inlineFlexCenter;
        gap: 0.6rem;
        height: 4.2rem;
        padding: 0 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.4rem;
        font-weight: 600;
        cursor: pointer;
        user-select: none;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
        }

        @include abs.screen(sm) {
            height: 3.8rem;
            padding: 0 0.8rem;
        }
    }

    &__lang-arrow {
        width: 1.6rem;
        height: 1.6rem;
        @extend %transBurgerBar;
    }

    &__lang-details[open] &__lang-arrow {
        transform: rotate(180deg);
    }

    &__lang-list,
    &__theme-list {
        position: absolute;
        top: calc(100% + 1rem);
        right: 0;
        z-index: 60;
        min-width: 14rem;
        padding: 0.6rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 1.4rem;
        box-shadow: 0 1rem 2.5rem var(--shadow-color);
        @extend %animDropdownFadeIn;
    }

    &__lang-link,
    &__theme-btn {
        @extend %flexYCenterLeft;
        gap: 1rem;
        width: 100%;
        padding: 0.8rem 1.2rem;
        border-radius: 0.8rem;
        font-size: 1.4rem;
        font-weight: 500;
        color: var(--text-color);
        @extend %transTheme;

        &:hover {
            background-color: var(--bg-surface);
            color: var(--primary-color);
        }
    }

    &__lang-link--active,
    &__theme-btn.is-active {
        background-color: var(--bg-surface);
        color: var(--primary-color);
        font-weight: 700;
    }

    // Popover nổi dùng chung cho Chuông thông báo & Profile Dropdown
    &__notif-popover,
    &__profile-popover {
        @extend %bentoCardElevated;
        @extend %flexColumn;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 1rem);
        right: 0;
        max-width: calc(100vw - 2.4rem);
        border-radius: 2rem;
        box-shadow: 0 1.6rem 3.8rem var(--shadow-color);
    }

    // ==========================================================================
    // CHUÔNG THÔNG BÁO THỜI VẬN & NHẮC TRƯỚC (T-1 / T-0)
    // ==========================================================================
    &__notif-group {
        position: relative;
        @extend %flexItemCenter;
    }

    &__notif-summary {
        position: relative;
        @extend %inlineFlexCenter;
        width: 4.2rem;
        height: 4.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.2rem;
        color: var(--text-color);
        cursor: pointer;
        user-select: none;
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }

        @include abs.screen(sm) {
            width: 3.8rem;
            height: 3.8rem;
        }
    }

    &__notif-details[open] &__notif-summary {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        color: var(--primary-color);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &__notif-group[data-has-unread="true"] &__notif-summary {
        border-color: var(--primary-color);
        background-color: var(--primary-soft-bg, var(--bg-surface));
        color: var(--primary-color);
    }

    &__notif-icon {
        width: 2rem;
        height: 2rem;
        @extend %flexItemFixed;
    }

    &__notif-badge {
        position: absolute;
        top: -0.45rem;
        right: -0.45rem;
        @extend %inlineFlexCenter;
        min-width: 1.9rem;
        height: 1.9rem;
        padding: 0 0.45rem;
        border-radius: 99.9rem;
        background-color: var(--color-danger);
        border: 2px solid var(--body-bg);
        color: #ffffff;
        font-size: 1.05rem;
        font-weight: 800;
        line-height: 1;
        font-variant-numeric: tabular-nums;
    }

    &__notif-popover {
        z-index: 75;
        width: 36rem;
        padding: 1.4rem;
        gap: 1.2rem;

        @include abs.screen(sm) {
            position: fixed;
            top: calc(#{abs.$header-top-offset} + #{abs.$header-height-mobile} + 1rem);
            left: 1.2rem;
            right: 1.2rem;
            width: auto;
            max-width: none;
        }
    }

    &__notif-head {
        @extend %flexBetween;
        gap: 1rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--border-color);
    }

    &__notif-title-wrap {
        @extend %flexColumn;
        gap: 0.2rem;
        min-width: 0;
    }

    &__notif-title {
        font-size: 1.5rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__notif-sub {
        font-size: 1.2rem;
        color: var(--text-muted);
    }

    &__notif-settings {
        @extend %pillBadge;
        @extend %flexItemFixed;
        padding: 0.4rem 1rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-weight: 700;
        color: var(--primary-color);

        &:hover {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__notif-list {
        @extend %flexColumn;
        gap: 0.85rem;
        max-height: 32rem;
        overflow-y: auto;
        padding-right: 0.2rem;
    }

    &__notif-item {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 0.4rem;
        padding: 1.1rem 1.25rem;
        border-radius: 1.4rem;

        &[data-scope="tomorrow"] {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, var(--bg-surface));
        }

        &.is-read {
            opacity: 0.7;
        }
    }

    &__notif-item-top {
        @extend %flexBetween;
        gap: 0.8rem;
    }

    &__notif-tag {
        @extend %pillBadge;
        padding: 0.2rem 0.75rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.05rem;
        color: var(--primary-color);

        &--tomorrow {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__notif-item-title {
        font-size: 1.35rem;
        font-weight: 800;
        line-height: 1.35;
        color: var(--text-color);
    }

    &__notif-item-desc {
        font-size: 1.25rem;
        line-height: 1.5;
        color: var(--text-muted);
    }

    &__notif-empty {
        padding: 1.8rem 1.2rem;
        text-align: center;
        border-radius: 1.4rem;
        background-color: var(--bg-surface);
        border: 1px dashed var(--border-color);
        font-size: 1.3rem;
        line-height: 1.5;
        color: var(--text-muted);
    }

    &__notif-foot {
        @extend %flexColumn;
        gap: 0.9rem;
        padding-top: 1rem;
        border-top: 1px dashed var(--border-color);
    }

    &__notif-actions {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.8rem;
    }

    &__notif-action-btn {
        height: 3.6rem;
        padding: 0 1rem;
        border-radius: 1rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }

        &--primary {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;

            &:hover {
                background-color: var(--primary-hover);
                color: #ffffff;
            }
        }
    }

    &__notif-profile-link {
        @extend %flexCenter;
        gap: 0.6rem;
        height: 3.8rem;
        border-radius: 1.1rem;
        background-color: var(--bg-surface);
        font-size: 1.3rem;
        font-weight: 800;
        color: var(--primary-color);
        @extend %transTheme;

        &:hover {
            background-color: var(--primary-soft-bg, var(--bg-surface));
        }
    }

    // ==========================================================================
    // HEADER AUTH & TOGGLE PROFILE DROPDOWN
    // ==========================================================================
    &__auth {
        @extend %flexItemCenter;
    }

    &__auth-guest {
        @extend %flexItemCenter;
        gap: 0.8rem;
    }

    &__auth-register {
        height: 4.2rem;
        padding: 0 1.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--text-color);

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }

        // Trên trang bình thường ẩn nút Đăng ký dưới 1200px cho gọn; riêng sign-in.html hiện lại ở rule dưới
        @include abs.screen(xl) {
            display: none;
        }

        @include abs.screen(sm) {
            height: 3.8rem;
            padding: 0 1.2rem;
            font-size: 1.3rem;
        }
    }

    &__profile-summary {
        @extend %inlineFlexCenter;
        gap: 0.9rem;
        height: 4.4rem;
        padding: 0.4rem 1.2rem 0.4rem 0.5rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 99.9rem;
        cursor: pointer;
        user-select: none;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
        }

        @include abs.screen(sm) {
            height: 3.8rem;
            padding: 0.3rem 0.8rem 0.3rem 0.35rem;
            gap: 0.5rem;
        }
    }

    &__profile-details[open] &__profile-summary {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &__profile-avatar {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 3.4rem;
        height: 3.4rem;
        border-radius: 50%;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.3rem;
        font-weight: 800;

        @include abs.screen(sm) {
            width: 3rem;
            height: 3rem;
            font-size: 1.15rem;
        }
    }

    &__profile-meta {
        @extend %flexColumn;
        align-items: flex-start;
        max-width: 12.5rem;
        line-height: 1.2;
    }

    &__profile-name {
        font-size: 1.3rem;
        font-weight: 800;
        color: var(--text-color);
        max-width: 100%;
        @extend %textEllipsis;
    }

    &__profile-element {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__profile-arrow {
        width: 1.5rem;
        height: 1.5rem;
        @extend %flexItemFixed;
        @extend %transBurgerBar;
    }

    &__profile-details[open] &__profile-arrow {
        transform: rotate(180deg);
    }

    &__profile-popover {
        z-index: 70;
        width: 29rem;
        padding: 1.2rem;
        gap: 1rem;
    }

    &__profile-card {
        @extend %flexItemCenter;
        gap: 1.2rem;
        padding: 1.2rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1px solid var(--border-color);
        border-radius: 1.4rem;

        &-avatar {
            @extend %inlineFlexCenter;
            @extend %flexItemFixed;
            width: 4.4rem;
            height: 4.4rem;
            border-radius: 1.3rem;
            background-color: var(--primary-color);
            color: #ffffff;
            font-size: 1.6rem;
            font-weight: 800;
        }

        &-info {
            @extend %flexColumn;
            gap: 0.2rem;
            min-width: 0;
        }

        &-name {
            font-size: 1.45rem;
            font-weight: 800;
            color: var(--text-color);
            @extend %textEllipsis;
        }

        &-email {
            font-size: 1.2rem;
            color: var(--text-muted);
            @extend %textEllipsis;
        }

        &-badge {
            @extend %pillBadge;
            width: fit-content;
            margin-top: 0.25rem;
            padding: 0.2rem 0.8rem;
            background-color: var(--body-bg);
            border: 1px solid var(--primary-color);
            font-size: 1.1rem;
            color: var(--primary-color);
        }
    }

    &__profile-menu {
        @extend %flexColumn;
        gap: 0.35rem;
    }

    &__profile-link {
        @extend %flexYCenterLeft;
        gap: 1rem;
        width: 100%;
        padding: 0.9rem 1.2rem;
        border-radius: 1.1rem;
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-color);
        @extend %transTheme;

        .icon,
        svg {
            width: 1.8rem;
            height: 1.8rem;
            @extend %flexItemFixed;
        }

        &:hover,
        &:focus-visible {
            background-color: var(--bg-surface);
            color: var(--primary-color);
        }
    }

    &__profile-foot {
        padding-top: 0.8rem;
        border-top: 1px dashed var(--border-color);
    }

    &__profile-logout {
        @extend %flexCenter;
        gap: 0.8rem;
        width: 100%;
        height: 4rem;
        border-radius: 1.2rem;
        background-color: rgba(239, 68, 68, 0.1);
        border: 1px solid rgba(239, 68, 68, 0.3);
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--color-danger);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--color-danger);
            border-color: var(--color-danger);
            color: #ffffff;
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
        border: 1px solid var(--border-color);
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
}

// Chống nhấp nháy FOUC trước khi JS gắn thuộc tính hidden:
body[data-page="signin"] {
    .header__auth-btn[data-auth-link="signin"] {
        display: none;
    }

    .header__auth-register[data-auth-link="signup"] {
        display: inline-flex;
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: #ffffff;

        &:hover {
            background-color: var(--primary-hover);
            border-color: var(--primary-hover);
            color: #ffffff;
        }
    }
}

body[data-page="signup"] {
    .header__auth-register[data-auth-link="signup"] {
        display: none;
    }
}

// ==========================================================================
// ĐỒNG BỘ MÀU SẮC & MICRO-ANIMATION ICON HEADER
// ==========================================================================
.header {
    // Nút Đổi Âm/Dương: icon sparkle đồng bộ màu bản mệnh & lấp lánh khi hover
    &__widget-icon {
        filter: var(--zodiac-filter);
        transition:
            transform 0.25s ease,
            filter 0.25s ease;
    }

    &__widget-btn:hover &__widget-icon,
    &__widget-btn:focus-visible &__widget-icon {
        animation: detailIconTwinkle 0.85s ease-in-out;
    }

    // Các nút tiện ích trung tính: giữ màu chữ thường, chỉ lên màu bản mệnh khi hover / mở dropdown
    &__lang-summary:hover &__lang-icon,
    &__lang-details[open] &__lang-icon,
    &__theme-summary:hover &__theme-icon,
    &__theme-details[open] &__theme-icon {
        filter: var(--zodiac-filter);
    }

    // Chuông thông báo rung nhẹ đồng bộ khi rê chuột
    &__notif-summary:hover &__notif-icon,
    &__notif-summary:focus-visible &__notif-icon {
        @extend %animFestivalBell;
    }
}

#header-weather-refresh-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    transition:
        opacity 0.2s ease,
        color 0.2s ease;

    &.is-loading {
        opacity: 0.75;
        cursor: wait;
    }

    &.is-done {
        color: #16a34a;
    }

    &.is-error {
        opacity: 0.85;
    }
}

.header__weather-ico {
    display: inline-block;
    flex-shrink: 0;
    width: 1.4rem;
    height: 1.4rem;
    background-color: currentColor;
    mask-repeat: no-repeat;
    mask-position: center;
    mask-size: contain;
    -webkit-mask-repeat: no-repeat;
    -webkit-mask-position: center;
    -webkit-mask-size: contain;

    &--refresh {
        mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 12a9 9 0 1 1-2.64-6.36'/%3E%3Cpolyline points='21 3 21 9 15 9'/%3E%3C/svg%3E");
        -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 12a9 9 0 1 1-2.64-6.36'/%3E%3Cpolyline points='21 3 21 9 15 9'/%3E%3C/svg%3E");
    }

    &--check {
        mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='20 6 9 17 4 12'/%3E%3C/svg%3E");
        -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='20 6 9 17 4 12'/%3E%3C/svg%3E");
    }

    &.is-spinning {
        animation: header-wx-spin 0.75s linear infinite;
    }
}

@keyframes header-wx-spin {
    to {
        transform: rotate(360deg);
    }
}

@media (prefers-reduced-motion: reduce) {
    .header__weather-ico.is-spinning {
        animation: none;
    }
}
```

## lunar-engine.js

```js
// assets/js/lunar-engine.js
// Lõi tính toán dùng chung (Service Layer): Đổi Âm <-> Dương 2 chiều, Can Chi, Nạp Âm,
// 24 Tiết Khí theo kinh độ Mặt Trời, 12 Trực theo tháng Tiết khí, 12 Sao Hoàng/Hắc Đạo & Ngày lễ VN
(() => {
    const INT = (d) => Math.floor(d);
    const pad2 = (n) => String(n ?? 0).padStart(2, "0");
    const viWeekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
    const enWeekdayFormatter = new Intl.DateTimeFormat("en-US", { weekday: "long" });
    const enMonthFormatter = new Intl.DateTimeFormat("en-US", { month: "long" });

    const THIEN_CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    const DIA_CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
    const ZODIAC_FILES = [
        "mouse",
        "buffalo",
        "tiger",
        "cat",
        "dragon",
        "snake",
        "horse",
        "goat",
        "monkey",
        "rooster",
        "dog",
        "pig",
    ];

    const VI_TRADITIONAL_SOLAR_MONTHS = [
        "",
        "THÁNG MỘT",
        "THÁNG HAI",
        "THÁNG BA",
        "THÁNG TƯ",
        "THÁNG NĂM",
        "THÁNG SÁU",
        "THÁNG BẢY",
        "THÁNG TÁM",
        "THÁNG CHÍN",
        "THÁNG MƯỜI",
        "THÁNG MƯỜI MỘT",
        "THÁNG MƯỜI HAI",
    ];

    const VI_TRADITIONAL_LUNAR_MONTHS = [
        "",
        "THÁNG GIÊNG",
        "THÁNG HAI",
        "THÁNG BA",
        "THÁNG TƯ",
        "THÁNG NĂM",
        "THÁNG SÁU",
        "THÁNG BẢY",
        "THÁNG TÁM",
        "THÁNG CHÍN",
        "THÁNG MƯỜI",
        "THÁNG MƯỜI MỘT",
        "THÁNG CHẠP",
    ];

    // 24 Tiết khí theo mốc 15° kinh độ Mặt Trời (từ 0° Xuân Phân -> 345° Kinh Trập)
    const SOLAR_TERM_NAMES_BY_DEG = [
        "Xuân Phân",
        "Thanh Minh",
        "Cốc Vũ",
        "Lập Hạ",
        "Tiểu Mãn",
        "Mang Chủng",
        "Hạ Chí",
        "Tiểu Thử",
        "Đại Thử",
        "Lập Thu",
        "Xử Thử",
        "Bạch Lộ",
        "Thu Phân",
        "Hàn Lộ",
        "Sương Giáng",
        "Lập Đông",
        "Tiểu Tuyết",
        "Đại Tuyết",
        "Đông Chí",
        "Tiểu Hàn",
        "Đại Hàn",
        "Lập Xuân",
        "Vũ Thủy",
        "Kinh Trập",
    ];

    // 12 Thần Sát trực nhật chuẩn Lịch Vạn Niên (6 Hoàng Đạo / 6 Hắc Đạo)
    const HOANG_DAO_STARS = [
        { name: "Thanh Long", status: "good" },
        { name: "Minh Đường", status: "good" },
        { name: "Thiên Hình", status: "bad" },
        { name: "Chu Tước", status: "bad" },
        { name: "Kim Quỹ", status: "good" },
        { name: "Bảo Quang", status: "good" },
        { name: "Bạch Hổ", status: "bad" },
        { name: "Ngọc Đường", status: "good" },
        { name: "Thiên Lao", status: "bad" },
        { name: "Huyền Vũ", status: "bad" },
        { name: "Tư Mệnh", status: "good" },
        { name: "Câu Trần", status: "bad" },
    ];

    const HOUR_SLOTS = [
        { index: 0, key: "ty", vn: "Tý", range: "23:00 - 01:00", shortRange: "Tý (23-1)", icon: "mouse.svg" },
        { index: 1, key: "suu", vn: "Sửu", range: "01:00 - 03:00", shortRange: "Sửu (1-3)", icon: "buffalo.svg" },
        { index: 2, key: "dan", vn: "Dần", range: "03:00 - 05:00", shortRange: "Dần (3-5)", icon: "tiger.svg" },
        { index: 3, key: "mao", vn: "Mão", range: "05:00 - 07:00", shortRange: "Mão (5-7)", icon: "cat.svg" },
        { index: 4, key: "thin", vn: "Thìn", range: "07:00 - 09:00", shortRange: "Thìn (7-9)", icon: "dragon.svg" },
        { index: 5, key: "ty_snake", vn: "Tỵ", range: "09:00 - 11:00", shortRange: "Tỵ (9-11)", icon: "snake.svg" },
        { index: 6, key: "ngo", vn: "Ngọ", range: "11:00 - 13:00", shortRange: "Ngọ (11-13)", icon: "horse.svg" },
        { index: 7, key: "mui", vn: "Mùi", range: "13:00 - 15:00", shortRange: "Mùi (13-15)", icon: "goat.svg" },
        { index: 8, key: "than", vn: "Thân", range: "15:00 - 17:00", shortRange: "Thân (15-17)", icon: "monkey.svg" },
        { index: 9, key: "dau", vn: "Dậu", range: "17:00 - 19:00", shortRange: "Dậu (17-19)", icon: "rooster.svg" },
        { index: 10, key: "tuat", vn: "Tuất", range: "19:00 - 21:00", shortRange: "Tuất (19-21)", icon: "dog.svg" },
        { index: 11, key: "hoi", vn: "Hợi", range: "21:00 - 23:00", shortRange: "Hợi (21-23)", icon: "pig.svg" },
    ];

    const GOOD_HOUR_INDICES = {
        0: [0, 1, 3, 6, 8, 9],
        6: [0, 1, 3, 6, 8, 9],
        1: [2, 3, 5, 8, 10, 11],
        7: [2, 3, 5, 8, 10, 11],
        2: [0, 1, 4, 5, 7, 10],
        8: [0, 1, 4, 5, 7, 10],
        3: [0, 2, 3, 6, 7, 9],
        9: [0, 2, 3, 6, 7, 9],
        4: [2, 4, 5, 8, 9, 11],
        10: [2, 4, 5, 8, 9, 11],
        5: [1, 4, 6, 7, 10, 11],
        11: [1, 4, 6, 7, 10, 11],
    };

    const NAP_AM_LIST = [
        "Hải Trung Kim",
        "Lư Trung Hỏa",
        "Đại Lâm Mộc",
        "Lộ Bàng Thổ",
        "Kiếm Phong Kim",
        "Sơn Đầu Hỏa",
        "Giản Hạ Thủy",
        "Thành Đầu Thổ",
        "Bạch Lạp Kim",
        "Dương Liễu Mộc",
        "Tuyền Trung Thủy",
        "Ốc Thượng Thổ",
        "Tích Lịch Hỏa",
        "Tùng Bách Mộc",
        "Trường Lưu Thủy",
        "Sa Trung Kim",
        "Sơn Hạ Hỏa",
        "Bình Địa Mộc",
        "Bích Thượng Thổ",
        "Kim Bạch Kim",
        "Phú Đăng Hỏa",
        "Thiên Hà Thủy",
        "Đại Trạch Thổ",
        "Thoa Xuyến Kim",
        "Tang Đố Mộc",
        "Đại Khê Thủy",
        "Sa Trung Thổ",
        "Thiên Thượng Hỏa",
        "Thạch Lựu Mộc",
        "Đại Hải Thủy",
    ];

    const TRUC_LIST = [
        {
            name: "Kiến",
            short: "Tốt xuất hành, khai trương",
            desc: "Tốt cho xuất hành, khai trương, giá thú; kỵ động thổ, đào đất.",
        },
        {
            name: "Trừ",
            short: "Tốt cầu an, giải trừ xấu",
            desc: "Tốt cho cầu an, dọn dẹp, giải trừ điều xấu, khám chữa bệnh.",
        },
        {
            name: "Mãn",
            short: "Tốt cầu tài, khai trương",
            desc: "Tốt cho tế tự, cầu tài, khai trương, xuất hành, sửa kho.",
        },
        {
            name: "Bình",
            short: "Tốt tu tạo, nhập trạch",
            desc: "Tốt cho tu tạo, sửa chữa, nhập trạch, cưới gả, giao dịch.",
        },
        {
            name: "Định",
            short: "Tốt ký kết, cầu danh",
            desc: "Tốt cho ký kết, thương lượng, cầu danh, nhập học, làm chuồng trại.",
        },
        {
            name: "Chấp",
            short: "Tốt xây dựng, tu bổ",
            desc: "Tốt cho xây dựng, tu bổ, tuyển dụng; kỵ xuất hành đi xa.",
        },
        {
            name: "Phá",
            short: "Hợp dỡ bỏ cũ, chữa bệnh",
            desc: "Chỉ hợp dỡ bỏ nhà cũ, chữa bệnh; kỵ khai trương, cưới hỏi.",
        },
        {
            name: "Nguy",
            short: "Nên cẩn trọng việc lớn",
            desc: "Xấu cho mọi việc lớn. Nên cẩn thận, đề phòng nguy hiểm, tai nạn.",
        },
        {
            name: "Thành",
            short: "Tốt khai trương, cưới gả",
            desc: "Tốt cho khai trương, nhập học, cưới gả, dọn nhà, xuất hành.",
        },
        {
            name: "Thu",
            short: "Tốt thu hoạch, tích trữ",
            desc: "Tốt cho thu hoạch, cất trữ, mua sắm tài sản; kỵ an táng.",
        },
        {
            name: "Khai",
            short: "Khởi đầu đại cát",
            desc: "Tốt cho khai trương, động thổ, cưới hỏi, xuất hành, nhậm chức.",
        },
        {
            name: "Bế",
            short: "Hợp tu dưỡng, bồi đắp",
            desc: "Hợp đắp đê, lấp lỗ, tu dưỡng; kỵ khai trương, xuất hành, động thổ.",
        },
    ];

    // Chuẩn Tam Hợp + Lục Hợp (good) và Lục Xung + Lục Hại + Tương Phá đã loại trừ cặp Lục Hợp (bad)
    const AGE_HARMONY_MAP = {
        0: { good: "Thân, Thìn, Sửu", bad: "Ngọ, Mùi, Dậu" },
        1: { good: "Tỵ, Dậu, Tý", bad: "Mùi, Ngọ, Thìn" },
        2: { good: "Ngọ, Tuất, Hợi", bad: "Thân, Tỵ" },
        3: { good: "Mùi, Hợi, Tuất", bad: "Dậu, Thìn, Ngọ" },
        4: { good: "Tý, Thân, Dậu", bad: "Tuất, Mão, Sửu" },
        5: { good: "Sửu, Dậu, Thân", bad: "Hợi, Dần" },
        6: { good: "Dần, Tuất, Mùi", bad: "Tý, Sửu, Mão" },
        7: { good: "Mão, Hợi, Ngọ", bad: "Sửu, Tý, Tuất" },
        8: { good: "Tý, Thìn, Tỵ", bad: "Dần, Hợi" },
        9: { good: "Sửu, Tỵ, Thìn", bad: "Mão, Tuất, Tý" },
        10: { good: "Dần, Ngọ, Mão", bad: "Thìn, Dậu, Mùi" },
        11: { good: "Mão, Mùi, Dần", bad: "Tỵ, Thân" },
    };

    const SOLAR_HOLIDAYS = {
        "1/1": "Tết DL",
        "14/2": "Valentine",
        "8/3": "Quốc tế PN",
        "30/4": "Giải phóng",
        "1/5": "Quốc tế LĐ",
        "1/6": "Thiếu nhi",
        "2/9": "Quốc khánh",
        "20/10": "PN Việt Nam",
        "20/11": "20/11",
        "22/12": "QĐND VN",
        "24/12": "Giáng sinh",
    };

    const LUNAR_HOLIDAYS = {
        "1/1": "Tết Nguyên Đán",
        "2/1": "Mùng 2 Tết",
        "3/1": "Mùng 3 Tết",
        "15/1": "Rằm Tháng Giêng",
        "3/3": "Tết Hàn Thực",
        "10/3": "Giỗ Tổ Hùng Vương",
        "15/4": "Lễ Phật Đản",
        "5/5": "Tết Đoan Ngọ",
        "15/7": "Lễ Vu Lan",
        "15/8": "Tết Trung Thu",
        "23/12": "Ông Công Ông Táo",
    };

    const jdFromDate = (dd, mm, yy) => {
        const a = INT((14 - mm) / 12);
        const y = yy + 4800 - a;
        const m = mm + 12 * a - 3;
        let jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
        if (jd < 2299161) {
            jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
        }
        return jd;
    };

    const jdToDate = (jd) => {
        let a, b, c;
        if (jd > 2299160) {
            a = jd + 32044;
            b = INT((4 * a + 3) / 146097);
            c = a - INT((b * 146097) / 4);
        } else {
            b = 0;
            c = jd + 32082;
        }
        const d = INT((4 * c + 3) / 1461);
        const e = c - INT((1461 * d) / 4);
        const m = INT((5 * e + 2) / 153);
        const day = e - INT((153 * m + 2) / 5) + 1;
        const month = m + 3 - 12 * INT(m / 10);
        const year = b * 100 + d - 4800 + INT(m / 10);
        return { sDay: day, sMonth: month, sYear: year };
    };

    const getNewMoonDay = (k, timeZone = 7) => {
        const T = k / 1236.85;
        const T2 = T * T;
        const T3 = T2 * T;
        const dr = Math.PI / 180;
        let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
        Jd1 = Jd1 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
        const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
        const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
        const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
        let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
        C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
        C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
        C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
        C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
        C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
        C1 = C1 + 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
        let deltat;
        if (T < -11) {
            deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
        } else {
            deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
        }
        const JdNew = Jd1 + C1 - deltat;
        return INT(JdNew + 0.5 + timeZone / 24);
    };

    // Kinh độ Mặt Trời theo độ [0, 360) tại thời điểm jd (Julian Day thực)
    const getSunLongitudeDegAtJd = (jdReal) => {
        const T = (jdReal - 2451545.0) / 36525.0;
        const T2 = T * T;
        const dr = Math.PI / 180;
        const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
        const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
        let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
        DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M);
        let L = (L0 + DL) % 360;
        if (L < 0) L += 360;
        return L;
    };

    const getSunLongitude = (jdn, timeZone = 7) => {
        const deg = getSunLongitudeDegAtJd(jdn - 0.5 - timeZone / 24);
        return INT(deg / 30);
    };

    // Tính tiết khí & Chi tháng tiết khí chính xác cho ngày Dương (kiểm tại cuối ngày 23:59 UTC+7)
    const getSolarTermInfo = (dd, mm, yy, timeZone = 7) => {
        const jd = jdFromDate(dd, mm, yy);
        const deg = getSunLongitudeDegAtJd(jd + 0.5 - timeZone / 24);
        const degIdx = INT(deg / 15) % 24;
        const name = SOLAR_TERM_NAMES_BY_DEG[degIdx] || "Đông Chí";
        // Lập Xuân (315°) -> tháng Dần (2), Kinh Trập (345°) -> Mão (3)...
        const monthTermChiIdx = (INT(((deg + 45) % 360) / 30) + 2) % 12;
        return { name, deg, degIdx, monthTermChiIdx };
    };

    // Tính bảng ngày bắt đầu & kết thúc chính xác của 24 Tiết Khí cho một năm Dương lịch bất kỳ (có cache)
    const solarTermYearCache = new Map();
    const getSolarTermDatesForYear = (year, timeZone = 7) => {
        const safeYear = Number(year) || new Date().getFullYear();
        if (solarTermYearCache.has(safeYear)) return solarTermYearCache.get(safeYear);

        const startByName = new Map();
        const prevJd = jdFromDate(31, 12, safeYear - 1);
        let prevIdx = INT(getSunLongitudeDegAtJd(prevJd + 0.5 - timeZone / 24) / 15) % 24;
        const firstJd = jdFromDate(1, 1, safeYear);
        const lastJd = jdFromDate(31, 12, safeYear);

        for (let jd = firstJd; jd <= lastJd; jd++) {
            const idx = INT(getSunLongitudeDegAtJd(jd + 0.5 - timeZone / 24) / 15) % 24;
            if (idx !== prevIdx) {
                const { sDay, sMonth, sYear } = jdToDate(jd);
                startByName.set(SOLAR_TERM_NAMES_BY_DEG[idx], { d: sDay, m: sMonth, y: sYear, jd });
                prevIdx = idx;
            }
        }

        // Tính ngày bắt đầu Tiểu Hàn năm sau để đóng chính xác ngày kết thúc của Đông Chí
        const nextJanFirstJd = jdFromDate(1, 1, safeYear + 1);
        let nextTieuHanJd = nextJanFirstJd + 4;
        let prevNextIdx = INT(getSunLongitudeDegAtJd(lastJd + 0.5 - timeZone / 24) / 15) % 24;
        for (let jd = nextJanFirstJd; jd <= nextJanFirstJd + 12; jd++) {
            const idx = INT(getSunLongitudeDegAtJd(jd + 0.5 - timeZone / 24) / 15) % 24;
            if (idx !== prevNextIdx && SOLAR_TERM_NAMES_BY_DEG[idx] === "Tiểu Hàn") {
                nextTieuHanJd = jd;
                break;
            }
            prevNextIdx = idx;
        }

        const ordered = Array.from(startByName.entries())
            .map(([name, info]) => ({ name, ...info }))
            .sort((a, b) => a.jd - b.jd);

        const result = {};
        ordered.forEach((item, i) => {
            const nextJd = i + 1 < ordered.length ? ordered[i + 1].jd : nextTieuHanJd;
            const endDate = jdToDate(nextJd - 1);
            result[item.name] = {
                d1: item.d,
                m1: item.m,
                y1: item.y,
                d2: endDate.sDay,
                m2: endDate.sMonth,
                y2: endDate.sYear,
                startStr: `${pad2(item.d)}/${pad2(item.m)}/${item.y}`,
                endStr: `${pad2(endDate.sDay)}/${pad2(endDate.sMonth)}/${endDate.sYear}`,
            };
        });

        solarTermYearCache.set(safeYear, result);
        return result;
    };

    const getLunarMonth11 = (yy, timeZone = 7) => {
        const off = jdFromDate(31, 12, yy) - 2415021;
        const k = INT(off / 29.530588853);
        let nm = getNewMoonDay(k, timeZone);
        const sunLong = getSunLongitude(nm, timeZone);
        if (sunLong >= 9) {
            nm = getNewMoonDay(k - 1, timeZone);
        }
        return nm;
    };

    const getLeapMonthOffset = (a11, timeZone = 7) => {
        const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
        let last = 0;
        let i = 1;
        let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
        do {
            last = arc;
            i++;
            arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
        } while (arc !== last && i < 14);
        return i - 1;
    };

    const convertSolar2Lunar = (dd, mm, yy, timeZone = 7) => {
        const dayNumber = jdFromDate(dd, mm, yy);
        const k = INT((dayNumber - 2415021.076998695) / 29.530588853);
        let monthStart = getNewMoonDay(k + 1, timeZone);
        if (monthStart > dayNumber) {
            monthStart = getNewMoonDay(k, timeZone);
        }
        let nextMonthStart = getNewMoonDay(k + 1, timeZone);
        if (nextMonthStart <= monthStart) {
            nextMonthStart = getNewMoonDay(k + 2, timeZone);
        }
        const isFullMonth = nextMonthStart - monthStart === 30;

        let a11 = getLunarMonth11(yy, timeZone);
        let b11 = a11;
        let lunarYear;
        if (a11 >= monthStart) {
            lunarYear = yy;
            a11 = getLunarMonth11(yy - 1, timeZone);
        } else {
            lunarYear = yy + 1;
            b11 = getLunarMonth11(yy + 1, timeZone);
        }
        const lunarDay = dayNumber - monthStart + 1;
        const diff = INT((monthStart - a11) / 29);
        let lunarLeap = 0;
        let lunarMonth = diff + 11;
        if (b11 - a11 > 365) {
            const leapMonthDiff = getLeapMonthOffset(a11, timeZone);
            if (diff >= leapMonthDiff) {
                lunarMonth = diff + 10;
                if (diff === leapMonthDiff) {
                    lunarLeap = 1;
                }
            }
        }
        if (lunarMonth > 12) {
            lunarMonth = lunarMonth - 12;
        }
        if (lunarMonth >= 11 && diff < 4) {
            lunarYear -= 1;
        }
        return { lunarDay, lunarMonth, lunarYear, lunarLeap, isFullMonth, jd: dayNumber };
    };

    const convertLunar2Solar = (lunarDay, lunarMonth, lunarYear, lunarLeap = 0, timeZone = 7) => {
        let a11, b11;
        if (lunarMonth < 11) {
            a11 = getLunarMonth11(lunarYear - 1, timeZone);
            b11 = getLunarMonth11(lunarYear, timeZone);
        } else {
            a11 = getLunarMonth11(lunarYear, timeZone);
            b11 = getLunarMonth11(lunarYear + 1, timeZone);
        }
        const k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853);
        let off = lunarMonth - 11;
        if (off < 0) off += 12;
        if (b11 - a11 > 365) {
            const leapOff = getLeapMonthOffset(a11, timeZone);
            let leapMonth = leapOff - 2;
            // Sửa lỗi biên: leapOff === 2 ứng với tháng Chạp (tháng 12) nhuận
            if (leapMonth <= 0) leapMonth += 12;
            if (lunarLeap !== 0 && lunarMonth !== leapMonth) {
                return { sDay: 0, sMonth: 0, sYear: 0 };
            } else if (lunarLeap !== 0 || off >= leapOff) {
                off += 1;
            }
        } else if (lunarLeap !== 0) {
            return { sDay: 0, sMonth: 0, sYear: 0 };
        }
        const monthStart = getNewMoonDay(k + off, timeZone);
        return jdToDate(monthStart + lunarDay - 1);
    };

    const getNapAm = (stemIdx, branchIdx) => {
        const idx = (((6 * stemIdx - 5 * branchIdx) % 60) + 60) % 60;
        return NAP_AM_LIST[Math.floor(idx / 2)] || "Bạch Lạp Kim";
    };

    const resolveElementInfo = (napAmStr) => {
        const text = String(napAmStr || "").trim();
        if (text.endsWith("Kim")) return { key: "metal", name: "Kim", icon: "metal.svg", label: "Hành Kim • Kim khí" };
        if (text.endsWith("Mộc"))
            return { key: "wood", name: "Mộc", icon: "wood.svg", label: "Hành Mộc • Sinh trưởng" };
        if (text.endsWith("Thủy"))
            return { key: "water", name: "Thủy", icon: "water.svg", label: "Hành Thủy • Linh hoạt" };
        if (text.endsWith("Hỏa"))
            return { key: "fire", name: "Hỏa", icon: "fire.svg", label: "Hành Hỏa • Nhiệt huyết" };
        return { key: "earth", name: "Thổ", icon: "earth.svg", label: "Hành Thổ • Vững chãi" };
    };

    const LUC_DIEU_6 = [
        {
            name: "Đại An",
            isGood: true,
            bonus: 14,
            desc: "Mọi việc đều tốt lành, cầu tài đi hướng Tây Nam, nhà cửa yên lành.",
        },
        {
            name: "Lưu Niên",
            isGood: false,
            bonus: -8,
            desc: "Mưu sự khó thành, cầu lộc chưa thông, cần đề phòng khẩu thiệt.",
        },
        { name: "Tốc Hỷ", isGood: true, bonus: 12, desc: "Tin vui đến nhanh, mưu sự đại cát, tốt nhất vào buổi sáng." },
        {
            name: "Xích Khẩu",
            isGood: false,
            bonus: -10,
            desc: "Dễ xảy ra bất hòa, tranh cãi; nên cẩn trọng lời ăn tiếng nói.",
        },
        {
            name: "Tiểu Cát",
            isGood: true,
            bonus: 10,
            desc: "Cát lành, hòa hợp, mưu sự suôn sẻ và dễ gặp quý nhân phù trợ.",
        },
        {
            name: "Không Vong",
            isGood: false,
            bonus: -12,
            desc: "Cầu tài không lợi, mưu sự dễ trắc trở, không nên tiến hành việc lớn.",
        },
    ];

    const HY_THAN_BY_STEM = [
        "Đông Bắc",
        "Tây Bắc",
        "Tây Nam",
        "Chính Nam",
        "Đông Nam",
        "Đông Bắc",
        "Tây Bắc",
        "Tây Nam",
        "Chính Nam",
        "Đông Nam",
    ];
    const TAI_THAN_BY_STEM = [
        "Đông Nam",
        "Đông Nam",
        "Chính Đông",
        "Chính Đông",
        "Chính Bắc",
        "Chính Nam",
        "Tây Nam",
        "Tây Nam",
        "Chính Tây",
        "Tây Bắc",
    ];

    const getBranchIndexFromHour = (hour24 = 0) => {
        const h = Number(hour24) % 24;
        if (h === 23 || h === 0) return 0;
        return Math.floor((h + 1) / 2);
    };

    // Tính đủ 6 Ngày Hoàng Đạo / 6 Ngày Hắc Đạo kèm tên 12 sao trực nhật
    const getDayAuspiciousInfo = (lunarMonth, dayChiIndex) => {
        const startChi = ((lunarMonth - 1) * 2) % 12;
        const offset = (dayChiIndex - startChi + 12) % 12;
        const star = HOANG_DAO_STARS[offset] || HOANG_DAO_STARS[0];
        const typeLabel = star.status === "good" ? "Hoàng Đạo" : "Hắc Đạo";
        return {
            status: star.status,
            starName: star.name,
            fullLabel: `${star.name} ${typeLabel}`,
            shortLabel: `Ngày ${typeLabel}`,
        };
    };

    const getHolidayBadge = (sDay, sMonth, lDay, lMonth, lLeap) => {
        const solarKey = `${sDay}/${sMonth}`;
        const lunarKey = `${lDay}/${lMonth}`;

        if (SOLAR_HOLIDAYS[solarKey]) return { badgeText: SOLAR_HOLIDAYS[solarKey], isHoliday: true };
        if (!lLeap && LUNAR_HOLIDAYS[lunarKey]) return { badgeText: LUNAR_HOLIDAYS[lunarKey], isHoliday: true };
        if (lDay === 1) return { badgeText: "Mùng 1", isHoliday: true };
        if (lDay === 15) return { badgeText: "Rằm", isHoliday: true };
        return { badgeText: "", isHoliday: false };
    };

    // Helper: Tìm ngày Mùng 1 Tết Nguyên Đán kế tiếp tính từ mốc fromDate
    const getNextTetDate = (fromDate = new Date()) => {
        const ref = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
        for (let y = ref.getFullYear(); y <= ref.getFullYear() + 2; y++) {
            const tet = convertLunar2Solar(1, 1, y, 0);
            if (!tet || !tet.sDay) continue;
            const tetDate = new Date(tet.sYear, tet.sMonth - 1, tet.sDay);
            if (tetDate > ref) {
                return { day: tet.sDay, month: tet.sMonth, year: tet.sYear, lunarYear: y };
            }
        }
        return { day: 6, month: 2, year: 2027, lunarYear: 2027 };
    };

    // Helper: Bảng ngày nghỉ lễ Quốc gia VN theo năm Dương lịch (Bộ luật Lao động — có cache)
    const vnHolidayYearCache = new Map();
    const getVietnamPublicHolidays = (solarYear) => {
        const y = Number(solarYear) || new Date().getFullYear();
        if (vnHolidayYearCache.has(y)) return vnHolidayYearCache.get(y);

        const map = new Map();
        const addDate = (dateObj, label) => {
            if (dateObj.getFullYear() !== y) return;
            const iso = `${dateObj.getFullYear()}-${pad2(dateObj.getMonth() + 1)}-${pad2(dateObj.getDate())}`;
            if (!map.has(iso)) map.set(iso, label);
        };

        // 1. Các ngày lễ cố định Dương lịch
        addDate(new Date(y, 0, 1), "Tết Dương lịch (01/01)");
        addDate(new Date(y, 3, 30), "Giải phóng miền Nam (30/04)");
        addDate(new Date(y, 4, 1), "Quốc tế Lao động (01/05)");
        addDate(new Date(y, 8, 2), "Quốc khánh (02/09)");

        // 2. Tết Âm lịch (5 ngày tiêu chuẩn: Giao thừa + Mùng 1 -> Mùng 4) & Giỗ Tổ Hùng Vương (10/3 ÂL)
        for (const ly of [y, y + 1]) {
            const tet1 = convertLunar2Solar(1, 1, ly, 0);
            if (tet1 && tet1.sDay) {
                const base = new Date(tet1.sYear, tet1.sMonth - 1, tet1.sDay);
                const offsets = [
                    { d: -1, label: "Giao thừa (Tất niên Âm lịch)" },
                    { d: 0, label: "Mùng 1 Tết Nguyên Đán" },
                    { d: 1, label: "Mùng 2 Tết Nguyên Đán" },
                    { d: 2, label: "Mùng 3 Tết Nguyên Đán" },
                    { d: 3, label: "Mùng 4 Tết Nguyên Đán" },
                ];
                offsets.forEach(({ d, label }) => {
                    const dt = new Date(base.getFullYear(), base.getMonth(), base.getDate() + d);
                    addDate(dt, label);
                });
            }

            const hungVuong = convertLunar2Solar(10, 3, ly, 0);
            if (hungVuong && hungVuong.sDay) {
                addDate(new Date(hungVuong.sYear, hungVuong.sMonth - 1, hungVuong.sDay), "Giỗ Tổ Hùng Vương (10/3 ÂL)");
            }
        }

        vnHolidayYearCache.set(y, map);
        return map;
    };

    const getFullDayInfo = (sDay, sMonth, sYear, sHour = new Date().getHours()) => {
        const lunar = convertSolar2Lunar(sDay, sMonth, sYear);
        const { lunarDay, lunarMonth, lunarYear, lunarLeap, isFullMonth, jd } = lunar;

        const yearCanIdx = (lunarYear + 6) % 10;
        const yearChiIdx = (lunarYear + 8) % 12;
        const monthCanIdx = ((yearCanIdx % 5) * 2 + lunarMonth + 1) % 10;
        const monthChiIdx = (lunarMonth + 1) % 12;
        const dayCanIdx = (jd + 9) % 10;
        const dayChiIdx = (jd + 1) % 12;
        const ratHourStemIdx = ((dayCanIdx % 5) * 2) % 10;
        const currentBranchIdx = getBranchIndexFromHour(sHour);

        const yearCanChi = `${THIEN_CAN[yearCanIdx]} ${DIA_CHI[yearChiIdx]}`;
        const monthCanChi = `${THIEN_CAN[monthCanIdx]} ${DIA_CHI[monthChiIdx]}`;
        const dayCanChi = `${THIEN_CAN[dayCanIdx]} ${DIA_CHI[dayChiIdx]}`;
        const yearNapAm = getNapAm(yearCanIdx, yearChiIdx);
        const monthNapAm = getNapAm(monthCanIdx, monthChiIdx);
        const dayNapAm = getNapAm(dayCanIdx, dayChiIdx);

        const dateObj = new Date(sYear, sMonth - 1, sDay);
        const bilingualWeekday = `${viWeekdayFormatter.format(dateObj).toUpperCase()} • ${enWeekdayFormatter.format(dateObj).toUpperCase()}`;
        const solarMonthEnLabel = enMonthFormatter.format(new Date(sYear, sMonth - 1, 1));
        const solarMonthVnLabel = VI_TRADITIONAL_SOLAR_MONTHS[sMonth] || `THÁNG ${sMonth}`;

        const baseLunarMonthName = VI_TRADITIONAL_LUNAR_MONTHS[lunarMonth] || `THÁNG ${lunarMonth}`;
        const lunarMonthFullLabel = `${baseLunarMonthName}${lunarLeap ? " NHUẬN" : ""}${isFullMonth ? " (Đ)" : " (T)"}`;

        const auspiciousInfo = getDayAuspiciousInfo(lunarMonth, dayChiIdx);
        const fortuneStatus = auspiciousInfo.status;
        const holidayInfo = getHolidayBadge(sDay, sMonth, lunarDay, lunarMonth, lunarLeap);

        // Tiết khí & 12 Trực tính chính xác theo kinh độ Mặt Trời thiên văn
        const termInfo = getSolarTermInfo(sDay, sMonth, sYear);
        const solarTerm = termInfo.name;
        const trucObj = TRUC_LIST[(dayChiIdx - termInfo.monthTermChiIdx + 12) % 12] || TRUC_LIST[0];

        const ageHarmony = AGE_HARMONY_MAP[dayChiIdx] || AGE_HARMONY_MAP[0];
        const goodIndices = GOOD_HOUR_INDICES[dayChiIdx] || [0, 1, 3, 6, 8, 9];
        const dayLucDieuIdx = (lunarMonth + lunarDay - 2) % 6;

        const goodHoursShort = [];
        const badHoursShort = [];
        const goodHourCards = [];
        const hours12 = [];

        HOUR_SLOTS.forEach((slot, idx) => {
            const hStemIdx = (ratHourStemIdx + idx) % 10;
            const canchi = `${THIEN_CAN[hStemIdx]} ${slot.vn}`;
            const hourCanChi = `Giờ ${canchi}`;
            const napAm = getNapAm(hStemIdx, idx);
            const elemObj = resolveElementInfo(napAm);
            const isGood = goodIndices.includes(idx);
            const lucDieuObj = LUC_DIEU_6[(dayLucDieuIdx + idx) % 6] || LUC_DIEU_6[0];
            const energyScore = Math.min(98, Math.max(42, (isGood ? 78 : 58) + lucDieuObj.bonus));

            if (isGood) {
                goodHoursShort.push(slot.shortRange);
                goodHourCards.push({
                    hourCanChi,
                    range: slot.range,
                    icon: slot.icon,
                });
            } else {
                badHoursShort.push(slot.shortRange);
            }

            hours12.push({
                ...slot,
                stemIdx: hStemIdx,
                canchi,
                hourCanChi,
                napAm,
                elementKey: elemObj.key,
                elementName: elemObj.name,
                elementIcon: elemObj.icon,
                isGood,
                lucDieuName: lucDieuObj.name,
                lucDieuGood: lucDieuObj.isGood,
                lucDieuDesc: lucDieuObj.desc,
                energyScore,
            });
        });

        return {
            sDay,
            sMonth,
            sYear,
            lunarDay,
            lunarMonth,
            lunarYear,
            lunarLeap,
            isFullMonth,
            jd,
            yearChiIdx,
            monthChiIdx,
            dayChiIdx,
            currentBranchIdx,
            yearCanChi,
            monthCanChi,
            dayCanChi,
            ratHourCanChi: `${THIEN_CAN[ratHourStemIdx]} Tý`,
            yearNapAm,
            monthNapAm,
            dayNapAm,
            elementInfo: resolveElementInfo(dayNapAm),
            zodiacFile: ZODIAC_FILES[dayChiIdx] || "mouse",
            monthZodiacFile: ZODIAC_FILES[monthChiIdx] || "dog",
            yearZodiacFile: ZODIAC_FILES[yearChiIdx] || "horse",
            directions: {
                hy: HY_THAN_BY_STEM[dayCanIdx] || "Tây Bắc",
                tai: TAI_THAN_BY_STEM[dayCanIdx] || "Đông Nam",
            },
            fortuneStatus,
            hoangDaoStar: auspiciousInfo.starName,
            fortuneLabel: auspiciousInfo.fullLabel,
            badgeText: holidayInfo.badgeText,
            isHoliday: holidayInfo.isHoliday,
            solarTerm,
            trucObj,
            ageHarmony,
            goodHoursStr: goodHoursShort.join(", "),
            badHoursStr: badHoursShort.join(", "),
            goodHourCards,
            hours12,
            bilingualWeekday,
            solarMonthVnLabel,
            solarMonthEnLabel,
            lunarMonthFullLabel,
        };
    };

    window.LunarEngine = {
        THIEN_CAN,
        DIA_CHI,
        ZODIAC_FILES,
        getBranchIndexFromHour,
        getSolarTermInfo,
        getSolarTermDatesForYear,
        getNextTetDate,
        getVietnamPublicHolidays,
        convertSolar2Lunar,
        convertLunar2Solar,
        getFullDayInfo,
    };
})();
```
