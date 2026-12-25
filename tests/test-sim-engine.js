/**
 * Script kiểm chứng SimEngine trên Node.js
 * Chạy tại thư mục gốc dự án: node tests/test-sim-engine.js
 */
const assert = require("assert");
const path = require("path");
const fs = require("fs");

const SimEngine = require(path.join(__dirname, "..", "assets", "js", "sim-engine.js"));
const simData = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "api", "sim-data.json"), "utf8"));

let ichingData = null;
const ichingPath = path.join(__dirname, "..", "api", "iching.json");
if (fs.existsSync(ichingPath)) {
    ichingData = JSON.parse(fs.readFileSync(ichingPath, "utf8"));
}
SimEngine.setData(simData, ichingData);

console.log("=== BẮT ĐẦU KIỂM THỬ SimEngine ===");

// 1. Chuẩn hóa +84, dấu chấm, dấu cách & nhà mạng 4 số (0777 VNSKY)
const norm1 = SimEngine.normalizePhone("+84 913.586.019", simData.carrierPrefixes);
assert.strictEqual(norm1.valid, true);
assert.strictEqual(norm1.digits, "0913586019");
assert.strictEqual(norm1.carrier, "VinaPhone");

const normVnsky = SimEngine.normalizePhone("0777 149 131", simData.carrierPrefixes);
assert.strictEqual(normVnsky.valid, true);
assert.strictEqual(normVnsky.carrier, "VNSKY", "Đầu 0777 phải khớp VNSKY trước 077 MobiFone");

// 2. Báo lỗi đầu vào không hợp lệ
const bad1 = SimEngine.analyzePhone("09123abc");
assert.strictEqual(bad1.valid, false);
const bad2 = SimEngine.analyzePhone("1234567890");
assert.strictEqual(bad2.valid, false);

// 3. Quy tắc kẹp số 5 (amplified) và số 0 (hidden)
const resMod = SimEngine.analyzePhone("0913586019");
assert.strictEqual(resMod.valid, true);
const tok358 = resMod.layers.batCuc.tokens.find(t => t.raw === "358");
const tok601 = resMod.layers.batCuc.tokens.find(t => t.raw === "601");
assert(tok358 && tok358.pair === "38" && tok358.modifier === "amplified", "358 phải gộp thành 38 amplified");
assert(tok601 && tok601.pair === "61" && tok601.modifier === "hidden", "601 phải gộp thành 61 hidden");

// 4. Chuỗi lặp (8888 -> gộp 1 token Phục Vị repeatCount=4)
const resRep = SimEngine.analyzePhone("0988886819");
const tokRep = resRep.layers.batCuc.tokens.find(t => t.raw === "8888");
assert(tokRep && tokRep.starId === "phuc_vi" && tokRep.repeatCount === 4 && tokRep.isRepeatedRun === true, "8888 phải gộp thành 1 run Phục Vị");

// 5. Cảnh báo số 0 ở vị trí cuối cùng
const resZeroEnd = SimEngine.analyzePhone("0914131930");
assert.strictEqual(resZeroEnd.layers.batCuc.trailingZero, true);
assert(resZeroEnd.layers.batCuc.warnings.length > 0, "Số 0 ở cuối phải sinh cảnh báo");

// 6. Không nhập ngày sinh -> chuẩn hóa trên rawMax = 90 về thang 100
assert.strictEqual(resMod.rawMax, 90);
assert(resMod.totalScore >= 0 && resMod.totalScore <= 100);

// 7. Có hồ sơ Dụng Thần Bát Tự -> rawMax = 100
const resWithProfile = SimEngine.analyzePhone("0914681913", {
    userProfile: { dungThan: "Mộc", hyThan: "Hỏa", kyThan: "Thủy", menhElement: "Hỏa" }
});
assert.strictEqual(resWithProfile.rawMax, 100);
assert.strictEqual(resWithProfile.layers.nguHanh.hasProfile, true);

// 8. Chế độ xem 4 số đuôi & 80 Linh Động Số chia hết cho 80 -> khóa "80"
const resTail = SimEngine.analyzePhone("6880");
assert.strictEqual(resTail.valid, true);
assert.strictEqual(resTail.mode, "tail");
assert.strictEqual(resTail.layers.van9LinhDong.linhDongKey, "80");

// 9. So sánh 2 SIM (SIM đẹp nhiều cát tinh + chế hóa phải thắng SIM nhiều hung tinh + đuôi 0)
const cmp = SimEngine.comparePhones("0914681913", "0912181710");
assert.strictEqual(cmp.valid, true);
assert.strictEqual(cmp.winner, "A", "SIM đẹp (0914681913) phải thắng SIM xấu (0912181710)");

// 10. Kiểm tra trích xuất đúng chuỗi tiếng Việt từ cấu trúc api/iching.json
assert.strictEqual(typeof resWithProfile.layers.iching.primaryHex.name, "string");
assert.strictEqual(resWithProfile.layers.iching.primaryHex.name.indexOf("[object"), -1, "Tên Quẻ Chủ không được là [object Object]");
assert.strictEqual(typeof resWithProfile.layers.iching.transformedHex.name, "string");
assert.strictEqual(resWithProfile.layers.iching.transformedHex.name.indexOf("[object"), -1, "Tên Quẻ Biến không được là [object Object]");
assert.strictEqual(typeof resWithProfile.layers.iching.primaryHex.summary, "string");

// 11. Kiểm chứng mốc thực tế 0914913187: Quẻ Chủ Sơn Lôi Di (#27), Quẻ Hỗ Thuần Khôn (#2), Hào 1 -> Sơn Địa Bác (#23), #67
const resReal = SimEngine.analyzePhone("0914913187", {
    userProfile: { dungThan: "Hỏa", hyThan: "Mộc", kyThan: "Thủy", menhElement: "Hỏa" },
    career: "sales"
});
assert.strictEqual(resReal.valid, true);
assert.strictEqual(resReal.layers.iching.primaryHex.num, 27, "Quẻ Chủ của 0914913187 phải là #27 Sơn Lôi Di");
assert.strictEqual(resReal.layers.iching.nuclearHex.num, 2, "Quẻ Hỗ của 0914913187 phải là #2 Thuần Khôn");
assert.strictEqual(resReal.layers.iching.movingLine, 1, "Hào động của 0914913187 phải là hào 1");
assert.strictEqual(resReal.layers.iching.transformedHex.num, 23, "Quẻ Biến của 0914913187 phải là #23 Sơn Địa Bác");
assert.strictEqual(resReal.layers.van9LinhDong.linhDongKey, "67", "4 số cuối 3187 % 80 phải là 67");

// 12. Kiểm chứng Góc nhìn 3 trường phái (perspectives)
assert(Array.isArray(resReal.perspectives) && resReal.perspectives.length === 3, "Phải có đủ 3 góc nhìn trường phái");
assert.deepStrictEqual(resReal.perspectives.map(p => p.key), ["bat_cuc", "ngu_hanh", "kinh_dich"]);

// 13. Kiểm chứng Bộ giải pháp thực dụng theo 5 ngành nghề & Hành Thông Quan
assert(resReal.practicalGuide && resReal.practicalGuide.actions.length === 4, "Phải trả về đủ 4 giải pháp thực dụng");
assert.strictEqual(SimEngine.CAREER_PROFILES.length, 5, "Phải có 5 nhóm ngành nghề");
for (const cp of SimEngine.CAREER_PROFILES) {
    const g = SimEngine.buildPracticalGuide(resReal, cp.key);
    assert(g && g.career.key === cp.key && g.career.notes.length >= 1, "Ngành " + cp.key + " phải có lời khuyên");
    assert.strictEqual(g.actions.length, 4);
}
// SIM xấu đuôi 0 + Tuyệt Mệnh -> cần cờ needsStrongRemedy = true & gợi ý eSIM/mật khẩu
const resBad = SimEngine.analyzePhone("0912181710", { career: "invest" });
assert.strictEqual(resBad.practicalGuide.needsStrongRemedy, true);
assert(resBad.practicalGuide.actions[3].text.indexOf("0") !== -1, "SIM đuôi 0 phải có lưu ý mật khẩu tránh số 0");

// 14. Kiểm chứng 2 hệ quy đổi Ngũ Hành: Lạc Thư (mặc định) vs Hà Đồ trên 0914913187
assert.strictEqual(resReal.layers.nguHanh.system, "lacthu", "Hệ mặc định phải là Lạc Thư");
assert.deepStrictEqual(resReal.layers.nguHanh.elementCounts, { wood: 2, fire: 2, earth: 1, metal: 1, water: 4 });
assert.strictEqual(resReal.layers.nguHanh.adjacentFlow.sinhCount, 4, "Lạc Thư 0914913187 có 4 cặp tương sinh liền kề");
assert.strictEqual(resReal.layers.nguHanh.adjacentFlow.khacCount, 1, "Lạc Thư 0914913187 có 1 cặp tương khắc liền kề");

const resHado = SimEngine.analyzePhone("0914913187", {
    userProfile: { dungThan: "Hỏa", hyThan: "Mộc", kyThan: "Thủy", menhElement: "Hỏa" },
    elementSystem: "hado"
});
assert.strictEqual(resHado.layers.nguHanh.system, "hado");
assert.deepStrictEqual(resHado.layers.nguHanh.elementCounts, { wood: 2, fire: 1, earth: 1, metal: 3, water: 3 });

console.log("PASS 14/14 ca kiểm thử!");
console.log("Mẫu kết quả 0914.681.913:", {
    totalScore: resWithProfile.totalScore,
    grade: resWithProfile.grade.label,
    carrier: resWithProfile.carrier,
    batCuc: resWithProfile.layers.batCuc.score + "/40",
    nguHanh: resWithProfile.layers.nguHanh.score + "/30",
    iching: resWithProfile.layers.iching.primaryHex.name + " / Hỗ: " + resWithProfile.layers.iching.nuclearHex.name + " / Biến: " + resWithProfile.layers.iching.transformedHex.name + " (" + resWithProfile.layers.iching.score + "/20)",
    linhDong: "#" + resWithProfile.layers.van9LinhDong.linhDongKey + " " + resWithProfile.layers.van9LinhDong.linhDong.title,
    lacThuPalace: resWithProfile.lacThuPalace.label
});
