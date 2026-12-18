```scsss
// scss/abstracts/_theme-engine.scss
@use "sass:map";
@use "sass:color";
@use "palette" as pal;

// 1. Bộ lọc chuẩn xác từ gốc #000 (fill="#000") sang màu primary-600 của 5 mệnh
$zodiac-theme-filters: (
    "earth": brightness(0) saturate(100%) invert(48%) sepia(87%) saturate(1638%) hue-rotate(2deg) brightness(97%)
        contrast(96%),
    "fire": brightness(0) saturate(100%) invert(21%) sepia(85%) saturate(3932%) hue-rotate(351deg) brightness(89%)
        contrast(95%),
    "metal": brightness(0) saturate(100%) invert(52%) sepia(93%) saturate(1352%) hue-rotate(14deg) brightness(94%)
        contrast(97%),
    "water": brightness(0) saturate(100%) invert(31%) sepia(94%) saturate(2785%) hue-rotate(213deg) brightness(96%)
        contrast(93%),
    "wood": brightness(0) saturate(100%) invert(39%) sepia(82%) saturate(1105%) hue-rotate(130deg) brightness(93%)
        contrast(96%),
);

// 2. Bộ lọc sang màu trầm primary-900 cùng mệnh (Dùng cho ô --active)
$zodiac-active-filters: (
    "earth": brightness(0) saturate(100%) invert(19%) sepia(51%) saturate(2255%) hue-rotate(12deg) brightness(93%)
        contrast(92%),
    "fire": brightness(0) saturate(100%) invert(13%) sepia(56%) saturate(3426%) hue-rotate(349deg) brightness(91%)
        contrast(96%),
    "metal": brightness(0) saturate(100%) invert(22%) sepia(60%) saturate(1560%) hue-rotate(16deg) brightness(92%)
        contrast(91%),
    "water": brightness(0) saturate(100%) invert(18%) sepia(58%) saturate(2865%) hue-rotate(215deg) brightness(90%)
        contrast(95%),
    "wood": brightness(0) saturate(100%) invert(21%) sepia(47%) saturate(1635%) hue-rotate(128deg) brightness(91%)
        contrast(96%),
);

@mixin generate-theme($element-name, $is-default: false) {
    $theme-data: map.get(pal.$feng-shui-themes, $element-name);
    $zodiac-filter: map.get($zodiac-theme-filters, $element-name);
    $zodiac-filter-active: map.get($zodiac-active-filters, $element-name);

    @if $theme-data == null {
        @error "Lỗi: Không tìm thấy dữ liệu cho bản mệnh '#{$element-name}'";
    }

    $selector: "[data-theme='#{$element-name}']";
    @if $is-default {
        $selector: ":root, [data-theme='#{$element-name}']";
    }

    // Mệnh Kim & Thổ có cấp 500 sáng -> hạ về cấp 600 trong Dark Mode để nút chữ trắng không bị lóa
    $dark-primary: map.get($theme-data, "primary", 500);
    $dark-primary-hover: map.get($theme-data, "primary", 400);
    @if $element-name == "metal" or $element-name == "earth" {
        $dark-primary: map.get($theme-data, "primary", 600);
        $dark-primary-hover: map.get($theme-data, "primary", 500);
    }

    // Mệnh Kim pha ít sắc vàng hơn để giữ nền xám bạc lạnh, tách biệt rõ với Mệnh Thổ ấm
    $dark-tint-weight: 10%;
    @if $element-name == "metal" {
        $dark-tint-weight: 5%;
    }

    #{$selector} {
        /* 1. NHÓM NỀN & CHỮ (LIGHT MODE — GIỮ NGUYÊN) */
        --body-bg: #{map.get($theme-data, "neutral", 100)};
        --bg-surface: #{map.get($theme-data, "neutral", 200)};
        --text-color: #{map.get($theme-data, "neutral", 800)};
        --text-muted: #{map.get($theme-data, "neutral", 500)};
        --border-color: #{map.get($theme-data, "neutral", 300)};

        --primary-color: #{map.get($theme-data, "primary", 500)};
        --secondary-color: #{map.get($theme-data, "secondary", 500)};
        --accent-color: #{map.get($theme-data, "accent", 500)};

        /* 2. NHÓM TRẠNG THÁI (SEMANTIC TOKENS) */
        --color-success: #{map.get($theme-data, "success", 500)};
        --color-warning: #{map.get($theme-data, "warning", 500)};
        --color-danger: #{map.get($theme-data, "danger", 500)};
        --color-info: #{map.get($theme-data, "info", 500)};

        --status-good-bg: #{rgba(map.get($theme-data, "success", 500), 0.12)};
        --status-good-border: #{rgba(map.get($theme-data, "success", 600), 0.35)};
        --status-good-text: #{map.get($theme-data, "success", 700)};

        --status-info-bg: #{rgba(map.get($theme-data, "info", 500), 0.1)};
        --status-info-border: #{rgba(map.get($theme-data, "info", 600), 0.35)};
        --status-info-text: #{map.get($theme-data, "info", 700)};

        --status-warn-bg: #{rgba(map.get($theme-data, "warning", 500), 0.14)};
        --status-warn-border: #{rgba(map.get($theme-data, "warning", 600), 0.38)};
        --status-warn-text: #{map.get($theme-data, "warning", 700)};

        --status-bad-bg: #{rgba(map.get($theme-data, "danger", 500), 0.09)};
        --status-bad-border: #{rgba(map.get($theme-data, "danger", 600), 0.34)};
        --status-bad-text: #{map.get($theme-data, "danger", 700)};

        /* 3. NHÓM TƯƠNG TÁC */
        --primary-hover: #{map.get($theme-data, "primary", 600)};
        --primary-active: #{map.get($theme-data, "primary", 700)};
        --primary-soft-bg: #{rgba(map.get($theme-data, "primary", 500), 0.09)};
        --primary-subtle-btn: #{rgba(map.get($theme-data, "primary", 800), 0.32)};

        --hero-box-bg: #{rgba(map.get($theme-data, "primary", 700), 0.38)};
        --hero-chip-bg: #{rgba(map.get($theme-data, "primary", 800), 0.45)};
        --hero-border-color: #{rgba(map.get($theme-data, "primary", 200), 0.45)};
        --hero-text-soft: #{map.get($theme-data, "primary", 100)};

        --focus-ring-color: var(--primary-color);
        --bg-disabled: #{map.get($theme-data, "neutral", 200)};
        --text-disabled: #{map.get($theme-data, "neutral", 400)};

        /* 4. NHÓM THÀNH PHẦN KHÁC & FILTER ICON */
        --icon-color: var(--text-muted);
        --icon-hover: var(--primary-color);
        --icon-filter: none;
        --shadow-color: rgba(0, 0, 0, 0.1);
        --overlay-bg: rgba(0, 0, 0, 0.4);
        --zodiac-filter: #{$zodiac-filter};
        --zodiac-filter-active: #{$zodiac-filter-active};

        /* 5. NHÓM TOOLTIP NỀN NHẠT PASTEL THEO MỆNH */
        --tooltip-bg: #{map.get($theme-data, "primary", 100)};
        --tooltip-text: #{map.get($theme-data, "neutral", 900)};
        --tooltip-border: #{map.get($theme-data, "primary", 400)};

        /* ==============================================================
           DARK MODE TỰ ĐỘNG THEO HỆ ĐIỀU HÀNH / TRÌNH DUYỆT
           ============================================================== */
        @media (prefers-color-scheme: dark) {
            $dark-neutral: color.mix(#090a0f, map.get($theme-data, "neutral", 900), 45%);
            $dark-surface-neutral: color.mix(#12141a, map.get($theme-data, "neutral", 800), 50%);

            --body-bg: #{color.mix(map.get($theme-data, "primary", 900), $dark-neutral, $dark-tint-weight)};
            --bg-surface: #{color.mix(map.get($theme-data, "primary", 900), $dark-surface-neutral, $dark-tint-weight)};
            --text-color: #{map.get($theme-data, "neutral", 100)};
            --text-muted: #{color.mix(map.get($theme-data, "neutral", 300), map.get($theme-data, "neutral", 400), 55%)};
            --border-color: #{color.mix(
                    map.get($theme-data, "primary", 500),
                    map.get($theme-data, "neutral", 700),
                    16%
                )};

            --primary-color: #{$dark-primary};
            --secondary-color: #{map.get($theme-data, "secondary", 400)};
            --accent-color: #{map.get($theme-data, "accent", 400)};

            --color-success: #{map.get($theme-data, "success", 400)};
            --color-warning: #{map.get($theme-data, "warning", 400)};
            --color-danger: #{map.get($theme-data, "danger", 400)};
            --color-info: #{map.get($theme-data, "info", 400)};

            --status-good-bg: #{rgba(map.get($theme-data, "success", 400), 0.16)};
            --status-good-border: #{rgba(map.get($theme-data, "success", 400), 0.42)};
            --status-good-text: #{map.get($theme-data, "success", 300)};

            --status-info-bg: #{rgba(map.get($theme-data, "info", 400), 0.16)};
            --status-info-border: #{rgba(map.get($theme-data, "info", 400), 0.42)};
            --status-info-text: #{map.get($theme-data, "info", 300)};

            --status-warn-bg: #{rgba(map.get($theme-data, "warning", 400), 0.16)};
            --status-warn-border: #{rgba(map.get($theme-data, "warning", 400), 0.42)};
            --status-warn-text: #{map.get($theme-data, "warning", 300)};

            --status-bad-bg: #{rgba(map.get($theme-data, "danger", 400), 0.16)};
            --status-bad-border: #{rgba(map.get($theme-data, "danger", 400), 0.42)};
            --status-bad-text: #{map.get($theme-data, "danger", 300)};

            --primary-hover: #{$dark-primary-hover};
            --primary-active: #{map.get($theme-data, "primary", 700)};
            --primary-soft-bg: #{rgba(map.get($theme-data, "primary", 400), 0.15)};
            --primary-subtle-btn: rgba(255, 255, 255, 0.14);

            --bg-disabled: #{map.get($theme-data, "neutral", 800)};
            --text-disabled: #{map.get($theme-data, "neutral", 500)};

            --icon-filter: brightness(0) invert(0.92);
            --shadow-color: rgba(0, 0, 0, 0.55);
            --overlay-bg: rgba(0, 0, 0, 0.72);
            --zodiac-filter: #{$zodiac-filter} brightness(1.3);
            --zodiac-filter-active: #{$zodiac-filter-active};

            --tooltip-bg: #{color.mix(map.get($theme-data, "primary", 900), $dark-neutral, 34%)};
            --tooltip-text: #{map.get($theme-data, "neutral", 100)};
            --tooltip-border: #{map.get($theme-data, "primary", 400)};
        }
    }
}
```
