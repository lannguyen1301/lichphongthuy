// assets/js/battrach-ui.js
// Điều khiển trang Xem Hướng Nhà & La Bàn Bát Trạch (battrach.html):
// - Vẽ La Bàn Bát Quái SVG 8 cung tương tác (bấm chọn cung, kéo độ số 0°–359° hoặc đo cảm biến điện thoại)
// - Tự đồng bộ tuổi & giới tính từ Hồ sơ, đối chiếu hướng nhà với toàn bộ người thân
// - Nối thẳng sang Huyền Không Phi Tinh (phitinh.html?mode=house&deg=...) theo đúng độ số đang xem
(() => {
    let hostLunarYear = 1986;
    let hostGender = "male";
    let facingDeg = 180;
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

    const renderCompassSvg = (analysis) => {
        const svg = document.getElementById("bt-wheel-svg");
        if (!svg) return;

        const cx = 180;
        const cy = 180;
        const rInner = 64;
        const rOuter = 160;

        const sectorsSvg = analysis.sectors
            .map((s) => {
                const startDeg = s.centerDeg - 22.5;
                const endDeg = s.centerDeg + 22.5;
                const d = describeSectorPath(cx, cy, rInner, rOuter, startDeg, endDeg);

                const fill = s.isCurrentFacing
                    ? s.isGood
                        ? "color-mix(in srgb, var(--color-success) 26%, var(--body-bg))"
                        : "color-mix(in srgb, var(--color-danger) 24%, var(--body-bg))"
                    : s.isGood
                      ? "color-mix(in srgb, var(--color-success) 11%, var(--bg-surface))"
                      : "color-mix(in srgb, var(--color-danger) 9%, var(--bg-surface))";

                const stroke = s.isCurrentFacing ? "var(--primary-color)" : "var(--border-color)";
                const strokeW = s.isCurrentFacing ? 2.5 : 1.2;

                const dirPos = polarToCartesian(cx, cy, 134, s.centerDeg);
                const starPos = polarToCartesian(cx, cy, 102, s.centerDeg);
                const starColor = s.isGood ? "var(--color-success)" : "var(--color-danger)";

                return `
                    <g class="bt-sector" data-bt-pick-deg="${s.centerDeg}" role="button" tabindex="0" aria-label="Chọn hướng ${escapeHtml(s.name)} (${escapeHtml(s.name)})">
                        <path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />
                        <text x="${dirPos.x.toFixed(1)}" y="${dirPos.y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" class="bt-sector-label">${escapeHtml(s.short)}</text>
                        <text x="${starPos.x.toFixed(1)}" y="${starPos.y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" class="bt-sector-star" fill="${starColor}">${escapeHtml(s.name)}</text>
                    </g>
                `;
            })
            .join("");

        // Kim chỉ hướng nhà (quay theo facingDeg)
        const needleTip = polarToCartesian(cx, cy, 152, analysis.compass.deg);
        const needleTail = polarToCartesian(cx, cy, 52, (analysis.compass.deg + 180) % 360);

        svg.innerHTML = `
            <circle cx="${cx}" cy="${cy}" r="168" fill="none" stroke="var(--border-color)" stroke-width="1" stroke-dasharray="4 4" />
            ${sectorsSvg}
            <circle cx="${cx}" cy="${cy}" r="${rInner}" fill="var(--body-bg)" stroke="var(--border-color)" stroke-width="1.5" />
            <line x1="${needleTail.x.toFixed(1)}" y1="${needleTail.y.toFixed(1)}" x2="${needleTip.x.toFixed(1)}" y2="${needleTip.y.toFixed(1)}" stroke="var(--primary-color)" stroke-width="3" stroke-linecap="round" />
            <circle cx="${needleTip.x.toFixed(1)}" cy="${needleTip.y.toFixed(1)}" r="5.5" fill="var(--primary-color)" />
            <circle cx="${cx}" cy="${cy}" r="28" fill="var(--bg-surface)" stroke="var(--primary-color)" stroke-width="2" />
            <text x="${cx}" y="${cy - 5}" text-anchor="middle" font-size="14" font-weight="800" fill="var(--primary-color)">${analysis.compass.deg}°</text>
            <text x="${cx}" y="${cy + 13}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-muted)">${escapeHtml(analysis.compass.facingDir.short)}</text>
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

        // Đồng bộ nút giới tính
        document.querySelectorAll("[data-bt-gender]").forEach((b) => {
            const act = b.dataset.btGender === hostGender;
            b.classList.toggle("is-active", act);
            b.setAttribute("aria-pressed", String(act));
        });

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
            pill.textContent = `${facingResult.name} (${facingResult.isGood ? "Hướng Cát" : "Hướng Hung"})`;
        }

        const verdictBox = document.getElementById("bt-facing-verdict");
        if (verdictBox) {
            verdictBox.className = `bt-facing-box ${facingResult.isGood ? "is-good" : "is-bad"}`;
            verdictBox.innerHTML = `
                <h3>Hướng ${escapeHtml(compass.facingDir.name)} — Gặp cung ${escapeHtml(facingResult.name)} (${escapeHtml(facingResult.star)})</h3>
                <p><strong>Trọng tâm:</strong> ${escapeHtml(facingResult.short)}. ${escapeHtml(facingResult.desc)}</p>
                <p><strong>Tọa sơn phía sau:</strong> Tọa ${escapeHtml(compass.sittingMtn)} (${escapeHtml(compass.sittingDir.name)} — cung ${escapeHtml(sittingResult.name)}).</p>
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
                                <em>${escapeHtml(f.name)}</em>
                            </span>
                        `;
                    })
                    .join("");
            }
        }

        // 5. Lưới 8 hướng (4 Cát + 4 Hung)
        const dirGrid = document.getElementById("bt-dir-grid");
        if (dirGrid) {
            const ordered = [...goodSectors, ...badSectors];
            dirGrid.innerHTML = ordered
                .map(
                    (s) => `
                        <button type="button" class="bt-dir-card ${s.isCurrentFacing ? "is-active" : ""}" data-bt-pick-deg="${s.centerDeg}">
                            <div class="bt-dir-card__top">
                                <strong>${escapeHtml(s.name)}</strong>
                                <span class="bt-dir-card__tag ${s.isGood ? "is-good" : "is-bad"}">${escapeHtml(s.name === "" ? "" : s.isGood ? "Cát" : "Hung")}</span>
                            </div>
                            <span class="bt-dir-card__star">${escapeHtml(s.star.split(" ")[0])} • ${escapeHtml(s.short)}</span>
                            <p>Quẻ ${escapeHtml(s.trigram)} (${escapeHtml(s.range)}) — <strong>${escapeHtml(s.isGood ? "Tốt" : "Nên tránh")}:</strong> ${escapeHtml(s.name === s.name ? s.desc.slice(0, 92) : "")}...</p>
                        </button>
                    `,
                )
                .join("");
            // Hiển thị rõ tên Du Niên trên từng thẻ hướng
            dirGrid.innerHTML = ordered
                .map(
                    (s) => `
                        <button type="button" class="bt-dir-card ${s.isCurrentFacing ? "is-active" : ""}" data-bt-pick-deg="${s.centerDeg}">
                            <div class="bt-dir-card__top">
                                <strong>${escapeHtml(s.name)} (${s.centerDeg}°)</strong>
                                <span class="bt-dir-card__tag ${s.isGood ? "is-good" : "is-bad"}">${escapeHtml(s.isGood ? "Cát" : "Hung")}</span>
                            </div>
                            <span class="bt-dir-card__star">${escapeHtml(s.star)} — ${escapeHtml(s.short)}</span>
                            <p>${escapeHtml(s.desc)}</p>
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

    // Cảm biến La Bàn trực tiếp trên điện thoại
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
        compassHandler = (e) => {
            let heading = null;
            if (typeof e.webkitCompassHeading === "number") {
                heading = e.webkitCompassHeading;
            } else if (typeof e.alpha === "number") {
                heading = (360 - e.alpha) % 360;
            }
            if (heading === null || Number.isNaN(heading)) return;
            gotReading = true;
            const rounded = Math.round(heading) % 360;
            if (Math.abs(rounded - facingDeg) >= 2) {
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
                preview.className = "bt-host-preview is-valid";
                preview.textContent = `Nhận diện: ${parsed.note}`;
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

        document.addEventListener("click", (e) => {
            const pick = e.target.closest("[data-bt-pick-deg]");
            if (!pick) return;
            if (liveCompassOn) stopLiveCompass();
            facingDeg = Number(pick.dataset.btPickDeg);
            renderAll();
        });

        window.addEventListener("beforeunload", stopLiveCompass);
        window.addEventListener("reminder-updated", () => {
            initFromProfileAndUrl();
            renderAll();
        });
    };

    const boot = () => {
        if (document.body.dataset.page !== "battrach" || !window.BatTrachEngine) return;
        initFromProfileAndUrl();
        bindEvents();
        renderAll();
    };

    document.addEventListener("DOMContentLoaded", boot);
})();
