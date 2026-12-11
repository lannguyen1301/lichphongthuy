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
