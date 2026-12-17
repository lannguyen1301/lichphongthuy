// assets/js/tuvi-data.js
// Kho dữ liệu chuẩn Nam Phái (Tử Vi Đẩu Số Tân Biên):
// - 14 Chính Tinh + 96 Phụ Tinh (= 110 sao bản mệnh) + 9 sao Lưu Niên + Tuần / Triệt
// - Bảng độ sáng Miếu (M) / Vượng (V) / Đắc (Đ) / Bình (B) / Hãm (H) theo 12 cung Địa Chi (0=Tý .. 11=Hợi)
// - Từ điển 12 Cung chức năng, 5 Cục, 20 Cách Cục kinh điển (sẵn sàng cho Modal chi tiết & TTSReader)
(() => {
    const BRIGHTNESS_LABELS = {
        M: { code: "M", name: "Miếu Địa", level: "high", score: 12 },
        V: { code: "V", name: "Vượng Địa", level: "high", score: 8 },
        D: { code: "Đ", name: "Đắc Địa", level: "mid", score: 4 },
        B: { code: "B", name: "Bình Hòa", level: "neutral", score: 0 },
        H: { code: "H", name: "Hãm Địa", level: "low", score: -9 },
    };

    const ELEMENT_META = {
        kim: { key: "kim", name: "Kim", label: "Hành Kim", cssClass: "is-kim" },
        moc: { key: "moc", name: "Mộc", label: "Hành Mộc", cssClass: "is-moc" },
        thuy: { key: "thuy", name: "Thủy", label: "Hành Thủy", cssClass: "is-thuy" },
        hoa: { key: "hoa", name: "Hỏa", label: "Hành Hỏa", cssClass: "is-hoa" },
        tho: { key: "tho", name: "Thổ", label: "Hành Thổ", cssClass: "is-tho" },
    };

    const CUC_META = {
        2: { num: 2, name: "Thủy Nhị Cục", element: "thuy", startTruongSinh: 8 },
        3: { num: 3, name: "Mộc Tam Cục", element: "moc", startTruongSinh: 11 },
        4: { num: 4, name: "Kim Tứ Cục", element: "kim", startTruongSinh: 5 },
        5: { num: 5, name: "Thổ Ngũ Cục", element: "tho", startTruongSinh: 8 },
        6: { num: 6, name: "Hỏa Lục Cục", element: "hoa", startTruongSinh: 2 },
    };

    // Thứ tự 12 Cung chức năng (đi thuận từ cung Mệnh theo chiều Địa Chi: 0=Mệnh, 1=Phụ Mẫu, ... 11=Huynh Đệ)
    const PALACES_META = [
        {
            key: "menh",
            name: "Mệnh",
            shortName: "MỆNH",
            role: "Gốc rễ tính cách, khí chất, năng lực bẩm sinh và xu hướng vận mệnh suốt đời.",
        },
        {
            key: "phu_mau",
            name: "Phụ Mẫu",
            shortName: "PHỤ MẪU",
            role: "Duyên phận cha mẹ, phúc ấm gia đình, cấp trên và người nâng đỡ thế hệ trước.",
        },
        {
            key: "phuc_duc",
            name: "Phúc Đức",
            shortName: "PHÚC ĐỨC",
            role: "Đời sống tinh thần, âm phần dòng họ, hậu vận và khả năng hưởng thụ bình an.",
        },
        {
            key: "dien_trach",
            name: "Điền Trạch",
            shortName: "ĐIỀN TRẠCH",
            role: "Nhà cửa, đất đai, tài sản tích lũy lâu dài và sự yên ấm chốn cư ngụ.",
        },
        {
            key: "quan_loc",
            name: "Quan Lộc",
            shortName: "QUAN LỘC",
            role: "Sự nghiệp, công danh, định hướng nghề nghiệp, vị thế và khả năng thăng tiến.",
        },
        {
            key: "no_boc",
            name: "Nô Bộc",
            shortName: "NÔ BỘC",
            role: "Bạn bè, đồng nghiệp, cộng sự, khách hàng và mức độ đắc lực của nhân sự dưới quyền.",
        },
        {
            key: "thien_di",
            name: "Thiên Di",
            shortName: "THIÊN DI",
            role: "Hoạt động bên ngoài, xuất ngoại, giao tiếp xã hội và cơ hội khi lập nghiệp phương xa.",
        },
        {
            key: "tat_ach",
            name: "Tật Ách",
            shortName: "TẬT ÁCH",
            role: "Thể trạng sức khỏe, điểm yếu cơ thể cần phòng ngừa và khả năng vượt qua tai ách.",
        },
        {
            key: "tai_bach",
            name: "Tài Bạch",
            shortName: "TÀI BẠCH",
            role: "Dòng tiền, năng lực kiếm tiền, quản lý tài chính và mức độ tụ tán của tài lộc.",
        },
        {
            key: "tu_tuc",
            name: "Tử Tức",
            shortName: "TỬ TỨC",
            role: "Đường con cái, duyên phận với thế hệ kế thừa, học trò hoặc dự án tâm huyết.",
        },
        {
            key: "phu_the",
            name: "Phu Thê",
            shortName: "PHU THÊ",
            role: "Tình duyên, hôn nhân, tiêu chuẩn bạn đời và sự hòa hợp đời sống vợ chồng.",
        },
        {
            key: "huynh_de",
            name: "Huynh Đệ",
            shortName: "HUYNH ĐỆ",
            role: "Anh chị em ruột thịt, bạn thân chí cốt và dòng tiền mặt lưu động gần gũi.",
        },
    ];

    const THAN_CU_NOTES = {
        menh: "Thân cư Mệnh: Người có chủ kiến rõ rệt, tự lực vươn lên, hậu vận gắn liền với bản lĩnh tự thân.",
        phuc_duc: "Thân cư Phúc Đức: Trọng đời sống tinh thần và gia đạo, hậu vận càng tu tâm tích đức càng an nhàn.",
        quan_loc: "Thân cư Quan Lộc: Đặt trọng tâm vào sự nghiệp và danh tiếng, trung niên về sau càng hăng say cống hiến.",
        thien_di: "Thân cư Thiên Di: Hợp đi xa, dịch chuyển, mở rộng quan hệ xã hội; ra ngoài dễ gặp đất dụng võ.",
        tai_bach: "Thân cư Tài Bạch: Có đầu óc kinh tế thực tế, coi trọng giá trị tài chính và sự độc lập về tiền bạc.",
        phu_the: "Thân cư Phu Thê: Đặt nặng tình cảm gia đình, cuộc sống và sự nghiệp chịu ảnh hưởng lớn từ người bạn đời.",
    };

    // Bảng độ sáng theo 12 cung Địa Chi [Tý, Sửu, Dần, Mão, Thìn, Tỵ, Ngọ, Mùi, Thân, Dậu, Tuất, Hợi]
    // Ký hiệu: M=Miếu, V=Vượng, D=Đắc, B=Bình, H=Hãm
    const STAR_BRIGHTNESS = {
        // 14 Chính Tinh
        tu_vi: ["B", "D", "M", "V", "D", "V", "M", "D", "V", "B", "D", "V"],
        thien_co: ["M", "H", "V", "V", "M", "B", "M", "H", "V", "V", "M", "B"],
        thai_duong: ["H", "H", "V", "M", "V", "V", "M", "D", "B", "H", "H", "H"],
        vu_khuc: ["V", "M", "D", "H", "M", "B", "V", "M", "D", "H", "M", "B"],
        thien_dong: ["V", "H", "M", "D", "B", "M", "H", "H", "V", "B", "B", "M"],
        liem_trinh: ["V", "D", "M", "H", "V", "H", "V", "D", "M", "H", "V", "H"],
        thien_phu: ["M", "M", "M", "B", "V", "D", "V", "M", "D", "B", "M", "D"],
        thai_am: ["M", "M", "H", "H", "H", "H", "H", "D", "V", "M", "M", "M"],
        tham_lang: ["V", "M", "D", "H", "M", "H", "V", "M", "D", "H", "M", "H"],
        cu_mon: ["V", "H", "M", "M", "H", "H", "V", "H", "M", "M", "H", "D"],
        thien_tuong: ["M", "D", "M", "H", "V", "D", "M", "D", "M", "H", "V", "D"],
        thien_luong: ["M", "V", "M", "V", "M", "H", "M", "V", "D", "H", "M", "H"],
        that_sat: ["V", "D", "M", "H", "V", "B", "V", "D", "M", "H", "V", "B"],
        pha_quan: ["M", "V", "H", "H", "V", "H", "M", "V", "H", "H", "V", "H"],

        // Lục Sát & Phụ Tinh quan trọng có Miếu/Đắc/Hãm chuẩn Nam Phái
        kinh_duong: ["H", "D", "H", "H", "D", "H", "H", "D", "H", "H", "D", "H"],
        da_la: ["H", "D", "H", "H", "D", "H", "H", "D", "H", "H", "D", "H"],
        hoa_tinh: ["H", "D", "M", "D", "H", "D", "M", "H", "H", "H", "D", "H"],
        linh_tinh: ["H", "H", "M", "D", "D", "D", "M", "H", "H", "H", "D", "H"],
        dia_khong: ["H", "H", "D", "H", "H", "D", "H", "H", "D", "H", "H", "D"],
        dia_kiep: ["H", "H", "D", "H", "H", "D", "H", "H", "D", "H", "H", "D"],
        van_xuong: ["D", "M", "H", "D", "D", "M", "H", "D", "D", "M", "H", "D"],
        van_khuc: ["D", "M", "H", "D", "D", "M", "H", "D", "D", "M", "H", "D"],
        thien_ma: ["", "", "V", "", "", "V", "", "", "V", "", "", "V"],
        thien_hinh: ["H", "H", "D", "D", "H", "H", "H", "H", "D", "D", "H", "H"],
        thien_rieu: ["H", "H", "D", "D", "H", "H", "H", "H", "D", "D", "H", "H"],
        thien_khoc: ["D", "D", "H", "D", "H", "H", "D", "D", "H", "D", "H", "H"],
        thien_hu: ["D", "D", "H", "D", "H", "H", "D", "D", "H", "D", "H", "H"],
        dai_hao: ["H", "H", "D", "D", "H", "H", "H", "H", "D", "D", "H", "H"],
        tieu_hao: ["H", "H", "D", "D", "H", "H", "H", "H", "D", "D", "H", "H"],
        tang_mon: ["H", "H", "D", "D", "H", "H", "H", "H", "D", "D", "H", "H"],
        bach_ho: ["H", "H", "D", "D", "H", "H", "H", "H", "D", "D", "H", "H"],
    };

    // Từ điển trọn bộ 110 sao bản mệnh + 9 sao Lưu Niên + Tuần / Triệt
    // Định dạng: id: [name, element, category, group, shortDesc, fullDesc]
    // category: "chinh" | "cat" | "sat" | "trung" | "truongsinh" | "luu"
    const RAW_STARS = {
        // === 1. 14 CHÍNH TINH ===
        tu_vi: [
            "Tử Vi",
            "tho",
            "chinh",
            "Chính Tinh",
            "Đế tinh chủ quyền uy, lãnh đạo và che chở giải ách",
            "Sao đứng đầu Bắc Đẩu, tượng trưng cho bậc quân vương, khí chất đĩnh đạc, có tầm nhìn bao quát và năng lực điều phối. Đắc Tả Hữu, Khôi Việt, Xương Khúc thì quyền uy hiển hách; cô quân thiếu phụ tá dễ thành tự phụ.",
        ],
        thien_co: [
            "Thiên Cơ",
            "moc",
            "chinh",
            "Chính Tinh",
            "Thiện tinh chủ trí tuệ, mưu lược, linh hoạt và cơ biến",
            "Chủ về đầu óc phân tích, chiến lược, sáng tạo và khả năng thích ứng cao. Thích hợp vai trò cố vấn, kỹ thuật, công nghệ, hoạch định; hãm địa dễ suy nghĩ nhiều, thiếu kiên định.",
        ],
        thai_duong: [
            "Thái Dương",
            "hoa",
            "chinh",
            "Chính Tinh",
            "Quý tinh chủ quang minh, danh vọng, bác ái và cha/chồng",
            "Tượng trưng cho Mặt Trời tỏa sáng, nhiệt thành, thẳng thắn, trọng công danh và chữ tín. Cư Dần–Ngọ rực rỡ dễ thành danh lớn; cư Tuất–Sửu tối ánh cần nỗ lực bền bỉ và chăm sóc mắt, tim mạch.",
        ],
        vu_khuc: [
            "Vũ Khúc",
            "kim",
            "chinh",
            "Chính Tinh",
            "Tài tinh chủ tiền bạc, quyết đoán, thực tế và kỷ luật",
            "Chính tài tinh mạnh nhất về quản trị tài chính, kinh doanh, kỹ nghệ và hành động dứt khoát. Quả quyết, bền bỉ nhưng đôi khi hơi khô khan, cần mềm mỏng trong quan hệ gia đạo.",
        ],
        thien_dong: [
            "Thiên Đồng",
            "thuy",
            "chinh",
            "Chính Tinh",
            "Phúc tinh chủ nhân hậu, nghệ thuật, an nhàn và hóa giải",
            "Tính tình ôn hòa, giàu cảm xúc, yêu cái đẹp và thích cuộc sống tự do, thanh thản. Hợp lĩnh vực dịch vụ, văn hóa, giáo dục, nghệ thuật; gặp sát tinh thúc đẩy lại dễ bứt phá thành công.",
        ],
        liem_trinh: [
            "Liêm Trinh",
            "hoa",
            "chinh",
            "Chính Tinh",
            "Tù tinh kiêm thứ đào hoa, chủ nguyên tắc, ngoại giao và sắc bén",
            "Sao giàu cá tính, thông minh, giỏi xử lý tình huống phức tạp, có duyên nghệ thuật và năng lực quản trị pháp lý/nhân sự. Đắc địa thanh liêm uy tín; hãm gặp sát kỵ cần giữ mình khỏi thị phi, kiện tụng.",
        ],
        thien_phu: [
            "Thiên Phủ",
            "tho",
            "chinh",
            "Chính Tinh",
            "Lệnh tinh chủ kho tàng, ổn định, bao dung và quản trị tài sản",
            "Đứng đầu Nam Đẩu, tượng trưng cho kho lộc vững chắc, phong thái điềm đạm, giỏi giữ gìn và phát triển tài sản. Rất kỵ Không Kiếp, Tuần Triệt làm lộ kho; gặp Lộc Tồn, Tả Hữu thì giàu sang bền vững.",
        ],
        thai_am: [
            "Thái Âm",
            "thuy",
            "chinh",
            "Chính Tinh",
            "Phú tinh chủ điền sản, tinh tế, nội tâm sâu sắc và mẹ/vợ",
            "Tượng trưng cho ánh Trăng dịu dàng, giàu thẩm mỹ, khéo tích lũy bất động sản và tài sản ngầm. Đắc sáng ở Tuất–Sửu thì phú quý thanh cao; cư Mão–Ngọ yếu sáng dễ đa sầu, hay vất vả về đêm.",
        ],
        tham_lang: [
            "Tham Lang",
            "thuy",
            "chinh",
            "Chính Tinh",
            "Chính đào hoa chủ giao tiếp, tham vọng, đa tài và trải nghiệm",
            "Năng động, khéo ứng xử, nhiều khát vọng và am hiểu đa lĩnh vực (kể cả huyền học, ẩm thực, thương mại). Gặp Hỏa Linh thành cách Hỏa Tham/Linh Tham bộc phát giàu nhanh.",
        ],
        cu_mon: [
            "Cự Môn",
            "thuy",
            "chinh",
            "Chính Tinh",
            "Ám tinh chủ ngôn luận, nghiên cứu sâu, phản biện và thị phi",
            "Sắc sảo về lý luận, ăn nói thuyết phục, hợp luật sư, giảng dạy, truyền thông, nghiên cứu chuyên sâu. Đắc Hóa Lộc/Hóa Quyền thì tài ăn nói sinh tiền; hãm gặp Kỵ dễ vướng hiểu lầm lời nói.",
        ],
        thien_tuong: [
            "Thiên Tướng",
            "thuy",
            "chinh",
            "Chính Tinh",
            "Ấn tinh chủ trung hậu, điều hành, công minh và trọng chữ tín",
            "Tượng trưng cho chiếc ấn tín quyền lực, phong thái đoan chính, thích giúp đỡ người khác và rất đáng tin cậy trong vai trò điều hành, trợ lý cấp cao. Kỵ Tuần Triệt án ngữ làm giảm sức ấn.",
        ],
        thien_luong: [
            "Thiên Lương",
            "moc",
            "chinh",
            "Chính Tinh",
            "Ấm tinh chủ phúc thọ, che chở, đạo đức và y dược/giáo dục",
            "Cốt cách thanh cao, giàu lòng trắc ẩn, có khả năng giải trừ tai ách và sống thọ. Hợp nghề y, sư phạm, tư vấn, công tác xã hội hoặc giám sát kiểm tra.",
        ],
        that_sat: [
            "Thất Sát",
            "kim",
            "chinh",
            "Chính Tinh",
            "Tướng tinh chủ tiên phong, độc lập, bản lĩnh thép và biến động lớn",
            "Quyết liệt, dám nghĩ dám làm, không ngại thử thách và thích tự mở lối đi riêng. Miếu Vượng tại Dần Thân Tý Ngọ dễ lập đại nghiệp; tính khí mạnh mẽ nên cần tiết chế nóng vội.",
        ],
        pha_quan: [
            "Phá Quân",
            "thuy",
            "chinh",
            "Chính Tinh",
            "Hao tinh chủ khai phá, đổi mới, phá cũ lập mới và sáng tạo táo bạo",
            "Tiên phong cải cách, không chịu khuôn mẫu cũ kỹ, sẵn sàng thay đổi lớn để tạo đột phá. Cư Tý Ngọ thành Anh Tinh Nhập Miếu rất uy dũng; cần quản trị rủi ro tài chính chặt chẽ.",
        ],

        // === 2. LỤC CÁT TINH & LỘC MÃ (8 sao) ===
        ta_phu: [
            "Tả Phù",
            "tho",
            "cat",
            "Lục Cát",
            "Trợ tinh đắc lực bên trái, tăng quý nhân và lực lượng ủng hộ",
            "Đem lại bạn bè, cộng sự trung thành và cơ hội mở rộng quy mô. Đồng cung hoặc tam hợp Hữu Bật, Tử Vi giúp công danh hanh thông vượt bậc.",
        ],
        huu_bat: [
            "Hữu Bật",
            "thuy",
            "cat",
            "Lục Cát",
            "Trợ tinh mềm dẻo bên phải, chủ mưu trí và hậu thuẫn khéo léo",
            "Giúp hóa giải trắc trở bằng sự uyển chuyển, có quý nhân âm thầm hỗ trợ. Cư cung Phu Thê cần lưu ý tránh duyên ngoài luồng nếu hội thêm nhiều đào hoa.",
        ],
        van_xuong: [
            "Văn Xương",
            "kim",
            "cat",
            "Lục Cát",
            "Khoa giáp tinh chủ học vấn, bằng cấp, văn chương và tư duy chuẩn mực",
            "Tăng trí nhớ, khả năng thi cử, viết lách và khí chất nho nhã. Gặp Thái Dương, Thiên Lương, Hóa Khoa cực lợi cho con đường học thuật và công danh.",
        ],
        van_khuc: [
            "Văn Khúc",
            "thuy",
            "cat",
            "Lục Cát",
            "Tài nghệ tinh chủ hùng biện, nghệ thuật, tinh xảo và trực giác",
            "Giỏi ăn nói, thẩm mỹ tinh tế, sáng tạo nghệ thuật và linh hoạt xử thế. Hội Văn Xương thành Xương Khúc tài hoa xuất chúng.",
        ],
        thien_khoi: [
            "Thiên Khôi",
            "hoa",
            "cat",
            "Lục Cát",
            "Dương quý nhân chủ đầu bảng, cơ hội công khai và cấp trên nâng đỡ",
            "Biểu tượng cho sự xuất sắc, dễ đứng đầu trong tập thể và gặp quý nhân nam giới hoặc lãnh đạo trực tiếp dìu dắt.",
        ],
        thien_viet: [
            "Thiên Việt",
            "hoa",
            "cat",
            "Lục Cát",
            "Âm quý nhân chủ cơ duyên bất ngờ, trợ lực ngầm và giải nguy",
            "Mang tới sự giúp đỡ đúng lúc khó khăn, đặc biệt có duyên với quý nhân nữ giới hoặc các mối nhân duyên kín đáo.",
        ],
        loc_ton: [
            "Lộc Tồn",
            "tho",
            "cat",
            "Lộc Mã",
            "Thiên lộc chủ của cải bền vững, tích tụ tài sản và giải ách",
            "Bản chất là kho trời ban, giúp kinh tế vững vàng và cứu giải bệnh tật. Luôn có Kình Đà kẹp hai bên nên người có Lộc Tồn thường cẩn trọng, đôi khi hơi cô độc.",
        ],
        thien_ma: [
            "Thiên Mã",
            "hoa",
            "cat",
            "Lộc Mã",
            "Dịch mã chủ dịch chuyển, năng động, thăng tiến và bứt tốc",
            "Đem lại cơ hội đi xa, xuất ngoại, chuyển đổi công việc thuận lợi. Gặp Lộc Tồn hoặc Hóa Lộc thành Lộc Mã Giao Trì, càng đi xa càng phát tài.",
        ],

        // === 3. TỨ HÓA (4 sao) ===
        hoa_loc: [
            "Hóa Lộc",
            "moc",
            "cat",
            "Tứ Hóa",
            "Chủ tài lộc hanh thông, duyên bán hàng và nguồn thu dồi dào",
            "Biến hóa năng lượng chính tinh thành tiền tài, phúc lộc và sự dễ chịu trong giao tiếp. Đóng cung nào làm cung đó thêm sung túc, thuận lợi.",
        ],
        hoa_quyen: [
            "Hóa Quyền",
            "moc",
            "cat",
            "Tứ Hóa",
            "Chủ quyền lực, quyết đoán, năng lực kiểm soát và thăng chức",
            "Tăng sức ảnh hưởng, bản lĩnh lãnh đạo và ý chí vươn lên mạnh mẽ; đóng ở đâu thể hiện sự chủ động nắm quyền ở đó.",
        ],
        hoa_khoa: [
            "Hóa Khoa",
            "thuy",
            "cat",
            "Tứ Hóa",
            "Đệ nhất giải thần chủ danh tiếng, học vị, uy tín và cứu nguy",
            "Đem lại tiếng thơm, trí tuệ sáng suốt và khả năng hóa giải mạnh mẽ tai ách, bệnh tật cũng như thị phi.",
        ],
        hoa_ky: [
            "Hóa Kỵ",
            "thuy",
            "sat",
            "Tứ Hóa",
            "Chủ trắc trở, đa nghi, đố kỵ, khẩu thiệt và bài học phải vượt qua",
            "Gây áp lực tâm lý, hiểu lầm hoặc cản trở tiến độ; tuy nhiên nếu đi cùng tinh hệ nghiên cứu/kỹ thuật lại tạo sự tập trung cực sâu để đạt chuyên môn đỉnh cao.",
        ],

        // === 4. LỤC SÁT TINH (6 sao) ===
        kinh_duong: [
            "Kình Dương",
            "kim",
            "sat",
            "Lục Sát",
            "Hình sát chủ mạnh bạo, quyết liệt, va chạm và thương tích",
            "Tạo ý chí sắt đá, dám tranh đấu nhưng dễ nóng nảy, gây sứt mẻ quan hệ hoặc xây xát thân thể. Đắc địa ở Thìn Tuất Sửu Mùi thì uy quyền, hợp võ nghiệp/kỹ thuật.",
        ],
        da_la: [
            "Đà La",
            "kim",
            "sat",
            "Lục Sát",
            "Ám sát chủ trì trệ, cản trở ngầm, bền bỉ và dễ vướng tiểu nhân",
            "Làm mọi việc kéo dài, hay phải xử lý trục trặc ngầm; mặt tích cực là tạo sự kiên nhẫn, chịu đựng bền bỉ và sâu sắc trong chuyên môn.",
        ],
        hoa_tinh: [
            "Hỏa Tinh",
            "hoa",
            "sat",
            "Lục Sát",
            "Bạo sát chủ nóng nảy, bùng phát nhanh và biến động đột ngột",
            "Tính khí bộc trực, hành động thần tốc, dễ nổi nóng nhất thời. Gặp Tham Lang ở Miếu Vượng thành đại cách phát nhanh bất ngờ.",
        ],
        linh_tinh: [
            "Linh Tinh",
            "hoa",
            "sat",
            "Lục Sát",
            "Âm hỏa chủ sắc sảo, cố chấp, nội tâm dữ dội và biến cố ngầm",
            "Không ồn ào như Hỏa Tinh nhưng có sức công phá ngầm và ghi nhớ rất lâu. Miếu địa gặp Tham Lang hoặc Thất Sát lại thành tài thao lược.",
        ],
        dia_khong: [
            "Địa Không",
            "hoa",
            "sat",
            "Lục Sát",
            "Không tinh chủ biến ảo, phá cách, tư duy đột phá nhưng dễ hao tán",
            "Làm thăng trầm bất ngờ về tài sản lẫn kế hoạch, nhưng ban cho trí tưởng tượng khác thường, hợp sáng tạo, công nghệ mới, triết học hoặc tâm linh.",
        ],
        dia_kiep: [
            "Địa Kiếp",
            "hoa",
            "sat",
            "Lục Sát",
            "Kiếp sát chủ thử thách dữ dội, đột biến và khả năng tái sinh mạnh",
            "Dễ gây tổn thất nhanh nếu chủ quan, song khi đắc địa (Dần Thân Tỵ Hợi) cùng chính tinh vững lại tạo bản lĩnh đột phá phi thường.",
        ],

        // === 5. VÒNG BÁC SĨ (12 sao) ===
        bac_si: ["Bác Sĩ", "thuy", "cat", "Vòng Bác Sĩ", "Thông minh, học rộng, hiền hòa và giải ách", "Đồng cung Lộc Tồn, tăng trí tuệ, sự điềm tĩnh và may mắn trong học hành, nghiên cứu."],
        luc_si: ["Lực Sĩ", "hoa", "cat", "Vòng Bác Sĩ", "Sức mạnh thực thi, quyền uy và năng lượng dồi dào", "Tăng thể lực, sự quyết đoán và khả năng gánh vác trọng trách."],
        thanh_long: ["Thanh Long", "thuy", "cat", "Vòng Bác Sĩ", "Cát tinh chủ hỷ sự, thăng tiến và lưu thông hanh thông", "Rất tốt cho thi cử, cưới hỏi, mở rộng công việc; gặp Hóa Kỵ ở Thìn Tuất thành Thanh Long hóa Kỵ rất đẹp."],
        tieu_hao: ["Tiểu Hao", "hoa", "sat", "Vòng Bác Sĩ", "Chi tiêu vặt, hào phóng và luân chuyển dòng tiền", "Hay tốn khoản nhỏ lặt vặt, thích đổi mới; đắc địa ở Dần Mão Thân Dậu giúp buôn bán lưu thông tốt."],
        tuong_quan: ["Tướng Quân", "moc", "cat", "Vòng Bác Sĩ", "Oai phong, dũng cảm, có khí chất chỉ huy", "Tính thẳng thắn, gan dạ, thích dẫn đầu; tránh tự mãn để giữ hòa khí."],
        tau_thu: ["Tấu Thư", "kim", "cat", "Vòng Bác Sĩ", "Khéo ăn nói, văn thư giấy tờ hanh thông, thính giác tốt", "Lợi cho việc viết lách, trình bày, ký kết hợp đồng và nghệ thuật ngôn từ."],
        phi_liem: ["Phi Liêm", "hoa", "sat", "Vòng Bác Sĩ", "Nhanh chóng bất ngờ, dễ gặp lời đồn và cô đơn", "Tăng tốc độ diễn biến sự việc (tốt nhanh mà rủi cũng nhanh), cần giữ bình tĩnh trước tin đồn."],
        hy_than: ["Hỷ Thần", "hoa", "cat", "Vòng Bác Sĩ", "Tin vui, duyên lành, hoan hỷ và giảm bớt u buồn", "Đem lại niềm vui bất ngờ, thuận lợi cưới hỏi, gặp gỡ và thiện cảm từ người xung quanh."],
        benh_phu: ["Bệnh Phù", "tho", "sat", "Vòng Bác Sĩ", "Sức khỏe suy nhược nhẹ, uể oải, dễ mệt mỏi", "Nhắc chú ý nghỉ ngơi, điều độ sinh hoạt và phòng bệnh vặt kéo dài."],
        dai_hao: ["Đại Hao", "hoa", "sat", "Vòng Bác Sĩ", "Hao tán lớn, phóng khoáng, thay đổi mạnh về tài sản", "Dễ chi khoản lớn hoặc đầu tư mạo hiểm; đắc địa Song Hao (Dần Mão Thân Dậu) lại hợp kinh doanh dòng tiền lớn."],
        phuc_binh: ["Phục Binh", "hoa", "sat", "Vòng Bác Sĩ", "Trở ngại ẩn giấu, cạnh tranh ngầm, cần đề phòng bất ngờ", "Nhắc cẩn trọng khi ký kết, chọn bạn làm ăn và tránh chủ quan trước đối thủ ngầm."],
        quan_phu_bs: ["Quan Phủ", "hoa", "sat", "Vòng Bác Sĩ", "Thủ tục hành chính, kiện tụng, kiểm tra pháp lý", "Chủ về công vụ, giấy tờ pháp lý; cần minh bạch sổ sách, quy định để tránh rắc rối."],

        // === 6. VÒNG THÁI TUẾ (12 sao) ===
        thai_tue: ["Thái Tuế", "hoa", "trung", "Vòng Thái Tuế", "Chính trực, lý lẽ sắc bén, trọng công bằng nhưng dễ va chạm", "Người đứng trong vòng Tuế Hổ Phù có chí khí, nguyên tắc rõ ràng; đi cùng sát tinh dễ vướng tranh chấp pháp lý."],
        thieu_duong: ["Thiếu Dương", "hoa", "cat", "Vòng Thái Tuế", "Thông minh, rộng lượng, sáng suốt và biết nhường nhịn", "Tăng năng lượng dương tích cực, tháo vát và có khả năng giải trừ hung họa nhỏ."],
        tang_mon: ["Tang Môn", "moc", "sat", "Vòng Thái Tuế", "Lo âu, ưu tư, hay suy nghĩ sâu và dễ có chuyện buồn gia đạo", "Tạo chiều sâu nội tâm, giỏi dự phòng rủi ro nhưng hay đa sầu; đắc địa Dần Mão Thân Dậu thì biến lo thành nghị lực."],
        thieu_am: ["Thiếu Âm", "thuy", "cat", "Vòng Thái Tuế", "Nhân hậu, dịu dàng, nhẫn nhịn và biết đối nhân xử thế", "Giúp hòa giải mâu thuẫn, tăng duyên phúc và sự điềm đạm trong xử lý công việc."],
        quan_phu_tt: ["Quan Phù", "hoa", "trung", "Vòng Thái Tuế", "Lý luận chặt chẽ, liên quan pháp luật, công quyền và tranh luận", "Giúp sắc sảo trong phân tích đúng sai, hợp ngành luật/kiểm toán; hội sát kỵ cần tránh kiện tụng."],
        tu_phu: ["Tử Phù", "hoa", "sat", "Vòng Thái Tuế", "Trở ngại, tiêu hao tinh thần và rắc rối nhỏ", "Báo hiệu sự trì hoãn hoặc chuyện không như ý, cần kiên nhẫn và tránh nóng nảy."],
        tue_pha: ["Tuế Phá", "hoa", "sat", "Vòng Thái Tuế", "Bướng bỉnh, hay phản biện, phá vỡ lối mòn và dễ đau răng miệng", "Thường không hài lòng với hiện tại nên có động lực cải tiến, nhưng cần giữ lời nói mềm mỏng."],
        long_duc: ["Long Đức", "thuy", "cat", "Vòng Thái Tuế", "Đức hạnh, hiền lành, nhường nhịn và được quý nhân độ trì", "Một trong bộ Tứ Đức giải ách tốt, lấy đức thắng hung, gặp khó dễ có người cứu giúp."],
        bach_ho: ["Bạch Hổ", "kim", "sat", "Vòng Thái Tuế", "Quyết đoán, bản lĩnh, năng lực hành động cao nhưng dễ thương tích/huyết quang", "Đắc địa Dần Mão Thân Dậu thành Hổ Khiếu Tây Phương rất uy dũng; hãm địa nhắc chú ý máu huyết, xương khớp, xe cộ."],
        phuc_duc_star: ["Phúc Đức", "tho", "cat", "Vòng Thái Tuế", "Thiện tâm, hay làm việc phúc và hưởng bình an tinh thần", "Tăng phúc khí, giúp hóa giải bớt hung sát và mang lại tâm thế an nhiên."],
        dieu_khach: ["Điếu Khách", "hoa", "sat", "Vòng Thái Tuế", "Nói năng mạnh bạo, thích giao du, dễ hao tiền vì vui chơi/đỏ đen", "Khéo giao tiếp, thích sự sôi nổi nhưng cần kiểm soát chi tiêu và tránh mạo hiểm thiếu tính toán."],
        truc_phu: ["Trực Phù", "hoa", "sat", "Vòng Thái Tuế", "Thẳng thắn, hay chịu thiệt hoặc vướng phiền toái đột xuất", "Nhắc giữ tâm ngay thẳng nhưng cần khéo léo để tránh bị hiểu lầm hay vạ lây."],

        // === 7. PHỤ TINH THEO CHI NĂM SINH & CỐ ĐỊNH (24 sao) ===
        long_tri: ["Long Trì", "thuy", "cat", "Phụ Tinh", "Thanh cao, khéo tay, nhà cửa đẹp và thuận lợi công danh", "Hội Phượng Các thành Long Phượng rất lợi thi cử, hôn nhân, mỹ thuật và bất động sản."],
        phuong_cac: ["Phượng Các", "tho", "cat", "Phụ Tinh", "Phong nhã, thẩm mỹ tinh tế, dễ có danh thơm và nhà đẹp", "Mang cốt cách sang trọng, tai thính, giỏi nghệ thuật và tăng cát khí cho Điền Trạch, Quan Lộc."],
        giai_than: ["Giải Thần", "moc", "cat", "Phụ Tinh", "Giải trừ tai ách, hóa giải hiểu lầm và giảm nhẹ bệnh tật", "Đồng cung Phượng Các, giúp xoa dịu xung đột và hóa dữ thành lành."],
        thien_khoc: ["Thiên Khốc", "kim", "sat", "Phụ Tinh", "Giàu cảm xúc, tiếng nói vang nhưng hay u sầu, dễ gặp chuyện buồn", "Đắc địa Tý Ngọ Mão Dậu thì tiếng tăm vang xa (hùng biện, diễn thuyết); hãm địa dễ bi quan."],
        thien_hu: ["Thiên Hư", "thuy", "sat", "Phụ Tinh", "Hay lo xa, hư hao hoặc kỳ vọng quá thực tế", "Đi cùng Thiên Khốc thành Khốc Hư: đắc địa tài ba nổi tiếng, hãm địa cần rèn tâm lý vững vàng."],
        thien_duc: ["Thiên Đức", "hoa", "cat", "Phụ Tinh", "Phúc tinh ôn hòa, giàu lòng nhân ái, giải ách trừ hung", "Giúp con người hướng thiện, gặp hung hóa cát và dễ được người đời quý mến."],
        nguyet_duc: ["Nguyệt Đức", "hoa", "cat", "Phụ Tinh", "Hiền hòa, thanh lịch, giải trừ tai họa nhẹ nhàng", "Cùng Thiên Đức tạo năng lượng thiện lành, tăng duyên tốt và bình an."],
        hong_loan: ["Hồng Loan", "thuy", "cat", "Đào Hoa", "Chính duyên hôn nhân, duyên dáng, khéo léo và hỷ sự", "Chủ về nhân duyên đẹp, tình cảm gắn bó, năng khiếu thẩm mỹ và tin vui cưới hỏi/sinh nở."],
        thien_hy: ["Thiên Hỷ", "thuy", "cat", "Đào Hoa", "Vui vẻ, lạc quan, tin mừng và có duyên với mọi người", "Luôn xung chiếu Hồng Loan, mang lại không khí hòa ái, hỷ tín và sức hút tự nhiên."],
        dao_hoa: ["Đào Hoa", "moc", "cat", "Đào Hoa", "Sức hút cá nhân, nghệ thuật, duyên công chúng và tình cảm sớm", "Rất lợi cho nghệ thuật, thương hiệu cá nhân và giao tiếp; gặp nhiều sát tinh cần giữ ranh giới tình cảm."],
        hoa_cai: ["Hoa Cái", "kim", "trung", "Phụ Tinh", "Sang trọng, chăm chút ngoại hình, tự tôn và có căn duyên tâm linh", "Thích sự tinh tế, chỉn chu, thường có gu thẩm mỹ riêng và dễ tiếp cận triết lý, huyền học."],
        kiep_sat: ["Kiếp Sát", "hoa", "sat", "Phụ Tinh", "Sắc bén, phản xạ nhanh nhưng dễ gặp sự cố đột ngột hoặc hao tổn", "Tạo sự quyết liệt, nhanh nhạy; cần đề phòng mất mát tài sản nhỏ hoặc va chạm bất ngờ."],
        co_than: ["Cô Thần", "tho", "sat", "Phụ Tinh", "Tự lập cao, kín đáo, ít chia sẻ và thiên hướng cô độc nội tâm", "Rất giỏi tự chủ tài chính/nhà cửa (giữ của tốt), nhưng trong tình cảm cần mở lòng nhiều hơn."],
        qua_tu: ["Quả Tú", "tho", "sat", "Phụ Tinh", "Khó tính, hướng nội, tự trọng cao và hay suy tư một mình", "Cùng Cô Thần thành Cô Quả: vững vàng độc lập, giữ điền sản bền nhưng dễ muộn duyên hoặc ít giao du."],
        pha_toai: ["Phá Toái", "hoa", "sat", "Phụ Tinh", "Hay làm gián đoạn việc lớn, dễ nói thẳng mất lòng và đau họng", "Nhắc kiên trì theo đuổi mục tiêu đến cùng, tránh bỏ dở giữa chừng."],
        thien_khong: ["Thiên Không", "hoa", "sat", "Phụ Tinh", "Thông minh sắc sảo, ngộ tính cao nhưng dễ trắng tay nếu tham quá", "Khác Địa Không, Thiên Không luôn đi cùng Thiếu Dương: người rất nhanh trí, hợp học đạo lý, sáng tạo; cần biết điểm dừng để giữ thành quả."],
        thien_tai: ["Thiên Tài", "tho", "cat", "Phụ Tinh", "Tài năng thiên bẩm, thông minh ứng biến nhanh", "Đóng cung nào tăng khả năng sáng tạo, năng khiếu và độ nhạy bén ở cung đó."],
        thien_tho: ["Thiên Thọ", "tho", "cat", "Phụ Tinh", "Đôn hậu, điềm đạm, tăng tuổi thọ và sự bền bỉ", "Giảm bớt tính nóng nảy của các sao mạnh, giúp hậu vận vững chắc và sống lâu."],
        dau_quan: ["Đẩu Quân", "hoa", "trung", "Phụ Tinh", "Chặt chẽ, nguyên tắc, giỏi giữ của và định mốc Nguyệt Hạn", "Tính tình nghiêm túc, chi tiêu tính toán kỹ, rất giỏi kiểm soát ngân sách và kế hoạch."],
        thien_thuong: ["Thiên Thương", "tho", "sat", "Phụ Tinh", "Thử thách qua bạn bè, cộng sự hoặc hao tổn tinh thần ở hạn", "Cố định tại cung Nô Bộc, nhắc cẩn trọng chọn đối tác và hạn chế cho vay mượn thiếu ràng buộc."],
        thien_su: ["Thiên Sứ", "thuy", "sat", "Phụ Tinh", "Thử thách về sức khỏe, tai ách khi gặp hạn xấu hội tụ", "Cố định tại cung Tật Ách, nhắc coi trọng khám sức khỏe định kỳ và giữ lối sống lành mạnh."],
        thien_la: ["Thiên La", "tho", "sat", "Phụ Tinh", "Lưới trời tại cung Thìn, tạo sự ràng buộc và thử thách sức bền", "Khiến tiến độ chậm hơn dự tính nhưng rèn sự chắc chắn; gặp sát tinh cần cẩn trọng pháp lý."],
        dia_vong: ["Địa Võng", "tho", "sat", "Phụ Tinh", "Lưới đất tại cung Tuất, chủ sự trói buộc hoàn cảnh cần nỗ lực bứt phá", "Nhắc kiên nhẫn gỡ từng nút thắt, tránh nóng vội hành động cảm tính."],

        // === 8. PHỤ TINH THEO CAN NĂM SINH (7 sao ngoài Khôi Việt & Lộc Tồn) ===
        thien_quan: ["Thiên Quan", "hoa", "cat", "Quý Nhân", "Quý nhân công danh, tín ngưỡng, nhân hậu và giải ách", "Đem lại uy tín nghề nghiệp, dễ gặp người tốt dẫn đường và bảo hộ bình an."],
        thien_phuc: ["Thiên Phúc", "tho", "cat", "Quý Nhân", "Phúc tinh hiền lành, sống thọ, gặp nguy hóa an", "Tăng hậu vận an lành, hay làm việc thiện và dễ hưởng may mắn bất ngờ."],
        luu_ha: ["Lưu Hà", "thuy", "sat", "Phụ Tinh", "Lưu loát tài ăn nói nhưng nhắc phòng sông nước, huyết quang", "Mặt tốt là tư duy và lời nói trôi chảy; mặt xấu nhắc cẩn trọng khi đi đường thủy, sinh nở hoặc tai nạn."],
        thien_tru: ["Thiên Trù", "tho", "cat", "Phụ Tinh", "Lộc ăn uống, ẩm thực tinh tế và cuộc sống đủ đầy", "Có duyên với ẩm thực, tiệc tùng, nghề F&B và ít khi thiếu thốn nhu yếu phẩm."],
        quoc_an: ["Quốc Ấn", "tho", "cat", "Quý Nhân", "Chứng chỉ, dấu ấn quyền lực, bằng cấp và chức vị chính danh", "Cực lợi cho thi cử, bổ nhiệm, ký duyệt giấy tờ và khẳng định vị thế chuyên môn."],
        duong_phu: ["Đường Phù", "moc", "cat", "Phụ Tinh", "Nhà cửa khang trang, địa vị xã hội và sự công nhận", "Tốt cho Điền Trạch và Quan Lộc, biểu tượng cho cơ ngơi vững chãi và danh giá."],
        van_tinh: ["Văn Tinh", "hoa", "cat", "Quý Nhân", "Lưu Niên Văn Tinh — thông minh, sáng dạ, hợp thi cử và nghiên cứu", "Giúp tiếp thu nhanh, giỏi phân tích học thuật và tăng duyên khoa bảng."],

        // === 9. PHỤ TINH THEO THÁNG SINH (6 sao ngoài Tả Hữu) ===
        thien_hinh: ["Thiên Hình", "hoa", "sat", "Phụ Tinh", "Kỷ luật sắt, pháp luật, y khoa phẫu thuật và hình khắc", "Đắc địa Dần Mão Thân Dậu rất hợp ngành luật, quân đội, bác sĩ phẫu thuật; hãm địa nhắc tránh va chạm pháp lý, dao kéo."],
        thien_rieu: ["Thiên Riêu", "thuy", "sat", "Đào Hoa", "Mê lực bí ẩn, nghệ thuật, tâm linh và tình cảm sâu đậm", "Tạo sức hút mạnh, giỏi thẩm mỹ/huyền học nhưng dễ đa tình hoặc vướng cảm xúc phức tạp."],
        thien_y: ["Thiên Y", "thuy", "cat", "Phụ Tinh", "Y dược, chữa lành, sạch sẽ và chăm sóc sức khỏe", "Đồng cung Thiên Riêu, có duyên với ngành y dược, dinh dưỡng và gặp thầy gặp thuốc khi ốm đau."],
        thien_giai: ["Thiên Giải", "hoa", "cat", "Giải Thần", "Cứu giải tai họa, giảm nhẹ bệnh tật và hóa giải trắc trở", "Một trong bộ Giải Thần mạnh, giúp xoay chuyển tình thế khó khăn theo hướng êm đẹp."],
        dia_giai: ["Địa Giải", "tho", "cat", "Giải Thần", "Hóa giải hung họa thực tế, bình an nhà cửa và công việc", "Giảm bớt tác hại của sát tinh, đem lại sự ổn định và may mắn trong đời sống thường ngày."],
        am_sat: ["Âm Sát", "thuy", "sat", "Phụ Tinh", "Trực giác nhạy với tâm linh, dễ gặp thị phi ngầm hoặc giật mình", "Nhắc giữ tâm sáng, sinh hoạt điều độ và tránh tin vào lời đồn thiếu kiểm chứng."],

        // === 10. PHỤ TINH THEO NGÀY SINH (4 sao) ===
        tam_thai: ["Tam Thai", "tho", "cat", "Phụ Tinh", "Phong thái đường hoàng, danh vị, thuận lợi thăng tiến", "Cùng Bát Tọa (Thai Tọa) mang lại sự thong dong, chỗ đứng vững và dễ được kính trọng."],
        bat_toa: ["Bát Tọa", "moc", "cat", "Phụ Tinh", "Đĩnh đạc, bền vững, có địa vị và cuộc sống ổn định", "Hỗ trợ tốt cho cung Mệnh, Quan Lộc, Điền Trạch; giúp công việc có nền tảng lâu dài."],
        an_quang: ["Ân Quang", "moc", "cat", "Quý Nhân", "Ơn trên nâng đỡ, trọng nghĩa tình, hiếu thuận và giải ách", "Đem lại quý nhân giúp đỡ vô điều kiện, được ghi nhận công lao và có duyên với đạo lý."],
        thien_quy: ["Thiên Quý", "tho", "cat", "Quý Nhân", "Quý nhân phù trợ, thanh cao, được tin tưởng và ban thưởng", "Cùng Ân Quang (Quang Quý) là cặp sao phúc thiện rất mạnh, cứu nguy lúc ngặt nghèo."],

        // === 11. PHỤ TINH THEO GIỜ SINH (2 sao ngoài Xương Khúc, Không Kiếp, Hỏa Linh) ===
        thai_phu: ["Thai Phụ", "kim", "cat", "Quý Nhân", "Vinh hiển, bằng cấp, danh dự và được tiến cử", "Hỗ trợ mạnh cho Văn Xương, Văn Khúc trong thi cử, học vị và khen thưởng."],
        phong_cao: ["Phong Cáo", "tho", "cat", "Quý Nhân", "Sắc phong, chứng nhận, thăng chức và uy tín xã hội", "Cùng Thai Phụ (Thai Cáo) chủ về giấy khen, chứng chỉ nghề nghiệp và danh vọng."],

        // === 12. VÒNG TRƯỜNG SINH (12 sao) ===
        truong_sinh: ["Trường Sinh", "thuy", "truongsinh", "Vòng Trường Sinh", "Khởi sinh dồi dào, phát triển bền vững, nhân hậu và sống thọ", "Giai đoạn sinh trưởng mạnh mẽ, giúp tăng phúc thọ, sức sống và sự nảy nở của cung đóng."],
        moc_duc: ["Mộc Dục", "thuy", "truongsinh", "Vòng Trường Sinh", "Chỉnh trang, thẩm mỹ, nghệ thuật nhưng dễ thay đổi sớm", "Thích làm đẹp, có duyên nghệ thuật và tình cảm; cần giữ sự kiên định trước cám dỗ."],
        quan_doi: ["Quan Đới", "kim", "truongsinh", "Vòng Trường Sinh", "Trưởng thành, có chí tiến thủ, ham học hỏi và ưa danh vị", "Giai đoạn đội mũ trưởng thành, hăng hái khẳng định năng lực và vị thế."],
        lam_quan: ["Lâm Quan", "kim", "truongsinh", "Vòng Trường Sinh", "Vững vàng sự nghiệp, đĩnh đạc, tự tin và có lộc công danh", "Giai đoạn chín muồi về năng lực, dễ đạt thành tựu thực tế và được trọng dụng."],
        de_vuong: ["Đế Vượng", "kim", "truongsinh", "Vòng Trường Sinh", "Đỉnh cao khí lực, uy thế mạnh, giàu nghị lực và năng lực lãnh đạo", "Vượng khí cực thịnh, tăng sức mạnh cho chính tinh và độ bền bỉ của cung đóng."],
        suy: ["Suy", "thuy", "truongsinh", "Vòng Trường Sinh", "Điềm tĩnh, chín chắn, thiên về giữ gìn hơn là mạo hiểm", "Năng lượng lắng dịu, thích hợp củng cố nền tảng, tránh ôm đồm quá sức."],
        benh_ts: ["Bệnh", "hoa", "truongsinh", "Vòng Trường Sinh", "Nhạy cảm, giàu lòng trắc ẩn nhưng thể lực dễ mệt", "Nhắc giữ gìn sức khỏe, cân bằng cảm xúc và tránh làm việc quá độ."],
        tu_ts: ["Tử", "hoa", "truongsinh", "Vòng Trường Sinh", "Trầm lắng, sâu sắc, kiên nhẫn và thích nghiên cứu chiều sâu", "Ít phô trương, tư duy nội tâm mạnh, cần tránh suy nghĩ bi quan kéo dài."],
        mo_ts: ["Mộ", "tho", "truongsinh", "Vòng Trường Sinh", "Tích lũy kho tàng, kín đáo, giỏi giữ của và bền bỉ", "Rất tốt khi đóng ở Tài Bạch, Điền Trạch vì giữ tiền và tích sản cực chắc."],
        tuyet_ts: ["Tuyệt", "tho", "truongsinh", "Vòng Trường Sinh", "Khép chu kỳ cũ để tái sinh mới, ứng biến khôn ngoan", "Tư duy linh hoạt, dễ xoay chuyển cục diện đột ngột khi gặp cát tinh trợ lực."],
        thai_ts: ["Thai", "tho", "truongsinh", "Vòng Trường Sinh", "Mầm sống mới, giàu ý tưởng, dễ tin người và khởi đầu sáng tạo", "Mang hạt giống sáng tạo và duyên con cái; cần sàng lọc thông tin kỹ để tránh cả tin."],
        duong_ts: ["Dưỡng", "moc", "truongsinh", "Vòng Trường Sinh", "Nuôi dưỡng, chăm sóc, cần mẫn và tích lũy âm thầm", "Bền bỉ vun đắp từ gốc, càng về sau càng thấy rõ thành quả chắc chắn."],

        // === 13. 9 SAO LƯU NIÊN (THEO NĂM XEM HẠN) ===
        luu_thai_tue: ["L.Thái Tuế", "hoa", "luu", "Lưu Niên", "Trọng tâm biến động lớn nhất của năm xem hạn", "Đóng cung nào thì các sự việc thuộc cung đó trở thành tâm điểm chính trong năm."],
        luu_tang_mon: ["L.Tang Môn", "moc", "luu", "Lưu Niên", "Nỗi lo, áp lực tinh thần hoặc biến động gia sự trong năm", "Nhắc quan tâm sức khỏe người thân và giữ tinh thần vững vàng trước thay đổi."],
        luu_bach_ho: ["L.Bạch Hổ", "kim", "luu", "Lưu Niên", "Áp lực công việc cao, nhắc đề phòng va chạm hoặc giấy tờ trong năm", "Cần đi đứng cẩn thận, chú ý sức khỏe và tránh tranh cãi căng thẳng."],
        luu_thien_khoc: ["L.Thiên Khốc", "kim", "luu", "Lưu Niên", "Dễ xúc động, lo lắng hoặc có tin tức gây xáo trộn tâm lý", "Cần giải tỏa căng thẳng lành mạnh và trao đổi thẳng thắn với người thân."],
        luu_thien_hu: ["L.Thiên Hư", "thuy", "luu", "Lưu Niên", "Kế hoạch trong năm dễ gặp phần hư hao hoặc chậm hơn dự kiến", "Nên đặt mục tiêu thực tế, dự phòng ngân sách và thời gian."],
        luu_thien_ma: ["L.Thiên Mã", "hoa", "luu", "Lưu Niên", "Cơ hội đi lại, công tác, chuyển chỗ hoặc đổi hướng mới trong năm", "Càng năng động di chuyển hoặc mở rộng thị trường càng dễ gặt hái kết quả."],
        luu_loc_ton: ["L.Lộc Tồn", "tho", "luu", "Lưu Niên", "Điểm tụ tài lộc và cơ hội tăng thu nhập nổi bật của năm", "Cung có Lưu Lộc Tồn dễ sinh lợi, gặp may về tiền bạc hoặc quý nhân tài chính."],
        luu_kinh_duong: ["L.Kình Dương", "kim", "luu", "Lưu Niên", "Cạnh tranh mạnh, áp lực hành động gấp hoặc dễ xây xát trong năm", "Giữ bình tĩnh trong quyết định lớn và chú ý an toàn khi di chuyển."],
        luu_da_la: ["L.Đà La", "kim", "luu", "Lưu Niên", "Trì trệ ngắn hạn hoặc vướng mắc thủ tục cần kiên nhẫn tháo gỡ", "Tránh nóng vội đốt cháy giai đoạn; rà soát kỹ từng chi tiết trước khi chốt việc."],

        // === 14. TUẦN & TRIỆT (DẤU ẤN CUNG) ===
        tuan: ["Tuần", "hoa", "trung", "Không Vong", "Tuần Trung Không Vong — ảnh hưởng mạnh suốt đời, nhất là hậu vận", "Làm giảm bớt sức mạnh chính tinh miếu vượng nhưng lại hóa giải hiệu quả hung tinh, sát tinh và làm sáng cung Vô Chính Diệu."],
        triet: ["Triệt", "kim", "trung", "Không Vong", "Triệt Lộ Không Vong — cản phá mạnh tiền vận (trước 30 tuổi), hậu vận giảm dần", "Tạo nhiều thử thách rèn giũa giai đoạn đầu đời, đặc biệt giảm uy lực sát tinh; từ trung niên trở đi đường đi thông thoáng dần."],
    };

    const STARS = {};
    Object.entries(RAW_STARS).forEach(([id, tuple]) => {
        STARS[id] = {
            id,
            name: tuple[0],
            element: tuple[1],
            category: tuple[2],
            group: tuple[3],
            short: tuple[4],
            desc: tuple[5],
        };
    });

    window.TuViData = {
        BRIGHTNESS_LABELS,
        ELEMENT_META,
        CUC_META,
        PALACES_META,
        THAN_CU_NOTES,
        STAR_BRIGHTNESS,
        STARS,
    };
})();