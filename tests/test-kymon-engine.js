/**
 * Bộ 10 ca kiểm chứng KyMonEngine trên Node.js
 * Chạy tại thư mục gốc dự án: node tests/test-kymon-engine.js
 */
const assert = require("assert");
const path = require("path");
const fs = require("fs");

const KyMonEngine = require(path.join(__dirname, "..", "assets", "js", "kymon-engine.js"));
const kymonData = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "api", "kymon-data.json"), "utf8"));
KyMonEngine.setData(kymonData);

console.log("=== BẮT ĐẦU KIỂM THỬ KyMonEngine (Chuyển Bàn • Sách Bổ Pháp • Ký Khôn 2) ===");

// 1. Mốc Dương Độn bình thường (sau Đông Chí, trước Hạ Chí: 2026-03-15 10:00)
const cYang = KyMonEngine.buildChart({ year: 2026, month: 3, day: 15, hour: 10, minute: 0 });
assert.strictEqual(cYang.isYangDun, true, "Tháng 3 phải là Dương Độn");
assert(cYang.juNumber >= 1 && cYang.juNumber <= 9, "Cục số phải nằm trong 1..9");
assert.strictEqual(cYang.cells.length, 9, "Phải đủ 9 cung");

// 2. Mốc Âm Độn bình thường (sau Hạ Chí, trước Đông Chí: 2026-09-15 14:00)
const cYin = KyMonEngine.buildChart({ year: 2026, month: 9, day: 15, hour: 14, minute: 0 });
assert.strictEqual(cYin.isYangDun, false, "Tháng 9 phải là Âm Độn");
assert(cYin.juNumber >= 1 && cYin.juNumber <= 9);

// 3. Hai mốc sát thời điểm giao Tiết Khí trong cùng 1 ngày (Lập Xuân 2026: sunLon = 315°)
const lapXuanJD = KyMonEngine.findSolarTermJD(315, KyMonEngine.toJulianDayUTC(2026, 2, 4, 4, 0, 7));
// Quy đổi JD UTC -> GMT+7 Date components
const jdToVnObj = (jd) => {
    const ms = (jd - 2440587.5) * 86400000 + 7 * 3600000;
    const d = new Date(ms);
    return {
        year: d.getUTCFullYear(),
        month: d.getUTCMonth() + 1,
        day: d.getUTCDate(),
        hour: d.getUTCHours(),
        minute: d.getUTCMinutes()
    };
};
const beforeTerm = KyMonEngine.buildChart(jdToVnObj(lapXuanJD - 30 / 1440)); // trước giao tiết 30 phút
const afterTerm = KyMonEngine.buildChart(jdToVnObj(lapXuanJD + 30 / 1440));  // sau giao tiết 30 phút
assert.notStrictEqual(beforeTerm.solarTerm.sunLon, afterTerm.solarTerm.sunLon, "Trước và sau giao Tiết Khí 30 phút phải đổi Tiết Khí");
assert.strictEqual(beforeTerm.solarTerm.sunLon, 300, "Trước Lập Xuân phải là Đại Hàn (300°)");
assert.strictEqual(afterTerm.solarTerm.sunLon, 315, "Sau Lập Xuân phải là Lập Xuân (315°)");

// 4. Giờ Tý muộn (23:30) chuyển Can Chi Ngày sang ngày kế tiếp
const c22h = KyMonEngine.buildChart({ year: 2026, month: 5, day: 10, hour: 22, minute: 30 });
const c23h = KyMonEngine.buildChart({ year: 2026, month: 5, day: 10, hour: 23, minute: 30 });
const cNext0h = KyMonEngine.buildChart({ year: 2026, month: 5, day: 11, hour: 0, minute: 30 });
assert.notStrictEqual(c22h.pillars.day.label, c23h.pillars.day.label, "23:30 phải chuyển Can Chi Ngày sang ngày mới");
assert.strictEqual(c23h.pillars.day.label, cNext0h.pillars.day.label, "23:30 ngày hôm trước phải trùng Can Chi Ngày với 00:30 ngày hôm sau");
assert.strictEqual(c23h.fuTou, cNext0h.fuTou, "23:30 phải trùng Phù Đầu với ngày hôm sau");

// 5. Tìm & kiểm chứng mốc Tuần Thủ rơi Trung Cung 5 -> Thiên Cầm ký Khôn 2, Trực Sử = Tử Môn
let foundCenterXun = null;
for (let d = 1; d <= 30 && !foundCenterXun; d++) {
    for (let h = 1; h < 23 && !foundCenterXun; h += 2) {
        const probe = KyMonEngine.buildChart({ year: 2026, month: 1, day: d, hour: h, minute: 0 });
        if (probe.xunLead.palaceNum === 5) foundCenterXun = probe;
    }
}
assert(foundCenterXun, "Phải tìm được mốc có Tuần Thủ rơi Trung Cung 5");
assert.strictEqual(Number(foundCenterXun.zhiFu.star.originPalace), 5, "Tuần Thủ cung 5 thì Trực Phù là Thiên Cầm (5)");
assert.strictEqual(foundCenterXun.zhiShi.gate.id, "tu", "Tuần Thủ cung 5 Ký Khôn 2 thì Trực Sử phải là Tử Môn");
assert.strictEqual(foundCenterXun.zhiShi.originPalace, 2, "Trực Sử cung 5 ký gốc Khôn 2");

// 6. Kiểm chứng Can Giờ là Giáp (đúng giờ Tuần Thủ) -> Phục Ngâm cả Tinh & Môn
let foundGiapHour = null;
for (let d = 1; d <= 15 && !foundGiapHour; d++) {
    for (let h = 0; h < 23 && !foundGiapHour; h += 2) {
        const probe = KyMonEngine.buildChart({ year: 2026, month: 4, day: d, hour: h, minute: 0 });
        if (probe.pillars.hour.can === "Giáp") foundGiapHour = probe;
    }
}
assert(foundGiapHour, "Phải tìm được mốc Can Giờ là Giáp");
assert.strictEqual(foundGiapHour.specialPatterns.isStarFuYin, true, "Giờ Giáp (Tuần Thủ) phải là Tinh Phục Ngâm");
assert.strictEqual(foundGiapHour.specialPatterns.isGateFuYin, true, "Giờ Giáp (Tuần Thủ) phải là Môn Phục Ngâm");

// 7. Kiểm chứng phát hiện Phản Ngâm (tìm một mốc sao hoặc cửa đối xung toàn bàn)
let foundFanYin = null;
for (let m = 1; m <= 12 && !foundFanYin; m++) {
    for (let d = 1; d <= 28 && !foundFanYin; d++) {
        for (let h = 1; h < 23 && !foundFanYin; h += 2) {
            const probe = KyMonEngine.buildChart({ year: 2026, month: m, day: d, hour: h, minute: 0 });
            if (probe.specialPatterns.isStarFanYin || probe.specialPatterns.isGateFanYin) {
                foundFanYin = probe;
            }
        }
    }
}
assert(foundFanYin, "Phải tìm thấy và nhận diện được cục Phản Ngâm trong năm 2026");

// 8. Kiểm chứng phát hiện Môn Bức & Kích Hình trên bàn thực tế
let foundMonBuc = false;
let foundKichHinh = false;
for (let d = 1; d <= 15 && (!foundMonBuc || !foundKichHinh); d++) {
    for (let h = 1; h < 23 && (!foundMonBuc || !foundKichHinh); h += 2) {
        const probe = KyMonEngine.buildChart({ year: 2026, month: 6, day: d, hour: h, minute: 0 });
        for (const cell of probe.cells) {
            if (cell.isMonBuc) foundMonBuc = true;
            if (cell.isKichHinh) foundKichHinh = true;
        }
    }
}
assert.strictEqual(foundMonBuc, true, "Phải phát hiện đúng Môn Bức");
assert.strictEqual(foundKichHinh, true, "Phải phát hiện đúng Kích Hình");

// 9. Kiểm chứng Dịch Mã & Không Vong khớp chính xác 12 Địa Chi
// Ví dụ: giờ Tý/Thìn/Thân -> Dịch Mã là Dần (Cấn 8)
const cHorseTest = KyMonEngine.buildChart({ year: 2026, month: 3, day: 15, hour: 16, minute: 0 }); // giờ Thân
assert.strictEqual(cHorseTest.pillars.hour.chi, "Thân");
assert.strictEqual(cHorseTest.horse.branch, "Dần", "Giờ Thân thì Dịch Mã phải là Dần");
assert.strictEqual(cHorseTest.horse.palaceNum, 8, "Dần nằm tại cung Cấn 8");
assert.strictEqual(cHorseTest.palacesByNum[8].isHorse, true);
assert(cHorseTest.hourVoid.branches.length === 2, "Tuần Không phải gồm 2 Địa Chi");
assert(cHorseTest.hourVoid.palaces.every(p => cHorseTest.palacesByNum[p].isHourVoid === true));

// 10. Kiểm chứng phân tích 10 Dụng Thần sự việc & Đối chiếu SĐT 4 số cuối
assert(cYang.purposeMap.length === 10, "Phải nạp đủ 10 Dụng Thần sự việc");
for (const pm of cYang.purposeMap) {
    const pRes = KyMonEngine.analyzePurpose(cYang, pm.id);
    assert(pRes && pRes.primaryCell, "Dụng Thần " + pm.id + " phải định vị được cung chính");
}
const phoneMatch5 = KyMonEngine.matchPhoneWithChart(cYang, "0914681913"); // 1913 % 9 = 5 -> ký Khôn 2
assert.strictEqual(phoneMatch5.valid, true);
assert.strictEqual(phoneMatch5.rawPalace, 5);
assert.strictEqual(phoneMatch5.activePalace, 2, "SĐT rơi Trung 5 phải ký Khôn 2");
assert.strictEqual(phoneMatch5.mappedToKhon2, true);

console.log("PASS 10/10 ca kiểm thử KyMonEngine!");
console.log("Mẫu bàn 2026-03-15 10:00:", {
    solarTerm: cYang.solarTerm.name,
    fuTou: cYang.fuTou,
    yuan: cYang.yuanLabel,
    ju: cYang.juLabel,
    pillars: `${cYang.pillars.year.label} | ${cYang.pillars.month.label} | ${cYang.pillars.day.label} | ${cYang.pillars.hour.label}`,
    xunLead: `${cYang.xunLead.name} (${cYang.xunLead.stem} tại cung ${cYang.xunLead.palaceNum})`,
    zhiFu: `${cYang.zhiFu.star.name} -> cung ${cYang.zhiFu.targetPalace}`,
    zhiShi: `${cYang.zhiShi.gate.name} -> cung ${cYang.zhiShi.targetPalace}`,
    hourVoid: cYang.hourVoid.branches.join("-") + " (cung " + cYang.hourVoid.palaces.join(",") + ")",
    horse: cYang.horse.branch + " (" + cYang.horse.dir + ")",
    topGate: cYang.bestDirections[0].gateName + " tại " + cYang.bestDirections[0].palaceName + " (" + cYang.bestDirections[0].score + "đ)"
});
