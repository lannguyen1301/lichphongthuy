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
