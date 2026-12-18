# tuvi-narrator.js

```js
// assets/js/tuvi-narrator.js
// Phiên dịch Lá Số Tử Vi Nam Phái sang tiếng Việt đời thường & ánh xạ tài nguyên SVG
(() => {
    const PALACE_ICON_DIR = "./assets/icons/tuvi/";
    const ZODIAC_ICON_DIR = "./assets/icons/zodiac/";
    const CARD_SVG_DIR = "./assets/images/tuvi-cards/";

    const PALACE_ICON_FILES = {
        menh: "menh.svg",
        phu_mau: "phu-mau.svg",
        phuc_duc: "phuc-duc.svg",
        dien_trach: "dien-trach.svg",
        quan_loc: "quan-loc.svg",
        no_boc: "no-boc.svg",
        thien_di: "thien-di.svg",
        tat_ach: "tat-ach.svg",
        tai_bach: "tai-bach.svg",
        tu_tuc: "tu-tuc.svg",
        phu_the: "phu-the.svg",
        huynh_de: "huynh-de.svg",
    };

    // 0=Tý, 1=Sửu, 2=Dần, 3=Mão, 4=Thìn, 5=Tỵ, 6=Ngọ, 7=Mùi, 8=Thân, 9=Dậu, 10=Tuất, 11=Hợi
    const ZODIAC_FILES = [
        "rat.svg",
        "buffalo.svg",
        "tiger.svg",
        "cat.svg",
        "dragon.svg",
        "snake.svg",
        "horse.svg",
        "goat.svg",
        "monkey.svg",
        "rooster.svg",
        "dog.svg",
        "pig.svg",
    ];

    const getPalaceIconSrc = (key) => `${PALACE_ICON_DIR}${PALACE_ICON_FILES[key] || "menh.svg"}`;
    const getZodiacIconSrc = (chiIdx) => `${ZODIAC_ICON_DIR}${ZODIAC_FILES[((Number(chiIdx) % 12) + 12) % 12]}`;
    const getCardSlug = (starId) => String(starId || "vo_chinh_dieu").replace(/_/g, "-");
    const getCardSvgSrc = (starId) => `${CARD_SVG_DIR}${getCardSlug(starId)}.svg`;

    const renderIconImg = (src, className = "tuvi-ico-img") =>
        `<img src="${src}" alt="" aria-hidden="true" loading="lazy" class="${className}" />`;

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
            title: "Xem Thẻ Chính Tinh & 6 Trụ Cột trước",
            summary: "Không cần đọc hết 110 sao ngay lần đầu.",
            points: [
                "Đầu tab Tổng Quan Dễ Hiểu hiển thị ngay Thẻ Sao Chủ Mệnh (rê chuột hoặc chạm để xoay astrolabe).",
                "6 trụ cột bên dưới chấm điểm rõ các mảng: Bản Thân, Sự Nghiệp, Tiền Tài, Vợ Chồng, Nhà Đất và Sức Khỏe.",
                "Bấm vào bất kỳ trụ cột nào để mở bài phân tích gồm Điểm mạnh, Rủi ro và Gợi ý hành động.",
            ],
        },
        {
            step: "02",
            title: "Đọc Bản Đồ 12 Cung theo nhãn song ngữ",
            summary: "Mỗi ô hiển thị dạng Tên Đời Thường - Tên Cổ Điển.",
            points: [
                "Ô xanh nhạt bên trái là Sao Hỗ Trợ (Cát Tinh); ô ánh đỏ nhạt bên phải là Sao Thử Thách & Lưu Niên.",
                "Nhãn 'ĐV: 12–21 tuổi' là giai đoạn Đại Vận 10 năm đi qua cung đó; 'Hạn' ở chân cung là Tiểu Vận.",
                "Rê chuột vào tên sao để xem nghĩa nhanh, bấm vào để đọc sâu theo ngữ cảnh cung hiện tại.",
            ],
        },
        {
            step: "03",
            title: "Hiểu đường tia chiếu Tam Hợp & Xung Chiếu",
            summary: "Chú thích nằm ngay đáy khung Thiên Bàn trung tâm.",
            points: [
                "Đường nét đứt màu chính chỉ Tam Hợp (2 cung bổ trợ trực tiếp cho cung đang chọn).",
                "Đường nét đứt đỏ chỉ Xung Chiếu (cung đối diện tác động qua lại mạnh nhất).",
                "(M) Miếu, (V) Vượng, (Đ) Đắc = sao sáng đẹp; (H) Hãm = sao gặp áp lực, đòi hỏi rèn luyện nhiều hơn.",
            ],
        },
        {
            step: "04",
            title: "Theo dõi 12 Chặng 10 Năm (Đại Vận)",
            summary: "Nhận diện giai đoạn thuận lợi và trọng tâm năm xem hạn.",
            points: [
                "Lưới Bento 4×3 so le chia cuộc đời theo từng chặng 10 năm kèm thanh điểm màu xanh/cam.",
                "Chặng viền tím là Đại Vận hiện tại; bấm bất kỳ chặng nào để chiếu thẳng lên bàn lá số.",
                "Dùng nút Nghe Luận Giải bất cứ lúc nào để nghe đọc bằng giọng nói thay vì đọc chữ.",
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

    const getPalacePlainMeta = (key) => PALACE_PLAIN[key] || { plain: "Bản Thân", theme: "Tổng quan" };

    const getStarPalaceContext = (starDef, palace, brightnessCode) => {
        if (!starDef || !palace) return "";
        const pm = getPalacePlainMeta(palace.key);
        const target = `${pm.plain} (cung ${palace.name})`;

        if (starDef.category === "truongsinh") {
            return `Lưu ý: "${starDef.name}" là 1 trong 12 nhịp năng lượng của Vòng Trường Sinh (chỉ độ mạnh – yếu của khí vận), KHÔNG mang nghĩa đen là bệnh tật hay xui rủi. Tại ${target}, nó biểu thị: ${starDef.short.toLowerCase()}.`;
        }
        if (starDef.category === "chinh" && PLAIN_CHINH[starDef.id]) {
            const bright = isBright(brightnessCode);
            const trait = bright ? PLAIN_CHINH[starDef.id].bright : PLAIN_CHINH[starDef.id].dim;
            return `Khi ${starDef.name} đóng tại mảng ${target} ở thế ${bright ? "sáng đẹp" : "cần rèn luyện"}, khía cạnh này nổi bật xu hướng ${trait}.`;
        }
        if (starDef.category === "luu") {
            return `Sao Lưu Niên chỉ xuất hiện trong năm xem hạn. Khi ghé vào mảng ${target}, nó kéo sự chú ý và biến động của năm xoay quanh ${pm.theme.toLowerCase()}.`;
        }
        if (starDef.category === "cat") {
            return `Sao hỗ trợ tại mảng ${target}, giúp tăng cơ hội thuận lợi, quý nhân hoặc giảm bớt áp lực liên quan đến ${pm.theme.toLowerCase()}.`;
        }
        if (starDef.category === "sat") {
            return `Sao thử thách tại mảng ${target}, nhắc bạn giữ bình tĩnh, quản trị rủi ro và tránh nóng vội với ${pm.theme.toLowerCase()}.`;
        }
        return `Tạo thêm sắc thái bổ sung cho mảng ${target}: ${starDef.short.toLowerCase()}.`;
    };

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
                iconSrc: getPalaceIconSrc(key),
                score: p.score,
                rating: p.rating,
                levelClass,
                oneLiner: getPalaceOneLiner(chart, p.chiIdx),
            };
        });
    };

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

        const extCats = [];
        const extSats = [];
        [opp, t1, t2].forEach((ep) => {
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
                    ? `Có ${kvName} án ngữ — với cung trống sao chủ, đây thường là tín hiệu giúp ổn định nền tảng và tạo bước ngoặt bất ngờ.`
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
                iconSrc: getPalaceIconSrc("menh"),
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
                iconSrc: getPalaceIconSrc("quan_loc"),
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
                iconSrc: getPalaceIconSrc("tai_bach"),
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
                iconSrc: getPalaceIconSrc("phu_the"),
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
                iconSrc: "./assets/icons/sparkle.svg",
                tag: `Vận Hạn ${m.viewYear} • ${m.tuoiMu} Tuổi Mụ`,
                title: `Bức Tranh Trọng Tâm Năm ${m.viewYear} (${m.viewYearCanChi})`,
                chiIdx: pTv.chiIdx,
                palaceLabel: `Chặng 10 năm: ${dvPlain} • Năm ${m.viewYear}: ${tvPlain}`,
                score: pTv.score,
                rating: pTv.rating,
                paragraphs: [
                    `Bạn đang đi trong chặng 10 năm (${pDv.daiVanStart}–${pDv.daiVanEnd} tuổi) gắn với chủ đề ${dvPlain} (cung ${pDv.name}) — ${pDv.role}`,
                    `Riêng trong năm ${m.viewYear}, trọng tâm biến động rơi vào mảng ${tvPlain} (${pTv.score}/100, mức ${pTv.rating}).`,
                    `${luuLocPalace ? `Điểm sáng tiền tài trong năm nằm ở mảng ${getPalacePlainMeta(luuLocPalace.key).plain}. ` : ""}${luuMaPalace ? `Cơ hội dịch chuyển hoặc thay đổi mới mở ra ở mảng ${getPalacePlainMeta(luuMaPalace.key).plain}.` : ""}`,
                ],
                takeaway: `Năm ${m.viewYear}, nên dồn sức cho mảng ${tvPlain.toLowerCase()} và tận dụng cát khí ở mảng ${luuLocPalace ? getPalacePlainMeta(luuLocPalace.key).plain.toLowerCase() : dvPlain.toLowerCase()}.`,
            },
        ];

        const fullTtsText = [
            `Bản luận giải Tử Vi dễ hiểu cho ${m.name}, tuổi ${m.yearCanChi}, bản mệnh ${m.napAm}.`,
            ...chapters.map((c) => `Phần ${c.num}: ${c.title}. ${c.paragraphs.join(" ")} Gợi ý thực tế: ${c.takeaway}`),
        ].join(" ");

        return { pillars: buildCorePillars(chart), chapters, fullTtsText };
    };

    window.TuViNarrator = {
        PALACE_ICON_FILES,
        ZODIAC_FILES,
        PALACE_PLAIN,
        HOA_PLAIN,
        GUIDE_STEPS,
        getPalaceIconSrc,
        getZodiacIconSrc,
        getCardSlug,
        getCardSvgSrc,
        renderIconImg,
        getPalacePlainMeta,
        getStarPalaceContext,
        getPalaceOneLiner,
        buildCorePillars,
        analyzePalaceDeep,
        buildPlainReading,
    };
})();
```
