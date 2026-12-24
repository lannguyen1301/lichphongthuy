// assets/js/week-calendar.js
// Chuyên trách Trang Lịch Tuần (week.html):
// - Dữ liệu động 100% từ window.LunarEngine (mặc định tuần chứa ngày hôm nay hoặc ?date=YYYY-MM-DD)
// - Tầng 1: Cột trái đồng bộ 2 hộp Giờ Hoàng Đạo / Hắc Đạo (highlight giờ hiện tại + nút ? & click chip mở Modal)
//           + Nút Modal Tiết khí & Trực + Giữ nguyên cụm Việc nên làm / Việc nên tránh
//           + Cột phải lưới 7 ngày tương tác Master-Detail, hỗ trợ phím mũi tên & tooltip xem đủ 6 giờ tốt
// - Tầng 2: Bộ lọc Chọn Ngày Vàng theo công việc + 3 ô Tổng kết Vận Khí Tuần (cá nhân hóa theo Profile nếu đã đăng nhập)
// - Tầng 3: Biểu đồ Nhịp Cát Khí 7 Ngày (Weekly Pulse Chart) đồng bộ click chọn ngày
// - Tầng 4: Sự kiện Lễ Việt Nam/Phật giáo/Rằm/Mùng 1/Giao Tiết Khí & Nhắc việc cá nhân trong tuần
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";
    const WEEK_TASKS_STORAGE_KEY = "feng_shui_week_tasks_v1";
    const MIN_YEAR = 1900;
    const MAX_YEAR = 2100;

    const WEEKDAY_VN = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
    const WEEKDAY_SHORT = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
    const CHI_NAMES = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

    const ELEMENT_VN = {
        metal: "Kim",
        wood: "Mộc",
        water: "Thủy",
        fire: "Hỏa",
        earth: "Thổ",
    };

    const ELEMENT_GENERATES = {
        wood: "fire",
        fire: "earth",
        earth: "metal",
        metal: "water",
        water: "wood",
    };

    const ELEMENT_CONQUERS = {
        wood: "earth",
        earth: "water",
        water: "fire",
        fire: "metal",
        metal: "wood",
    };

    const LUC_HOP_MAP = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];

    // Đồng bộ 100% với day-calendar.js để Lịch Tuần và Chi Tiết Ngày khớp hoàn toàn
    const TRUC_ACTIONS_MAP = {
        Kiến: {
            doList: ["Xuất hành", "Khai trương", "Giá thú", "Nhậm chức"],
            dontList: ["Động thổ", "Đào đất", "Mở kho"],
        },
        Trừ: {
            doList: ["Cầu an", "Giải trừ xấu", "Dọn dẹp", "Khám chữa bệnh"],
            dontList: ["Khai trương lớn", "Đi xa", "Ký kết"],
        },
        Mãn: {
            doList: ["Tế tự", "Cầu tài", "Khai trương", "Sửa kho"],
            dontList: ["Động thổ", "Kiện tụng", "Nhậm chức"],
        },
        Bình: {
            doList: ["Tu tạo", "Nhập trạch", "Cưới gả", "Giao dịch"],
            dontList: ["Đào kênh", "Chôn cất", "Thưa kiện"],
        },
        Định: {
            doList: ["Ký kết", "Thương lượng", "Cầu danh", "Nhập học"],
            dontList: ["Thưa kiện", "Xuất hành xa", "Động thổ"],
        },
        Chấp: {
            doList: ["Xây dựng", "Tu bổ", "Tuyển dụng", "Tế tự"],
            dontList: ["Xuất hành xa", "Mở kho", "Di chuyển"],
        },
        Phá: {
            doList: ["Dỡ bỏ cũ", "Chữa bệnh", "Dọn dẹp", "Giải hạn"],
            dontList: ["Khai trương", "Cưới hỏi", "Ký hợp đồng"],
        },
        Nguy: {
            doList: ["Cầu phúc", "Tế tự", "Tu dưỡng", "Nghỉ ngơi"],
            dontList: ["Khai trương", "Xuất hành xa", "Động thổ"],
        },
        Thành: {
            doList: ["Khai trương", "Nhập học", "Cưới gả", "Nhập trạch"],
            dontList: ["Kiện tụng", "Tranh chấp", "Đập phá"],
        },
        Thu: {
            doList: ["Thu hoạch", "Cất trữ", "Mua tài sản", "Cầu tài"],
            dontList: ["An táng", "Khởi công lớn", "Xuất tiền"],
        },
        Khai: {
            doList: ["Khai trương", "Động thổ", "Cưới hỏi", "Xuất hành"],
            dontList: ["An táng", "Chôn cất", "Kiện tụng"],
        },
        Bế: {
            doList: ["Cầu phúc", "Tế tự", "Sửa kho", "Lấp lỗ"],
            dontList: ["Khai trương", "Xuất hành", "Nhậm chức"],
        },
    };

    const HOUR_STARS_12 = [
        { name: "Thanh Long", isGood: true, note: "Cát tinh bậc nhất, rất tốt cho khởi sự, xuất hành, ký kết." },
        { name: "Minh Đường", isGood: true, note: "Quý nhân phù trợ, hợp gặp gỡ đối tác, bàn việc công danh." },
        { name: "Thiên Hình", isGood: false, note: "Dễ phát sinh tranh cãi, trở ngại; tránh kiện tụng, việc lớn." },
        { name: "Chu Tước", isGood: false, note: "Dễ gặp thị phi khẩu thiệt; nên giữ lời ăn tiếng nói cẩn trọng." },
        { name: "Kim Quỹ", isGood: true, note: "Vượng tài lộc và hôn nhân, hợp giao dịch, cầu tài, đính ước." },
        { name: "Bảo Quang", isGood: true, note: "Cát khí ôn hòa, thuận lợi cho học tập, chữa bệnh, việc gia đạo." },
        { name: "Bạch Hổ", isGood: false, note: "Sát khí mạnh, nên tránh động thổ, khởi công, đi xa mạo hiểm." },
        { name: "Ngọc Đường", isGood: true, note: "Cát tinh hanh thông, hợp khai trương, chuyển nhà, ký hợp đồng." },
        { name: "Thiên Lao", isGood: false, note: "Dễ bị ràng buộc, chậm tiến độ; chỉ hợp xử lý việc nội bộ." },
        { name: "Huyền Vũ", isGood: false, note: "Dễ hao tổn, thất thoát; cẩn trọng giấy tờ, tiền bạc khi giao dịch." },
        { name: "Tư Mệnh", isGood: true, note: "Khí vận ổn định, hợp làm việc vào buổi chiều tối, tổng kết." },
        { name: "Câu Trần", isGood: false, note: "Dễ chậm trễ, vướng mắc; nên ưu tiên nghỉ ngơi hoặc việc nhẹ." },
    ];

    const HOUR_BRANCH_RELATIONS = [
        { good: "Thìn, Thân, Sửu", clash: "Ngọ" },
        { good: "Tỵ, Dậu, Tý", clash: "Mùi" },
        { good: "Ngọ, Tuất, Hợi", clash: "Thân" },
        { good: "Mùi, Hợi, Tuất", clash: "Dậu" },
        { good: "Tý, Thân, Dậu", clash: "Tuất" },
        { good: "Sửu, Dậu, Thân", clash: "Hợi" },
        { good: "Dần, Tuất, Mùi", clash: "Tý" },
        { good: "Mão, Hợi, Ngọ", clash: "Sửu" },
        { good: "Tý, Thìn, Tỵ", clash: "Dần" },
        { good: "Sửu, Tỵ, Thìn", clash: "Mão" },
        { good: "Dần, Ngọ, Mão", clash: "Thìn" },
        { good: "Mão, Mùi, Dần", clash: "Tỵ" },
    ];

    const NHI_THAP_BAT_TU_GOOD = [
        true,
        false,
        false,
        true,
        false,
        true,
        true,
        true,
        false,
        false,
        false,
        false,
        true,
        true,
        false,
        true,
        true,
        false,
        true,
        false,
        true,
        true,
        false,
        false,
        false,
        true,
        false,
        true,
    ];

    const NHI_THAP_BAT_TU_NAMES = [
        "Giác",
        "Cang",
        "Đê",
        "Phòng",
        "Tâm",
        "Vĩ",
        "Cơ",
        "Đẩu",
        "Ngưu",
        "Nữ",
        "Hư",
        "Nguy",
        "Thất",
        "Bích",
        "Khuê",
        "Lâu",
        "Vị",
        "Mão",
        "Tất",
        "Chủy",
        "Sâm",
        "Tỉnh",
        "Quỷ",
        "Liễu",
        "Tinh",
        "Trương",
        "Dực",
        "Chẩn",
    ];

    const SOLAR_TERMS_24 = [
        {
            name: "Tiểu Hàn",
            icon: "term-winter-minor-cold.svg",
            animGroup: "sun",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Chớm lạnh — Khí trời bắt đầu rét đậm, chuẩn bị bước vào giai đoạn lạnh nhất cuối năm.",
            advice: "Nên giữ ấm cơ thể, bồi bổ dinh dưỡng và hoàn tất các kế hoạch cuối năm.",
            m1: 1,
            d1: 5,
            m2: 1,
            d2: 19,
        },
        {
            name: "Đại Hàn",
            icon: "term-winter-major-cold.svg",
            animGroup: "sun",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Rét cực điểm — Tiết khí cuối cùng của năm âm lịch, hàn khí đạt đỉnh trước khi mầm xuân trỗi dậy.",
            advice: "Thích hợp tổng kết năm cũ, dọn dẹp nhà cửa đón Tết và giữ ấm vùng cổ, bàn chân.",
            m1: 1,
            d1: 20,
            m2: 2,
            d2: 3,
        },
        {
            name: "Lập Xuân",
            icon: "term-spring.svg",
            animGroup: "sprout",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Khởi đầu mùa xuân — Dương khí bừng dậy, cây cối đâm chồi nảy lộc, vạn vật sinh sôi.",
            advice: "Đại cát cho việc lập kế hoạch năm mới, xuất hành đầu xuân, trồng cây và mở rộng giao kết.",
            m1: 2,
            d1: 4,
            m2: 2,
            d2: 18,
        },
        {
            name: "Vũ Thủy",
            icon: "term-rain.svg",
            animGroup: "rain",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Mưa xuân — Hơi ẩm tăng dần, những cơn mưa phùn ấm áp tưới tắm cho mùa màng tươi tốt.",
            advice: "Thuận lợi cho việc gieo trồng, học tập, bồi đắp tri thức và chăm sóc sức khỏe gan mật.",
            m1: 2,
            d1: 19,
            m2: 3,
            d2: 4,
        },
        {
            name: "Kinh Trập",
            icon: "term-thunder.svg",
            animGroup: "thunder",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Sấm xuân thức tỉnh — Tiếng sấm đầu mùa vang lên đánh thức vạn vật sau kỳ ngủ đông.",
            advice: "Thời điểm rất tốt để bứt phá, triển khai dự án mới và hành động quyết đoán.",
            m1: 3,
            d1: 5,
            m2: 3,
            d2: 20,
        },
        {
            name: "Xuân Phân",
            icon: "term-spring-equinox.svg",
            animGroup: "snow",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Giữa xuân cân bằng — Ngày và đêm dài bằng nhau, âm dương điều hòa, tiết trời ôn ấm.",
            advice: "Rất tốt cho việc hòa giải, ký kết hợp tác đôi bên cùng có lợi và cân bằng nhịp sống.",
            m1: 3,
            d1: 21,
            m2: 4,
            d2: 4,
        },
        {
            name: "Thanh Minh",
            icon: "term-spring-clear.svg",
            animGroup: "sprout",
            season: "Mùa Xuân • Hành Mộc",
            meaning:
                "Trời trong sáng — Khí trời quang đãng, mát mẻ, gắn liền với truyền thống tảo mộ, hướng về cội nguồn.",
            advice: "Hợp đi tảo mộ, tri ân tổ tiên, du xuân ngoài trời và khởi sự việc thiện lành.",
            m1: 4,
            d1: 5,
            m2: 4,
            d2: 19,
        },
        {
            name: "Cốc Vũ",
            icon: "term-grain-rain.svg",
            animGroup: "rain",
            season: "Cuối Xuân • Hành Mộc",
            meaning: "Mưa rào nuôi ngũ cốc — Lượng mưa dồi dào giúp lúa màu và cây trồng phát triển vượt bậc.",
            advice: "Thuận lợi cho việc tích lũy tài chính, đầu tư dài hạn và chăm sóc gia đình.",
            m1: 4,
            d1: 20,
            m2: 5,
            d2: 4,
        },
        {
            name: "Lập Hạ",
            icon: "term-summer-sun.svg",
            animGroup: "sun",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Bắt đầu mùa hạ — Nắng vàng rực rỡ, nhiệt độ tăng cao, vạn vật bước vào kỳ trưởng thành mạnh mẽ.",
            advice: "Hợp đẩy mạnh kinh doanh, quảng bá thương hiệu và giữ tâm thái bình hòa dưới nắng nóng.",
            m1: 5,
            d1: 5,
            m2: 5,
            d2: 20,
        },
        {
            name: "Tiểu Mãn",
            icon: "term-grain.svg",
            animGroup: "sprout",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Lúa trổ đòng chắc hạt — Hạt ngũ cốc bắt đầu căng mẩy, báo hiệu mùa màng sắp thu hoạch.",
            advice: "Nên kiên trì hoàn thiện các công việc đang dang dở để chuẩn bị gặt hái thành quả.",
            m1: 5,
            d1: 21,
            m2: 6,
            d2: 5,
        },
        {
            name: "Mang Chủng",
            icon: "term-grain-ear.svg",
            animGroup: "sprout",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Lúa chín có râu — Thời điểm thu hoạch vụ chiêm và gieo cấy vụ mùa nhộn nhịp.",
            advice: "Rất tốt cho việc thu hồi công nợ, chốt doanh số và tái đầu tư xoay vòng vốn.",
            m1: 6,
            d1: 6,
            m2: 6,
            d2: 20,
        },
        {
            name: "Hạ Chí",
            icon: "term-summer-solstice.svg",
            animGroup: "sun",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Đỉnh điểm mùa hạ — Ngày dài nhất trong năm, dương khí đạt cực thịnh.",
            advice: "Nên uống nhiều nước mát, nghỉ trưa hợp lý và tránh làm việc quá sức ngoài trời nắng gắt.",
            m1: 6,
            d1: 21,
            m2: 7,
            d2: 6,
        },
        {
            name: "Tiểu Thử",
            icon: "term-summer-minor-heat.svg",
            animGroup: "sun",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Nóng nhẹ — Khí trời oi bức bắt đầu lan tỏa kèm theo những cơn mưa dông mùa hạ.",
            advice: "Hợp làm việc nơi thoáng mát, kiểm soát cảm xúc và giữ gìn sức khỏe tim mạch.",
            m1: 7,
            d1: 7,
            m2: 7,
            d2: 22,
        },
        {
            name: "Đại Thử",
            icon: "term-summer-major-heat.svg",
            animGroup: "sun",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Nóng oi ả cực độ — Giai đoạn nhiệt độ cao nhất trong năm, năng lượng Hỏa vượng.",
            advice: "Thích hợp dưỡng tâm, ăn thực phẩm thanh nhiệt và cẩn trọng phòng chống cháy nổ.",
            m1: 7,
            d1: 23,
            m2: 8,
            d2: 6,
        },
        {
            name: "Lập Thu",
            icon: "term-autumn-wind.svg",
            animGroup: "wind",
            season: "Mùa Thu • Hành Kim",
            meaning: "Khởi đầu mùa thu — Gió heo may chớm về, bầu trời cao trong và dịu mát dần.",
            advice: "Thời điểm lý tưởng để hoạch định mục tiêu nửa cuối năm, khai trương và thu hoạch.",
            m1: 8,
            d1: 7,
            m2: 8,
            d2: 22,
        },
        {
            name: "Xử Thử",
            icon: "term-autumn-cool.svg",
            animGroup: "wind",
            season: "Mùa Thu • Hành Kim",
            meaning: "Dứt nắng nóng (Mưa ngâu) — Cái oi bức mùa hè chấm dứt, nhường chỗ cho tiết trời thu mát mẻ.",
            advice: "Rất tốt cho việc nghỉ ngơi phục hồi sức lực, gắn kết gia đình và sắp xếp lại công việc.",
            m1: 8,
            d1: 23,
            m2: 9,
            d2: 7,
        },
        {
            name: "Bạch Lộ",
            icon: "term-dew.svg",
            animGroup: "rain",
            season: "Mùa Thu • Hành Kim",
            meaning: "Sương trắng — Đêm về se lạnh khiến hơi nước ngưng tụ thành những giọt sương trắng trên lá.",
            advice: "Nên giữ ấm khi sáng sớm, thuận lợi cho việc học hành, thi cử và sáng tạo.",
            m1: 9,
            d1: 8,
            m2: 9,
            d2: 22,
        },
        {
            name: "Thu Phân",
            icon: "term-autumn-day-night.svg",
            animGroup: "snow",
            season: "Mùa Thu • Hành Kim",
            meaning: "Giữa thu cân bằng — Thời lượng ngày và đêm bằng nhau, tiết trời thu trong trẻo nhất trong năm.",
            advice: "Đại lợi cho việc hội họp, đoàn viên, ký kết giao ước và thưởng ngoạn mùa thu.",
            m1: 9,
            d1: 23,
            m2: 10,
            d2: 7,
        },
        {
            name: "Hàn Lộ",
            icon: "term-cold-dew.svg",
            animGroup: "rain",
            season: "Cuối Thu • Hành Kim",
            meaning: "Sương lạnh — Khí trời chuyển lạnh sâu hơn, sương đêm ngưng tụ dày và lạnh buốt trên cây cỏ.",
            advice: "Hợp thu vén tài sản, củng cố nội lực và chăm sóc hệ hô hấp khi giao mùa.",
            m1: 10,
            d1: 8,
            m2: 10,
            d2: 22,
        },
        {
            name: "Sương Giáng",
            icon: "term-frost.svg",
            animGroup: "rain",
            season: "Cuối Thu • Hành Kim",
            meaning: "Sương mù & Giá lạnh — Tiết khí cuối cùng của mùa thu trước khi bước sang mùa đông.",
            advice: "Nên hoàn tất các kế hoạch mùa thu, chuẩn bị tích trữ nguồn lực cho mùa đông.",
            m1: 10,
            d1: 23,
            m2: 11,
            d2: 6,
        },
        {
            name: "Lập Đông",
            icon: "term-winter-snow.svg",
            animGroup: "wind",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Bắt đầu mùa đông — Gió mùa đông bắc tràn về, vạn vật thu mình tích trữ năng lượng.",
            advice: "Rất tốt cho việc bồi bổ sức khỏe, cất trữ tài sản và sum họp gia đình ấm cúng.",
            m1: 11,
            d1: 7,
            m2: 11,
            d2: 21,
        },
        {
            name: "Tiểu Tuyết",
            icon: "term-winter-minor-snow.svg",
            animGroup: "snow",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Tuyết nhẹ / Rét đầu đông — Nhiệt độ giảm thấp, không khí khô lạnh rõ rệt.",
            advice: "Thích hợp nghiên cứu chuyên sâu, làm việc nội bộ và giữ ấm cơ thể.",
            m1: 11,
            d1: 22,
            m2: 12,
            d2: 6,
        },
        {
            name: "Đại Tuyết",
            icon: "term-winter-major-snow.svg",
            animGroup: "snow",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Tuyết dày / Rét đậm — Hàn khí bao phủ mạnh mẽ, đêm dài ngày ngắn.",
            advice: "Nên hạn chế đi xa mạo hiểm, ưu tiên củng cố tài chính và chăm sóc người thân.",
            m1: 12,
            d1: 7,
            m2: 12,
            d2: 21,
        },
        {
            name: "Đông Chí",
            icon: "term-winter-solstice.svg",
            animGroup: "snow",
            season: "Mùa Đông • Hành Thủy",
            meaning:
                "Giữa đông — Ngày ngắn nhất và đêm dài nhất trong năm; từ sau Đông Chí dương khí bắt đầu hồi sinh.",
            advice: "Thời điểm cát lành để cầu phúc, đoàn viên và chuẩn bị đón vận hội mới.",
            m1: 12,
            d1: 22,
            m2: 1,
            d2: 4,
        },
    ];

    const TASK_FILTER_META = {
        all: { label: "Tất cả 7 ngày", keywords: [] },
        good: { label: "Ngày Hoàng Đạo", keywords: [] },
        "khai-truong": { label: "Khai trương", keywords: ["khai trương", "nhậm chức"] },
        "ky-ket": { label: "Ký kết • Giao dịch", keywords: ["ký kết", "thương lượng", "giao dịch", "tuyển dụng"] },
        "xuat-hanh": { label: "Xuất hành", keywords: ["xuất hành", "di chuyển"] },
        "cuoi-hoi": { label: "Cưới hỏi", keywords: ["cưới", "giá thú", "đính hôn", "nhập trạch"] },
        "dong-tho": { label: "Động thổ • Xây dựng", keywords: ["động thổ", "xây dựng", "tu tạo", "tu bổ", "sửa kho"] },
        "cau-tai": {
            label: "Cầu tài • Cầu an",
            keywords: ["cầu tài", "cầu an", "cầu phúc", "tế tự", "thu hoạch", "mua tài sản"],
        },
    };

    let currentMonday = null;
    let activeIsoDate = "";
    let currentWeekDays = [];
    let activeTaskFilter = "all";
    let activeLegendFilter = "";
    let holidaysList = [];
    let holidaysLoaded = false;

    const pad = (n) => String(n).padStart(2, "0");

    const toIsoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val ?? "";
    };

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const toSlug = (str) =>
        String(str || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

    const getMondayOfWeek = (d) => {
        const res = new Date(d.getFullYear(), d.getMonth(), d.getDate());
        const day = res.getDay();
        const diff = day === 0 ? -6 : 1 - day;
        res.setDate(res.getDate() + diff);
        return res;
    };

    const getIsoWeekNumber = (d) => {
        const temp = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
        const dayNum = temp.getUTCDay() || 7;
        temp.setUTCDate(temp.getUTCDate() + 4 - dayNum);
        const yearStart = new Date(Date.UTC(temp.getUTCFullYear(), 0, 1));
        return Math.ceil(((temp - yearStart) / 86400000 + 1) / 7);
    };

    const parseDateFromUrl = () => {
        const raw = new URLSearchParams(window.location.search).get("date");
        if (!raw || !/^\d{4}-\d{2}-\d{2}$/.test(raw)) return null;
        const [y, m, d] = raw.split("-").map(Number);
        if (y < MIN_YEAR || y > MAX_YEAR || m < 1 || m > 12) return null;
        const maxD = new Date(y, m, 0).getDate();
        if (d < 1 || d > maxD) return null;
        return new Date(y, m - 1, d);
    };

    const syncDateToUrl = (isoStr, { clear = false } = {}) => {
        try {
            const url = new URL(window.location.href);
            if (clear) url.searchParams.delete("date");
            else url.searchParams.set("date", isoStr);
            window.history.replaceState(
                { date: url.searchParams.get("date") || "" },
                "",
                `${url.pathname}${url.search}${url.hash}`,
            );
        } catch (err) {
            // Bỏ qua nếu chạy trực tiếp file://
        }
    };

    const getSolarTermRangeInfo = (dd, mm, yy) => {
        if (window.SolarTermsShared?.getTermRangeForDate) {
            return window.SolarTermsShared.getTermRangeForDate(dd, mm, yy);
        }
        const code = mm * 100 + dd;
        for (const t of SOLAR_TERMS_24) {
            const c1 = t.m1 * 100 + t.d1;
            const c2 = t.m2 * 100 + t.d2;
            if (c1 <= c2) {
                if (code >= c1 && code <= c2) {
                    return { ...t, start: `${pad(t.d1)}/${pad(t.m1)}/${yy}`, end: `${pad(t.d2)}/${pad(t.m2)}/${yy}` };
                }
            } else if (code >= c1 || code <= c2) {
                const startYear = mm === 1 ? yy - 1 : yy;
                const endYear = mm === 12 ? yy + 1 : yy;
                return {
                    ...t,
                    start: `${pad(t.d1)}/${pad(t.m1)}/${startYear}`,
                    end: `${pad(t.d2)}/${pad(t.m2)}/${endYear}`,
                };
            }
        }
        return { ...SOLAR_TERMS_24[20], start: `07/11/${yy}`, end: `21/11/${yy}` };
    };

    // ==================== 1. ĐỌC PROFILE NGƯỜI DÙNG & LƯU NHẮC VIỆC ====================
    const getUserProfileMeta = () => {
        try {
            const raw = localStorage.getItem(USER_STORAGE_KEY);
            if (!raw) return null;
            const user = JSON.parse(raw);
            if (!user || typeof user !== "object") return null;

            const elementKey = ELEMENT_VN[user.element] ? user.element : "fire";
            let chiIdx = -1;
            let yearCanChi = "";

            if (user.birthdate && /^\d{4}-\d{2}-\d{2}$/.test(user.birthdate)) {
                const [by, bm, bd] = user.birthdate.split("-").map(Number);
                if (window.LunarEngine?.getFullDayInfo) {
                    const birthInfo = window.LunarEngine.getFullDayInfo(bd, bm, by);
                    chiIdx = birthInfo.yearChiIdx;
                    yearCanChi = birthInfo.yearCanChi || `Tuổi ${CHI_NAMES[chiIdx]}`;
                } else {
                    chiIdx = (((by + 8) % 12) + 12) % 12;
                    yearCanChi = `Tuổi ${CHI_NAMES[chiIdx]}`;
                }
            }

            const shortName = String(user.name || "Bạn")
                .trim()
                .split(/\s+/)
                .slice(-2)
                .join(" ");

            return {
                shortName,
                elementKey,
                elementName: ELEMENT_VN[elementKey],
                chiIdx,
                chiName: chiIdx >= 0 ? CHI_NAMES[chiIdx] : "",
                yearCanChi,
            };
        } catch (err) {
            return null;
        }
    };

    const loadWeekTasks = () => {
        try {
            const raw = localStorage.getItem(WEEK_TASKS_STORAGE_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (err) {
            return [];
        }
    };

    const saveWeekTasks = (tasks) => {
        try {
            localStorage.setItem(WEEK_TASKS_STORAGE_KEY, JSON.stringify(tasks));
        } catch (err) {
            // Bỏ qua nếu hết dung lượng localStorage
        }
    };

    // Nạp dữ liệu lễ Việt Nam & Phật giáo (giống day-calendar.js)
    const loadHolidaysData = async () => {
        if (holidaysLoaded) return holidaysList;
        const sources = ["./api/holidays/vietnam.json", "./api/holidays/buddhism.json"];
        const results = await Promise.all(
            sources.map((url) =>
                fetch(url)
                    .then((res) => (res.ok ? res.json() : []))
                    .catch(() => []),
            ),
        );
        holidaysList = results.flat().filter((item) => item && typeof item === "object");
        holidaysLoaded = true;
        return holidaysList;
    };

    const getHolidayItemsForDate = (dateObj, dayInfo, prevDayInfo) => {
        const sDay = dateObj.getDate();
        const sMonth = dateObj.getMonth() + 1;
        const weekday = dateObj.getDay();
        const nthOccurrence = Math.ceil(sDay / 7);
        const termSlug = toSlug(dayInfo.solarTerm);
        const prevTermSlug = prevDayInfo ? toSlug(prevDayInfo.solarTerm) : termSlug;

        const out = [];

        if (holidaysList.length) {
            holidaysList.forEach((item) => {
                const type = item.calendar_type;
                let matched = false;

                if (type === "solar") {
                    matched = Number(item.month) === sMonth && Number(item.day) === sDay;
                } else if (type === "lunar" && !dayInfo.lunarLeap) {
                    const lastDay = dayInfo.isFullMonth ? 30 : 29;
                    if (item.rule?.type === "last_day_of_lunar_year") {
                        matched = dayInfo.lunarMonth === 12 && dayInfo.lunarDay === lastDay;
                    } else if (item.rule?.type === "last_day_of_lunar_month") {
                        matched = dayInfo.lunarMonth === Number(item.month) && dayInfo.lunarDay === lastDay;
                    } else {
                        matched = dayInfo.lunarMonth === Number(item.month) && dayInfo.lunarDay === Number(item.day);
                    }
                } else if (type === "nth_weekday" && item.rule) {
                    matched =
                        Number(item.month) === sMonth &&
                        weekday === Number(item.rule.weekday) &&
                        nthOccurrence === Number(item.rule.nth);
                } else if (type === "solar_term") {
                    if (item.rule?.slug) matched = termSlug === item.rule.slug && prevTermSlug !== item.rule.slug;
                    else matched = Number(item.month) === sMonth && Number(item.day) === sDay;
                }

                if (matched) {
                    const title = item.name?.vi || item.short_label;
                    if (title && !out.some((x) => x.title === title)) {
                        out.push({
                            title,
                            tag: type === "lunar" ? "Lễ Âm lịch" : type === "solar_term" ? "Tiết khí" : "Ngày lễ",
                        });
                    }
                }
            });
        }

        if (dayInfo.lunarDay === 1 && !out.some((x) => x.title.toLowerCase().includes("mùng 1"))) {
            out.push({
                title: `Mùng 1 Tháng ${dayInfo.lunarMonth}${dayInfo.lunarLeap ? " Nhuận" : ""} ÂL`,
                tag: "Sóc (Mùng 1)",
            });
        } else if (dayInfo.lunarDay === 15 && !out.some((x) => x.title.toLowerCase().includes("rằm"))) {
            out.push({
                title: `Ngày Rằm Tháng ${dayInfo.lunarMonth}${dayInfo.lunarLeap ? " Nhuận" : ""} ÂL`,
                tag: "Vọng (Rằm)",
            });
        }

        if (prevDayInfo && dayInfo.solarTerm !== prevDayInfo.solarTerm) {
            if (!out.some((x) => x.title.toLowerCase().includes(dayInfo.solarTerm.toLowerCase()))) {
                out.push({
                    title: `Chuyển Tiết ${dayInfo.solarTerm}`,
                    tag: "Giao tiết khí",
                });
            }
        }

        return out;
    };

    // ==================== 2. TÍNH TOÁN DỮ LIỆU 7 NGÀY TRONG TUẦN & ĐIỂM CÁT KHÍ ====================
    const computeDayScore = (info, userProfile) => {
        let score = info.fortuneStatus === "good" ? 74 : info.fortuneStatus === "bad" ? 44 : 60;

        const trucName = info.trucObj?.name || "";
        if (["Khai", "Thành", "Mãn", "Định"].includes(trucName)) score += 10;
        else if (["Kiến", "Trừ", "Bình", "Thu", "Chấp"].includes(trucName)) score += 4;
        else score -= 8;

        const mansionIdx = (((info.jd + 11) % 28) + 28) % 28;
        const mansionGood = NHI_THAP_BAT_TU_GOOD[mansionIdx] ?? true;
        const mansionName = NHI_THAP_BAT_TU_NAMES[mansionIdx] || "Giác";
        score += mansionGood ? 7 : -5;

        const personalNotes = [];
        if (userProfile) {
            const dEl = info.elementInfo?.key || "earth";
            const uEl = userProfile.elementKey;

            if (ELEMENT_GENERATES[dEl] === uEl) {
                score += 8;
                personalNotes.push(`Ngày ${ELEMENT_VN[dEl]} sinh mệnh ${userProfile.elementName}`);
            } else if (dEl === uEl) {
                score += 4;
                personalNotes.push(`Tương hợp mệnh ${userProfile.elementName}`);
            } else if (ELEMENT_CONQUERS[dEl] === uEl) {
                score -= 9;
                personalNotes.push(`Ngày ${ELEMENT_VN[dEl]} khắc mệnh ${userProfile.elementName}`);
            }

            if (userProfile.chiIdx >= 0) {
                const uChi = userProfile.chiIdx;
                const dChi = info.dayChiIdx;
                if ((uChi + 6) % 12 === dChi) {
                    score -= 13;
                    personalNotes.push(`Lục Xung tuổi ${userProfile.chiName}`);
                } else if (LUC_HOP_MAP[uChi] === dChi || (uChi !== dChi && (dChi - uChi + 12) % 4 === 0)) {
                    score += 7;
                    personalNotes.push(`Hợp tuổi ${userProfile.chiName}`);
                }
            }
        }

        return {
            score: Math.max(26, Math.min(98, score)),
            mansionName,
            mansionGood,
            personalNote: personalNotes.join(" • "),
        };
    };

    const buildWeekDaysModel = (mondayDate) => {
        const todayIso = toIsoDate(new Date());
        const userProfile = getUserProfileMeta();
        const result = [];

        for (let i = 0; i < 7; i++) {
            const d = new Date(mondayDate.getFullYear(), mondayDate.getMonth(), mondayDate.getDate() + i);
            const prevD = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
            const iso = toIsoDate(d);
            const info = window.LunarEngine.getFullDayInfo(d.getDate(), d.getMonth() + 1, d.getFullYear());
            const prevInfo = window.LunarEngine.getFullDayInfo(
                prevD.getDate(),
                prevD.getMonth() + 1,
                prevD.getFullYear(),
            );
            const actionSet = TRUC_ACTIONS_MAP[info.trucObj.name] || TRUC_ACTIONS_MAP["Bế"];
            const termRange = getSolarTermRangeInfo(d.getDate(), d.getMonth() + 1, d.getFullYear());
            const scoreObj = computeDayScore(info, userProfile);
            const events = getHolidayItemsForDate(d, info, prevInfo);

            const thanhLongStart = ((info.dayChiIdx % 6) * 2 + 8) % 12;
            const hoursDetailed = info.hours12.map((h) => {
                const starIdx = (h.index - thanhLongStart + 12) % 12;
                return {
                    ...h,
                    hourStar: HOUR_STARS_12[starIdx] || HOUR_STARS_12[0],
                    branchRel: HOUR_BRANCH_RELATIONS[h.index] || HOUR_BRANCH_RELATIONS[0],
                    shortLabel: `${h.vn} (${h.shortRange.match(/\(([^)]+)\)/)?.[1]?.replace("-", "–") || ""})`,
                };
            });

            const fortune = info.fortuneStatus === "good" ? "good" : info.fortuneStatus === "bad" ? "bad" : "normal";
            const fortuneLabel = fortune === "good" ? "Hoàng Đạo" : fortune === "bad" ? "Hắc Đạo" : "Ngày Bình Thường";

            result.push({
                index: i,
                dateObj: d,
                iso,
                isToday: iso === todayIso,
                isSunday: d.getDay() === 0,
                solarShort: `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`,
                solarCardTitle: `${WEEKDAY_VN[d.getDay()]}, ${d.getDate()}/${d.getMonth() + 1}`,
                weekday: WEEKDAY_VN[d.getDay()],
                weekdayShort: WEEKDAY_SHORT[d.getDay()],
                lunarShort: `${info.lunarDay}/${info.lunarMonth}${info.lunarLeap ? "N" : ""}`,
                info,
                termRange,
                fortune,
                fortuneLabel,
                doList: actionSet.doList,
                dontList: actionSet.dontList,
                hoursDetailed,
                goodHours: hoursDetailed.filter((h) => h.isGood),
                badHours: hoursDetailed.filter((h) => !h.isGood),
                score: scoreObj.score,
                mansionName: scoreObj.mansionName,
                mansionGood: scoreObj.mansionGood,
                personalNote: scoreObj.personalNote,
                events,
            });
        }

        return result;
    };

    const matchesTaskFilter = (dayModel, filterKey) => {
        if (!filterKey || filterKey === "all") return true;
        if (filterKey === "good") return dayModel.fortune === "good";

        const meta = TASK_FILTER_META[filterKey];
        if (!meta?.keywords?.length) return true;

        const doJoined = dayModel.doList.join(" ").toLowerCase();
        const dontJoined = dayModel.dontList.join(" ").toLowerCase();
        const hasInDo = meta.keywords.some((kw) => doJoined.includes(kw));
        const hasInDont = meta.keywords.some((kw) => dontJoined.includes(kw));

        return hasInDo && !hasInDont;
    };

    // ==================== 3. RENDER HEADER, CỘT TRÁI & CỘT PHẢI (TẦNG 1) ====================
    const renderWeekHeader = () => {
        const app = document.getElementById("week-cal-app");
        const mon = currentWeekDays[0];
        const sun = currentWeekDays[6];
        if (!app || !mon || !sun) return;

        const weekNum = getIsoWeekNumber(mon.dateObj);
        const startFull = `${pad(mon.dateObj.getDate())}/${pad(mon.dateObj.getMonth() + 1)}/${mon.dateObj.getFullYear()}`;
        const endFull = `${pad(sun.dateObj.getDate())}/${pad(sun.dateObj.getMonth() + 1)}/${sun.dateObj.getFullYear()}`;

        app.dataset.weekNumber = String(weekNum);
        app.dataset.weekStart = mon.iso;
        app.dataset.weekEnd = sun.iso;
        app.setAttribute("aria-label", `Lịch tuần phong thủy từ ngày ${startFull} đến ${endFull}`);

        setText("week-number-badge", `Tuần thứ ${weekNum} của năm ${mon.dateObj.getFullYear()}`);

        const lunarBadge = document.getElementById("week-lunar-badge");
        if (lunarBadge) {
            const m1 = mon.info.lunarMonth;
            const m2 = sun.info.lunarMonth;
            const y1 = mon.info.yearCanChi;
            const y2 = sun.info.yearCanChi;
            if (m1 === m2 && y1 === y2) {
                lunarBadge.innerHTML = `Tháng ${m1}${mon.info.lunarLeap ? " Nhuận" : ""} <abbr title="Âm lịch">ÂL</abbr> • Năm ${escapeHtml(y1)}`;
            } else if (y1 === y2) {
                lunarBadge.innerHTML = `Tháng ${m1} – ${m2} <abbr title="Âm lịch">ÂL</abbr> • Năm ${escapeHtml(y1)}`;
            } else {
                lunarBadge.innerHTML = `Tháng ${m1} (${escapeHtml(y1)}) – Tháng ${m2} (${escapeHtml(y2)})`;
            }
        }

        const startEl = document.getElementById("week-start-text");
        const endEl = document.getElementById("week-end-text");
        if (startEl) {
            startEl.textContent = startFull;
            startEl.setAttribute("datetime", mon.iso);
        }
        if (endEl) {
            endEl.textContent = endFull;
            endEl.setAttribute("datetime", sun.iso);
        }

        setText("week-range-short", `Thứ Hai, ${mon.solarShort} – Chủ Nhật, ${sun.solarShort}`);
        document.title = `Lịch Tuần ${weekNum} (${mon.solarShort} – ${sun.solarShort}/${sun.dateObj.getFullYear()}) - Lịch Phong Thủy`;
    };

    const syncTaskDayChips = (iso) => {
        if (!iso || !currentWeekDays.some((d) => d.iso === iso)) return;
        const hiddenInput = document.getElementById("week-task-day-select");
        if (hiddenInput) hiddenInput.value = iso;
        document.querySelectorAll("#week-task-day-chips .week-agenda__day-chip").forEach((chip) => {
            const isSel = chip.dataset.taskDay === iso;
            chip.classList.toggle("is-active", isSel);
            chip.setAttribute("aria-checked", String(isSel));
            chip.setAttribute("tabindex", isSel ? "0" : "-1");
        });
    };

    const renderHeroCard = (dayModel) => {
        if (!dayModel) return;
        const app = document.getElementById("week-cal-app");
        if (app) app.dataset.activeDate = dayModel.iso;

        const nowBranchIdx = window.LunarEngine.getBranchIndexFromHour(new Date().getHours());

        setText("hero-day-tag", dayModel.isToday ? "Hôm nay • Đang chọn" : `${dayModel.weekday} • Đang chọn`);
        setText("hero-day-fortune-text", dayModel.fortuneLabel);
        const fortuneEl = document.getElementById("hero-day-fortune");
        if (fortuneEl) fortuneEl.dataset.fortune = dayModel.fortune;

        const solarEl = document.getElementById("hero-solar-display");
        if (solarEl) {
            solarEl.textContent = dayModel.solarShort;
            solarEl.setAttribute("datetime", dayModel.iso);
        }
        setText("hero-weekday-display", dayModel.weekday);

        const lunarEl = document.getElementById("hero-lunar-display");
        if (lunarEl) {
            lunarEl.innerHTML = `Ngày ${escapeHtml(dayModel.lunarShort)} Âm lịch • <strong>${escapeHtml(dayModel.info.dayCanChi)}</strong> (${escapeHtml(dayModel.info.dayNapAm)})`;
        }

        setText("hero-term-val", dayModel.info.solarTerm);
        setText("hero-truc-val", dayModel.info.trucObj.name);
        setText(
            "hero-direction-line",
            `Tài Thần: ${dayModel.info.directions.tai} • Hỷ Thần: ${dayModel.info.directions.hy} • Xung tuổi: ${dayModel.info.ageHarmony.bad}`,
        );

        // Render 2 hộp Giờ Hoàng Đạo & Giờ Hắc Đạo kèm Bento Tooltip chi tiết đồng bộ 100% với day.html
        const goodGrid = document.getElementById("hero-good-hours-grid");
        const badGrid = document.getElementById("hero-bad-hours-grid");

        const renderHourChips = (list, isGood) =>
            list
                .map((h) => {
                    const isCur = dayModel.isToday && h.index === nowBranchIdx;
                    const daoLabel = isGood ? "Hoàng Đạo" : "Hắc Đạo";
                    const adviceLine = isGood
                        ? `Cát chung theo ngày (${h.hourStar.note}) Riêng tuổi ${h.branchRel.clash} (Lục Xung) nên thận trọng việc đại sự.`
                        : `Hung chung theo ngày (${h.hourStar.note}) Tuổi hợp (${h.branchRel.good}) vẫn có thể xử lý việc thường ngày nhẹ nhàng.`;

                    return `
                        <button
                            type="button"
                            class="week-cal__hour-chip ${isGood ? "week-cal__hour-chip--good" : "week-cal__hour-chip--bad"} ${isCur ? "is-current-hour" : ""} has-bento-tooltip"
                            data-week-modal="hour"
                            data-hour-idx="${h.index}"
                            aria-haspopup="dialog"
                            aria-label="Giờ ${escapeHtml(h.canchi)} (${escapeHtml(h.range)}), ${daoLabel} sao ${escapeHtml(h.hourStar.name)}, hợp tuổi ${escapeHtml(h.branchRel.good)}, xung tuổi ${escapeHtml(h.branchRel.clash)}"
                        >
                            <span>${escapeHtml(h.shortLabel)}</span>
                            <span class="bento-tooltip" role="tooltip">
                                <strong class="bento-tooltip__title">
                                    ✦ Giờ ${escapeHtml(h.canchi)} (${escapeHtml(h.range)})
                                </strong>
                                <span class="bento-tooltip__meta">
                                    <b>Sao ${escapeHtml(h.hourStar.name)}</b> (${daoLabel}) • ${escapeHtml(h.napAm)} • Cung ${escapeHtml(h.lucDieuName)}
                                </span>
                                <span class="bento-tooltip__desc">${escapeHtml(adviceLine)}</span>
                                <span class="bento-tooltip__ages">
                                    <span class="bento-tooltip__age bento-tooltip__age--good">Hợp tuổi: <b>${escapeHtml(h.branchRel.good)}</b></span>
                                    <span class="bento-tooltip__age bento-tooltip__age--bad">Xung tuổi: <b>${escapeHtml(h.branchRel.clash)}</b></span>
                                </span>
                                <span class="bento-tooltip__tag">Bấm xem luận giải canh giờ này &#8594;</span>
                            </span>
                        </button>
                    `;
                })
                .join("");

        if (goodGrid) goodGrid.innerHTML = renderHourChips(dayModel.goodHours, true);
        if (badGrid) badGrid.innerHTML = renderHourChips(dayModel.badHours, false);

        const doListEl = document.getElementById("hero-do-list");
        const dontListEl = document.getElementById("hero-dont-list");
        if (doListEl) {
            doListEl.innerHTML = dayModel.doList
                .map((item) => `<li class="fengshui-actions__chip">${escapeHtml(item)}</li>`)
                .join("");
        }
        if (dontListEl) {
            dontListEl.innerHTML = dayModel.dontList
                .map((item) => `<li class="fengshui-actions__chip">${escapeHtml(item)}</li>`)
                .join("");
        }

        const blocLink = document.getElementById("hero-detail-link");
        const dayLink = document.getElementById("hero-day-page-link");
        const zodiacImg = document.getElementById("hero-zodiac-img");
        if (blocLink) blocLink.href = `./index.html?date=${dayModel.iso}`;
        if (dayLink) dayLink.href = `./day.html?date=${dayModel.iso}`;
        if (zodiacImg) zodiacImg.src = `./assets/icons/zodiac/${dayModel.info.zodiacFile}.svg`;

        syncTaskDayChips(dayModel.iso);
    };

    const isMobileWeekSlide = () => window.matchMedia?.("(max-width: 767.98px)")?.matches ?? window.innerWidth < 768;

    const scrollWeekGridToIso = (isoStr, { instant = false } = {}) => {
        if (!isMobileWeekSlide()) return;
        const grid = document.getElementById("week-days-grid");
        const card = grid?.querySelector(`.week-cal__card[data-date="${isoStr}"]`);
        if (!grid || !card) return;
        const left = Math.max(0, card.offsetLeft - grid.offsetLeft);
        grid.scrollTo({ left, behavior: instant ? "auto" : "smooth" });
    };

    const renderMobileDayNav = () => {
        const navEl = document.getElementById("week-mobile-day-nav");
        if (!navEl) return;
        navEl.innerHTML = currentWeekDays
            .map((day) => {
                const isSel = day.iso === activeIsoDate;
                return `
                  <button
                      type="button"
                      role="tab"
                      aria-selected="${isSel}"
                      class="week-cal__mobile-pill ${day.isToday ? "is-today" : ""} ${isSel ? "is-active is-in-view" : ""}"
                      data-mobile-day="${day.iso}"
                      data-fortune="${day.fortune}"
                  >
                      <strong>${escapeHtml(day.weekdayShort)}</strong>
                      <small>${escapeHtml(pad(day.dateObj.getDate()))}</small>
                  </button>
              `;
            })
            .join("");
    };

    const renderSevenDayCards = () => {
        const grid = document.getElementById("week-days-grid");
        if (!grid) return;

        const allTasks = loadWeekTasks();
        const taskCountByDate = new Map();
        allTasks.forEach((t) => {
            if (!t.done) taskCountByDate.set(t.date, (taskCountByDate.get(t.date) || 0) + 1);
        });

        grid.innerHTML = currentWeekDays
            .map((day) => {
                const isSelected = day.iso === activeIsoDate;
                const statusTokens = [day.fortune];
                if (day.isToday) statusTokens.push("today");

                const hasPendingTasks = (taskCountByDate.get(day.iso) || 0) > 0;
                const noteDotHtml = hasPendingTasks
                    ? `<i class="week-cal__card-note-dot" title="Có ${taskCountByDate.get(day.iso)} nhắc việc trong ngày này" aria-hidden="true"></i>`
                    : "";

                const fortuneBadgeHtml =
                    day.fortune === "good"
                        ? `<span class="week-cal__badge week-cal__badge--good"><i class="week-cal__badge-dot week-cal__badge-dot--good" aria-hidden="true"></i><span>Hoàng Đạo</span></span>`
                        : day.fortune === "bad"
                          ? `<span class="week-cal__badge week-cal__badge--bad"><i class="week-cal__badge-dot week-cal__badge-dot--bad" aria-hidden="true"></i><span>Hắc Đạo</span></span>`
                          : "";

                const todayBadgeHtml = day.isToday
                    ? `<span class="week-cal__badge week-cal__badge--today"><i class="week-cal__badge-dot week-cal__badge-dot--today" aria-hidden="true"></i><span>Hôm Nay</span></span>`
                    : "";

                const firstEvent = day.events[0];
                const holidayBadgeHtml =
                    firstEvent && !day.isToday
                        ? `<span class="week-cal__badge week-cal__badge--holiday" title="${escapeHtml(firstEvent.title)}">${escapeHtml(firstEvent.title.length > 16 ? firstEvent.tag : firstEvent.title)}</span>`
                        : "";

                const goodHoursStr = day.goodHours.map((h) => h.shortLabel).join(", ");
                const badHoursStr = day.badHours.map((h) => h.shortLabel).join(", ");
                const doStr = day.doList.join(", ");
                const dontStr = day.dontList.join(", ");

                const hoursTooltipHtml = `
                    <span class="bento-tooltip" role="tooltip">
                        <strong class="bento-tooltip__title">✦ 12 Canh Giờ • ${escapeHtml(day.solarCardTitle)}</strong>
                        <span class="bento-tooltip__desc"><b>Hoàng Đạo:</b> ${escapeHtml(goodHoursStr)}</span>
                        <span class="bento-tooltip__desc"><b>Hắc Đạo:</b> ${escapeHtml(badHoursStr)}</span>
                        <span class="bento-tooltip__tag">Bấm thẻ để xem chi tiết bên trái &#8594;</span>
                    </span>
                `;

                const cardClasses = [
                    "week-cal__card",
                    "day-card",
                    day.isSunday ? "day-card--full-width" : "",
                    day.isToday ? "week-cal__card--today" : "",
                    isSelected ? "week-cal__card--active" : "",
                ]
                    .filter(Boolean)
                    .join(" ");

                if (day.isSunday) {
                    return `
                        <article
                            class="${cardClasses}"
                            role="button"
                            tabindex="${isSelected ? "0" : "-1"}"
                            ${isSelected ? 'aria-current="date"' : ""}
                            aria-controls="week-hero-card"
                            data-date="${day.iso}"
                            data-status="${statusTokens.join(" ")}"
                        >
                            <span class="week-cal__card-bg" aria-hidden="true">
                                <img src="./assets/icons/zodiac/${day.info.zodiacFile}.svg" alt="" class="week-cal__card-zodiac" />
                            </span>

                            <div class="day-card__col-left">
                                <div class="week-cal__card-head">
                                    <div class="week-cal__card-title-group">
                                        <strong class="week-cal__card-day week-cal__card-day--sun">
                                            <span>${escapeHtml(day.solarCardTitle)}</span>
                                            ${noteDotHtml}
                                        </strong>
                                        <span class="week-cal__card-sub">
                                            Ngày ${escapeHtml(day.lunarShort)} âm • ${escapeHtml(day.info.dayCanChi)} (${escapeHtml(day.info.dayNapAm)})
                                        </span>
                                    </div>
                                    <div class="week-cal__card-badges-wrap">
                                        ${todayBadgeHtml}
                                        ${fortuneBadgeHtml}
                                        ${holidayBadgeHtml}
                                    </div>
                                </div>

                                <div class="week-cal__card-section">
                                    <span class="week-cal__card-label">Giờ tốt (Hoàng Đạo)</span>
                                    <div class="week-cal__card-hours-wrap has-bento-tooltip">
                                        <p class="week-cal__card-hours">${escapeHtml(goodHoursStr)}</p>
                                        ${hoursTooltipHtml}
                                    </div>
                                </div>
                            </div>

                            <div class="day-card__col-right">
                                <div class="week-cal__card-meta">
                                    <div class="week-cal__card-meta-group">
                                        <span class="week-cal__card-meta-title">Nên làm</span>
                                        <p class="week-cal__card-do">${escapeHtml(doStr)}</p>
                                    </div>
                                    <div class="week-cal__card-meta-group">
                                        <span class="week-cal__card-meta-title">Nên tránh</span>
                                        <p class="week-cal__card-dont">${escapeHtml(dontStr)}</p>
                                    </div>
                                </div>
                            </div>
                        </article>
                    `;
                }

                return `
                    <article
                        class="${cardClasses}"
                        role="button"
                        tabindex="${isSelected ? "0" : "-1"}"
                        ${isSelected ? 'aria-current="date"' : ""}
                        aria-controls="week-hero-card"
                        data-date="${day.iso}"
                        data-status="${statusTokens.join(" ")}"
                    >
                        <span class="week-cal__card-bg" aria-hidden="true">
                            <img src="./assets/icons/zodiac/${day.info.zodiacFile}.svg" alt="" class="week-cal__card-zodiac" />
                        </span>

                        <div class="week-cal__card-head">
                            <div class="week-cal__card-title-group">
                                <strong class="week-cal__card-day">
                                    <span>${escapeHtml(day.solarCardTitle)}</span>
                                    ${noteDotHtml}
                                </strong>
                                <span class="week-cal__card-sub">
                                    Ngày ${escapeHtml(day.lunarShort)} âm • ${escapeHtml(day.info.dayCanChi)}
                                </span>
                            </div>
                            <div class="week-cal__card-badges-wrap">
                                ${todayBadgeHtml}
                                ${fortuneBadgeHtml}
                                ${holidayBadgeHtml}
                            </div>
                        </div>

                        <div class="week-cal__card-section">
                            <span class="week-cal__card-label">Giờ tốt</span>
                            <div class="week-cal__card-hours-wrap has-bento-tooltip">
                                <p class="week-cal__card-hours">${escapeHtml(goodHoursStr)}</p>
                                ${hoursTooltipHtml}
                            </div>
                        </div>

                        <div class="week-cal__card-meta">
                            <div class="week-cal__card-meta-group">
                                <span class="week-cal__card-meta-title">Nên làm</span>
                                <p class="week-cal__card-do">${escapeHtml(doStr)}</p>
                            </div>
                            <div class="week-cal__card-meta-group">
                                <span class="week-cal__card-meta-title">Nên tránh</span>
                                <p class="week-cal__card-dont">${escapeHtml(dontStr)}</p>
                            </div>
                        </div>
                    </article>
                `;
            })
            .join("");

        applyCardHighlights();
        renderMobileDayNav();
        requestAnimationFrame(() => scrollWeekGridToIso(activeIsoDate, { instant: true }));
    };

    const applyCardHighlights = () => {
        const cards = Array.from(document.querySelectorAll("#week-days-grid .week-cal__card"));
        const statusEl = document.getElementById("week-task-filter-status");
        const resetBtn = document.getElementById("week-task-reset-btn");

        if (activeLegendFilter) {
            cards.forEach((card) => {
                const tokens = (card.dataset.status || "").split(" ");
                const matched = tokens.includes(activeLegendFilter);
                card.classList.toggle("is-highlighted", matched);
                card.classList.toggle("is-dimmed", !matched);
            });
            return;
        }

        if (activeTaskFilter === "all") {
            cards.forEach((card) => card.classList.remove("is-highlighted", "is-dimmed"));
            if (resetBtn) resetBtn.hidden = true;
            if (statusEl) {
                statusEl.textContent =
                    "Bấm chọn một mục việc để tự động làm sáng các ngày phù hợp nhất trên lưới 7 ngày phía trên.";
            }
            return;
        }

        let matchedCount = 0;
        const matchedNames = [];
        cards.forEach((card) => {
            const dayModel = currentWeekDays.find((d) => d.iso === card.dataset.date);
            const matched = dayModel ? matchesTaskFilter(dayModel, activeTaskFilter) : false;
            card.classList.toggle("is-highlighted", matched);
            card.classList.toggle("is-dimmed", !matched);
            if (matched && dayModel) {
                matchedCount += 1;
                matchedNames.push(`${dayModel.weekdayShort} (${dayModel.solarShort})`);
            }
        });

        if (resetBtn) resetBtn.hidden = false;
        if (statusEl) {
            const label = TASK_FILTER_META[activeTaskFilter]?.label || "";
            statusEl.textContent =
                matchedCount > 0
                    ? `Tìm thấy ${matchedCount} ngày hợp "${label}": ${matchedNames.join(", ")}.`
                    : `Tuần này chưa có ngày thật sự tối ưu cho "${label}" — hãy thử xem tuần kế tiếp.`;
        }
    };

    // ==================== 4. RENDER TẦNG 2 (TỔNG KẾT TUẦN) & TẦNG 3 (BIỂU ĐỒ 7 NGÀY) ====================
    const renderTier2Summary = () => {
        const userProfile = getUserProfileMeta();
        const goodDays = currentWeekDays.filter((d) => d.fortune === "good");
        const badDays = currentWeekDays.filter((d) => d.fortune === "bad");
        const normalDays = currentWeekDays.filter((d) => d.fortune === "normal");

        setText("week-stat-ratio", `${goodDays.length} Hoàng Đạo • ${badDays.length} Hắc Đạo`);
        setText(
            "week-stat-breakdown",
            `${goodDays.length} ngày Hoàng Đạo, ${normalDays.length} ngày Bình Thường, ${badDays.length} ngày Hắc Đạo trong tuần.`,
        );

        const barGood = document.getElementById("week-bar-good");
        const barNormal = document.getElementById("week-bar-normal");
        const barBad = document.getElementById("week-bar-bad");
        if (barGood) barGood.style.width = `${(goodDays.length / 7) * 100}%`;
        if (barNormal) barNormal.style.width = `${(normalDays.length / 7) * 100}%`;
        if (barBad) barBad.style.width = `${(badDays.length / 7) * 100}%`;

        // Tìm Ngày Vượng Nhất Tuần
        const sortedByScore = [...currentWeekDays].sort((a, b) => b.score - a.score);
        const bestDay = sortedByScore[0];
        const bestBtn = document.getElementById("week-best-day-btn");

        if (bestDay && bestBtn) {
            bestBtn.dataset.jumpDate = bestDay.iso;
            setText(
                "week-best-eyebrow",
                userProfile ? `✦ Ngày vượng nhất cho ${userProfile.shortName}` : "✦ Ngày vượng khí nhất tuần",
            );
            setText("week-best-day-title", `${bestDay.weekday}, ${bestDay.solarShort} (${bestDay.score}%)`);
            const reasonParts = [
                bestDay.fortuneLabel,
                `Trực ${bestDay.info.trucObj.name}`,
                `Sao ${bestDay.mansionName}`,
            ];
            if (bestDay.personalNote) reasonParts.push(bestDay.personalNote);
            setText("week-best-day-reason", reasonParts.join(" • "));
        }

        // Lời khuyên nhịp khí & tiết lệnh tuần
        const termsInWeek = Array.from(new Set(currentWeekDays.map((d) => d.info.solarTerm)));
        if (termsInWeek.length > 1) {
            setText("week-advice-headline", `Giao tiết ${termsInWeek[0]} → ${termsInWeek[1]}`);
            setText(
                "week-advice-text",
                `Tuần chuyển giao tiết khí. Ưu tiên khởi sự việc lớn vào ${bestDay ? `${bestDay.weekday} (${bestDay.solarShort})` : "ngày Hoàng Đạo"} và giữ nhịp điều độ khi đổi tiết.`,
            );
        } else {
            const termInfo = currentWeekDays[0]?.termRange;
            setText("week-advice-headline", `Tiết ${termsInWeek[0] || "--"}`);
            setText(
                "week-advice-text",
                termInfo?.advice || "Nên sắp xếp việc quan trọng vào các ngày Hoàng Đạo và khung giờ cát lành.",
            );
        }
    };

    let pulseRafIds = [];
    let pulseObserver = null;

    const cancelPulseAnimations = () => {
        pulseRafIds.forEach((id) => cancelAnimationFrame(id));
        pulseRafIds = [];
    };

    const playPulseChartAnimation = () => {
        const pulseSection = document.querySelector(".week-pulse");
        const scoreEls = Array.from(document.querySelectorAll("#week-pulse-chart .week-pulse__score"));
        if (!pulseSection || !scoreEls.length) return;

        cancelPulseAnimations();

        const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
        if (prefersReduced) {
            pulseSection.classList.add("is-animated");
            scoreEls.forEach((el) => {
                el.textContent = `${Number(el.dataset.targetScore) || 0}%`;
            });
            return;
        }

        // Reset trạng thái rồi kích hoạt nhịp sóng cột T2 -> CN
        pulseSection.classList.remove("is-animated");
        void pulseSection.offsetWidth;
        pulseSection.classList.add("is-animated");

        const startOrigin = performance.now();
        const duration = 850;
        const stepDelay = 75;

        scoreEls.forEach((el, idx) => {
            const target = Number(el.dataset.targetScore) || 0;
            const myStart = startOrigin + idx * stepDelay;
            el.textContent = "0%";

            const tick = (now) => {
                if (now < myStart) {
                    pulseRafIds.push(requestAnimationFrame(tick));
                    return;
                }
                const elapsed = now - myStart;
                const progress = Math.min(1, elapsed / duration);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = `${Math.round(target * eased)}%`;

                if (progress < 1) {
                    pulseRafIds.push(requestAnimationFrame(tick));
                } else {
                    el.textContent = `${target}%`;
                }
            };

            pulseRafIds.push(requestAnimationFrame(tick));
        });
    };

    const renderTier3PulseChart = () => {
        const chartEl = document.getElementById("week-pulse-chart");
        const pulseSection = document.querySelector(".week-pulse");
        if (!chartEl) return;

        cancelPulseAnimations();
        pulseSection?.classList.remove("is-animated");

        const userProfile = getUserProfileMeta();
        setText(
            "week-pulse-mode-pill",
            userProfile ? `Cá nhân hóa • Mệnh ${userProfile.elementName}` : "Chế độ Tổng quan",
        );

        chartEl.innerHTML = currentWeekDays
            .map((day) => {
                const isActive = day.iso === activeIsoDate;
                const levelCls =
                    day.score >= 75
                        ? "week-pulse__fill--high"
                        : day.score >= 56
                          ? "week-pulse__fill--mid"
                          : "week-pulse__fill--low";

                return `
                    <button
                        type="button"
                        class="week-pulse__col ${isActive ? "is-active" : ""}"
                        data-pulse-date="${day.iso}"
                        aria-pressed="${isActive}"
                        title="${escapeHtml(day.solarCardTitle)} (${escapeHtml(day.info.dayCanChi)}) — Điểm cát khí ${day.score}% • ${escapeHtml(day.fortuneLabel)} • Trực ${escapeHtml(day.info.trucObj.name)}"
                    >
                        <span class="week-pulse__score" data-target-score="${day.score}">0%</span>
                        <span class="week-pulse__track" aria-hidden="true">
                            <span
                                class="week-pulse__fill ${levelCls}"
                                style="--pulse-target: ${day.score}%; --pulse-delay: ${day.index * 75}ms"
                            ></span>
                        </span>
                        <strong class="week-pulse__day">${escapeHtml(day.weekdayShort)} • ${escapeHtml(day.solarShort)}</strong>
                        <span class="week-pulse__meta">${escapeHtml(day.info.dayCanChi)}</span>
                    </button>
                `;
            })
            .join("");

        if (pulseObserver) {
            pulseObserver.disconnect();
            pulseObserver = null;
        }

        if (pulseSection && "IntersectionObserver" in window) {
            pulseObserver = new IntersectionObserver(
                (entries) => {
                    if (entries.some((entry) => entry.isIntersecting)) {
                        playPulseChartAnimation();
                        pulseObserver?.disconnect();
                        pulseObserver = null;
                    }
                },
                { threshold: 0.2 },
            );
            pulseObserver.observe(pulseSection);
        } else {
            playPulseChartAnimation();
        }
    };

    // ==================== 5. RENDER TẦNG 4 (SỰ KIỆN TUẦN & NHẮC VIỆC CÁ NHÂN) ====================
    const findNextUpcomingMilestone = (afterDateObj) => {
        for (let offset = 1; offset <= 32; offset++) {
            const d = new Date(afterDateObj.getFullYear(), afterDateObj.getMonth(), afterDateObj.getDate() + offset);
            const prevD = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
            const info = window.LunarEngine.getFullDayInfo(d.getDate(), d.getMonth() + 1, d.getFullYear());
            const prevInfo = window.LunarEngine.getFullDayInfo(
                prevD.getDate(),
                prevD.getMonth() + 1,
                prevD.getFullYear(),
            );
            const evs = getHolidayItemsForDate(d, info, prevInfo);
            if (evs.length) {
                return {
                    daysAway: offset,
                    dateStr: `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`,
                    lunarStr: `${info.lunarDay}/${info.lunarMonth} ÂL`,
                    title: evs[0].title,
                    tag: evs[0].tag,
                };
            }
        }
        return null;
    };

    const renderTier4Agenda = () => {
        // Cột trái: Sự kiện & Ngày lễ
        const eventsListEl = document.getElementById("week-events-list");
        const weekEvents = [];

        currentWeekDays.forEach((day) => {
            day.events.forEach((ev) => {
                weekEvents.push({
                    iso: day.iso,
                    solarShort: day.solarShort,
                    weekdayShort: day.weekdayShort,
                    lunarShort: day.lunarShort,
                    title: ev.title,
                    tag: ev.tag,
                });
            });
        });

        setText("week-events-count", `${weekEvents.length} mốc`);

        if (eventsListEl) {
            if (weekEvents.length) {
                eventsListEl.innerHTML = weekEvents
                    .map(
                        (ev) => `
                            <button type="button" class="week-agenda__event-item" data-jump-date="${ev.iso}">
                                <span class="week-agenda__event-left">
                                    <span class="week-agenda__event-date">
                                        <strong>${escapeHtml(ev.solarShort)}</strong>
                                        <span>${escapeHtml(ev.weekdayShort)}</span>
                                    </span>
                                    <span class="week-agenda__event-info">
                                        <strong>${escapeHtml(ev.title)}</strong>
                                        <span>Ngày ${escapeHtml(ev.lunarShort)} Âm lịch</span>
                                    </span>
                                </span>
                                <span class="week-agenda__event-tag">${escapeHtml(ev.tag)}</span>
                            </button>
                        `,
                    )
                    .join("");
            } else {
                const nextMilestone = findNextUpcomingMilestone(currentWeekDays[6].dateObj);
                eventsListEl.innerHTML = nextMilestone
                    ? `
                        <div class="week-agenda__event-item week-agenda__event-item--static">
                            <span class="week-agenda__event-left">
                                <span class="week-agenda__event-date">
                                    <strong>+${nextMilestone.daysAway}d</strong>
                                    <span>${escapeHtml(nextMilestone.dateStr)}</span>
                                </span>
                                <span class="week-agenda__event-info">
                                    <strong>Sắp tới: ${escapeHtml(nextMilestone.title)}</strong>
                                    <span>Tuần này không có ngày lễ lớn • Mốc kế tiếp rơi vào ${escapeHtml(nextMilestone.dateStr)} (${escapeHtml(nextMilestone.lunarStr)})</span>
                                </span>
                            </span>
                            <span class="week-agenda__event-tag">${escapeHtml(nextMilestone.tag)}</span>
                        </div>
                    `
                    : `<p class="week-agenda__empty">Tuần này chưa có ngày lễ hoặc mốc tiết khí đặc biệt.</p>`;
            }
        }

        // Cột phải: Dải 7 chip chọn ngày & danh sách nhắc việc trong tuần
        const chipsEl = document.getElementById("week-task-day-chips");
        if (chipsEl) {
            chipsEl.innerHTML = currentWeekDays
                .map((d) => {
                    const isSel = d.iso === activeIsoDate;
                    const cls = [
                        "week-agenda__day-chip",
                        d.isSunday ? "week-agenda__day-chip--sun" : "",
                        d.isToday ? "week-agenda__day-chip--today" : "",
                        isSel ? "is-active" : "",
                    ]
                        .filter(Boolean)
                        .join(" ");
                    return `
                      <button
                          type="button"
                          role="radio"
                          aria-checked="${isSel}"
                          tabindex="${isSel ? "0" : "-1"}"
                          class="${cls}"
                          data-task-day="${d.iso}"
                      >
                          <strong>${escapeHtml(d.weekdayShort)}</strong>
                          <small>${escapeHtml(d.solarShort)}</small>
                      </button>
                  `;
                })
                .join("");
        }
        syncTaskDayChips(activeIsoDate);

        renderWeekTasksList();
    };

    const renderWeekTasksList = () => {
        const listEl = document.getElementById("week-tasks-list");
        if (!listEl) return;

        const weekIsoSet = new Set(currentWeekDays.map((d) => d.iso));
        const dayLookup = new Map(currentWeekDays.map((d) => [d.iso, d]));
        const weekTasks = loadWeekTasks()
            .filter((t) => weekIsoSet.has(t.date))
            .sort((a, b) => a.date.localeCompare(b.date) || Number(a.done) - Number(b.done));

        setText("week-tasks-count", `${weekTasks.length} việc`);

        if (!weekTasks.length) {
            listEl.innerHTML = `<li class="week-agenda__empty">Chưa có ghi chú nào trong tuần này. Hãy thêm lịch hẹn ở khung phía trên để theo dõi cùng ngày tốt.</li>`;
            return;
        }

        listEl.innerHTML = weekTasks
            .map((t) => {
                const day = dayLookup.get(t.date);
                const dayMeta = day ? `${day.weekday}, ${day.solarShort} • ${day.fortuneLabel}` : t.date;
                return `
                    <li class="week-agenda__task-item ${t.done ? "is-done" : ""}">
                        <label class="week-agenda__task-check-wrap">
                            <input type="checkbox" data-task-toggle="${escapeHtml(t.id)}" ${t.done ? "checked" : ""} />
                            <span class="week-agenda__task-body">
                                <span class="week-agenda__task-text">${escapeHtml(t.text)}</span>
                                <span class="week-agenda__task-meta">${escapeHtml(dayMeta)}</span>
                            </span>
                        </label>
                        <button
                            type="button"
                            class="week-agenda__task-del"
                            data-task-del="${escapeHtml(t.id)}"
                            aria-label="Xóa ghi chú"
                            title="Xóa ghi chú này"
                        >
                            <i class="ui-ico ui-ico--close" aria-hidden="true"></i>
                        </button>
                    </li>
                `;
            })
            .join("");
    };

    // ==================== 6. MODAL GIẢI NGHĨA TIẾT KHÍ / TRỰC / GIỜ HOÀNG-HẮC ĐẠO ====================
    let lastFocusedBeforeWeekModal = null;

    const closeWeekModal = () => {
        const modal = document.getElementById("week-term-modal");
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.documentElement.classList.remove("is-week-modal-open");
        document.body.classList.remove("is-week-modal-open");
        if (lastFocusedBeforeWeekModal && typeof lastFocusedBeforeWeekModal.focus === "function") {
            lastFocusedBeforeWeekModal.focus();
            lastFocusedBeforeWeekModal = null;
        }
    };

    const openWeekModal = (modalType, hourIdx = -1) => {
        const modal = document.getElementById("week-term-modal");
        const dayModel = currentWeekDays.find((d) => d.iso === activeIsoDate);
        if (!modal || !dayModel) return;
        lastFocusedBeforeWeekModal = document.activeElement;

        const visualEl = document.getElementById("week-term-modal-visual");
        const pillsEl = document.getElementById("week-term-modal-pills");
        const seoLinkEl = document.getElementById("week-term-modal-seo-link");

        if (visualEl) {
            visualEl.classList.remove("is-zodiac-filtered");
            delete visualEl.dataset.termAnim;
            delete visualEl.dataset.modalKind;
        }

        if (modalType === "solarterm") {
            const term = dayModel.termRange;
            setText("week-term-modal-category", "Nhị Thập Tứ Tiết Khí");
            setText("week-term-modal-title", `Tiết ${term.name}`);
            setText("week-term-modal-desc-title", "Ý nghĩa khí tiết");
            setText("week-term-modal-desc", `Tiết ${term.name}: ${term.meaning}`);
            setText("week-term-modal-advice-title", "Lời khuyên dưỡng sinh & hành sự");
            setText("week-term-modal-advice", term.advice);
            setText("week-term-modal-seo-label", "Xem chi tiết ngày & tiết khí");
            if (seoLinkEl) seoLinkEl.href = `./day.html?date=${dayModel.iso}`;

            if (visualEl) {
                visualEl.classList.add("is-zodiac-filtered");
                visualEl.dataset.termAnim = term.animGroup || "wind";
                visualEl.innerHTML = `<img src="./assets/icons/weather/${term.icon}" alt="" /><strong>${escapeHtml(term.season)}</strong>`;
            }
            if (pillsEl) {
                pillsEl.innerHTML = `
                    <span class="day-term-modal__pill day-term-modal__pill--highlight">${escapeHtml(term.season)}</span>
                    <span class="day-term-modal__pill">Bắt đầu: ${escapeHtml(term.start)}</span>
                    <span class="day-term-modal__pill">Kết thúc: ${escapeHtml(term.end)}</span>
                `;
            }
        } else if (modalType === "truc") {
            const truc = dayModel.info.trucObj;
            setText("week-term-modal-category", "Thập Nhị Kiến Trừ (12 Trực)");
            setText("week-term-modal-title", `Trực ${truc.name} • Ngày ${dayModel.info.dayCanChi}`);
            setText("week-term-modal-desc-title", "Luận giải Trực trong ngày");
            setText("week-term-modal-desc", `Trực ${truc.name}: ${truc.desc}`);
            setText("week-term-modal-advice-title", "Việc nên làm & nên tránh");
            setText(
                "week-term-modal-advice",
                `Nên làm: ${dayModel.doList.join(", ")}. Nên tránh: ${dayModel.dontList.join(", ")}.`,
            );
            setText("week-term-modal-seo-label", "Mở trang Chi Tiết Ngày");
            if (seoLinkEl) seoLinkEl.href = `./day.html?date=${dayModel.iso}`;

            if (visualEl) {
                visualEl.classList.add("is-zodiac-filtered");
                visualEl.dataset.modalKind = "time";
                visualEl.innerHTML = `<img src="./assets/icons/zodiac/${dayModel.info.zodiacFile}.svg" alt="" /><strong>Trực ${escapeHtml(truc.name)}</strong>`;
            }
            if (pillsEl) {
                pillsEl.innerHTML = `
                    <span class="day-term-modal__pill day-term-modal__pill--highlight">${escapeHtml(truc.short)}</span>
                    <span class="day-term-modal__pill">${escapeHtml(dayModel.fortuneLabel)}</span>
                    <span class="day-term-modal__pill">Sao ${escapeHtml(dayModel.mansionName)} (${dayModel.mansionGood ? "Kiết" : "Hung"})</span>
                `;
            }
        } else if (modalType === "dao-good" || modalType === "dao-bad") {
            const isGood = modalType === "dao-good";
            const list = isGood ? dayModel.goodHours : dayModel.badHours;
            const iconPath = isGood ? "./assets/icons/fengshui/hoang-dao.svg" : "./assets/icons/fengshui/hac-dao.svg";

            setText("week-term-modal-category", "Khung Giờ Hoàng Đạo & Hắc Đạo");
            setText(
                "week-term-modal-title",
                isGood ? `6 Giờ Hoàng Đạo • ${dayModel.solarCardTitle}` : `6 Giờ Hắc Đạo • ${dayModel.solarCardTitle}`,
            );
            setText("week-term-modal-desc-title", "Ý nghĩa & Danh sách 6 canh giờ");
            setText(
                "week-term-modal-desc",
                (isGood
                    ? "Giờ Hoàng Đạo là 6 khung giờ có các cát tinh (Thanh Long, Minh Đường, Kim Quỹ, Bảo Quang, Ngọc Đường, Tư Mệnh) chiếu mệnh, thuận lợi để khởi sự việc quan trọng: "
                    : "Giờ Hắc Đạo là 6 khung giờ có hung tinh (Thiên Hình, Chu Tước, Bạch Hổ, Thiên Lao, Huyền Vũ, Câu Trần) trực chiếu, nên hạn chế khởi công lớn hoặc ký kết gấp: ") +
                    list.map((h) => `${h.canchi} (${h.shortLabel} – ${h.hourStar.name})`).join("; ") +
                    ".",
            );
            setText("week-term-modal-advice-title", "Cách vận dụng trong ngày");
            setText(
                "week-term-modal-advice",
                isGood
                    ? `Ưu tiên sắp xếp lịch ký kết, xuất hành (hướng Tài Thần ${dayModel.info.directions.tai}, Hỷ Thần ${dayModel.info.directions.hy}) vào một trong 6 khung giờ trên. Bạn có thể bấm trực tiếp vào từng chip giờ để xem chi tiết tuổi hợp – xung.`
                    : "Nếu bắt buộc phải làm việc vào giờ Hắc Đạo, hãy ưu tiên xử lý công việc quen thuộc, rà soát kỹ giấy tờ và tránh tranh luận nóng vội.",
            );
            setText("week-term-modal-seo-label", "Xem bảng 12 Canh Giờ đầy đủ");
            if (seoLinkEl) seoLinkEl.href = `./day.html?date=${dayModel.iso}`;

            if (visualEl) {
                visualEl.classList.add("is-zodiac-filtered");
                visualEl.innerHTML = `<img src="${iconPath}" alt="" /><strong>${isGood ? "6 Giờ Cát Lành" : "6 Giờ Thận Trọng"}</strong>`;
            }
            if (pillsEl) {
                pillsEl.innerHTML = `
                    <span class="day-term-modal__pill day-term-modal__pill--highlight">${isGood ? "Cát Tinh Hoàng Đạo" : "Hung Tinh Hắc Đạo"}</span>
                    <span class="day-term-modal__pill">Ngày ${escapeHtml(dayModel.info.dayCanChi)}</span>
                    <span class="day-term-modal__pill">${escapeHtml(dayModel.info.dayNapAm)}</span>
                `;
            }
        } else if (modalType === "hour" && hourIdx >= 0) {
            const h = dayModel.hoursDetailed[hourIdx];
            if (!h) return;

            setText("week-term-modal-category", "Luận Giải Canh Giờ Âm Lịch");
            setText("week-term-modal-title", `Giờ ${h.canchi} (${h.range})`);
            setText("week-term-modal-desc-title", "Thần sát & Lục Diệu canh giờ");
            setText(
                "week-term-modal-desc",
                `Giờ ${h.canchi} mang nạp âm ${h.napAm}, ứng với sao ${h.hourStar.name} (${h.isGood ? "Giờ Hoàng Đạo" : "Giờ Hắc Đạo"}) và cung ${h.lucDieuName}. ${h.hourStar.note}`,
            );
            setText("week-term-modal-advice-title", "Tuổi hợp – xung & Lời khuyên");
            setText(
                "week-term-modal-advice",
                `Hợp tuổi: ${h.branchRel.good} • Xung tuổi: ${h.branchRel.clash}. Cung ${h.lucDieuName}: ${h.lucDieuDesc}`,
            );
            setText("week-term-modal-seo-label", "Mở Đồng hồ theo canh giờ này");
            if (seoLinkEl) seoLinkEl.href = `./clock.html?branch=${h.key}`;

            if (visualEl) {
                visualEl.classList.add("is-zodiac-filtered");
                visualEl.dataset.modalKind = "time";
                visualEl.innerHTML = `<img src="./assets/icons/zodiac/${h.icon}" alt="" /><strong>Giờ ${escapeHtml(h.vn)}</strong>`;
            }
            if (pillsEl) {
                pillsEl.innerHTML = `
                    <span class="day-term-modal__pill day-term-modal__pill--highlight">Sao ${escapeHtml(h.hourStar.name)} • ${h.isGood ? "Hoàng Đạo" : "Hắc Đạo"}</span>
                    <span class="day-term-modal__pill">${escapeHtml(h.napAm)}</span>
                    <span class="day-term-modal__pill">${escapeHtml(h.lucDieuName)} (${h.energyScore}%)</span>
                `;
            }
        }

        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "week-term-modal" } }));
        modal.hidden = false;
        document.documentElement.classList.add("is-week-modal-open");
        document.body.classList.add("is-week-modal-open");
        document.getElementById("week-term-modal-close")?.focus();
    };

    // ==================== 7. CHỌN NGÀY & CHUYỂN TUẦN ====================
    const selectDayByIso = (isoStr, { shouldFocus = false, syncUrl = true } = {}) => {
        const dayModel = currentWeekDays.find((d) => d.iso === isoStr);
        if (!dayModel) return;

        activeIsoDate = dayModel.iso;
        if (syncUrl) syncDateToUrl(activeIsoDate, { clear: dayModel.isToday });

        renderHeroCard(dayModel);

        // Đồng bộ trạng thái active trên lưới 7 ngày
        document.querySelectorAll("#week-days-grid .week-cal__card").forEach((card) => {
            const isSel = card.dataset.date === activeIsoDate;
            card.classList.toggle("week-cal__card--active", isSel);
            card.setAttribute("tabindex", isSel ? "0" : "-1");
            if (isSel) card.setAttribute("aria-current", "date");
            else card.removeAttribute("aria-current");
        });

        document.querySelectorAll("#week-mobile-day-nav .week-cal__mobile-pill").forEach((pill) => {
            const isSel = pill.dataset.mobileDay === activeIsoDate;
            pill.classList.toggle("is-active", isSel);
            pill.classList.toggle("is-in-view", isSel);
            pill.setAttribute("aria-selected", String(isSel));
        });
        scrollWeekGridToIso(activeIsoDate);

        // Đồng bộ trạng thái active trên biểu đồ Tầng 3
        document.querySelectorAll("#week-pulse-chart .week-pulse__col").forEach((col) => {
            const isSel = col.dataset.pulseDate === activeIsoDate;
            col.classList.toggle("is-active", isSel);
            col.setAttribute("aria-pressed", String(isSel));
        });

        const announcer = document.getElementById("week-sr-announcer");
        if (announcer) {
            announcer.textContent = `Đang xem ${dayModel.solarCardTitle}, ngày ${dayModel.lunarShort} Âm lịch, ${dayModel.info.dayCanChi}, ${dayModel.fortuneLabel}.`;
        }

        if (shouldFocus) {
            document.querySelector(`#week-days-grid .week-cal__card[data-date="${activeIsoDate}"]`)?.focus();
        }
    };

    const renderEntireWeek = (anchorDate, { syncUrl = false, clearUrl = false } = {}) => {
        if (!window.LunarEngine) return;

        currentMonday = getMondayOfWeek(anchorDate);
        currentWeekDays = buildWeekDaysModel(currentMonday);

        const targetIso = toIsoDate(anchorDate);
        activeIsoDate = currentWeekDays.some((d) => d.iso === targetIso) ? targetIso : currentWeekDays[0].iso;

        if (clearUrl) syncDateToUrl(activeIsoDate, { clear: true });
        else if (syncUrl) syncDateToUrl(activeIsoDate);

        renderWeekHeader();
        renderSevenDayCards();
        renderHeroCard(currentWeekDays.find((d) => d.iso === activeIsoDate));
        renderTier2Summary();
        renderTier3PulseChart();
        renderTier4Agenda();
    };

    // ==================== 8. KHỞI TẠO & SỰ KIỆN ====================
    const initWeekCalendar = async () => {
        const rootEl = document.getElementById("week-calendar-root");
        const app = document.getElementById("week-cal-app");
        if (!app || !window.LunarEngine) return;

        if (rootEl) rootEl.setAttribute("aria-busy", "false");
        if (app.dataset.bound === "true") return;
        app.dataset.bound = "true";

        await loadHolidaysData();

        const urlDate = parseDateFromUrl();
        renderEntireWeek(urlDate || new Date(), { syncUrl: false });

        // Điều hướng Tuần trước / Tuần sau / Hôm nay
        document.getElementById("week-prev-btn")?.addEventListener("click", () => {
            const prevMon = new Date(
                currentMonday.getFullYear(),
                currentMonday.getMonth(),
                currentMonday.getDate() - 7,
            );
            renderEntireWeek(prevMon, { syncUrl: true });
        });

        document.getElementById("week-next-btn")?.addEventListener("click", () => {
            const nextMon = new Date(
                currentMonday.getFullYear(),
                currentMonday.getMonth(),
                currentMonday.getDate() + 7,
            );
            renderEntireWeek(nextMon, { syncUrl: true });
        });

        document.getElementById("week-today-btn")?.addEventListener("click", () => {
            renderEntireWeek(new Date(), { clearUrl: true });
        });

        // Click & phím mũi tên trên lưới 7 ngày (event delegation)
        const gridEl = document.getElementById("week-days-grid");
        gridEl?.addEventListener("click", (e) => {
            const card = e.target.closest(".week-cal__card");
            if (!card) return;
            selectDayByIso(card.dataset.date);
        });

        gridEl?.addEventListener("keydown", (e) => {
            const card = e.target.closest(".week-cal__card");
            if (!card) return;
            const cards = Array.from(gridEl.querySelectorAll(".week-cal__card"));
            const idx = cards.indexOf(card);

            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                selectDayByIso(card.dataset.date);
                return;
            }

            let nextIdx = -1;
            if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIdx = (idx + 1) % cards.length;
            if (e.key === "ArrowLeft" || e.key === "ArrowUp") nextIdx = (idx - 1 + cards.length) % cards.length;
            if (nextIdx !== -1) {
                e.preventDefault();
                selectDayByIso(cards[nextIdx].dataset.date, { shouldFocus: true });
            }
        });

        document.getElementById("week-mobile-day-nav")?.addEventListener("click", (e) => {
            const pill = e.target.closest("[data-mobile-day]");
            if (!pill) return;
            selectDayByIso(pill.dataset.mobileDay);
        });

        let weekSlideSyncTimer = null;
        gridEl?.addEventListener(
            "scroll",
            () => {
                if (!isMobileWeekSlide()) return;
                clearTimeout(weekSlideSyncTimer);
                weekSlideSyncTimer = setTimeout(() => {
                    const cards = Array.from(gridEl.querySelectorAll(".week-cal__card"));
                    if (!cards.length) return;
                    const gridLeft = gridEl.getBoundingClientRect().left;
                    let closest = cards[0];
                    let minDist = Infinity;
                    cards.forEach((c) => {
                        const dist = Math.abs(c.getBoundingClientRect().left - gridLeft);
                        if (dist < minDist) {
                            minDist = dist;
                            closest = c;
                        }
                    });
                    const viewIso = closest.dataset.date;
                    document.querySelectorAll("#week-mobile-day-nav .week-cal__mobile-pill").forEach((p) => {
                        p.classList.toggle("is-in-view", p.dataset.mobileDay === viewIso);
                    });
                }, 70);
            },
            { passive: true },
        );

        // Mở Modal Tiết khí, Trực, nút ? Giờ Hoàng/Hắc Đạo & từng chip giờ ở cột trái
        document.getElementById("week-hero-card")?.addEventListener("click", (e) => {
            const trigger = e.target.closest("[data-week-modal]");
            if (!trigger) return;
            const modalType = trigger.dataset.weekModal;
            const hourIdx = trigger.dataset.hourIdx !== undefined ? Number(trigger.dataset.hourIdx) : -1;
            openWeekModal(modalType, hourIdx);
        });

        // Đóng Modal
        document.getElementById("week-term-modal-close")?.addEventListener("click", closeWeekModal);
        document.getElementById("week-term-modal-cancel")?.addEventListener("click", closeWeekModal);
        document.getElementById("week-term-modal-backdrop")?.addEventListener("click", closeWeekModal);
        document.addEventListener("keydown", (e) => {
            const modal = document.getElementById("week-term-modal");
            if (e.key === "Escape" && modal && !modal.hidden) closeWeekModal();
        });
        window.addEventListener("ui:close-overlays", (e) => {
            if (e.detail?.except !== "week-term-modal") closeWeekModal();
        });

        // Lọc Legend cuối Tầng 1 (bấm để ghim trên cả Mobile/Desktop + rê chuột xem nhanh khi chưa ghim)
        const legendPills = app.querySelectorAll(".month-cal__legend-pill");
        let pinnedLegendFilter = "";
        const syncLegendState = (previewKey = "") => {
            activeLegendFilter = previewKey || pinnedLegendFilter;
            legendPills.forEach((p) => {
                const isMatch = Boolean(activeLegendFilter) && p.dataset.filter === activeLegendFilter;
                p.classList.toggle("is-active", isMatch);
                p.setAttribute("aria-pressed", String(Boolean(pinnedLegendFilter) && p.dataset.filter === pinnedLegendFilter));
            });
            applyCardHighlights();
        };

        legendPills.forEach((pill) => {
            const key = pill.dataset.filter || "";
            pill.addEventListener("click", () => {
                pinnedLegendFilter = pinnedLegendFilter === key ? "" : key;
                syncLegendState();
            });
            pill.addEventListener("mouseenter", () => {
                if (!pinnedLegendFilter) syncLegendState(key);
            });
            pill.addEventListener("mouseleave", () => {
                if (!pinnedLegendFilter) syncLegendState("");
            });
            pill.addEventListener("focus", () => {
                if (!pinnedLegendFilter) syncLegendState(key);
            });
            pill.addEventListener("blur", () => {
                if (!pinnedLegendFilter) syncLegendState("");
            });
        });

        // Tầng 2: Bộ lọc Chọn Ngày Vàng theo công việc
        const taskChipsWrap = document.getElementById("week-task-chips");
        const resetTaskFilter = () => {
            activeTaskFilter = "all";
            taskChipsWrap?.querySelectorAll(".week-tools__chip").forEach((c) => {
                const isAll = c.dataset.taskFilter === "all";
                c.classList.toggle("is-active", isAll);
                c.setAttribute("aria-pressed", String(isAll));
            });
            applyCardHighlights();
        };

        taskChipsWrap?.addEventListener("click", (e) => {
            const chip = e.target.closest(".week-tools__chip");
            if (!chip) return;
            if (pinnedLegendFilter) {
                pinnedLegendFilter = "";
                syncLegendState("");
            }
            activeTaskFilter = chip.dataset.taskFilter || "all";
            taskChipsWrap.querySelectorAll(".week-tools__chip").forEach((c) => {
                const isMatch = c === chip;
                c.classList.toggle("is-active", isMatch);
                c.setAttribute("aria-pressed", String(isMatch));
            });
            applyCardHighlights();
        });

        document.getElementById("week-task-reset-btn")?.addEventListener("click", resetTaskFilter);

        // Tầng 2: Bấm ô Ngày Vượng Nhất Tuần -> nhảy chọn ngày đó
        document.getElementById("week-best-day-btn")?.addEventListener("click", (e) => {
            const iso = e.currentTarget.dataset.jumpDate;
            if (!iso) return;
            selectDayByIso(iso, { shouldFocus: false });
            document.getElementById("week-hero-card")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });

        // Tầng 3: Bấm cột Biểu đồ Nhịp Cát Khí -> chọn ngày tương ứng
        document.getElementById("week-pulse-chart")?.addEventListener("click", (e) => {
            const col = e.target.closest("[data-pulse-date]");
            if (!col) return;
            selectDayByIso(col.dataset.pulseDate);
        });

        // Tầng 4: Bấm sự kiện lễ trong tuần -> chọn ngày tương ứng
        document.getElementById("week-events-list")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-jump-date]");
            if (!btn) return;
            selectDayByIso(btn.dataset.jumpDate);
            document.getElementById("week-hero-card")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });

        // Tầng 4: Thêm / Đánh dấu hoàn thành / Xóa nhắc việc tuần
        const taskDayChipsEl = document.getElementById("week-task-day-chips");
        taskDayChipsEl?.addEventListener("click", (e) => {
            const chip = e.target.closest("[data-task-day]");
            if (!chip) return;
            syncTaskDayChips(chip.dataset.taskDay);
        });

        taskDayChipsEl?.addEventListener("keydown", (e) => {
            const chip = e.target.closest("[data-task-day]");
            if (!chip) return;
            const chips = Array.from(taskDayChipsEl.querySelectorAll("[data-task-day]"));
            const idx = chips.indexOf(chip);
            let nextIdx = -1;
            if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIdx = (idx + 1) % chips.length;
            if (e.key === "ArrowLeft" || e.key === "ArrowUp") nextIdx = (idx - 1 + chips.length) % chips.length;
            if (nextIdx !== -1) {
                e.preventDefault();
                syncTaskDayChips(chips[nextIdx].dataset.taskDay);
                chips[nextIdx].focus();
            }
        });

        document.getElementById("week-task-form")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const inputEl = document.getElementById("week-task-input");
            const selectEl = document.getElementById("week-task-day-select");
            const text = String(inputEl?.value || "").trim();
            const date = selectEl?.value || activeIsoDate;
            if (!text || !date) return;

            const tasks = loadWeekTasks();
            tasks.push({
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                date,
                text,
                done: false,
            });
            saveWeekTasks(tasks);
            if (inputEl) inputEl.value = "";

            renderWeekTasksList();
            renderSevenDayCards();
        });

        document.getElementById("week-tasks-list")?.addEventListener("click", (e) => {
            const delBtn = e.target.closest("[data-task-del]");
            if (delBtn) {
                const id = delBtn.dataset.taskDel;
                const next = loadWeekTasks().filter((t) => t.id !== id);
                saveWeekTasks(next);
                renderWeekTasksList();
                renderSevenDayCards();
            }
        });

        document.getElementById("week-tasks-list")?.addEventListener("change", (e) => {
            const checkbox = e.target.closest("[data-task-toggle]");
            if (!checkbox) return;
            const id = checkbox.dataset.taskToggle;
            const tasks = loadWeekTasks().map((t) => (t.id === id ? { ...t, done: checkbox.checked } : t));
            saveWeekTasks(tasks);
            renderWeekTasksList();
            renderSevenDayCards();
        });

        // Bắt sự kiện nhảy ngày từ Bộ Đổi Ngày (converter-modal.js) & đổi Profile đăng nhập
        window.addEventListener("converter-jump-to-date", (e) => {
            if (!e.detail) return;
            renderEntireWeek(new Date(e.detail.year, e.detail.month - 1, e.detail.day), { syncUrl: true });
        });

        const handleExternalProfileChange = () => {
            if (!currentMonday) return;
            const activeObj = currentWeekDays.find((d) => d.iso === activeIsoDate)?.dateObj || currentMonday;
            renderEntireWeek(activeObj, { syncUrl: false });
        };

        window.addEventListener("reminder-updated", handleExternalProfileChange);
        window.addEventListener("storage", (e) => {
            if (e.key === USER_STORAGE_KEY || e.key === WEEK_TASKS_STORAGE_KEY) {
                handleExternalProfileChange();
            }
        });
    };

    document.addEventListener("DOMContentLoaded", initWeekCalendar);
    window.addEventListener("template-loaded", initWeekCalendar);
})();
