```scss
/* ==========================================================================
   BIẾN HỆ THỐNG TOÀN CỤC (GLOBAL VARIABLES)
   ========================================================================== */

// 1. TYPOGRAPHY (Kiểu Chữ)
$base-font-size: 62.5% !default; // Thiết lập 1rem = 10px
$body-font-size: 1.6rem !default;
$body-font-family:
    Plus Jakarta Sans,
    sans-serif,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    Oxygen,
    Ubuntu,
    Cantarell,
    "Open Sans",
    "Helvetica Neue" !default;

// 2. GRID SYSTEM (Hệ Thống Lưới & Điểm Ngắt Desktop-First: max-width)
$grid-breakpoints: (
    xxl: 1400px,
    xl: 1200px,
    lg: 992px,
    md: 768px,
    sm: 576px,
) !default;

// Chiều rộng tối đa của .container theo từng điểm ngắt Desktop-First
$container-max-widths: (
    xxl: 1240px,
    xl: 1024px,
    lg: 100%,
    md: 100%,
    sm: 100%,
) !default;

$grid-columns: 12 !default;
$grid-gutter-width: 30px !default;
$container-max-width-custom: 1370px !default;
$container-padding-sm: 16px !default;

$gutters: (
    0: 0,
    1: 0.25,
    2: 0.5,
    3: 1,
    4: 1.5,
    5: 3,
) !default;

// 3. COLORS (Màu Sắc Mặc Định)
$color-bg-main-light: #ffffff !default;
$color-bg-surface-light: #f3f4f6 !default;
$color-text-main-light: #1f2937 !default;
$color-text-muted-light: #6b7280 !default;
$color-primary-light: #3b82f6 !default;

$color-bg-main-dark: #111827 !default;
$color-bg-surface-dark: #1f2937 !default;
$color-text-main-dark: #f9fafb !default;
$color-text-muted-dark: #9ca3af !default;
$color-primary-dark: #60a5fa !default;

$theme-transition:
    background-color 0.3s ease,
    color 0.3s ease,
    border-color 0.3s ease,
    fill 0.3s ease;

// 4. DISPLAY VALUES & HEADER DIMENSIONS
$display-values: block, flex, grid, none !default;

$header-top-offset: 30px !default;
$header-height-mobile: 60px !default;
$header-height-pc: 100px !default;

$gap-header-main: 30px !default;
$gap-section-default: 30px !default;
// $gap-section-default: 60px !default;
```
