# \_base.scss - \_ad-rails.scss - \_tts-reader.scss va site.webmanifest

## \_base.scss

```scss
/* ==========================================================================
   CSS CƠ SỞ (BASE CSS)
   Cấu trúc reset mặc định và định dạng nền tảng cho tài liệu.
   ========================================================================== */
@use "../abstracts/" as abs;
// @use "../abstracts/variables" as v;
// @use "../abstracts/mixins" as m;
:root {
    /* Lấy chính xác thông số transition từ file variables cũ của bạn */
    --theme-transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease, fill 0.3s ease;
}

*,
::after,
::before {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

html {
    // Liên kết với hằng số cơ sở
    font-size: abs.$base-font-size;
}

body {
    // Kế thừa typography từ tệp biến trung tâm
    font-size: abs.$body-font-size;
    font-family: abs.$body-font-family;
    line-height: 1.5; /* Khoảng cách tối thiểu an toàn cho người chứng khó đọc */
    -webkit-font-smoothing: antialiased;
    // Sử dụng CSS Custom Properties cho phép chuyển đổi Theme động
    color: var(--text-color);
    background: var(--body-bg);
    // transition: abs.$theme-transition;
    transition: var(--theme-transition);

    [hidden] {
        display: none !important;
    }
}

/* Tối ưu hóa ngắt dòng thông minh (Smart text-wrapping) */
p,
li,
dd {
    text-wrap: pretty; /* Loại bỏ dòng rớt (orphans) cho văn bản dài */
    overflow-wrap: break-word;
}

button {
    border: none;
    outline: none;
    background: transparent;
    padding: 0;
    cursor: pointer;
}

a,
img,
button,
label,
input,
textarea,
select {
    padding: 0;
    font-family: inherit;
    color: inherit;
    outline: none;
    border: none;
    // Đã khắc phục lỗi cú pháp: sửa --webkit-tab thành chuẩn của Apple
    -webkit-tap-highlight-color: transparent;
}

input,
textarea {
    background: transparent;
}

input::placeholder,
textarea::placeholder {
    color: var(--text-muted);
    opacity: 0.85;
}

/* Thay thế các giải pháp JavaScript tính toán chiều cao cuộn */
textarea {
    field-sizing: content;
}

// Xử lý ghi đè CSS autofill của trình duyệt
input:-webkit-autofill,
input:-webkit-autofill:focus,
input:-webkit-autofill:active,
input:-webkit-autofill:hover {
    transition: background-color 1s 9999s;
    -webkit-text-fill-color: var(--text-color);
    caret-color: var(--text-color);
}

/* Thiết lập đa phương tiện logic (Tương thích ngôn ngữ RTL/Dọc) */
img,
picture,
video,
canvas,
svg {
    display: block;
    max-inline-size: 100%;
}

/* ĐẢM BẢO KHẢ NĂNG TIẾP CẬN: Quản lý vòng tiêu điểm bàn phím */
:focus-visible {
    outline: 2px solid var(--focus-ring-color);
    outline-offset: 4px; /* Đẩy viền ra ngoài để tránh nhiễu loạn thị giác */
}

a {
    color: inherit;
    text-decoration: none;
}

ul,
ol {
    list-style: none;
}

/* Ẩn mũi tên trên Chrome, Safari, Edge và các trình duyệt dựa trên Chromium */
details summary::-webkit-details-marker {
    display: none;
}

/* Ẩn mũi tên trên Firefox */
details summary {
    list-style: none;
    display: flex;
}

.icon {
    filter: var(--icon-filter);
    width: 24px;
    height: 24px;
}

.container {
    // Áp dụng mixin screen và cấu hình khoảng đệm tĩnh
    @include abs.screen(sm) {
        padding-left: abs.$container-padding-sm !important;
        padding-right: abs.$container-padding-sm !important;
    }
}

i,
em {
    font-style: italic;
}

b,
strong {
    font-weight: 600;
}

.ui-ico {
    display: inline-block;
    flex-shrink: 0;
    width: 1em;
    height: 1em;
    vertical-align: -0.125em;
    background-color: currentColor;
    mask-repeat: no-repeat;
    mask-position: center;
    mask-size: contain;
    -webkit-mask-repeat: no-repeat;
    -webkit-mask-position: center;
    -webkit-mask-size: contain;

    &--chev-left {
        mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='15 18 9 12 15 6'/%3E%3C/svg%3E");
        -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='15 18 9 12 15 6'/%3E%3C/svg%3E");
    }

    &--chev-right {
        mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='9 18 15 12 9 6'/%3E%3C/svg%3E");
        -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='9 18 15 12 9 6'/%3E%3C/svg%3E");
    }

    &--arrow-right {
        mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cline x1='5' y1='12' x2='19' y2='12'/%3E%3Cpolyline points='12 5 19 12 12 19'/%3E%3C/svg%3E");
        -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cline x1='5' y1='12' x2='19' y2='12'/%3E%3Cpolyline points='12 5 19 12 12 19'/%3E%3C/svg%3E");
    }

    &--arrow-left {
        mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cline x1='19' y1='12' x2='5' y2='12'/%3E%3Cpolyline points='12 19 5 12 12 5'/%3E%3C/svg%3E");
        -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cline x1='19' y1='12' x2='5' y2='12'/%3E%3Cpolyline points='12 19 5 12 12 5'/%3E%3C/svg%3E");
    }

    &--arrow-up-right {
        mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cline x1='7' y1='17' x2='17' y2='7'/%3E%3Cpolyline points='7 7 17 7 17 17'/%3E%3C/svg%3E");
        -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cline x1='7' y1='17' x2='17' y2='7'/%3E%3Cpolyline points='7 7 17 7 17 17'/%3E%3C/svg%3E");
    }

    &--swap {
        mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='17 2 21 6 17 10'/%3E%3Cpath d='M3 6h18'/%3E%3Cpolyline points='7 22 3 18 7 14'/%3E%3Cpath d='M21 18H3'/%3E%3C/svg%3E");
        -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='17 2 21 6 17 10'/%3E%3Cpath d='M3 6h18'/%3E%3Cpolyline points='7 22 3 18 7 14'/%3E%3Cpath d='M21 18H3'/%3E%3C/svg%3E");
    }

    &--close {
        mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cline x1='18' y1='6' x2='6' y2='18'/%3E%3Cline x1='6' y1='6' x2='18' y2='18'/%3E%3C/svg%3E");
        -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cline x1='18' y1='6' x2='6' y2='18'/%3E%3Cline x1='6' y1='6' x2='18' y2='18'/%3E%3C/svg%3E");
    }

    &--check {
        mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='20 6 9 17 4 12'/%3E%3C/svg%3E");
        -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='20 6 9 17 4 12'/%3E%3C/svg%3E");
    }

    &--refresh {
        mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 12a9 9 0 1 1-2.64-6.36'/%3E%3Cpolyline points='21 3 21 9 15 9'/%3E%3C/svg%3E");
        -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 12a9 9 0 1 1-2.64-6.36'/%3E%3Cpolyline points='21 3 21 9 15 9'/%3E%3C/svg%3E");
    }

    &--plus {
        mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round'/%3E%3Cline x1='12' y1='5' x2='12' y2='19' stroke='black' stroke-width='2.4' stroke-linecap='round'/%3E%3Cline x1='5' y1='12' x2='19' y2='12' stroke='black' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E");
        -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round'/%3E%3Cline x1='12' y1='5' x2='12' y2='19' stroke='black' stroke-width='2.4' stroke-linecap='round'/%3E%3Cline x1='5' y1='12' x2='19' y2='12' stroke='black' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E");
    }

    &--minus {
        mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round'%3E%3Cline x1='5' y1='12' x2='19' y2='12'/%3E%3C/svg%3E");
        -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round'%3E%3Cline x1='5' y1='12' x2='19' y2='12'/%3E%3C/svg%3E");
    }
}
```

## \_ad-rails.scss

```scss
// scss/components/_ad-rails.scss
// Sticky Ad Rails hai bên hông cho màn hình rộng (tự né Sidebar trái & không che Tooltip/Picker/Lightbox)
@use "../abstracts" as abs;

.ad-rails {
    pointer-events: none;
}

.ad-rail {
    --ad-width: 14.8rem;
    --ad-top: calc(#{abs.$header-top-offset} + #{abs.$header-height-pc} + 2rem);

    position: fixed;
    top: var(--ad-top);
    z-index: 30;
    width: var(--ad-width);
    display: none;
    pointer-events: auto;

    &[hidden] {
        display: none !important;
    }

    // Thanh phải: hiện từ 1440px trở lên
    &--right {
        right: 1.6rem;

        @media (min-width: 1440px) {
            display: block;
        }
    }

    // Thanh trái: chỉ hiện từ 1680px trở lên, cách mép trái 9.6rem để né hẳn Sidebar dọc
    &--left {
        left: 9.6rem;

        @media (min-width: 1680px) {
            display: block;
        }
    }

    // Nới rộng nhẹ khung quảng cáo trên màn hình 2K / Ultrawide
    @media (min-width: 1840px) {
        --ad-width: 16.4rem;
    }

    &__card {
        @extend %bentoCard;
        @extend %flexColumn;
        gap: 0.8rem;
        padding: 1rem;
        border-radius: 1.8rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        box-shadow: 0 0.8rem 2.4rem var(--shadow-color);
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
        }
    }

    &__head {
        @extend %flexBetween;
        gap: 0.6rem;
    }

    &__badge {
        display: inline-flex;
        align-items: center;
        padding: 0.2rem 0.7rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-muted);
    }

    &__close {
        @extend %inlineFlexCenter;
        width: 2.2rem;
        height: 2.2rem;
        border-radius: 50%;
        border: 1px solid var(--border-color);
        background-color: var(--bg-surface);
        color: var(--text-muted);
        font-size: 1.4rem;
        line-height: 1;
        cursor: pointer;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__body {
        @extend %flexColumn;
        gap: 0.8rem;
    }

    &__link {
        @extend %flexColumn;
        gap: 0.8rem;
        text-decoration: none;
        color: inherit;
    }

    &__media {
        position: relative;
        width: 100%;
        aspect-ratio: 9 / 16;
        border-radius: 1.2rem;
        overflow: hidden;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);

        img,
        video {
            display: block;
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
    }

    &__mute-btn {
        position: absolute;
        right: 0.6rem;
        bottom: 0.6rem;
        z-index: 2;
        padding: 0.25rem 0.6rem;
        border-radius: 0.7rem;
        border: 1px solid rgba(255, 255, 255, 0.35);
        background-color: rgba(15, 23, 42, 0.72);
        color: #ffffff;
        font-size: 1rem;
        font-weight: 700;
        cursor: pointer;
    }

    &__title {
        font-size: 1.25rem;
        font-weight: 800;
        line-height: 1.35;
        color: var(--text-color);
        @extend %textClamp2;
    }

    &__desc {
        font-size: 1.15rem;
        line-height: 1.4;
        color: var(--text-muted);
        @extend %textClamp2;
    }

    &__cta {
        @extend %inlineFlexCenter;
        width: 100%;
        height: 3.4rem;
        padding: 0 1rem;
        border-radius: 1rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.2rem;
        font-weight: 800;
        text-align: center;
        @extend %transInteractive;

        &:hover {
            background-color: var(--primary-hover);
            transform: translateY(-1px);
        }
    }

    // Slot placeholder mẫu (khi chưa gắn ảnh/video đối tác thật)
    &__promo-box {
        @extend %flexColumnCenterAll;
        gap: 0.8rem;
        min-height: 24rem;
        padding: 1.4rem 1rem;
        border-radius: 1.2rem;
        background: linear-gradient(160deg, var(--bg-surface) 0%, var(--primary-soft-bg, var(--bg-surface)) 100%);
        border: 1px dashed var(--border-color);
        text-align: center;

        strong {
            font-size: 1.3rem;
            font-weight: 800;
            color: var(--primary-color);
            line-height: 1.35;
        }

        span {
            font-size: 1.15rem;
            color: var(--text-muted);
            line-height: 1.45;
        }
    }
}
```

## \_tts-reader.scss

````scss
// scss/components/_tts-reader.scss
// Thanh Bento Pill nổi đọc luận giải bằng giọng nói (đồng bộ 5 theme Ngũ Hành & Light/Dark mode)

.tts-dock {
    position: fixed;
    right: 2rem;
    bottom: 2rem;
    z-index: 950;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.8rem;
    max-width: calc(100vw - 3.2rem);

    @media (max-width: 767.98px) {
        right: 1.2rem;
        bottom: 1.4rem;
    }

    &__status {
        margin: 0;
        padding: 0.6rem 1.2rem;
        border-radius: 999px;
        background: var(--bg-surface, #fff);
        border: 1px solid var(--border-color, rgba(0, 0, 0, 0.12));
        color: var(--text-color, #1e1e1e);
        font-size: 1.25rem;
        line-height: 1.35;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        max-width: 34rem;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    &__bar {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        padding: 0.5rem;
        border-radius: 999px;
        background: var(--bg-surface, #fff);
        border: 1px solid var(--border-color, rgba(0, 0, 0, 0.12));
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.14);
        backdrop-filter: blur(10px);
    }

    &__btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.7rem;
        height: 3.8rem;
        padding: 0 1.4rem;
        border: 1px solid transparent;
        border-radius: 999px;
        background: transparent;
        color: var(--text-color, #1e1e1e);
        font-size: 1.35rem;
        font-weight: 600;
        cursor: pointer;
        transition:
            background-color 0.2s ease,
            color 0.2s ease,
            border-color 0.2s ease,
            transform 0.15s ease;

        &:hover {
            background: var(--body-bg, rgba(0, 0, 0, 0.05));
        }

        &:focus-visible {
            outline: 2px solid var(--primary-color, #c84b31);
            outline-offset: 2px;
        }

        &--play {
            background: var(--primary-color, #c84b31);
            color: #fff;

            &:hover {
                background: var(--primary-color, #c84b31);
                filter: brightness(1.06);
                transform: translateY(-1px);
            }
        }

        &--rate {
            min-width: 4.4rem;
            padding: 0 1rem;
            font-size: 1.25rem;
            border-color: var(--border-color, rgba(0, 0, 0, 0.12));
        }

        &--stop {
            width: 3.8rem;
            padding: 0;
            font-size: 1.3rem;
            border-color: var(--border-color, rgba(0, 0, 0, 0.12));

            &:hover {
                border-color: var(--primary-color, #c84b31);
                color: var(--primary-color, #c84b31);
            }
        }
    }

    &__wave {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        height: 1.4rem;

        i {
            display: block;
            width: 0.25rem;
            height: 0.55rem;
            border-radius: 999px;
            background: currentColor;
            transition: height 0.2s ease;

            &:nth-child(2) {
                height: 1.1rem;
            }

            &:nth-child(3) {
                height: 0.75rem;
            }
        }
    }

    &[data-tts-status="speaking"] {
        .tts-dock__bar {
            border-color: var(--primary-color, #c84b31);
        }

        .tts-dock__wave i {
            animation: tts-wave-bounce 0.85s ease-in-out infinite;

            &:nth-child(2) {
                animation-delay: 0.18s;
            }

            &:nth-child(3) {
                animation-delay: 0.36s;
            }
        }
    }

    &__stop-ico {
        display: block;
        width: 1.1rem;
        height: 1.1rem;
        border-radius: 0.25rem;
        background-color: currentColor;
    }
}

@keyframes tts-wave-bounce {
    0%,
    100% {
        height: 0.45rem;
    }
    50% {
        height: 1.4rem;
    }
}

@media (prefers-reduced-motion: reduce) {
    .tts-dock[data-tts-status="speaking"] .tts-dock__wave i {
        animation: none;
    }
}

``


## site.webmanifest

```json
{
    "name": "MyWebSite",
    "short_name": "MySite",
    "icons": [
        {
            "src": "/assets/favicon/web-app-manifest-192x192.png",
            "sizes": "192x192",
            "type": "image/png",
            "purpose": "maskable"
        },
        {
            "src": "/assets/favicon/web-app-manifest-512x512.png",
            "sizes": "512x512",
            "type": "image/png",
            "purpose": "maskable"
        }
    ],
    "theme_color": "#ffffff",
    "background_color": "#ffffff",
    "display": "standalone"
}
````
