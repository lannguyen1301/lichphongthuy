```svg
<?xml version="1.0" encoding="UTF-8"?>
<svg id="svg-c15" class="tuvi-svg" data-card-id="15" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1200" width="800" height="1200" role="img" aria-label="Thẻ Tử Vi Nam Phái — VÔ CHÍNH DIỆU">
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Noto+Serif:wght@400;600;700&amp;family=Noto+Serif+TC:wght@600;700&amp;family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;display=swap');

    .f-serif { font-family: 'Noto Serif', Georgia, serif; }
    .f-sans  { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif; }
    .f-han   { font-family: 'Noto Serif TC', 'Songti SC', serif; }

    .layer-group { transition: opacity 0.35s ease; }
    .layer-hidden { opacity: 0 !important; pointer-events: none; }

    /* Hiệu ứng 3D lõm mặc định &amp; khi hover */
    .emblem-anim {
      transform-box: fill-box;
      transform-origin: center center;
      transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), filter 0.6s ease;
    }
    .astrolabe-cw, .astrolabe-ccw {
      transform-box: fill-box;
      transform-origin: center center;
    }
    .sway-lantern {
      transform-box: fill-box;
      transform-origin: 50% 0%;
    }
    .constellation-net {
      opacity: 0.45;
      transition: opacity 0.55s ease;
    }

    svg.tuvi-svg:hover .emblem-anim,
    svg.tuvi-svg.is-hovered .emblem-anim {
      transform: scale(1.11) translateY(-4px);
      filter: drop-shadow(0 14px 20px rgba(0, 0, 0, 0.8)) drop-shadow(0 0 14px rgba(245, 225, 164, 0.32));
    }
    svg.tuvi-svg:hover .astrolabe-cw,
    svg.tuvi-svg.is-hovered .astrolabe-cw {
      animation: c15SpinCW 30s linear infinite;
    }
    svg.tuvi-svg:hover .astrolabe-ccw,
    svg.tuvi-svg.is-hovered .astrolabe-ccw {
      animation: c15SpinCCW 22s linear infinite;
    }
    svg.tuvi-svg:hover .constellation-net,
    svg.tuvi-svg.is-hovered .constellation-net {
      opacity: 0.92;
    }
    svg.tuvi-svg:hover .twinkle-1,
    svg.tuvi-svg.is-hovered .twinkle-1 {
      animation: c15Twinkle 1.8s ease-in-out infinite;
    }
    svg.tuvi-svg:hover .twinkle-2,
    svg.tuvi-svg.is-hovered .twinkle-2 {
      animation: c15Twinkle 2.4s ease-in-out 0.6s infinite;
    }
    svg.tuvi-svg:hover .sway-lantern,
    svg.tuvi-svg.is-hovered .sway-lantern {
      animation: c15Sway 3s ease-in-out infinite;
    }

    @keyframes c15SpinCW { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes c15SpinCCW { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
    @keyframes c15Twinkle { 0%, 100% { opacity: 0.32; } 50% { opacity: 1; } }
    @keyframes c15Sway { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(5deg); } }
  </style>

  <defs>
    <!-- Nền giấy midnight-navy -->
    <radialGradient id="c15-bg" cx="50%" cy="40%" r="70%">
      <stop offset="0%" stop-color="#162540"/>
      <stop offset="55%" stop-color="#0F1A2E"/>
      <stop offset="100%" stop-color="#091120"/>
    </radialGradient>

    <!-- Gradient vàng dùng gradientUnits="userSpaceOnUse" để đường thẳng ngang/dọc LUÔN hiển thị -->
    <linearGradient id="c15-gold-foil" gradientUnits="userSpaceOnUse" x1="22" y1="22" x2="778" y2="1178">
      <stop offset="0%" stop-color="#F5E1A4"/>
      <stop offset="35%" stop-color="#D4AF37"/>
      <stop offset="70%" stop-color="#F3DC96"/>
      <stop offset="100%" stop-color="#8C6A28"/>
    </linearGradient>

    <linearGradient id="c15-gold-title" gradientUnits="userSpaceOnUse" x1="400" y1="120" x2="400" y2="210">
      <stop offset="0%" stop-color="#FFF4CC"/>
      <stop offset="48%" stop-color="#E5C158"/>
      <stop offset="100%" stop-color="#A67C23"/>
    </linearGradient>

    <linearGradient id="c15-gold-champ" gradientUnits="userSpaceOnUse" x1="58" y1="0" x2="742" y2="0">
      <stop offset="0%" stop-color="#A67C23"/>
      <stop offset="50%" stop-color="#F5E1A4"/>
      <stop offset="100%" stop-color="#A67C23"/>
    </linearGradient>

    <!-- Bầu trời đêm & tinh vân trong cửa vòm -->
    <linearGradient id="c15-sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#050A14"/>
      <stop offset="58%" stop-color="#0A1529"/>
      <stop offset="100%" stop-color="#13223B"/>
    </linearGradient>

    <linearGradient id="c15-nebula" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#D4AF37" stop-opacity="0"/>
      <stop offset="45%" stop-color="#F5E1A4" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#8C6A28" stop-opacity="0"/>
    </linearGradient>

    <radialGradient id="c15-halo-grad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F5E1A4" stop-opacity="0.72"/>
      <stop offset="52%" stop-color="#D4AF37" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#D4AF37" stop-opacity="0"/>
    </radialGradient>

    <linearGradient id="c15-mist" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D4AF37" stop-opacity="0"/>
      <stop offset="70%" stop-color="#D4AF37" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#F5E1A4" stop-opacity="0.28"/>
    </linearGradient>

    <!-- Hạt giấy mịn -->
    <filter id="c15-grain" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="3" stitchTiles="stitch" result="n"/>
      <feColorMatrix type="saturate" values="0" in="n"/>
    </filter>

    <!-- Clip-path cửa vòm chuẩn (x=196..604, y=254..724) -->
    <clipPath id="c15-arch-clip">
      <path d="M 196,724 L 196,458 A 204,204 0 0,1 604,458 L 604,724 Z"/>
    </clipPath>

    <!-- Ngôi sao 4 cánh nhỏ & 8 cánh góc -->
    <path id="c15-sp4" d="M 0,-7 L 1.6,-1.6 L 7,0 L 1.6,1.6 L 0,7 L -1.6,1.6 L -7,0 L -1.6,-1.6 Z" fill="url(#c15-gold-foil)"/>
    <g id="c15-star8">
      <path d="M 0,-18 L 2.6,-4 L 13,-13 L 4,-2.6 L 18,0 L 4,2.6 L 13,13 L 2.6,4 L 0,18 L -2.6,4 L -13,13 L -4,2.6 L -18,0 L -4,-2.6 L -13,-13 L -2.6,-4 Z" fill="url(#c15-gold-foil)"/>
      <circle cx="0" cy="0" r="2.6" fill="#FFF4CC"/>
    </g>
  </defs>

  <!-- NỀN THẺ & HẠT GIẤY -->
  <rect x="0" y="0" width="800" height="1200" fill="url(#c15-bg)"/>
  <rect x="0" y="0" width="800" height="1200" filter="url(#c15-grain)" opacity="0.06" pointer-events="none"/>

  <!-- =================================================================
       CỬA VÒM THIÊN VĂN (CHỨA LỚP 2: THIÊN VĂN & LỚP 3: BIỂU TƯỢNG)
  ================================================================== -->
  <path d="M 196,724 L 196,458 A 204,204 0 0,1 604,458 L 604,724 Z" fill="url(#c15-sky)"/>

  <g clip-path="url(#c15-arch-clip)">
    <!-- LỚP 2: BẦU TRỜI SAO, ASTROLABE & DÃY NÚI -->
    <g id="layer-celestial" class="layer-group ">
      <!-- Tinh vân chéo -->
      <path d="M 150,690 Q 340,510 645,305 L 665,375 Q 385,575 190,750 Z" fill="url(#c15-nebula)"/>

      <!-- Chòm sao -->
      <g class="constellation-net" stroke="#F5E1A4" stroke-width="0.9" fill="none" stroke-dasharray="2 2">
        <polyline points="236,368 268,356 298,370 322,388 318,416 350,412 354,384 322,388"/>
        <polyline points="452,318 484,336 516,324 544,348 524,376 490,366"/>
      </g>

      <!-- Các ngôi sao nhấp nháy -->
      <g fill="#FFF4CC">
        <circle cx="236" cy="368" r="2.2" class="twinkle-1"/>
        <circle cx="268" cy="356" r="2.0" class="twinkle-2"/>
        <circle cx="298" cy="370" r="2.4" class="twinkle-1"/>
        <circle cx="322" cy="388" r="2.2" class="twinkle-2"/>
        <circle cx="350" cy="412" r="2.1" class="twinkle-1"/>
        <circle cx="452" cy="318" r="2.3" class="twinkle-2"/>
        <circle cx="516" cy="324" r="2.5" class="twinkle-1"/>
        <circle cx="544" cy="348" r="2.0" class="twinkle-2"/>
        <circle cx="250" cy="438" r="1.5" class="twinkle-2"/>
        <circle cx="556" cy="436" r="1.6" class="twinkle-1"/>
        <circle cx="540" cy="500" r="1.4" class="twinkle-2"/>
        <circle cx="232" cy="518" r="1.5" class="twinkle-1"/>
      </g>
      <use href="#c15-sp4" x="400" y="294" transform="scale(1.3)" transform-origin="400 294" class="twinkle-1"/>

      <!-- Vòng Astrolabe quay ngược chiều -->
      <g class="astrolabe-cw">
        <circle cx="400" cy="498" r="158" fill="none" stroke="url(#c15-gold-champ)" stroke-width="1.2" opacity="0.68"/>
        <circle cx="400" cy="498" r="148" fill="none" stroke="#D4AF37" stroke-width="0.8" stroke-dasharray="3 6" opacity="0.6"/>
        <circle cx="400" cy="340" r="5.5" fill="#0A1529" stroke="#F5E1A4" stroke-width="1.3"/>
        <circle cx="558" cy="498" r="5.5" fill="#0A1529" stroke="#F5E1A4" stroke-width="1.3"/>
        <circle cx="400" cy="656" r="5.5" fill="#0A1529" stroke="#F5E1A4" stroke-width="1.3"/>
        <circle cx="242" cy="498" r="5.5" fill="#0A1529" stroke="#F5E1A4" stroke-width="1.3"/>
        <ellipse cx="400" cy="498" rx="166" ry="58" transform="rotate(-24 400 498)" fill="none" stroke="#F5E1A4" stroke-width="0.85" opacity="0.4"/>
      </g>
      <g class="astrolabe-ccw">
        <circle cx="400" cy="498" r="118" fill="none" stroke="#D4AF37" stroke-width="1.0" opacity="0.58"/>
        <circle cx="400" cy="498" r="108" fill="none" stroke="#F5E1A4" stroke-width="0.7" stroke-dasharray="1 5" opacity="0.55"/>
        <ellipse cx="400" cy="498" rx="134" ry="44" transform="rotate(30 400 498)" fill="none" stroke="#D4AF37" stroke-width="0.8" opacity="0.38"/>
      </g>

      <!-- Dãy núi hình học & sương vàng đáy vòm -->
      <rect x="192" y="612" width="416" height="116" fill="url(#c15-mist)"/>
      <polygon points="192,728 254,638 312,692 372,654 432,698 498,644 554,686 608,634 608,728" fill="#0C182B" stroke="#8C6A28" stroke-width="1.1"/>
      <polygon points="192,728 242,660 296,708 344,688 400,664 456,704 532,648 608,712 608,728" fill="#0A1424" stroke="url(#c15-gold-foil)" stroke-width="1.4"/>
    </g>

    <!-- LỚP 3: BIỂU TƯỢNG TRUNG TÂM RIÊNG CỦA TỪNG SAO -->
    <g id="layer-emblem" class="layer-group ">
      <g class="emblem-anim">

              <circle cx="400" cy="502" r="118" fill="url(#c15-halo-grad)" opacity="0.6"/>
              <g transform="translate(400, 502)">
                <!-- Viền gương đồng cổ chạm khắc -->
                <circle cx="0" cy="0" r="88" fill="#15243E" stroke="url(#c15-gold-foil)" stroke-width="5.5"/>
                <circle cx="0" cy="0" r="78" fill="#0B1528" stroke="url(#c15-gold-champ)" stroke-width="1.6"/>
                <!-- Mặt gương phản chiếu tinh vân & lăng kính ngũ hành -->
                <circle cx="0" cy="0" r="74" fill="url(#c15-halo-grad)" opacity="0.32"/>
                <!-- Ánh lăng kính ngũ hành góc dưới phải mặt gương -->
                <path d="M 10,68 A 72,72 0 0,0 66,18" fill="none" stroke="#60A5FA" stroke-width="4" opacity="0.7" stroke-linecap="round"/>
                <path d="M 18,62 A 64,64 0 0,0 60,22" fill="none" stroke="#34D399" stroke-width="3" opacity="0.65" stroke-linecap="round"/>
                <path d="M 26,54 A 56,56 0 0,0 52,26" fill="none" stroke="#F472B6" stroke-width="2.5" opacity="0.65" stroke-linecap="round"/>
                <!-- Chòm sao phản chiếu trong gương -->
                <polyline points="-44,-14 -16,-32 14,-10 38,-28 24,14 -18,22 -44,-14" fill="none" stroke="#FFF2C6" stroke-width="1.3" opacity="0.85"/>
                <g fill="#FFF7DA">
                  <circle cx="-44" cy="-14" r="3"/>
                  <circle cx="-16" cy="-32" r="3.2"/>
                  <circle cx="14" cy="-10" r="3.4"/>
                  <circle cx="38" cy="-28" r="2.8"/>
                  <circle cx="24" cy="14" r="3"/>
                  <circle cx="-18" cy="22" r="2.8"/>
                </g>
                <!-- 4 nút vàng trên khung gương -->
                <circle cx="0" cy="-88" r="5" fill="#FFF2C6" stroke="#8C6A28" stroke-width="1.2"/>
                <circle cx="88" cy="0" r="5" fill="#FFF2C6" stroke="#8C6A28" stroke-width="1.2"/>
                <circle cx="0" cy="88" r="5" fill="#FFF2C6" stroke="#8C6A28" stroke-width="1.2"/>
                <circle cx="-88" cy="0" r="5" fill="#FFF2C6" stroke="#8C6A28" stroke-width="1.2"/>
              </g>

      </g>
    </g>

    <!-- Viền tối bên trong tạo chiều sâu 3D lõm -->
    <path d="M 196,724 L 196,458 A 204,204 0 0,1 604,458 L 604,724 Z" fill="none" stroke="#030710" stroke-width="14" opacity="0.65"/>
  </g>

  <!-- =================================================================
       LỚP 1: KHUNG VIỀN, PILL, TIÊU ĐỀ, RUY-BĂNG, THÔNG SỐ & LUẬN GIẢI
  ================================================================== -->
  <g id="layer-frame" class="layer-group ">

    <!-- Viền cửa vòm đôi -->
    <path d="M 196,726 L 196,458 A 204,204 0 0,1 604,458 L 604,726" fill="none" stroke="url(#c15-gold-foil)" stroke-width="3"/>
    <path d="M 186,726 L 186,458 A 214,214 0 0,1 614,458 L 614,726" fill="none" stroke="url(#c15-gold-champ)" stroke-width="1.2" opacity="0.85"/>

    <!-- Viền kép ngoài & trong -->
    <rect x="22" y="22" width="756" height="1156" rx="10" fill="none" stroke="url(#c15-gold-foil)" stroke-width="2.2"/>
    <rect x="34" y="34" width="732" height="1132" rx="6" fill="none" stroke="url(#c15-gold-champ)" stroke-width="1.1" opacity="0.85"/>

    <!-- 4 Ngôi sao 8 cánh ở 4 góc -->
    <use href="#c15-star8" x="44" y="44"/>
    <use href="#c15-star8" x="756" y="44"/>
    <use href="#c15-star8" x="44" y="1156"/>
    <use href="#c15-star8" x="756" y="1156"/>

    <!-- Họa tiết hình thoi trung điểm trái & phải -->
    <g fill="#0F1A2E" stroke="url(#c15-gold-foil)" stroke-width="1.4">
      <polygon points="34,580 45,600 34,620 23,600"/>
      <polygon points="34,590 39,600 34,610 29,600" fill="url(#c15-gold-foil)" stroke="none"/>
      <polygon points="766,580 777,600 766,620 755,600"/>
      <polygon points="766,590 771,600 766,610 761,600" fill="url(#c15-gold-foil)" stroke="none"/>
    </g>

    <!-- Ngôi sao 8 cánh lớn đỉnh giữa (x=400, y=44) -->
    <g transform="translate(400, 44)">
      <circle cx="0" cy="0" r="22" fill="#0F1A2E"/>
      <path d="M 0,-26 L 4,-6 L 17,-17 L 6,-4 L 26,0 L 6,4 L 17,17 L 4,6 L 0,26 L -4,6 L -17,17 L -6,4 L -26,0 L -6,-4 L -17,-17 L -4,-6 Z" fill="url(#c15-gold-foil)" stroke="#8C6A28" stroke-width="0.6"/>
      <circle cx="0" cy="0" r="4" fill="#FFF4CC"/>
    </g>

    <!-- PILL BADGE TRÊN TRÁI (Tự động co giãn độ rộng) -->
    <g>
      <rect x="54" y="58" width="128" height="28" rx="14" fill="#0C1628" stroke="url(#c15-gold-foil)" stroke-width="1.2"/>
      <text x="118" y="76" text-anchor="middle" fill="#F5E1A4" font-size="10.5" font-weight="600" letter-spacing="1.1" class="f-sans fit-pill-text" data-max-w="110">MỆNH ĐẶC BIỆT</text>
    </g>

    <!-- PILL BADGE TRÊN PHẢI (Tự động co giãn độ rộng, không bao giờ chạm sao giữa) -->
    <g>
      <rect x="530" y="58" width="216" height="28" rx="14" fill="#0C1628" stroke="url(#c15-gold-foil)" stroke-width="1.2"/>
      <text x="638" y="76" text-anchor="middle" fill="#F5E1A4" font-size="9.8" font-weight="600" letter-spacing="0.6" class="f-sans fit-pill-text" data-max-w="198">LINH HOẠT • MƯỢN SAO ĐỐI DIỆN</text>
    </g>

    <!-- WATERMARK CHỮ HÁN & KHỐI TIÊU ĐỀ -->
    <text x="112" y="210" text-anchor="middle" fill="#D4AF37" opacity="0.16" font-size="104" font-weight="700" class="f-han">無</text>
    <text x="688" y="210" text-anchor="middle" fill="#D4AF37" opacity="0.16" font-size="104" font-weight="700" class="f-han">曜</text>

    <text x="400" y="118" text-anchor="middle" fill="#D4AF37" font-size="13.5" font-weight="600" letter-spacing="3.2" class="f-sans">CÁCH CỤC ĐẶC BIỆT</text>
    <text x="400" y="176" text-anchor="middle" fill="url(#c15-gold-title)" font-size="42" font-weight="700" letter-spacing="3" class="f-serif">VÔ CHÍNH DIỆU</text>
    <text x="400" y="214" text-anchor="middle" fill="#F5E1A4" font-size="18.5" font-weight="400" letter-spacing="1.4" class="f-serif">Tấm Gương Linh Hoạt • Người Thích Ứng</text>

    <!-- DẢI RUY-BĂNG TỪ KHÓA (y=728..768, width=504) -->
    <g>
      <polygon points="118,735 154,735 154,765 118,765 132,750" fill="#0B1424" stroke="url(#c15-gold-foil)" stroke-width="1.3"/>
      <polygon points="682,735 646,735 646,765 682,765 668,750" fill="#0B1424" stroke="url(#c15-gold-foil)" stroke-width="1.3"/>
      <rect x="148" y="728" width="504" height="40" rx="4" fill="#0D182C" stroke="url(#c15-gold-foil)" stroke-width="1.8"/>
      <rect x="154" y="733" width="492" height="30" rx="2" fill="none" stroke="#8C6A28" stroke-width="0.9"/>
      <text x="400" y="754" text-anchor="middle" fill="#F5E1A4" font-size="16" font-weight="700" letter-spacing="2" class="f-sans">LINH HOẠT  ✦  HÒA NHẬP  ✦  ĐA DIỆN</text>
    </g>

    <!-- THANH THÔNG SỐ (x=58, y=780, w=684, h=32 — Auto-fit font-size tuyệt đối không tràn) -->
    <g>
      <rect x="58" y="780" width="684" height="32" rx="16" fill="#0B1424" stroke="url(#c15-gold-champ)" stroke-width="1.2"/>
      <text x="400" y="800" text-anchor="middle" fill="#F5E1A4" font-size="10.9" font-weight="500" letter-spacing="0.2" class="f-sans fit-stats-text" data-max-w="654">
        Hóa Khí: <tspan font-weight="700" fill="#FFF4CC">Mượn Sao Đối Diện</tspan>  ✦  Chủ Quản: <tspan font-weight="700" fill="#FFF4CC">Thiên Di Xung Chiếu</tspan>  ✦  Miếu Vượng: <tspan font-weight="700" fill="#FFF4CC">Đắc Tuần Triệt</tspan>
      </text>
    </g>

    <!-- HỘP LUẬN GIẢI 1: THẾ SÁNG (x=58..742, y=826..964) -->
    <g>
      <path d="M 72,826 L 728,826 A 14,14 0 0,0 742,840 L 742,950 A 14,14 0 0,0 728,964 L 72,964 A 14,14 0 0,0 58,950 L 58,840 A 14,14 0 0,0 72,826 Z" fill="#0B1526" stroke="url(#c15-gold-foil)" stroke-width="1.6"/>
      <path d="M 76,832 L 724,832 A 12,12 0 0,0 736,844 L 736,946 A 12,12 0 0,0 724,958 L 76,958 A 12,12 0 0,0 64,946 L 64,844 A 12,12 0 0,0 76,832 Z" fill="none" stroke="#8C6A28" stroke-width="0.9"/>
      <use href="#c15-sp4" x="78" y="846" transform="scale(0.65)" transform-origin="78 846"/>
      <use href="#c15-sp4" x="722" y="846" transform="scale(0.65)" transform-origin="722 846"/>
      <use href="#c15-sp4" x="78" y="944" transform="scale(0.65)" transform-origin="78 944"/>
      <use href="#c15-sp4" x="722" y="944" transform="scale(0.65)" transform-origin="722 944"/>

      <text x="400" y="857" text-anchor="middle" fill="#F5E1A4" font-size="14" font-weight="700" letter-spacing="1.4" class="f-sans">✦ THẾ SÁNG (MIẾU • VƯỢNG • ĐẮC) ✦</text>
      <text text-anchor="middle" fill="#E8DFC8" font-size="14" font-weight="400" class="f-sans">
        <tspan x="400" y="888">Khả năng thích nghi xuất sắc, tiếp thu nhanh và linh hoạt</tspan><tspan x="400" y="909">xoay chuyển theo từng môi trường sống. Dễ bứt phá ngoạn mục</tspan><tspan x="400" y="930">khi gặp đúng thời cơ và người dẫn dắt phù hợp.</tspan>
      </text>
    </g>

    <!-- HỘP LUẬN GIẢI 2: BÀI HỌC RÈN MÌNH (x=58..742, y=976..1114) -->
    <g>
      <path d="M 72,976 L 728,976 A 14,14 0 0,0 742,990 L 742,1100 A 14,14 0 0,0 728,1114 L 72,1114 A 14,14 0 0,0 58,1100 L 58,990 A 14,14 0 0,0 72,976 Z" fill="#0B1526" stroke="url(#c15-gold-foil)" stroke-width="1.6"/>
      <path d="M 76,982 L 724,982 A 12,12 0 0,0 736,994 L 736,1096 A 12,12 0 0,0 724,1108 L 76,1108 A 12,12 0 0,0 64,1096 L 64,994 A 12,12 0 0,0 76,982 Z" fill="none" stroke="#8C6A28" stroke-width="0.9"/>
      <use href="#c15-sp4" x="78" y="996" transform="scale(0.65)" transform-origin="78 996"/>
      <use href="#c15-sp4" x="722" y="996" transform="scale(0.65)" transform-origin="722 996"/>
      <use href="#c15-sp4" x="78" y="1094" transform="scale(0.65)" transform-origin="78 1094"/>
      <use href="#c15-sp4" x="722" y="1094" transform="scale(0.65)" transform-origin="722 1094"/>

      <text x="400" y="1007" text-anchor="middle" fill="#F5E1A4" font-size="14" font-weight="700" letter-spacing="1.4" class="f-sans">✦ BÀI HỌC RÈN MÌNH (KHI GẶP ÁP LỰC) ✦</text>
      <text text-anchor="middle" fill="#E8DFC8" font-size="14" font-weight="400" class="f-sans">
        <tspan x="400" y="1038">Chủ động chọn môi trường lành mạnh và xây dựng hệ giá trị</tspan><tspan x="400" y="1059">cốt lõi vững chắc từ sớm để giữ bản sắc riêng, không bị</tspan><tspan x="400" y="1080">cuốn trôi hay dao động theo tác động bên ngoài.</tspan>
      </text>
    </g>

    <!-- ĐƯỜNG KẺ CHÂN THẺ (y=1132) & FOOTER (y=1156) -->
    <line x1="58" y1="1132" x2="380" y2="1132" stroke="url(#c15-gold-champ)" stroke-width="1.1" opacity="0.8"/>
    <use href="#c15-sp4" x="400" y="1132" transform="scale(0.95)" transform-origin="400 1132"/>
    <line x1="420" y1="1132" x2="742" y2="1132" stroke="url(#c15-gold-champ)" stroke-width="1.1" opacity="0.8"/>

    <text x="58" y="1156" text-anchor="start" fill="#D4AF37" font-size="12.5" font-weight="600" letter-spacing="1.6" class="f-sans">ĐẶC BIỆT • VÔ CHÍNH DIỆU</text>
    <text x="742" y="1156" text-anchor="end" fill="#D4AF37" font-size="12.5" font-weight="600" letter-spacing="1.6" class="f-sans">TỬ VI NAM PHÁI</text>
  </g>
</svg>
```
