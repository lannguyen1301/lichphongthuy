# SCSS Folder tổng 28810 dòng

## main.scss (27 dòng)

```scss
// ==========================================================================
// 1. ABSTRACTS (Không tạo ra CSS - Phải đặt trên cùng để các tầng dưới sử dụng)
@use "./abstracts";

// ==========================================================================
// 2. VENDORS (CSS từ bên thứ ba - Nạp sớm để dễ dàng ghi đè nếu cần)
@use "./vendors";

// ==========================================================================
// 3. BASE (Reset và cài đặt mặc định cho các thẻ HTML)
@use "./base";

// ==========================================================================
// 4. LAYOUT (Khung sườn, bố cục lớn của toàn trang)
@use "./layout";

// ==========================================================================
// 5. COMPONENTS (Các thành phần UI nhỏ, có tính tái sử dụng cao)
@use "./components";

// ==========================================================================
// 6. PAGES (CSS đặc thù, cấu trúc riêng cho từng trang cụ thể)
@use "./pages";

// ==========================================================================
// 7. THEMES (Cấu hình thay đổi giao diện theo chủ đề như Dark/Light mode)
@use "./themes";
```

## abstracts folder tổng 1869 dòng

### \_index.scss (19 dòng)

```scss
// 1. Cấu hình lõi (Variables & Theme)
@forward "variables";
@forward "palette";
@forward "theme-engine";

// 2. Các hàm và Mixins
@forward "mixins";

// 3. Typo & Placeholders
@forward "typography";
@forward "reset-placeholders";

// 4. Các Abstract hỗ trợ layout & UI (Thứ tự nhóm này có thể linh hoạt)
@forward "positioning";
@forward "css-grid";
@forward "flex-box";
@forward "images";
@forward "animations";
@forward "ui-placeholders";
```

### \_animations.scss (212 dòng)

```scss
// scss/abstracts/_animations.scss
// Tuân thủ đúng nguyên tắc main.scss: Tầng Abstracts chỉ chứa Placeholders, không tự sinh ra CSS nếu không được @extend

// ==========================================
// 1. TRANSITION PLACEHOLDERS (Chuyển tiếp trạng thái khi tương tác)
// ==========================================

// Chuyển màu mượt theo Theme Ngũ hành (Dùng cho Link, Button, Khung viền)
%transTheme {
    transition: var(--theme-transition);
}

// Chuyển màu Theme kết hợp nhấc nhẹ nút khi Hover (Dùng cho Icon, Button, Ô lịch)
%transInteractive {
    transition:
        var(--theme-transition),
        transform 0.2s ease;
}

// Hiệu ứng đổ bóng, đổi viền và thu gọn chiều cao cho Sticky Header khi cuộn trang
%transHeaderScroll {
    transition:
        var(--theme-transition),
        box-shadow 0.25s ease,
        border-color 0.25s ease,
        height 0.25s ease;
}

// Hiệu ứng trượt ngăn kéo Sidebar (Drawer) trên Mobile & đổi màu Theme
%transSidebarDrawer {
    transition:
        transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
        var(--theme-transition);
}

// Hiệu ứng bật/tắt nhãn Tooltip bên phải Icon của Sidebar
%transTooltip {
    transition:
        opacity 0.2s ease,
        transform 0.2s ease,
        visibility 0.2s ease;
}

// Hiệu ứng bật/tắt Bento Tooltip 3 tầng (Tắt ngay 0s khi rời chuột, trễ 0.14s khi dừng chuột)
%transBentoTooltip {
    transition:
        opacity 0.2s ease 0s,
        transform 0.2s ease 0s,
        visibility 0.2s ease 0s;
}

// Hiệu ứng phóng nhẹ và làm rõ bóng chìm Watermark ở góc dưới thẻ Bento khi Hover
%transWatermark {
    transition:
        transform 0.35s ease,
        opacity 0.35s ease;
}

// Hiệu ứng chuyển đổi độ sáng & độ nảy của 5 đỉnh Ngũ Hành trong biểu đồ SVG
%transWuXingNode {
    transition:
        opacity 0.3s ease,
        transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

// Hiệu ứng xoay 3 thanh ngang của nút Hamburger thành dấu X & mũi tên Dropdown
%transBurgerBar {
    transition:
        transform 0.25s ease,
        opacity 0.25s ease;
}

// Hiệu ứng ẩn/hiện lớp phủ mờ (Backdrop) khi mở Mobile Menu
%transBackdrop {
    transition:
        opacity 0.25s ease,
        visibility 0.25s ease;
}

// ==========================================
// 2. ANIMATION PLACEHOLDERS (Chạy theo @keyframes từ base/_keyframes.scss)
// ==========================================

// Hiệu ứng xuất hiện mượt cho Dropdown Ngôn ngữ, Theme & Tháng/Năm
%animDropdownFadeIn {
    animation: fadeIn 0.2s ease-out forwards;
}

%animFloat {
    animation: float 3s ease-in-out infinite;
}

%animPulse {
    animation: pulse 2s ease-in-out infinite;
}

%animShake {
    animation: shake 0.35s ease-in-out;
}

// Vòng tròn Ngũ Hành Tứ Trụ
%animWuXingSpin {
    animation: wuxingCycleSpin 24s linear infinite;
}

%animWuXingPulse {
    animation: pulse 2.4s ease-in-out infinite;
}

// 6 Cung Khổng Minh Lục Diệu (Dùng chung cho Lưới 12 ô Tầng 1 & Badge Cột 3 Bảng 12 Giờ)
%animLucDieuDaiAn {
    animation: lucdieuCloverBreathe 3.2s ease-in-out infinite;
}

%animLucDieuLuuNien {
    animation: lucdieuHourglass 4.5s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}

%animLucDieuTocHy {
    animation: lucdieuShootingStar 2.4s ease-in-out infinite;
}

%animLucDieuXichKhau {
    animation: lucdieuThunderFlash 2.8s ease-in-out infinite;
}

%animLucDieuTieuCat {
    transform-origin: bottom center;
    animation: lucdieuCloverSway 2.8s ease-in-out infinite;
}

%animLucDieuKhongVong {
    animation: lucdieuRingSpin 12s linear infinite;
}

// 6 Nhóm Thời Tiết của 24 Tiết Khí
%animTermWind {
    animation: termWindBreeze 3s ease-in-out infinite;
}

%animTermRain {
    animation: termRainDrop 2.4s ease-in-out infinite;
}

%animTermSun {
    animation: termSunRadiate 3s ease-in-out infinite;
}

%animTermThunder {
    animation: termThunderBolt 2.6s ease-in-out infinite;
}

%animTermSprout {
    transform-origin: bottom center;
    animation: termSproutSway 2.8s ease-in-out infinite;
}

%animTermSnow {
    animation: termSnowFloat 3.2s ease-in-out infinite;
}

// 2 Trạng thái Giờ Hoàng Đạo & Giờ Hắc Đạo
%animHoangDaoSun {
    animation: daoSunSpin 16s linear infinite;
}

%animHacDaoMoon {
    animation: daoMoonRock 3.2s ease-in-out infinite;
}

// Icon tương tác trên trang Sự Kiện & Lễ Tết (Festival)
%animFestivalBell {
    transform-origin: top center;
    animation: festivalBellRing 0.65s ease-in-out;
}

%animFestivalPop {
    animation: festivalPopCheck 0.32s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

// Chuyển động đặc trưng 5 hành Nhật Chủ (Bát Tự)
%animBaziFire {
    transform-origin: bottom center;
    animation: baziFireFlicker 2.2s ease-in-out infinite;
}

%animBaziWood {
    transform-origin: bottom center;
    animation: termSproutSway 2.8s ease-in-out infinite;
}

%animBaziWater {
    animation: detailIconFloat 2.8s ease-in-out infinite;
}

%animBaziMetal {
    animation: detailIconTwinkle 2.6s ease-in-out infinite;
}

%animBaziEarth {
    animation: detailIconFloat 3.6s ease-in-out infinite;
}

// Animation mở hộp thoại Modal dùng chung (Ngày, Lễ Tết, Bát Tự)
%animModalBackdrop {
    animation: modalBackdropIn 0.22s ease-out forwards;
}

%animModalDialog {
    animation: modalDialogPop 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
```

### \_css-grid.scss (115 dòng)

```scss
// abstracts/placeholders/_css-grid.scss

// ==========================================
// 1. CSS GRID CONTAINERS (Kích hoạt & Bố cục)
// ==========================================

// Kích hoạt Grid
%grid {
    display: grid;
}

// Căn giữa tuyệt đối mọi thứ CHỈ VỚI 2 DÒNG
%gridCenter {
    display: grid;
    place-items: center;
}

// Đẩy các phần tử con lên mép trên cùng của ô lưới (giữ nguyên chiều cao tự nhiên, không tự kéo giãn)
%gridStart {
    display: grid;
    align-items: start;
}

// Căn giữa các phần tử con theo chiều dọc của ô lưới (chiều ngang vẫn tự giãn hết cột)
%gridItemCenter {
    display: grid;
    align-items: center;
}

// Chia cột đều nhau (Equal Columns)
%gridCols2 {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
}
%gridCols3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
}
%gridCols4 {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
}
%gridCols5 {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
}

// Lưới Tự Động Responsive (Tự rớt dòng không cần Media Query)
%gridAutoSm {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
}
%gridAutoMd {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}
%gridAutoLg {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
}

// ==========================================
// 2. MACRO LAYOUTS (Bố cục Tổng thể)
// ==========================================

// Layout có Sidebar cố định bên trái (250px), nội dung bên phải tự co giãn
%gridSidebarLeft {
    display: grid;
    grid-template-columns: 250px 1fr;
}

// Layout có Sidebar cố định bên phải (250px), nội dung bên trái tự co giãn
%gridSidebarRight {
    display: grid;
    grid-template-columns: 1fr 250px;
}

// Layout Sidebar tự động ôm nội dung, phần còn lại co giãn
%gridSidebarAuto {
    display: grid;
    grid-template-columns: auto 1fr;
}

// Cấu trúc Kinh điển: Header - Main - Footer (Main luôn đẩy Footer xuống đáy)
%gridHolyGrail {
    display: grid;
    grid-template-rows: auto 1fr auto;
    min-height: 100vh;
}

// ==========================================
// 3. GRID ITEMS (Dành cho thẻ con trong Lưới)
// ==========================================

// Phóng to phần tử con chiếm toàn bộ chiều ngang của Grid
%gridColFull {
    grid-column: 1 / -1;
}

// Chiếm nhiều cột
%gridColSpan2 {
    grid-column: span 2;
}
%gridColSpan3 {
    grid-column: span 3;
}

// Chiếm nhiều hàng dọc
%gridRowSpan2 {
    grid-row: span 2;
}
%gridRowSpan3 {
    grid-row: span 3;
}
```

### \_flex-box.scss (227 dòng)

```scss
// abstracts/placeholders/_flex-box.scss

// 1. FLEXBOX CONTAINERS (Dành cho thẻ cha)

// Flex căn giữa cả 2 chiều
%flexCenter {
    display: flex;
    align-items: center;
    justify-content: center;
}

// Căn giữa an toàn (Chống mất chữ khi cuộn trên màn hình nhỏ)
%flexCenterSafe {
    display: flex;
    justify-content: safe center;
    align-items: safe center;
}

// Chỉ căn giữa trục dọc (Đẩy sang lề phải)
%flexYCenterRight {
    display: flex;
    align-items: center;
    justify-content: flex-end;
}

// Chỉ căn giữa trục dọc (Giữ nguyên lề trái)
%flexYCenterLeft {
    display: flex;
    align-items: center;
    justify-content: flex-start;
}

// Căn góc trên / dưới
%flexTopLeft {
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
}
%flexTopCenter {
    display: flex;
    align-items: flex-start;
    justify-content: center;
}
%flexTopRight {
    display: flex;
    align-items: flex-start;
    justify-content: flex-end;
}
%flexBottomLeft {
    display: flex;
    align-items: flex-end;
    justify-content: flex-start;
}
%flexBottomCenter {
    display: flex;
    align-items: flex-end;
    justify-content: center;
}
%flexBottomRight {
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
}

// Xếp cột dọc
%flexColumn {
    display: flex;
    flex-direction: column;
}

// Xếp cột dọc và căn giữa theo trục dọc
%flexColumnCenter {
    display: flex;
    flex-direction: column;
    justify-content: center;
}

// Xếp cột dọc và căn giữa tuyệt đối cả 2 trục
%flexColumnCenterAll {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

// Flex chỉ căn giữa trục dọc (thường dùng cho các item xếp ngang)
%flexItemCenter {
    display: flex;
    align-items: center;
}

// Căn giữa trục dọc, đẩy 2 bên ra xa (Thường dùng cho Header, Navbar)
%flexBetween {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

// Dàn đều 2 bên, các thẻ con dãn hết chiều cao
%flexBetweenStretch {
    display: flex;
    align-items: stretch;
    justify-content: space-between;
}

// Dàn đều xung quanh
%flexAround {
    display: flex;
    align-items: center;
    justify-content: space-around;
}

%flexEvenly {
    display: flex;
    align-items: center;
    justify-content: space-evenly;
}

// Xếp cột dọc, nằm sát trên, căn giữa ngang
%flexColTopCenter {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
}

// Xếp cột dọc, các thẻ con tự dãn hết chiều ngang
%flexColStretch {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: stretch;
}

// List rớt dòng lề trái, item dãn chiều dọc (Card list)
%flexWrapStart {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: stretch;
}

// Wrap kết hợp khoảng cách (Tags, Chips)
%flexWrapGap {
    display: flex;
    flex-wrap: wrap;
    gap: 8px; // Thay bằng var(--gap) hoặc biến $gap nếu có
    align-items: center;
}

// Nút bấm có Icon (Inline flex)
%inlineFlexCenter {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    vertical-align: middle;
}

// Đảo ngược
%flexRowReverse {
    display: flex;
    flex-direction: row-reverse;
}
%flexColReverse {
    display: flex;
    flex-direction: column-reverse;
}

// Khung cuộn ngang (Carousel)
%flexScrollX {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    overflow-x: auto;
    overflow-y: hidden;
    -webkit-overflow-scrolling: touch;
}

// Khung cuộn dọc (Chat, list dài)
%flexScrollY {
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    overflow-y: auto;
    overflow-x: hidden;
}

// 2. FLEXBOX ITEMS (Dành riêng cho thẻ con)
// Nuốt trọn không gian trống (Dùng cho nội dung chính)
%flexItemFluid {
    flex: 1 1 0%;
    min-width: 0; // Chống tràn text vỡ layout
}

// Co giãn tự nhiên theo chữ
%flexItemAuto {
    flex: 1 1 auto;
    min-width: 0;
}

// Cố định kích thước, cấm bóp méo (Avatar, Icon)
%flexItemFixed {
    flex: 0 0 auto;
}

// Vũ khí Margin Auto trong Flex
%flexPushRight {
    margin-left: auto;
} // Đẩy dạt sang phải

%flexPushBottom {
    margin-top: auto;
} // Đẩy cắm xuống đáy

// Lưới giả (Fake Grid) dành cho thẻ con (Đi kèm thẻ cha %flexWrapStart)
%flexCol50 {
    flex: 0 0 50%;
    max-width: 50%;
}
%flexCol33 {
    flex: 0 0 33.333333%;
    max-width: 33.333333%;
}
%flexCol25 {
    flex: 0 0 25%;
    max-width: 25%;
}
```

### \_images.scss (55 dòng)

```scss
@use "positioning";
// ==========================================
// 5. IMAGES & BACKGROUNDS (Hình ảnh)
// ==========================================

// --- BACKGROUNDS ---
// Hình nền: Phủ kín khung, tự cắt phần thừa, không méo[cite: 3]
%bgCover {
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
}

// Hình nền: Hiển thị trọn vẹn hình ảnh, không cắt xén, căn giữa
%bgContain {
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
}

// Lớp phủ đen mờ trên ảnh nền (Dùng cho Header, Banner có chữ trắng)
%bgOverlay {
    position: relative;
    z-index: 1;

    &::before {
        content: "";
        @extend %absCover; // Kế thừa từ phần POSITIONING
        background-color: rgba(#000, 0.4); // Có thể thay bằng biến $color-black
        z-index: -1;
    }
}

// --- IMAGES ---
// Thẻ <img>: Phủ kín khung cha, tự động cắt phần thừa, không méo
%imgCover {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

// Thẻ <img>: Thu nhỏ để vừa vặn hoàn toàn, không méo, không cắt
%imgContain {
    width: 100%;
    height: 100%;
    object-fit: contain;
}

// Thẻ <img>: Hình ảnh tự động co giãn theo chiều ngang màn hình, không bị vỡ tỷ lệ
%imgResponsive {
    display: block;
    max-width: 100%;
    height: auto;
}
```

### \_mixins.scss (31 dòng)

```scss
// scscss/abstracts/_mixins.scss
@use "sass:map";
@use "sass:math";
@use "sass:string";
@use "variables" as vars;

// 1. Mixin để xử lý Media Query (Dùng cho @content)
@mixin screen($key) {
    $breakpoint: map.get(vars.$grid-breakpoints, $key);

    @if ($breakpoint == 0) {
        @content;
    } @else {
        @media (max-width: ($breakpoint - 0.02px)) {
            @content;
        }
    }
}

// 2. Function để tạo chuỗi infix (Dùng để tạo class: .col-sm-12)
// Function trả về giá trị, Mixin thực hiện hành động.
@function get-infix($key) {
    $breakpoint: map.get(vars.$grid-breakpoints, $key);

    // Kiểm tra: Nếu breakpoint tồn tại và khác 0, trả về "-key", ngược lại trả về ""
    @if $breakpoint != null and $breakpoint != 0 {
        @return string.unquote("-" + $key);
    } @else {
        @return "";
    }
}
```

### \_palette.scss (511 dòng)

```scss
$feng-shui-themes: (
    // ----------------------------------------
    // 1. MỆNH KIM (METAL)
    // ----------------------------------------
    "metal": (
            "primary": (
                100: #fef9c3,
                200: #fef08a,
                300: #fde047,
                400: #facc15,
                500: #eab308,
                600: #ca8a04,
                700: #a16207,
                800: #854d0e,
                900: #713f12,
            ),
            // Vàng kim
            "secondary": (
                    100: #fef3c7,
                    200: #fde68a,
                    300: #fcd34d,
                    400: #fbbf24,
                    500: #f59e0b,
                    600: #d97706,
                    700: #b45309,
                    800: #92400e,
                    900: #78350f,
                ),
            // Nâu đất (Thổ sinh Kim)
            "neutral": (
                    100: #f8fafc,
                    200: #f1f5f9,
                    300: #e2e8f0,
                    400: #cbd5e1,
                    500: #94a3b8,
                    600: #64748b,
                    700: #475569,
                    800: #334155,
                    900: #0f172a,
                ),
            // Xám bạc
            "accent": (
                    100: #f3f4f6,
                    200: #e5e7eb,
                    300: #d1d5db,
                    400: #9ca3af,
                    500: #6b7280,
                    600: #4b5563,
                    700: #374151,
                    800: #1f2937,
                    900: #111827,
                ),
            // Khói đậm
            "muted": (
                    100: #fafafa,
                    200: #f4f4f5,
                    300: #e4e4e7,
                    400: #d4d4d8,
                    500: #a1a1aa,
                    600: #71717a,
                    700: #52525b,
                    800: #3f3f46,
                    900: #27272a,
                ),
            // Kẽm nhạt
            "success": (
                    100: #dcfce7,
                    200: #bbf7d0,
                    300: #86efac,
                    400: #4ade80,
                    500: #22c55e,
                    600: #16a34a,
                    700: #15803d,
                    800: #166534,
                    900: #14532d,
                ),
            "warning": (
                100: #fef9c3,
                200: #fef08a,
                300: #fde047,
                400: #facc15,
                500: #eab308,
                600: #ca8a04,
                700: #a16207,
                800: #854d0e,
                900: #713f12,
            ),
            "danger": (
                100: #fee2e2,
                200: #fecaca,
                300: #fca5a5,
                400: #f87171,
                500: #ef4444,
                600: #dc2626,
                700: #b91c1c,
                800: #991b1b,
                900: #7f1d1d,
            ),
            "info": (
                100: #e0f2fe,
                200: #bae6fd,
                300: #7dd3fc,
                400: #38bdf8,
                500: #0ea5e9,
                600: #0284c7,
                700: #0369a1,
                800: #075985,
                900: #0c4a6e,
            ),
        ),

    // ----------------------------------------
    // 2. MỆNH MỘC (WOOD)
    // ----------------------------------------
    "wood": (
            "primary": (
                100: #d1fae5,
                200: #a7f3d0,
                300: #6ee7b7,
                400: #34d399,
                500: #10b981,
                600: #059669,
                700: #047857,
                800: #065f46,
                900: #064e3b,
            ),
            // Xanh lá
            "secondary": (
                    100: #dbeafe,
                    200: #bfdbfe,
                    300: #93c5fd,
                    400: #60a5fa,
                    500: #3b82f6,
                    600: #2563eb,
                    700: #1d4ed8,
                    800: #1e40af,
                    900: #1e3a8a,
                ),
            // Xanh dương (Thủy sinh Mộc)
            "neutral": (
                    100: #f3f4f6,
                    200: #e5e7eb,
                    300: #d1d5db,
                    400: #9ca3af,
                    500: #6b7280,
                    600: #4b5563,
                    700: #374151,
                    800: #1f2937,
                    900: #111827,
                ),
            // Xám tro
            "accent": (
                    100: #ecfdf5,
                    200: #d1fae5,
                    300: #a7f3d0,
                    400: #6ee7b7,
                    500: #34d399,
                    600: #10b981,
                    700: #059669,
                    800: #047857,
                    900: #064e3b,
                ),
            // Xanh ngọc
            "muted": (
                    100: #f8fafc,
                    200: #f1f5f9,
                    300: #e2e8f0,
                    400: #cbd5e1,
                    500: #94a3b8,
                    600: #64748b,
                    700: #475569,
                    800: #334155,
                    900: #0f172a,
                ),
            // Xám xanh
            "success": (
                    100: #dcfce7,
                    200: #bbf7d0,
                    300: #86efac,
                    400: #4ade80,
                    500: #22c55e,
                    600: #16a34a,
                    700: #15803d,
                    800: #166534,
                    900: #14532d,
                ),
            "warning": (
                100: #fef9c3,
                200: #fef08a,
                300: #fde047,
                400: #facc15,
                500: #eab308,
                600: #ca8a04,
                700: #a16207,
                800: #854d0e,
                900: #713f12,
            ),
            "danger": (
                100: #fee2e2,
                200: #fecaca,
                300: #fca5a5,
                400: #f87171,
                500: #ef4444,
                600: #dc2626,
                700: #b91c1c,
                800: #991b1b,
                900: #7f1d1d,
            ),
            "info": (
                100: #e0f2fe,
                200: #bae6fd,
                300: #7dd3fc,
                400: #38bdf8,
                500: #0ea5e9,
                600: #0284c7,
                700: #0369a1,
                800: #075985,
                900: #0c4a6e,
            ),
        ),

    // ----------------------------------------
    // 3. MỆNH THỦY (WATER)
    // ----------------------------------------
    "water": (
            "primary": (
                100: #dbeafe,
                200: #bfdbfe,
                300: #93c5fd,
                400: #60a5fa,
                500: #3b82f6,
                600: #2563eb,
                700: #1d4ed8,
                800: #1e40af,
                900: #1e3a8a,
            ),
            // Xanh dương
            "secondary": (
                    100: #f8fafc,
                    200: #f1f5f9,
                    300: #e2e8f0,
                    400: #cbd5e1,
                    500: #94a3b8,
                    600: #64748b,
                    700: #475569,
                    800: #334155,
                    900: #0f172a,
                ),
            // Xám bạc (Kim sinh Thủy)
            "neutral": (
                    100: #fafafa,
                    200: #f4f4f5,
                    300: #e4e4e7,
                    400: #d4d4d8,
                    500: #a1a1aa,
                    600: #71717a,
                    700: #52525b,
                    800: #3f3f46,
                    900: #27272a,
                ),
            // Kẽm
            "accent": (
                    100: #e0f2fe,
                    200: #bae6fd,
                    300: #7dd3fc,
                    400: #38bdf8,
                    500: #0ea5e9,
                    600: #0284c7,
                    700: #0369a1,
                    800: #075985,
                    900: #0c4a6e,
                ),
            // Xanh lơ
            "muted": (
                    100: #f3f4f6,
                    200: #e5e7eb,
                    300: #d1d5db,
                    400: #9ca3af,
                    500: #6b7280,
                    600: #4b5563,
                    700: #374151,
                    800: #1f2937,
                    900: #111827,
                ),
            // Khói
            "success": (
                    100: #dcfce7,
                    200: #bbf7d0,
                    300: #86efac,
                    400: #4ade80,
                    500: #22c55e,
                    600: #16a34a,
                    700: #15803d,
                    800: #166534,
                    900: #14532d,
                ),
            "warning": (
                100: #fef9c3,
                200: #fef08a,
                300: #fde047,
                400: #facc15,
                500: #eab308,
                600: #ca8a04,
                700: #a16207,
                800: #854d0e,
                900: #713f12,
            ),
            "danger": (
                100: #fee2e2,
                200: #fecaca,
                300: #fca5a5,
                400: #f87171,
                500: #ef4444,
                600: #dc2626,
                700: #b91c1c,
                800: #991b1b,
                900: #7f1d1d,
            ),
            "info": (
                100: #e0f2fe,
                200: #bae6fd,
                300: #7dd3fc,
                400: #38bdf8,
                500: #0ea5e9,
                600: #0284c7,
                700: #0369a1,
                800: #075985,
                900: #0c4a6e,
            ),
        ),

    // ----------------------------------------
    // 4. MỆNH HỎA (FIRE)
    // ----------------------------------------
    "fire": (
            "primary": (
                100: #fee2e2,
                200: #fecaca,
                300: #fca5a5,
                400: #f87171,
                500: #ef4444,
                600: #dc2626,
                700: #b91c1c,
                800: #991b1b,
                900: #7f1d1d,
            ),
            // Đỏ
            "secondary": (
                    100: #d1fae5,
                    200: #a7f3d0,
                    300: #6ee7b7,
                    400: #34d399,
                    500: #10b981,
                    600: #059669,
                    700: #047857,
                    800: #065f46,
                    900: #064e3b,
                ),
            // Xanh lá (Mộc sinh Hỏa)
            "neutral": (
                    100: #f5f5f4,
                    200: #e7e5e4,
                    300: #d6d3d1,
                    400: #a8a29e,
                    500: #78716c,
                    600: #57534e,
                    700: #44403c,
                    800: #292524,
                    900: #1c1917,
                ),
            // Đá ấm
            "accent": (
                    100: #ffedd5,
                    200: #fed7aa,
                    300: #fdba74,
                    400: #fb923c,
                    500: #f97316,
                    600: #ea580c,
                    700: #c2410c,
                    800: #9a3412,
                    900: #7c2d12,
                ),
            // Cam
            "muted": (
                    100: #fafafa,
                    200: #f4f4f5,
                    300: #e4e4e7,
                    400: #d4d4d8,
                    500: #a1a1aa,
                    600: #71717a,
                    700: #52525b,
                    800: #3f3f46,
                    900: #27272a,
                ),
            // Kẽm
            "success": (
                    100: #dcfce7,
                    200: #bbf7d0,
                    300: #86efac,
                    400: #4ade80,
                    500: #22c55e,
                    600: #16a34a,
                    700: #15803d,
                    800: #166534,
                    900: #14532d,
                ),
            "warning": (
                100: #fef9c3,
                200: #fef08a,
                300: #fde047,
                400: #facc15,
                500: #eab308,
                600: #ca8a04,
                700: #a16207,
                800: #854d0e,
                900: #713f12,
            ),
            "danger": (
                100: #fee2e2,
                200: #fecaca,
                300: #fca5a5,
                400: #f87171,
                500: #ef4444,
                600: #dc2626,
                700: #b91c1c,
                800: #991b1b,
                900: #7f1d1d,
            ),
            "info": (
                100: #e0f2fe,
                200: #bae6fd,
                300: #7dd3fc,
                400: #38bdf8,
                500: #0ea5e9,
                600: #0284c7,
                700: #0369a1,
                800: #075985,
                900: #0c4a6e,
            ),
        ),

    // ----------------------------------------
    // 5. MỆNH THỔ (EARTH)
    // ----------------------------------------
    "earth": (
            "primary": (
                100: #fef3c7,
                200: #fde68a,
                300: #fcd34d,
                400: #fbbf24,
                500: #f59e0b,
                600: #d97706,
                700: #b45309,
                800: #92400e,
                900: #78350f,
            ),
            // Nâu/Cam đất
            "secondary": (
                    100: #fee2e2,
                    200: #fecaca,
                    300: #fca5a5,
                    400: #f87171,
                    500: #ef4444,
                    600: #dc2626,
                    700: #b91c1c,
                    800: #991b1b,
                    900: #7f1d1d,
                ),
            // Đỏ (Hỏa sinh Thổ)
            "neutral": (
                    100: #f5f5f4,
                    200: #e7e5e4,
                    300: #d6d3d1,
                    400: #a8a29e,
                    500: #78716c,
                    600: #57534e,
                    700: #44403c,
                    800: #292524,
                    900: #1c1917,
                ),
            // Đá ấm
            "accent": (
                    100: #fef9c3,
                    200: #fef08a,
                    300: #fde047,
                    400: #facc15,
                    500: #eab308,
                    600: #ca8a04,
                    700: #a16207,
                    800: #854d0e,
                    900: #713f12,
                ),
            // Vàng cát
            "muted": (
                    100: #f3f4f6,
                    200: #e5e7eb,
                    300: #d1d5db,
                    400: #9ca3af,
                    500: #6b7280,
                    600: #4b5563,
                    700: #374151,
                    800: #1f2937,
                    900: #111827,
                ),
            // Khói đậm
            "success": (
                    100: #dcfce7,
                    200: #bbf7d0,
                    300: #86efac,
                    400: #4ade80,
                    500: #22c55e,
                    600: #16a34a,
                    700: #15803d,
                    800: #166534,
                    900: #14532d,
                ),
            "warning": (
                100: #fef9c3,
                200: #fef08a,
                300: #fde047,
                400: #facc15,
                500: #eab308,
                600: #ca8a04,
                700: #a16207,
                800: #854d0e,
                900: #713f12,
            ),
            "danger": (
                100: #fee2e2,
                200: #fecaca,
                300: #fca5a5,
                400: #f87171,
                500: #ef4444,
                600: #dc2626,
                700: #b91c1c,
                800: #991b1b,
                900: #7f1d1d,
            ),
            "info": (
                100: #e0f2fe,
                200: #bae6fd,
                300: #7dd3fc,
                400: #38bdf8,
                500: #0ea5e9,
                600: #0284c7,
                700: #0369a1,
                800: #075985,
                900: #0c4a6e,
            ),
        )
);
```

### \_positioning.scss (60 dòng)

```scss
// abstracts/placeholders/_positioning.scss

// ==========================================
// POSITIONING PLACEHOLDERS
// ==========================================

// 1. CĂN GIỮA TUYỆT ĐỐI
// Căn giữa 2 trục (Modal, Popup, Icon giữa khung hình)
%absCenter {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

// Căn giữa dọc (Icon input, Nút mũi tên Slider)
%absCenterY {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
}

// Căn giữa ngang (Tooltip, Badge nổi)
%absCenterX {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
}

// 2. PHỦ KÍN KHÔNG GIAN (COVER)
// Phủ kín phần tử cha (Overlay hình ảnh, Lớp phủ thẻ)
%absCover {
    position: absolute;
    inset: 0;
}

// Phủ kín toàn bộ màn hình trình duyệt (Modal Backdrop, Loading Screen)
%fixedCover {
    position: fixed;
    inset: 0;
}

// ==========================================
// BỔ SUNG TỪ KINH NGHIỆM THỰC CHIẾN
// ==========================================

// 3. PSEUDO-ELEMENTS (Tiết kiệm code khi viết ::before, ::after)
%absPseudo {
    content: "";
    position: absolute;
    display: block;
}

// 4. STICKY (Cố định khi cuộn)
// Dành cho Header, Table Head, hoặc Sidebar bám dính khi user cuộn trang
%stickyTop {
    position: sticky;
    top: 0;
    z-index: 10;
}
```

### \_reset-placeholders.scss (35 dòng)

```scss
// abstracts/_resets.scss
// dùng cho reactjs
// ==========================================
// RESETS (Module tĩnh triệt tiêu style mặc định)
// ==========================================

// Triệt tiêu style mặc định của thẻ ul, ol
%listReset {
    list-style: none;
    padding: 0;
    margin: 0;
}

// Triệt tiêu style mặc định của thẻ a
%linkReset {
    text-decoration: none;
    color: inherit;
}

// Triệt tiêu style mặc định của thẻ button
%buttonReset {
    border: none;
    background: transparent;
    padding: 0;
    cursor: pointer;
    outline: none;
}

// Triệt tiêu style mặc định của thẻ input
%inputReset {
    border: none;
    outline: none;
    background: transparent;
    width: 100%;
}
```

### \_theme-engine.scss (186 dòng)

```scss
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

### \_typography.scss (86 dòng)

```scss
// abstracts/placeholders/_typography.scss

// ==========================================
// TYPOGRAPHY & TEXT TRUNCATION
// ==========================================

// Cắt chữ hiển thị dấu 3 chấm nếu quá dài (1 dòng)
%textEllipsis {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

// Cắt chữ 3 chấm an toàn bên trong Flex Container
// (Bắt buộc phải có min-width: 0 để chống vỡ layout)
%textEllipsisFlex {
    flex: 1;
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

// Cắt chữ 2 dòng (Thường dùng cho Tiêu đề bài viết / Tên component)
%textClamp2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

// Cắt chữ 3 dòng (Thường dùng cho Đoạn mô tả / Trích dẫn ngắn)
%textClamp3 {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

// Cắt chữ 4 dòng (Dùng cho các khối nội dung rộng hơn)
%textClamp4 {
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

// ==========================================
// TEXT BEHAVIORS (Hành vi văn bản)
// ==========================================

// Ép buộc ngắt dòng khi gặp chuỗi ký tự quá dài (như URL)
%textBreak {
    word-break: break-word;
    overflow-wrap: break-word;
}

// Ngăn chặn rớt dòng trong mọi trường hợp (Dùng cho Badge, Tag)
%textNoWrap {
    white-space: nowrap;
}

// Xóa khoảng cách thừa của đoạn văn cuối cùng trong một khối
%textNoMarginBottom {
    > *:last-child {
        margin-bottom: 0;
    }
}

// ==========================================
// ACCESSIBILITY & SEO
// ==========================================

// Ẩn phần tử UI nhưng không làm mất khỏi trình đọc màn hình (Tốt cho SEO / Accessibility)
// Dùng cho label của ô input search nếu thiết kế chỉ có icon mà không có text hiển thị
%srOnly {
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
```

### \_ui-placeholders.scss (146 dòng)

```scss
// scss/abstracts/_ui-placeholders.scss
// Bộ Placeholder UI dùng chung cho toàn bộ hệ thống Bento Grid (Tầng Abstracts - không tự sinh CSS thừa)
@use "flex-box";
@use "typography";
@use "animations";

// ==========================================
// 1. KHỐI BENTO CARD & BỀ MẶT (SURFACES)
// ==========================================

// Khối Bento chính (Nền trắng/tối chủ đạo, đổ bóng nhẹ, bo 2.4rem)
%bentoCard {
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    border-radius: 2.4rem;
    box-shadow: 0 0.4rem 1.6rem var(--shadow-color);
    @extend %transTheme;
}

// Khối Bento nổi bật (Dùng cho Modal, Sticky Bar, Khối tiêu điểm)
%bentoCardElevated {
    background-color: var(--body-bg);
    border: 1.5px solid var(--primary-color);
    border-radius: 2.6rem;
    box-shadow: 0 1.2rem 3.2rem var(--shadow-color);
    @extend %transTheme;
}

// Khối Bento con bên trong Card lớn (Nền surface, bo 1.8rem)
%bentoSubCard {
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-radius: 1.8rem;
    @extend %transTheme;
}

// Hiệu ứng tương tác chuẩn cho mọi Card bấm được (Hover nhấc nhẹ + viền màu mệnh)
%bentoInteractive {
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        transform: translateY(-2px);
        box-shadow: 0 0.8rem 2rem var(--shadow-color);
    }
}

// ==========================================
// 2. BADGE, PILL & NÚT CHIP LỌC
// ==========================================

// Nhãn viên thuốc cơ bản (Badge / Tag)
%pillBadge {
    @extend %inlineFlexCenter;
    gap: 0.6rem;
    padding: 0.35rem 1.1rem;
    border-radius: 99.9rem;
    font-size: 1.2rem;
    font-weight: 800;
    @extend %textNoWrap;
    @extend %transTheme;
}

// Nhãn viên thuốc nền nhạt theo màu Mệnh đang chọn
%pillPrimarySoft {
    @extend %pillBadge;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1px solid var(--primary-color);
    color: var(--primary-color);
}

// Nút Chip lọc chuẩn (Dùng cho Hoàng/Hắc Đạo, 4 mùa, 64 quẻ, 78 lá, Từ điển, Profile)
%filterChip {
    @extend %inlineFlexCenter;
    gap: 0.65rem;
    height: 3.6rem;
    padding: 0 1.4rem;
    border-radius: 99.9rem;
    background-color: var(--bg-surface);
    border: 1.5px solid var(--border-color);
    font-size: 1.25rem;
    font-weight: 800;
    color: var(--text-color);
    cursor: pointer;
    @extend %textNoWrap;
    @extend %transInteractive;

    &:hover,
    &:focus-visible,
    &.is-active,
    &[aria-pressed="true"] {
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: #ffffff;
    }
}

// ==========================================
// 3. Ô NHẬP LIỆU, WATERMARK & SCROLLBAR
// ==========================================

// Ô Input / Select chuẩn Bento
%bentoInput {
    width: 100%;
    height: 4.6rem;
    padding: 0 1.5rem;
    background-color: var(--bg-surface);
    border: 1.5px solid var(--border-color);
    border-radius: 1.4rem;
    font-size: 1.4rem;
    font-weight: 700;
    color: var(--text-color);
    @extend %transTheme;

    &:focus {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }
}

// Hình bóng chìm Con Giáp / Icon góc dưới phải thẻ Bento
%bentoWatermark {
    position: absolute;
    right: -0.6rem;
    bottom: -0.6rem;
    object-fit: contain;
    opacity: 0.12;
    filter: var(--zodiac-filter);
    transform: rotate(-10deg);
    pointer-events: none;
    z-index: 1;
    @extend %transWatermark;
}

// Ẩn thanh cuộn ngang/dọc cho Carousel & Nav trượt mượt trên Mobile
%hideScrollbar {
    scrollbar-width: none;

    &::-webkit-scrollbar {
        display: none;
    }
}
```

### \_variables.scss (82 dòng)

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

## base folder tổng 1149 dòng

### \_index.scss (5 dòng)

```scss
@forward "./reset";
@forward "./base";
@forward "./grid";
@forward "./utils";
@forward "./keyframes";
```

### \_base.scss (160 dòng)

```scss
/* ==========================================================================
   CSS CƠ SỞ (BASE CSS)
   Cấu trúc reset mặc định và định dạng nền tảng cho tài liệu.
   ========================================================================== */
@use "../abstracts/" as abs;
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
```

### \_grid.scss (87 dòng)

```scss
// scss/base/_grid.scss
@use "sass:math";
@use "sass:map";
@use "../abstracts" as abs;

// 1. Base Container & Row
.container-fluid {
    --grid-gutter-x: #{abs.$grid-gutter-width};
    --grid-gutter-y: 0;
    width: 100%;
    margin-left: auto;
    margin-right: auto;
    padding-left: calc(var(--grid-gutter-x) * 0.5);
    padding-right: calc(var(--grid-gutter-x) * 0.5);
}

.container {
    @extend .container-fluid;
    max-width: abs.$container-max-width-custom;
    // Max-width sẽ được xử lý trong loop breakpoint
}

.row {
    display: flex;
    flex-wrap: wrap;
    margin-top: calc(var(--grid-gutter-y) * -1);
    margin-left: calc(var(--grid-gutter-x) * -0.5);
    margin-right: calc(var(--grid-gutter-x) * -0.5);

    > * {
        margin-top: var(--grid-gutter-y);
        padding-left: calc(var(--grid-gutter-x) * 0.5);
        padding-right: calc(var(--grid-gutter-x) * 0.5);
    }
}

.col {
    flex: 1 0 0%;
}

// 2. Mixins for generating classes
@mixin make-columns($infix: "") {
    @for $i from 1 through abs.$grid-columns {
        .col#{$infix}-#{$i} {
            flex: 0 0 auto;
            width: math.div(100%, abs.$grid-columns) * $i;
        }
    }
}

@mixin make-offsets($infix: "") {
    @for $i from 0 through abs.$grid-columns {
        .offset#{$infix}-#{$i} {
            margin-left: if(sass($i > 0): math.div(100%, abs.$grid-columns) * $i; else: 0);
        }
    }
}

// 3. Execution
@include make-columns("");
@include make-offsets("");

// 4. Breakpoint Loop (Đã fix để chạy hoàn hảo với mixins)
@each $breakpoint, $dimension in abs.$grid-breakpoints {
    // Desktop-First: Điểm ngắt 0px (xs) không có ý nghĩa với max-width, nên bỏ qua
    @if $dimension != 0 {
        // Đổi "abs.breakpoint" thành "abs.screen" theo đúng file mixins
        @include abs.screen($breakpoint) {
            .container {
                max-width: map.get(abs.$container-max-widths, $breakpoint);
            }

            // Gọi hàm get-infix từ mixins thay vì tự nối chuỗi thủ công
            $infix: abs.get-infix($breakpoint);

            @include make-columns($infix);
            @include make-offsets($infix);

            @each $i, $ratio in abs.$gutters {
                .g#{$infix}-#{$i},
                .gx#{$infix}-#{$i} {
                    --grid-gutter-x: #{abs.$grid-gutter-width * $ratio};
                }
            }
        }
    }
}
```

### \_keyframes.scss (710 dòng)

```scss
// scss/base/_keyframes.scss
// Gom toàn bộ @keyframes của hệ thống về đúng tầng Base theo kiến trúc 7-1

// ==========================================================================
// 1. KEYFRAMES CƠ BẢN CỦA HỆ THỐNG (HEADER, DROPDOWN, THEME)
// ==========================================================================

// 1.1. Hiệu ứng Fade-in (Xuất hiện nhẹ nhàng cho Dropdown Header & Modal)
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(1rem);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

// 1.2. Hiệu ứng Float (Nhấp nhô như sóng nước - Dùng cho hành Thủy)
@keyframes float {
    0%,
    100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-1rem);
    }
}

// 1.3. Hiệu ứng Pulse (Nhịp đập năng lượng - Dùng cho hành Hỏa & Node Ngũ Hành)
@keyframes pulse {
    0%,
    100% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.05);
    }
}

// 1.4. Hiệu ứng Shake (Rung cảnh báo lỗi)
@keyframes shake {
    0%,
    100% {
        translate: 0;
    }
    25%,
    75% {
        translate: 0.4rem;
    }
    50% {
        translate: -0.4rem;
    }
}

// 1.5. Hiệu ứng xoay vòng Tương Sinh Ngũ Hành (360 độ)
@keyframes wuxingCycleSpin {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}

// ==========================================================================
// 2. KEYFRAMES 6 CUNG KHỔNG MINH LỤC DIỆU (TẦNG 1 & BẢNG 12 GIỜ TẦNG 2)
// ==========================================================================

// 2.1. Đại An (Cỏ 4 lá may mắn): Nhịp thở sinh khí & xoay nhẹ đón nắng
@keyframes lucdieuCloverBreathe {
    0%,
    100% {
        transform: scale(1) rotate(0deg);
    }
    50% {
        transform: scale(1.15) rotate(12deg);
    }
}

// 2.2. Lưu Niên (Đồng hồ cát): Nhịp cát rơi nhấp nhẹ rồi xoay lật 180 độ
@keyframes lucdieuHourglass {
    0%,
    65% {
        transform: translateY(0) rotate(0deg);
    }
    30% {
        transform: translateY(2px) rotate(0deg);
    }
    85%,
    100% {
        transform: translateY(0) rotate(180deg);
    }
}

// 2.3. Tốc Hỷ (Ngôi sao băng): Bay vút chéo lên góc phải báo tin vui
@keyframes lucdieuShootingStar {
    0%,
    100% {
        transform: translate(0, 0) scale(1);
    }
    50% {
        transform: translate(3px, -3px) scale(1.14);
    }
}

// 2.4. Xích Khẩu (Mây sấm chớp): Rung tia sét cảnh báo khẩu thiệt
@keyframes lucdieuThunderFlash {
    0%,
    100% {
        transform: translate(0, 0) scale(1);
    }
    15% {
        transform: translate(-1.5px, 1px) scale(1.1);
    }
    30% {
        transform: translate(1.5px, -1px) scale(1.08);
    }
    45% {
        transform: translate(0, 0) scale(1);
    }
}

// 2.5. Tiểu Cát (Cỏ 3 lá có cuống): Đong đưa mềm mại quanh gốc cuống lá
@keyframes lucdieuCloverSway {
    0%,
    100% {
        transform: rotate(-10deg);
    }
    50% {
        transform: rotate(10deg);
    }
}

// 2.6. Không Vong (Vòng tròn nét đứt): Xoay tròn 360 độ liên tục
@keyframes lucdieuRingSpin {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}

// ==========================================================================
// 3. KEYFRAMES 6 NHÓM THỜI TIẾT CỦA 24 TIẾT KHÍ (THÔNG TIN TIẾT KHÍ)
// ==========================================================================

// 3.1. Nhóm Gió & Khí thu (Lập Thu, Xử Thử, Lập Đông): Lướt ngang bồng bềnh theo làn gió
@keyframes termWindBreeze {
    0%,
    100% {
        transform: translateX(0) rotate(0deg);
    }
    35% {
        transform: translateX(3px) rotate(6deg);
    }
    70% {
        transform: translateX(-2px) rotate(-4deg);
    }
}

// 3.2. Nhóm Mưa & Sương giáng (Vũ Thủy, Cốc Vũ, Bạch Lộ, Hàn Lộ, Sương Giáng): Giọt nước/sương rơi
@keyframes termRainDrop {
    0%,
    100% {
        transform: translateY(0) scale(1);
    }
    50% {
        transform: translateY(2.5px) scale(1.06);
    }
}

// 3.3. Nhóm Nắng hạ & Nhiệt kế (Lập Hạ, Hạ Chí, Tiểu Thử, Đại Thử, Tiểu Hàn, Đại Hàn): Tỏa nhiệt nhịp nhàng
@keyframes termSunRadiate {
    0%,
    100% {
        transform: scale(1) rotate(0deg);
    }
    50% {
        transform: scale(1.14) rotate(8deg);
    }
}

// 3.4. Nhóm Sấm xuân (Kinh Trập): Chớp giật thức tỉnh mùa xuân
@keyframes termThunderBolt {
    0%,
    100% {
        transform: translate(0, 0) scale(1);
    }
    20% {
        transform: translate(-1.5px, 1.5px) scale(1.12);
    }
    40% {
        transform: translate(1.5px, -1px) scale(1.06);
    }
    60% {
        transform: translate(0, 0) scale(1);
    }
}

// 3.5. Nhóm Mầm xuân & Bông lúa (Lập Xuân, Thanh Minh, Tiểu Mãn, Mang Chủng): Đong đưa sinh trưởng
@keyframes termSproutSway {
    0%,
    100% {
        transform: rotate(-8deg) scale(1);
    }
    50% {
        transform: rotate(8deg) scale(1.06);
    }
}

// 3.6. Nhóm Tuyết đông & Cân bằng Âm Dương (Tiểu Tuyết, Đại Tuyết, Xuân Phân, Thu Phân, Đông Chí)
@keyframes termSnowFloat {
    0%,
    100% {
        transform: translateY(0) rotate(-6deg);
    }
    50% {
        transform: translateY(-2.5px) rotate(6deg);
    }
}

// ==========================================================================
// 4. KEYFRAMES ICON HOÀNG ĐẠO (MẶT TRỜI) & HẮC ĐẠO (TRĂNG KHUYẾT)
// ==========================================================================

// 4.1. Hoàng Đạo (Mặt trời tỏa sáng xoay nhẹ)
@keyframes daoSunSpin {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}

// 4.2. Hắc Đạo (Trăng khuyết nghiêng nhịp nhẹ)
@keyframes daoMoonRock {
    0%,
    100% {
        transform: rotate(-10deg) scale(1);
    }
    50% {
        transform: rotate(10deg) scale(1.06);
    }
}

// ==========================================================================
// 5. KEYFRAMES KINH DỊCH (3 XU 3D, XẾP 6 HÀO) & TAROT (QUẠT BÀI, LẬT 3D)
// ==========================================================================
@keyframes coinToss3D {
    0% {
        transform: translateY(0) rotateY(0deg) rotateX(0deg) scale(1);
    }
    45% {
        transform: translateY(-2.4rem) rotateY(540deg) rotateX(180deg) scale(1.12);
    }
    100% {
        transform: translateY(0) rotateY(1080deg) rotateX(360deg) scale(1);
    }
}

@keyframes hexLineReveal {
    from {
        opacity: 0;
        transform: translateY(0.8rem) scaleX(0.75);
    }
    to {
        opacity: 1;
        transform: translateY(0) scaleX(1);
    }
}

@keyframes tarotShufflePulse {
    0% {
        transform: translateX(0) translateY(0) rotate(0deg) scale(1);
    }
    40% {
        transform: translateX(var(--shuffle-dx, 0px)) translateY(-1.2rem) rotate(0deg) scale(0.96);
    }
    70% {
        transform: translateX(calc(var(--shuffle-dx, 0px) * -0.35)) translateY(0.4rem) rotate(var(--fan-angle, 0deg))
            scale(1.02);
    }
    100% {
        transform: translateY(var(--fan-y, 0px)) rotate(var(--fan-angle, 0deg)) scale(1);
    }
}

@keyframes tarotResultSlideIn {
    from {
        opacity: 0.35;
        transform: translateY(1rem);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

// ==========================================================================
// 6. KEYFRAMES DÙNG CHUNG CHO BIỂU ĐỒ NHỊP SINH HỌC & ICON TƯƠNG TÁC
// ==========================================================================
@keyframes utilWaveDraw {
    to {
        stroke-dashoffset: 0;
    }
}

@keyframes baziIconHoverBounce {
    0%,
    100% {
        transform: translateY(0) scale(1) rotate(0deg);
    }
    50% {
        transform: translateY(-2.5px) scale(1.15) rotate(8deg);
    }
}

@keyframes bioLiquidRise {
    from {
        height: 8%;
    }
    to {
        height: var(--bio-fill, 50%);
    }
}

@keyframes bioWaveFlow {
    from {
        transform: translateX(0);
    }
    to {
        transform: translateX(-50%);
    }
}

@keyframes bioHeartbeat {
    0%,
    100% {
        transform: scale(1);
    }
    14% {
        transform: scale(1.1);
    }
    26% {
        transform: scale(0.98);
    }
    38% {
        transform: scale(1.07);
    }
    52% {
        transform: scale(1);
    }
}

@keyframes bioEcgSweep {
    from {
        stroke-dashoffset: 138;
    }
    to {
        stroke-dashoffset: 0;
    }
}

// ==========================================================================
// 7. KEYFRAMES NHỊP SINH HỌC MINI TRÊN TRANG PROFILE
// ==========================================================================
@keyframes profileBioBarFill {
    from {
        width: 0;
        opacity: 0.4;
    }
    to {
        width: var(--bio-target, 50%);
        opacity: 1;
    }
}

@keyframes profileBioShimmer {
    0%,
    60% {
        transform: translateX(-100%);
    }
    100% {
        transform: translateX(150%);
    }
}

@keyframes profileBioCriticalPulse {
    0%,
    100% {
        opacity: 1;
    }
    50% {
        opacity: 0.45;
    }
}

// ==========================================================================
// 8. KEYFRAMES ICON STAT CARD TRANG CHI TIẾT (DETAIL & NUMEROLOGY DETAIL)
// ==========================================================================
@keyframes detailIconSpin {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}

@keyframes detailIconTwinkle {
    0%,
    100% {
        transform: scale(1) rotate(0deg);
        opacity: 1;
    }
    50% {
        transform: scale(1.14) rotate(8deg);
        opacity: 0.72;
    }
}

@keyframes detailIconFloat {
    0%,
    100% {
        transform: translateY(0) scale(1);
    }
    50% {
        transform: translateY(-2.5px) scale(1.05);
    }
}

@keyframes clockRadarPulse {
    0% {
        transform: scale(0.45);
        opacity: 0.85;
    }
    70% {
        transform: scale(3.2);
        opacity: 0;
    }
    100% {
        transform: scale(3.2);
        opacity: 0;
    }
}

// ==========================================================================
// 9. KEYFRAMES BIỂU ĐỒ NHỊP CÁT KHÍ 7 NGÀY (WEEK.HTML)
// ==========================================================================
@keyframes weekPulseBarRise {
    from {
        height: 0%;
        opacity: 0.35;
    }
    to {
        height: var(--pulse-target, 50%);
        opacity: 1;
    }
}

@keyframes weekPulseShimmer {
    0%,
    55% {
        transform: translateY(130%);
    }
    100% {
        transform: translateY(-150%);
    }
}

// ==========================================================================
// 10. KEYFRAMES TRANG LỊCH NĂM (YEAR.HTML)
// ==========================================================================
@keyframes yearCardReveal {
    from {
        opacity: 0;
        transform: translateY(1.4rem) scale(0.985);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

@keyframes yearZodiacFloat {
    0%,
    100% {
        transform: translateY(0) rotate(0deg);
    }
    50% {
        transform: translateY(-0.45rem) rotate(3deg);
    }
}

// ==========================================================================
// 11. KEYFRAMES TRANG SỰ KIỆN & LỄ TẾT (FESTIVAL.HTML)
// ==========================================================================
@keyframes festivalBellRing {
    0%,
    100% {
        transform: rotate(0deg);
    }
    20% {
        transform: rotate(15deg);
    }
    40% {
        transform: rotate(-13deg);
    }
    60% {
        transform: rotate(9deg);
    }
    80% {
        transform: rotate(-6deg);
    }
}

@keyframes festivalPopCheck {
    0% {
        transform: scale(0.55);
    }
    65% {
        transform: scale(1.22);
    }
    100% {
        transform: scale(1);
    }
}

// ==========================================================================
// 12. KEYFRAMES NHẬT CHỦ NGŨ HÀNH (BAZI.HTML)
// ==========================================================================
@keyframes baziFireFlicker {
    0%,
    100% {
        transform: scale(1, 1) rotate(0deg);
    }
    25% {
        transform: scale(0.96, 1.08) rotate(-3deg);
    }
    55% {
        transform: scale(1.05, 0.97) rotate(3deg);
    }
    80% {
        transform: scale(0.98, 1.05) rotate(-1.5deg);
    }
}

// ==========================================================================
// 13. KEYFRAMES MODAL DÙNG CHUNG (.day-term-modal)
// ==========================================================================
@keyframes modalBackdropIn {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

@keyframes modalDialogPop {
    from {
        opacity: 0;
        transform: translateY(1.4rem) scale(0.965);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

// ==========================================================================
// 14. KEYFRAMES HƯỚNG XUẤT HÀNH & VISUAL MODAL DÙNG CHUNG
// ==========================================================================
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

@keyframes utilBellRingStrong {
    0%,
    100% {
        transform: rotate(0deg);
    }
    10% {
        transform: rotate(18deg);
    }
    20% {
        transform: rotate(-16deg);
    }
    30% {
        transform: rotate(14deg);
    }
    40% {
        transform: rotate(-12deg);
    }
    50% {
        transform: rotate(8deg);
    }
    60% {
        transform: rotate(-5deg);
    }
    70% {
        transform: rotate(0deg);
    }
}

@keyframes utilBellRingGentle {
    0%,
    100% {
        transform: rotate(0deg);
    }
    20% {
        transform: rotate(13deg);
    }
    40% {
        transform: rotate(-11deg);
    }
    60% {
        transform: rotate(8deg);
    }
    80% {
        transform: rotate(-5deg);
    }
}

@keyframes utilBellNudge {
    0%,
    100% {
        transform: rotate(0deg);
    }
    28% {
        transform: rotate(12deg);
    }
    58% {
        transform: rotate(-10deg);
    }
    82% {
        transform: rotate(5deg);
    }
}

@keyframes utilBellWave {
    0% {
        transform: scale(0.92);
        opacity: 0.65;
    }
    100% {
        transform: scale(1.65);
        opacity: 0;
    }
}

@keyframes utilRepeatSpin {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(180deg);
    }
}
```

### \_reset.scss (129 dòng)

```scss
/* http://meyerweb.com/eric/tools/css/reset/ 
   v2.0 | 20110126
   License: none (public domain)
*/

html,
body,
div,
span,
applet,
object,
iframe,
h1,
h2,
h3,
h4,
h5,
h6,
p,
blockquote,
pre,
a,
abbr,
acronym,
address,
big,
cite,
code,
del,
dfn,
em,
img,
ins,
kbd,
q,
s,
samp,
small,
strike,
strong,
sub,
sup,
tt,
var,
b,
u,
i,
center,
dl,
dt,
dd,
ol,
ul,
li,
fieldset,
form,
label,
legend,
table,
caption,
tbody,
tfoot,
thead,
tr,
th,
td,
article,
aside,
canvas,
details,
embed,
figure,
figcaption,
footer,
header,
hgroup,
menu,
nav,
output,
ruby,
section,
summary,
time,
mark,
audio,
video {
    margin: 0;
    padding: 0;
    border: 0;
    font-size: 100%;
    font: inherit;
    vertical-align: baseline;
}
/* HTML5 display-role reset for older browsers */
article,
aside,
details,
figcaption,
figure,
footer,
header,
hgroup,
menu,
nav,
section {
    display: block;
}
body {
    line-height: 1;
}
ol,
ul {
    list-style: none;
}
blockquote,
q {
    quotes: none;
}
blockquote:before,
blockquote:after,
q:before,
q:after {
    content: "";
    content: none;
}
table {
    border-collapse: collapse;
    border-spacing: 0;
}
```

### utils.scss (30 dòng)

```scss
/* ==========================================================================
   TIỆN ÍCH (UTILITIES)
   Tự động sinh các lớp bổ trợ điều khiển hiển thị (display classes).
   ========================================================================== */

@use "../abstracts" as abs;

@mixin make-display($breakpoint: null) {
    // Phân tích nội suy tiền tố một cách an toàn
    $infix: if(
        sass($breakpoint != null): "-#{$breakpoint}" ; else: "",
    );

    @each $display in abs.$display-values {
        .d#{$infix}-#{$display} {
            display: $display !important;
        }
    }
}

// 1. Gọi lớp tiện ích hiển thị cho viewport tiêu chuẩn
@include make-display();

// 2. Khởi tạo các lớp tiện ích tương ứng với từng breakpoint
@each $breakpoint, $dimension in abs.$grid-breakpoints {
    @media (max-width: ($dimension - 0.02px)) {
        @include make-display($breakpoint);
    }
}
```

## components folder tổng 11362 dòng

### \_index.scss (22 dòng)

```scss
// Trong scss/components/_index.scss
@forward "./button";
@forward "./logo-header";
@forward "./date-time";
@forward "./bloc-card";
@forward "./fengshui-card";
@forward "./clock-hero";
@forward "./clock-pillars";
@forward "./clock-zodiac";
@forward "./week-calendar";
@forward "./month-calendar";
@forward "./converter-modal";
@forward "./festival-calendar";
@forward "./iching-card";
@forward "./tarot-card";
@forward "./numerology-card";
@forward "./segmented-control";
@forward "./element-icons";
@forward "./bento-picker";
@forward "./bento-tooltip";
@forward "./term-modal";
@forward "./quick-search";
```

### \_bento-picker.scss (286 dòng)

```scss
// scss/components/_bento-picker.scss
// Custom Bento Dropdown Picker dùng chung cho Ngày, Tháng, Năm (Hướng A), Canh Giờ & Danh sách
@use "../abstracts" as abs;

.bento-picker {
    position: relative;
    min-width: 0;

    &__summary {
        @extend %flexBetween;
        gap: 0.8rem;
        height: 4.8rem;
        padding: 0 1.4rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 1.4rem;
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        user-select: none;
        list-style: none;
        @extend %transTheme;

        &::-webkit-details-marker {
            display: none;
        }

        &:hover {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
        }
    }

    &--sm &__summary {
        height: 4rem;
        padding: 0 1.2rem;
        border-radius: 1.2rem;
        font-size: 1.32rem;
    }

    &__summary-text {
        @extend %textEllipsis;
    }

    &__arrow {
        width: 1.5rem;
        height: 1.5rem;
        filter: var(--icon-filter);
        @extend %flexItemFixed;
        @extend %transBurgerBar;
    }

    &[open] &__summary {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &[open] &__arrow {
        transform: rotate(180deg);
    }

    &__popover {
        @extend %bentoCard;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        left: 0;
        z-index: 90;
        width: max-content;
        min-width: 28rem;
        max-width: calc(100vw - 3.2rem);
        padding: 1.4rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 2rem;
        box-shadow:
            0 1.8rem 4rem rgba(15, 23, 42, 0.14),
            0 0.4rem 1.2rem var(--shadow-color);

        &--days {
            min-width: 30.8rem;
        }

        &--months {
            min-width: 31.6rem;
        }

        &--years {
            min-width: 32.8rem;
        }

        &--hours {
            min-width: 36rem;
        }

        &--align-right {
            right: 0;
            left: auto;
            min-width: 31rem;

            @include abs.screen(md) {
                left: 0;
                right: auto;
            }
        }

        @include abs.screen(sm) {
            min-width: 100%;
            width: 100%;
        }
    }

    &__head {
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--text-muted);
        text-align: center;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        margin-bottom: 1rem;
        padding-bottom: 0.7rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__search-wrap {
        margin-bottom: 0.9rem;
    }

    &__search {
        width: 100%;
        height: 3.7rem;
        padding: 0 1.2rem;
        border-radius: 1.1rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.28rem;
        font-weight: 600;
        color: var(--text-color);
        @extend %transTheme;

        &:focus {
            outline: none;
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            box-shadow: 0 0 0 3px var(--primary-soft-bg);
        }
    }

    &__nav {
        @extend %flexBetween;
        margin-bottom: 0.9rem;
        padding-bottom: 0.7rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__step {
        @extend %inlineFlexCenter;
        width: 3.1rem;
        height: 3.1rem;
        border-radius: 0.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--text-color);
        cursor: pointer;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__range {
        font-size: 1.32rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__grid {
        display: grid;
        gap: 0.45rem;

        &--days {
            grid-template-columns: repeat(7, 1fr);
        }

        &--months {
            grid-template-columns: repeat(3, 1fr);
            gap: 0.55rem;
        }

        &--years {
            grid-template-columns: repeat(3, 1fr);
            gap: 0.55rem;
        }

        &--hours {
            grid-template-columns: repeat(2, 1fr);
            gap: 0.5rem;

            @include abs.screen(sm) {
                grid-template-columns: 1fr;
            }
        }
    }

    &__list {
        @extend %flexColumn;
        gap: 0.45rem;
    }

    &__full-row {
        grid-column: 1 / -1;
    }

    &__option {
        @extend %inlineFlexCenter;
        width: 100%;
        min-height: 3.7rem;
        padding: 0.55rem 0.75rem;
        background-color: transparent;
        border: 1px solid transparent;
        border-radius: 1.05rem;
        font-size: 1.32rem;
        font-weight: 700;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        transition:
            background-color 0.2s ease,
            border-color 0.2s ease,
            color 0.2s ease;

        &--stack {
            flex-direction: column;
            gap: 0.15rem;
            min-height: 4.8rem;
            padding: 0.65rem 0.6rem;
        }

        &--row {
            justify-content: space-between;
            padding: 0.85rem 1.15rem;
            gap: 1rem;
        }

        &--dashed {
            background-color: var(--bg-surface);
            border: 1px dashed var(--border-color);
            margin-bottom: 0.25rem;
        }

        small {
            font-size: 1.1rem;
            font-weight: 600;
            color: var(--text-muted);
        }

        &:hover:not(:disabled) {
            background-color: var(--primary-soft-bg, var(--bg-surface));
            border-color: color-mix(in srgb, var(--primary-color) 35%, transparent);
            color: var(--primary-color);
        }

        &:disabled {
            opacity: 0.3;
            cursor: not-allowed;
        }

        &.is-selected {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1rem var(--shadow-color);

            small {
                color: rgba(255, 255, 255, 0.88);
            }
        }
    }
}
```

### \_bento-tooltip.scss (122 dòng)

```scss
// scss/components/_bento-tooltip.scss
// Component Bento Tooltip 3 tầng dùng chung toàn web (Day, Year, Bazi, Utilities)
@use "../abstracts" as abs;

.has-bento-tooltip {
    position: relative;
    overflow: visible;

    .bento-tooltip {
        @extend %flexColumn;
        @extend %transBentoTooltip;
        position: absolute;
        bottom: calc(100% + 1.1rem);
        left: 50%;
        transform: translateX(-50%) translateY(0.6rem);
        z-index: 80;
        width: 31rem;
        max-width: calc(100vw - 3.2rem);
        padding: 1.3rem 1.5rem;
        background-color: var(--tooltip-bg, var(--body-bg));
        color: var(--tooltip-text, var(--text-color));
        border: 1.5px solid var(--tooltip-border, var(--primary-color));
        border-radius: 1.6rem;
        box-shadow:
            0 1.4rem 3rem var(--shadow-color),
            0 0 0 3px var(--body-bg);
        align-items: flex-start;
        gap: 0.65rem;
        text-align: left;
        white-space: normal;
        opacity: 0;
        visibility: hidden;
        pointer-events: none;

        &::after {
            content: "";
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translateX(-50%);
            border-width: 0.65rem;
            border-style: solid;
            border-color: var(--tooltip-border, var(--primary-color)) transparent transparent transparent;
        }

        &__title {
            display: block;
            font-size: 1.35rem;
            font-weight: 800;
            line-height: 1.3;
            color: var(--primary-color);
        }

        &__desc {
            display: block;
            font-size: 1.25rem;
            font-weight: 600;
            line-height: 1.5;
            color: var(--tooltip-text, var(--text-color));
        }

        &__tag {
            @extend %pillBadge;
            max-width: 100%;
            height: auto;
            white-space: normal;
            text-align: left;
            gap: 0.45rem;
            margin-top: 0.2rem;
            padding: 0.35rem 1.1rem;
            background-color: var(--primary-color);
            color: #ffffff;
            font-size: 1.15rem;
            line-height: 1.3;
            box-shadow: 0 0.3rem 0.8rem var(--shadow-color);
        }
    }

    // Canh mép trái / phải chống tràn khung lưới Bento
    &--left .bento-tooltip {
        left: 0;
        transform: translate(0, 0.6rem);

        &::after {
            left: 2.8rem;
            transform: none;
        }
    }

    &--right .bento-tooltip {
        left: auto;
        right: 0;
        transform: translate(0, 0.6rem);

        &::after {
            left: auto;
            right: 2.8rem;
            transform: none;
        }
    }

    @media (hover: hover) {
        &:hover,
        &:focus-visible {
            z-index: 45;

            > .bento-tooltip {
                opacity: 1;
                visibility: visible;
                transform: translateX(-50%) translateY(0);
                transition-delay: 0.14s;
            }
        }

        &--left:hover > .bento-tooltip,
        &--left:focus-visible > .bento-tooltip,
        &--right:hover > .bento-tooltip,
        &--right:focus-visible > .bento-tooltip {
            transform: translate(0, 0);
        }
    }
}
```

### \_bloc-card.scss (376 dòng)

```scss
// scss/components/_bloc-card.scss
@use "../abstracts" as abs;

.bloc-card {
    @extend %bentoCard;
    @extend %flexColumn;
    gap: 1.4rem;
    padding: 2rem;

    @include abs.screen(sm) {
        padding: 1.4rem;
        border-radius: 1.8rem;
    }

    // 1. Tầng Đầu: Tháng/Năm bên trái - Số Ngày Dương khổng lồ bên phải
    &__top {
        @extend %flexBetween;
        align-items: flex-start;
        gap: 1.6rem;
    }

    &__month-box {
        @extend %flexColumn;
        align-items: flex-start;
        gap: 0.4rem;
    }

    &__year-badge {
        @extend %pillBadge;
        padding: 0.4rem 1.4rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.8rem;
        letter-spacing: 0.05em;
    }

    &__month-vn {
        font-size: 2rem;
        font-weight: 800;
        color: var(--primary-color);
        text-transform: uppercase;
        margin-top: 0.4rem;
        @extend %transTheme;

        @include abs.screen(sm) {
            font-size: 1.7rem;
        }
    }

    &__month-en {
        font-size: 1.5rem;
        font-style: italic;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__day-status {
        @extend %pillBadge;
        margin-top: 0.4rem;
        padding: 0.4rem 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-weight: 600;
        color: var(--text-color);
    }

    &__date-hero {
        position: relative;
        @extend %flexColumn;
        align-items: flex-end;
    }

    &__share-btn {
        @extend %inlineFlexCenter;
        width: 3.6rem;
        height: 3.6rem;
        border-radius: 1rem;
        background-color: var(--bg-surface);
        color: var(--text-muted);
        @extend %transInteractive;

        &:hover {
            color: var(--primary-color);
            transform: translateY(-1px);
        }
    }

    &__solar-num {
        font-size: 8.8rem;
        font-weight: 800;
        line-height: 0.95;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
        @extend %transTheme;

        @include abs.screen(sm) {
            font-size: 6.8rem;
        }
    }

    // 2. Tầng Giữa: Khung Ảnh 16:9 + Overlay Góc Dưới Phải
    &__media {
        position: relative;
        width: 100%;
        aspect-ratio: 16 / 9;
        border-radius: 1.6rem;
        overflow: hidden;
        border: 1px solid var(--border-color);
        background-color: var(--bg-surface);
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);

            .bloc-card__img {
                transform: scale(1.03);
            }
        }
    }

    &__media-link {
        display: block;
        width: 100%;
        height: 100%;
        cursor: pointer;
    }

    &__img {
        @extend %imgCover;
        transition: transform 0.45s ease;
    }

    &__overlay {
        position: absolute;
        right: 1rem;
        bottom: 1rem;
        z-index: 5;
        @extend %flexColumn;
        align-items: flex-end;
        gap: 0.6rem;
        max-width: calc(100% - 2rem);
        pointer-events: none;

        @include abs.screen(sm) {
            right: 0.8rem;
            bottom: 0.8rem;
            gap: 0.4rem;
            max-width: calc(100% - 1.6rem);
        }
    }

    &__event-pills {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 0.6rem;
        pointer-events: auto;
    }

    &__event-btn {
        @extend %inlineFlexCenter;
        gap: 0.6rem;
        height: 3rem;
        padding: 0 1.1rem;
        background-color: var(--body-bg);
        color: var(--text-color);
        border: 1px solid var(--primary-color);
        border-radius: 99.9rem;
        font-size: 1.15rem;
        font-weight: 700;
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        backdrop-filter: blur(8px);
        cursor: pointer;
        @extend %textNoWrap;
        @extend %transInteractive;

        &:hover,
        &:focus-visible,
        &.is-active {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            transform: translateY(-1px);

            .bloc-card__event-dot {
                background-color: #ffffff;
            }
        }

        &--intl {
            border-color: var(--secondary-color);

            .bloc-card__event-dot {
                background-color: var(--secondary-color);
            }

            &:hover,
            &:focus-visible,
            &.is-active {
                background-color: var(--secondary-color);
                border-color: var(--secondary-color);
            }
        }

        @include abs.screen(sm) {
            height: 2.6rem;
            padding: 0 0.8rem;
            font-size: 1.05rem;
        }
    }

    &__event-dot {
        width: 0.65rem;
        height: 0.65rem;
        border-radius: 50%;
        background-color: var(--primary-color);
        @extend %flexItemFixed;
        @extend %transTheme;
    }

    &__caption-btn {
        pointer-events: auto;
        @extend %flexItemCenter;
        gap: 0.8rem;
        max-width: 100%;
        padding: 0.7rem 1.2rem 0.7rem 0.8rem;
        background-color: var(--body-bg);
        color: var(--text-color);
        border: 1.5px solid var(--primary-color);
        border-radius: 1.2rem;
        box-shadow: 0 0.6rem 1.8rem var(--shadow-color);
        backdrop-filter: blur(10px);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            border-color: var(--primary-hover);
            color: #ffffff;
            transform: translateY(-2px);

            .bloc-card__caption-badge {
                background-color: #ffffff;
                color: var(--primary-color);
            }
        }

        @include abs.screen(sm) {
            padding: 0.5rem 0.9rem 0.5rem 0.6rem;
            border-radius: 1rem;
            gap: 0.6rem;
        }
    }

    &__caption-badge {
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

        @include abs.screen(sm) {
            font-size: 0.95rem;
            padding: 0.2rem 0.55rem;
        }
    }

    &__caption-text {
        font-size: 1.25rem;
        font-weight: 700;
        line-height: 1.3;
        @extend %textClamp2;

        @include abs.screen(sm) {
            font-size: 1.1rem;
        }
    }

    // 3. Tầng Băng Rôn Ngang: Năm Can Chi | Thứ trong tuần
    &__ribbon {
        display: grid;
        grid-template-columns: 4fr 6fr;
        border-radius: 1rem;
        overflow: hidden;
        font-size: 1.3rem;
        font-weight: 700;
        text-transform: uppercase;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__ribbon-year,
    &__ribbon-weekday {
        @extend %flexCenter;
        padding: 0.8rem 1rem;
        color: #ffffff;
        @extend %transTheme;
    }

    &__ribbon-year {
        background-color: var(--secondary-color);
    }

    &__ribbon-weekday {
        background-color: var(--primary-color);
        letter-spacing: 0.04em;
    }

    // 4. Tầng Đáy 3 Cột: Số Ngày Âm | Can Chi | Hành & Tiết Khí
    &__bottom {
        display: grid;
        grid-template-columns: auto 1fr 1.15fr;
        align-items: center;
        gap: 1.4rem;
        padding-top: 0.6rem;

        @include abs.screen(sm) {
            grid-template-columns: auto 1fr;
        }
    }

    &__lunar-num-box {
        @extend %bentoSubCard;
        @extend %flexColumnCenterAll;
        min-width: 7.2rem;
        padding: 0.8rem 1.2rem;
        border-radius: 1.4rem;
    }

    &__lunar-label {
        font-size: 1.1rem;
        font-weight: 600;
        color: var(--text-muted);
        text-transform: uppercase;
    }

    &__lunar-num {
        font-size: 4.2rem;
        font-weight: 800;
        line-height: 1.05;
        color: var(--primary-color);
        @extend %transTheme;
    }

    &__canchi-list {
        @extend %flexColumn;
        gap: 0.3rem;
        font-size: 1.3rem;
        color: var(--text-color);
        padding-right: 1.2rem;
        border-right: 1px solid var(--border-color);

        @include abs.screen(sm) {
            border-right: none;
            padding-right: 0;
        }
    }

    &__lunar-month {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--primary-color);
        @extend %transTheme;
    }

    &__quick-fengshui {
        @extend %flexColumn;
        gap: 0.4rem;
        font-size: 1.3rem;
        color: var(--text-color);

        @include abs.screen(sm) {
            grid-column: 1 / -1;
            padding-top: 0.8rem;
            border-top: 1px dashed var(--border-color);
        }
    }
}
```

### \_button.scss (36 dòng)

```scss
// scss/components/_button.scss
@use "../abstracts" as abs;

.btn {
    @extend %inlineFlexCenter;
    gap: 0.8rem;
    font-size: 1.4rem;
    font-weight: 600;
    border-radius: 1.2rem;
    cursor: pointer;
    @extend %textNoWrap;
    @extend %transInteractive;

    &--login {
        height: 4.2rem;
        padding: 0 2rem;
        background-color: var(--primary-color);
        color: #ffffff;

        &:hover {
            background-color: var(--primary-hover);
            transform: translateY(-1px);
        }

        &:active {
            background-color: var(--primary-active);
            transform: translateY(0);
        }

        @include abs.screen(sm) {
            height: 3.8rem;
            padding: 0 1.4rem;
            font-size: 1.3rem;
        }
    }
}
```

### \_clock-hero.scss (867 dòng)

```scss
// scss/components/_clock-hero.scss
@use "../abstracts" as abs;

.clock-hero {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    justify-content: space-between;
    gap: 2rem;
    padding: 2.8rem 3.2rem;
    border-radius: 2.8rem;
    box-shadow: 0 0.8rem 2.4rem var(--shadow-color);

    @include abs.screen(md) {
        padding: 2rem 1.8rem;
        border-radius: 2rem;
        gap: 1.6rem;
    }

    &__header {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.2rem;
        position: relative;
        z-index: 25;
    }

    &__status-group {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__status-pill {
        @extend %pillBadge;
        gap: 0.8rem;
        height: 4.2rem;
        padding: 0 1.6rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
        }

        &[data-fortune="good"] {
            border-color: var(--status-warn-border, var(--border-color));

            .clock-hero__status-icon {
                @extend %animHoangDaoSun;
            }
        }

        &[data-fortune="bad"] .clock-hero__status-icon {
            @extend %animHacDaoMoon;
        }
    }

    &__status-icon {
        width: 1.85rem;
        height: 1.85rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;
    }

    &__next-pill {
        @extend %pillBadge;
        gap: 0.6rem;
        height: 4.2rem;
        padding: 0 1.4rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1px solid var(--primary-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__next-icon {
        width: 1.5rem;
        height: 1.5rem;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    &__loc-dropdown {
        position: relative;
    }

    &__loc-summary {
        @extend %pillBadge;
        gap: 0.8rem;
        height: 4.2rem;
        padding: 0 1.8rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        user-select: none;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
        }
    }

    &__loc-pin {
        width: 1.8rem;
        height: 1.8rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    &__loc-arrow {
        width: 1.6rem;
        height: 1.6rem;
        @extend %transBurgerBar;
    }

    &__loc-dropdown[open] &__loc-summary {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &__loc-dropdown[open] &__loc-arrow {
        transform: rotate(180deg);
    }

    &__loc-popover {
        @extend %bentoCard;
        @extend %flexColumn;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        left: 50%;
        transform: translateX(-50%);
        z-index: 65;
        width: 33rem;
        max-width: calc(100vw - 3.2rem);
        padding: 1rem;
        border: 1.5px solid var(--primary-color);
        border-radius: 1.8rem;
        box-shadow: 0 1.4rem 3.4rem var(--shadow-color);
        gap: 0.8rem;
    }

    &__loc-search-wrap {
        width: 100%;
    }

    &__loc-search {
        width: 100%;
        height: 3.8rem;
        padding: 0 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.1rem;
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-color);
        @extend %transTheme;

        &:focus {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            outline: none;
        }
    }

    &__loc-menu {
        @extend %flexColumn;
        gap: 0.35rem;
        max-height: 29rem;
        overflow-y: auto;
        padding-right: 0.2rem;
    }

    &__loc-empty {
        padding: 1.4rem 1rem;
        text-align: center;
        font-size: 1.3rem;
        color: var(--text-muted);
    }

    &__loc-option {
        @extend %flexBetween;
        gap: 0.8rem;
        width: 100%;
        padding: 0.85rem 1.1rem;
        border-radius: 1rem;
        font-size: 1.32rem;
        font-weight: 600;
        color: var(--text-color);
        text-align: left;
        @extend %transTheme;

        small {
            font-size: 1.15rem;
            font-weight: 700;
            color: var(--text-muted);
            font-variant-numeric: tabular-nums;
            @extend %textNoWrap;
        }

        &:hover {
            background-color: var(--bg-surface);
            color: var(--primary-color);
        }

        &.is-selected {
            background-color: var(--primary-color);
            color: #ffffff;

            em,
            small {
                color: rgba(255, 255, 255, 0.88);
            }
        }
    }

    &__loc-opt-main {
        @extend %flexColumn;
        gap: 0.1rem;
        min-width: 0;

        strong {
            font-weight: 700;
            @extend %textEllipsis;
        }

        em {
            font-style: normal;
            font-size: 1.12rem;
            color: var(--text-muted);
        }
    }

    &__format-switch {
        @extend %inlineFlexCenter;
        padding: 0.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 99.9rem;
    }

    &__format-btn {
        min-width: 5.2rem;
        height: 3.4rem;
        padding: 0 1.4rem;
        border-radius: 99.9rem;
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %transTheme;

        &:hover {
            color: var(--text-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.3rem 0.9rem var(--shadow-color);
        }
    }

    // Màn hình Đồng hồ Phương án C: Khung thoáng + World Map chuyển động + Vòng cung Mặt trời
    &__stage {
        position: relative;
        overflow: hidden;
        @extend %flexCenter;
        min-height: 41rem;
        padding: 4.8rem 2.4rem 3.2rem;
        border-radius: 2.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        text-align: center;
        @extend %transTheme;

        @include abs.screen(md) {
            min-height: 31rem;
            padding: 3.8rem 1.6rem 2.4rem;
        }

        @include abs.screen(sm) {
            min-height: 25.5rem;
            padding: 3rem 1.2rem 2rem;
            border-radius: 1.8rem;
        }
    }

    // Lớp 1: Khung bản đồ thế giới chuyển động mượt
    &__map-bg {
        position: absolute;
        inset: 0;
        z-index: 1;
        overflow: hidden;
        pointer-events: none;
    }

    &__world-canvas {
        position: absolute;
        left: 0;
        top: 0;
        width: 2000px;
        height: 857px;
        transform-origin: 0 0;
        will-change: transform;
        transition: transform 1.05s cubic-bezier(0.22, 1, 0.36, 1);

        &.is-instant {
            transition: none;
        }
    }

    &__world-svg {
        display: block;
        width: 100%;
        height: 100%;
        overflow: visible;

        // 1A: Lục địa mảng mờ nhẹ + viền mảnh đồng bộ Light/Dark Mode
        path {
            fill: color-mix(in srgb, var(--text-color) 8%, transparent);
            stroke: color-mix(in srgb, var(--text-color) 24%, transparent);
            stroke-width: 0.7;
            stroke-linecap: round;
            stroke-linejoin: round;
            vector-effect: non-scaling-stroke;
            transition:
                fill 0.55s ease,
                stroke 0.55s ease,
                stroke-width 0.55s ease;
        }

        // 2A: Tô sáng nhẹ quốc gia đang chọn theo màu bản mệnh
        path[data-active="true"] {
            fill: color-mix(in srgb, var(--primary-color, #ef4444) 24%, transparent);
            stroke: color-mix(in srgb, var(--primary-color, #ef4444) 70%, transparent);
            stroke-width: 1.15;
        }
    }

    // 2A: Chấm đỏ radar nhấp nháy gắn thẳng vào tọa độ SVG
    &__world-pin {
        transition: opacity 0.35s ease;
    }

    &__pin-pulse {
        fill: none;
        stroke: var(--primary-color, #ef4444);
        stroke-width: 2.2;
        transform-origin: 0 0;
        animation: clockRadarPulse 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;

        &--delay {
            animation-delay: 1.2s;
        }
    }

    &__pin-halo {
        fill: color-mix(in srgb, var(--primary-color, #ef4444) 28%, transparent);
    }

    &__pin-core {
        fill: var(--primary-color, #ef4444);
        stroke: var(--bg-surface);
        stroke-width: 2.5;
    }

    // Lớp 2: Vùng tách nền mờ hình bầu dục ngay sau số (2 cánh trái/phải trong suốt)
    &__vignette {
        position: absolute;
        inset: 0;
        z-index: 2;
        pointer-events: none;
        background: radial-gradient(
            ellipse 34% 52% at 50% 58%,
            var(--bg-surface) 0%,
            color-mix(in srgb, var(--bg-surface) 86%, transparent) 46%,
            color-mix(in srgb, var(--bg-surface) 28%, transparent) 74%,
            transparent 100%
        );

        @include abs.screen(sm) {
            background: radial-gradient(
                ellipse 56% 54% at 50% 60%,
                var(--bg-surface) 0%,
                color-mix(in srgb, var(--bg-surface) 82%, transparent) 52%,
                transparent 100%
            );
        }
    }

    // Lớp 3: Vòng cung quỹ đạo Mặt trời / Mặt trăng (nằm z-index: 5 để Mặt trời/Trăng không bao giờ bị khuất)
    &__solar {
        position: absolute;
        inset: 1.2rem 2rem 1rem;
        z-index: 5;
        pointer-events: none;
        @extend %flexCenter;

        @include abs.screen(md) {
            inset: 1rem 1.2rem 0.8rem;
        }

        @include abs.screen(sm) {
            inset: 0.8rem 0.4rem 0.6rem;
        }

        &.is-night {
            .clock-hero__solar-sun {
                display: none;
            }

            .clock-hero__solar-moon {
                display: block;
            }

            .clock-hero__solar-progress {
                stroke: color-mix(in srgb, var(--primary-color, #ef4444) 36%, var(--text-color));
                opacity: 0.55;
            }

            .clock-hero__solar-halo {
                fill: color-mix(in srgb, var(--primary-color, #ef4444) 22%, var(--text-color));
                opacity: 0.25;
            }

            .clock-hero__solar-orb-bg {
                stroke: color-mix(in srgb, var(--primary-color, #ef4444) 34%, var(--border-color));
            }

            .clock-hero__solar-moon path {
                fill: color-mix(in srgb, var(--primary-color, #ef4444) 48%, var(--text-color));
            }
        }
    }

    &__solar-svg {
        width: 100%;
        height: 100%;
        max-width: 108rem;
        overflow: visible;
    }

    &__solar-track {
        fill: none;
        stroke: color-mix(in srgb, var(--text-color) 15%, transparent);
        stroke-width: 1.8;
        stroke-linecap: round;
    }

    &__solar-progress {
        fill: none;
        stroke: color-mix(in srgb, var(--primary-color, #ef4444) 62%, transparent);
        stroke-width: 2.2;
        stroke-linecap: round;
        transition: stroke 0.35s ease;
    }

    &__solar-anchor {
        fill: color-mix(in srgb, var(--text-color) 28%, transparent);
    }

    &__solar-time {
        font-family: inherit;
        font-size: 15px;
        font-weight: 600;
        letter-spacing: 0.02em;
        fill: color-mix(in srgb, var(--text-color) 56%, transparent);
        font-variant-numeric: tabular-nums;

        @include abs.screen(sm) {
            font-size: 18px;
        }
    }

    &__solar-orb {
        transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &__solar-halo {
        fill: color-mix(in srgb, var(--primary-color, #ef4444) 26%, transparent);
        filter: blur(5px);
    }

    &__solar-orb-bg {
        fill: var(--bg-surface);
        stroke: color-mix(in srgb, var(--primary-color, #ef4444) 42%, transparent);
        stroke-width: 1.4;
    }

    &__solar-sun {
        circle {
            fill: var(--primary-color, #ef4444);
        }

        line {
            stroke: var(--primary-color, #ef4444);
            stroke-width: 1.8;
            stroke-linecap: round;
        }
    }

    &__solar-moon {
        display: none;
    }

    // Lớp 4: Bộ số đồng hồ & Pill tọa độ nằm gọn trong lòng vòng cung
    &__stage-fg {
        position: relative;
        z-index: 4;
        @extend %flexColumnCenterAll;
        gap: 2rem;
        padding-top: 6rem;

        @include abs.screen(md) {
            gap: 1.5rem;
            padding-top: 4.4rem;
        }

        @include abs.screen(sm) {
            gap: 1.1rem;
            padding-top: 3.4rem;
        }
    }

    &__digits-row {
        @extend %inlineFlexCenter;
        align-items: baseline;
        gap: 1.2rem;
    }

    &__digits {
        @extend %inlineFlexCenter;
        align-items: baseline;
        font-size: clamp(5.2rem, 10.6vw, 13.2rem);
        font-weight: 800;
        line-height: 0.92;
        letter-spacing: -0.035em;
        // Màu chữ số đồng bộ theo theme hiện tại và đậm sâu hơn dấu ":"
        color: color-mix(in srgb, var(--primary-color, #ef4444) 74%, var(--text-color));
        font-variant-numeric: tabular-nums;
        text-shadow:
            0 0 2.4rem var(--bg-surface),
            0 0.4rem 1.6rem var(--bg-surface);
    }

    &__colon {
        padding: 0 0.45rem;
        // Cùng tông màu theme nhưng nhạt và dịu hơn chữ số để tạo chiều sâu
        color: color-mix(in srgb, var(--primary-color, #ef4444) 56%, var(--bg-surface));
        animation: pulse 2s ease-in-out infinite;
    }

    &__ampm {
        font-size: clamp(2rem, 3.2vw, 3.4rem);
        font-weight: 800;
        color: color-mix(in srgb, var(--primary-color, #ef4444) 82%, var(--text-color));
        text-transform: uppercase;
    }

    &__coord-badge {
        @extend %pillBadge;
        gap: 0.7rem;
        padding: 0.55rem 1.5rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
        text-decoration: none;
        font-variant-numeric: tabular-nums;
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }
    }

    &__coord-icon {
        width: 1.9rem;
        height: 1.9rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    &__coord-ext {
        font-size: 1.2rem;
        color: var(--primary-color);
        font-weight: 800;
    }

    &__meta {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: 1.6rem;
        padding-top: 1.6rem;
        border-top: 1px solid var(--border-color);
        font-size: 1.35rem;

        @include abs.screen(lg) {
            grid-template-columns: 1fr;
            text-align: center;
        }
    }

    &__meta-col {
        @extend %flexItemCenter;
        gap: 1rem;

        @include abs.screen(lg) {
            justify-content: center;
        }

        &--center {
            @extend %flexColumnCenterAll;
            gap: 0.25rem;
        }

        &--right {
            justify-content: flex-end;

            @include abs.screen(lg) {
                justify-content: center;
            }
        }
    }

    &__meta-icon {
        width: 1.7rem;
        height: 1.7rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    &__meta-label {
        color: var(--text-muted);
        font-weight: 600;
    }

    &__utc-badge,
    &__weather-chip,
    &__lunar-pill {
        @extend %pillBadge;
        gap: 0.55rem;
        padding: 0.45rem 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-color);
        text-decoration: none;
    }

    &__lunar-pill {
        color: var(--primary-color);
    }

    &__sun-line {
        @extend %inlineFlexCenter;
        gap: 0.55rem;
        color: var(--text-color);
        font-weight: 600;
    }

    &__date-line {
        color: var(--text-muted);
        font-weight: 500;
    }
}

// Style bổ sung cho Bento Tooltip gợi ý hành sự (dùng chung ở Hero pill & 12 Canh giờ)
.clock-advice-tooltip {
    width: 34rem !important;
    max-width: calc(100vw - 3.2rem);
}

.clock-tooltip-verdict {
    display: inline-block;
    padding: 0.25rem 0.9rem;
    border-radius: 99.9rem;
    font-size: 1.15rem;
    font-weight: 800;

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

    &--neutral {
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--text-color);
    }
}

.clock-tooltip-actions {
    @extend %flexColumn;
    gap: 0.35rem;
    width: 100%;
    padding: 0.75rem 0.95rem;
    border-radius: 1rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);

    &__row {
        display: block;
        font-size: 1.18rem;
        font-weight: 600;
        line-height: 1.45;
        color: var(--text-color);

        b {
            font-weight: 800;
        }

        &--do b {
            color: var(--status-good-text);
        }

        &--dont b {
            color: var(--status-bad-text);
        }
    }
}

// Dải 6 Thẻ Bento Giờ Quốc Tế
.clock-world-strip {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 1.2rem;
    padding-top: 1.6rem;
    border-top: 1px dashed var(--border-color);

    @include abs.screen(xl) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.8rem;
    }
}

.clock-world-card {
    @extend %bentoSubCard;
    @extend %bentoInteractive;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 0.8rem;
    padding: 1.4rem 1.5rem;
    text-align: left;

    &.is-active {
        background-color: var(--primary-color);
        border-color: var(--primary-hover);
        color: #ffffff;
        box-shadow: 0 0.8rem 2rem var(--shadow-color);

        .clock-world-card__city,
        .clock-world-card__time {
            color: #ffffff;
        }

        .clock-world-card__utc,
        .clock-world-card__tag {
            color: rgba(255, 255, 255, 0.9);
        }

        .clock-world-card__period-icon {
            filter: brightness(0) invert(1);
        }
    }

    &__top,
    &__bottom {
        @extend %flexBetween;
        width: 100%;
        gap: 0.6rem;
    }

    &__bottom {
        align-items: baseline;
    }

    &__city {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__utc {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %textNoWrap;
    }

    &__time {
        font-size: 2.15rem;
        font-weight: 800;
        line-height: 1;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__tag {
        @extend %inlineFlexCenter;
        gap: 0.4rem;
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %textNoWrap;
    }

    &__period-icon {
        width: 1.45rem;
        height: 1.45rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }
}

@media (prefers-reduced-motion: reduce) {
    .clock-hero__status-icon,
    .clock-hero__pin-pulse {
        animation: none !important;
    }

    .clock-hero__world-canvas,
    .clock-hero__solar-orb {
        transition: none !important;
    }
}
```

### \_clock-pillars.scss (505 dòng)

```scss
// scss/components/_clock-pillars.scss
@use "../abstracts" as abs;

@keyframes clockPillarFloat {
    0%,
    100% {
        transform: translateY(0) scale(1);
    }
    50% {
        transform: translateY(-3.5px) scale(1.06);
    }
}

@keyframes clockPillarHoverBounce {
    0%,
    100% {
        transform: translateY(0) rotate(0deg) scale(1);
    }
    50% {
        transform: translateY(-3px) rotate(6deg) scale(1.1);
    }
}

.clock-location-card {
    @extend %bentoCard;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 1.5rem;
    height: 100%;
    padding: 2.4rem 2.6rem;

    &__eyebrow-row {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__eyebrow {
        font-size: 1.2rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--primary-color);
    }

    &__map-link {
        @extend %pillBadge;
        gap: 0.45rem;
        padding: 0.35rem 1.05rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.18rem;
        font-weight: 700;
        color: var(--text-color);
        text-decoration: none;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
            background-color: var(--body-bg);
            transform: translateY(-1px);
        }
    }

    &__map-icon {
        width: 1.4rem;
        height: 1.4rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
    }

    &__city {
        margin-top: 0.6rem;
        font-size: clamp(2.4rem, 2.9vw, 3.3rem);
        font-weight: 800;
        line-height: 1.15;
        color: var(--text-color);
    }

    &__quote {
        margin-top: 0.6rem;
        font-size: 1.3rem;
        line-height: 1.5;
        color: var(--text-muted);
    }

    &__stats {
        @extend %gridCols2;
        gap: 1rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__stat-box {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 0.25rem;
        padding: 1.1rem 1.3rem;
        border-radius: 1.4rem;
    }

    &__stat-label {
        font-size: 1.15rem;
        color: var(--text-muted);
    }

    &__stat-val {
        font-size: 1.32rem;
        font-weight: 700;
        color: var(--text-color);
    }
}

// Khối Đo Năng Lượng Canh Giờ (<meter>)
.clock-energy {
    @extend %flexColumn;
    gap: 0.75rem;
    padding: 1.35rem 1.55rem;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1px solid var(--primary-color);
    border-radius: 1.8rem;
    @extend %transTheme;

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__title-wrap {
        @extend %flexItemCenter;
        gap: 0.8rem;
    }

    &__icon {
        width: 2rem;
        height: 2rem;
        object-fit: contain;
        filter: var(--icon-filter);
    }

    &__label {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__badge {
        @extend %pillBadge;
        padding: 0.3rem 1rem;
        background-color: var(--primary-color);
        color: #ffffff;
    }

    &__meter {
        width: 100%;
        height: 0.95rem;
        border-radius: 99.9rem;
        overflow: hidden;
        accent-color: var(--primary-color);

        &::-webkit-meter-bar {
            background: var(--body-bg);
            border-radius: 99.9rem;
            border: 1px solid var(--border-color);
        }

        &::-webkit-meter-optimum-value,
        &::-webkit-meter-suboptimum-value,
        &::-webkit-meter-even-less-good-value {
            background: var(--primary-color);
            border-radius: 99.9rem;
        }
    }

    &__desc {
        font-size: 1.24rem;
        font-weight: 600;
        line-height: 1.45;
        color: var(--text-muted);
    }
}

// Khối Gợi Ý Hành Sự Cá Nhân Hóa (Thay thế 4 chip địa danh thừa)
.clock-advice-box {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 0.85rem;
    padding: 1.4rem 1.55rem;
    border-radius: 1.8rem;
    border-width: 1.5px;

    &[data-verdict="good"] {
        border-color: var(--status-good-border);

        .clock-advice-box__verdict {
            background-color: var(--status-good-bg);
            border-color: var(--status-good-border);
            color: var(--status-good-text);
        }
    }

    &[data-verdict="bad"] {
        border-color: var(--status-bad-border);

        .clock-advice-box__verdict {
            background-color: var(--status-bad-bg);
            border-color: var(--status-bad-border);
            color: var(--status-bad-text);
        }
    }

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.6rem;
    }

    &__title {
        font-size: 1.25rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--primary-color);
    }

    &__verdict {
        @extend %pillBadge;
        padding: 0.25rem 0.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.12rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__personal {
        font-size: 1.25rem;
        font-weight: 700;
        line-height: 1.45;
        color: var(--text-color);
    }

    &__rows {
        @extend %flexColumn;
        gap: 0.4rem;
    }

    &__line {
        font-size: 1.22rem;
        font-weight: 600;
        line-height: 1.45;
        color: var(--text-muted);

        strong {
            font-weight: 800;
            color: var(--text-color);
        }

        &--do strong {
            color: var(--status-good-text);
        }

        &--dont strong {
            color: var(--status-bad-text);
        }
    }

    &__foot {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
        padding-top: 0.7rem;
        border-top: 1px dashed var(--border-color);
    }

    &__cta {
        font-size: 1.18rem;
        font-weight: 800;
        color: var(--primary-color);
        text-decoration: none;

        &:hover {
            text-decoration: underline;
        }

        &[hidden] {
            display: none !important;
        }
    }

    &__detail-btn {
        margin-left: auto;
        font-size: 1.18rem;
        font-weight: 800;
        color: var(--text-color);
        cursor: pointer;
        @extend %transTheme;

        &:hover {
            color: var(--primary-color);
        }
    }
}

// 4 Ô Bento Tứ Trụ có Animation Icon Con Giáp & Bấm mở Modal giải thích
.clock-pillars {
    height: 100%;

    &__grid {
        @extend %gridCols2;
        gap: 1.6rem;
        height: 100%;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }
}

.clock-pillar-card {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    overflow: hidden;
    justify-content: space-between;
    gap: 1.4rem;
    padding: 2.2rem;
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-3px);
        box-shadow: 0 1rem 2.4rem var(--shadow-color);

        .clock-pillar-card__bg-zodiac {
            opacity: 0.24;
            transform: scale(1.08) rotate(0deg);
        }

        .clock-pillar-card__zodiac {
            animation: clockPillarHoverBounce 0.9s ease-in-out infinite;
        }

        .clock-pillar-card__hint {
            opacity: 1;
            transform: translateX(0);
        }
    }

    &--highlight {
        background-color: var(--primary-color);
        border-color: var(--primary-hover);
        color: #ffffff;
        box-shadow: 0 0.8rem 2.2rem var(--shadow-color);

        .clock-pillar-card__tag,
        .clock-pillar-card__range,
        .clock-pillar-card__canchi,
        .clock-pillar-card__sub,
        .clock-pillar-card__napam,
        .clock-pillar-card__hint {
            color: #ffffff;
        }

        .clock-pillar-card__icon-box {
            background-color: rgba(255, 255, 255, 0.18);
            border-color: rgba(255, 255, 255, 0.35);
        }

        .clock-pillar-card__zodiac {
            filter: brightness(0) invert(1);
            animation: clockPillarFloat 2.8s ease-in-out infinite;
        }

        .clock-pillar-card__badge {
            background-color: rgba(255, 255, 255, 0.22);
            color: #ffffff;
        }

        .clock-pillar-card__bg-zodiac {
            opacity: 0.18;
            filter: var(--zodiac-filter-active);
        }
    }

    &__head,
    &__foot {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    &__foot-right {
        @extend %flexItemCenter;
        gap: 0.65rem;
    }

    &__hint {
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--primary-color);
        opacity: 0.72;
        transform: translateX(-2px);
        transition:
            opacity 0.2s ease,
            transform 0.2s ease;
    }

    &__body {
        position: relative;
        z-index: 2;
        @extend %flexItemCenter;
        gap: 1.4rem;
    }

    &__icon-box {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 5.4rem;
        height: 5.4rem;
        border-radius: 1.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
    }

    &__zodiac {
        width: 3.6rem;
        height: 3.6rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        will-change: transform;
    }

    &__title-group {
        @extend %flexColumn;
        gap: 0.25rem;
        min-width: 0;
    }

    &__tag {
        font-size: 1.3rem;
        font-weight: 700;
        text-transform: uppercase;
        color: var(--text-muted);
    }

    &__range {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
    }

    &__canchi {
        font-size: 2.6rem;
        font-weight: 800;
        line-height: 1.1;
        color: var(--primary-color);
    }

    &__sub {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-muted);
    }

    &__napam {
        font-size: 1.35rem;
        font-weight: 600;
        color: var(--text-color);
    }

    &__badge {
        @extend %pillBadge;
        padding: 0.4rem 1rem;
        background-color: var(--bg-surface);
        font-weight: 700;
        color: var(--text-color);
    }

    &__bg-zodiac {
        @extend %bentoWatermark;
        right: 0.8rem;
        bottom: 0.6rem;
        width: 6.8rem;
        height: 6.8rem;
        opacity: 0.11;
    }
}

@media (prefers-reduced-motion: reduce) {
    .clock-pillar-card__zodiac {
        animation: none !important;
    }
}
```

### \_clock-zodiac.scss (306 dòng)

```scss
// scss/components/_clock-zodiac.scss
@use "../abstracts" as abs;

.clock-zodiac-section {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    gap: 1.8rem;
    padding: 2.6rem;

    @include abs.screen(sm) {
        padding: 1.6rem;
    }

    &__header {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.4rem;
    }

    &__title {
        font-size: 2rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.4rem;
        font-size: 1.35rem;
        color: var(--text-muted);
    }

    &__filters {
        @extend %flexWrapGap;
    }

    &__filter-btn {
        @extend %filterChip;
        gap: 0.7rem;
        height: 3.8rem;
        border-width: 1px;
        font-size: 1.3rem;
        font-weight: 700;

        &[data-hour-filter="good"] .clock-zodiac-section__dao-icon {
            @extend %animHoangDaoSun;
        }

        &[data-hour-filter="bad"] .clock-zodiac-section__dao-icon {
            @extend %animHacDaoMoon;
        }

        &:hover,
        &.is-active {
            .clock-zodiac-section__dao-icon {
                filter: brightness(0) invert(1);
            }
        }
    }

    &__dao-icon {
        width: 1.75rem;
        height: 1.75rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;
    }
}

.clock-zodiac-grid {
    @extend %gridCols4;
    gap: 1.4rem;

    @include abs.screen(xl) {
        grid-template-columns: repeat(3, 1fr);
    }

    @include abs.screen(md) {
        grid-template-columns: repeat(2, 1fr);
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

// overflow: visible để Bento Tooltip gợi ý hành sự bật lên không bị cắt mép
.clock-zodiac-card {
    @extend %bentoSubCard;
    @extend %flexColumn;
    position: relative;
    overflow: visible;
    justify-content: space-between;
    min-height: 13.4rem;
    padding: 1.7rem 1.8rem;
    border-radius: 2rem;
    text-align: left;
    cursor: pointer;
    @extend %transInteractive;

    &__bg {
        @extend %absCover;
        overflow: hidden;
        border-radius: inherit;
        pointer-events: none;
        z-index: 1;
    }

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-3px);
        box-shadow: 0 0.8rem 2rem var(--shadow-color);
        z-index: 45;

        .clock-zodiac-card__img {
            opacity: 0.45;
            transform: scale(1.08) rotate(0deg);
        }
    }

    &.is-current {
        background-color: var(--primary-color);
        border-color: var(--primary-hover);
        color: #ffffff;
        box-shadow: 0 1rem 2.6rem var(--shadow-color);

        .clock-zodiac-card__name,
        .clock-zodiac-card__canchi,
        .clock-zodiac-card__fortune,
        .clock-zodiac-card__lucdieu {
            color: #ffffff;
        }

        .clock-zodiac-card__utc {
            color: rgba(255, 255, 255, 0.88);
        }

        .clock-zodiac-card__element-tag {
            background-color: rgba(255, 255, 255, 0.2);
            border-color: rgba(255, 255, 255, 0.35);
            color: #ffffff;
        }

        .clock-zodiac-card__dao-icon {
            filter: brightness(0) invert(1);
        }

        .clock-zodiac-card__img {
            opacity: 0.26;
            filter: brightness(0) invert(1);
        }

        // Khóa lại màu chữ bên trong Tooltip khi thẻ nền đang là màu chính
        .bento-tooltip {
            color: var(--tooltip-text, var(--text-color));
        }
    }

    &.is-selected:not(.is-current) {
        border: 2px solid var(--primary-color);
        background-color: var(--primary-soft-bg, var(--body-bg));
        box-shadow: 0 0.6rem 1.8rem var(--shadow-color);
    }

    &.is-dimmed {
        opacity: 0.22;
        transform: scale(0.97);
    }

    &__top,
    &__bottom {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 0.6rem;
        width: 100%;
    }

    &__bottom {
        align-items: flex-end;
        margin-top: auto;
    }

    &__name-wrap {
        @extend %flexItemCenter;
        gap: 0.55rem;
        min-width: 0;
    }

    &__state-pill {
        padding: 0.16rem 0.65rem;
        border-radius: 99.9rem;
        font-size: 1rem;
        font-weight: 800;
        line-height: 1.2;
        @extend %textNoWrap;

        &--live {
            background-color: rgba(255, 255, 255, 0.24);
            border: 1px solid rgba(255, 255, 255, 0.45);
            color: #ffffff;
        }

        &--view {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__mid {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.35rem;
        margin: 0.4rem 0;
    }

    &__name {
        font-size: 1.45rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__utc {
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
        @extend %textNoWrap;
    }

    &__element-tag {
        display: inline-block;
        width: fit-content;
        padding: 0.2rem 0.85rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__lucdieu {
        font-size: 1.22rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__canchi {
        font-size: 2.55rem;
        font-weight: 800;
        line-height: 1.05;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
    }

    &__fortune {
        @extend %inlineFlexCenter;
        gap: 0.45rem;
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-muted);

        &--good {
            color: var(--status-warn-text, #b45309);
        }
    }

    &__dao-icon {
        width: 1.6rem;
        height: 1.6rem;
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

    &__img {
        @extend %bentoWatermark;
        right: 0.8rem;
        bottom: 0.6rem;
        width: 5.4rem;
        height: 5.4rem;
        opacity: 0.16;
        transform: scale(0.88) rotate(-8deg);
    }
}

@media (prefers-reduced-motion: reduce) {
    .clock-zodiac-section__dao-icon,
    .clock-zodiac-card__dao-icon {
        animation: none !important;
    }
}
```

### \_converter-modal.scss (818 dòng)

```scss
// scss/components/_converter-modal.scss
@use "../abstracts" as abs;

.converter-modal {
    @extend %fixedCover;
    @extend %flexCenter;
    z-index: 90;
    padding: 2.4rem;

    @include abs.screen(sm) {
        padding: 1rem;
    }

    &__backdrop {
        @extend %absCover;
        background-color: var(--overlay-bg);
        backdrop-filter: blur(6px);
    }

    &__dialog {
        @extend %bentoCardElevated;
        @extend %flexColumn;
        @extend %animDropdownFadeIn;
        position: relative;
        z-index: 2;
        width: 100%;
        max-width: 112rem;
        max-height: calc(100vh - 4rem);
        overflow-y: auto;
        padding: 3.2rem 3.6rem;
        border-radius: 3rem;
        box-shadow: 0 2.4rem 6.4rem var(--shadow-color);
        gap: 2.2rem;

        @include abs.screen(xl) {
            max-width: 96rem;
            padding: 2.6rem 2.8rem;
        }

        @include abs.screen(lg) {
            max-width: 76rem;
            padding: 2.2rem;
        }

        @include abs.screen(sm) {
            padding: 1.6rem;
            border-radius: 2rem;
            gap: 1.6rem;
            max-height: calc(100vh - 2rem);
        }
    }

    &__header {
        @extend %flexBetween;
        align-items: center;
        flex-wrap: wrap;
        gap: 2rem;
        padding-top: 0.4rem;
        padding-bottom: 2.2rem;
        border-bottom: 1px solid var(--border-color);
    }

    &__title-wrap {
        @extend %flexColumn;
        gap: 1rem;
    }

    &__badge {
        @extend %pillBadge;
        width: fit-content;
        padding: 0.45rem 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-weight: 700;
        color: var(--primary-color);
        text-transform: uppercase;
        letter-spacing: 0.05em;

        &-icon {
            width: 1.5rem;
            height: 1.5rem;
        }
    }

    &__title {
        font-size: 2.6rem;
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);

        @include abs.screen(sm) {
            font-size: 2rem;
        }
    }

    &__tabs {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 0.6rem;
        padding: 0.5rem;
        min-width: 42rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.6rem;

        @include abs.screen(md) {
            order: 3;
            width: 100%;
            min-width: 0;
        }
    }

    &__tab {
        @extend %inlineFlexCenter;
        height: 4.2rem;
        padding: 0 1.8rem;
        border-radius: 1.2rem;
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %textNoWrap;
        @extend %transTheme;

        &:hover {
            color: var(--text-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1.2rem var(--shadow-color);
        }
    }

    &__close-btn {
        @extend %inlineFlexCenter;
        width: 4.4rem;
        height: 4.4rem;
        border-radius: 1.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.7rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: rotate(90deg);
        }
    }

    // Bộ 4 Cột Đồng Phẳng (Ngày | Tháng | Năm | Chế độ Tháng Nhuận)
    &__control-bar {
        @extend %bentoSubCard;
        padding: 1.8rem 2rem;
        border-radius: 2.2rem;
    }

    &__pickers {
        @extend %gridCols4;
        gap: 1.6rem;

        @include abs.screen(lg) {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.2rem;
        }

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__field {
        @extend %flexColumn;
        gap: 0.6rem;
        position: relative;
    }

    &__label {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 0.04em;
        padding-left: 0.4rem;
    }

    &__dropdown {
        position: relative;
    }

    &__summary {
        @extend %flexBetween;
        height: 4.8rem;
        padding: 0 1.6rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 1.4rem;
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        user-select: none;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
        }

        &-main {
            @extend %flexItemCenter;
            gap: 0.9rem;
        }

        &-icon {
            width: 1.9rem;
            height: 1.9rem;
            opacity: 0.8;
        }
    }

    &__arrow {
        width: 1.6rem;
        height: 1.6rem;
        @extend %transBurgerBar;
    }

    &__dropdown[open] &__summary {
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &__dropdown[open] &__arrow {
        transform: rotate(180deg);
    }

    &__leap-toggle {
        @extend %flexYCenterLeft;
        gap: 1rem;
        width: 100%;
        height: 4.8rem;
        padding: 0 1.6rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 1.4rem;
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        @extend %transTheme;

        &:hover:not(.is-disabled) {
            border-color: var(--primary-color);
        }

        &.is-active {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, rgba(245, 158, 11, 0.1));
            color: var(--primary-color);
        }

        &.is-disabled {
            opacity: 0.7;
            cursor: default;
            background-color: var(--body-bg);
            border-style: dashed;
        }
    }

    &__checkbox {
        width: 1.8rem;
        height: 1.8rem;
        accent-color: var(--primary-color);
        pointer-events: none;
        @extend %flexItemFixed;
    }

    &__leap-text {
        @extend %textEllipsis;
    }

    // Popover Lưới Bento cho Ngày / Tháng / Năm
    &__popover {
        @extend %bentoCardElevated;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        left: 0;
        z-index: 80;
        width: 100%;
        min-width: 28rem;
        padding: 1.4rem;
        border-radius: 1.8rem;
        box-shadow: 0 1.6rem 3.6rem var(--shadow-color);

        &--day {
            min-width: 32rem;

            @include abs.screen(sm) {
                min-width: 100%;
            }
        }

        &--year {
            right: 0;
            left: auto;

            @include abs.screen(md) {
                left: 0;
                right: auto;
            }
        }
    }

    &__popover-head {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-muted);
        text-align: center;
        margin-bottom: 1rem;
        padding-bottom: 0.6rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__year-nav {
        @extend %flexBetween;
        margin-bottom: 1rem;
        padding-bottom: 0.6rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__year-step {
        @extend %inlineFlexCenter;
        width: 3.4rem;
        height: 3.4rem;
        border-radius: 0.8rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__year-range-label {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    &__grid-options {
        display: grid;
        gap: 0.6rem;

        &--days {
            grid-template-columns: repeat(7, 1fr);
        }

        &--months {
            grid-template-columns: repeat(3, 1fr);
        }

        &--years {
            grid-template-columns: repeat(4, 1fr);
        }
    }

    &__option-btn {
        @extend %inlineFlexCenter;
        width: 100%;
        height: 3.8rem;
        padding: 0 0.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1rem;
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }

        &.is-selected {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1rem var(--shadow-color);
        }
    }

    // 3. Khối Bento Dashboard Kết quả
    &__bento-body {
        @extend %flexColumn;
        gap: 1.8rem;
    }

    &__hero-compare {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: 1.8rem;

        @include abs.screen(md) {
            grid-template-columns: 1fr;
            gap: 1.2rem;
        }
    }

    &__date-card {
        @extend %bentoSubCard;
        @extend %flexColumn;
        position: relative;
        overflow: hidden;
        justify-content: space-between;
        min-height: 14.2rem;
        gap: 0.8rem;
        padding: 2.2rem 2.4rem;
        border-width: 1.5px;
        border-radius: 2.2rem;

        &--lunar {
            background-color: var(--body-bg);
            border-color: var(--primary-color);
            box-shadow: 0 0.8rem 2.4rem var(--shadow-color);
        }
    }

    &__date-top {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 1rem;
    }

    &__date-tag {
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 0.04em;
    }

    &__date-badge {
        @extend %pillBadge;
        padding: 0.4rem 1.2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        color: var(--text-color);

        &--primary {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__date-num {
        position: relative;
        z-index: 2;
        font-size: 3.8rem;
        font-weight: 800;
        line-height: 1.05;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;

        @include abs.screen(sm) {
            font-size: 2.8rem;
        }
    }

    &__date-sub {
        position: relative;
        z-index: 2;
        font-size: 1.4rem;
        font-weight: 600;
        color: var(--text-color);
    }

    &__date-watermark {
        position: absolute;
        right: 1.6rem;
        bottom: 1rem;
        width: 6.4rem;
        height: 6.4rem;
        opacity: 0.07;
        pointer-events: none;
    }

    &__date-zodiac {
        @extend %bentoWatermark;
        right: 1.4rem;
        bottom: 0.8rem;
        width: 7rem;
        height: 7rem;
        opacity: 0.22;
        transform: rotate(-8deg);
    }

    &__swap-btn {
        @extend %inlineFlexCenter;
        width: 4.8rem;
        height: 4.8rem;
        border-radius: 50%;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 2rem;
        font-weight: 800;
        box-shadow: 0 0.8rem 2rem var(--shadow-color);
        margin: 0 auto;
        @extend %transInteractive;

        &:hover {
            background-color: var(--primary-hover);
            transform: rotate(180deg) scale(1.08);
        }
    }

    &__stats-grid {
        @extend %gridCols4;
        gap: 1.6rem;

        @include abs.screen(lg) {
            grid-template-columns: repeat(2, 1fr);
        }

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__stat-card {
        @extend %bentoSubCard;
        @extend %bentoInteractive;
        @extend %flexItemCenter;
        position: relative;
        overflow: hidden;
        min-height: 11.6rem;
        gap: 1.5rem;
        padding: 1.8rem 2rem;
        border-radius: 2rem;

        &:hover .converter-modal__stat-bg-zodiac {
            opacity: 0.22;
            transform: scale(1.08) rotate(0deg);
        }
    }

    &__stat-icon-box {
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

    &__stat-zodiac {
        width: 3.4rem;
        height: 3.4rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
    }

    &__stat-element-icon {
        width: 2.8rem;
        height: 2.8rem;
        object-fit: contain;
    }

    &__stat-content {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        justify-content: center;
        gap: 0.45rem;
        min-width: 0;
    }

    &__stat-label {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %textNoWrap;
    }

    &__stat-value {
        font-size: 1.8rem;
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);
    }

    &__stat-sub {
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--primary-color);
    }

    &__stat-bg-zodiac {
        @extend %bentoWatermark;
        right: 0.6rem;
        bottom: 0.4rem;
        width: 5.6rem;
        height: 5.6rem;
        opacity: 0.1;
    }

    &__hours-section {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 1.6rem;
        padding: 2rem 2.2rem;
        border-radius: 2.2rem;
    }

    &__hours-head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.2rem;
    }

    &__hours-title-group {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 1.2rem;
    }

    &__fortune-pill {
        @extend %pillBadge;
        gap: 0.7rem;
        padding: 0.5rem 1.4rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.3rem;
        color: var(--text-color);

        &[data-fortune="good"] {
            border-color: rgba(234, 179, 8, 0.5);
            background-color: rgba(234, 179, 8, 0.12);

            .converter-modal__fortune-dot {
                background-color: #eab308;
                box-shadow: 0 0 0 3px rgba(234, 179, 8, 0.25);
            }
        }

        &[data-fortune="bad"] {
            border-color: rgba(107, 114, 128, 0.4);

            .converter-modal__fortune-dot {
                background-color: #6b7280;
            }
        }
    }

    &__fortune-dot {
        width: 0.9rem;
        height: 0.9rem;
        border-radius: 50%;
        background-color: var(--primary-color);
    }

    &__hours-heading {
        font-size: 1.65rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__hours-note {
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__hours-grid {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: 1.4rem;

        @include abs.screen(lg) {
            grid-template-columns: repeat(3, 1fr);
        }

        @include abs.screen(sm) {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
        }
    }

    &__hour-card {
        position: relative;
        overflow: hidden;
        @extend %flexColumn;
        justify-content: space-between;
        min-height: 10.4rem;
        padding: 1.5rem 1.6rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 1.6rem;
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            transform: translateY(-3px);
            box-shadow: 0 0.8rem 1.8rem var(--shadow-color);

            .converter-modal__hour-zodiac {
                opacity: 0.45;
                transform: scale(1.1) rotate(0deg);
            }
        }
    }

    &__hour-top {
        position: relative;
        z-index: 2;
        @extend %flexItemCenter;
        gap: 0.7rem;
    }

    &__hour-dot {
        width: 0.8rem;
        height: 0.8rem;
        border-radius: 50%;
        background-color: #eab308;
        box-shadow: 0 0 0 2px rgba(234, 179, 8, 0.22);
        @extend %flexItemFixed;
    }

    &__hour-name {
        font-size: 1.65rem;
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);
    }

    &__hour-time {
        position: relative;
        z-index: 2;
        margin-top: auto;
        padding-top: 0.8rem;
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__hour-zodiac {
        @extend %bentoWatermark;
        right: 0.6rem;
        bottom: 0.5rem;
        width: 4.6rem;
        height: 4.6rem;
        opacity: 0.2;
        transform: rotate(-8deg);
    }

    // 4. Footer Modal
    &__footer {
        @extend %flexBetween;
        gap: 1.4rem;
        padding-top: 0.4rem;

        @include abs.screen(sm) {
            flex-direction: column;

            .btn {
                width: 100%;
            }
        }
    }

    &__today-btn {
        height: 4.8rem;
        padding: 0 2.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.45rem;
        color: var(--text-color);

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__jump-btn {
        @extend %flexItemFluid;
        height: 4.8rem;
        padding: 0 2.6rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.55rem;
        font-weight: 700;
        box-shadow: 0 0.8rem 2rem var(--shadow-color);

        &:hover {
            background-color: var(--primary-hover);
            transform: translateY(-1px);
        }
    }
}
```

### \_date-time.scss (858 dòng)

```scss
// scss/components/_date-time.scss
// Cụm Bento Pill: Ngày + Giờ + Thời tiết (Open-Meteo) với vòng sáng dạ quang 60s & hệ animation thời tiết
@use "../abstracts" as abs;

@property --datetime-orbit-angle {
    syntax: "<angle>";
    inherits: false;
    initial-value: 0deg;
}

@keyframes datetimeOrbitSpin {
    from {
        --datetime-orbit-angle: 0deg;
    }
    to {
        --datetime-orbit-angle: 360deg;
    }
}

@keyframes wxSunSpin {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}

@keyframes wxMoonRock {
    0%,
    100% {
        transform: rotate(-7deg) scale(1);
    }
    50% {
        transform: rotate(7deg) scale(1.06);
    }
}

@keyframes wxCloudDrift {
    0%,
    100% {
        transform: translateX(-2px);
    }
    50% {
        transform: translateX(2.5px);
    }
}

@keyframes wxRainBob {
    0%,
    100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-2.5px);
    }
}

@keyframes wxStormFlash {
    0%,
    84%,
    100% {
        transform: translateY(0) scale(1);
        opacity: 1;
    }
    42% {
        transform: translateY(-2px) scale(1.03);
    }
    88% {
        transform: translateY(-1px) scale(1.08);
        opacity: 0.72;
    }
    92% {
        transform: translateY(0) scale(1.05);
        opacity: 1;
    }
}

@keyframes wxDotPulse {
    0% {
        box-shadow: 0 0 0 0 color-mix(in srgb, var(--wx-alert-color, var(--primary-color)) 55%, transparent);
    }
    70% {
        box-shadow: 0 0 0 5px transparent;
    }
    100% {
        box-shadow: 0 0 0 0 transparent;
    }
}

@keyframes wxMetricRainTilt {
    0%,
    100% {
        transform: translateY(0) rotate(0deg);
    }
    50% {
        transform: translateY(-1.5px) rotate(-6deg);
    }
}

@keyframes wxMetricAqiBreathe {
    0%,
    100% {
        transform: scale(1);
        opacity: 0.88;
    }
    50% {
        transform: scale(1.1);
        opacity: 1;
    }
}

@keyframes wxMetricWindSway {
    0%,
    100% {
        transform: translateX(-1.5px);
    }
    50% {
        transform: translateX(2.5px);
    }
}

@keyframes wxCardStaggerIn {
    from {
        opacity: 0;
        transform: translateY(0.6rem);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.header__datetime-wrapper {
    position: relative;
    @extend %flexItemCenter;
    gap: 1.2rem;
    height: 4.2rem;
    padding: 0 1.3rem;
    // Khóa nền đặc để lớp dạ quang ::after (z-index: -1) chỉ tỏa ra mép ngoài, không lem vào trong chữ
    background: linear-gradient(var(--bg-surface), var(--bg-surface)), var(--body-bg);
    border: 1px solid var(--border-color);
    border-radius: 99.9rem;
    font-size: 1.35rem;
    font-weight: 600;
    color: var(--text-color);
    @extend %transTheme;

    // Phương án A: Vòng sáng 60s gồm lõi viền nét (::before) + vầng dạ quang ngoài (::after)
    &::before,
    &::after {
        content: "";
        position: absolute;
        border-radius: inherit;
        background: conic-gradient(
            from var(--datetime-orbit-angle),
            transparent 0deg,
            transparent 230deg,
            color-mix(in srgb, var(--primary-color) 36%, transparent) 295deg,
            var(--primary-color) 340deg,
            color-mix(in srgb, var(--primary-color) 30%, #ffffff) 354deg,
            transparent 360deg
        );
        pointer-events: none;
        animation: datetimeOrbitSpin 60s linear infinite;
        animation-delay: var(--orbit-delay, 0s);
    }

    // Lõi viền sáng sắc nét ôm sát mép ngoài pill
    &::before {
        inset: -1.5px;
        z-index: 2;
        padding: 2px;
        -webkit-mask:
            linear-gradient(#ffffff 0 0) content-box,
            linear-gradient(#ffffff 0 0);
        -webkit-mask-composite: xor;
        mask:
            linear-gradient(#ffffff 0 0) content-box,
            linear-gradient(#ffffff 0 0);
        mask-composite: exclude;
    }

    // Dạ quang tỏa gọn phía sau pill (bị nền đặc của pill che bên trong nên không lem vào giờ)
    &::after {
        inset: -2.5px;
        z-index: -1;
        filter: blur(5.5px);
        opacity: 0.5;
        transition: opacity 0.25s ease;
    }

    &:hover {
        border-color: color-mix(in srgb, var(--primary-color) 28%, var(--border-color));

        &::after {
            opacity: 0.85;
        }
    }

    @include abs.screen(xl) {
        gap: 1rem;
        padding: 0 1.1rem;
    }

    @include abs.screen(md) {
        height: 3.8rem;
        padding: 0 0.95rem;
    }

    @include abs.screen(sm) {
        display: none;
    }
}

.header__date-group,
.header__time-group {
    @extend %flexItemCenter;
    gap: 0.7rem;
    @extend %textNoWrap;
}

.header__date-group {
    @include abs.screen(xl) {
        display: none;
    }
}

.header__time-group {
    padding-left: 1.2rem;
    border-left: 1px solid var(--border-color);
    font-variant-numeric: tabular-nums;

    @include abs.screen(xl) {
        padding-left: 0;
        border-left: none;
    }

    @include abs.screen(lg) {
        display: none;
    }
}

// ==========================================================================
// CỤM THỜI TIẾT OPEN-METEO (HOVER: BENTO TOOLTIP | CLICK: POPOVER | TOAST)
// ==========================================================================
.header__weather-group {
    position: relative;
    @extend %flexItemCenter;
    padding-left: 1.2rem;
    border-left: 1px solid var(--border-color);

    @include abs.screen(lg) {
        padding-left: 0;
        border-left: none;
    }

    &[data-severity="rain"] {
        --wx-alert-color: #0ea5e9;
    }

    &[data-severity="warn"] {
        --wx-alert-color: #f59e0b;
    }

    &[data-severity="danger"] {
        --wx-alert-color: var(--color-danger);
    }

    // Animation riêng theo từng kiểu thời tiết cho cả icon Header lẫn icon Hero trong Popover
    &[data-wx-kind="clear-day"] .header__weather-icon,
    &[data-wx-kind="clear-day"] .header__weather-hero-icon {
        animation: wxSunSpin 18s linear infinite;
    }

    &[data-wx-kind="clear-night"] .header__weather-icon,
    &[data-wx-kind="clear-night"] .header__weather-hero-icon {
        animation: wxMoonRock 4.5s ease-in-out infinite;
    }

    &[data-wx-kind="cloudy"] .header__weather-icon,
    &[data-wx-kind="cloudy"] .header__weather-hero-icon,
    &[data-wx-kind="fog"] .header__weather-icon,
    &[data-wx-kind="fog"] .header__weather-hero-icon {
        animation: wxCloudDrift 4.2s ease-in-out infinite;
    }

    &[data-wx-kind="rain"] .header__weather-icon,
    &[data-wx-kind="rain"] .header__weather-hero-icon,
    &[data-wx-kind="heavy-rain"] .header__weather-icon,
    &[data-wx-kind="heavy-rain"] .header__weather-hero-icon {
        animation: wxRainBob 2.4s ease-in-out infinite;
    }

    &[data-wx-kind="storm"] .header__weather-icon,
    &[data-wx-kind="storm"] .header__weather-hero-icon {
        animation: wxStormFlash 3s ease-in-out infinite;
    }
}

.header__weather-details {
    position: relative;

    // Trồi mượt từng thẻ bên trong Popover khi bấm mở
    &[open] .header__weather-hero {
        animation: wxCardStaggerIn 0.28s ease both;
    }

    &[open] .header__weather-metric {
        animation: wxCardStaggerIn 0.3s ease both;

        &:nth-child(1) {
            animation-delay: 0.04s;
        }
        &:nth-child(2) {
            animation-delay: 0.08s;
        }
        &:nth-child(3) {
            animation-delay: 0.12s;
        }
        &:nth-child(4) {
            animation-delay: 0.16s;
        }
    }
}

.header__weather-summary {
    @extend %inlineFlexCenter;
    gap: 0.55rem;
    height: 3.2rem;
    padding: 0 0.5rem;
    border-radius: 99.9rem;
    cursor: pointer;
    user-select: none;
    color: var(--text-color);
    font-variant-numeric: tabular-nums;
    @extend %transTheme;

    &:hover,
    &:focus-visible {
        color: var(--primary-color);
    }

    // Bento Tooltip xổ xuống dưới Header (không bay ra ngoài mép trên màn hình)
    &.has-bento-tooltip > .bento-tooltip {
        top: calc(100% + 1.4rem);
        bottom: auto;
        left: auto;
        right: -1.2rem;
        z-index: 80;
        width: 29rem;
        transform: translateY(-0.5rem);

        &::after {
            top: auto;
            bottom: 100%;
            left: auto;
            right: 2.8rem;
            transform: none;
            border-color: transparent transparent var(--tooltip-border, var(--primary-color)) transparent;
        }
    }

    @media (hover: hover) {
        &.has-bento-tooltip:hover > .bento-tooltip,
        &.has-bento-tooltip:focus-visible > .bento-tooltip {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
    }
}

.header__weather-details[open] .header__weather-summary {
    color: var(--primary-color);

    > .bento-tooltip {
        display: none;
    }
}

.header__weather-icon-wrap {
    position: relative;
    @extend %inlineFlexCenter;
    width: 2.1rem;
    height: 2.1rem;
    @extend %flexItemFixed;
}

.header__weather-icon {
    width: 2.1rem;
    height: 2.1rem;
    object-fit: contain;
    filter: var(--zodiac-filter);
    will-change: transform;
}

.header__weather-dot {
    position: absolute;
    top: -0.2rem;
    right: -0.25rem;
    width: 0.85rem;
    height: 0.85rem;
    border-radius: 50%;
    background-color: var(--wx-alert-color, var(--primary-color));
    border: 1.5px solid var(--bg-surface);
    animation: wxDotPulse 2.2s ease-out infinite;
}

.header__weather-temp {
    font-size: 1.35rem;
    font-weight: 800;
    @extend %textNoWrap;
}

// Tầng 2: Popover chi tiết thời tiết (mở khi click)
.header__weather-popover {
    @extend %bentoCardElevated;
    @extend %flexColumn;
    @extend %animDropdownFadeIn;
    position: absolute;
    top: calc(100% + 1.4rem);
    right: -1.2rem;
    z-index: 78;
    width: 34rem;
    max-width: calc(100vw - 2.4rem);
    padding: 1.5rem;
    gap: 1.2rem;
    border-radius: 2rem;
    box-shadow: 0 1.6rem 3.8rem var(--shadow-color);
    text-align: left;
    white-space: normal;
}

.header__weather-head {
    @extend %flexBetween;
    gap: 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--border-color);
}

.header__weather-place {
    @extend %flexColumn;
    gap: 0.2rem;
    min-width: 0;
}

.header__weather-city {
    font-size: 1.5rem;
    font-weight: 800;
    color: var(--text-color);
    @extend %textEllipsis;
}

.header__weather-desc {
    font-size: 1.2rem;
    font-weight: 600;
    color: var(--text-muted);
}

.header__weather-gps-btn {
    @extend %pillBadge;
    @extend %flexItemFixed;
    height: 3rem;
    padding: 0 1rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--primary-color);
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible {
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: #ffffff;
    }

    &:disabled {
        opacity: 0.6;
        cursor: wait;
    }
}

.header__weather-hero {
    @extend %flexBetween;
    gap: 1rem;
    padding: 1.1rem 1.3rem;
    border-radius: 1.5rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    @extend %transInteractive;

    &:hover {
        border-color: color-mix(in srgb, var(--primary-color) 45%, var(--border-color));
    }
}

.header__weather-hero-main {
    @extend %flexItemCenter;
    gap: 1.1rem;
}

.header__weather-hero-icon {
    width: 4.4rem;
    height: 4.4rem;
    object-fit: contain;
    filter: var(--zodiac-filter);
    will-change: transform;
    @extend %flexItemFixed;
}

.header__weather-hero-temp {
    display: block;
    font-size: 2.4rem;
    font-weight: 800;
    line-height: 1.1;
    color: var(--text-color);
    font-variant-numeric: tabular-nums;
}

.header__weather-feels {
    display: block;
    margin-top: 0.2rem;
    font-size: 1.18rem;
    font-weight: 600;
    color: var(--text-muted);
}

.header__weather-status-pill {
    @extend %pillBadge;
    @extend %flexItemFixed;
    padding: 0.35rem 1rem;
    font-size: 1.15rem;
    font-weight: 800;
    background-color: var(--primary-soft-bg, var(--body-bg));
    border: 1px solid color-mix(in srgb, var(--wx-alert-color, var(--primary-color)) 45%, var(--border-color));
    color: var(--wx-alert-color, var(--primary-color));
}

.header__weather-metrics {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.8rem;
}

.header__weather-metric {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 0.45rem;
    padding: 0.95rem 1.1rem;
    border-radius: 1.3rem;
    @extend %transInteractive;

    strong {
        font-size: 1.34rem;
        font-weight: 800;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
    }

    &:hover {
        border-color: color-mix(in srgb, var(--primary-color) 50%, var(--border-color));
        transform: translateY(-2px);
        box-shadow: 0 0.6rem 1.4rem var(--shadow-color);
    }

    // Animation nhẹ riêng cho từng icon trong 4 ô thông số
    &:nth-child(1) .header__weather-metric-icon {
        animation: wxMetricRainTilt 2.8s ease-in-out infinite;
    }

    &:nth-child(2) .header__weather-metric-icon {
        animation: wxSunSpin 16s linear infinite;
    }

    &:nth-child(3) .header__weather-metric-icon {
        animation: wxMetricAqiBreathe 3s ease-in-out infinite;
    }

    &:nth-child(4) .header__weather-metric-icon {
        animation: wxMetricWindSway 2.6s ease-in-out infinite;
    }
}

.header__weather-metric-head {
    @extend %flexItemCenter;
    gap: 0.65rem;
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--text-muted);
}

.header__weather-metric-icon {
    width: 2rem;
    height: 2rem;
    object-fit: contain;
    filter: var(--zodiac-filter);
    will-change: transform;
    @extend %flexItemFixed;
}

.header__weather-advice {
    padding: 1rem 1.2rem;
    border-radius: 1.2rem;
    background-color: var(--primary-soft-bg, var(--bg-surface));
    border: 1px solid color-mix(in srgb, var(--wx-alert-color, var(--primary-color)) 40%, var(--border-color));
    font-size: 1.25rem;
    font-weight: 600;
    line-height: 1.5;
    color: var(--text-color);
}

.header__weather-picker {
    @extend %flexColumn;
    gap: 0.85rem;
}

.header__weather-search {
    position: relative;
    @extend %flexItemCenter;
}

.header__weather-search-icon {
    position: absolute;
    left: 1.1rem;
    width: 1.5rem;
    height: 1.5rem;
    opacity: 0.65;
    pointer-events: none;
}

.header__weather-search-input {
    width: 100%;
    height: 3.4rem;
    padding: 0 1.1rem 0 3.3rem;
    border-radius: 1.1rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-size: 1.22rem;
    font-weight: 600;
    color: var(--text-color);
    @extend %transTheme;

    &::placeholder {
        color: var(--text-muted);
        font-weight: 500;
    }

    &:focus {
        outline: none;
        border-color: var(--primary-color);
        background-color: var(--body-bg);
    }
}

.header__weather-search-results {
    @extend %bentoCardElevated;
    @extend %flexColumn;
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    right: 0;
    z-index: 82;
    max-height: 18rem;
    overflow-y: auto;
    padding: 0.45rem;
    gap: 0.25rem;
    border-radius: 1.3rem;
    box-shadow: 0 1.2rem 2.8rem var(--shadow-color);

    &[hidden] {
        display: none;
    }
}

.header__weather-search-item {
    @extend %flexBetween;
    gap: 0.8rem;
    width: 100%;
    padding: 0.7rem 0.9rem;
    border-radius: 0.9rem;
    text-align: left;
    cursor: pointer;
    @extend %transTheme;

    strong {
        font-size: 1.24rem;
        font-weight: 700;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    span {
        font-size: 1.1rem;
        font-weight: 600;
        color: var(--text-muted);
        @extend %flexItemFixed;
    }

    &:hover,
    &:focus-visible {
        background-color: var(--bg-surface);

        strong {
            color: var(--primary-color);
        }
    }
}

.header__weather-search-empty {
    padding: 0.85rem;
    text-align: center;
    font-size: 1.18rem;
    color: var(--text-muted);
}

.header__weather-region-tabs {
    width: 100%;
}

.header__weather-cities {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.6rem;
}

.header__weather-city-chip {
    @extend %inlineFlexCenter;
    width: 100%;
    height: 3rem;
    padding: 0 0.75rem;
    border-radius: 99.9rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    font-size: 1.18rem;
    font-weight: 700;
    color: var(--text-muted);
    cursor: pointer;
    @extend %textEllipsis;
    @extend %transTheme;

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
    }
}

.header__weather-foot {
    @extend %flexBetween;
    gap: 0.8rem;
    padding-top: 0.8rem;
    border-top: 1px dashed var(--border-color);
    font-size: 1.12rem;
    color: var(--text-muted);
}

.header__weather-refresh {
    font-size: 1.18rem;
    font-weight: 800;
    color: var(--primary-color);
    cursor: pointer;

    &:hover {
        text-decoration: underline;
    }
}

// Tầng 3: Micro-toast cảnh báo chủ động (nới rộng để không bị cắt chữ)
.header__weather-toast {
    @extend %flexItemCenter;
    @extend %animDropdownFadeIn;
    position: absolute;
    top: calc(100% + 1.2rem);
    right: -1.2rem;
    z-index: 74;
    gap: 0.7rem;
    width: max-content;
    max-width: min(44rem, calc(100vw - 3.2rem));
    padding: 0.75rem 1rem 0.75rem 1.25rem;
    background-color: var(--body-bg);
    border: 1.5px solid var(--wx-alert-color, var(--primary-color));
    border-radius: 1.8rem;
    box-shadow: 0 1rem 2.4rem var(--shadow-color);

    &[hidden] {
        display: none;
    }
}

.header__weather-toast-body {
    @extend %flexItemCenter;
    gap: 0.7rem;
    min-width: 0;
    text-align: left;
    cursor: pointer;
    color: var(--text-color);
}

.header__weather-toast-dot {
    width: 0.85rem;
    height: 0.85rem;
    border-radius: 50%;
    background-color: var(--wx-alert-color, var(--primary-color));
    @extend %flexItemFixed;
}

.header__weather-toast-text {
    font-size: 1.22rem;
    font-weight: 700;
    line-height: 1.38;
    white-space: normal;
}

.header__weather-toast-close {
    @extend %inlineFlexCenter;
    @extend %flexItemFixed;
    width: 2.2rem;
    height: 2.2rem;
    border-radius: 50%;
    font-size: 1.1rem;
    font-weight: 800;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background-color: var(--bg-surface);
        color: var(--text-color);
    }
}

@media (prefers-reduced-motion: reduce) {
    .header__datetime-wrapper::before,
    .header__datetime-wrapper::after,
    .header__weather-icon,
    .header__weather-hero-icon,
    .header__weather-dot,
    .header__weather-metric-icon,
    .header__weather-details[open] .header__weather-hero,
    .header__weather-details[open] .header__weather-metric {
        animation: none !important;
    }

    .header__datetime-wrapper::before,
    .header__datetime-wrapper::after {
        opacity: 0;
    }
}
```

### \_element-icons.scss (98 dòng)

```scss
// scss/components/_element-icons.scss
// Chuẩn hóa màu bản thể & hiệu ứng động cho hệ thống icon Ngũ Hành trên toàn web
@use "../abstracts" as abs;

.el-icon {
    display: inline-block;
    object-fit: contain;
    transition:
        transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
        filter 0.25s ease;

    // Màu bản thể cố định cho từng hành (tương phản rõ trên cả nền sáng & tối)
    &[data-element="fire"] {
        filter: brightness(0) saturate(100%) invert(34%) sepia(92%) saturate(2400%) hue-rotate(346deg) brightness(98%)
            contrast(98%);
    }

    &[data-element="wood"] {
        filter: brightness(0) saturate(100%) invert(52%) sepia(74%) saturate(460%) hue-rotate(114deg) brightness(94%)
            contrast(96%);
    }

    &[data-element="water"] {
        filter: brightness(0) saturate(100%) invert(44%) sepia(93%) saturate(1950%) hue-rotate(206deg) brightness(98%)
            contrast(98%);
    }

    &[data-element="metal"] {
        filter: brightness(0) saturate(100%) invert(66%) sepia(84%) saturate(750%) hue-rotate(6deg) brightness(95%)
            contrast(96%);
    }

    &[data-element="earth"] {
        filter: brightness(0) saturate(100%) invert(45%) sepia(76%) saturate(1100%) hue-rotate(14deg) brightness(94%)
            contrast(95%);
    }

    // Tự đổi sang trắng sắc nét khi nằm trong nút/thẻ đang active nền màu đậm
    &--invert {
        filter: brightness(0) invert(1);
    }

    // Chế độ 1: Chạy hiệu ứng liên tục (Thẻ Nhật Chủ, khung Visual trong Modal)
    &[data-element-anim="always"] {
        &[data-element="fire"] {
            @extend %animBaziFire;
        }

        &[data-element="wood"] {
            @extend %animBaziWood;
        }

        &[data-element="water"] {
            @extend %animBaziWater;
        }

        &[data-element="metal"] {
            @extend %animBaziMetal;
        }

        &[data-element="earth"] {
            @extend %animBaziEarth;
        }
    }
}

// Chế độ 2: Chạy hiệu ứng khi rê chuột vào khối chứa (.has-el-icon-hover)
.has-el-icon-hover:hover,
.has-el-icon-hover:focus-visible {
    .el-icon[data-element-anim="hover"] {
        &[data-element="fire"] {
            @extend %animBaziFire;
        }

        &[data-element="wood"] {
            @extend %animBaziWood;
        }

        &[data-element="water"] {
            @extend %animBaziWater;
        }

        &[data-element="metal"] {
            @extend %animBaziMetal;
        }

        &[data-element="earth"] {
            @extend %animBaziEarth;
        }
    }
}

@media (prefers-reduced-motion: reduce) {
    .el-icon {
        animation: none !important;
        transition-duration: 0.01ms !important;
    }
}
```

### \_fengshui-card.scss (534 dòng)

```scss
// scss/components/_fengshui-card.scss
@use "../abstracts" as abs;

// Hiệu ứng sóng mời tương tác & lắc nhẹ ký tự "?" (không làm rung Bento Tooltip bên trong)
@keyframes helpBtnRingPulse {
    0% {
        transform: scale(1);
        opacity: 0.65;
    }
    70% {
        transform: scale(1.65);
        opacity: 0;
    }
    100% {
        transform: scale(1.65);
        opacity: 0;
    }
}

@keyframes helpBtnCharInvite {
    0%,
    70%,
    100% {
        transform: scale(1) rotate(0deg);
    }
    76% {
        transform: scale(1.16) rotate(-12deg);
    }
    82% {
        transform: scale(1.16) rotate(12deg);
    }
    88% {
        transform: scale(1.08) rotate(-6deg);
    }
    94% {
        transform: scale(1) rotate(0deg);
    }
}

.fengshui-stack {
    @extend %flexColumn;
    gap: 1.6rem;
}

// 1. Hai ô Giờ Hoàng Đạo & Giờ Hắc Đạo (Đồng bộ icon Mặt Trời / Trăng + Nút "?" + 6 chip giờ)
.fengshui-hours {
    @extend %gridCols2;
    gap: 1.2rem;
    overflow: visible;

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }

    &__box {
        position: relative;
        overflow: visible;
        padding: 1.5rem 1.6rem;
        border-radius: 1.8rem;
        border: 1px solid var(--border-color);
        z-index: 2;
        @extend %transTheme;

        &:hover,
        &:focus-within {
            z-index: 55;
        }

        &--good {
            background-color: var(--status-warn-bg, rgba(234, 179, 8, 0.12));
            border-color: var(--status-warn-border, rgba(234, 179, 8, 0.4));

            .fengshui-hours__title {
                color: var(--status-warn-text, #b45309);
            }

            .fengshui-hours__icon {
                @extend %animHoangDaoSun;
            }

            // Cột trái: căn Tooltip neo từ lề trái để không bao giờ bị cắt ra ngoài khung màn hình
            .fengshui-hours__chip > .bento-tooltip,
            .fengshui-hours__help > .bento-tooltip {
                left: 0;
                transform: translateY(0.6rem);

                &::after {
                    left: 2.6rem;
                    transform: none;
                }
            }

            @media (hover: hover) {
                .fengshui-hours__chip:hover > .bento-tooltip,
                .fengshui-hours__chip:focus-visible > .bento-tooltip,
                .fengshui-hours__help:hover > .bento-tooltip,
                .fengshui-hours__help:focus-visible > .bento-tooltip {
                    transform: translateY(0);
                }
            }
        }

        &--bad {
            background-color: var(--bg-surface);
            border-color: var(--border-color);

            .fengshui-hours__title {
                color: var(--text-color);
            }

            .fengshui-hours__icon {
                @extend %animHacDaoMoon;
            }

            // Cột phải: nút ? sát mép phải nên neo Tooltip từ lề phải để gọn trong khung
            .fengshui-hours__help > .bento-tooltip {
                left: auto;
                right: 0;
                transform: translateY(0.6rem);

                &::after {
                    left: auto;
                    right: 0.9rem;
                    transform: none;
                }
            }

            @media (hover: hover) {
                .fengshui-hours__help:hover > .bento-tooltip,
                .fengshui-hours__help:focus-visible > .bento-tooltip {
                    transform: translateY(0);
                }
            }
        }
    }

    &__head {
        @extend %flexBetween;
        gap: 0.6rem;
        margin-bottom: 1rem;
    }

    &__title {
        @extend %flexItemCenter;
        gap: 0.75rem;
        font-size: 1.38rem;
        font-weight: 800;
        margin-bottom: 0;
    }

    // Icon Mặt Trời (Hoàng Đạo) & Mặt Trăng (Hắc Đạo) dùng chung toàn site
    &__icon {
        width: 1.9rem;
        height: 1.9rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
        will-change: transform;
    }

    // Nút dấu "?" có vòng sóng mời & ký tự lắc nhẹ thu hút người dùng rê chuột
    &__help {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 2.4rem;
        height: 2.4rem;
        border-radius: 50%;
        background-color: var(--body-bg);
        border: 1.5px solid var(--primary-color);
        font-size: 1.2rem;
        font-weight: 800;
        color: var(--primary-color);
        cursor: help;
        box-shadow: 0 0.2rem 0.6rem var(--shadow-color);
        @extend %transInteractive;

        &::before {
            content: "";
            position: absolute;
            inset: -2px;
            border-radius: 50%;
            border: 1.5px solid var(--primary-color);
            pointer-events: none;
            animation: helpBtnRingPulse 2.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }

        > span:not(.bento-tooltip) {
            display: inline-block;
            line-height: 1;
            animation: helpBtnCharInvite 3.2s ease-in-out infinite;
        }

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            transform: scale(1.06);

            &::before {
                animation: none;
                opacity: 0;
            }

            > span:not(.bento-tooltip) {
                animation: none;
            }
        }
    }

    // Giữ tương thích ngược nếu nơi nào còn dùng dot tĩnh
    &__dot {
        width: 0.95rem;
        height: 0.95rem;
        border-radius: 50%;
        @extend %flexItemFixed;

        &--good {
            background-color: #eab308;
            box-shadow: 0 0 0 3px rgba(234, 179, 8, 0.25);
        }

        &--bad {
            background-color: #64748b;
            box-shadow: 0 0 0 3px rgba(100, 116, 139, 0.22);
        }
    }

    &__list {
        font-size: 1.3rem;
        line-height: 1.55;
        color: var(--text-color);
    }

    // Lưới 2 cột đều nhau cho 6 chip giờ (3 hàng gọn gàng chuẩn Bento)
    &__chips {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.65rem;
    }

    &__chip {
        @extend %inlineFlexCenter;
        width: 100%;
        padding: 0.5rem 0.6rem;
        border-radius: 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
        text-decoration: none;
        cursor: pointer;
        @extend %textNoWrap;
        @extend %transInteractive;

        &--good {
            border-color: var(--status-warn-border, rgba(234, 179, 8, 0.4));

            &:hover,
            &:focus-visible {
                background-color: var(--primary-color);
                border-color: var(--primary-color);
                color: #ffffff;
                transform: translateY(-1px);
                box-shadow: 0 0.4rem 1rem var(--shadow-color);
            }
        }

        &--bad {
            &:hover,
            &:focus-visible {
                border-color: var(--primary-color);
                background-color: var(--body-bg);
                color: var(--primary-color);
                transform: translateY(-1px);
                box-shadow: 0 0.4rem 1rem var(--shadow-color);
            }
        }

        .bento-tooltip {
            width: 30rem;
            max-width: calc(100vw - 4rem);
            color: var(--tooltip-text, var(--text-color));
        }

        .bento-tooltip__meta {
            display: block;
            font-size: 1.18rem;
            font-weight: 700;
            color: var(--text-muted);
            line-height: 1.4;

            b {
                color: var(--tooltip-text, var(--text-color));
            }
        }

        .bento-tooltip__ages {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            width: 100%;
            margin-top: 0.15rem;
        }

        .bento-tooltip__age {
            padding: 0.25rem 0.75rem;
            border-radius: 0.75rem;
            font-size: 1.15rem;
            font-weight: 700;
            line-height: 1.3;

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
    }
}

// 2. Thẻ Bento thông số Trực, Sao & Việc nên làm
.fengshui-card {
    @extend %bentoCard;
    @extend %flexColumn;
    gap: 1.4rem;
    padding: 2rem;

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 1.8rem;
    }

    &__group {
        padding-bottom: 1.2rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__head {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 0.6rem;
        font-size: 1.4rem;
    }

    &__label {
        font-weight: 700;
        color: var(--text-color);
    }

    &__val {
        color: var(--primary-color);
    }

    &__badge {
        padding: 0.2rem 0.8rem;
        border-radius: 0.6rem;
        font-size: 1.2rem;
        font-weight: 700;

        &--bad {
            background-color: var(--status-bad-bg, rgba(239, 68, 68, 0.15));
            color: var(--status-bad-text, var(--color-danger));
        }

        &--good {
            background-color: var(--status-good-bg, rgba(34, 197, 94, 0.15));
            color: var(--status-good-text, var(--color-success));
        }
    }

    &__desc {
        margin-top: 0.4rem;
        font-size: 1.35rem;
        font-style: italic;
        color: var(--text-muted);
    }

    &__ages {
        @extend %gridCols2;
        gap: 1rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__age-chip {
        @extend %bentoSubCard;
        padding: 1rem 1.2rem;
        border-radius: 1.2rem;
        font-size: 1.35rem;

        &--good strong {
            color: var(--color-success);
        }

        &--bad strong {
            color: var(--color-danger);
        }
    }

    &__section-title {
        font-size: 1.6rem;
        font-weight: 700;
        color: var(--text-color);
    }
}

// 3. Việc Nên Làm / Không Nên Làm (2 Hộp Bento Con + Tag Chips)
.fengshui-actions {
    @extend %gridCols2;
    gap: 1.2rem;
    padding-bottom: 1.4rem;
    border-bottom: 1px solid var(--border-color);

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }

    &__box {
        @extend %flexColumn;
        gap: 1rem;
        padding: 1.4rem;
        border-radius: 1.6rem;
        border: 1px solid var(--border-color);

        &--do {
            background-color: var(--status-good-bg, rgba(34, 197, 94, 0.06));
            border-color: var(--status-good-border, rgba(34, 197, 94, 0.28));

            .fengshui-actions__badge {
                color: var(--status-good-text, var(--color-success));
            }
            .fengshui-actions__icon {
                background-color: var(--status-good-bg, rgba(34, 197, 94, 0.16));
                color: var(--status-good-text, var(--color-success));
            }
            .fengshui-actions__chip {
                background-color: var(--body-bg);
                border-color: var(--status-good-border, rgba(34, 197, 94, 0.35));
                color: var(--status-good-text, var(--color-success));
            }
        }

        &--dont {
            background-color: var(--status-bad-bg, rgba(239, 68, 68, 0.06));
            border-color: var(--status-bad-border, rgba(239, 68, 68, 0.28));

            .fengshui-actions__badge {
                color: var(--status-bad-text, var(--color-danger));
            }
            .fengshui-actions__icon {
                background-color: var(--status-bad-bg, rgba(239, 68, 68, 0.16));
                color: var(--status-bad-text, var(--color-danger));
            }
            .fengshui-actions__chip {
                background-color: var(--body-bg);
                border-color: var(--status-bad-border, rgba(239, 68, 68, 0.35));
                color: var(--status-bad-text, var(--color-danger));
            }
        }
    }

    &__header {
        @extend %flexBetween;
    }

    &__badge {
        font-size: 1.35rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.03em;
    }

    &__icon {
        @extend %inlineFlexCenter;
        width: 2.4rem;
        height: 2.4rem;
        border-radius: 50%;
        font-size: 1.2rem;
        font-weight: 800;
    }

    &__list {
        @extend %flexWrapGap;
        gap: 0.8rem;
    }

    &__chip {
        padding: 0.5rem 1.1rem;
        border-radius: 99.9rem;
        border: 1px solid transparent;
        font-size: 1.3rem;
        font-weight: 600;
        box-shadow: 0 0.2rem 0.6rem var(--shadow-color);
    }
}

.fengshui-quote {
    text-align: center;
    padding-top: 0.4rem;

    &__text {
        font-size: 1.4rem;
        font-style: italic;
        color: var(--text-muted);
    }

    &__author {
        display: block;
        margin-top: 0.4rem;
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-muted);
    }
}

@media (prefers-reduced-motion: reduce) {
    .fengshui-hours__icon,
    .fengshui-hours__help::before,
    .fengshui-hours__help > span:not(.bento-tooltip) {
        animation: none !important;
    }
}
```

### \_festival-calendar.scss (2200 dòng)

```scss
// scss/components/_festival-calendar.scss
@use "../abstracts" as abs;

.festival-svg-icon {
    width: 1.55rem;
    height: 1.55rem;
    flex-shrink: 0;
    display: inline-block;
}

.festival-cal {
    @extend %flexColumn;
    gap: 2rem;
    line-height: 1.5;

    &__dot {
        display: inline-block;
        width: 0.75rem;
        height: 0.75rem;
        border-radius: 50%;
        @extend %flexItemFixed;

        &--lunar {
            background-color: #ef4444;
        }

        &--solar {
            background-color: #2563eb;
        }

        &--dayoff {
            background-color: #10b981;
        }

        &--buddhism {
            background-color: #d97706;
        }
    }

    &__workspace {
        display: grid;
        grid-template-columns: 38rem minmax(0, 1fr);
        align-items: start;
        gap: 2rem;

        @include abs.screen(xl) {
            grid-template-columns: 34rem minmax(0, 1fr);
        }

        @include abs.screen(lg) {
            grid-template-columns: 1fr;
        }
    }

    &__sticky-left {
        @extend %flexColumn;
        gap: 1.6rem;
        position: sticky;
        top: calc(1.6rem + var(--countdown-exact-h, 17.6rem) + 1.8rem);
        z-index: 20;

        @include abs.screen(xl) {
            top: 2rem;
        }

        @include abs.screen(lg) {
            position: static;
        }
    }

    &__main-right {
        @extend %flexColumn;
        gap: 2rem;
        min-width: 0;
    }
}

// ==========================================================================
// ROW 1 (STICKY): THANH ĐỒNG HỒ ĐẾM NGƯỢC + NHẮC LỊCH + CHIA SẺ
// ==========================================================================
.festival-countdown-bar {
    @extend %bentoCardElevated;
    position: sticky;
    top: 1.6rem;
    z-index: 45;
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    align-items: center;
    gap: 2.2rem;
    padding: 2rem 2.6rem;

    @include abs.screen(xl) {
        position: relative;
        top: 0;
        grid-template-columns: 1fr;
        gap: 1.6rem;
    }

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 2rem;
        gap: 1.4rem;
    }

    &__info {
        @extend %flexColumn;
        justify-content: space-between;
        gap: 0.85rem;
        min-width: 0;
    }

    &__top-row {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        gap: 1.2rem;

        @include abs.screen(md) {
            grid-template-columns: 1fr;
            gap: 1rem;
        }
    }

    &__badge {
        @extend %pillPrimarySoft;
        @extend %flexItemFixed;
        gap: 0.65rem;
        width: fit-content;
        height: 3.5rem;
        padding: 0 1.25rem;
    }

    &__pulse-dot {
        width: 0.8rem;
        height: 0.8rem;
        border-radius: 50%;
        background-color: var(--primary-color);
        animation: pulse 2s ease-in-out infinite;
    }

    &__selector {
        @extend %flexYCenterRight;
        gap: 0.75rem;
        width: 100%;
        min-width: 0;

        @include abs.screen(md) {
            justify-content: flex-start;
        }
    }

    &__select-label {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        gap: 0.45rem;
        font-size: 1.28rem;
        font-weight: 800;
        color: var(--text-muted);
        @extend %textNoWrap;

        svg {
            color: var(--primary-color);
        }
    }

    &__heading {
        font-size: clamp(1.85rem, 2.2vw, 2.4rem);
        font-weight: 800;
        line-height: 1.3;
        color: var(--text-color);

        strong {
            color: var(--primary-color);
        }
    }

    &__subtitles {
        @extend %flexColumn;
        gap: 0.3rem;
        min-width: 0;
    }

    &__sub-line {
        @extend %flexItemCenter;
        gap: 0.65rem;
        font-size: 1.32rem;
        font-weight: 600;
        line-height: 1.45;
        color: var(--text-color);

        span {
            @extend %textEllipsisFlex;

            @include abs.screen(md) {
                white-space: normal;
                overflow: visible;
            }
        }

        &--lunar {
            color: var(--text-muted);
        }
    }

    &__sub-icon {
        width: 1.65rem;
        height: 1.65rem;
        object-fit: contain;
        opacity: 0.85;
        @extend %flexItemFixed;

        &--zodiac {
            filter: var(--zodiac-filter);
            opacity: 1;
        }
    }

    &__actions {
        @extend %flexWrapGap;
        gap: 0.8rem;
        margin-top: 0.15rem;
    }

    &__action-btn {
        @extend %inlineFlexCenter;
        gap: 0.55rem;
        height: 3.3rem;
        padding: 0 1.25rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.22rem;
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

        &.is-active,
        &.is-copied {
            background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 12%, var(--body-bg)));
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__clock-wrap {
        @extend %flexYCenterRight;
        width: 100%;
    }

    &__timer {
        display: grid;
        grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr;
        align-items: center;
        gap: 0.8rem;
        width: 100%;
        padding: 1.4rem 1.8rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 2.2rem;
        font-family: abs.$body-font-family;

        @include abs.screen(sm) {
            padding: 1rem;
            gap: 0.4rem;
            border-radius: 1.6rem;
        }
    }

    &__unit {
        @extend %bentoCard;
        @extend %flexColumnCenterAll;
        gap: 0.35rem;
        height: 9.4rem;
        padding: 1rem 0.6rem;
        border-width: 1.5px;
        border-radius: 1.6rem;
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);

        @include abs.screen(sm) {
            height: 7.2rem;
            padding: 0.6rem 0.2rem;
            border-radius: 1.2rem;
        }

        &--sec {
            background-color: var(--primary-soft-bg, var(--body-bg));
            border-color: var(--primary-color);
        }
    }

    &__num {
        font-family: abs.$body-font-family;
        font-size: clamp(2.5rem, 3.6vw, 4.2rem);
        font-weight: 800;
        line-height: 1;
        letter-spacing: -0.03em;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
        @extend %transTheme;

        @include abs.screen(sm) {
            font-size: 2.2rem;
        }

        &--sec {
            color: var(--primary-active);
        }
    }

    &__unit-label {
        font-size: 1.12rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-muted);

        @include abs.screen(sm) {
            font-size: 1rem;
        }
    }

    &__sep {
        font-size: 2.5rem;
        font-weight: 800;
        color: var(--primary-color);
        animation: pulse 2s ease-in-out infinite;

        @include abs.screen(sm) {
            font-size: 1.8rem;
        }
    }
}

// ==========================================================================
// DẢI 3 SỰ KIỆN SẮP TỚI NHẤT (TIMELINE MINI)
// ==========================================================================
.festival-upcoming-bar {
    @extend %bentoCard;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 1.4rem;
    padding: 1.2rem 1.8rem;
    border-radius: 2rem;

    @include abs.screen(lg) {
        grid-template-columns: 1fr;
        gap: 1rem;
    }

    &__label {
        @extend %inlineFlexCenter;
        gap: 0.65rem;
        font-size: 1.3rem;
        font-weight: 800;
        color: var(--primary-color);
        @extend %textNoWrap;
    }

    &__icon {
        width: 1.8rem;
        height: 1.8rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
    }

    &__list {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1rem;

        @include abs.screen(md) {
            grid-template-columns: 1fr;
        }
    }

    &__item {
        @extend %flexBetween;
        gap: 1rem;
        padding: 0.85rem 1.2rem;
        border-radius: 1.3rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        text-align: left;
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible,
        &.is-active {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, var(--body-bg));
            transform: translateY(-1px);
        }
    }

    &__item-main {
        @extend %flexColumn;
        min-width: 0;

        strong {
            font-size: 1.32rem;
            font-weight: 800;
            color: var(--text-color);
            @extend %textEllipsis;
        }

        small {
            font-size: 1.15rem;
            font-weight: 600;
            color: var(--text-muted);
            font-variant-numeric: tabular-nums;
        }
    }

    &__days {
        @extend %pillBadge;
        padding: 0.25rem 0.85rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.12rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
        @extend %flexItemFixed;
    }
}

// ==========================================================================
// CUSTOM DROPDOWN CHỌN SỰ KIỆN
// ==========================================================================
.festival-picker {
    position: relative;
    width: 30rem;
    max-width: 100%;
    min-width: 0;

    @include abs.screen(md) {
        flex: 1 1 0%;
        width: auto;
    }

    &__sr-only {
        @extend %srOnly;
    }

    &__summary {
        @extend %flexBetween;
        gap: 0.6rem;
        width: 100%;
        height: 3.8rem;
        padding: 0 1.2rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.32rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        user-select: none;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
        }
    }

    &[open] &__summary {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &__summary-name {
        @extend %textEllipsisFlex;
        text-align: left;
        font-weight: 800;
        color: var(--text-color);
    }

    &__summary-date {
        @extend %flexItemFixed;
        padding: 0.2rem 0.65rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 0.7rem;
        font-size: 1.12rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__arrow {
        @extend %flexItemFixed;
        width: 1.5rem;
        height: 1.5rem;
        @extend %transBurgerBar;
    }

    &[open] &__arrow {
        transform: rotate(180deg);
    }

    &__popover {
        @extend %bentoCardElevated;
        @extend %flexColumn;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        right: 0;
        z-index: 85;
        width: 38rem;
        max-width: calc(100vw - 3.2rem);
        padding: 1.2rem;
        border-radius: 2rem;
        box-shadow: 0 1.6rem 3.8rem var(--shadow-color);
        gap: 1rem;

        @include abs.screen(md) {
            left: 0;
            right: 0;
            width: 100%;
        }
    }

    &__search-box {
        width: 100%;
    }

    &__search-input {
        @extend %bentoInput;
        height: 3.8rem;
        padding: 0 1.2rem;
        border-width: 1px;
        border-radius: 1.1rem;
        font-size: 1.3rem;
        font-weight: 600;
    }

    &__tabs {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 0.4rem;
        padding: 0.35rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.1rem;
    }

    &__tab {
        @extend %inlineFlexCenter;
        height: 3rem;
        border-radius: 0.8rem;
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-muted);
        cursor: pointer;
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
        gap: 0.35rem;
        max-height: 24rem;
        overflow-y: auto;
        padding-right: 0.3rem;
    }

    &__option {
        @extend %flexBetween;
        gap: 1rem;
        width: 100%;
        padding: 0.85rem 1.1rem;
        border-radius: 1rem;
        font-size: 1.32rem;
        font-weight: 600;
        color: var(--text-color);
        text-align: left;
        cursor: pointer;
        @extend %transTheme;

        &:hover,
        &:focus-visible {
            background-color: var(--bg-surface);
            color: var(--primary-color);
        }

        &.is-selected {
            background-color: var(--primary-color);
            color: #ffffff;

            .festival-picker__opt-name,
            .festival-picker__opt-date {
                color: #ffffff;
            }

            .festival-picker__opt-date {
                background-color: rgba(255, 255, 255, 0.2);
                border-color: rgba(255, 255, 255, 0.35);
            }
        }
    }

    &__opt-name {
        @extend %textEllipsisFlex;
        font-weight: 700;
    }

    &__opt-date {
        @extend %flexItemFixed;
        padding: 0.2rem 0.65rem;
        border-radius: 0.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
    }

    &__foot {
        padding-top: 0.6rem;
        border-top: 1px dashed var(--border-color);
        text-align: center;
        font-size: 1.15rem;
        font-weight: 600;
        color: var(--text-muted);
    }
}

// ==========================================================================
// CỘT TRÁI: THẺ HERO TIÊU ĐIỂM (HIỂN THỊ TRỌN VẸN, KHÔNG CẮT CHỮ)
// ==========================================================================
.festival-hero {
    position: relative;
    overflow: hidden;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 1.6rem;
    padding: 2.4rem;
    background-color: var(--primary-color);
    border: 1px solid var(--primary-hover);
    border-radius: 2.6rem;
    color: #ffffff;
    box-shadow: 0 1rem 2.8rem var(--shadow-color);
    @extend %transTheme;

    @include abs.screen(sm) {
        padding: 1.8rem;
        border-radius: 2rem;
    }

    &__top {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.85rem;
        padding-bottom: 1.4rem;
        border-bottom: 1px solid var(--hero-border-color);
    }

    &__badges {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: center;
        gap: 0.7rem;
    }

    &__pill {
        @extend %pillBadge;
        justify-self: start;
        max-width: 100%;
        padding: 0.4rem 1.15rem;
        font-size: 1.16rem;
        font-weight: 800;
        background-color: #ffffff;
        color: var(--primary-active);
        line-height: 1.35;
        @extend %textEllipsis;
    }

    &__type-badge {
        @extend %pillBadge;
        @extend %flexItemFixed;
        padding: 0.38rem 1.05rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);
        color: #ffffff;
        font-size: 1.16rem;
        @extend %textNoWrap;

        .festival-cal__dot {
            box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.88);
        }
    }

    &__date-row {
        @extend %flexItemCenter;
        align-items: baseline;
        flex-wrap: wrap;
        gap: 1rem;
        margin-top: 0.2rem;
    }

    &__solar {
        font-size: clamp(4.4rem, 5vw, 5.6rem);
        font-weight: 800;
        line-height: 1;
        letter-spacing: -0.03em;
        font-variant-numeric: tabular-nums;
    }

    &__weekday-group {
        @extend %flexColumn;
        gap: 0.15rem;
    }

    &__weekday {
        font-size: 1.9rem;
        font-weight: 800;
        line-height: 1.2;
        color: #ffffff;
    }

    &__year {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--hero-text-soft);
    }

    &__title {
        font-size: 2.05rem;
        font-weight: 800;
        line-height: 1.3;
        color: #ffffff;
    }

    &__lunar {
        font-size: 1.35rem;
        line-height: 1.45;
        color: var(--hero-text-soft);

        strong {
            color: #ffffff;
        }
    }

    &__detail-box {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 1rem;
        padding: 1.4rem 1.5rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);
        border-radius: 1.6rem;
    }

    &__desc {
        font-size: 1.32rem;
        line-height: 1.55;
        color: #ffffff;
    }

    &__hours-line {
        @extend %flexColumn;
        gap: 0.3rem;
        padding-top: 0.85rem;
        border-top: 1px dashed var(--hero-border-color);
    }

    &__hours-label {
        font-size: 1.15rem;
        font-weight: 700;
        text-transform: uppercase;
        color: var(--hero-text-soft);
    }

    &__hours-val {
        font-size: 1.28rem;
        font-weight: 700;
        line-height: 1.5;
        color: #ffffff;
    }

    &__footer {
        position: relative;
        z-index: 2;
        padding-top: 0.2rem;
    }

    &__actions {
        @extend %flexColumn;
        gap: 0.8rem;
    }

    &__link {
        @extend %flexBetween;
        gap: 0.8rem;
        width: 100%;
        height: 4.1rem;
        padding: 0 1.6rem;
        background-color: var(--hero-chip-bg);
        color: #ffffff;
        border: 1px solid var(--hero-border-color);
        border-radius: 99.9rem;
        font-size: 1.32rem;
        font-weight: 700;
        text-decoration: none;
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-active);
            border-color: #ffffff;
            transform: translateY(-1px);
        }

        &--primary {
            background-color: #ffffff;
            border-color: #ffffff;
            color: var(--primary-active);

            &:hover,
            &:focus-visible {
                background-color: var(--body-bg);
                color: var(--primary-color);
            }
        }
    }

    &__zodiac {
        @extend %bentoWatermark;
        right: -0.8rem;
        bottom: -0.8rem;
        width: 14rem;
        height: 14rem;
        opacity: 0.14;
        filter: var(--zodiac-filter-active);
        transform: none;
    }
}

// ==========================================================================
// CỘT PHẢI (TRÊN): BỘ ĐIỀU KHIỂN NĂM 1900-2100 + TÌM KIẾM + BENTO 4 QUÝ
// ==========================================================================
.festival-controls {
    @extend %bentoCard;
    @extend %flexColumn;
    position: relative;
    z-index: 30;
    overflow: visible;
    justify-content: space-between;
    gap: 1.4rem;
    padding: 2.2rem 2.4rem;
    border-radius: 2.6rem;
    box-shadow: 0 0.8rem 2.4rem var(--shadow-color);

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 2rem;
    }

    &__head {
        @extend %flexBetween;
        align-items: center;
        flex-wrap: wrap;
        gap: 1.4rem;
    }

    &__intro {
        @extend %flexColumn;
        gap: 0.4rem;
    }

    &__eyebrow-row {
        @extend %flexWrapGap;
    }

    &__badge,
    &__count-pill {
        @extend %pillBadge;
        padding: 0.35rem 1.2rem;
        font-size: 1.25rem;
        font-weight: 700;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--primary-color);
    }

    &__count-pill {
        color: var(--text-muted);
    }

    &__heading {
        font-size: clamp(2.1rem, 2.4vw, 2.6rem);
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-color);
    }

    &__year-toolbar {
        @extend %flexItemCenter;
        gap: 0.6rem;
        padding: 0.45rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.5rem;
    }

    &__year-dropdown {
        position: relative;
    }

    &__year-popover {
        @extend %bentoCard;
        @extend %flexColumn;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        right: 0;
        z-index: 75;
        width: 24rem;
        max-width: calc(100vw - 3.2rem);
        padding: 1rem;
        gap: 0.8rem;
        border: 1.5px solid var(--primary-color);
        border-radius: 1.8rem;
        box-shadow: 0 1.4rem 3.4rem var(--shadow-color);
    }

    &__year-search-wrap {
        width: 100%;
    }

    &__year-search {
        width: 100%;
        height: 3.6rem;
        padding: 0 1.1rem;
        border-radius: 1rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.28rem;
        font-weight: 600;
        color: var(--text-color);

        &:focus {
            outline: none;
            border-color: var(--primary-color);
            background-color: var(--body-bg);
        }
    }

    &__year-list {
        @extend %flexColumn;
        gap: 0.3rem;
        max-height: 26rem;
        overflow-y: auto;
        padding-right: 0.2rem;
    }

    &__year-opt {
        @extend %flexBetween;
        gap: 0.8rem;
        width: 100%;
        padding: 0.72rem 1rem;
        border-radius: 0.9rem;
        font-size: 1.28rem;
        font-weight: 700;
        color: var(--text-color);
        text-align: left;
        cursor: pointer;
        font-variant-numeric: tabular-nums;
        @extend %transTheme;

        small {
            font-size: 1.12rem;
            font-weight: 600;
            color: var(--text-muted);
        }

        &:hover,
        &:focus-visible {
            background-color: var(--bg-surface);
            color: var(--primary-color);
        }

        &.is-selected {
            background-color: var(--primary-color);
            color: #ffffff;

            small {
                color: rgba(255, 255, 255, 0.88);
            }
        }
    }

    &__year-empty {
        padding: 1.2rem 0.6rem;
        text-align: center;
        font-size: 1.22rem;
        color: var(--text-muted);
    }

    &__filter-row {
        @extend %flexColumn;
        gap: 1rem;
        padding-top: 1.2rem;
        border-top: 1px dashed var(--border-color);
    }

    &__filter-bar {
        @extend %flexWrapGap;
        gap: 0.65rem;
    }

    &__filter-btn {
        @extend %inlineFlexCenter;
        gap: 0.6rem;
        height: 3.7rem;
        padding: 0 1.35rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 99.9rem;
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        @extend %transInteractive;

        small {
            padding: 0.1rem 0.55rem;
            border-radius: 99.9rem;
            background-color: var(--body-bg);
            font-size: 1.12rem;
            font-weight: 800;
            color: var(--text-muted);
            font-variant-numeric: tabular-nums;
        }

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;

            small {
                background-color: rgba(255, 255, 255, 0.22);
                color: #ffffff;
            }

            .festival-controls__filter-icon {
                filter: brightness(0) invert(1);
            }
        }
    }

    &__filter-icon {
        width: 1.5rem;
        height: 1.5rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
    }

    &__search-group {
        @extend %flexItemCenter;
        gap: 0.8rem;
        width: 100%;

        @include abs.screen(sm) {
            flex-direction: column;
            align-items: stretch;
        }
    }

    &__search-wrap {
        position: relative;
        flex: 1;
        min-width: 0;
    }

    &__search-icon {
        position: absolute;
        left: 1.15rem;
        top: 50%;
        transform: translateY(-50%);
        width: 1.55rem;
        height: 1.55rem;
        color: var(--text-muted);
        pointer-events: none;
    }

    &__search-input {
        width: 100%;
        height: 3.7rem;
        padding: 0 1.2rem 0 3.5rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.28rem;
        font-weight: 600;
        color: var(--text-color);
        @extend %transTheme;

        &:focus {
            outline: none;
            border-color: var(--primary-color);
            background-color: var(--body-bg);
        }
    }

    &__reset-btn {
        @extend %pillPrimarySoft;
        gap: 0.5rem;
        height: 3.7rem;
        padding: 0 1.3rem;
        font-size: 1.24rem;
        cursor: pointer;
        @extend %transInteractive;

        &:hover {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }
}

.festival-seasons-bento {
    display: grid;
    grid-template-columns: auto repeat(4, minmax(0, 1fr));
    align-items: stretch;
    gap: 0.8rem;

    @include abs.screen(xxl) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }

    &__master {
        @extend %inlineFlexCenter;
        gap: 0.7rem;
        min-width: 10.6rem;
        padding: 1rem 1.4rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 1.6rem;
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-color);
        cursor: pointer;
        @extend %textNoWrap;
        @extend %transInteractive;

        @include abs.screen(xxl) {
            grid-column: 1 / -1;
            min-height: 4.2rem;
        }

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }

        &.is-active {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.6rem 1.6rem var(--shadow-color);

            .festival-seasons-bento__master-icon {
                filter: brightness(0) invert(1);
            }
        }
    }

    &__master-icon {
        width: 1.8rem;
        height: 1.8rem;
        opacity: 0.85;
    }

    &__quarter {
        @extend %bentoSubCard;
        @extend %flexColumn;
        justify-content: space-between;
        gap: 0.55rem;
        padding: 0.8rem 0.9rem 0.9rem;
        border-width: 1.5px;
        border-radius: 1.6rem;

        &:has(.is-active),
        &.is-quarter-active {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, var(--bg-surface));
        }
    }

    &__q-label {
        display: block;
        text-align: center;
        font-size: 1.1rem;
        font-weight: 800;
        color: var(--text-muted);
        @extend %textNoWrap;
    }

    &__q-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0.45rem;
    }

    &__btn {
        position: relative;
        @extend %inlineFlexCenter;
        height: 3.2rem;
        padding: 0 0.4rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 0.9rem;
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        @extend %transInteractive;

        &[data-has-major="true"]::after {
            content: "";
            position: absolute;
            top: 0.3rem;
            right: 0.3rem;
            width: 0.45rem;
            height: 0.45rem;
            border-radius: 50%;
            background-color: var(--primary-color);
        }

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }

        &.is-active {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1rem var(--shadow-color);

            &[data-has-major="true"]::after {
                background-color: #ffffff;
            }
        }
    }
}

// ==========================================================================
// CỘT PHẢI (DƯỚI): KHUNG LƯỚI BENTO SỰ KIỆN (KHÔNG CẮT SCROLLBAR NỘI BỘ)
// ==========================================================================
.festival-bento-box {
    @extend %bentoCard;
    @extend %flexColumn;
    gap: 1.6rem;
    padding: 2.2rem 2.4rem;
    border-radius: 2.6rem;
    box-shadow: 0 0.8rem 2.4rem var(--shadow-color);

    @include abs.screen(sm) {
        padding: 1.6rem;
        border-radius: 2rem;
    }

    &__bar {
        @extend %flexBetween;
        padding-bottom: 1rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__hint {
        @extend %flexItemCenter;
        gap: 0.65rem;
        font-size: 1.28rem;
        font-weight: 600;
        color: var(--text-muted);

        svg {
            color: var(--primary-color);
        }
    }

    &__empty {
        padding: 3.2rem 2rem;
        text-align: center;
        background-color: var(--bg-surface);
        border: 1px dashed var(--border-color);
        border-radius: 2rem;
    }

    &__empty-text {
        font-size: 1.45rem;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__footer {
        @extend %flexColumn;
        align-items: center;
        gap: 1.2rem;
        padding-top: 0.4rem;
    }

    &__more-btn {
        @extend %inlineFlexCenter;
        gap: 0.8rem;
        width: 100%;
        max-width: 46rem;
        height: 4.4rem;
        padding: 0 2.2rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 99.9rem;
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--text-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            transform: translateY(-2px);
            box-shadow: 0 0.8rem 2rem var(--shadow-color);

            .festival-bento-box__more-arrow {
                filter: brightness(0) invert(1);
            }
        }

        &[aria-expanded="true"] .festival-bento-box__more-arrow {
            transform: rotate(180deg);
        }
    }

    &__more-arrow {
        width: 1.6rem;
        height: 1.6rem;
        transition: transform 0.25s ease;
    }

    &__subnote {
        @extend %flexBetween;
        flex-wrap: wrap;
        width: 100%;
        gap: 1rem;
        padding-top: 1rem;
        border-top: 1px dashed var(--border-color);
        font-size: 1.25rem;
        color: var(--text-muted);
    }

    &__ext-link {
        @extend %inlineFlexCenter;
        gap: 0.4rem;
        font-weight: 700;
        color: var(--primary-color);

        &:hover {
            text-decoration: underline;
        }
    }
}

.festival-bento-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-rows: minmax(14rem, auto);
    grid-auto-flow: dense;
    gap: 1.4rem;

    @include abs.screen(md) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include abs.screen(sm) {
        grid-template-columns: 1fr;
    }
}

.festival-tile {
    @extend %bentoSubCard;
    @extend %flexColumn;
    position: relative;
    overflow: hidden;
    grid-column: span 1;
    grid-row: span 1;
    width: 100%;
    justify-content: space-between;
    gap: 1.2rem;
    padding: 1.6rem;
    border-width: 1.5px;
    border-radius: 2rem;
    text-align: left;
    color: inherit;
    cursor: pointer;
    @extend %transInteractive;

    &[data-fill-span="2"] {
        grid-column: span 2;

        @include abs.screen(sm) {
            grid-column: span 1;
        }
    }

    &[data-fill-span="3"] {
        grid-column: span 3;

        @include abs.screen(md) {
            grid-column: span 2;
        }

        @include abs.screen(sm) {
            grid-column: span 1;
        }
    }

    &:hover,
    &:focus-visible {
        border-color: color-mix(in srgb, var(--primary-color) 65%, var(--border-color));
        transform: translateY(-2px);
        box-shadow: 0 0.8rem 2rem var(--shadow-color);
    }

    &.is-active {
        background-color: var(--primary-soft-bg, var(--body-bg));
        border: 2px solid var(--primary-color);
        box-shadow: 0 0.8rem 2.2rem var(--shadow-color);
    }

    &[data-major="true"],
    &--major {
        grid-column: span 2;
        grid-row: span 2;
        padding: 2.2rem;
        background-color: var(--primary-color);
        border-color: var(--primary-hover);
        color: #ffffff;
        box-shadow: 0 1rem 2.6rem var(--shadow-color);

        @include abs.screen(sm) {
            grid-column: span 1;
            grid-row: span 1;
            padding: 1.8rem;
        }

        &:hover,
        &:focus-visible {
            background-color: var(--primary-hover);
            border-color: rgba(255, 255, 255, 0.7);
            color: #ffffff;
            transform: translateY(-3px);

            .festival-tile__zodiac {
                opacity: 0.26;
                transform: scale(1.06) rotate(0deg);
            }
        }

        &.is-active {
            background-color: var(--primary-hover);
            border: 2px solid #ffffff;
            box-shadow:
                0 0 0 3px color-mix(in srgb, var(--primary-color) 40%, transparent),
                0 1.2rem 2.8rem var(--shadow-color);
            color: #ffffff;
        }
    }

    &__head {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        gap: 0.6rem;
        width: 100%;
    }

    &__head-badges {
        @extend %flexItemCenter;
        gap: 0.45rem;
        flex-wrap: wrap;
        justify-content: flex-end;
    }

    &__day-badge {
        padding: 0.35rem 0.95rem;
        border-radius: 1rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.42rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;

        &--lunar {
            border-color: rgba(239, 68, 68, 0.4);
            color: var(--color-danger);
        }
    }

    &__badge {
        @extend %pillBadge;
        padding: 0.25rem 0.85rem;
        font-size: 1.12rem;

        &--solar {
            background-color: rgba(37, 99, 235, 0.12);
            color: #1d4ed8;
        }

        &--lunar {
            background-color: rgba(239, 68, 68, 0.12);
            color: #b91c1c;
        }

        &--dayoff {
            background-color: rgba(16, 185, 129, 0.14);
            color: #047857;
        }
    }

    &__body {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.35rem;
        width: 100%;
        margin-top: auto;
    }

    &__name {
        font-size: 1.52rem;
        font-weight: 800;
        line-height: 1.35;
        color: var(--text-color);
        @extend %textClamp2;
    }

    &__meta {
        font-size: 1.24rem;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__major-tag {
        @extend %pillBadge;
        padding: 0.38rem 1.15rem;
        background-color: #ffffff;
        color: var(--primary-active);
    }

    &__type-pill {
        @extend %pillBadge;
        padding: 0.35rem 1.05rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);
        color: #ffffff;
        font-weight: 700;
    }

    &__main {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        gap: 0.6rem;
        margin: auto 0;
    }

    &__title {
        font-size: clamp(1.9rem, 2.1vw, 2.35rem);
        font-weight: 800;
        line-height: 1.25;
        color: #ffffff;
    }

    &__desc {
        font-size: 1.34rem;
        line-height: 1.5;
        color: var(--hero-text-soft);
        @extend %textClamp3;
    }

    &__foot {
        position: relative;
        z-index: 2;
        @extend %flexBetween;
        align-items: flex-end;
        width: 100%;
        padding-top: 1.2rem;
        border-top: 1px solid var(--hero-border-color);
    }

    &__big-date {
        @extend %flexColumn;
        gap: 0.2rem;
    }

    &__big-num {
        font-size: clamp(3.1rem, 3.6vw, 4rem);
        font-weight: 800;
        line-height: 1;
        letter-spacing: -0.03em;
        color: #ffffff;
        font-variant-numeric: tabular-nums;
    }

    &__big-sub {
        font-size: 1.24rem;
        font-weight: 700;
        color: var(--hero-text-soft);
    }

    &__cta {
        @extend %inlineFlexCenter;
        width: 3.6rem;
        height: 3.6rem;
        border-radius: 50%;
        background-color: var(--hero-chip-bg);
        border: 1px solid var(--hero-border-color);
        color: #ffffff;
    }

    &__zodiac {
        @extend %bentoWatermark;
        width: 14rem;
        height: 14rem;
        opacity: 0.16;
        filter: var(--zodiac-filter-active);
        transform: rotate(-8deg);
    }
}

// ==========================================================================
// TẦNG MỚI: LỊCH NGHỈ LỄ & MẸO GHÉP PHÉP (HOLIDAY PLANNER)
// ==========================================================================
.festival-planner {
    @extend %bentoCard;
    @extend %flexColumn;
    gap: 2rem;
    padding: 2.6rem 2.8rem;
    border-radius: 2.8rem;
    box-shadow: 0 0.8rem 2.4rem var(--shadow-color);

    @include abs.screen(sm) {
        padding: 1.8rem;
        border-radius: 2rem;
    }

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        align-items: flex-end;
        gap: 1.4rem;
    }

    &__eyebrow {
        display: inline-block;
        margin-bottom: 0.35rem;
        font-size: 1.2rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--primary-color);
    }

    &__title {
        font-size: clamp(2rem, 2.5vw, 2.6rem);
        font-weight: 800;
        line-height: 1.25;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.35rem;
        font-size: 1.32rem;
        color: var(--text-muted);
    }

    &__stat-pill {
        @extend %flexColumn;
        align-items: flex-end;
        gap: 0.1rem;
        padding: 0.9rem 1.6rem;
        border-radius: 1.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);

        span {
            font-size: 1.15rem;
            font-weight: 700;
            color: var(--text-muted);
        }

        strong {
            font-size: 1.85rem;
            font-weight: 800;
            color: var(--primary-color);
            font-variant-numeric: tabular-nums;
        }
    }

    &__grid {
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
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
}

.festival-plan-card {
    @extend %bentoSubCard;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 1.2rem;
    padding: 1.8rem;
    border-radius: 2rem;
    text-align: left;
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        transform: translateY(-2px);
        box-shadow: 0 0.8rem 2rem var(--shadow-color);
    }

    &__top {
        @extend %flexBetween;
        gap: 0.6rem;
        width: 100%;
    }

    &__date {
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__days-badge {
        @extend %pillBadge;
        padding: 0.25rem 0.85rem;
        background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 12%, var(--body-bg)));
        border: 1px solid color-mix(in srgb, var(--primary-color) 35%, transparent);
        font-size: 1.12rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    &__title {
        font-size: 1.55rem;
        font-weight: 800;
        line-height: 1.3;
        color: var(--text-color);
    }

    &__weekday {
        font-size: 1.22rem;
        font-weight: 600;
        color: var(--text-muted);
    }

    &__tip {
        padding: 1rem 1.1rem;
        border-radius: 1.2rem;
        background-color: var(--body-bg);
        border: 1px dashed var(--border-color);
        font-size: 1.22rem;
        line-height: 1.48;
        color: var(--text-color);

        strong {
            display: block;
            margin-bottom: 0.2rem;
            font-size: 1.12rem;
            text-transform: uppercase;
            letter-spacing: 0.03em;
            color: var(--primary-color);
        }
    }
}

// ==========================================================================
// KHO LỜI CHÚC BÊN TRONG MODAL CẨM NANG LỄ TẾT
// ==========================================================================
.festival-wishes-list {
    @extend %flexColumn;
    gap: 0.8rem;
    margin-top: 0.8rem;
}

.festival-wish-item {
    @extend %flexBetween;
    align-items: flex-start;
    gap: 1rem;
    padding: 1rem 1.2rem;
    border-radius: 1.2rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);

    &__text {
        font-size: 1.28rem;
        line-height: 1.5;
        color: var(--text-color);
        flex: 1;
    }

    &__copy {
        @extend %inlineFlexCenter;
        gap: 0.4rem;
        height: 3.1rem;
        padding: 0 1.1rem;
        border-radius: 99.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        @extend %flexItemFixed;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }

        &.is-copied {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }
}

// ==========================================================================
// THẺ BENTO NHỎ GỌN DƯỚI HERO TRÁI: TỔNG QUAN NĂM & RẰM / MÙNG 1
// ==========================================================================
.festival-summary-card {
    @extend %bentoCard;
    @extend %flexColumn;
    gap: 1.3rem;
    padding: 1.8rem 2rem;
    border-radius: 2.2rem;
    box-shadow: 0 0.8rem 2.2rem var(--shadow-color);

    &__head {
        @extend %flexBetween;
        gap: 0.8rem;
    }

    &__title {
        font-size: 1.5rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__canchi {
        @extend %pillPrimarySoft;
        padding: 0.25rem 1rem;
        font-size: 1.18rem;
        font-weight: 800;
    }

    &__stats {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.8rem;
    }

    &__stat {
        @extend %flexColumn;
        gap: 0.15rem;
        padding: 0.9rem 1.1rem;
        border-radius: 1.3rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);

        strong {
            font-size: 1.95rem;
            font-weight: 800;
            line-height: 1.1;
            color: var(--primary-color);
            font-variant-numeric: tabular-nums;
        }

        span {
            font-size: 1.16rem;
            font-weight: 600;
            color: var(--text-muted);
        }
    }

    &__moon {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.8rem;
        padding-top: 1rem;
        border-top: 1px dashed var(--border-color);
    }

    &__moon-link {
        @extend %flexColumn;
        gap: 0.2rem;
        padding: 0.85rem 1rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        text-decoration: none;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, var(--body-bg));
            transform: translateY(-1px);
        }

        strong {
            font-size: 1.45rem;
            font-weight: 800;
            color: var(--primary-color);
            font-variant-numeric: tabular-nums;
        }
    }

    &__moon-label {
        font-size: 1.12rem;
        font-weight: 700;
        color: var(--text-muted);
    }
}

// ==========================================================================
// NÂNG CẤP 3 CẤP ĐỘ BENTO GRID (2x2 ĐẬM | 2x1 TINT DỊU | 1x1 GỌN)
// ==========================================================================
.festival-tile {
    // Cấp 2: Lễ Nổi Bật (2x1 ngang, nền tint dịu theo bản mệnh)
    &--highlight {
        grid-column: span 2;
        grid-row: span 1;
        padding: 1.7rem 2rem;
        background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 9%, var(--body-bg)));
        border: 1.5px solid color-mix(in srgb, var(--primary-color) 28%, var(--border-color));

        @include abs.screen(sm) {
            grid-column: span 1;
            padding: 1.6rem;
        }

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            transform: translateY(-2px);
        }

        &.is-active {
            border: 2px solid var(--primary-color);
            box-shadow: 0 0.8rem 2.2rem var(--shadow-color);
        }

        .festival-tile__name {
            font-size: 1.65rem;
        }
    }

    &__summary {
        font-size: 1.26rem;
        line-height: 1.45;
        color: var(--text-muted);
        @extend %textClamp2;
    }

    &__badge--highlight {
        background-color: color-mix(in srgb, var(--primary-color) 14%, transparent);
        color: var(--primary-color);
    }

    // Tự động co giãn lấp đầy hàng/cột chống hổng lưới Bento
    &[data-row-span="2"] {
        grid-row: span 2;

        @include abs.screen(md) {
            grid-row: span 1;
        }
    }

    // Xen kẽ trái - phải cho thẻ Đại Lễ 2x2 trên Desktop 3 cột
    &[data-major="true"][data-major-align="right"] {
        grid-column: 2 / span 2;

        @include abs.screen(md) {
            grid-column: span 2;
        }

        @include abs.screen(sm) {
            grid-column: span 1;
        }
    }

    &[data-major="true"][data-major-wide="true"] {
        grid-column: 1 / -1;
        grid-row: span 1;
    }
}

.festival-bento-box {
    &__footer-actions {
        @extend %inlineFlexCenter;
        flex-wrap: wrap;
        gap: 1rem;
        width: 100%;
    }

    &__collapse-btn {
        @extend %inlineFlexCenter;
        height: 4.4rem;
        padding: 0 2rem;
        border-radius: 99.9rem;
        background-color: var(--body-bg);
        border: 1.5px solid var(--border-color);
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-muted);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }
}

// ==========================================================================
// ĐỒNG BỘ MICRO-ANIMATION CHO HỆ THỐNG ICON TRANG FESTIVAL
// ==========================================================================
.festival-svg-icon {
    @extend %transInteractive;
}

// Đồng bộ pulse dot & dấu hai chấm đồng hồ bằng placeholder hệ thống
.festival-countdown-bar {
    &__pulse-dot,
    &__sep {
        @extend %animPulse;
    }

    // Trăng khuyết (hac-dao.svg) nghiêng nhịp đồng bộ day.html
    &__sub-icon--zodiac {
        @extend %animHacDaoMoon;
    }

    // Mục tiêu chọn sự kiện nhún nhẹ khi rê chuột
    &__selector:hover .festival-svg-icon--target {
        animation: baziIconHoverBounce 0.55s ease-in-out;
    }

    // Chuông nhắc lịch lắc nhẹ khi hover & khi bật kích hoạt
    &__action-btn:hover .festival-svg-icon--bell,
    &__action-btn:focus-visible .festival-svg-icon--bell,
    &__action-btn.is-active .festival-svg-icon--bell {
        @extend %animFestivalBell;
    }

    // Icon chia sẻ nhún nhẹ khi hover và nảy pop khi chuyển dấu tick đã sao chép
    &__action-btn:hover .festival-svg-icon--share {
        transform: scale(1.12);
    }

    &__action-btn.is-copied .festival-svg-icon--share {
        @extend %animFestivalPop;
    }
}

// Mặt trời Hoàng Đạo (hoang-dao.svg) xoay chậm đồng bộ toàn dự án
.festival-upcoming-bar__icon,
.festival-controls__filter-icon {
    @extend %animHoangDaoSun;
}

// Thanh bộ lọc, ô tìm kiếm & nút Reset
.festival-controls {
    &__search-wrap:focus-within .festival-controls__search-icon {
        color: var(--primary-color);
        transform: translateY(-50%) scale(1.14);
    }

    &__reset-btn:hover .festival-svg-icon--reset,
    &__reset-btn:focus-visible .festival-svg-icon--reset {
        transform: rotate(-180deg);
    }
}

.festival-seasons-bento__master:hover .festival-seasons-bento__master-icon {
    animation: baziIconHoverBounce 0.55s ease-in-out;
}

.festival-bento-box__bar:hover .festival-svg-icon--info {
    animation: baziIconHoverBounce 0.55s ease-in-out;
}

// Mũi tên điều hướng & Watermark con giáp trên thẻ Hero + Đại Lễ
.festival-hero {
    &__zodiac {
        @extend %transWatermark;
    }

    &:hover &__zodiac {
        opacity: 0.22;
        transform: scale(1.06);
    }

    &__link span[aria-hidden="true"] {
        display: inline-block;
        @extend %transInteractive;
    }

    &__link--primary:hover span[aria-hidden="true"],
    &__link--primary:focus-visible span[aria-hidden="true"] {
        transform: translate(2px, -2px);
    }

    &__link:not(&__link--primary):hover span[aria-hidden="true"],
    &__link:not(&__link--primary):focus-visible span[aria-hidden="true"] {
        transform: translateX(4px);
    }
}

.festival-tile {
    &__cta .festival-svg-icon {
        @extend %transInteractive;
    }

    &--major:hover &__cta .festival-svg-icon,
    &--major:focus-visible &__cta .festival-svg-icon {
        transform: translate(2px, -2px);
    }
}

// Chuẩn a11y: Tắt chuyển động khi người dùng bật Reduce Motion trên hệ điều hành
@media (prefers-reduced-motion: reduce) {
    .festival-cal,
    .festival-cal * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}
```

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

### \_logo-header.scss (81 dòng)

```scss
// scss/components/_logo-header.scss
@use "../abstracts" as abs;

.header__logo {
    @extend %flexItemFixed;

    &-link {
        @extend %inlineFlexCenter;
    }

    &-img {
        height: 4.2rem;
        width: auto;
        @extend %imgResponsive;

        @include abs.screen(md) {
            height: 3.4rem;
        }
    }
}

// Nút Widget Trigger (Thay thế Icon Home trong đảo Bento trái)
.header__widget {
    @extend %flexItemFixed;
    padding-left: 1.2rem;
    border-left: 1px solid var(--border-color);

    @include abs.screen(sm) {
        padding-left: 0.8rem;
    }

    &-btn {
        @extend %inlineFlexCenter;
        gap: 0.8rem;
        height: 4.2rem;
        padding: 0 1.4rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.4rem;
        font-weight: 600;
        color: var(--text-color);
        @extend %textNoWrap;
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }

        &.is-active {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }

        // Desktop-First: Xuống dưới mốc xl (1200px) thu gọn thành nút Icon vuông để tiết kiệm diện tích
        @include abs.screen(xl) {
            width: 4.2rem;
            padding: 0;
        }

        @include abs.screen(sm) {
            width: 3.8rem;
            height: 3.8rem;
        }
    }

    &-icon {
        width: 2rem;
        height: 2rem;
        @extend %flexItemFixed;
    }

    &-label {
        @include abs.screen(xl) {
            display: none;
        }
    }
}
```

### \_month-calendar.scss (790 dòng)

```scss
// scss/components/_month-calendar.scss
@use "../abstracts" as abs;

.month-cal {
    @extend %bentoCard;
    @extend %flexColumn;
    overflow: visible;
    gap: 1.8rem;
    padding: 2.4rem;

    @include abs.screen(sm) {
        padding: 1.4rem;
        border-radius: 1.8rem;
        gap: 1.2rem;
    }

    // 1. Thanh điều khiển Tháng / Năm
    &__toolbar {
        @extend %flexBetween;
        gap: 1.2rem;
    }

    &__nav-btn {
        @extend %inlineFlexCenter;
        width: 4.2rem;
        height: 4.2rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.4rem;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }
    }

    &__controls {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        justify-content: center;
        gap: 1rem;
    }

    &__today-btn {
        height: 4.2rem;
        padding: 0 1.8rem;
        background-color: var(--primary-color);
        color: #ffffff;
        border-radius: 1.2rem;
        font-size: 1.4rem;
        box-shadow: 0 0.4rem 1.2rem var(--shadow-color);

        &:hover {
            background-color: var(--primary-hover);
            transform: translateY(-1px);
        }
    }

    // Custom Dropdown <details>
    &__dropdown {
        position: relative;
    }

    &__summary {
        @extend %inlineFlexCenter;
        gap: 0.8rem;
        height: 4.2rem;
        padding: 0 1.6rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-color);
        cursor: pointer;
        user-select: none;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
        }
    }

    &__arrow {
        width: 1.5rem;
        height: 1.5rem;
        @extend %transBurgerBar;
    }

    &__dropdown[open] &__summary {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &__dropdown[open] &__arrow {
        transform: rotate(180deg);
    }

    // Popover Bento chuẩn cho Month (3x4) & Year (4x3 động theo cụm 12 năm)
    &__popover {
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        left: 50%;
        transform: translateX(-50%);
        z-index: 70;
        padding: 1.4rem;
        background-color: var(--body-bg);
        border: 1.5px solid var(--primary-color);
        border-radius: 1.8rem;
        box-shadow: 0 1.6rem 3.6rem var(--shadow-color);

        &--month {
            width: 30rem;
            max-width: calc(100vw - 3.2rem);
        }

        &--year {
            width: 31rem;
            max-width: calc(100vw - 3.2rem);
        }
    }

    &__popover-head {
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--text-muted);
        text-align: center;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        margin-bottom: 1rem;
        padding-bottom: 0.7rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__year-nav {
        @extend %flexBetween;
        gap: 0.8rem;
        margin-bottom: 1rem;
        padding-bottom: 0.7rem;
        border-bottom: 1px dashed var(--border-color);
    }

    &__year-step {
        @extend %inlineFlexCenter;
        width: 3.2rem;
        height: 3.2rem;
        border-radius: 0.9rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover:not(:disabled),
        &:focus-visible:not(:disabled) {
            border-color: var(--primary-color);
            color: var(--primary-color);
            background-color: var(--body-bg);
        }

        &:disabled {
            opacity: 0.35;
            cursor: not-allowed;
        }
    }

    &__year-range {
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--primary-color);
        font-variant-numeric: tabular-nums;
    }

    &__picker-grid {
        display: grid;
        gap: 0.6rem;

        &--months {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        &--years {
            grid-template-columns: repeat(4, minmax(0, 1fr));
        }
    }

    &__picker-option {
        @extend %inlineFlexCenter;
        width: 100%;
        min-height: 3.8rem;
        padding: 0.6rem 0.5rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1rem;
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;
        @extend %textNoWrap;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            color: var(--primary-color);
            transform: translateY(-1px);
        }

        &.is-selected,
        &[aria-selected="true"] {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.4rem 1.1rem var(--shadow-color);
        }
    }

    // Giữ tương thích ngược cho year.html & festival.html đang dùng .month-cal__dropdown-menu
    &__dropdown-menu {
        @extend %bentoCard;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 0.8rem);
        left: 50%;
        transform: translateX(-50%);
        z-index: 60;
        padding: 0.8rem;
        border-radius: 1.6rem;
        box-shadow: 0 1.2rem 3rem var(--shadow-color);

        &--grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 0.6rem;
            min-width: 28rem;
        }

        &--year {
            @extend %flexColumn;
            gap: 0.4rem;
            min-width: 13rem;
        }
    }

    &__option {
        @extend %inlineFlexCenter;
        width: 100%;
        padding: 0.8rem 1rem;
        border-radius: 1rem;
        font-size: 1.35rem;
        font-weight: 600;
        color: var(--text-color);
        @extend %textNoWrap;
        @extend %transTheme;

        &:hover {
            background-color: var(--bg-surface);
            color: var(--primary-color);
        }

        &.is-selected {
            background-color: var(--primary-color);
            color: #ffffff;
        }
    }

    // 2. Hàng Thứ trong tuần (Bento Header Cells)
    &__weekdays {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 0.8rem;

        @include abs.screen(sm) {
            gap: 0.4rem;
        }
    }

    &__weekday {
        @extend %flexCenter;
        height: 3.8rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-color);

        @include abs.screen(sm) {
            height: 3.2rem;
            font-size: 1.15rem;
            border-radius: 0.8rem;
        }

        &--sat {
            color: var(--primary-color);
        }

        &--sun {
            color: var(--color-danger);
            background-color: rgba(239, 68, 68, 0.08);
            border-color: rgba(239, 68, 68, 0.25);
        }
    }

    // 3. Lưới 42 ô ngày (Bento Góc Đối Xứng + Tooltip chọn lọc cho Ngày Lễ)
    &__grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 0.8rem;

        @include abs.screen(sm) {
            gap: 0.4rem;
        }
    }

    &__bg-wrap {
        @extend %absCover;
        border-radius: inherit;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    }

    &__cell {
        @extend %bentoSubCard;
        @extend %flexTopLeft;
        position: relative;
        overflow: visible;
        flex-direction: column;
        justify-content: space-between;
        min-height: 9.6rem;
        padding: 1rem 1rem 0.8rem;
        border-radius: 1.6rem;
        cursor: pointer;
        z-index: 1;
        @extend %transInteractive;

        @include abs.screen(xl) {
            min-height: 8.6rem;
            padding: 0.8rem;
        }

        @include abs.screen(sm) {
            min-height: 6.8rem;
            border-radius: 1.2rem;
            padding: 0.6rem 0.5rem;
        }

        &--muted {
            opacity: 0.45;
            background-color: transparent;

            .month-cal__zodiac-img {
                opacity: 0.12;
            }

            &:hover,
            &:focus-visible {
                opacity: 1;
            }
        }

        &--today:not(&--active) {
            border: 2px solid var(--primary-color);
            background-color: var(--body-bg);

            .month-cal__solar {
                color: var(--primary-color);
            }
        }

        &:not(&--active):hover,
        &:not(&--active):focus-visible {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            transform: translateY(-2px);
            box-shadow: 0 0.8rem 1.8rem var(--shadow-color);
            z-index: 50;

            .month-cal__zodiac-img {
                opacity: 0.9;
                filter: var(--zodiac-filter);
                transform: scale(1.12) rotate(0deg) translate(-0.2rem, -0.2rem);
            }
        }

        &--active {
            background-color: var(--primary-color);
            border: 2px solid var(--primary-color);
            color: #ffffff;
            box-shadow: 0 0.8rem 2rem var(--shadow-color);

            .month-cal__solar,
            .month-cal__lunar {
                color: #ffffff;
            }

            .month-cal__badge {
                background-color: rgba(255, 255, 255, 0.24);
                color: #ffffff;
                border-color: rgba(255, 255, 255, 0.45);
            }

            // Viền trắng mảnh để chấm đỏ/vàng nổi rõ cả khi nền active màu đỏ (Mệnh Hỏa) hoặc vàng (Mệnh Kim/Thổ)
            .month-cal__dot {
                box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.92);
            }

            .month-cal__zodiac-img {
                opacity: 0.58;
                filter: var(--zodiac-filter-active);
                transform: scale(1.06) rotate(0deg);
            }

            &:hover,
            &:focus-visible {
                background-color: var(--primary-color);
                border-color: var(--primary-hover);
                transform: translateY(-2px);
                box-shadow: 0 1rem 2.4rem var(--shadow-color);
                z-index: 55;

                .month-cal__zodiac-img {
                    opacity: 0.78;
                    filter: var(--zodiac-filter-active);
                    transform: scale(1.14) rotate(0deg) translate(-0.2rem, -0.2rem);
                }
            }
        }

        // Định vị Bento Tooltip chọn lọc cho các ô có Ngày Lễ / Ngày Vía (độ ưu tiên cao hơn _day.scss)
        &--has-holiday.has-bento-tooltip {
            &:hover,
            &:focus-visible {
                z-index: 60;
            }

            > .month-cal__tip {
                width: 29.5rem;
                max-width: calc(100vw - 3.6rem);
                color: var(--tooltip-text, var(--text-color));
            }
        }

        &--has-holiday#{&}--tip-left > .month-cal__tip {
            left: 0;
            transform: translateY(0.6rem);

            &::after {
                left: 3rem;
                transform: none;
            }
        }

        &--has-holiday#{&}--tip-right > .month-cal__tip {
            left: auto;
            right: 0;
            transform: translateY(0.6rem);

            &::after {
                left: auto;
                right: 3rem;
                transform: none;
            }
        }

        // Hàng đầu tiên: lật Tooltip xuống dưới ô để không bị Header sticky che khuất
        &--has-holiday#{&}--tip-bottom > .month-cal__tip {
            bottom: auto;
            top: calc(100% + 1.1rem);
            transform: translateX(-50%) translateY(-0.6rem);

            &::after {
                top: auto;
                bottom: 100%;
                border-color: transparent transparent var(--tooltip-border, var(--primary-color)) transparent;
            }
        }

        &--has-holiday#{&}--tip-bottom#{&}--tip-left > .month-cal__tip,
        &--has-holiday#{&}--tip-bottom#{&}--tip-right > .month-cal__tip {
            transform: translateY(-0.6rem);
        }

        @media (hover: hover) {
            &--has-holiday#{&}--tip-left:hover > .month-cal__tip,
            &--has-holiday#{&}--tip-left:focus-visible > .month-cal__tip,
            &--has-holiday#{&}--tip-right:hover > .month-cal__tip,
            &--has-holiday#{&}--tip-right:focus-visible > .month-cal__tip {
                transform: translateY(0);
            }

            &--has-holiday#{&}--tip-bottom:hover > .month-cal__tip,
            &--has-holiday#{&}--tip-bottom:focus-visible > .month-cal__tip {
                transform: translateX(-50%) translateY(0);
            }

            &--has-holiday#{&}--tip-bottom#{&}--tip-left:hover > .month-cal__tip,
            &--has-holiday#{&}--tip-bottom#{&}--tip-left:focus-visible > .month-cal__tip,
            &--has-holiday#{&}--tip-bottom#{&}--tip-right:hover > .month-cal__tip,
            &--has-holiday#{&}--tip-bottom#{&}--tip-right:focus-visible > .month-cal__tip {
                transform: translateY(0);
            }
        }

        &.is-highlighted:not(&--active) {
            opacity: 1 !important;
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            transform: translateY(-3px) scale(1.03);
            box-shadow: 0 0.8rem 2rem var(--shadow-color);
            z-index: 2;

            .month-cal__zodiac-img {
                opacity: 0.9;
                filter: var(--zodiac-filter);
                transform: scale(1.1) rotate(0deg);
            }
        }

        &.is-dimmed {
            opacity: 0.18;
            transform: scale(0.96);
        }
    }

    // Nội dung bên trong Bento Tooltip Ngày Lễ
    &__tip-head {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 0.5rem;
        width: 100%;
    }

    &__tip-pill {
        padding: 0.2rem 0.75rem;
        border-radius: 99.9rem;
        font-size: 1.05rem;
        font-weight: 800;
        line-height: 1.25;

        &--dayoff {
            background-color: var(--status-bad-bg);
            border: 1px solid var(--status-bad-border);
            color: var(--status-bad-text);
        }

        &--buddhism {
            background-color: var(--status-warn-bg);
            border: 1px solid var(--status-warn-border);
            color: var(--status-warn-text);
        }

        &--trad,
        &--vn {
            background-color: var(--status-good-bg);
            border: 1px solid var(--status-good-border);
            color: var(--status-good-text);
        }

        &--intl {
            background-color: var(--status-info-bg);
            border: 1px solid var(--status-info-border);
            color: var(--status-info-text);
        }
    }

    &__tip-date {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;
    }

    &__tip-extra {
        @extend %flexColumn;
        gap: 0.3rem;
        width: 100%;
        padding-top: 0.5rem;
        border-top: 1px dashed var(--border-color);
    }

    &__tip-extra-row {
        font-size: 1.15rem;
        line-height: 1.35;
        color: var(--tooltip-text, var(--text-color));

        b {
            font-weight: 700;
        }

        em {
            font-style: normal;
            color: var(--text-muted);
            font-size: 1.05rem;
        }
    }

    &__date-head {
        position: relative;
        z-index: 2;
        @extend %flexColumn;
        align-items: flex-start;
        gap: 0.25rem;
        max-width: 55%;
        line-height: 1.05;
    }

    &__solar {
        font-size: 2rem;
        font-weight: 800;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;

        @include abs.screen(xl) {
            font-size: 1.8rem;
        }

        @include abs.screen(sm) {
            font-size: 1.45rem;
        }
    }

    &__lunar {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text-muted);
        font-variant-numeric: tabular-nums;

        @include abs.screen(sm) {
            font-size: 1rem;
        }
    }

    // Nhãn lễ giới hạn bề ngang + ellipsis để không bao giờ đội vỡ ô ngày
    &__badge {
        position: absolute;
        top: 0.6rem;
        right: 0.6rem;
        z-index: 3;
        max-width: calc(100% - 4.2rem);
        overflow: hidden;
        text-overflow: ellipsis;
        padding: 0.2rem 0.55rem;
        background-color: var(--status-bad-bg, rgba(239, 68, 68, 0.14));
        border: 1px solid var(--status-bad-border, rgba(239, 68, 68, 0.3));
        color: var(--status-bad-text, var(--color-danger));
        font-size: 0.95rem;
        font-weight: 800;
        border-radius: 0.6rem;
        line-height: 1.2;
        @extend %textNoWrap;

        @include abs.screen(xl) {
            max-width: calc(100% - 3.6rem);
            font-size: 0.9rem;
        }

        @include abs.screen(sm) {
            top: 0.35rem;
            right: 0.35rem;
            max-width: calc(100% - 2.6rem);
            padding: 0.1rem 0.35rem;
            font-size: 0.8rem;
        }
    }

    &__dots {
        position: relative;
        z-index: 2;
        @extend %flexItemCenter;
        gap: 0.5rem;
        margin-top: auto;
    }

    &__dot {
        display: inline-block;
        width: 0.8rem;
        height: 0.8rem;
        border-radius: 50%;

        @include abs.screen(sm) {
            width: 0.6rem;
            height: 0.6rem;
        }

        &--good {
            background-color: #eab308;
            box-shadow: 0 0 0 2px rgba(234, 179, 8, 0.25);
        }

        &--bad {
            background-color: #64748b;
            box-shadow: 0 0 0 2px rgba(100, 116, 139, 0.22);
        }

        &--holiday {
            background-color: #ef4444;
            box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.25);
        }
    }

    &__zodiac-img {
        @extend %bentoWatermark;
        right: 0.5rem;
        bottom: 0.4rem;
        width: 4.6rem;
        height: 4.6rem;
        opacity: 0.2;
        transform: scale(0.78) rotate(-8deg);
        transform-origin: bottom right;
        transition:
            transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.35s ease,
            filter 0.3s ease;

        @include abs.screen(xl) {
            width: 4rem;
            height: 4rem;
        }

        @include abs.screen(sm) {
            width: 2.8rem;
            height: 2.8rem;
            right: 0.2rem;
            bottom: 0.2rem;
        }
    }

    // 4. Chú thích cuối bảng
    &__legend {
        @extend %flexCenter;
        flex-wrap: wrap;
        gap: 1rem;
        padding-top: 0.6rem;
    }

    &__legend-pill {
        @extend %inlineFlexCenter;
        gap: 0.8rem;
        height: 3.8rem;
        padding: 0 1.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible,
        &.is-active {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
            transform: translateY(-2px);
            box-shadow: 0 0.6rem 1.4rem var(--shadow-color);
        }
    }

    &__legend-dot {
        display: inline-block;
        width: 1rem;
        height: 1rem;
        border-radius: 50%;

        &--good {
            background-color: #eab308;
        }
        &--bad {
            background-color: #64748b;
        }
        &--holiday {
            background-color: #ef4444;
        }
        &--today {
            border: 2px solid var(--primary-color);
        }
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

### \_quick-search.scss (285 dòng)

```scss
// scss/components/_quick-search.scss
// Modal Tìm kiếm nhanh (Ctrl + K) dùng chung toàn web
@use "../abstracts" as abs;

.header__search-btn {
    @extend %inlineFlexCenter;
    gap: 0.7rem;
    height: 4.2rem;
    padding: 0 1.2rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-radius: 1.2rem;
    color: var(--text-color);
    cursor: pointer;
    @extend %transInteractive;

    &:hover,
    &:focus-visible {
        border-color: var(--primary-color);
        color: var(--primary-color);
    }

    @include abs.screen(xl) {
        width: 4.2rem;
        padding: 0;
    }

    @include abs.screen(sm) {
        width: 3.8rem;
        height: 3.8rem;
    }
}

.header__search-icon {
    width: 1.9rem;
    height: 1.9rem;
    object-fit: contain;
    transition: filter 0.2s ease;
    @extend %flexItemFixed;
}

.header__search-icon {
    width: 1.9rem;
    height: 1.9rem;
    object-fit: contain;
    transition: filter 0.2s ease;
    @extend %flexItemFixed;
}

.header__search-btn:hover .header__search-icon,
.header__search-btn:focus-visible .header__search-icon {
    filter: var(--zodiac-filter);
}

.header__search-kbd {
    padding: 0.2rem 0.6rem;
    border-radius: 0.6rem;
    background-color: var(--body-bg);
    border: 1px solid var(--border-color);
    font-family: inherit;
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--text-muted);
    line-height: 1.2;
    @extend %textNoWrap;

    @include abs.screen(xl) {
        display: none;
    }
}

.quick-search {
    @extend %fixedCover;
    @extend %flexCenterSafe;
    align-items: flex-start;
    padding: 10vh 1.6rem 2rem;
    z-index: 130;

    &[hidden] {
        display: none;
    }

    &__backdrop {
        @extend %absCover;
        background-color: var(--overlay-bg);
        backdrop-filter: blur(6px);
        @extend %animModalBackdrop;
    }

    &__dialog {
        @extend %bentoCardElevated;
        @extend %animModalDialog;
        @extend %flexColumn;
        position: relative;
        z-index: 1;
        width: 100%;
        max-width: 60rem;
        border-width: 1.5px;
        border-radius: 2.2rem;
        box-shadow: 0 2.4rem 5rem var(--shadow-color);
        overflow: hidden;
    }

    &__bar {
        @extend %flexItemCenter;
        gap: 1.1rem;
        padding: 1.4rem 1.8rem;
        border-bottom: 1px solid var(--border-color);
        background-color: var(--body-bg);
    }

    &__bar-icon {
        width: 2rem;
        height: 2rem;
        object-fit: contain;
        filter: var(--zodiac-filter);
        @extend %flexItemFixed;
    }

    &__input {
        flex: 1;
        min-width: 0;
        border: none;
        background: transparent;
        font-size: 1.55rem;
        font-weight: 600;
        color: var(--text-color);

        &:focus {
            outline: none;
        }

        &::placeholder {
            color: var(--text-muted);
            font-weight: 500;
        }
    }

    &__close {
        @extend %flexItemFixed;
        height: 2.8rem;
        padding: 0 0.9rem;
        border-radius: 0.8rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--text-muted);
        cursor: pointer;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__body {
        max-height: 54vh;
        overflow-y: auto;
        padding: 1rem;
        background-color: var(--body-bg);
    }

    &__list {
        @extend %flexColumn;
        gap: 0.45rem;
    }

    &__group-label {
        padding: 0.6rem 1rem 0.2rem;
        font-size: 1.12rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--text-muted);
    }

    &__item {
        @extend %flexBetween;
        gap: 1.2rem;
        width: 100%;
        padding: 1rem 1.2rem;
        border-radius: 1.2rem;
        background-color: transparent;
        border: 1px solid transparent;
        text-align: left;
        cursor: pointer;
        text-decoration: none;
        @extend %transTheme;

        &:hover,
        &.is-active {
            background-color: var(--bg-surface);
            border-color: color-mix(in srgb, var(--primary-color) 45%, var(--border-color));
        }

        &.is-active .quick-search__item-arrow {
            color: var(--primary-color);
            transform: translateX(2px);
        }
    }

    &__item-main {
        @extend %flexColumn;
        gap: 0.2rem;
        min-width: 0;
    }

    &__item-title {
        font-size: 1.42rem;
        font-weight: 800;
        color: var(--text-color);
        @extend %textEllipsis;
    }

    &__item-sub {
        font-size: 1.22rem;
        color: var(--text-muted);
        @extend %textEllipsis;
    }

    &__item-meta {
        @extend %flexItemCenter;
        gap: 0.7rem;
        @extend %flexItemFixed;
    }

    &__item-badge {
        @extend %pillBadge;
        padding: 0.25rem 0.85rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1px solid var(--border-color);
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__item-arrow {
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--text-muted);
        transition:
            transform 0.2s ease,
            color 0.2s ease;
    }

    &__empty {
        padding: 2.6rem 1.6rem;
        text-align: center;
        font-size: 1.38rem;
        color: var(--text-muted);
    }

    &__foot {
        @extend %flexItemCenter;
        gap: 1.6rem;
        padding: 1rem 1.8rem;
        background-color: var(--bg-surface);
        border-top: 1px solid var(--border-color);
        font-size: 1.18rem;
        color: var(--text-muted);

        @include abs.screen(sm) {
            display: none;
        }
    }

    &__hint {
        @extend %flexItemCenter;
        gap: 0.45rem;

        kbd {
            padding: 0.15rem 0.55rem;
            border-radius: 0.5rem;
            background-color: var(--body-bg);
            border: 1px solid var(--border-color);
            font-family: inherit;
            font-size: 1.08rem;
            font-weight: 800;
            color: var(--text-color);
        }
    }
}
```

### \_segmented-control.scss (157 dòng)

```scss
// scss/components/_segmented-control.scss
// Component chuyển chế độ có thanh trượt mượt (dùng chung toàn web)
@use "../abstracts" as abs;

.segmented-control {
    --seg-count: 2;
    --seg-index: 0;
    --seg-pad: 0.4rem;
    --seg-radius: 1.4rem;
    --seg-radius-inner: 1rem;

    position: relative;
    display: grid;
    grid-template-columns: repeat(var(--seg-count), minmax(0, 1fr));
    align-items: center;
    height: 4.8rem;
    padding: var(--seg-pad);
    background-color: var(--bg-surface);
    border: 1.5px solid var(--border-color);
    border-radius: var(--seg-radius);
    user-select: none;
    @extend %transTheme;

    &::before {
        content: "";
        position: absolute;
        top: var(--seg-pad);
        bottom: var(--seg-pad);
        left: var(--seg-pad);
        width: calc((100% - (var(--seg-pad) * 2)) / var(--seg-count));
        border-radius: var(--seg-radius-inner);
        background-color: var(--primary-color);
        box-shadow: 0 0.35rem 1rem var(--shadow-color);
        transform: translateX(calc(var(--seg-index) * 100%));
        transition:
            transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
            var(--theme-transition);
        pointer-events: none;
        z-index: 0;
    }

    &__item {
        position: relative;
        z-index: 1;
        @extend %inlineFlexCenter;
        gap: 0.65rem;
        height: 100%;
        padding: 0 1.2rem;
        border-radius: var(--seg-radius-inner);
        background: transparent;
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--text-muted);
        cursor: pointer;
        @extend %textNoWrap;
        transition: color 0.24s ease;

        &:hover {
            color: var(--text-color);

            .segmented-control__icon {
                transform: scale(1.1);
            }
        }

        &:focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: -2px;
        }

        &.is-active {
            color: #ffffff;

            .segmented-control__dot {
                background-color: #ffffff;
                box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
                @extend %animFestivalPop;
            }

            .segmented-control__icon {
                @extend %animFestivalPop;
            }
        }
    }

    &__dot {
        width: 0.72rem;
        height: 0.72rem;
        border-radius: 50%;
        background-color: var(--text-muted);
        @extend %flexItemFixed;
        transition:
            background-color 0.24s ease,
            box-shadow 0.24s ease;
    }

    // Icon mask-image dùng chung (tự chuyển màu mượt cùng chữ khi thanh trượt đi qua)
    &__icon {
        display: inline-block;
        width: 1.65rem;
        height: 1.65rem;
        @extend %flexItemFixed;
        background-color: currentColor;
        -webkit-mask-image: var(--seg-icon);
        mask-image: var(--seg-icon);
        -webkit-mask-repeat: no-repeat;
        mask-repeat: no-repeat;
        -webkit-mask-position: center;
        mask-position: center;
        -webkit-mask-size: contain;
        mask-size: contain;
        transition:
            background-color 0.24s ease,
            transform 0.22s ease;

        &--male {
            -webkit-mask-image: url("../icons/ui/gender-male.svg");
            mask-image: url("../icons/ui/gender-male.svg");
        }

        &--female {
            -webkit-mask-image: url("../icons/ui/gender-female.svg");
            mask-image: url("../icons/ui/gender-female.svg");
        }
    }

    &--sm {
        --seg-pad: 0.35rem;
        --seg-radius: 1.2rem;
        --seg-radius-inner: 0.85rem;
        height: 3.8rem;

        .segmented-control__item {
            padding: 0 1.3rem;
            font-size: 1.25rem;
        }

        .segmented-control__icon {
            width: 1.45rem;
            height: 1.45rem;
        }
    }

    &--pill {
        --seg-radius: 99.9rem;
        --seg-radius-inner: 99.9rem;
    }
}

@media (prefers-reduced-motion: reduce) {
    .segmented-control::before,
    .segmented-control__item.is-active .segmented-control__dot,
    .segmented-control__item.is-active .segmented-control__icon {
        transition-duration: 0.01ms !important;
        animation-duration: 0.01ms !important;
    }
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

### \_term-modal.scss (306 dòng)

```scss
// scss/components/_term-modal.scss
// Component Modal Giải Nghĩa Chuyên Sâu dùng chung toàn web (Day, Year, Bazi, Festival, Utilities)
@use "../abstracts" as abs;

.day-term-modal {
    @extend %fixedCover;
    @extend %flexCenterSafe;
    z-index: 120;
    padding: 2rem;

    &__backdrop {
        @extend %absCover;
        background-color: var(--overlay-bg);
        backdrop-filter: blur(6px);
        @extend %animModalBackdrop;
    }

    &__dialog {
        @extend %bentoCardElevated;
        @extend %animModalDialog;
        position: relative;
        z-index: 1;
        width: 100%;
        max-width: 68rem;
        border-width: 2px;
        border-radius: 2.8rem;
        box-shadow: 0 2.4rem 5rem var(--shadow-color);
        overflow: hidden;
    }

    &__header {
        @extend %flexBetween;
        gap: 1.6rem;
        padding: 2rem 2.6rem;
        background-color: var(--tooltip-bg, var(--bg-surface));
        border-bottom: 1px solid var(--tooltip-border, var(--border-color));
    }

    &__title-group {
        @extend %flexColumn;
        gap: 0.4rem;
    }

    &__category {
        @extend %pillBadge;
        width: fit-content;
        padding: 0.3rem 1.2rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.15rem;
        text-transform: uppercase;
        letter-spacing: 0.04em;
    }

    &__title {
        font-size: 2.4rem;
        font-weight: 800;
        color: var(--tooltip-text, var(--text-color));
    }

    &__close {
        @extend %inlineFlexCenter;
        width: 4.2rem;
        height: 4.2rem;
        border-radius: 50%;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.6rem;
        font-weight: 800;
        color: var(--text-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
            transform: rotate(90deg);
        }
    }

    &__body {
        display: grid;
        grid-template-columns: 18rem 1fr;
        gap: 2.2rem;
        padding: 2.4rem 2.6rem;
        align-items: center;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
            padding: 1.8rem;
        }
    }

    &__visual {
        @extend %flexColumnCenterAll;
        gap: 1.2rem;
        min-height: 18rem;
        padding: 1.6rem;
        background-color: var(--bg-surface);
        border: 1.5px dashed var(--primary-color);
        border-radius: 2.2rem;
        text-align: center;

        img {
            width: 8.4rem;
            height: 8.4rem;
            object-fit: contain;
            will-change: transform;

            &:not(.el-icon) {
                filter: var(--icon-filter);
            }
        }

        &.is-zodiac-filtered img:not(.el-icon) {
            filter: var(--zodiac-filter);
        }

        &.is-zodiac-filtered:not([data-dir-code]):not([data-term-anim]):not([data-lucdieu-slug]) img {
            animation: yearZodiacFloat 3.2s ease-in-out infinite;
        }

        strong {
            font-size: 1.4rem;
            font-weight: 800;
            color: var(--primary-color);
        }

        &[data-dir-code="hy"] img {
            animation: dayDirHyFloat 2.8s ease-in-out infinite;
        }

        &[data-dir-code="tai"] img {
            animation: dayDirTaiBounce 2.6s ease-in-out infinite;
        }

        &[data-dir-code="hac"] img {
            animation: dayDirHacWarn 3.2s ease-in-out infinite;
        }

        &[data-term-anim="wind"] img {
            @extend %animTermWind;
        }

        &[data-term-anim="rain"] img {
            @extend %animTermRain;
        }

        &[data-term-anim="sun"] img {
            @extend %animTermSun;
        }

        &[data-term-anim="thunder"] img {
            @extend %animTermThunder;
        }

        &[data-term-anim="sprout"] img {
            @extend %animTermSprout;
        }

        &[data-term-anim="snow"] img {
            @extend %animTermSnow;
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

        &[data-modal-kind="time"] img,
        &[data-modal-kind="napam"] img,
        &[data-modal-kind="bagua"] img,
        &[data-modal-kind="remedy"] img {
            animation: dayModalFloatSoft 3s ease-in-out infinite;
        }
    }

    &__content {
        @extend %flexColumn;
        gap: 1.4rem;
    }

    &__meta-pills {
        @extend %flexWrapGap;
    }

    &__pill {
        @extend %pillBadge;
        gap: 0.5rem;
        padding: 0.45rem 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);

        img {
            width: 1.6rem;
            height: 1.6rem;
            object-fit: contain;
            filter: var(--zodiac-filter);
        }

        &--highlight {
            background-color: var(--tooltip-bg, var(--bg-surface));
            border-color: var(--tooltip-border, var(--primary-color));
            color: var(--tooltip-text, var(--primary-color));
        }
    }

    &__box {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 0.5rem;
        padding: 1.4rem 1.6rem;
        border-radius: 1.6rem;

        &--advice {
            background-color: var(--tooltip-bg, var(--bg-surface));
            border-color: var(--tooltip-border, var(--primary-color));
        }
    }

    &__box-title {
        font-size: 1.3rem;
        font-weight: 800;
        text-transform: uppercase;
        color: var(--primary-color);
    }

    &__desc,
    &__advice {
        font-size: 1.45rem;
        line-height: 1.6;
        color: var(--text-color);
    }

    &__footer {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.2rem;
        padding: 1.6rem 2.6rem;
        background-color: var(--bg-surface);
        border-top: 1px solid var(--border-color);
    }

    &__btn-close {
        height: 4.2rem;
        padding: 0 1.8rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.4rem;
        font-weight: 700;
        color: var(--text-color);

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
    }

    &__btn-seo {
        height: 4.2rem;
        padding: 0 2rem;
        background-color: var(--primary-color);
        color: #ffffff;
        border-radius: 1.2rem;
        font-size: 1.4rem;
        font-weight: 800;
        box-shadow: 0 0.4rem 1.4rem var(--shadow-color);

        &:hover {
            background-color: var(--primary-hover);
            transform: translateY(-1px);
        }
    }
}

@media (prefers-reduced-motion: reduce) {
    .day-term-modal__backdrop,
    .day-term-modal__dialog,
    .day-term-modal__visual img {
        animation: none !important;
    }
}
```

### \_week-calendar.scss (1504 dòng)

```scss
// scss/components/_week-calendar.scss
@use "../abstracts" as abs;

.week-cal {
    @extend %bentoCard;
    @extend %flexColumn;
    gap: 2.2rem;
    padding: 2.6rem 2.8rem 3.2rem;
    border-radius: 2.8rem;
    box-shadow: 0 0.8rem 2.4rem var(--shadow-color);
    line-height: 1.5;

    @include abs.screen(md) {
        padding: 1.8rem 1.8rem 2.4rem;
        border-radius: 2rem;
        gap: 1.8rem;
    }

    // ==========================================================================
    // 1. HEADER & THANH ĐIỀU HƯỚNG TUẦN
    // ==========================================================================
    &__header {
        @extend %flexBetween;
        flex-wrap: wrap;
        align-items: flex-end;
        gap: 1.2rem;
        padding-bottom: 0.4rem;
    }

    &__intro {
        @extend %flexColumn;
        gap: 0.4rem;
    }

    &__title-row {
        @extend %flexWrapGap;
    }

    &__week-badge,
    &__lunar-badge {
        @extend %pillBadge;
        font-size: 1.25rem;
        font-weight: 700;
        line-height: 1.5;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--primary-color);
    }

    &__lunar-badge {
        color: var(--text-muted);
    }

    &__heading {
        font-size: clamp(2.2rem, 2.8vw, 3rem);
        font-weight: 800;
        line-height: 1.25;
        color: var(--text-color);
        letter-spacing: -0.02em;
    }

    &__toolbar {
        @extend %flexItemCenter;
        flex-wrap: wrap;
        gap: 0.8rem;
        padding: 0.6rem 0.8rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 99.9rem;

        @include abs.screen(md) {
            width: 100%;
            justify-content: space-between;
            border-radius: 1.4rem;
        }
    }

    &__nav-btn {
        @extend %inlineFlexCenter;
        gap: 0.6rem;
        height: 3.6rem;
        padding: 0 1.4rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 99.9rem;
        font-size: 1.3rem;
        font-weight: 700;
        line-height: 1.5;
        color: var(--text-color);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }
    }

    &__toolbar-center {
        @extend %flexItemCenter;
        gap: 0.8rem;
        padding: 0 0.4rem;
    }

    &__range-label {
        font-size: 1.4rem;
        font-weight: 700;
        line-height: 1.5;
        color: var(--text-color);
        font-variant-numeric: tabular-nums;

        @include abs.screen(sm) {
            display: none;
        }
    }

    &__today-btn {
        height: 3.4rem;
        padding: 0 1.4rem;
        border-radius: 99.9rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.3rem;
        font-weight: 700;
        line-height: 1.5;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-hover);
        }
    }

    // ==========================================================================
    // 2. TẦNG 1: CỘT TRÁI (THẺ DETAIL FLAT UI) + CỘT PHẢI (LƯỚI 7 NGÀY)
    // ==========================================================================
    &__body {
        display: grid;
        grid-template-columns: 39rem 1fr;
        align-items: stretch;
        gap: 2rem;

        @include abs.screen(xl) {
            grid-template-columns: 35rem 1fr;
        }

        @include abs.screen(lg) {
            grid-template-columns: 1fr;
        }
    }

    &__hero {
        position: relative;
        overflow: visible;
        z-index: 12;
        @extend %flexColumn;
        justify-content: space-between;
        gap: 1.4rem;
        padding: 2.4rem;
        background-color: var(--primary-color);
        border: 1px solid var(--primary-hover);
        border-radius: 2.4rem;
        color: #ffffff;
        line-height: 1.5;
        box-shadow: 0 1rem 2.8rem var(--shadow-color);
        @extend %transTheme;

        @include abs.screen(sm) {
            padding: 1.8rem;
            border-radius: 2rem;
        }

        // Reset kế thừa nowrap / chữ trắng từ cột trái cho Bento Tooltip bên trong
        .bento-tooltip {
            white-space: normal;
            text-align: left;
            line-height: 1.5;
            font-weight: 500;
        }

        &-bg {
            position: absolute;
            inset: 0;
            border-radius: inherit;
            overflow: hidden;
            pointer-events: none;
            z-index: 0;
        }

        &-top {
            position: relative;
            z-index: 2;
            @extend %flexColumn;
            gap: 0.75rem;
            padding-bottom: 1.4rem;
            border-bottom: 1px solid var(--hero-border-color);
        }

        &-badges {
            @extend %flexBetween;
            flex-wrap: wrap;
            gap: 0.8rem;
        }

        &-pill,
        &-fortune {
            @extend %pillBadge;
            padding: 0.35rem 1.2rem;
            font-size: 1.25rem;
            line-height: 1.5;
        }

        &-pill {
            background-color: #ffffff;
            color: var(--primary-active);
        }

        &-fortune {
            background-color: var(--hero-box-bg);
            border: 1px solid var(--hero-border-color);
            color: #ffffff;
        }

        &-date {
            @extend %flexItemCenter;
            align-items: baseline;
            flex-wrap: wrap;
            gap: 1rem;
            margin-top: 0.1rem;
        }

        &-solar {
            font-size: clamp(4.8rem, 5.4vw, 6rem);
            font-weight: 800;
            line-height: 1;
            letter-spacing: -0.03em;
            font-variant-numeric: tabular-nums;
        }

        &-weekday {
            font-size: 2.1rem;
            font-weight: 700;
            line-height: 1.3;
            color: var(--hero-text-soft);
        }

        &-lunar {
            font-size: 1.38rem;
            line-height: 1.45;
            color: var(--hero-text-soft);

            strong {
                color: #ffffff;
            }
        }

        &-meta-pills {
            @extend %flexWrapGap;
            gap: 0.7rem;
            margin-top: 0.3rem;
        }

        &-meta-badge {
            @extend %pillBadge;
            gap: 0.55rem;
            padding: 0.38rem 1.1rem;
            background-color: var(--hero-box-bg);
            border: 1px solid var(--hero-border-color);
            font-size: 1.22rem;
            font-weight: 600;
            line-height: 1.45;
            color: #ffffff;

            strong {
                font-weight: 800;
            }

            &--btn {
                cursor: pointer;
                @extend %transInteractive;

                &:hover,
                &:focus-visible {
                    background-color: var(--hero-chip-bg);
                    border-color: #ffffff;
                    transform: translateY(-1px);
                }
            }
        }

        &-subline {
            font-size: 1.22rem;
            font-weight: 600;
            color: var(--hero-text-soft);
            margin-top: 0.15rem;
        }

        // Đặt z-index cao hơn -top và -actions để Tooltip từ 2 hộp Giờ nổi lên không bị che
        &-hours {
            position: relative;
            z-index: 6;
            @extend %flexColumn;
            gap: 1rem;
        }

        &-actions.fengshui-actions {
            position: relative;
            z-index: 2;
            grid-template-columns: 1fr;
            gap: 1rem;
            padding: 0;
            border: none;
        }

        &-footer {
            position: relative;
            z-index: 2;
            @extend %flexBetween;
            padding-top: 0.2rem;
        }

        &-links {
            @extend %flexItemCenter;
            flex-wrap: wrap;
            gap: 0.8rem;
        }

        &-link {
            @extend %inlineFlexCenter;
            gap: 0.65rem;
            height: 3.9rem;
            padding: 0 1.6rem;
            background-color: var(--hero-chip-bg);
            color: #ffffff;
            border: 1px solid transparent;
            border-radius: 99.9rem;
            font-size: 1.3rem;
            font-weight: 700;
            line-height: 1.5;
            text-decoration: none;
            @extend %transInteractive;

            &:hover,
            &:focus-visible {
                background-color: var(--primary-active);
                color: #ffffff;
                transform: translateY(-2px);
            }

            &--ghost {
                background-color: transparent;
                border-color: var(--hero-border-color);

                &:hover,
                &:focus-visible {
                    background-color: var(--hero-box-bg);
                    border-color: #ffffff;
                }
            }
        }

        &-zodiac {
            @extend %bentoWatermark;
            right: -0.8rem;
            bottom: -0.8rem;
            width: 13.5rem;
            height: 13.5rem;
            opacity: 0.14;
            filter: var(--zodiac-filter-active);
            transform: none;
        }
    }

    &__meta-ext {
        font-size: 1.15rem;
        opacity: 0.85;
        font-weight: 800;
    }

    // Hộp Giờ Hoàng Đạo & Hắc Đạo trong cột trái
    &__dao-box {
        position: relative;
        z-index: 1;
        @extend %flexColumn;
        gap: 0.85rem;
        padding: 1.25rem 1.35rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);
        border-radius: 1.6rem;
        @extend %transTheme;

        &:hover,
        &:focus-within {
            z-index: 20;
        }

        &--bad {
            background-color: rgba(0, 0, 0, 0.14);
        }
    }

    &__dao-head {
        @extend %flexBetween;
        gap: 0.8rem;
    }

    &__dao-title {
        @extend %flexItemCenter;
        gap: 0.65rem;

        h2 {
            font-size: 1.28rem;
            font-weight: 800;
            line-height: 1.35;
            color: #ffffff;
        }
    }

    &__dao-icon {
        width: 1.8rem;
        height: 1.8rem;
        object-fit: contain;
        filter: brightness(0) invert(1);
        @extend %flexItemFixed;

        &--sun {
            @extend %animHoangDaoSun;
        }

        &--moon {
            @extend %animHacDaoMoon;
        }
    }

    &__dao-help {
        position: relative;
        @extend %flexCenter;
        width: 2.3rem;
        height: 2.3rem;
        border-radius: 50%;
        background-color: var(--hero-chip-bg);
        border: 1.5px solid var(--hero-border-color);
        color: #ffffff;
        font-size: 1.2rem;
        font-weight: 800;
        cursor: pointer;
        @extend %flexItemFixed;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            z-index: 30;
            background-color: #ffffff;
            border-color: #ffffff;
            color: var(--primary-active);
            transform: scale(1.08);
        }
    }

    &__dao-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.65rem;
    }

    &__hour-chip {
        position: relative;
        @extend %flexCenter;
        height: 3.3rem;
        padding: 0 0.9rem;
        border-radius: 99.9rem;
        background-color: var(--hero-chip-bg);
        border: 1px solid var(--hero-border-color);
        font-size: 1.22rem;
        font-weight: 700;
        color: #ffffff;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        @extend %textNoWrap;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            z-index: 30;
            background-color: rgba(255, 255, 255, 0.28);
            border-color: #ffffff;
            transform: translateY(-1px);
        }

        &--bad {
            background-color: rgba(0, 0, 0, 0.16);
            color: var(--hero-text-soft);

            &:hover,
            &:focus-visible {
                background-color: rgba(0, 0, 0, 0.28);
                color: #ffffff;
            }
        }

        &.is-current-hour {
            background-color: #ffffff;
            border-color: #ffffff;
            color: var(--primary-active);
            font-weight: 800;
            box-shadow: 0 0.4rem 1.2rem rgba(0, 0, 0, 0.18);
        }
    }

    // Giữ nguyên style hộp Việc nên làm / Việc nên tránh Flat UI
    &__flat-action.fengshui-actions__box {
        gap: 0.8rem;
        padding: 1.35rem;
        background-color: var(--hero-box-bg);
        border: 1px solid var(--hero-border-color);
        border-radius: 1.6rem;
        @extend %transTheme;

        .fengshui-actions__header {
            justify-content: flex-start;
            gap: 0.8rem;
            margin-bottom: 0.2rem;
        }

        .fengshui-actions__badge {
            font-size: 1.25rem;
            font-weight: 800;
            line-height: 1.5;
            color: #ffffff;
        }

        .fengshui-actions__icon {
            width: 2.2rem;
            height: 2.2rem;
            font-size: 1.15rem;
            background-color: var(--hero-chip-bg);
            border: 1px solid var(--hero-border-color);
            color: #ffffff;
        }

        .fengshui-actions__list {
            gap: 0.6rem;
        }

        .fengshui-actions__chip {
            padding: 0.38rem 1.05rem;
            font-size: 1.22rem;
            line-height: 1.5;
            background-color: var(--hero-chip-bg);
            border: 1px solid var(--hero-border-color);
            color: #ffffff;
            box-shadow: none;
        }
    }

    // ==========================================================================
    // 3. CỘT PHẢI: LƯỚI 2 CỘT 7 NGÀY & THẺ CHỦ NHẬT .day-card--full-width
    // ==========================================================================
    &__grid {
        @extend %gridCols2;
        gap: 1.4rem;

        @include abs.screen(md) {
            grid-template-columns: 1fr;
        }
    }

    &__card {
        @extend %bentoSubCard;
        @extend %bentoInteractive;
        @extend %flexColumn;
        position: relative;
        overflow: visible;
        justify-content: space-between;
        gap: 1rem;
        padding: 1.8rem;
        border-radius: 2rem;
        text-align: left;
        line-height: 1.5;
        cursor: pointer;

        &:hover,
        &:focus-visible {
            z-index: 6;

            .week-cal__card-zodiac {
                opacity: 0.36;
                transform: scale(1.08) rotate(0deg);
            }
        }

        &--active,
        &[aria-current="date"] {
            background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 9%, var(--body-bg)));
            border: 2px solid var(--primary-color);
            box-shadow: 0 0.8rem 2.2rem var(--shadow-color);

            .week-cal__card-day {
                color: var(--primary-color);
            }

            &:hover,
            &:focus-visible {
                background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 12%, var(--body-bg)));
            }
        }

        &.day-card--full-width {
            grid-column: span 2;
            display: grid;
            grid-template-columns: 1fr 1fr;
            align-items: start;
            gap: 2.4rem;

            @include abs.screen(md) {
                grid-column: span 1;
                grid-template-columns: 1fr;
                gap: 1.2rem;
            }

            .day-card__col-left {
                position: relative;
                z-index: 2;
                @extend %flexColumn;
                justify-content: space-between;
                gap: 1.2rem;
                height: 100%;
                padding-right: 2rem;
                border-right: 1px dashed var(--border-color);

                @include abs.screen(md) {
                    padding-right: 0;
                    border-right: none;
                }
            }

            .day-card__col-right {
                position: relative;
                z-index: 2;
                @extend %flexColumn;
                justify-content: center;
                height: 100%;

                .week-cal__card-meta {
                    padding-top: 0;
                    border-top: none;
                    gap: 1rem;
                }
            }
        }

        &.is-highlighted {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, var(--body-bg));
            transform: translateY(-2px);
        }

        &.is-dimmed {
            opacity: 0.24;
            transform: scale(0.985);
        }

        &-bg {
            position: absolute;
            inset: 0;
            border-radius: inherit;
            overflow: hidden;
            pointer-events: none;
            z-index: 0;
        }

        &-head {
            position: relative;
            z-index: 2;
            @extend %flexBetween;
            align-items: flex-start;
            gap: 0.8rem;
            width: 100%;
        }

        &-title-group {
            @extend %flexColumn;
            gap: 0.2rem;
            min-width: 0;
        }

        &-badges-wrap {
            @extend %flexItemCenter;
            flex-wrap: wrap;
            justify-content: flex-end;
            gap: 0.45rem;
            flex-shrink: 0;
        }

        &-day {
            @extend %inlineFlexCenter;
            gap: 0.55rem;
            font-size: 1.68rem;
            font-weight: 800;
            line-height: 1.35;
            color: var(--text-color);

            &--sun {
                color: var(--color-danger);
            }
        }

        &-note-dot {
            display: inline-block;
            width: 0.75rem;
            height: 0.75rem;
            border-radius: 50%;
            background-color: var(--color-success);
            box-shadow: 0 0 0 2px var(--bg-surface);
            @extend %flexItemFixed;
        }

        &-sub {
            font-size: 1.28rem;
            font-weight: 600;
            line-height: 1.45;
            color: var(--text-muted);
        }

        &-section {
            position: relative;
            z-index: 2;
            @extend %flexColumn;
        }

        &-label,
        &-meta-title {
            display: block;
            margin-bottom: 0.4rem;
            font-size: 1.22rem;
            font-weight: 700;
            line-height: 1.45;
            color: var(--text-color);
        }

        &-hours-wrap {
            position: relative;
            display: block;
        }

        &-hours {
            font-size: 1.28rem;
            line-height: 1.5;
            color: var(--text-muted);
            @extend %textClamp2;
        }

        &-meta {
            position: relative;
            z-index: 2;
            @extend %flexColumn;
            gap: 0.75rem;
            padding-top: 1rem;
            border-top: 1px dashed var(--border-color);
            width: 100%;
        }

        &-meta-group {
            @extend %flexColumn;
        }

        &-do,
        &-dont {
            font-size: 1.28rem;
            font-weight: 600;
            line-height: 1.5;
        }

        &-do {
            color: var(--color-success);
        }

        &-dont {
            color: var(--color-danger);
        }

        &-zodiac {
            @extend %bentoWatermark;
            right: 0.8rem;
            bottom: 0.8rem;
            width: 4.8rem;
            height: 4.8rem;
            opacity: 0.14;
            transform: scale(0.88) rotate(-8deg);
        }
    }

    // ==========================================================================
    // 4. BADGE & CHÚ THÍCH LEGEND
    // ==========================================================================
    &__badge,
    &__legend-badge {
        @extend %pillBadge;
        font-weight: 700;
        line-height: 1.5;
        border: 1px solid transparent;

        &--good {
            background-color: rgba(234, 179, 8, 0.15);
            border-color: rgba(234, 179, 8, 0.35);
            color: #b45309;
        }

        &--bad {
            background-color: rgba(107, 114, 128, 0.14);
            border-color: rgba(107, 114, 128, 0.3);
            color: var(--text-color);
        }

        &--today {
            background-color: var(--primary-soft-bg, rgba(245, 158, 11, 0.14));
            border-color: var(--primary-color);
            color: var(--primary-color);
        }

        &--holiday {
            background-color: color-mix(in srgb, var(--color-danger) 12%, transparent);
            border-color: color-mix(in srgb, var(--color-danger) 30%, transparent);
            color: var(--color-danger);
        }
    }

    &__legend-badge {
        height: 3.6rem;
        padding: 0 1.4rem;
        font-size: 1.3rem;
    }

    &__badge-dot {
        display: inline-block;
        width: 0.8rem;
        height: 0.8rem;
        border-radius: 50%;
        @extend %flexItemFixed;

        &--good {
            background-color: #eab308;
        }

        &--bad {
            background-color: #374151;
        }

        &--today {
            background-color: var(--primary-color);
        }

        &--light {
            background-color: #ffffff;
        }
    }

    &__footer {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1.4rem;
        padding-top: 1.2rem;
        border-top: 1px solid var(--border-color);
    }

    &__legend {
        padding-top: 0;
    }

    &__footnote {
        padding: 0.6rem 1.4rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 99.9rem;
        font-size: 1.25rem;
        line-height: 1.5;
        color: var(--text-muted);
    }
}

// ==========================================================================
// 5. TẦNG 2: BỘ LỌC CHỌN NGÀY VÀNG & TỔNG KẾT VẬN KHÍ TUẦN
// ==========================================================================
.week-tools {
    @extend %flexColumn;
    gap: 1.6rem;
    padding-top: 2rem;
    border-top: 1px dashed var(--border-color);

    &__filter-card {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 1.3rem;
        padding: 2rem 2.2rem;
        border-radius: 2rem;
    }

    &__head {
        @extend %flexBetween;
        flex-wrap: wrap;
        align-items: flex-start;
        gap: 1rem;
    }

    &__title {
        font-size: 1.8rem;
        font-weight: 800;
        color: var(--text-color);
        line-height: 1.3;
    }

    &__sub {
        margin-top: 0.25rem;
        font-size: 1.32rem;
        color: var(--text-muted);
    }

    &__reset-btn {
        height: 3.2rem;
        padding: 0 1.3rem;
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
            color: var(--primary-color);
        }
    }

    &__chips {
        @extend %flexWrapGap;
        gap: 0.85rem;
    }

    &__chip {
        @extend %pillBadge;
        height: 3.6rem;
        padding: 0 1.5rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.3rem;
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
        }
    }

    &__summary-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1.4rem;

        @include abs.screen(lg) {
            grid-template-columns: 1fr;
        }
    }
}

.week-summary-card {
    @extend %bentoSubCard;
    @extend %flexColumn;
    justify-content: space-between;
    gap: 0.8rem;
    padding: 2rem;
    border-radius: 2rem;
    text-align: left;

    &--best {
        @extend %bentoInteractive;
        background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 8%, var(--bg-surface)));
        border: 1.5px solid var(--primary-color);
        cursor: pointer;
    }

    &__eyebrow {
        font-size: 1.2rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--primary-color);
    }

    &__headline {
        font-size: 1.85rem;
        font-weight: 800;
        line-height: 1.3;
        color: var(--text-color);
    }

    &__desc {
        font-size: 1.3rem;
        line-height: 1.5;
        color: var(--text-muted);
    }

    &__cta {
        margin-top: 0.3rem;
        font-size: 1.28rem;
        font-weight: 800;
        color: var(--primary-color);
    }

    &__bar {
        display: flex;
        width: 100%;
        height: 0.9rem;
        border-radius: 99.9rem;
        overflow: hidden;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
    }

    &__bar-seg {
        display: block;
        height: 100%;
        transition: width 0.45s ease;

        &--good {
            background-color: #eab308;
        }

        &--normal {
            background-color: color-mix(in srgb, var(--primary-color) 42%, var(--border-color));
        }

        &--bad {
            background-color: #6b7280;
        }
    }
}

// ==========================================================================
// 6. TẦNG 3: BIỂU ĐỒ NHỊP CÁT KHÍ 7 NGÀY (WEEKLY PULSE CHART + ANIMATION)
// ==========================================================================
.week-pulse {
    @extend %bentoSubCard;
    @extend %flexColumn;
    gap: 1.8rem;
    padding: 2.2rem 2.4rem;
    border-radius: 2.2rem;

    @include abs.screen(sm) {
        padding: 1.8rem 1.4rem;
    }

    &__header {
        @extend %flexBetween;
        flex-wrap: wrap;
        gap: 1rem;
    }

    &__title {
        font-size: 1.85rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__sub {
        margin-top: 0.25rem;
        font-size: 1.3rem;
        color: var(--text-muted);
    }

    &__mode-pill {
        @extend %pillBadge;
        padding: 0.4rem 1.3rem;
        background-color: var(--body-bg);
        border: 1px solid var(--primary-color);
        font-size: 1.22rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__chart {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        gap: 1.2rem;
        align-items: end;
        padding-top: 0.6rem;

        @include abs.screen(md) {
            gap: 0.65rem;
        }

        @include abs.screen(sm) {
            overflow-x: auto;
            grid-template-columns: repeat(7, minmax(7.6rem, 1fr));
            padding-bottom: 0.6rem;
        }
    }

    &__col {
        @extend %flexColumnCenterAll;
        gap: 0.7rem;
        padding: 1.2rem 0.8rem;
        border-radius: 1.6rem;
        background-color: var(--body-bg);
        border: 1.5px solid var(--border-color);
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            border-color: var(--primary-color);
            transform: translateY(-2px);
        }

        &.is-active {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 10%, var(--body-bg)));
            box-shadow: 0 0.6rem 1.8rem var(--shadow-color);
        }
    }

    &__score {
        font-size: 1.35rem;
        font-weight: 800;
        font-variant-numeric: tabular-nums;
        color: var(--text-color);
    }

    &__track {
        position: relative;
        width: 100%;
        max-width: 4.2rem;
        height: 11.5rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        display: flex;
        align-items: flex-end;
        padding: 0.35rem;
        overflow: hidden;
    }

    &__fill {
        position: relative;
        overflow: hidden;
        width: 100%;
        height: 0%;
        border-radius: 0.85rem;
        will-change: height;

        &::after {
            content: "";
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, transparent 0%, rgba(255, 255, 255, 0.34) 50%, transparent 100%);
            transform: translateY(130%);
            animation: weekPulseShimmer 3.2s ease-in-out var(--pulse-delay, 0ms) infinite;
        }

        &--high {
            background: linear-gradient(
                180deg,
                var(--primary-color) 0%,
                color-mix(in srgb, var(--primary-color) 72%, #f59e0b) 100%
            );
        }

        &--mid {
            background: linear-gradient(
                180deg,
                color-mix(in srgb, var(--primary-color) 65%, var(--text-muted)) 0%,
                color-mix(in srgb, var(--primary-color) 38%, var(--bg-surface)) 100%
            );
        }

        &--low {
            background: linear-gradient(180deg, #9ca3af 0%, #6b7280 100%);
        }
    }

    // Khi cuộn tới hoặc chuyển tuần -> 7 cột dâng sóng mượt theo thứ tự T2 -> CN
    &.is-animated &__fill {
        height: var(--pulse-target, 50%);
        animation: weekPulseBarRise 0.85s cubic-bezier(0.22, 1, 0.36, 1) var(--pulse-delay, 0ms) both;
    }

    &__day {
        font-size: 1.32rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__meta {
        font-size: 1.15rem;
        font-weight: 600;
        color: var(--text-muted);
        @extend %textNoWrap;
    }
}

// ==========================================================================
// 7. TẦNG 4: SỰ KIỆN ÂM-DƯƠNG LỊCH & NHẮC VIỆC TRONG TUẦN
// ==========================================================================
.week-agenda {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.6rem;

    @include abs.screen(lg) {
        grid-template-columns: 1fr;
    }

    &__card {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 1.4rem;
        padding: 2.2rem;
        border-radius: 2.2rem;

        @include abs.screen(sm) {
            padding: 1.8rem;
        }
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
        margin-top: 0.25rem;
        font-size: 1.28rem;
        color: var(--text-muted);
    }

    &__count {
        @extend %pillBadge;
        padding: 0.35rem 1.15rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--primary-color);
        @extend %flexItemFixed;
    }

    &__list,
    &__tasks {
        @extend %flexColumn;
        gap: 0.9rem;
    }

    &__event-item {
        @extend %flexBetween;
        gap: 1.2rem;
        width: 100%;
        padding: 1.2rem 1.4rem;
        border-radius: 1.4rem;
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

        &--static {
            cursor: default;

            &:hover {
                border-color: var(--border-color);
                transform: none;
            }
        }
    }

    &__event-left {
        @extend %flexItemCenter;
        gap: 1.1rem;
        min-width: 0;
    }

    &__event-date {
        @extend %flexColumnCenterAll;
        min-width: 5.4rem;
        padding: 0.55rem 0.7rem;
        border-radius: 1.1rem;
        background-color: var(--primary-soft-bg, color-mix(in srgb, var(--primary-color) 10%, var(--bg-surface)));
        border: 1px solid color-mix(in srgb, var(--primary-color) 30%, transparent);
        color: var(--primary-color);
        @extend %flexItemFixed;

        strong {
            font-size: 1.55rem;
            font-weight: 800;
            line-height: 1.1;
            font-variant-numeric: tabular-nums;
        }

        span {
            font-size: 1.1rem;
            font-weight: 700;
        }
    }

    &__event-info {
        @extend %flexColumn;
        gap: 0.2rem;
        min-width: 0;

        strong {
            font-size: 1.4rem;
            font-weight: 800;
            color: var(--text-color);
        }

        span {
            font-size: 1.22rem;
            color: var(--text-muted);
        }
    }

    &__event-tag {
        @extend %pillBadge;
        padding: 0.3rem 0.95rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-muted);
        @extend %flexItemFixed;
    }

    // Form thêm nhanh nhắc việc trong tuần
    &__form {
        display: grid;
        grid-template-columns: auto 1fr auto;
        gap: 0.8rem;

        @include abs.screen(sm) {
            grid-template-columns: 1fr;
        }
    }

    &__select,
    &__input {
        height: 4rem;
        padding: 0 1.2rem;
        border-radius: 1.2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--text-color);
        @extend %transTheme;

        &:focus {
            outline: none;
            border-color: var(--primary-color);
        }
    }

    &__submit-btn {
        height: 4rem;
        padding: 0 1.6rem;
        border-radius: 1.2rem;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.3rem;
        font-weight: 700;
        cursor: pointer;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--primary-hover);
        }
    }

    &__task-item {
        @extend %flexBetween;
        gap: 1rem;
        padding: 1.05rem 1.3rem;
        border-radius: 1.3rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);

        &.is-done {
            opacity: 0.6;

            .week-agenda__task-text {
                text-decoration: line-through;
            }
        }
    }

    &__task-check-wrap {
        @extend %flexItemCenter;
        gap: 0.9rem;
        min-width: 0;
        cursor: pointer;
        flex: 1;

        input[type="checkbox"] {
            width: 1.7rem;
            height: 1.7rem;
            accent-color: var(--primary-color);
            cursor: pointer;
            @extend %flexItemFixed;
        }
    }

    &__task-body {
        @extend %flexColumn;
        gap: 0.15rem;
        min-width: 0;
    }

    &__task-text {
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-color);
        word-break: break-word;
    }

    &__task-meta {
        font-size: 1.18rem;
        font-weight: 600;
        color: var(--primary-color);
    }

    &__task-del {
        @extend %flexCenter;
        width: 2.8rem;
        height: 2.8rem;
        border-radius: 0.8rem;
        background-color: transparent;
        border: 1px solid transparent;
        color: var(--text-muted);
        font-size: 1.25rem;
        cursor: pointer;
        @extend %flexItemFixed;
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: color-mix(in srgb, var(--color-danger) 12%, transparent);
            border-color: color-mix(in srgb, var(--color-danger) 30%, transparent);
            color: var(--color-danger);
        }
    }

    &__empty {
        padding: 1.8rem 1.4rem;
        border-radius: 1.4rem;
        background-color: var(--body-bg);
        border: 1px dashed var(--border-color);
        text-align: center;
        font-size: 1.3rem;
        color: var(--text-muted);
    }
}

@media (prefers-reduced-motion: reduce) {
    .week-cal__dao-icon--sun,
    .week-cal__dao-icon--moon {
        animation: none !important;
    }

    .week-pulse__fill {
        height: var(--pulse-target, 50%) !important;
        animation: none !important;

        &::after {
            display: none !important;
        }
    }
}
```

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

## themes folder tổng 14 dòng

### \_index.scss (14 dòng)

```scss
// scss/themes/_index.scss
@use "../abstracts" as abs;

// Khởi tạo 5 mệnh Ngũ hành (Mệnh Thổ làm mặc định cho :root)
@include abs.generate-theme("earth", $is-default: true);
@include abs.generate-theme("fire");
@include abs.generate-theme("metal");
@include abs.generate-theme("water");
@include abs.generate-theme("wood");
```
