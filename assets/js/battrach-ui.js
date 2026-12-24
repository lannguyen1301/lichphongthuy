// assets/js/battrach-ui.js
// Điều khiển trang Xem Hướng Nhà & La Bàn Bát Trạch (battrach.html):
// - Vẽ La Bàn Bát Quái SVG 8 cung tương tác (bấm chọn cung, bàn phím, kéo độ số 0°–359° hoặc đo cảm biến điện thoại)
// - Tự đồng bộ tuổi & giới tính từ Hồ sơ, đối chiếu hướng nhà với toàn bộ người thân
// - Nối thẳng sang Huyền Không Phi Tinh (phitinh.html?mode=house&deg=...) theo đúng độ số đang xem
(() => {
    let hostLunarYear = 1986;
    let hostGender = "male";
    let facingDeg = 180;
    let activeDirFilter = "all"; // "all" | "good" | "bad"
    let liveCompassOn = false;
    let compassHandler = null;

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

    const polarToCartesian = (cx, cy, r, angleDeg) => {
        const rad = ((angleDeg - 90) * Math.PI) / 180;
        return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
    };

    const describeSectorPath = (cx, cy, rInner, rOuter, startDeg, endDeg) => {
        const p1 = polarToCartesian(cx, cy, rOuter, startDeg);
        const p2 = polarToCartesian(cx, cy, rOuter, endDeg);
        const p3 = polarToCartesian(cx, cy, rInner, endDeg);
        const p4 = polarToCartesian(cx, cy, rInner, startDeg);
        return [
            `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`,
            `A ${rOuter} ${rOuter} 0 0 1 ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`,
            `L ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`,
            `A ${rInner} ${rInner} 0 0 0 ${p4.x.toFixed(1)} ${p4.y.toFixed(1)}`,
            "Z",
        ].join(" ");
    };

    const renderTrigramLinesSvg = (cx, cy, angleDeg, lines, color) => {
        const safeLines = Array.isArray(lines) && lines.length === 3 ? lines : [1, 1, 1];
        const radii = [90, 97.5, 105]; // hào sơ (trong) -> hào nhị -> hào thượng (ngoài)
        const halfW = 12;
        const gapHalf = 2.6;

        const strokes = safeLines
            .map((isYang, idx) => {
                const y = cy - radii[idx];
                if (isYang) {
                    return `<line x1="${cx - halfW}" y1="${y}" x2="${cx + halfW}" y2="${y}" stroke="${color}" stroke-width="2.6" stroke-linecap="round" />`;
                }
                return `
                    <line x1="${cx - halfW}" y1="${y}" x2="${cx - gapHalf}" y2="${y}" stroke="${color}" stroke-width="2.6" stroke-linecap="round" />
                    <line x1="${cx + gapHalf}" y1="${y}" x2="${cx + halfW}" y2="${y}" stroke="${color}" stroke-width="2.6" stroke-linecap="round" />
                `;
            })
            .join("");

        return `<g transform="rotate(${angleDeg} ${cx} ${cy})" class="bt-trigram-bars" aria-hidden="true">${strokes}</g>`;
    };

    const renderCompassSvg = (analysis) => {
        const svg = document.getElementById("bt-wheel-svg");
        if (!svg) return;

        const cx = 220;
        const cy = 220;
        const rHub = 80;
        const rTrigramOut = 114;
        const rStarOut = 164;
        const rDirOut = 190;
        const rTickIn = 192;
        const rTickOut = 198;
        const rDegLabel = 209;

        // 1. Vành vạch chia 72 nấc (mỗi 5° — nấc đậm mỗi 15° ứng 24 Sơn & ranh giới 8 hướng)
        let ticksSvg = "";
        for (let deg = 0; deg < 360; deg += 5) {
            const isMajor45 = deg % 45 === 0;
            const isMountain15 = deg % 15 === 0;
            const innerR = isMajor45 ? rTickIn - 2 : isMountain15 ? rTickIn : rTickIn + 2;
            const p1 = polarToCartesian(cx, cy, innerR, deg);
            const p2 = polarToCartesian(cx, cy, rTickOut, deg);
            const cls = isMajor45 ? "bt-tick bt-tick--major" : isMountain15 ? "bt-tick bt-tick--mid" : "bt-tick";
            ticksSvg += `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" class="${cls}" />`;
        }

        // Nhãn 8 mốc độ số chính vòng ngoài
        const degLabelsSvg = [0, 45, 90, 135, 180, 225, 270, 315]
            .map((deg) => {
                const pos = polarToCartesian(cx, cy, rDegLabel, deg);
                const isCard = deg % 90 === 0;
                return `<text x="${pos.x.toFixed(1)}" y="${pos.y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" class="bt-deg-mark ${isCard ? "bt-deg-mark--card" : ""}">${deg}°</text>`;
            })
            .join("");

        // 2. 8 cung Bát Quái tách 3 tầng rõ ràng: Hướng (ngoài) | Du Niên + Tên Quẻ (giữa) | 3 Hào Bát Quái (trong)
        const sectorsSvg = analysis.sectors
            .map((s) => {
                const startDeg = s.centerDeg - 22.5;
                const endDeg = s.centerDeg + 22.5;

                const dirArcD = describeSectorPath(cx, cy, rStarOut, rDirOut, startDeg, endDeg);
                const starArcD = describeSectorPath(cx, cy, rTrigramOut, rStarOut, startDeg, endDeg);
                const trigramArcD = describeSectorPath(cx, cy, rHub, rTrigramOut, startDeg, endDeg);

                const dirFill = s.isCurrentFacing
                    ? s.isGood
                        ? "var(--color-success)"
                        : "var(--color-danger)"
                    : s.isGood
                      ? "color-mix(in srgb, var(--color-success) 16%, var(--bg-surface))"
                      : "color-mix(in srgb, var(--color-danger) 13%, var(--bg-surface))";

                const starFill = s.isCurrentFacing
                    ? s.isGood
                        ? "color-mix(in srgb, var(--color-success) 22%, var(--body-bg))"
                        : "color-mix(in srgb, var(--color-danger) 20%, var(--body-bg))"
                    : s.isGood
                      ? "color-mix(in srgb, var(--color-success) 7%, var(--body-bg))"
                      : "color-mix(in srgb, var(--color-danger) 6%, var(--body-bg))";

                const trigramFill = s.isCurrentFacing
                    ? "var(--primary-soft-bg, var(--bg-surface))"
                    : "var(--bg-surface)";

                const borderStroke = s.isCurrentFacing ? "var(--primary-color)" : "var(--border-color)";
                const borderW = s.isCurrentFacing ? 1.8 : 1;

                // Xoay chữ tiếp tuyến theo cung tròn, luôn xuôi mắt (không bao giờ lộn ngược ở nửa dưới)
                const isBottomHalf = s.centerDeg > 90 && s.centerDeg < 270;
                const textRot = isBottomHalf ? s.centerDeg + 180 : s.centerDeg;

                const dirPos = polarToCartesian(cx, cy, 177, s.centerDeg);
                const starPos = polarToCartesian(cx, cy, 145, s.centerDeg);
                const triNamePos = polarToCartesian(cx, cy, 125, s.centerDeg);

                const dirTextColor = s.isCurrentFacing ? "#ffffff" : "var(--text-color)";
                const starColor = s.isGood ? "var(--color-success)" : "var(--color-danger)";
                const trigramBarColor = s.isCurrentFacing ? "var(--primary-color)" : starColor;

                return `
                    <g class="bt-sector ${s.isCurrentFacing ? "is-active" : ""}" data-bt-pick-deg="${s.centerDeg}" role="button" tabindex="0" aria-label="Chọn hướng ${escapeHtml(s.dirName)} — ${escapeHtml(s.starName)} (${escapeHtml(s.trigram)})">
                        <path d="${dirArcD}" fill="${dirFill}" stroke="${borderStroke}" stroke-width="${borderW}" />
                        <path d="${starArcD}" fill="${starFill}" stroke="${borderStroke}" stroke-width="${borderW}" />
                        <path d="${trigramArcD}" fill="${trigramFill}" stroke="${borderStroke}" stroke-width="${borderW}" />

                        <text x="${dirPos.x.toFixed(1)}" y="${dirPos.y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" transform="rotate(${textRot} ${dirPos.x.toFixed(1)} ${dirPos.y.toFixed(1)})" class="bt-sector-label" fill="${dirTextColor}">${escapeHtml(s.short)}</text>
                        <text x="${starPos.x.toFixed(1)}" y="${starPos.y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" transform="rotate(${textRot} ${starPos.x.toFixed(1)} ${starPos.y.toFixed(1)})" class="bt-sector-star" fill="${starColor}">${escapeHtml(s.starName)}</text>
                        <text x="${triNamePos.x.toFixed(1)}" y="${triNamePos.y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" transform="rotate(${textRot} ${triNamePos.x.toFixed(1)} ${triNamePos.y.toFixed(1)})" class="bt-sector-trigram">${escapeHtml(s.trigram)}</text>

                        ${renderTrigramLinesSvg(cx, cy, s.centerDeg, s.trigramLines, trigramBarColor)}
                    </g>
                `;
            })
            .join("");

        // 3. Kim định hướng (1 tia ngắm mảnh mờ phía trên, mũi tên chỉ hướng ở vành ngoài + tâm hub — KHÔNG che chữ)
        const deg = analysis.compass.deg;
        const sightStart = polarToCartesian(cx, cy, 52, deg);
        const sightEnd = polarToCartesian(cx, cy, rDirOut, deg);
        const rimArrowTip = polarToCartesian(cx, cy, rDirOut - 3, deg);
        const rimArrowL = polarToCartesian(cx, cy, rDirOut + 9, deg - 2.6);
        const rimArrowR = polarToCartesian(cx, cy, rDirOut + 9, deg + 2.6);

        const hubTip = polarToCartesian(cx, cy, rHub - 4, deg);
        const hubL = polarToCartesian(cx, cy, 51, deg - 9);
        const hubR = polarToCartesian(cx, cy, 51, deg + 9);

        const tailTip = polarToCartesian(cx, cy, rHub - 10, (deg + 180) % 360);
        const tailL = polarToCartesian(cx, cy, 51, (deg + 180 - 7) % 360);
        const tailR = polarToCartesian(cx, cy, 51, (deg + 180 + 7) % 360);

        const centerBadgeColor = analysis.facingResult.isGood ? "var(--color-success)" : "var(--color-danger)";

        svg.innerHTML = `
            <circle cx="${cx}" cy="${cy}" r="${rTickOut}" fill="var(--bg-surface)" stroke="var(--border-color)" stroke-width="1.2" />
            <g class="bt-ticks" aria-hidden="true">${ticksSvg}</g>
            <g class="bt-deg-marks" aria-hidden="true">${degLabelsSvg}</g>

            ${sectorsSvg}

            <!-- Tia ngắm định hướng bán trong suốt & mũi tên vành ngoài (không đè chữ) -->
            <line x1="${sightStart.x.toFixed(1)}" y1="${sightStart.y.toFixed(1)}" x2="${sightEnd.x.toFixed(1)}" y2="${sightEnd.y.toFixed(1)}" class="bt-sight-line" />
            <polygon points="${rimArrowTip.x.toFixed(1)},${rimArrowTip.y.toFixed(1)} ${rimArrowL.x.toFixed(1)},${rimArrowL.y.toFixed(1)} ${rimArrowR.x.toFixed(1)},${rimArrowR.y.toFixed(1)}" class="bt-rim-pointer" />

            <!-- Vòng tâm & Kim la bàn -->
            <circle cx="${cx}" cy="${cy}" r="${rHub}" fill="var(--body-bg)" stroke="var(--border-color)" stroke-width="1.5" />
            <polygon points="${tailTip.x.toFixed(1)},${tailTip.y.toFixed(1)} ${tailL.x.toFixed(1)},${tailL.y.toFixed(1)} ${tailR.x.toFixed(1)},${tailR.y.toFixed(1)}" class="bt-needle-tail" />
            <polygon points="${hubTip.x.toFixed(1)},${hubTip.y.toFixed(1)} ${hubL.x.toFixed(1)},${hubL.y.toFixed(1)} ${hubR.x.toFixed(1)},${hubR.y.toFixed(1)}" class="bt-needle-head" />

            <!-- Huy hiệu trung tâm hiển thị Độ số + Hướng + Sơn + Trạng thái -->
            <circle cx="${cx}" cy="${cy}" r="50" fill="var(--body-bg)" stroke="var(--primary-color)" stroke-width="2" />
            <circle cx="${cx}" cy="${cy}" r="45" fill="var(--bg-surface)" stroke="var(--border-color)" stroke-width="0.8" />
            <text x="${cx}" y="${cy - 14}" text-anchor="middle" dominant-baseline="central" class="bt-hub-deg">${deg}°</text>
            <text x="${cx}" y="${cy + 4}" text-anchor="middle" dominant-baseline="central" class="bt-hub-dir">${escapeHtml(analysis.compass.facingDir.short)} • ${escapeHtml(analysis.compass.facingMtn)}</text>
            <text x="${cx}" y="${cy + 20}" text-anchor="middle" dominant-baseline="central" class="bt-hub-star" fill="${centerBadgeColor}">${escapeHtml(analysis.facingResult.starName)}</text>
        `;
    };

    const renderAll = () => {
        if (!window.BatTrachEngine) return;

        const deg = window.BatTrachEngine.normalizeDeg(facingDeg);
        facingDeg = deg;

        const analysis = window.BatTrachEngine.analyzeBatTrach(hostLunarYear, hostGender, deg);
        const { kua, compass, facingResult, sittingResult, goodSectors, badSectors, rooms } = analysis;

        // 1. Thẻ Cung Phi ở Hero
        setText("bt-kua-hanzi", kua.hanzi);
        setText("bt-kua-group-pill", kua.groupLabel);
        setText("bt-kua-title", `Cung ${kua.name} (${kua.elementVn})`);
        setText("bt-kua-sub", `${kua.lunarYear} ${kua.canChi} • ${kua.genderLabel}`);

        let activeGenderBtn = null;
        document.querySelectorAll("[data-bt-gender]").forEach((b) => {
            const act = b.dataset.btGender === hostGender;
            b.classList.toggle("is-active", act);
            b.setAttribute("aria-pressed", String(act));
            if (act) activeGenderBtn = b;
        });
        window.BentoUI?.syncPill(document.getElementById("bt-gender-seg"), activeGenderBtn, { animate: true });

        // 2. La bàn SVG & thanh độ số
        renderCompassSvg(analysis);
        const numInput = document.getElementById("bt-facing-deg");
        const slider = document.getElementById("bt-deg-slider");
        if (numInput && document.activeElement !== numInput) numInput.value = String(deg);
        if (slider) slider.value = String(deg);

        // 3. Luận hướng nhà hiện tại & cầu nối sang Phi Tinh
        setText("bt-facing-24son", `${compass.label24} (${compass.facingDir.name} • ${deg}°)`);
        setText("bt-bridge-deg", `${deg}°`);
        document.getElementById("bt-phitinh-link")?.setAttribute("href", `./phitinh.html?mode=house&deg=${deg}`);

        const pill = document.getElementById("bt-facing-pill");
        if (pill) {
            pill.className = `bt-verdict-pill ${facingResult.isGood ? "is-good" : "is-bad"}`;
            pill.textContent = `${facingResult.starName} (${facingResult.isGood ? "Hướng Cát" : "Hướng Hung"})`;
        }

        const verdictBox = document.getElementById("bt-facing-verdict");
        if (verdictBox) {
            verdictBox.className = `bt-facing-box ${facingResult.isGood ? "is-good" : "is-bad"}`;
            verdictBox.innerHTML = `
                <h3>Hướng ${escapeHtml(compass.facingDir.name)} — Gặp cung ${escapeHtml(facingResult.starName)} (${escapeHtml(facingResult.star)})</h3>
                <p><strong>Trọng tâm:</strong> ${escapeHtml(facingResult.short)}. ${escapeHtml(facingResult.desc)}</p>
                <p><strong>Tọa sơn phía sau:</strong> Tọa ${escapeHtml(compass.sittingMtn)} (${escapeHtml(compass.sittingDir.name)} — cung ${escapeHtml(sittingResult.starName)}).</p>
                <p><strong>Gợi ý ứng dụng / Hóa giải:</strong> ${escapeHtml(facingResult.remedy)}</p>
            `;
        }

        // 4. Đối chiếu hướng này với người thân trong Hồ sơ
        const famBox = document.getElementById("bt-compare-family");
        if (famBox) {
            const profile = window.BatTrachEngine.getProfileAndFamily();
            if (!profile.isLoggedIn) {
                famBox.innerHTML = `<p class="bt-fam-note"><a href="./sign-in.html">Đăng nhập tài khoản</a> để xem nhanh hướng nhà ${compass.facingDir.name} (${deg}°) hợp hay kỵ với từng thành viên trong gia đình.</p>`;
            } else if (!profile.family.length) {
                famBox.innerHTML = `<p class="bt-fam-note">Chưa có người thân trong Hồ sơ. <a href="./profile.html#family">Thêm người thân tại đây</a> để đối chiếu hướng nhà cho cả nhà.</p>`;
            } else {
                famBox.innerHTML = profile.family
                    .map((fm) => {
                        const res = window.BatTrachEngine.analyzeBatTrach(fm.parsed.lunarYear, fm.gender, deg);
                        const f = res.facingResult;
                        return `
                            <span class="bt-fam-chip ${f.isGood ? "is-good" : "is-bad"}">
                                <span>${escapeHtml(fm.name)} (${escapeHtml(res.kua.name)})</span>
                                <em>${escapeHtml(f.starName)}</em>
                            </span>
                        `;
                    })
                    .join("");
            }
        }

        // 5. Lưới 8 hướng (lọc theo Tất cả / 4 Hướng Cát / 4 Hướng Hung)
        const dirGrid = document.getElementById("bt-dir-grid");
        if (dirGrid) {
            const ordered =
                activeDirFilter === "good"
                    ? goodSectors
                    : activeDirFilter === "bad"
                      ? badSectors
                      : [...goodSectors, ...badSectors];
            dirGrid.innerHTML = ordered
                .map(
                    (s) => `
                        <button type="button" class="bt-dir-card ${s.isCurrentFacing ? "is-active" : ""}" data-bt-pick-deg="${s.centerDeg}">
                            <div class="bt-dir-card__top">
                                <strong>${escapeHtml(s.dirName)} (${s.centerDeg}°)</strong>
                                <span class="bt-dir-card__tag ${s.isGood ? "is-good" : "is-bad"}">${escapeHtml(s.starName)}</span>
                            </div>
                            <span class="bt-dir-card__star">${escapeHtml(s.star)} • ${escapeHtml(s.short)}</span>
                            <p>Quẻ ${escapeHtml(s.trigram)} (${escapeHtml(s.range)}) — ${escapeHtml(s.desc)}</p>
                        </button>
                    `,
                )
                .join("");
        }

        // 6. Bố trí 6 không gian thực tế
        const roomsGrid = document.getElementById("bt-rooms-grid");
        if (roomsGrid) {
            roomsGrid.innerHTML = rooms
                .map(
                    (rm) => `
                        <article class="bt-room-card ${rm.status === "bad" ? "is-bad" : ""}">
                            <small>${escapeHtml(rm.rule)}</small>
                            <h3>${escapeHtml(rm.title)}</h3>
                            <div class="bt-room-card__best">${escapeHtml(rm.best)}</div>
                            <p>${escapeHtml(rm.note)}</p>
                        </article>
                    `,
                )
                .join("");
        }
    };

    const stopLiveCompass = () => {
        if (compassHandler) {
            window.removeEventListener("deviceorientationabsolute", compassHandler, true);
            window.removeEventListener("deviceorientation", compassHandler, true);
            compassHandler = null;
        }
        liveCompassOn = false;
        const btn = document.getElementById("bt-compass-btn");
        if (btn) {
            btn.classList.remove("is-active");
            btn.setAttribute("aria-pressed", "false");
            btn.innerHTML = `<i class="bt-sym bt-sym--compass" aria-hidden="true"></i><span>Đo bằng điện thoại</span>`;
        }
    };

    const toggleLiveCompass = async () => {
        const statusEl = document.getElementById("bt-compass-status");
        const btn = document.getElementById("bt-compass-btn");

        if (liveCompassOn) {
            stopLiveCompass();
            if (statusEl) statusEl.textContent = "Đã dừng cảm biến — bạn có thể chốt độ số hoặc chỉnh tay.";
            return;
        }

        if (!("DeviceOrientationEvent" in window)) {
            if (statusEl)
                statusEl.textContent = "Thiết bị này không có cảm biến la bàn — hãy dùng thanh kéo hoặc nhập độ số.";
            return;
        }

        try {
            if (typeof DeviceOrientationEvent.requestPermission === "function") {
                const perm = await DeviceOrientationEvent.requestPermission();
                if (perm !== "granted") {
                    if (statusEl) statusEl.textContent = "Bạn chưa cấp quyền cảm biến chuyển động/la bàn trên iOS.";
                    return;
                }
            }
        } catch (err) {
            if (statusEl) statusEl.textContent = "Không thể xin quyền la bàn (cần truy cập qua HTTPS trên điện thoại).";
            return;
        }

        let gotReading = false;
        let hasAbsoluteReading = false;
        compassHandler = (e) => {
            if (e.type === "deviceorientationabsolute" || e.absolute === true) {
                hasAbsoluteReading = true;
            } else if (hasAbsoluteReading && typeof e.webkitCompassHeading !== "number") {
                return;
            }
            let heading = null;
            if (typeof e.webkitCompassHeading === "number") {
                heading = e.webkitCompassHeading;
            } else if (typeof e.alpha === "number") {
                heading = (360 - e.alpha) % 360;
            }
            if (heading === null || Number.isNaN(heading)) return;
            gotReading = true;
            const rounded = ((Math.round(heading) % 360) + 360) % 360;
            const rawDiff = Math.abs(rounded - facingDeg);
            const angularDiff = Math.min(rawDiff, 360 - rawDiff);
            if (angularDiff >= 2) {
                facingDeg = rounded;
                renderAll();
            }
        };

        window.addEventListener("deviceorientationabsolute", compassHandler, true);
        window.addEventListener("deviceorientation", compassHandler, true);
        liveCompassOn = true;
        if (btn) {
            btn.classList.add("is-active");
            btn.setAttribute("aria-pressed", "true");
            btn.innerHTML = `<i class="bt-sym bt-sym--compass" aria-hidden="true"></i><span>Khóa hướng</span>`;
        }
        if (statusEl)
            statusEl.textContent = "Đang đo la bàn... Cầm ngang điện thoại hướng mặt ra cửa chính rồi bấm Khóa hướng.";

        setTimeout(() => {
            if (liveCompassOn && !gotReading && statusEl) {
                statusEl.textContent =
                    "Máy tính bàn / thiết bị này không trả tín hiệu từ trường — hãy kéo thanh độ số bên trên.";
            }
        }, 1800);
    };

    const initFromProfileAndUrl = () => {
        const params = new URLSearchParams(window.location.search);
        const degParam = Number(params.get("deg"));
        if (!Number.isNaN(degParam) && params.get("deg") !== null) {
            facingDeg = window.BatTrachEngine.normalizeDeg(degParam);
        }

        const profile = window.BatTrachEngine.getProfileAndFamily();
        const input = document.getElementById("bt-host-input");
        const preview = document.getElementById("bt-host-preview");
        const useBtn = document.getElementById("bt-use-profile-btn");

        if (profile.isLoggedIn && profile.selfParsed) {
            hostLunarYear = profile.selfParsed.lunarYear;
            hostGender = profile.selfGender;
            if (input) input.value = profile.selfParsed.solarStr || String(hostLunarYear);
            if (preview) {
                preview.className = "bt-host-preview is-valid";
                preview.textContent = `Đã tự đồng bộ từ Hồ sơ: ${profile.selfParsed.note}`;
            }
            if (useBtn) useBtn.hidden = false;
        } else {
            if (input) input.value = String(hostLunarYear);
            if (useBtn) useBtn.hidden = true;
        }
    };

    const bindEvents = () => {
        const hostInput = document.getElementById("bt-host-input");
        const preview = document.getElementById("bt-host-preview");

        hostInput?.addEventListener("input", () => {
            const val = hostInput.value.trim();
            if (!val) {
                preview.className = "bt-host-preview";
                preview.textContent = "Tự động đổi chuẩn năm Âm lịch nếu gia chủ sinh trước Tết Nguyên Đán.";
                return;
            }
            const parsed = window.BatTrachEngine.parseBirthInput(val);
            if (parsed) {
                hostLunarYear = parsed.lunarYear;
                preview.className = "bt-host-preview is-valid";
                preview.textContent = `Nhận diện: ${parsed.note}`;
                renderAll();
            } else {
                preview.className = "bt-host-preview is-error";
                preview.textContent = "Nhập năm Âm 4 chữ số (VD: 1986) hoặc ngày Dương dd/mm/yyyy.";
            }
        });

        document.getElementById("bt-host-form")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const parsed = window.BatTrachEngine.parseBirthInput(hostInput?.value || "");
            if (!parsed) {
                preview.className = "bt-host-preview is-error";
                preview.textContent = "Vui lòng nhập năm sinh hợp lệ (VD: 1986 hoặc 13/01/1987).";
                hostInput?.focus();
                return;
            }
            hostLunarYear = parsed.lunarYear;
            renderAll();
        });

        document.getElementById("bt-use-profile-btn")?.addEventListener("click", () => {
            initFromProfileAndUrl();
            renderAll();
        });

        document.querySelectorAll("[data-bt-gender]").forEach((btn) => {
            btn.addEventListener("click", () => {
                hostGender = btn.dataset.btGender;
                renderAll();
            });
        });

        document.querySelectorAll("[data-bt-dir-filter]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeDirFilter = btn.dataset.btDirFilter || "all";
                document.querySelectorAll("[data-bt-dir-filter]").forEach((b) => {
                    const act = b === btn;
                    b.classList.toggle("is-active", act);
                    b.setAttribute("aria-pressed", String(act));
                });
                window.BentoUI?.syncPill(document.getElementById("bt-dir-filter"), btn, { animate: true });
                renderAll();
            });
        });

        document.getElementById("bt-deg-slider")?.addEventListener("input", (e) => {
            if (liveCompassOn) stopLiveCompass();
            facingDeg = Number(e.target.value);
            renderAll();
        });

        document.getElementById("bt-facing-deg")?.addEventListener("input", (e) => {
            if (liveCompassOn) stopLiveCompass();
            const v = Number(e.target.value);
            if (!Number.isNaN(v)) {
                facingDeg = window.BatTrachEngine.normalizeDeg(v);
                renderAll();
            }
        });

        document.getElementById("bt-compass-btn")?.addEventListener("click", toggleLiveCompass);

        const selectDegFromEl = (el) => {
            const pick = el?.closest?.("[data-bt-pick-deg]");
            if (!pick) return;
            if (liveCompassOn) stopLiveCompass();
            facingDeg = Number(pick.dataset.btPickDeg);
            renderAll();
        };

        document.addEventListener("click", (e) => selectDegFromEl(e.target));
        document.addEventListener("keydown", (e) => {
            if (e.key !== "Enter" && e.key !== " ") return;
            const pick = e.target?.closest?.("g[data-bt-pick-deg]");
            if (!pick) return;
            e.preventDefault();
            selectDegFromEl(pick);
        });

        window.addEventListener("beforeunload", stopLiveCompass);
        const syncProfileChanges = () => {
            initFromProfileAndUrl();
            renderAll();
        };
        window.addEventListener("reminder-updated", syncProfileChanges);
        window.addEventListener("storage", (e) => {
            if (e.key === "feng_shui_user_session" || e.key === "feng_shui_family_members") {
                syncProfileChanges();
            }
        });
    };

    const boot = () => {
        if (document.body.dataset.page !== "battrach" || !window.BatTrachEngine) return;
        initFromProfileAndUrl();
        bindEvents();
        renderAll();
        requestAnimationFrame(() => {
            window.BentoUI?.initSlidingPills(document);
            window.BentoUI?.syncPill(document.getElementById("bt-gender-seg"), null, { animate: false });
            window.BentoUI?.syncPill(document.getElementById("bt-dir-filter"), null, { animate: false });
        });
    };

    document.addEventListener("DOMContentLoaded", boot);
})();
