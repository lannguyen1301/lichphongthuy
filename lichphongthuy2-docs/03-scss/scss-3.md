## layout folder tổng 1345 dòng

### \_index.scss (3 dòng)

```scss
@forward "./header";
@forward "./footer";
@forward "./sidebar";
```

### \_header.scss (743 dòng)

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
```

### \_footer.scss (433 dòng)

```scss
// scss/layout/_footer.scss
@use "../abstracts" as abs;

.footer {
    margin-top: 0;
    padding-bottom: 4rem;
    color: var(--text-color);

    // ==========================================================================
    // TẦNG 1: THANH TIỆN ÍCH 12 CỘT (BẢN TIN + CHỌN NHANH 5 BẢN MỆNH)
    // ==========================================================================
    &__top-tier {
        display: grid;
        grid-template-columns: 1.15fr 1fr;
        gap: 2rem;
        margin-bottom: 2.4rem;

        @include abs.screen(lg) {
            grid-template-columns: 1fr;
            gap: 1.6rem;
        }
    }

    &__top-box {
        @extend %bentoCard;
        @extend %flexColumn;
        justify-content: space-between;
        gap: 1.4rem;
        padding: 2.4rem 2.8rem;

        @include abs.screen(md) {
            padding: 2rem;
            border-radius: 1.8rem;
        }
    }

    &__top-head {
        .footer__heading {
            margin-bottom: 0.4rem;
        }

        .footer__sub-desc {
            margin-bottom: 0;
        }
    }

    &__elements-list {
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 0.8rem;

        @include abs.screen(sm) {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }
    }

    &__element-dot {
        @extend %flexColumnCenterAll;
        gap: 0.55rem;
        min-height: 6.8rem;
        padding: 0.9rem 0.6rem;
        border-radius: 1.4rem;
        font-size: 1.3rem;
        font-weight: 700;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        color: var(--text-color);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            color: var(--primary-color);
            transform: translateY(-2px);
        }

        &.is-active,
        &[aria-pressed="true"] {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.6rem 1.4rem var(--shadow-color);

            .footer__element-icon {
                filter: brightness(0) invert(1);
            }
        }
    }

    &__element-icon {
        width: 2.2rem;
        height: 2.2rem;
        object-fit: contain;
        transition:
            filter 0.2s ease,
            transform 0.3s ease;
        @extend %flexItemFixed;
    }

    &__element-icon {
        width: 2.2rem;
        height: 2.2rem;
        object-fit: contain;
        filter: var(--icon-filter);
        transition: filter 0.2s ease;
        @extend %flexItemFixed;
    }

    // ==========================================================================
    // TẦNG 2: BENTO CHÍNH TỶ LỆ 4 - 8 (THƯƠNG HIỆU & SITEMAP 3 CỘT)
    // ==========================================================================
    &__bento-row {
        --grid-gutter-y: 2.4rem;
        align-items: stretch;
    }

    &__card {
        @extend %bentoCard;
        @extend %flexColumn;
        justify-content: space-between;
        height: 100%;
        padding: 2.8rem;

        @include abs.screen(md) {
            padding: 2rem;
            border-radius: 1.8rem;
        }

        &--brand {
            gap: 2rem;
        }

        &--links {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 2.4rem;
            align-content: start;

            @include abs.screen(md) {
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 2rem;
            }

            @include abs.screen(sm) {
                grid-template-columns: 1fr;
            }
        }
    }

    &__brand-top,
    &__brand-bottom {
        @extend %flexColumn;
        gap: 1.4rem;
    }

    &__logo-link {
        @extend %inlineFlexCenter;
        width: fit-content;
        gap: 1rem;
        font-size: 1.9rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__logo-img {
        height: 3.8rem;
        width: auto;
        @extend %imgResponsive;
    }

    &__desc,
    &__sub-desc {
        font-size: 1.4rem;
        line-height: 1.6;
        color: var(--text-muted);
    }

    &__converter-btn {
        width: 100%;
        height: 4.4rem;
        padding: 0 1.6rem;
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
    }

    &__contact {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
        font-style: normal;
        font-size: 1.3rem;
        color: var(--text-muted);
        padding-top: 1.4rem;
        border-top: 1px dashed var(--border-color);

        &-item {
            @extend %flexItemCenter;
            gap: 0.6rem;
        }

        &-icon {
            width: 1.7rem;
            height: 1.7rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
            @extend %flexItemFixed;
        }

        &-link {
            font-weight: 700;
            color: var(--primary-color);

            &:hover {
                text-decoration: underline;
            }
        }
    }

    &__social {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
        padding-top: 1.2rem;
        border-top: 1px dashed var(--border-color);

        &-label {
            font-size: 1.3rem;
            color: var(--text-muted);
        }

        &-list {
            @extend %flexItemCenter;
            gap: 0.8rem;
        }

        &-link {
            @extend %inlineFlexCenter;
            width: 3.6rem;
            height: 3.6rem;
            border-radius: 1rem;
            background-color: var(--bg-surface);
            border: 1px solid var(--border-color);
            color: var(--text-color);
            @extend %transInteractive;

            &:hover,
            &:focus-visible {
                background-color: var(--primary-color);
                border-color: var(--primary-color);
                color: #ffffff;
                transform: translateY(-2px);
            }
        }
    }

    // ==========================================================================
    // SITEMAP 3 CỘT & FORM EMAIL
    // ==========================================================================
    &__heading {
        font-size: 1.6rem;
        font-weight: 800;
        color: var(--text-color);
        margin-bottom: 1.4rem;
    }

    &__nav .footer__heading {
        position: relative;
        padding-bottom: 0.9rem;
        margin-bottom: 1.4rem;
        border-bottom: 1px dashed var(--border-color);

        &::after {
            content: "";
            position: absolute;
            left: 0;
            bottom: -1px;
            width: 3.2rem;
            height: 0.25rem;
            border-radius: 99.9rem;
            background-color: var(--primary-color);
        }
    }

    &__list {
        @extend %flexColumn;
        gap: 1.05rem;
    }

    &__link {
        display: inline-block;
        font-size: 1.4rem;
        font-weight: 500;
        color: var(--text-muted);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            color: var(--primary-color);
            transform: translateX(0.3rem);
        }
    }

    &__sr-only {
        @extend %srOnly;
    }

    &__input-group {
        @extend %flexItemCenter;
        gap: 0.8rem;
        padding: 0.5rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 1.4rem;
        @extend %transTheme;

        &:focus-within {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            box-shadow: 0 0 0 3px var(--primary-soft-bg);
        }

        @include abs.screen(sm) {
            flex-direction: column;
            align-items: stretch;
            padding: 0.8rem;
        }
    }

    &__input {
        @extend %flexItemFluid;
        min-height: 3.8rem;
        padding: 0 1.2rem;
        font-size: 1.4rem;
        font-weight: 600;
        color: var(--text-color);
    }

    &__submit-btn {
        height: 4rem;
        padding: 0 2rem;
        background-color: var(--primary-color);
        color: #ffffff;
        border-radius: 1.1rem;
        font-size: 1.4rem;
        font-weight: 700;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-hover);
            transform: translateY(-1px);
        }
    }

    &__feedback {
        margin-top: 0.8rem;
        font-size: 1.3rem;
        font-weight: 700;

        &--success {
            color: var(--color-success);
        }

        &--error {
            color: var(--color-danger);
        }
    }

    // ==========================================================================
    // THANH BENTO BAR DƯỚI CÙNG
    // ==========================================================================
    &__bottom-bar {
        @extend %bentoCard;
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.6rem;
        margin-top: 2.4rem;
        padding: 1.6rem 2.4rem;
        border-radius: 2rem;

        @include abs.screen(sm) {
            padding: 1.4rem 1.6rem;
            border-radius: 1.6rem;
        }
    }

    &__copyright {
        font-size: 1.3rem;
        line-height: 1.5;
        color: var(--text-muted);
    }

    &__top-btn {
        @extend %inlineFlexCenter;
        gap: 0.6rem;
        padding: 0.8rem 1.4rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-2px);
        }
    }
}
```

### \_sidebar.scss (145 dòng)

```scss
// scss/layout/_sidebar.scss
@use "../abstracts" as abs;

#sidebar-root {
    display: contents;
}

.sidebar {
    position: fixed;
    left: 2rem;
    top: 50%;
    transform: translateY(-50%);
    z-index: 40;
    padding: 1rem 0.8rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    border-radius: 2rem;
    box-shadow: 0 0.8rem 2.4rem var(--shadow-color);
    @extend %transSidebarDrawer;

    &__list {
        @extend %flexColumn;
        gap: 0.8rem;
    }

    &__link {
        position: relative;
        @extend %flexCenter;
        width: 4.6rem;
        height: 4.6rem;
        border-radius: 1.2rem;
        color: var(--text-muted);
        @extend %transTheme;

        &:hover,
        &:focus-visible {
            background-color: var(--bg-surface);
            color: var(--primary-color);
        }

        &--active {
            background-color: var(--bg-surface);
            color: var(--primary-color);
            box-shadow: inset 0 0 0 0.2rem var(--primary-color);
        }
    }

    &__tooltip {
        @extend %absCenterY;
        left: calc(100% + 1.4rem);
        transform: translate(-0.8rem, -50%);
        padding: 0.6rem 1.2rem;
        background-color: var(--tooltip-bg, var(--bg-surface));
        color: var(--tooltip-text, var(--text-color));
        border: 1.5px solid var(--tooltip-border, var(--primary-color));
        font-size: 1.3rem;
        font-weight: 700;
        border-radius: 1rem;
        @extend %textNoWrap;
        box-shadow: 0 0.6rem 1.6rem var(--shadow-color);
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        @extend %transTooltip;

        &::before {
            @extend %absPseudo;
            right: 100%;
            top: 50%;
            transform: translateY(-50%);
            border-width: 0.55rem;
            border-style: solid;
            border-color: transparent var(--tooltip-border, var(--primary-color)) transparent transparent;
        }
    }

    &__link:hover &__tooltip,
    &__link:focus-visible &__tooltip {
        opacity: 1;
        visibility: visible;
        transform: translate(0, -50%);
    }

    @include abs.screen(md) {
        top: calc(#{abs.$header-top-offset} + #{abs.$header-height-mobile} + 1.5rem);
        left: 1.6rem;
        bottom: 1.6rem;
        width: 26rem;
        transform: translateX(calc(-100% - 3rem));
        padding: 1.6rem;
        z-index: 55;
        overflow-y: auto;

        &.is-open {
            transform: translateX(0);
        }

        &__link {
            justify-content: flex-start;
            width: 100%;
            height: 4.8rem;
            padding: 0 1.6rem;
            gap: 1.4rem;
        }

        &__tooltip {
            position: static;
            transform: none;
            opacity: 1;
            visibility: visible;
            background-color: transparent;
            border: none;
            color: inherit;
            padding: 0;
            font-size: 1.5rem;
            box-shadow: none;
            pointer-events: auto;

            &::before {
                display: none;
            }
        }
    }
}

.sidebar-backdrop {
    @extend %fixedCover;
    @extend %transBackdrop;
    display: none;
    background-color: var(--overlay-bg);
    backdrop-filter: blur(2px);
    z-index: 45;
    opacity: 0;
    visibility: hidden;

    @include abs.screen(md) {
        display: block;

        &.is-active {
            opacity: 1;
            visibility: visible;
        }
    }
}
```
