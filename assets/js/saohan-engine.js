// assets/js/saohan-engine.js
// Lõi tính Sao Hạn Gia Đình dùng chung cho saohan.html và profile.html:
// - Chuẩn hóa đầu vào: Năm sinh Âm lịch (VD: 1986) HOẶC Ngày sinh Dương lịch (VD: 20/01/1987 -> tự đổi sang Năm Âm 1986)
// - Tính Tuổi mụ, Cửu Diệu (9 Sao Nam/Nữ), Bát Hạn (8 Niên Hạn chuẩn Ngọc Hạp Thông Thư), Tam Tai, Kim Lâu, Hoang Ốc
// - Đồng bộ trực tiếp với tài khoản & danh sách người thân (feng_shui_user_session)
// - Xuất file Word (.doc), in/lưu PDF chuẩn bảng A4 và sao chép văn bản
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";

    const FAMILY_STORAGE_KEY = "feng_shui_family_members";

    const STEMS = ["Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ"];
    const BRANCHES = ["Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi"];

    // 9 Sao Cửu Diệu (key theo chỉ số chuẩn)
    const STARS_DATA = {
        lahau: {
            id: "lahau",
            name: "La Hầu",
            element: "metal",
            elementVn: "Kim",
            level: "bad",
            levelLabel: "Hung tinh",
            summary: "Chủ về khẩu thiệt, thị phi, giấy tờ pháp lý, tâm lý dễ phiền muộn và sức khỏe tai mắt, huyết áp.",
            badMonths: "Tháng 1, Tháng 7 Âm lịch",
            goodMonths: "Các tháng cuối năm dịu dần",
            ritual: {
                lunarDay: "Mùng 8 Âm lịch hàng tháng (hoặc lễ đầu năm)",
                time: "21:00 – 23:00 (Giờ Hợi)",
                direction: "Chính Bắc",
                lamps: "9 ngọn đèn / nến",
                tabletColor: "Giấy vàng",
                title: "Thiên Cung Thần Thủ La Hầu Tinh Quân",
            },
            advice: "Giữ lời ăn tiếng nói hòa nhã, đọc kỹ hợp đồng/giấy tờ trước khi ký, hạn chế tranh chấp và chú ý nghỉ ngơi cho mắt, huyết áp.",
        },
        thotu: {
            id: "thotu",
            name: "Thổ Tú",
            element: "earth",
            elementVn: "Thổ",
            level: "neutral",
            levelLabel: "Trung tinh",
            summary: "Sao trung bình, thiên về thử thách tâm lý, dễ gặp tiểu nhân nói xấu hoặc trở ngại nhỏ khi đi xa.",
            badMonths: "Tháng 4, Tháng 8 Âm lịch",
            goodMonths: "Ổn định các tháng còn lại",
            ritual: {
                lunarDay: "Ngày 19 Âm lịch hàng tháng",
                time: "19:00 – 21:00 (Giờ Tuất)",
                direction: "Chính Tây",
                lamps: "5 ngọn đèn / nến",
                tabletColor: "Giấy vàng",
                title: "Trung Ương Mậu Kỷ Thổ Đức Tinh Quân",
            },
            advice: "Làm việc chắc chắn, minh bạch trong giao tiếp gia đình và đồng nghiệp; giữ tinh thần vững vàng, tránh tin lời đồn đoán.",
        },
        thuydieu: {
            id: "thuydieu",
            name: "Thủy Diệu",
            element: "water",
            elementVn: "Thủy",
            level: "good",
            levelLabel: "Phúc lộc tinh",
            summary:
                "Chủ về tài lộc, hỷ sự và thuận lợi khi mở rộng giao thương, đi xa; tuy nhiên cần giữ lời nói ở tháng kỵ.",
            badMonths: "Tháng 4, Tháng 8 Âm lịch",
            goodMonths: "Tháng 1, 2, 5, 9, 10 Âm lịch",
            ritual: {
                lunarDay: "Ngày 21 Âm lịch hàng tháng",
                time: "19:00 – 21:00 (Giờ Tuất)",
                direction: "Chính Bắc",
                lamps: "7 ngọn đèn / nến",
                tabletColor: "Giấy đen / xanh sẫm",
                title: "Bắc Phương Nhâm Quý Thủy Đức Tinh Quân",
            },
            advice: "Tận dụng cơ hội tài chính và kết nối đối tác mới; tránh đi lại vùng sông nước nguy hiểm và giữ bình tĩnh giao tiếp vào tháng 4, tháng 8 Âm lịch.",
        },
        thaibach: {
            id: "thaibach",
            name: "Thái Bạch",
            element: "metal",
            elementVn: "Kim",
            level: "bad",
            levelLabel: "Hung tinh",
            summary:
                "Chủ về hao tán tài sản, chi phí phát sinh bất ngờ và dễ bị tiểu nhân gây cản trở trong công việc kinh doanh.",
            badMonths: "Tháng 2, Tháng 5, Tháng 8 Âm lịch",
            goodMonths: "Cuối năm nhẹ hơn nếu quản lý tài chính chặt",
            ritual: {
                lunarDay: "Ngày 15 (Rằm) Âm lịch hàng tháng",
                time: "18:00 – 20:00 (Giờ Dậu / Tuất)",
                direction: "Chính Tây",
                lamps: "8 ngọn đèn / nến",
                tabletColor: "Giấy trắng",
                title: "Tây Phương Canh Tân Kim Đức Tinh Quân",
            },
            advice: "Siết chặt kỷ luật chi tiêu, tránh đầu tư lướt sóng hoặc cho vay thiếu bảo đảm; giữ giấy tờ thuế, sổ sách rõ ràng để tránh hao hụt.",
        },
        thaiduong: {
            id: "thaiduong",
            name: "Thái Dương",
            element: "fire",
            elementVn: "Hỏa",
            level: "good",
            levelLabel: "Đại cát tinh",
            summary:
                "Cát tinh sáng nhất về công danh, thăng tiến, làm ăn phát đạt và gặp quý nhân nâng đỡ (đặc biệt vượng với nam mạng).",
            badMonths: "Không có tháng đại kỵ (nữ mạng lưu ý sức khỏe)",
            goodMonths: "Tháng 6, Tháng 10 Âm lịch",
            ritual: {
                lunarDay: "Ngày 27 Âm lịch hàng tháng",
                time: "21:00 – 23:00 (hoặc 11:00 – 13:00)",
                direction: "Chính Đông",
                lamps: "12 ngọn đèn / nến",
                tabletColor: "Giấy vàng",
                title: "Nhật Cung Thái Dương Thiên Tử Tinh Quân",
            },
            advice: "Mạnh dạn triển khai kế hoạch lớn, mở rộng sự nghiệp hoặc học nâng cao; nhớ giữ nhịp sinh hoạt điều độ để tránh quá tải sức khỏe.",
        },
        vanhan: {
            id: "vanhan",
            name: "Vân Hán",
            element: "fire",
            elementVn: "Hỏa",
            level: "neutral",
            levelLabel: "Trung tinh",
            summary:
                "Công việc và tài chính ở mức bình ổn, nhưng dễ sinh nóng nảy, tranh cãi hoặc thương tật nhỏ về tay chân.",
            badMonths: "Tháng 2, Tháng 8 Âm lịch",
            goodMonths: "Các tháng còn lại bình hòa",
            ritual: {
                lunarDay: "Ngày 29 Âm lịch hàng tháng",
                time: "21:00 – 23:00 (Giờ Hợi)",
                direction: "Chính Nam",
                lamps: "15 ngọn đèn / nến",
                tabletColor: "Giấy đỏ / hồng",
                title: "Nam Phương Bính Đinh Hỏa Đức Tinh Quân",
            },
            advice: "Kiềm chế cảm xúc nóng vội, giữ hòa khí trong nhà; cẩn trọng củi lửa, xe cộ và nữ mạng đang thai sản cần khám định kỳ đầy đủ.",
        },
        kedo: {
            id: "kedo",
            name: "Kế Đô",
            element: "earth",
            elementVn: "Thổ",
            level: "bad",
            levelLabel: "Hung tinh",
            summary:
                "Chủ về tâm trạng bất an, thị phi âm ỉ và hao tốn tài chính (ảnh hưởng rõ hơn với nữ mạng; đi công tác/làm xa lại dễ có lộc).",
            badMonths: "Tháng 3, Tháng 9 Âm lịch",
            goodMonths: "Cuối năm chuyển tốt nếu biết tiết chế",
            ritual: {
                lunarDay: "Ngày 18 Âm lịch hàng tháng",
                time: "13:00 – 15:00 (hoặc 21:00 – 23:00)",
                direction: "Chính Tây",
                lamps: "20 ngọn đèn / nến",
                tabletColor: "Giấy vàng",
                title: "Thiên Vĩ Cung Phân Kế Đô Tinh Quân",
            },
            advice: "Ưu tiên ổn định nội tâm, không nên tin người quá sớm hay tham gia chuyện thị phi; dành thời gian chăm sóc sức khỏe tinh thần và gia đình.",
        },
        thaiam: {
            id: "thaiam",
            name: "Thái Âm",
            element: "water",
            elementVn: "Thủy",
            level: "good",
            levelLabel: "Cát tinh",
            summary:
                "Chủ về danh lợi, bất động sản, điền trạch và quý nhân trợ lực (rất cát lợi cho nữ mạng; nam mạng cũng thuận về tài chính).",
            badMonths: "Lưu ý sức khỏe vào Tháng 11 Âm lịch",
            goodMonths: "Tháng 9 Âm lịch (đại cát)",
            ritual: {
                lunarDay: "Ngày 26 Âm lịch hàng tháng",
                time: "19:00 – 21:00 (Giờ Tuất)",
                direction: "Chính Tây",
                lamps: "7 ngọn đèn / nến",
                tabletColor: "Giấy vàng",
                title: "Nguyệt Cung Thái Âm Hoàng Hậu Tinh Quân",
            },
            advice: "Thuận lợi để tích lũy tài sản, mua bán nhà đất hoặc xây dựng quan hệ hợp tác lâu dài; nữ mạng cuối năm chú ý giữ ấm, dưỡng sức.",
        },
        mocduc: {
            id: "mocduc",
            name: "Mộc Đức",
            element: "wood",
            elementVn: "Mộc",
            level: "good",
            levelLabel: "Đại cát tinh",
            summary: "Phúc tinh chủ về hôn sự, gia đạo hòa thuận, công danh êm ấm và gặp nhiều cơ hội tốt lành cả năm.",
            badMonths: "Hầu như bình an (lưu ý mắt và huyết áp)",
            goodMonths: "Tháng 10, Tháng 12 Âm lịch",
            ritual: {
                lunarDay: "Ngày 25 Âm lịch hàng tháng",
                time: "19:00 – 21:00 (Giờ Tuất)",
                direction: "Chính Đông",
                lamps: "20 ngọn đèn / nến",
                tabletColor: "Giấy xanh lá",
                title: "Đông Phương Giáp Ất Mộc Đức Tinh Quân",
            },
            advice: "Thuận lợi tiến hành việc hỷ, hợp tác làm ăn và gắn kết gia đình; nam giới lưu ý chăm sóc thị lực, nữ giới giữ nếp sinh hoạt điều độ.",
        },
    };

    // Chu kỳ 9 sao theo (tuổi mụ % 9): index 0 là dư 9 (0), 1..8 là dư 1..8
    const MALE_STAR_BY_MOD9 = [
        "mocduc", // 18, 27, 36, 45, 54... (mod 9 === 0)
        "lahau", // 10, 19, 28, 37, 46... (mod 9 === 1)
        "thotu", // 11, 20, 29, 38, 47... (mod 9 === 2)
        "thuydieu", // 12, 21, 30, 39, 48... (mod 9 === 3)
        "thaibach", // 13, 22, 31, 40, 49... (mod 9 === 4)
        "thaiduong", // 14, 23, 32, 41, 50... (mod 9 === 5)
        "vanhan", // 15, 24, 33, 42, 51... (mod 9 === 6)
        "kedo", // 16, 25, 34, 43, 52... (mod 9 === 7)
        "thaiam", // 17, 26, 35, 44, 53... (mod 9 === 8)
    ];

    const FEMALE_STAR_BY_MOD9 = [
        "thuydieu", // 18, 27, 36, 45, 54... (mod 9 === 0)
        "kedo", // 10, 19, 28, 37, 46... (mod 9 === 1)
        "vanhan", // 11, 20, 29, 38, 47... (mod 9 === 2)
        "mocduc", // 12, 21, 30, 39, 48... (mod 9 === 3)
        "thaiam", // 13, 22, 31, 40, 49... (mod 9 === 4)
        "thotu", // 14, 23, 32, 41, 50... (mod 9 === 5)
        "lahau", // 15, 24, 33, 42, 51... (mod 9 === 6)
        "thaiduong", // 16, 25, 34, 43, 52... (mod 9 === 7)
        "thaibach", // 17, 26, 35, 44, 53... (mod 9 === 8)
    ];

    // 8 Niên Hạn (Bát Hạn chuẩn Ngọc Hạp Thông Thư)
    const HANS_DATA = {
        huynh_tuyen: {
            id: "huynh_tuyen",
            name: "Huỳnh Tuyền",
            level: "bad",
            levelLabel: "Đại hạn sức khỏe",
            focus: "Sức khỏe & Đường thủy",
            summary:
                "Chủ về sức khỏe (đau đầu, chóng mặt, suy nhược), bất lợi khi mưu cầu đường sông nước hoặc đứng ra bảo lãnh cho người khác.",
            advice: "Khám sức khỏe định kỳ, tránh làm việc quá sức, hạn chế đứng tên bảo lãnh tài chính và cẩn trọng khi đi đường thủy.",
        },
        tam_kheo: {
            id: "tam_kheo",
            name: "Tam Kheo",
            level: "neutral",
            levelLabel: "Tiểu hạn tay chân",
            focus: "Xương khớp & Thị lực",
            summary:
                "Đề phòng nhức mỏi tay chân, xương khớp, chấn thương nhẹ khi vận động và tránh tranh cãi ở nơi đông người.",
            advice: "Khởi động kỹ khi tập luyện, bảo vệ mắt/xương khớp, tránh tụ tập xô bồ và giữ tâm thế điềm tĩnh.",
        },
        ngu_mo: {
            id: "ngu_mo",
            name: "Ngũ Mộ",
            level: "neutral",
            levelLabel: "Tiểu hạn tài sản",
            focus: "Tiền bạc & Hàng hóa",
            summary:
                "Chủ về hao tài nhỏ, dễ mua nhầm hàng hóa kém chất lượng, thiếu chứng từ hoặc mất mát đồ đạc nếu bất cẩn.",
            advice: "Kiểm tra kỹ nguồn gốc, hóa đơn khi mua sắm/nhập hàng; cẩn trọng quản lý ví tiền và đồ cá nhân.",
        },
        thien_tinh: {
            id: "thien_tinh",
            name: "Thiên Tinh",
            level: "bad",
            levelLabel: "Hạn thị phi & tiêu hóa",
            focus: "Ăn uống & Pháp lý",
            summary:
                "Dễ gặp rắc rối lời ăn tiếng nói, kiện tụng/giấy tờ và cần chú ý vệ sinh an toàn thực phẩm, té ngã trên cao.",
            advice: "Ăn chín uống sôi, cẩn thận khi leo trèo hoặc mang thai; giữ giấy tờ giao dịch rõ ràng, tránh tranh chấp.",
        },
        toan_tan: {
            id: "toan_tan",
            name: "Toán Tận",
            level: "bad",
            levelLabel: "Đại hạn tài sản & đi lại",
            focus: "Hao tài & An toàn giao thông",
            summary:
                "Dễ gặp sự cố hao tốn tiền của bất ngờ, va chạm khi di chuyển hoặc rủi ro khi mang theo nhiều tài sản giá trị.",
            advice: "Không mang quá nhiều tiền mặt/trang sức khi ra đường, tuân thủ an toàn giao thông và tránh hùn hạp mạo hiểm.",
        },
        thien_la: {
            id: "thien_la",
            name: "Thiên La",
            level: "neutral",
            levelLabel: "Hạn tinh thần & gia đạo",
            focus: "Tâm lý & Hòa khí",
            summary:
                "Dễ cảm thấy bế tắc tinh thần, lo âu vô cớ hoặc phát sinh hiểu lầm trong quan hệ vợ chồng, gia đình.",
            advice: "Chia sẻ cởi mở với người thân, tránh suy diễn hoặc ghen tuông; giữ giấc ngủ tốt và thư giãn tinh thần.",
        },
        dia_vong: {
            id: "dia_vong",
            name: "Địa Võng",
            level: "neutral",
            levelLabel: "Hạn thị phi & đi đêm",
            focus: "Giao tiếp & An ninh",
            summary:
                "Dễ vướng lời đồn, hiểu lầm, kế hoạch chậm nhịp; kỵ đi khuya một mình hoặc tin tưởng người lạ quá nhanh.",
            advice: "Minh bạch trong lời nói và công việc, hạn chế ra ngoài quá khuya và tránh mua bán hàng hóa không rõ nguồn gốc.",
        },
        diem_vuong: {
            id: "diem_vuong",
            name: "Diêm Vương",
            level: "bad",
            levelLabel: "Hạn sức khỏe & tin buồn",
            focus: "Sức khỏe & Thai sản",
            summary:
                "Chú trọng sức khỏe (nhất là phụ nữ mang thai hoặc người đang có bệnh nền), nhưng với người khỏe mạnh lại dễ gặp thuận lợi mưu sinh.",
            advice: "Không chủ quan khi có dấu hiệu bệnh, thăm khám kịp thời; phụ nữ mang thai cần theo dõi định kỳ cẩn thận.",
        },
    };

    // Ánh xạ 8 Niên Hạn theo công thức bấm đốt Ngọc Hạp Thông Thư:
    // idx = ((chục + đơn vị - 1) % 8 + 8) % 8
    const MALE_HAN_ORDER = [
        "huynh_tuyen", // 10, 18, 27, 36, 45, 54, 63, 72, 81, 89, 90, 98
        "tam_kheo", // 11, 19, 20, 28, 37, 46, 55, 64, 73, 82, 91, 99
        "ngu_mo", // 12, 21, 29, 30, 38, 47, 56, 65, 74, 83, 92
        "thien_tinh", // 13, 22, 31, 39, 40, 48, 57, 66, 75, 84, 93
        "toan_tan", // 14, 23, 32, 41, 49, 50, 58, 67, 76, 85, 94
        "thien_la", // 15, 24, 33, 42, 51, 59, 60, 68, 77, 86, 95
        "dia_vong", // 16, 25, 34, 43, 52, 61, 69, 70, 78, 87, 96
        "diem_vuong", // 17, 26, 35, 44, 53, 62, 71, 79, 80, 88, 97
    ];

    const FEMALE_HAN_ORDER = [
        "toan_tan",
        "thien_tinh",
        "ngu_mo",
        "tam_kheo",
        "huynh_tuyen",
        "diem_vuong",
        "dia_vong",
        "thien_la",
    ];

    // Nhóm Tam Tai theo Địa Chi (index của BRANCHES: 0=Thân, 1=Dậu, 2=Tuất, 3=Hợi, 4=Tý, 5=Sửu, 6=Dần, 7=Mão, 8=Thìn, 9=Tỵ, 10=Ngọ, 11=Mùi)
    const TAM_TAI_GROUPS = [
        { birth: [0, 4, 8], disaster: [6, 7, 8] }, // Thân - Tý - Thìn gặp Dần - Mão - Thìn
        { birth: [6, 10, 2], disaster: [0, 1, 2] }, // Dần - Ngọ - Tuất gặp Thân - Dậu - Tuất
        { birth: [9, 1, 5], disaster: [3, 4, 5] }, // Tỵ - Dậu - Sửu gặp Hợi - Tý - Sửu
        { birth: [3, 7, 11], disaster: [9, 10, 11] }, // Hợi - Mão - Mùi gặp Tỵ - Ngọ - Mùi
    ];

    const KIM_LAU_MAP = {
        1: "Kim Lâu Thân",
        3: "Kim Lâu Thê",
        6: "Kim Lâu Tử",
        8: "Kim Lâu Lục Súc",
    };

    const HOANG_OC_CUNG = [
        { name: "Nhất Cát", bad: false },
        { name: "Nhì Nghi", bad: false },
        { name: "Tam Địa Sát", bad: true },
        { name: "Tứ Tấn Tài", bad: false },
        { name: "Ngũ Thọ Tử", bad: true },
        { name: "Lục Hoang Ốc", bad: true },
    ];

    const getCanChiYear = (year) => {
        const y = Number(year);
        if (!Number.isFinite(y)) return "";
        const stem = STEMS[((y % 10) + 10) % 10];
        const branch = BRANCHES[((y % 12) + 12) % 12];
        return `${stem} ${branch}`;
    };

    const getBranchIndex = (year) => ((Number(year) % 12) + 12) % 12;

    // Quy đổi Ngày Dương lịch sang Năm Âm lịch qua lunar-engine.js / lunar-javascript đang tải trên trang
    const convertSolarDateToLunarYear = (day, month, year) => {
        try {
            if (window.LunarEngine && typeof window.LunarEngine.getFullDayInfo === "function") {
                const info = window.LunarEngine.getFullDayInfo(day, month, year);
                if (info && info.lunarYear) {
                    return {
                        lunarDay: info.lunarDay,
                        lunarMonth: info.lunarMonth,
                        lunarYear: info.lunarYear,
                    };
                }
            }
            if (window.Solar && typeof window.Solar.fromYmd === "function") {
                const lunar = window.Solar.fromYmd(year, month, day).getLunar();
                if (lunar && typeof lunar.getYear === "function") {
                    return {
                        lunarDay: lunar.getDay(),
                        lunarMonth: Math.abs(lunar.getMonth()),
                        lunarYear: lunar.getYear(),
                    };
                }
            }
        } catch (err) {
            console.warn("[SaoHanEngine] Lỗi quy đổi Âm lịch:", err);
        }
        return { lunarDay: day, lunarMonth: month, lunarYear: year };
    };

    // Phân tích chuỗi đầu vào linh hoạt: "1986" | "20/01/1987" | "1987-01-20"
    const parseBirthInput = (raw) => {
        const text = String(raw || "").trim();
        if (!text) return null;

        // Dạng chỉ nhập năm Âm lịch (4 chữ số)
        if (/^\d{4}$/.test(text)) {
            const yr = Number(text);
            if (yr < 1900 || yr > 2100) return null;
            return {
                mode: "lunarYear",
                lunarYear: yr,
                solarDateStr: "",
                displayBirth: `${yr} (${getCanChiYear(yr)})`,
                note: "Theo năm sinh Âm lịch",
            };
        }

        // Dạng dd/mm/yyyy hoặc dd-mm-yyyy
        let d = 0,
            m = 0,
            y = 0;
        const dmy = text.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
        const ymd = text.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);

        if (dmy) {
            d = Number(dmy[1]);
            m = Number(dmy[2]);
            y = Number(dmy[3]);
        } else if (ymd) {
            y = Number(ymd[1]);
            m = Number(ymd[2]);
            d = Number(ymd[3]);
        } else {
            return null;
        }

        if (y < 1900 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return null;

        const pad = (n) => String(n).padStart(2, "0");
        const lunar = convertSolarDateToLunarYear(d, m, y);
        const beforeTet = lunar.lunarYear < y;

        return {
            mode: "solarDate",
            solarDay: d,
            solarMonth: m,
            solarYear: y,
            solarDateStr: `${pad(d)}/${pad(m)}/${y}`,
            lunarDay: lunar.lunarDay,
            lunarMonth: lunar.lunarMonth,
            lunarYear: lunar.lunarYear,
            beforeTet,
            displayBirth: `${lunar.lunarYear} (${getCanChiYear(lunar.lunarYear)})`,
            note: beforeTet
                ? `DL ${pad(d)}/${pad(m)}/${y} (Sinh trước Tết → Âm lịch ${lunar.lunarYear})`
                : `DL ${pad(d)}/${pad(m)}/${y} → Âm lịch ${lunar.lunarYear}`,
        };
    };

    const normalizeGender = (g) => {
        const s = String(g || "")
            .trim()
            .toLowerCase();
        if (["female", "nu", "nữ", "f", "0"].includes(s)) return "female";
        return "male";
    };

    const checkTamTai = (lunarBirthYear, viewYear) => {
        const bIdx = getBranchIndex(lunarBirthYear);
        const vIdx = getBranchIndex(viewYear);
        const group = TAM_TAI_GROUPS.find((g) => g.birth.includes(bIdx));
        if (!group) return { has: false, label: "Không phạm", step: 0 };
        const pos = group.disaster.indexOf(vIdx);
        if (pos === -1) return { has: false, label: "Không phạm", step: 0 };
        return {
            has: true,
            step: pos + 1,
            label: `Tam Tai (Năm ${pos + 1}/3)`,
        };
    };

    const checkKimLau = (tuoiMu) => {
        if (tuoiMu < 10) return { has: false, label: "Không phạm" };
        const r = tuoiMu % 9;
        if (KIM_LAU_MAP[r]) return { has: true, label: KIM_LAU_MAP[r] };
        return { has: false, label: "Không phạm" };
    };

    const checkHoangOc = (tuoiMu) => {
        if (tuoiMu < 10) return { has: false, label: "Không phạm" };
        const digitSum = Math.floor(tuoiMu / 10) + (tuoiMu % 10);
        const cung = HOANG_OC_CUNG[(((digitSum - 1) % 6) + 6) % 6];
        return {
            has: cung.bad,
            label: cung.name,
        };
    };

    // Tính trọn bộ Sao Hạn cho 1 người trong năm viewYear
    const evaluatePerson = ({ id, name, birthInput, gender, source = "manual", relation = "" }, viewYear) => {
        const parsed =
            typeof birthInput === "object" && birthInput?.lunarYear ? birthInput : parseBirthInput(birthInput);
        if (!parsed) return null;

        const normGender = normalizeGender(gender);
        const tuoiMu = Number(viewYear) - parsed.lunarYear + 1;

        if (tuoiMu < 1) {
            return {
                id: id || `sh_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                name: String(name || "Chưa đặt tên").trim(),
                gender: normGender,
                genderLabel: normGender === "male" ? "Nam" : "Nữ",
                source,
                relation,
                birth: parsed,
                viewYear: Number(viewYear),
                tuoiMu,
                isUnderAge: true,
                isFutureBirth: true,
                star: null,
                han: null,
                tamTai: { has: false, label: "Chưa sinh" },
                kimLau: { has: false, label: "Chưa sinh" },
                hoangOc: { has: false, label: "Chưa sinh" },
            };
        }

        const isChild = tuoiMu < 10;
        const mod9 = tuoiMu % 9;
        const starKey = normGender === "male" ? MALE_STAR_BY_MOD9[mod9] : FEMALE_STAR_BY_MOD9[mod9];
        const star = isChild ? null : STARS_DATA[starKey];

        const digitSum = Math.floor(tuoiMu / 10) + (tuoiMu % 10);
        const hanIdx = (((digitSum - 1) % 8) + 8) % 8;
        const hanKey = normGender === "male" ? MALE_HAN_ORDER[hanIdx] : FEMALE_HAN_ORDER[hanIdx];
        const han = isChild ? null : HANS_DATA[hanKey];

        return {
            id: id || `sh_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            name: String(name || "Chưa đặt tên").trim(),
            gender: normGender,
            genderLabel: normGender === "male" ? "Nam" : "Nữ",
            source,
            relation,
            birth: parsed,
            viewYear: Number(viewYear),
            tuoiMu,
            isUnderAge: isChild,
            isFutureBirth: false,
            star,
            han,
            tamTai: checkTamTai(parsed.lunarYear, viewYear),
            kimLau: checkKimLau(tuoiMu),
            hoangOc: checkHoangOc(tuoiMu),
        };
    };

    // Đọc danh sách Bản thân + Người thân từ feng_shui_user_session (an toàn với nhiều tên trường phổ biến)
    const getProfileMembers = () => {
        try {
            const rawUser = localStorage.getItem(USER_STORAGE_KEY);
            const user = rawUser ? JSON.parse(rawUser) : null;
            const isLoggedIn = Boolean(user && typeof user === "object");
            const members = [];

            if (isLoggedIn && user.birthdate) {
                members.push({
                    id: "profile_self",
                    name: user.name || "Bản thân",
                    birthInput: user.birthdate,
                    gender: user.gender || "male",
                    source: "self",
                    relation: "Bản thân",
                });
            }

            let familyList = [];
            if (window.ReminderEngine && typeof window.ReminderEngine.getFamilyList === "function") {
                familyList = window.ReminderEngine.getFamilyList();
            } else {
                const rawFam = localStorage.getItem(FAMILY_STORAGE_KEY);
                const parsedFam = rawFam ? JSON.parse(rawFam) : [];
                familyList = Array.isArray(parsedFam) ? parsedFam : [];
            }

            if (isLoggedIn && Array.isArray(familyList)) {
                familyList.forEach((fm, idx) => {
                    if (!fm?.birthdate) return;
                    members.push({
                        id: `profile_fam_${fm.id || idx}`,
                        rawFamilyId: fm.id,
                        name: fm.name || `Người thân ${idx + 1}`,
                        birthInput: fm.birthdate,
                        gender: fm.gender || "female",
                        source: "family",
                        relation: fm.relation || "Người thân",
                    });
                });
            }

            return { isLoggedIn, user, members };
        } catch (err) {
            return { isLoggedIn: false, user: null, members: [] };
        }
    };

    // Lưu thêm 1 người từ trang Xem Sao Hạn ngược về danh sách Người thân (profile.html)
    const addMemberToProfileFamily = ({ name, parsedBirth, gender, relation = "Người thân" }) => {
        if (!parsedBirth) return false;
        try {
            const pad = (n) => String(n).padStart(2, "0");
            const isoDate =
                parsedBirth.mode === "solarDate"
                    ? `${parsedBirth.solarYear}-${pad(parsedBirth.solarMonth)}-${pad(parsedBirth.solarDay)}`
                    : `${parsedBirth.lunarYear}-06-15`; // Ước lượng giữa năm nếu user chỉ nhập năm Âm

            const raw = localStorage.getItem(FAMILY_STORAGE_KEY);
            const list = raw ? JSON.parse(raw) : [];
            const nextList = Array.isArray(list) ? list : [];

            nextList.unshift({
                id: String(Date.now()),
                name: String(name || "").trim(),
                relation,
                birthdate: isoDate,
                birthHourKey: "mao",
                gender: normalizeGender(gender),
            });

            localStorage.setItem(FAMILY_STORAGE_KEY, JSON.stringify(nextList));
            window.dispatchEvent(new Event("reminder-updated"));
            return true;
        } catch (err) {
            return false;
        }
    };

    // ==================== TIỆN ÍCH XUẤT BẢNG (COPY / WORD .DOC / IN PDF) ====================
    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const buildPlainTextTable = (rows, viewYear) => {
        const header = `BẢNG SAO HẠN GIA ĐÌNH NĂM ${viewYear} (${getCanChiYear(viewYear).toUpperCase()})\nNguồn: lichphongthuy.vn\n\n`;
        const lines = rows.map((r, i) => {
            const starName = r.isUnderAge ? "Dưới 10 tuổi (chưa tính)" : r.star?.name || "--";
            const elName = r.isUnderAge ? "--" : r.star?.elementVn || "--";
            const hanName = r.isUnderAge ? "--" : r.han?.name || "--";
            const extra = [
                r.tamTai?.has ? r.tamTai.label : "",
                r.kimLau?.has ? r.kimLau.label : "",
                r.hoangOc?.has ? r.hoangOc.label : "",
            ]
                .filter(Boolean)
                .join(", ");
            return `${i + 1}. ${r.name} | Sinh Âm: ${r.birth.displayBirth} | ${r.genderLabel} | ${r.tuoiMu} tuổi mụ | Sao: ${starName} (${elName}) | Hạn: ${hanName}${extra ? ` | Lưu ý: ${extra}` : ""}`;
        });
        return header + lines.join("\n");
    };

    const buildPrintableHtml = (rows, viewYear) => {
        const canChi = getCanChiYear(viewYear);
        const trs = rows
            .map((r, i) => {
                const starName = r.isUnderAge ? "Chưa tính (<10t)" : r.star?.name || "--";
                const elName = r.isUnderAge ? "--" : r.star?.elementVn || "--";
                const hanName = r.isUnderAge ? "--" : r.han?.name || "--";
                const ritualNote = r.star
                    ? `Cúng ngày ${r.star.ritual.lunarDay} (${r.star.ritual.lamps}, hướng ${r.star.ritual.direction})`
                    : "Bình an tuổi nhỏ";
                return `
                    <tr>
                        <td style="text-align:center;">${i + 1}</td>
                        <td><strong>${escapeHtml(r.name)}</strong>${r.relation ? `<br/><small style="color:#64748b;">${escapeHtml(r.relation)}</small>` : ""}</td>
                        <td>${escapeHtml(r.birth.displayBirth)}</td>
                        <td style="text-align:center;">${escapeHtml(r.genderLabel)}</td>
                        <td style="text-align:center;">${r.tuoiMu}</td>
                        <td><strong>${escapeHtml(starName)}</strong></td>
                        <td style="text-align:center;">${escapeHtml(elName)}</td>
                        <td>${escapeHtml(hanName)}</td>
                        <td style="font-size:12px;">${escapeHtml(ritualNote)}</td>
                    </tr>
                `;
            })
            .join("");

        return `<!doctype html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<title>Bảng Sao Hạn Năm ${viewYear} (${canChi}) - Lịch Phong Thủy</title>
<style>
    body { font-family: "Segoe UI", Arial, sans-serif; color: #0f172a; padding: 24px; line-height: 1.5; }
    h1 { margin: 0 0 6px; font-size: 22px; color: #b91c1c; }
    p.sub { margin: 0 0 18px; font-size: 13px; color: #475569; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { border: 1px solid #cbd5e1; padding: 8px 10px; vertical-align: top; }
    th { background: #f8fafc; font-weight: 700; text-align: left; }
    .foot { margin-top: 16px; font-size: 12px; color: #64748b; }
</style>
</head>
<body>
    <h1>Bảng Sao Hạn Gia Đình Năm ${viewYear} (${escapeHtml(canChi)})</h1>
    <p class="sub">Tính theo tuổi mụ Âm lịch (đã xử lý sinh trước Tết) — Lịch Phong Thủy (lichphongthuy.vn)</p>
    <table>
        <thead>
            <tr>
                <th>STT</th>
                <th>Họ và tên</th>
                <th>Năm sinh Âm</th>
                <th>Giới tính</th>
                <th>Tuổi mụ</th>
                <th>Sao chiếu mệnh</th>
                <th>Hành</th>
                <th>Niên hạn</th>
                <th>Ghi chú cúng sao</th>
            </tr>
        </thead>
        <tbody>${trs}</tbody>
    </table>
    <p class="foot">Ghi chú: Thông tin mang tính tham khảo văn hóa dân gian Á Đông; ưu tiên giữ tâm an, sinh hoạt điều độ và làm việc thiện lành.</p>
</body>
</html>`;
    };

    const exportWordDoc = (rows, viewYear) => {
        if (!rows?.length) return false;
        const html = buildPrintableHtml(rows, viewYear);
        const blob = new Blob(["\ufeff", html], { type: "application/msword;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `bang-sao-han-${viewYear}.doc`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        return true;
    };

    const exportPdfPrint = (rows, viewYear) => {
        if (!rows?.length) return false;
        const win = window.open("", "_blank", "width=960,height=720");
        if (!win) return false;
        win.document.open();
        win.document.write(buildPrintableHtml(rows, viewYear));
        win.document.close();
        win.focus();
        setTimeout(() => win.print(), 250);
        return true;
    };

    window.SaoHanEngine = {
        STARS_DATA,
        HANS_DATA,
        getCanChiYear,
        parseBirthInput,
        evaluatePerson,
        getProfileMembers,
        addMemberToProfileFamily,
        buildPlainTextTable,
        exportWordDoc,
        exportPdfPrint,
    };
})();
