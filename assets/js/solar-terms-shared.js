// assets/js/solar-terms-shared.js
// Nguồn dữ liệu & UI dùng chung cho 24 Tiết Khí (Day, Year, Utilities)
(() => {
    const pad = (n) => String(n).padStart(2, "0");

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

    const SEASONS_4 = [
        { key: "spring", title: "Mùa Xuân", elementLabel: "Hành Mộc", elementKey: "wood" },
        { key: "summer", title: "Mùa Hạ", elementLabel: "Hành Hỏa", elementKey: "fire" },
        { key: "autumn", title: "Mùa Thu", elementLabel: "Hành Kim", elementKey: "metal" },
        { key: "winter", title: "Mùa Đông", elementLabel: "Hành Thủy", elementKey: "water" },
    ];

    const TERMS_24 = [
        {
            slug: "lap-xuan",
            name: "Lập Xuân",
            icon: "term-spring.svg",
            animGroup: "sprout",
            seasonKey: "spring",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Khởi đầu mùa xuân — Dương khí bừng dậy, cây cối đâm chồi nảy lộc, vạn vật sinh sôi.",
            advice: "Đại cát cho việc lập kế hoạch năm mới, xuất hành đầu xuân, trồng cây và mở rộng giao kết.",
            m1: 2,
            d1: 4,
            m2: 2,
            d2: 18,
        },
        {
            slug: "vu-thuy",
            name: "Vũ Thủy",
            icon: "term-rain.svg",
            animGroup: "rain",
            seasonKey: "spring",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Mưa xuân — Hơi ẩm tăng dần, những cơn mưa phùn ấm áp tưới tắm cho mùa màng tươi tốt.",
            advice: "Thuận lợi cho việc gieo trồng, học tập, bồi đắp tri thức và chăm sóc sức khỏe gan mật.",
            m1: 2,
            d1: 19,
            m2: 3,
            d2: 4,
        },
        {
            slug: "kinh-trap",
            name: "Kinh Trập",
            icon: "term-thunder.svg",
            animGroup: "thunder",
            seasonKey: "spring",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Sấm xuân thức tỉnh — Tiếng sấm đầu mùa vang lên đánh thức vạn vật sau kỳ ngủ đông.",
            advice: "Thời điểm rất tốt để bứt phá, triển khai dự án mới và hành động quyết đoán.",
            m1: 3,
            d1: 5,
            m2: 3,
            d2: 20,
        },
        {
            slug: "xuan-phan",
            name: "Xuân Phân",
            icon: "term-spring-equinox.svg",
            animGroup: "snow",
            seasonKey: "spring",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Giữa xuân cân bằng — Ngày và đêm dài bằng nhau, âm dương điều hòa, tiết trời ôn ấm.",
            advice: "Rất tốt cho việc hòa giải, ký kết hợp tác đôi bên cùng có lợi và cân bằng nhịp sống.",
            m1: 3,
            d1: 21,
            m2: 4,
            d2: 4,
        },
        {
            slug: "thanh-minh",
            name: "Thanh Minh",
            icon: "term-spring-clear.svg",
            animGroup: "sprout",
            seasonKey: "spring",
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
            slug: "coc-vu",
            name: "Cốc Vũ",
            icon: "term-grain-rain.svg",
            animGroup: "rain",
            seasonKey: "spring",
            season: "Cuối Xuân • Hành Mộc",
            meaning: "Mưa rào nuôi ngũ cốc — Lượng mưa dồi dào giúp lúa màu và cây trồng phát triển vượt bậc.",
            advice: "Thuận lợi cho việc tích lũy tài chính, đầu tư dài hạn và chăm sóc gia đình.",
            m1: 4,
            d1: 20,
            m2: 5,
            d2: 4,
        },
        {
            slug: "lap-ha",
            name: "Lập Hạ",
            icon: "term-summer-sun.svg",
            animGroup: "sun",
            seasonKey: "summer",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Bắt đầu mùa hạ — Nắng vàng rực rỡ, nhiệt độ tăng cao, vạn vật bước vào kỳ trưởng thành mạnh mẽ.",
            advice: "Hợp đẩy mạnh kinh doanh, quảng bá thương hiệu và giữ tâm thái bình hòa dưới nắng nóng.",
            m1: 5,
            d1: 5,
            m2: 5,
            d2: 20,
        },
        {
            slug: "tieu-man",
            name: "Tiểu Mãn",
            icon: "term-grain.svg",
            animGroup: "sprout",
            seasonKey: "summer",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Lúa trổ đòng chắc hạt — Hạt ngũ cốc bắt đầu căng mẩy, báo hiệu mùa màng sắp thu hoạch.",
            advice: "Nên kiên trì hoàn thiện các công việc đang dang dở để chuẩn bị gặt hái thành quả.",
            m1: 5,
            d1: 21,
            m2: 6,
            d2: 5,
        },
        {
            slug: "mang-chung",
            name: "Mang Chủng",
            icon: "term-grain-ear.svg",
            animGroup: "sprout",
            seasonKey: "summer",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Lúa chín có râu — Thời điểm thu hoạch vụ chiêm và gieo cấy vụ mùa nhộn nhịp.",
            advice: "Rất tốt cho việc thu hồi công nợ, chốt doanh số và tái đầu tư xoay vòng vốn.",
            m1: 6,
            d1: 6,
            m2: 6,
            d2: 20,
        },
        {
            slug: "ha-chi",
            name: "Hạ Chí",
            icon: "term-summer-solstice.svg",
            animGroup: "sun",
            seasonKey: "summer",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Đỉnh điểm mùa hạ — Ngày dài nhất trong năm, dương khí đạt cực thịnh.",
            advice: "Nên uống nhiều nước mát, nghỉ trưa hợp lý và tránh làm việc quá sức ngoài trời nắng gắt.",
            m1: 6,
            d1: 21,
            m2: 7,
            d2: 6,
        },
        {
            slug: "tieu-thu",
            name: "Tiểu Thử",
            icon: "term-summer-minor-heat.svg",
            animGroup: "sun",
            seasonKey: "summer",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Nóng nhẹ — Khí trời oi bức bắt đầu lan tỏa kèm theo những cơn mưa dông mùa hạ.",
            advice: "Hợp làm việc nơi thoáng mát, kiểm soát cảm xúc và giữ gìn sức khỏe tim mạch.",
            m1: 7,
            d1: 7,
            m2: 7,
            d2: 22,
        },
        {
            slug: "dai-thu",
            name: "Đại Thử",
            icon: "term-summer-major-heat.svg",
            animGroup: "sun",
            seasonKey: "summer",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Nóng oi ả cực độ — Giai đoạn nhiệt độ cao nhất trong năm, năng lượng Hỏa vượng.",
            advice: "Thích hợp dưỡng tâm, ăn thực phẩm thanh nhiệt và cẩn trọng phòng chống cháy nổ.",
            m1: 7,
            d1: 23,
            m2: 8,
            d2: 6,
        },
        {
            slug: "lap-thu",
            name: "Lập Thu",
            icon: "term-autumn-wind.svg",
            animGroup: "wind",
            seasonKey: "autumn",
            season: "Mùa Thu • Hành Kim",
            meaning: "Khởi đầu mùa thu — Gió heo may chớm về, bầu trời cao trong và dịu mát dần.",
            advice: "Thời điểm lý tưởng để hoạch định mục tiêu nửa cuối năm, khai trương và thu hoạch.",
            m1: 8,
            d1: 7,
            m2: 8,
            d2: 22,
        },
        {
            slug: "xu-thu",
            name: "Xử Thử",
            icon: "term-autumn-cool.svg",
            animGroup: "wind",
            seasonKey: "autumn",
            season: "Mùa Thu • Hành Kim",
            meaning: "Dứt nắng nóng (Mưa ngâu) — Cái oi bức mùa hè chấm dứt, nhường chỗ cho tiết trời thu mát mẻ.",
            advice: "Rất tốt cho việc nghỉ ngơi phục hồi sức lực, gắn kết gia đình và sắp xếp lại công việc.",
            m1: 8,
            d1: 23,
            m2: 9,
            d2: 7,
        },
        {
            slug: "bach-lo",
            name: "Bạch Lộ",
            icon: "term-dew.svg",
            animGroup: "rain",
            seasonKey: "autumn",
            season: "Mùa Thu • Hành Kim",
            meaning: "Sương trắng — Đêm về se lạnh khiến hơi nước ngưng tụ thành những giọt sương trắng trên lá.",
            advice: "Nên giữ ấm khi sáng sớm, thuận lợi cho việc học hành, thi cử và sáng tạo.",
            m1: 9,
            d1: 8,
            m2: 9,
            d2: 22,
        },
        {
            slug: "thu-phan",
            name: "Thu Phân",
            icon: "term-autumn-day-night.svg",
            animGroup: "snow",
            seasonKey: "autumn",
            season: "Mùa Thu • Hành Kim",
            meaning: "Giữa thu cân bằng — Thời lượng ngày và đêm bằng nhau, tiết trời thu trong trẻo nhất trong năm.",
            advice: "Đại lợi cho việc hội họp, đoàn viên, ký kết giao ước và thưởng ngoạn mùa thu.",
            m1: 9,
            d1: 23,
            m2: 10,
            d2: 7,
        },
        {
            slug: "han-lo",
            name: "Hàn Lộ",
            icon: "term-cold-dew.svg",
            animGroup: "rain",
            seasonKey: "autumn",
            season: "Cuối Thu • Hành Kim",
            meaning: "Sương lạnh — Khí trời chuyển lạnh sâu hơn, sương đêm ngưng tụ dày và lạnh buốt trên cây cỏ.",
            advice: "Hợp thu vén tài sản, củng cố nội lực và chăm sóc hệ hô hấp khi giao mùa.",
            m1: 10,
            d1: 8,
            m2: 10,
            d2: 22,
        },
        {
            slug: "suong-giang",
            name: "Sương Giáng",
            icon: "term-frost.svg",
            animGroup: "rain",
            seasonKey: "autumn",
            season: "Cuối Thu • Hành Kim",
            meaning: "Sương mù & Giá lạnh — Tiết khí cuối cùng của mùa thu trước khi bước sang mùa đông.",
            advice: "Nên hoàn tất các kế hoạch mùa thu, chuẩn bị tích trữ nguồn lực cho mùa đông.",
            m1: 10,
            d1: 23,
            m2: 11,
            d2: 6,
        },
        {
            slug: "lap-dong",
            name: "Lập Đông",
            icon: "term-winter-snow.svg",
            animGroup: "wind",
            seasonKey: "winter",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Bắt đầu mùa đông — Gió mùa đông bắc tràn về, vạn vật thu mình tích trữ năng lượng.",
            advice: "Rất tốt cho việc bồi bổ sức khỏe, cất trữ tài sản và sum họp gia đình ấm cúng.",
            m1: 11,
            d1: 7,
            m2: 11,
            d2: 21,
        },
        {
            slug: "tieu-tuyet",
            name: "Tiểu Tuyết",
            icon: "term-winter-minor-snow.svg",
            animGroup: "snow",
            seasonKey: "winter",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Tuyết nhẹ / Rét đầu đông — Nhiệt độ giảm thấp, không khí khô lạnh rõ rệt.",
            advice: "Thích hợp nghiên cứu chuyên sâu, làm việc nội bộ và giữ ấm cơ thể.",
            m1: 11,
            d1: 22,
            m2: 12,
            d2: 6,
        },
        {
            slug: "dai-tuyet",
            name: "Đại Tuyết",
            icon: "term-winter-major-snow.svg",
            animGroup: "snow",
            seasonKey: "winter",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Tuyết dày / Rét đậm — Hàn khí bao phủ mạnh mẽ, đêm dài ngày ngắn.",
            advice: "Nên hạn chế đi xa mạo hiểm, ưu tiên củng cố tài chính và chăm sóc người thân.",
            m1: 12,
            d1: 7,
            m2: 12,
            d2: 21,
        },
        {
            slug: "dong-chi",
            name: "Đông Chí",
            icon: "term-winter-solstice.svg",
            animGroup: "snow",
            seasonKey: "winter",
            season: "Mùa Đông • Hành Thủy",
            meaning:
                "Giữa đông — Ngày ngắn nhất và đêm dài nhất trong năm; từ sau Đông Chí dương khí bắt đầu hồi sinh.",
            advice: "Thời điểm cát lành để cầu phúc, đoàn viên và chuẩn bị đón vận hội mới.",
            m1: 12,
            d1: 22,
            m2: 1,
            d2: 4,
        },
        {
            slug: "tieu-han",
            name: "Tiểu Hàn",
            icon: "term-winter-minor-cold.svg",
            animGroup: "sun",
            seasonKey: "winter",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Chớm lạnh — Khí trời bắt đầu rét đậm, chuẩn bị bước vào giai đoạn lạnh nhất cuối năm.",
            advice: "Nên giữ ấm cơ thể, bồi bổ dinh dưỡng và hoàn tất các kế hoạch cuối năm.",
            m1: 1,
            d1: 5,
            m2: 1,
            d2: 19,
        },
        {
            slug: "dai-han",
            name: "Đại Hàn",
            icon: "term-winter-major-cold.svg",
            animGroup: "sun",
            seasonKey: "winter",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Rét cực điểm — Tiết khí cuối cùng của năm âm lịch, hàn khí đạt đỉnh trước khi mầm xuân trỗi dậy.",
            advice: "Thích hợp tổng kết năm cũ, dọn dẹp nhà cửa đón Tết và giữ ấm vùng cổ, bàn chân.",
            m1: 1,
            d1: 20,
            m2: 2,
            d2: 3,
        },
    ];

    const getTerm = (slugOrName) => {
        const key = toSlug(slugOrName);
        return TERMS_24.find((t) => t.slug === key || toSlug(t.name) === key) || TERMS_24[0];
    };

    // Lấy danh sách 24 tiết khí kèm ngày khởi tiết & kết tiết chuẩn thiên văn của đúng năm yy
    const getTermsForYear = (yy = new Date().getFullYear()) => {
        const year = Number(yy) || new Date().getFullYear();
        const exactMap = window.LunarEngine?.getSolarTermDatesForYear?.(year) || null;

        return TERMS_24.map((t) => {
            const exact = exactMap?.[t.name];
            if (exact) {
                return {
                    ...t,
                    d1: exact.d1,
                    m1: exact.m1,
                    y1: exact.y1,
                    d2: exact.d2,
                    m2: exact.m2,
                    y2: exact.y2,
                    start: exact.startStr,
                    end: exact.endStr,
                };
            }
            const endYear = t.m2 < t.m1 ? year + 1 : year;
            return {
                ...t,
                y1: year,
                y2: endYear,
                start: `${pad(t.d1)}/${pad(t.m1)}/${year}`,
                end: `${pad(t.d2)}/${pad(t.m2)}/${endYear}`,
            };
        });
    };

    const getTermRangeForDate = (dd, mm, yy) => {
        const year = Number(yy) || new Date().getFullYear();
        if (window.LunarEngine?.getSolarTermInfo) {
            const info = window.LunarEngine.getSolarTermInfo(dd, mm, year);
            const termObj = getTerm(info.name);
            const lookupYear = info.name === "Đông Chí" && mm === 1 ? year - 1 : year;
            const yearTerms = getTermsForYear(lookupYear);
            const match = yearTerms.find((x) => x.slug === termObj.slug);
            if (match) return match;
        }

        const code = mm * 100 + dd;
        for (const t of TERMS_24) {
            const c1 = t.m1 * 100 + t.d1;
            const c2 = t.m2 * 100 + t.d2;
            if (c1 <= c2) {
                if (code >= c1 && code <= c2) {
                    return {
                        ...t,
                        start: `${pad(t.d1)}/${pad(t.m1)}/${year}`,
                        end: `${pad(t.d2)}/${pad(t.m2)}/${year}`,
                    };
                }
            } else if (code >= c1 || code <= c2) {
                const startYear = mm === 1 ? year - 1 : year;
                const endYear = mm === 12 ? year + 1 : year;
                return {
                    ...t,
                    start: `${pad(t.d1)}/${pad(t.m1)}/${startYear}`,
                    end: `${pad(t.d2)}/${pad(t.m2)}/${endYear}`,
                };
            }
        }
        return { ...TERMS_24[18], start: `07/11/${year}`, end: `21/11/${year}` };
    };

    const buildTooltipHtml = (term, { title = "", desc = "", tagLabel = "" } = {}) => `
        <span class="bento-tooltip" role="tooltip">
            <strong class="bento-tooltip__title">✦ ${escapeHtml(title || `Tiết ${term.name}`)}</strong>
            <span class="bento-tooltip__desc">${escapeHtml(desc || `${term.meaning} ${term.advice}`)}</span>
            <span class="bento-tooltip__tag">${escapeHtml(tagLabel || `✦ Bấm để mở thẻ giải nghĩa Tiết ${term.name}`)} &#8594;</span>
        </span>
    `;

    const openTermModal = (
        termOrSlug,
        {
            year = new Date().getFullYear(),
            startDate = "",
            endDate = "",
            yearCanChi = "",
            category = "",
            ctaLabel = "",
            ctaHref = "",
        } = {},
    ) => {
        const term = typeof termOrSlug === "string" ? getTerm(termOrSlug) : termOrSlug;
        if (!term || !window.TermModal) return;

        const yearMatch = getTermsForYear(year).find((x) => x.slug === term.slug) || term;
        const resolvedStart = startDate || yearMatch.start || `${pad(term.d1)}/${pad(term.m1)}/${year}`;
        const resolvedEnd = endDate || yearMatch.end || "";
        const [dStr, mStr, yStr] = resolvedStart.split("/");
        const isoStart = `${yStr || year}-${mStr || pad(term.m1)}-${dStr || pad(term.d1)}`;

        const pills = [{ text: term.season, highlight: true }];
        if (resolvedEnd) {
            pills.push({ text: `Bắt đầu: ${resolvedStart}` }, { text: `Kết thúc: ${resolvedEnd}` });
        } else {
            pills.push({ text: `Khởi tiết: ${resolvedStart}` });
        }
        if (yearCanChi) pills.push({ text: `Năm ${yearCanChi}` });

        window.TermModal.open({
            category: category || `Nhị Thập Tứ Tiết Khí • Năm ${year}`,
            title: `Tiết ${term.name}`,
            visualHtml: `<img src="./assets/icons/weather/${term.icon}" alt="" /><strong>${escapeHtml(term.season)}</strong>`,
            visualZodiacFilter: true,
            visualDataset: { termAnim: term.animGroup || "wind" },
            pills,
            descTitle: "Ý nghĩa & Bản chất khí tiết",
            desc: `Tiết ${term.name}: ${term.meaning}`,
            adviceTitle: "Lời khuyên dưỡng sinh & Hành sự",
            advice: term.advice,
            ctaLabel: ctaLabel || `Xem ngày khởi tiết (${resolvedStart})`,
            ctaHref: ctaHref || `./day.html?date=${isoStart}`,
        });
    };

    window.SolarTermsShared = {
        SEASONS_4,
        TERMS_24,
        toSlug,
        getTerm,
        getTermsForYear,
        getTermRangeForDate,
        buildTooltipHtml,
        openTermModal,
    };
})();
