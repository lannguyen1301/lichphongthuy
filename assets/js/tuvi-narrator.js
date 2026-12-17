// assets/js/tuvi-narrator.js
// Phiên dịch Lá Số Tử Vi Nam Phái sang tiếng Việt đời thường, bổ sung kho Icon SVG 12 cung,
// 6 Trụ Cột Cốt Lõi (Tiền tài, Sự nghiệp, Vợ chồng, Gia đình, Con cái, Sức khỏe) và luận giải chuyên sâu
(() => {
    const SVG_ATTR =
        'class="tuvi-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

    const ICONS = {
        // 5 Ngũ Hành + Lưu Niên
        kim: `<svg ${SVG_ATTR}><polygon points="12 2 22 12 12 22 2 12 12 2"/></svg>`,
        moc: `<svg ${SVG_ATTR}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
        thuy: `<svg ${SVG_ATTR}><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
        hoa: `<svg ${SVG_ATTR}><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
        tho: `<svg ${SVG_ATTR}><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>`,
        luu: `<svg ${SVG_ATTR}><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,

        // 12 Cung chức năng (trực quan theo đời sống)
        menh: `<svg ${SVG_ATTR}><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>`,
        phu_mau: `<svg ${SVG_ATTR}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
        phuc_duc: `<svg ${SVG_ATTR}><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
        dien_trach: `<svg ${SVG_ATTR}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
        quan_loc: `<svg ${SVG_ATTR}><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
        no_boc: `<svg ${SVG_ATTR}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>`,
        thien_di: `<svg ${SVG_ATTR}><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
        tat_ach: `<svg ${SVG_ATTR}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
        tai_bach: `<svg ${SVG_ATTR}><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>`,
        tu_tuc: `<svg ${SVG_ATTR}><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>`,
        phu_the: `<svg ${SVG_ATTR}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
        huynh_de: `<svg ${SVG_ATTR}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    };

    // Từ điển Việt hóa song ngữ cho 12 Cung
    const PALACE_PLAIN = {
        menh: { plain: "Bản Thân", theme: "Tính cách & Năng lực gốc" },
        phu_mau: { plain: "Cha Mẹ", theme: "Cha mẹ & Cấp trên" },
        phuc_duc: { plain: "Phúc Khí", theme: "Tinh thần & Gia tộc" },
        dien_trach: { plain: "Nhà Đất", theme: "Nhà cửa & Tài sản lớn" },
        quan_loc: { plain: "Sự Nghiệp", theme: "Công danh & Nghề nghiệp" },
        no_boc: { plain: "Bạn Bè", theme: "Đồng nghiệp & Đối tác" },
        thien_di: { plain: "Đi Xa", theme: "Giao tiếp & Ra ngoài" },
        tat_ach: { plain: "Sức Khỏe", theme: "Thể trạng & Phòng bệnh" },
        tai_bach: { plain: "Tiền Tài", theme: "Thu nhập & Quản lý tiền" },
        tu_tuc: { plain: "Con Cái", theme: "Con cái & Thế hệ kế thừa" },
        phu_the: { plain: "Vợ Chồng", theme: "Tình duyên & Hôn nhân" },
        huynh_de: { plain: "Anh Em", theme: "Anh chị em & Bạn thân" },
    };

    const HOA_PLAIN = {
        hoa_loc: "Lộc (Tiền)",
        hoa_quyen: "Quyền (Vị thế)",
        hoa_khoa: "Khoa (Uy tín)",
        hoa_ky: "Kỵ (Lưu ý)",
    };

    const GUIDE_STEPS = [
        {
            step: "01",
            title: "Xem 6 Trụ Cột Cốt Lõi trước tiên",
            summary: "Không cần đọc hết 110 sao ngay lần đầu.",
            points: [
                "Ở tab Tổng Quan Dễ Hiểu, hệ thống đã chấm điểm trực quan 6 mảng quan trọng nhất: Bản Thân, Sự Nghiệp, Tiền Tài, Vợ Chồng, Nhà Cửa và Sức Khỏe.",
                "Mảng nào trên 70 điểm là thế mạnh tự nhiên; mảng dưới 60 điểm là nơi cần đầu tư thêm kỷ luật và thận trọng.",
                "Bấm trực tiếp vào bất kỳ thẻ nào để đọc phân tích chi tiết: Điểm mạnh – Rủi ro – Gợi ý hành động.",
            ],
        },
        {
            step: "02",
            title: "Hiểu Bản Đồ 12 Cung bằng tiếng Việt song ngữ",
            summary: "Mỗi ô đại diện cho 1 khía cạnh cuộc đời.",
            points: [
                "Mỗi ô trên bàn đều có icon + tên đời thường (Tiền Tài, Sự Nghiệp, Vợ Chồng...) đi kèm tên cổ điển trong ngoặc.",
                "Cung có nhãn THÂN cho biết từ sau tuổi 30 cuộc đời bạn đặt trọng tâm vào mảng nào.",
                "Ô vuông ở giữa (Thiên Bàn) sẽ tự động tóm tắt bằng tiếng Việt dễ hiểu ngay khi bạn bấm vào bất kỳ cung nào xung quanh.",
            ],
        },
        {
            step: "03",
            title: "Nhìn tia sáng chuyển động & ký hiệu độ sáng",
            summary: "Tia sáng cho thấy 3 mảng tác động qua lại với nhau.",
            points: [
                "Khi bấm 1 cung (ví dụ Tiền Tài), đường nét đứt đỏ (Xung Chiếu) và tam giác (Tam Hợp) chạy sáng để chỉ 3 cung ảnh hưởng mạnh nhất tới tiền bạc của bạn.",
                "(M) Miếu, (V) Vượng, (Đ) Đắc = sao sáng đẹp, phát huy mặt tốt; (H) Hãm = sao gặp áp lực, đòi hỏi nỗ lực nhiều hơn.",
                "Cột trái là sao hỗ trợ (Cát Tinh), cột phải là sao áp lực (Sát Tinh) và sao riêng của năm xem hạn (màu tím).",
            ],
        },
        {
            step: "04",
            title: "Đọc Dòng Chảy Cuộc Đời (12 Đại Vận) & Hạn Năm",
            summary: "Biết 10 năm hiện tại và năm nay nên ưu tiên việc gì.",
            points: [
                "Thanh 12 Đại Vận chia cuộc đời thành các chặng 10 năm (VD: 32–41 tuổi, 42–51 tuổi...), mỗi chặng gắn rõ chủ đề đời thường.",
                "Mốc tuổi viền tím là chặng 10 năm bạn đang đi qua; bấm vào chặng bất kỳ để soi tương lai hoặc quá khứ.",
                "Bấm nút Nghe Luận Giải bất cứ lúc nào nếu bạn muốn nghe đọc bằng giọng nói thay vì đọc chữ.",
            ],
        },
    ];

    const PLAIN_CHINH = {
        tu_vi: {
            bright: "mang khí chất lãnh đạo tự nhiên, điềm đạm, có tầm nhìn bao quát và dễ giữ vai trò cầm trịch trong tập thể",
            dim: "có lòng tự trọng cao và muốn tự chủ, nhưng đôi khi dễ ôm đồm hoặc cảm thấy thiếu người đồng hành xứng tầm",
        },
        thien_co: {
            bright: "sắc sảo, tư duy chiến lược nhanh nhạy, giỏi phân tích bài toán khó và thích ứng cực tốt với thay đổi",
            dim: "đầu óc hay suy tính nhiều phương án cùng lúc nên đôi khi dễ phân tâm, do dự trước quyết định lớn",
        },
        thai_duong: {
            bright: "sống quang minh, nhiệt huyết, thẳng thắn, dễ tạo uy tín công khai và được nhiều người tin tưởng",
            dim: "hay lo toan âm thầm cho người khác và tự tạo áp lực cho bản thân, cần chú ý cân bằng sức khỏe và nghỉ ngơi",
        },
        vu_khuc: {
            bright: "thực tế, quyết đoán, có đầu óc quản trị tiền bạc tốt và làm việc theo kỷ luật rõ ràng",
            dim: "thẳng tính, có phần cứng rắn và đề cao hiệu quả công việc nên dễ tạo cảm giác khô khan trong giao tiếp gần gũi",
        },
        thien_dong: {
            bright: "ôn hòa, giàu lòng nhân ái, có gu thẩm mỹ tinh tế và thường gặp may mắn hóa giải áp lực một cách nhẹ nhàng",
            dim: "dễ thay đổi hứng thú theo cảm xúc, thích tự do nên cần một mục tiêu đủ rõ để giữ nhịp bền bỉ",
        },
        liem_trinh: {
            bright: "thông minh sắc bén, có nguyên tắc rõ ràng, giỏi ngoại giao và xử lý tình huống phức tạp rất khéo",
            dim: "cá tính mạnh, yêu ghét rạch ròi và dễ nóng nảy khi gặp chuyện bất công; cần mềm mỏng hơn để tránh thị phi",
        },
        thien_phu: {
            bright: "đĩnh đạc, bao dung, giỏi quản trị tài sản và xây dựng nền tảng ổn định, chắc chắn theo thời gian",
            dim: "ưu tiên an toàn quá mức hoặc dễ giữ kín áp lực trong lòng, nên mạnh dạn đổi mới khi thị trường thay đổi",
        },
        thai_am: {
            bright: "tinh tế, sâu sắc, giàu trực giác thẩm mỹ và có duyên tích lũy tài sản bền vững (nhất là nhà đất)",
            dim: "nhạy cảm, nội tâm hay suy tư nhiều về đêm và dễ bị ảnh hưởng bởi cảm xúc của người thân xung quanh",
        },
        tham_lang: {
            bright: "năng động, khéo giao tiếp, giàu tham vọng và đa tài, dễ kết nối nhiều mối quan hệ giá trị",
            dim: "nhiều ước muốn và thích trải nghiệm mới mẻ nên dễ dàn trải sức lực nếu không chọn đúng mũi nhọn ưu tiên",
        },
        cu_mon: {
            bright: "lập luận chặt chẽ, ăn nói thuyết phục và có khả năng đào sâu chuyên môn tới tận gốc rễ vấn đề",
            dim: "thẳng lời, hay nhìn ra kẽ hở của sự việc nên đôi khi dễ vướng hiểu lầm hoặc tranh luận không đáng có",
        },
        thien_tuong: {
            bright: "trung hậu, trọng chữ tín, làm việc công minh và rất đáng tin cậy ở vị trí điều hành hoặc cố vấn",
            dim: "dễ chịu tác động bởi hoàn cảnh xung quanh hoặc nể nang người quen mà nhận phần thiệt về mình",
        },
        thien_luong: {
            bright: "điềm tĩnh, sống có đạo đức, giàu tinh thần che chở và có năng lực gặp dữ hóa lành rất mạnh",
            dim: "hay lo xa và có xu hướng chỉ bảo nguyên tắc, đôi khi tự gánh trách nhiệm thay người khác",
        },
        that_sat: {
            bright: "quyết liệt, độc lập, dám tự mở lối đi riêng và có bản lĩnh thép càng gặp thử thách lớn càng trưởng thành",
            dim: "thích làm nhanh thắng gọn, dễ thay đổi đột ngột khi mất kiên nhẫn; rất cần quản trị rủi ro đi kèm",
        },
        pha_quan: {
            bright: "giàu tư duy cải cách, dám phá bỏ lối mòn cũ để tạo ra hướng đi đột phá và khác biệt",
            dim: "ưa thử nghiệm táo bạo nên dễ gặp giai đoạn lên xuống thất thường nếu thiếu kế hoạch dự phòng tài chính",
        },
    };

    const PALACE_ADVICE_BASE = {
        menh: {
            strong: "Tận dụng thế mạnh tự tin để chủ động nhận vai trò dẫn dắt hoặc xây dựng thương hiệu cá nhân sớm.",
            caution:
                "Giữ kỷ luật từng bước nhỏ, hạn chế quyết định bốc đồng khi căng thẳng và chọn cộng sự bổ trợ điểm yếu.",
        },
        phu_mau: {
            strong: "Duy trì kết nối gần gũi với gia đình và cấp trên — đây là nguồn nâng đỡ và lời khuyên rất giá trị.",
            caution:
                "Lắng nghe mềm mỏng để giảm khoảng cách thế hệ; trong công việc nên trao đổi rõ ràng với cấp trên.",
        },
        phuc_duc: {
            strong: "Đời sống tinh thần là điểm tựa lớn; càng sống rộng lượng và giữ thói quen tĩnh tâm, hậu vận càng an nhàn.",
            caution:
                "Dành thời gian tái tạo tinh thần, tránh giữ lo âu kéo dài và ưu tiên bình an hơn hơn thua ngắn hạn.",
        },
        dien_trach: {
            strong: "Có duyên xây dựng tổ ấm vững chắc và tích lũy tài sản cố định; nên lên lộ trình tích sản dài hạn từ sớm.",
            caution:
                "Khi mua bán, thuê hoặc sửa nhà cửa cần kiểm tra kỹ pháp lý, hợp đồng và dự phòng ngân sách phát sinh.",
        },
        quan_loc: {
            strong: "Phù hợp phát triển chiều sâu chuyên môn kết hợp quản trị; mạnh dạn đề xuất sáng kiến trong giai đoạn vượng.",
            caution:
                "Tránh nhảy việc theo cảm xúc nhất thời; ưu tiên tích lũy năng lực lõi và hoàn thiện quy trình rõ ràng.",
        },
        no_boc: {
            strong: "Mạng lưới bạn bè, đồng nghiệp và khách hàng là đòn bẩy tốt; chủ động duy trì các kết nối chất lượng.",
            caution:
                "Chọn lọc kỹ đối tác làm ăn, phân định rõ tình cảm với tiền bạc, hạn chế bảo lãnh hay cho vay thiếu ràng buộc.",
        },
        thien_di: {
            strong: "Càng bước ra ngoài giao lưu, đi công tác, mở rộng thị trường hoặc lập nghiệp xa càng dễ gặp cơ hội lớn.",
            caution:
                "Chuẩn bị kỹ phương án dự phòng khi đi xa, giữ thái độ hòa nhã nơi công cộng và chú ý an toàn di chuyển.",
        },
        tat_ach: {
            strong: "Thể trạng có khả năng phục hồi tốt; duy trì nhịp sinh học điều độ sẽ giữ phong độ bền bỉ.",
            caution:
                "Không chủ quan với dấu hiệu mệt mỏi kéo dài; khám sức khỏe định kỳ và ngủ đủ giấc để phòng bệnh tích tụ.",
        },
        tai_bach: {
            strong: "Dòng tiền có cơ hội tăng trưởng tốt nhờ giá trị thực tế; nên tách rõ quỹ sinh hoạt và quỹ đầu tư dài hạn.",
            caution:
                "Kiểm soát chặt các khoản chi cảm tính hoặc đầu tư lướt sóng; ưu tiên giữ tỷ lệ tiền mặt dự phòng an toàn.",
        },
        tu_tuc: {
            strong: "Có duyên tốt với con cái, thế hệ trẻ hoặc việc truyền đạt kinh nghiệm; sự kiên nhẫn sẽ mang lại nhiều niềm vui.",
            caution:
                "Tránh kỳ vọng quá cứng nhắc lên con cái hoặc cấp dưới; lắng nghe đồng hành sẽ hiệu quả hơn áp đặt.",
        },
        phu_the: {
            strong: "Tình cảm có nền tảng gắn bó và hỗ trợ nhau cùng phát triển; giữ thói quen trò chuyện thẳng thắn, tôn trọng nhau.",
            caution:
                "Tránh mang áp lực công việc về nhà và hạn chế suy diễn trong im lặng; nhường nhịn đúng lúc sẽ hóa giải xung khắc.",
        },
        huynh_de: {
            strong: "Anh chị em hoặc nhóm bạn thân thiết có thể hỗ trợ tốt về tinh thần lẫn thông tin khi cần xoay xở.",
            caution:
                "Tôn trọng ranh giới cá nhân giữa người thân và minh bạch tuyệt đối nếu có hợp tác tài chính chung.",
        },
    };

    const CAT_POWER_IDS = new Set([
        "ta_phu",
        "huu_bat",
        "van_xuong",
        "van_khuc",
        "thien_khoi",
        "thien_viet",
        "loc_ton",
        "thien_ma",
        "hoa_loc",
        "hoa_quyen",
        "hoa_khoa",
        "an_quang",
        "thien_quy",
        "thien_giai",
        "dia_giai",
        "hong_loan",
        "thien_hy",
    ]);

    const SAT_PRESSURE_IDS = new Set([
        "kinh_duong",
        "da_la",
        "hoa_tinh",
        "linh_tinh",
        "dia_khong",
        "dia_kiep",
        "hoa_ky",
        "thien_hinh",
        "dai_hao",
        "tieu_hao",
        "tang_mon",
        "bach_ho",
        "co_than",
        "qua_tu",
        "phuc_binh",
    ]);

    const isBright = (code) => ["M", "V", "D"].includes(code);

    const joinNames = (stars, limit = 5) =>
        stars
            .slice(0, limit)
            .map((s) => `${s.name}${s.brightnessLabel ? ` (${s.brightnessLabel})` : ""}`)
            .join(", ");

    const getPalacePlainMeta = (key) => PALACE_PLAIN[key] || { plain: "Bản Mệnh", theme: "Tổng quan" };

    // Tóm tắt 1 câu đời thường cực ngắn cho ô Thiên Bàn trung tâm & 6 Trụ Cột
    const getPalaceOneLiner = (chart, chiIdx) => {
        if (!chart || !window.TuViEngine) return "";
        const p = chart.palaces[((Number(chiIdx) % 12) + 12) % 12];
        const rel = window.TuViEngine.getRelatedPalaces(p.chiIdx);
        const opp = chart.palaces[rel.opposite];
        const refStars = p.chinhTinh.length ? p.chinhTinh : opp.chinhTinh;
        const first = refStars[0];
        if (!first || !PLAIN_CHINH[first.id]) return p.role;
        const trait = isBright(first.brightness) ? PLAIN_CHINH[first.id].bright : PLAIN_CHINH[first.id].dim;
        return p.chinhTinh.length ? `Nổi bật xu hướng ${trait}.` : `Mượn năng lượng đối diện: ${trait}.`;
    };

    // ==================== 1. 6 TRỤ CỘT CỐT LÕI (BẢN THÂN, SỰ NGHIỆP, TIỀN TÀI, VỢ CHỒNG, NHÀ CỬA, SỨC KHỎE) ====================
    const buildCorePillars = (chart) => {
        if (!chart) return [];
        const keys = ["menh", "quan_loc", "tai_bach", "phu_the", "dien_trach", "tat_ach"];
        return keys.map((key) => {
            const p = chart.palaces.find((item) => item.key === key) || chart.palaces[0];
            const pm = getPalacePlainMeta(key);
            const levelClass = p.score >= 76 ? "is-high" : p.score >= 62 ? "is-mid" : "is-low";
            return {
                key,
                chiIdx: p.chiIdx,
                plain: pm.plain,
                theme: pm.theme,
                classicalName: p.name,
                icon: ICONS[key] || ICONS.menh,
                score: p.score,
                rating: p.rating,
                levelClass,
                oneLiner: getPalaceOneLiner(chart, p.chiIdx),
            };
        });
    };

    // ==================== 2. LUẬN GIẢI CHUYÊN SÂU TỪNG CUNG ====================
    const analyzePalaceDeep = (chart, chiIdx) => {
        if (!chart || !window.TuViEngine || !window.TuViData) return null;
        const idx = ((Number(chiIdx) % 12) + 12) % 12;
        const p = chart.palaces[idx];
        const pm = getPalacePlainMeta(p.key);
        const rel = window.TuViEngine.getRelatedPalaces(idx);
        const opp = chart.palaces[rel.opposite];
        const t1 = chart.palaces[rel.triads[0]];
        const t2 = chart.palaces[rel.triads[1]];
        const data = window.TuViData;

        const externalPalaces = [opp, t1, t2];
        const extCats = [];
        const extSats = [];
        externalPalaces.forEach((ep) => {
            ep.catTinh.forEach((s) => {
                if (CAT_POWER_IDS.has(s.id)) extCats.push({ ...s, fromPalace: getPalacePlainMeta(ep.key).plain });
            });
            ep.satTinh.forEach((s) => {
                if (SAT_PRESSURE_IDS.has(s.id)) extSats.push({ ...s, fromPalace: getPalacePlainMeta(ep.key).plain });
            });
        });

        const overviewParts = [];
        const mainStars = p.chinhTinh.length > 0 ? p.chinhTinh : opp.chinhTinh;
        const isVcd = p.chinhTinh.length === 0;

        if (isVcd) {
            overviewParts.push(
                `Mảng ${pm.plain} (cung ${p.name}) không có sao chủ đóng trực tiếp, nên chịu ảnh hưởng mạnh từ mảng ${getPalacePlainMeta(opp.key).plain} đối diện chiếu sang (${joinNames(mainStars) || "đang chuyển hóa"}). Điều này cho thấy khía cạnh này khá linh hoạt, dễ thay đổi theo môi trường và người đồng hành.`,
            );
        } else {
            const starTraits = mainStars
                .map((s) => {
                    const trait = PLAIN_CHINH[s.id];
                    if (!trait) return s.name;
                    const brightText = isBright(s.brightness) ? trait.bright : trait.dim;
                    const bLabel = s.brightness ? data.BRIGHTNESS_LABELS[s.brightness]?.name : "";
                    return `${s.name}${bLabel ? ` (${bLabel})` : ""} — ${brightText}`;
                })
                .join("; kết hợp với ");

            overviewParts.push(`Mảng ${pm.plain} (cung ${p.name}) được dẫn dắt bởi ${starTraits}.`);
        }

        if (p.isThan && chart.meta.thanCuNote) overviewParts.push(chart.meta.thanCuNote);

        if (p.hasTuan || p.hasTriet) {
            const kvName = p.hasTuan && p.hasTriet ? "cả Tuần và Triệt" : p.hasTuan ? "Tuần Không" : "Triệt Lộ";
            overviewParts.push(
                isVcd
                    ? `Có ${kvName} án ngữ — với cung trống sao chủ, đây lại là tín hiệu tốt giúp ổn định nền tảng và tạo bước ngoặt bất ngờ.`
                    : `Có ${kvName} đóng tại chỗ: giai đoạn đầu thường phải tự xoay xở nhiều hơn hoặc tiến độ chậm hơn kỳ vọng, bù lại giúp giảm bớt tác hại nếu có sao xấu hội tụ.`,
            );
        }

        const strengths = [];
        const brightMain = p.chinhTinh.filter((s) => isBright(s.brightness));
        if (brightMain.length > 0) {
            strengths.push(
                `Sao chủ đang ở thế sáng đẹp (${joinNames(brightMain)}), tạo nền tảng thuận lợi tự nhiên cho mảng ${pm.plain.toLowerCase()}.`,
            );
        }
        const localCats = p.catTinh.filter((s) => CAT_POWER_IDS.has(s.id));
        if (localCats.length > 0) {
            strengths.push(
                `Có sao hỗ trợ đóng trực tiếp (${joinNames(localCats, 6)}), giúp gặp quý nhân và dễ tháo gỡ trắc trở.`,
            );
        }
        if (extCats.length > 0) {
            strengths.push(
                `Được hậu thuẫn từ các mảng liên quan (${extCats
                    .slice(0, 4)
                    .map((s) => `${s.name} từ ${s.fromPalace}`)
                    .join(", ")}).`,
            );
        }
        if (
            p.truongSinh &&
            ["truong_sinh", "quan_doi", "lam_quan", "de_vuong", "mo_ts", "duong_ts"].includes(p.truongSinh.id)
        ) {
            strengths.push(`Trạng thái ${p.truongSinh.name} cho thấy sức bền và đà tích lũy ổn định lâu dài.`);
        }
        if (strengths.length === 0) {
            strengths.push(
                "Đi theo nhịp ổn định, thành quả đến trực tiếp từ sự bền bỉ tích lũy chứ không phụ thuộc may rủi.",
            );
        }

        const cautions = [];
        const dimMain = p.chinhTinh.filter((s) => s.brightness === "H");
        if (dimMain.length > 0) {
            cautions.push(
                `Sao chủ ${joinNames(dimMain)} ở thế mờ sáng (Hãm): dễ gặp áp lực tâm lý hoặc cần thử sai nhiều hơn trước khi tìm đúng nhịp.`,
            );
        }
        const localSats = p.satTinh.filter((s) => SAT_PRESSURE_IDS.has(s.id));
        if (localSats.length > 0) {
            cautions.push(
                `Có sao thử thách tại chỗ (${joinNames(localSats, 6)}): cần tránh vội vàng, đề phòng cạnh tranh hoặc hao tổn bất ngờ.`,
            );
        }
        if (extSats.length >= 2) {
            cautions.push(
                `Chịu tác động từ ${extSats.length} sao áp lực chiếu về (${extSats
                    .slice(0, 4)
                    .map((s) => s.name)
                    .join(", ")}), nên luôn chuẩn bị phương án dự phòng.`,
            );
        }
        if (p.luuNien.length > 0) {
            cautions.push(
                `Riêng năm ${chart.meta.viewYear}, mảng ${pm.plain.toLowerCase()} có sao Lưu Niên ghé thăm (${joinNames(p.luuNien, 5)}), là điểm dễ phát sinh biến động cần lưu tâm.`,
            );
        }
        if (cautions.length === 0) {
            cautions.push("Không có sát tinh nặng đóng trực tiếp; chỉ cần tránh chủ quan khi mọi thứ đang thuận lợi.");
        }

        const baseAdvice = PALACE_ADVICE_BASE[p.key] || PALACE_ADVICE_BASE.menh;
        const advice = [p.score >= 68 ? baseAdvice.strong : baseAdvice.caution];

        if (p.starIds.has("hoa_loc") || p.starIds.has("loc_ton") || p.starIds.has("luu_loc_ton")) {
            advice.push("Có tín hiệu tụ tài lộc rõ: nên chủ động nắm cơ hội đàm phán thu nhập hoặc mở rộng nguồn thu.");
        }
        if (p.starIds.has("hoa_ky") || p.starIds.has("cu_mon") || p.starIds.has("quan_phu_bs")) {
            advice.push(
                "Chú ý giao tiếp minh bạch, rõ ràng giấy tờ thỏa thuận để tránh hiểu lầm hay thị phi ngoài ý muốn.",
            );
        }
        if (p.starIds.has("thien_ma") || p.starIds.has("luu_thien_ma")) {
            advice.push(
                "Có năng lượng dịch chuyển: càng chủ động đổi mới phương pháp hoặc đi ra ngoài mở rộng quan hệ càng thuận lợi.",
            );
        }

        const ttsText = [
            `Luận giải chuyên sâu mảng ${pm.plain}, tức cung ${p.name}, đạt ${p.score} trên 100 điểm, mức ${p.rating}.`,
            overviewParts.join(" "),
            `Điểm mạnh: ${strengths.join(" ")}`,
            `Điểm cần lưu ý: ${cautions.join(" ")}`,
            `Gợi ý thực tế: ${advice.join(" ")}`,
        ].join(" ");

        return {
            palace: p,
            plainMeta: pm,
            related: { opp, t1, t2 },
            overview: overviewParts,
            strengths,
            cautions,
            advice,
            ttsText,
        };
    };

    // ==================== 3. BẢN LUẬN GIẢI ĐỜI THƯỜNG 5 CHƯƠNG ====================
    const buildPlainReading = (chart) => {
        if (!chart) return null;
        const findPalace = (key) => chart.palaces.find((p) => p.key === key) || chart.palaces[0];

        const pMenh = findPalace("menh");
        const pQuan = findPalace("quan_loc");
        const pTai = findPalace("tai_bach");
        const pDien = findPalace("dien_trach");
        const pPhuThe = findPalace("phu_the");
        const pTuTuc = findPalace("tu_tuc");
        const pPhuc = findPalace("phuc_duc");
        const pDv = chart.palaces[chart.meta.activeDaiVanChi];
        const pTv = chart.palaces[chart.meta.activeTieuVanChi];

        const dMenh = analyzePalaceDeep(chart, pMenh.chiIdx);
        const dQuan = analyzePalaceDeep(chart, pQuan.chiIdx);
        const dTai = analyzePalaceDeep(chart, pTai.chiIdx);
        const dDien = analyzePalaceDeep(chart, pDien.chiIdx);
        const dPhuThe = analyzePalaceDeep(chart, pPhuThe.chiIdx);
        const dTuTuc = analyzePalaceDeep(chart, pTuTuc.chiIdx);

        const m = chart.meta;
        const dvPlain = getPalacePlainMeta(pDv.key).plain;
        const tvPlain = getPalacePlainMeta(pTv.key).plain;
        const thanPlain = getPalacePlainMeta(chart.palaces[m.thanPos].key).plain;

        const luuLocPalace = chart.palaces.find((p) => p.starIds.has("luu_loc_ton"));
        const luuMaPalace = chart.palaces.find((p) => p.starIds.has("luu_thien_ma"));

        const chapters = [
            {
                id: "identity",
                num: "01",
                icon: ICONS.menh,
                tag: "Bản Thân & Khí Chất",
                title: "Con Người, Tính Cách & Hướng Đi Sau Tuổi 30",
                chiIdx: pMenh.chiIdx,
                palaceLabel: `Bản Thân (Mệnh) • Sau 30t dồn về ${thanPlain}`,
                score: pMenh.score,
                rating: pMenh.rating,
                paragraphs: [
                    `Bạn tuổi ${m.yearCanChi} (${m.yinYangGender}), Bản Mệnh ${m.napAm}. ${m.menhCucRelation.summary}`,
                    dMenh.overview.join(" "),
                    m.thanCuNote,
                ],
                takeaway: dMenh.advice[0],
            },
            {
                id: "career",
                num: "02",
                icon: ICONS.quan_loc,
                tag: "Công Danh & Sự Nghiệp",
                title: "Con Đường Sự Nghiệp, Vị Thế & Thăng Tiến",
                chiIdx: pQuan.chiIdx,
                palaceLabel: `Sự Nghiệp (Quan Lộc • ${pQuan.canChi})`,
                score: pQuan.score,
                rating: pQuan.rating,
                paragraphs: [
                    dQuan.overview.join(" "),
                    `Thế mạnh nổi bật: ${dQuan.strengths[0]}`,
                    `Điểm cần giữ vững: ${dQuan.cautions[0]}`,
                ],
                takeaway: dQuan.advice[0],
            },
            {
                id: "wealth",
                num: "03",
                icon: ICONS.tai_bach,
                tag: "Tiền Tài & Nhà Cửa",
                title: "Thu Nhập, Quản Lý Tiền & Khả Năng Tích Sản",
                chiIdx: pTai.chiIdx,
                palaceLabel: `Tiền Tài (${pTai.score}đ) • Nhà Đất (${pDien.score}đ)`,
                score: Math.round((pTai.score + pDien.score) / 2),
                rating: pTai.score >= 68 ? "Tài khí khả quan" : "Cần quản trị kỹ",
                paragraphs: [
                    `Về khả năng tạo dòng tiền: ${dTai.overview.join(" ")}`,
                    `Về nhà cửa và đất đai (${pDien.score}/100): ${dDien.overview[0]}`,
                    `Lưu ý bảo toàn tài sản: ${dTai.cautions[0]}`,
                ],
                takeaway: dTai.advice[0],
            },
            {
                id: "family",
                num: "04",
                icon: ICONS.phu_the,
                tag: "Vợ Chồng, Con Cái & Gia Đình",
                title: "Tình Duyên, Hôn Nhân, Con Cái & Phúc Khí Gia Đạo",
                chiIdx: pPhuThe.chiIdx,
                palaceLabel: `Vợ Chồng (${pPhuThe.score}đ) • Con Cái (${pTuTuc.score}đ) • Phúc Khí (${pPhuc.score}đ)`,
                score: Math.round((pPhuThe.score + pTuTuc.score + pPhuc.score) / 3),
                rating: pPhuThe.score >= 68 ? "Gia đạo ấm áp" : "Cần thấu hiểu",
                paragraphs: [
                    `Về tình duyên và bạn đời: ${dPhuThe.overview.join(" ")}`,
                    `Về đường con cái (${pTuTuc.score}/100): ${dTuTuc.overview[0]}`,
                    `Lưu ý giữ lửa gia đình: ${dPhuThe.cautions[0]}`,
                ],
                takeaway: dPhuThe.advice[0],
            },
            {
                id: "forecast",
                num: "05",
                icon: ICONS.luu,
                tag: `Vận Hạn ${m.viewYear} • ${m.tuoiMu} Tuổi Mụ`,
                title: `Bức Tranh Trọng Tâm Năm ${m.viewYear} (${m.viewYearCanChi})`,
                chiIdx: pTv.chiIdx,
                palaceLabel: `Chặng 10 năm: ${dvPlain} • Năm ${m.viewYear}: ${tvPlain}`,
                score: pTv.score,
                rating: pTv.rating,
                paragraphs: [
                    `Bạn đang đi trong chặng 10 năm (${pDv.daiVanStart}–${pDv.daiVanEnd} tuổi) gắn với chủ đề ${dvPlain} (cung ${pDv.name}) — ${pDv.role}`,
                    `Riêng trong năm ${m.viewYear}, trọng tâm biến động rơi vào mảng ${tvPlain} (${pTv.score}/100, mức ${pTv.rating}).`,
                    `${luuLocPalace ? `Điểm sáng tiền tài trong năm nằm ở mảng ${getPalacePlainMeta(luuLocPalace.key).plain}. ` : ""}${
                        luuMaPalace
                            ? `Cơ hội dịch chuyển hoặc thay đổi mới mở ra ở mảng ${getPalacePlainMeta(luuMaPalace.key).plain}.`
                            : ""
                    }`,
                ],
                takeaway: `Năm ${m.viewYear}, nên dồn sức cho mảng ${tvPlain.toLowerCase()} và tận dụng cát khí ở mảng ${
                    luuLocPalace ? getPalacePlainMeta(luuLocPalace.key).plain.toLowerCase() : dvPlain.toLowerCase()
                }.`,
            },
        ];

        const fullTtsText = [
            `Bản luận giải Tử Vi dễ hiểu cho ${m.name}, tuổi ${m.yearCanChi}, bản mệnh ${m.napAm}.`,
            ...chapters.map((c) => `Phần ${c.num}: ${c.title}. ${c.paragraphs.join(" ")} Gợi ý thực tế: ${c.takeaway}`),
        ].join(" ");

        return { pillars: buildCorePillars(chart), chapters, fullTtsText };
    };

    window.TuViNarrator = {
        ICONS,
        PALACE_PLAIN,
        HOA_PLAIN,
        GUIDE_STEPS,
        getPalacePlainMeta,
        getPalaceOneLiner,
        buildCorePillars,
        analyzePalaceDeep,
        buildPlainReading,
    };
})();
