// assets/js/tuvi-narrator.js
// Bộ máy phiên dịch Lá Số Tử Vi Nam Phái sang ngôn ngữ đời thường cho người mới
// và tổng hợp luận giải chuyên sâu 12 cung (ghép Chính Tinh + Độ sáng + Tam Hợp + Tuần/Triệt + Lưu Niên)
(() => {
    const GUIDE_STEPS = [
        {
            step: "01",
            title: "Xem 3 chỗ quan trọng nhất trước",
            summary: "Đừng cố đọc hết 110 sao ngay từ lần đầu.",
            points: [
                "Ô vuông ở giữa (Thiên Bàn) cho biết Bản Mệnh (chất liệu bên trong) và Cục (môi trường bên ngoài). Cục sinh Mệnh hoặc Tỷ Hòa là thuận thời.",
                "Cung MỆNH nói lên tính cách gốc và năng lực bẩm sinh của bạn.",
                "Cung có nhãn THÂN cho biết từ sau 30 tuổi cuộc đời bạn dồn trọng tâm vào đâu (sự nghiệp, tiền bạc, đi xa hay gia đình).",
            ],
        },
        {
            step: "02",
            title: "Hiểu ký hiệu (M), (V), (Đ), (H) và 2 cột sao",
            summary: "Nhìn màu và ký hiệu là biết ngay cung đó thuận hay nhiều thử thách.",
            points: [
                "(M) Miếu, (V) Vượng, (Đ) Đắc: Sao đang ở vị trí sáng đẹp, phát huy mạnh mặt tích cực.",
                "(B) Bình là mức trung tính; (H) Hãm là sao bị mờ sáng, thường tạo áp lực hoặc đòi hỏi bạn nỗ lực gấp đôi.",
                "Trong mỗi ô cung: dải nổi ở trên là Sao Chủ (Chính Tinh), cột trái là Sao Hỗ Trợ (Cát Tinh), cột phải là Sao Thử Thách & Lưu Niên.",
            ],
        },
        {
            step: "03",
            title: "Bấm vào cung bất kỳ để xem 3 tia chiếu",
            summary: "Không có cung nào đứng một mình trong Tử Vi.",
            points: [
                "Khi bạn bấm vào một cung (ví dụ Tài Bạch — Tiền bạc), hệ thống tự vẽ tam giác và đường đứt nét nối 3 cung ảnh hưởng trực tiếp nhất.",
                "Đường nét đứt đỏ là cung Xung Chiếu (tác động mạnh từ bên ngoài); 2 cạnh tam giác là Tam Hợp (hậu thuẫn bổ trợ).",
                "Nếu cung nào ghi 'Vô Chính Diệu' (không có sao chủ), bạn sẽ xem trực tiếp sao chủ của cung Xung Chiếu đối diện.",
            ],
        },
        {
            step: "04",
            title: "Đọc vận hạn 10 năm và từng năm",
            summary: "Biết năm nào nên tiến mạnh, năm nào nên phòng thủ.",
            points: [
                "Con số ở góc trên bên phải mỗi cung (ví dụ 32, 42...) là độ tuổi bắt đầu một Đại Vận kéo dài 10 năm.",
                "Nhãn 'Đại Vận' / 'Tiểu Vận' và các sao chữ tím in nghiêng (L.Thái Tuế, L.Lộc Tồn...) cho biết trọng tâm riêng của năm bạn đang chọn xem.",
                "Nếu mới tìm hiểu, bạn chỉ cần chuyển sang tab 'Luận Giải Dễ Hiểu' để đọc bản tóm tắt 5 mảng cuộc đời bằng tiếng Việt thuần.",
            ],
        },
    ];

    // Từ điển đời thường cho 14 Chính Tinh (phân tách khi sáng M/V/Đ và khi tối B/H)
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

    // Lời khuyên hành động thực tế theo từng lĩnh vực trong 12 Cung
    const PALACE_ADVICE_BASE = {
        menh: {
            strong: "Tận dụng thế mạnh tự tin của bản thân để chủ động nhận vai trò dẫn dắt hoặc xây dựng thương hiệu cá nhân sớm.",
            caution:
                "Giữ kỷ luật từng bước nhỏ, hạn chế quyết định bốc đồng khi đang căng thẳng và chọn cộng sự bổ sung điểm yếu cho mình.",
        },
        phu_mau: {
            strong: "Duy trì kết nối gần gũi với gia đình và cấp trên — đây là nguồn phúc ấm và lời khuyên quý giá cho bạn.",
            caution:
                "Học cách lắng nghe mềm mỏng để giảm khoảng cách thế hệ; trong công việc nên trao đổi rõ ràng bằng văn bản với cấp trên.",
        },
        phuc_duc: {
            strong: "Đời sống tinh thần là điểm tựa rất lớn; càng sống rộng lượng và giữ thói quen tĩnh tâm, hậu vận càng hanh thông.",
            caution:
                "Dành thời gian tái tạo năng lượng tinh thần, tránh ôm ấp lo âu kéo dài và ưu tiên sự bình an hơn hơn thua ngắn hạn.",
        },
        dien_trach: {
            strong: "Có duyên xây dựng tổ ấm vững chắc và tích lũy tài sản cố định; nên lên lộ trình tích sản dài hạn từ sớm.",
            caution:
                "Khi mua bán, thuê mướn hoặc sửa sang nhà cửa cần kiểm tra kỹ pháp lý, hợp đồng và dự phòng thêm ngân sách phát sinh.",
        },
        quan_loc: {
            strong: "Phù hợp phát triển chiều sâu chuyên môn kết hợp vị trí quản trị; nên mạnh dạn đề xuất sáng kiến trong giai đoạn vượng.",
            caution:
                "Tránh nhảy việc theo cảm xúc nhất thời; ưu tiên tích lũy năng lực lõi và hoàn thiện quy trình làm việc rõ ràng.",
        },
        no_boc: {
            strong: "Mạng lưới bạn bè, đồng nghiệp và khách hàng là đòn bẩy tốt; nên chủ động duy trì các mối quan hệ chất lượng.",
            caution:
                "Chọn lọc kỹ đối tác làm ăn, phân định rõ tình cảm và tiền bạc, hạn chế đứng ra bảo lãnh hoặc cho vay thiếu ràng buộc.",
        },
        thien_di: {
            strong: "Càng bước ra ngoài giao lưu, đi công tác, mở rộng thị trường hoặc lập nghiệp phương xa càng dễ gặp cơ hội lớn.",
            caution:
                "Chuẩn bị kỹ phương án dự phòng khi đi xa, giữ thái độ hòa nhã nơi công cộng và chú ý an toàn di chuyển.",
        },
        tat_ach: {
            strong: "Nền tảng thể trạng có khả năng phục hồi tốt; duy trì nhịp sinh học điều độ sẽ giữ phong độ bền bỉ.",
            caution:
                "Không chủ quan với các dấu hiệu mệt mỏi kéo dài; nên khám sức khỏe định kỳ và ngủ đủ giấc để phòng bệnh vặt tích tụ.",
        },
        tai_bach: {
            strong: "Dòng tiền có cơ hội tăng trưởng tốt nhờ năng lực tạo giá trị rõ rệt; nên tách rõ quỹ vận hành và quỹ đầu tư dài hạn.",
            caution:
                "Kiểm soát chặt các khoản chi cảm tính hoặc đầu tư lướt sóng thiếu kiểm chứng; ưu tiên giữ tỷ lệ tiền mặt an toàn.",
        },
        tu_tuc: {
            strong: "Có duyên tốt với con cái, thế hệ trẻ hoặc việc truyền đạt kinh nghiệm; sự kiên nhẫn sẻ chia sẽ mang lại nhiều niềm vui.",
            caution:
                "Tránh kỳ vọng quá cứng nhắc lên con cái hoặc cấp dưới; lắng nghe và đồng hành nhẹ nhàng sẽ hiệu quả hơn áp đặt.",
        },
        phu_the: {
            strong: "Tình cảm có nền tảng gắn bó và hỗ trợ nhau cùng phát triển; nên giữ thói quen trò chuyện thẳng thắn, tôn trọng nhau.",
            caution:
                "Tránh mang áp lực công việc về nhà và hạn chế suy diễn trong im lặng; sự nhường nhịn đúng lúc sẽ hóa giải phần lớn xung khắc.",
        },
        huynh_de: {
            strong: "Anh chị em hoặc nhóm bạn thân thiết có thể hỗ trợ tốt về tinh thần lẫn thông tin khi cần xoay xở.",
            caution:
                "Giữ sự tôn trọng ranh giới cá nhân giữa người thân và minh bạch tuyệt đối nếu có hợp tác tài chính chung.",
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

    // ==================== 1. LUẬN GIẢI CHUYÊN SÂU TỪNG CUNG (12 CUNG) ====================
    const analyzePalaceDeep = (chart, chiIdx) => {
        if (!chart || !window.TuViEngine || !window.TuViData) return null;
        const idx = ((Number(chiIdx) % 12) + 12) % 12;
        const p = chart.palaces[idx];
        const rel = window.TuViEngine.getRelatedPalaces(idx);
        const opp = chart.palaces[rel.opposite];
        const t1 = chart.palaces[rel.triads[0]];
        const t2 = chart.palaces[rel.triads[1]];
        const data = window.TuViData;

        // Gom sao trong Tam Phương Tứ Chính (3 cung chiếu về)
        const externalPalaces = [opp, t1, t2];
        const extCats = [];
        const extSats = [];
        externalPalaces.forEach((ep) => {
            ep.catTinh.forEach((s) => {
                if (CAT_POWER_IDS.has(s.id)) extCats.push({ ...s, fromPalace: ep.name });
            });
            ep.satTinh.forEach((s) => {
                if (SAT_PRESSURE_IDS.has(s.id)) extSats.push({ ...s, fromPalace: ep.name });
            });
        });

        // 1. Bức tranh tổng thể (văn phong đời thường)
        const overviewParts = [];
        const mainStars = p.chinhTinh.length > 0 ? p.chinhTinh : opp.chinhTinh;
        const isVcd = p.chinhTinh.length === 0;

        if (isVcd) {
            overviewParts.push(
                `Cung ${p.name} của bạn không có sao chủ đóng trực tiếp (gọi là Vô Chính Diệu), nên chịu ảnh hưởng mạnh từ cung ${opp.name} đối diện chiếu sang với bộ sao ${joinNames(mainStars) || "đang chuyển hóa"}. Điều này cho thấy mảng ${p.name.toLowerCase()} của bạn khá linh hoạt, dễ thay đổi theo môi trường và người đồng hành.`,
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

            overviewParts.push(`Cung ${p.name} (${p.canChi}) được dẫn dắt bởi ${starTraits}.`);
        }

        if (p.isThan && chart.meta.thanCuNote) {
            overviewParts.push(chart.meta.thanCuNote);
        }

        if (p.hasTuan || p.hasTriet) {
            const kvName = p.hasTuan && p.hasTriet ? "cả Tuần và Triệt" : p.hasTuan ? "Tuần Không" : "Triệt Lộ";
            if (isVcd) {
                overviewParts.push(
                    `Điểm đáng mừng là cung có ${kvName} án ngữ — với cung Vô Chính Diệu, đây lại là tín hiệu tốt giúp ổn định nền tảng và tạo bước ngoặt bất ngờ.`,
                );
            } else {
                overviewParts.push(
                    `Cung gặp ${kvName} đóng tại chỗ: giai đoạn đầu thường phải tự xoay xở nhiều hơn hoặc tiến độ chậm hơn kỳ vọng, nhưng bù lại cũng giúp hãm bớt tác hại nếu có sao xấu hội tụ.`,
                );
            }
        }

        // 2. Điểm mạnh nổi trội
        const strengths = [];
        const brightMain = p.chinhTinh.filter((s) => isBright(s.brightness));
        if (brightMain.length > 0) {
            strengths.push(
                `Sao chủ đang ở thế sáng đẹp (${joinNames(brightMain)}), tạo nền tảng vững vàng và năng lượng tích cực tự nhiên cho mảng ${p.name.toLowerCase()}.`,
            );
        }

        const localCats = p.catTinh.filter((s) => CAT_POWER_IDS.has(s.id));
        if (localCats.length > 0) {
            strengths.push(
                `Có nhóm sao hỗ trợ đóng trực tiếp tại cung (${joinNames(localCats, 6)}), giúp gặp quý nhân, thuận lợi cơ hội và giảm nhẹ trắc trở.`,
            );
        }

        if (extCats.length > 0) {
            strengths.push(
                `Được trợ lực từ thế Tam Phương Tứ Chính (${extCats
                    .slice(0, 4)
                    .map((s) => `${s.name} từ ${s.fromPalace}`)
                    .join(", ")}), nghĩa là hoàn cảnh xung quanh thường mang lại đòn bẩy tốt.`,
            );
        }

        if (
            p.truongSinh &&
            ["truong_sinh", "quan_doi", "lam_quan", "de_vuong", "mo_ts", "duong_ts"].includes(p.truongSinh.id)
        ) {
            strengths.push(
                `Vòng Trường Sinh đóng tại trạng thái ${p.truongSinh.name} — cho thấy sức bền và đà phát triển ổn định lâu dài.`,
            );
        }

        if (strengths.length === 0) {
            strengths.push(
                `Cung đi theo nhịp cân bằng, không quá phụ thuộc vào may rủi bên ngoài mà thành quả đến trực tiếp từ sự bền bỉ tích lũy của bạn.`,
            );
        }

        // 3. Thử thách & Rủi ro cần lưu ý
        const cautions = [];
        const dimMain = p.chinhTinh.filter((s) => s.brightness === "H");
        if (dimMain.length > 0) {
            cautions.push(
                `Sao chủ ${joinNames(dimMain)} ở thế Hãm Địa: dễ gặp áp lực tâm lý hoặc phải thử sai nhiều hơn người khác trước khi tìm đúng nhịp.`,
            );
        }

        const localSats = p.satTinh.filter((s) => SAT_PRESSURE_IDS.has(s.id));
        if (localSats.length > 0) {
            cautions.push(
                `Có sao thử thách tọa thủ (${joinNames(localSats, 6)}): dễ phát sinh cạnh tranh, thay đổi gấp hoặc hao tổn nếu xử lý vội vàng.`,
            );
        }

        if (extSats.length >= 2) {
            cautions.push(
                `Tam phương chiếu về ${extSats.length} sao áp lực (${extSats
                    .slice(0, 4)
                    .map((s) => s.name)
                    .join(", ")}), nhắc bạn luôn giữ phương án dự phòng khi ra quyết định quan trọng.`,
            );
        }

        if (p.luuNien.length > 0) {
            cautions.push(
                `Riêng năm ${chart.meta.viewYear} (${chart.meta.viewYearCanChi}), cung này có sao Lưu Niên ghé thăm (${joinNames(p.luuNien, 5)}), biến mảng ${p.name.toLowerCase()} thành một trong những điểm đáng chú ý trong năm.`,
            );
        }

        if (cautions.length === 0) {
            cautions.push(
                `Không thấy sát tinh nặng đóng trực tiếp tại cung; chỉ cần duy trì sự chủ động và tránh tâm lý chủ quan khi mọi thứ đang êm đềm.`,
            );
        }

        // 4. Gợi ý hành động thực tế
        const baseAdvice = PALACE_ADVICE_BASE[p.key] || PALACE_ADVICE_BASE.menh;
        const advice = [p.score >= 68 ? baseAdvice.strong : baseAdvice.caution];

        if (p.starIds.has("hoa_loc") || p.starIds.has("loc_ton") || p.starIds.has("luu_loc_ton")) {
            advice.push(
                "Có tín hiệu tụ lộc rõ rệt: nên chủ động nắm bắt cơ hội thương mại, đàm phán thu nhập hoặc mở rộng nguồn thu liên quan đến mảng này.",
            );
        }
        if (p.starIds.has("hoa_ky") || p.starIds.has("cu_mon") || p.starIds.has("quan_phu_bs")) {
            advice.push(
                "Chú ý giao tiếp rõ ràng, minh bạch giấy tờ/thỏa thuận và tránh tranh luận cảm tính để không vướng thị phi ngoài ý muốn.",
            );
        }
        if (p.starIds.has("thien_ma") || p.starIds.has("luu_thien_ma")) {
            advice.push(
                "Có năng lượng Dịch Mã (dịch chuyển): càng chủ động thay đổi phương pháp, di chuyển hoặc mở rộng phạm vi kết nối càng dễ có kết quả mới.",
            );
        }

        const ttsText = [
            `Luận giải chuyên sâu cung ${p.name} tại ${p.canChi}, điểm năng lượng ${p.score} trên 100, mức ${p.rating}.`,
            overviewParts.join(" "),
            `Điểm mạnh nổi bật: ${strengths.join(" ")}`,
            `Điểm cần lưu ý: ${cautions.join(" ")}`,
            `Gợi ý thực tế: ${advice.join(" ")}`,
        ].join(" ");

        return {
            palace: p,
            related: { opp, t1, t2 },
            overview: overviewParts,
            strengths,
            cautions,
            advice,
            ttsText,
        };
    };

    // ==================== 2. BẢN LUẬN GIẢI ĐỜI THƯỜNG 5 CHƯƠNG (CHO NGƯỜI MỚI) ====================
    const buildPlainReading = (chart) => {
        if (!chart) return null;
        const findPalace = (key) => chart.palaces.find((p) => p.key === key) || chart.palaces[0];

        const pMenh = findPalace("menh");
        const pQuan = findPalace("quan_loc");
        const pTai = findPalace("tai_bach");
        const pDien = findPalace("dien_trach");
        const pPhuThe = findPalace("phu_the");
        const pPhuc = findPalace("phuc_duc");
        const pDv = chart.palaces[chart.meta.activeDaiVanChi];
        const pTv = chart.palaces[chart.meta.activeTieuVanChi];

        const dMenh = analyzePalaceDeep(chart, pMenh.chiIdx);
        const dQuan = analyzePalaceDeep(chart, pQuan.chiIdx);
        const dTai = analyzePalaceDeep(chart, pTai.chiIdx);
        const dDien = analyzePalaceDeep(chart, pDien.chiIdx);
        const dPhuThe = analyzePalaceDeep(chart, pPhuThe.chiIdx);
        const dPhuc = analyzePalaceDeep(chart, pPhuc.chiIdx);

        const m = chart.meta;
        const patternLine = chart.patterns.length
            ? `Lá số hội tụ các dấu ấn nổi bật: ${chart.patterns.map((pt) => pt.name).join(", ")}.`
            : "Tổng thể lá số phát triển hài hòa, thiên về bền bỉ tích lũy từng bước.";

        const luuLocPalace = chart.palaces.find((p) => p.starIds.has("luu_loc_ton"));
        const luuMaPalace = chart.palaces.find((p) => p.starIds.has("luu_thien_ma"));
        const luuTuePalace = chart.palaces.find((p) => p.starIds.has("luu_thai_tue"));

        const chapters = [
            {
                id: "identity",
                num: "01",
                tag: "Bản sắc & Hậu vận",
                title: "Con Người, Khí Chất & Nền Tảng Cuộc Đời",
                chiIdx: pMenh.chiIdx,
                palaceLabel: `Cung Mệnh (${pMenh.canChi})`,
                score: pMenh.score,
                rating: pMenh.rating,
                paragraphs: [
                    `Bạn thuộc tuổi ${m.yearCanChi} (${m.yinYangGender}), Bản Mệnh ${m.napAm} đi cùng ${m.cuc.name} — mối quan hệ ${m.menhCucRelation.label}. ${m.menhCucRelation.summary}`,
                    dMenh.overview.join(" "),
                    `${m.thanCuNote} ${patternLine}`,
                ],
                takeaway: dMenh.advice[0],
            },
            {
                id: "career",
                num: "02",
                tag: "Công danh & Định hướng",
                title: "Sự Nghiệp, Vị Thế & Con Đường Phát Triển",
                chiIdx: pQuan.chiIdx,
                palaceLabel: `Cung Quan Lộc (${pQuan.canChi})`,
                score: pQuan.score,
                rating: pQuan.rating,
                paragraphs: [
                    dQuan.overview.join(" "),
                    `Thuận lợi nổi bật: ${dQuan.strengths[0]}`,
                    `Thử thách cần quản trị: ${dQuan.cautions[0]}`,
                ],
                takeaway: dQuan.advice[0],
            },
            {
                id: "wealth",
                num: "03",
                tag: "Tiền bạc & Bất động sản",
                title: "Tài Chính, Dòng Tiền & Khả Năng Tích Sản",
                chiIdx: pTai.chiIdx,
                palaceLabel: `Tài Bạch (${pTai.score}đ) • Điền Trạch (${pDien.score}đ)`,
                score: Math.round((pTai.score + pDien.score) / 2),
                rating: pTai.score >= 68 ? "Tài khí khả quan" : "Cần quản trị kỹ",
                paragraphs: [
                    `Về khả năng tạo dòng tiền: ${dTai.overview.join(" ")}`,
                    `Về nhà cửa và tích lũy lâu dài (Điền Trạch — ${pDien.score}/100): ${dDien.overview[0]}`,
                    `Lưu ý giữ tiền: ${dTai.cautions[0]}`,
                ],
                takeaway: dTai.advice[0],
            },
            {
                id: "love",
                num: "04",
                tag: "Tình duyên & Tinh thần",
                title: "Hôn Nhân, Gia Đạo & Đời Sống Tinh Thần",
                chiIdx: pPhuThe.chiIdx,
                palaceLabel: `Phu Thê (${pPhuThe.score}đ) • Phúc Đức (${pPhuc.score}đ)`,
                score: Math.round((pPhuThe.score + pPhuc.score) / 2),
                rating: pPhuThe.score >= 68 ? "Hòa hợp, ấm áp" : "Cần thấu hiểu",
                paragraphs: [
                    `Trong tình cảm và hôn nhân: ${dPhuThe.overview.join(" ")}`,
                    `Về phúc khí dòng họ và nội tâm (Phúc Đức — ${pPhuc.score}/100): ${dPhuc.overview[0]}`,
                    `Điểm cần vun đắp: ${dPhuThe.cautions[0]}`,
                ],
                takeaway: dPhuThe.advice[0],
            },
            {
                id: "forecast",
                num: "05",
                tag: `Vận hạn ${m.viewYear} • ${m.tuoiMu} tuổi mụ`,
                title: `Dự Báo Trọng Tâm Năm ${m.viewYear} (${m.viewYearCanChi})`,
                chiIdx: pTv.chiIdx,
                palaceLabel: `Đại Vận ${pDv.name} • Tiểu Vận ${pTv.name}`,
                score: pTv.score,
                rating: pTv.rating,
                paragraphs: [
                    `Bạn đang đi trong chu kỳ Đại Vận 10 năm (${pDv.daiVanStart}–${pDv.daiVanEnd} tuổi) tại cung ${pDv.name} (${pDv.canChi}) — giai đoạn này mọi nỗ lực và bài học lớn xoay quanh chủ đề: ${pDv.role}`,
                    `Riêng trong năm ${m.viewYear}, Tiểu Vận rơi vào cung ${pTv.name} (${pTv.score}/100, mức ${pTv.rating})${
                        luuTuePalace ? `; Lưu Thái Tuế đặt trọng tâm chú ý tại cung ${luuTuePalace.name}` : ""
                    }.`,
                    `${luuLocPalace ? `Điểm sáng tài lộc (Lưu Lộc Tồn) nằm ở cung ${luuLocPalace.name}. ` : ""}${
                        luuMaPalace
                            ? `Cơ hội dịch chuyển, đổi mới (Lưu Thiên Mã) xuất hiện tại cung ${luuMaPalace.name}.`
                            : ""
                    }`,
                ],
                takeaway: `Tập trung nguồn lực vào mảng ${pTv.name.toLowerCase()} và tận dụng cát khí của cung ${
                    luuLocPalace ? luuLocPalace.name.toLowerCase() : pDv.name.toLowerCase()
                } trong năm ${m.viewYear}.`,
            },
        ];

        const fullTtsText = [
            `Bản luận giải Tử Vi dễ hiểu cho ${m.name}, tuổi ${m.yearCanChi}, ${m.napAm}, ${m.cuc.name}.`,
            ...chapters.map(
                (c) => `Phần ${c.num}: ${c.title}. ${c.paragraphs.join(" ")} Lời khuyên trọng tâm: ${c.takeaway}`,
            ),
        ].join(" ");

        return { chapters, fullTtsText };
    };

    window.TuViNarrator = {
        GUIDE_STEPS,
        analyzePalaceDeep,
        buildPlainReading,
    };
})();
