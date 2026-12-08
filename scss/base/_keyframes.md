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
```
