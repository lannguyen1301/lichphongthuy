// assets/js/utilities/util-clock.js
// Mục 1 Bento (Lazy-loaded qua templates/utilities/clock.html):
// Stopwatch (Space/L) • Countdown (Title tab, cảnh báo 10s cuối, chuông rung) • Alarm (gạt mượt, lặp 1 chạm, sửa nhanh)
// Toàn bộ icon nút dùng chuẩn .util-ico SVG (play, pause, flag, rotate-ccw)
(() => {
    const Hub = window.UtilHub;
    if (!Hub) return;

    const { pad, escapeHtml, setText, playSoundEffect, stopCurrentAudio, isAudioPlaying } = Hub;

    const ALARMS_STORAGE_KEY = "feng_shui_util_alarms_v1";
    const CD_HISTORY_STORAGE_KEY = "feng_shui_util_cd_history_v1";
    const RING_CIRCUMFERENCE = 2 * Math.PI * 116; // viewBox 260, r = 116 -> ~728.85

    const ALARM_REPEAT_MODES = ["Hằng ngày", "Thứ 2 – Thứ 6", "Cuối tuần (T7, CN)", "Chỉ một lần"];

    const DEFAULT_ALARMS = [
        {
            id: 1,
            hour: 6,
            minute: 30,
            title: "Dậy học bài & Tập thể dục",
            repeat: "Hằng ngày",
            enabled: true,
        },
    ];

    const ICON_REPEAT_IMG = `<img src="./assets/icons/repeat.svg" alt="" aria-hidden="true" class="util-alarm-item__meta-icon" />`;
    const BASE_DOC_TITLE = document.title;

    const ico = (name, size = "sm") =>
        `<i class="util-ico${size ? ` util-ico--${size}` : ""} util-ico--${name}" aria-hidden="true"></i>`;

    const btnHtml = (iconName, label) => `${ico(iconName)}<span>${label}</span>`;

    const loadStoredList = (key, fallback) => {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return fallback;
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : fallback;
        } catch (err) {
            return fallback;
        }
    };

    const saveStoredList = (key, list) => {
        try {
            localStorage.setItem(key, JSON.stringify(list));
        } catch (err) {
            // Bỏ qua nếu bộ nhớ trình duyệt đầy
        }
    };

    let customCountdownAudioUrl = "";
    let customAlarmAudioUrl = "";

    let swTimer = null;
    let swStartTime = 0;
    let swElapsedMs = 0;
    let swRunning = false;
    let swLaps = [];

    let cdTimer = null;
    let cdTotalSec = 300;
    let cdRemainingSec = 300;
    let cdRunning = false;
    let cdHistory = loadStoredList(CD_HISTORY_STORAGE_KEY, []);

    let alarmsList = loadStoredList(ALARMS_STORAGE_KEY, DEFAULT_ALARMS);
    let editingAlarmId = null;
    let alarmClockInterval = null;
    let toggleSortTimer = null;
    let repeatSpinTimer = null;
    let testSoundResetTimer = null;
    let isShortcutsBound = false;
    const triggeredAlarmMinuteMap = new Map();

    // ==================== 1.1. HELPERS STOPWATCH ====================
    const formatStopwatch = (ms) => {
        const safeMs = Math.max(0, ms);
        const totalSec = Math.floor(safeMs / 1000);
        const h = Math.floor(totalSec / 3600);
        const m = Math.floor((totalSec % 3600) / 60);
        const s = totalSec % 60;
        const centi = Math.floor((safeMs % 1000) / 10);
        return {
            main: `${pad(h)}:${pad(m)}:${pad(s)}`,
            ms: `.${pad(centi)}`,
            compact: h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}.${pad(centi)}`,
        };
    };

    const setStopwatchState = (state) => {
        const root = document.getElementById("sw-bento-root");
        const badge = document.getElementById("sw-head-badge");
        if (root) root.dataset.clockState = state;
        if (badge) badge.dataset.clockState = state;
    };

    const renderStopwatchLaps = () => {
        const body = document.getElementById("sw-laps-body");
        if (!body) return;

        setText("sw-stat-count", pad(swLaps.length));

        if (!swLaps.length) {
            setText("sw-stat-best", "--:--.--");
            setText("sw-stat-best-tag", "Chưa có");
            setText("sw-stat-worst", "--:--.--");
            setText("sw-stat-worst-tag", "Chưa có");
            setText("sw-stat-avg", "--:--.--");
            body.innerHTML = `<p class="util-data-table__empty">Chưa có vòng nào. Nhấn <strong>Bắt đầu</strong> và <strong>Ngắt (Vòng)</strong> để xem phân tích tốc độ.</p>`;
            return;
        }

        let bestLap = swLaps[0];
        let worstLap = swLaps[0];
        let sumLapMs = 0;

        swLaps.forEach((l) => {
            sumLapMs += l.lapMs;
            if (l.lapMs < bestLap.lapMs) bestLap = l;
            if (l.lapMs > worstLap.lapMs) worstLap = l;
        });

        const avgMs = sumLapMs / swLaps.length;
        const maxLapMs = Math.max(1, worstLap.lapMs);

        setText("sw-stat-best", formatStopwatch(bestLap.lapMs).compact);
        setText("sw-stat-best-tag", `Vòng #${pad(bestLap.idx)}`);
        setText("sw-stat-worst", formatStopwatch(worstLap.lapMs).compact);
        setText("sw-stat-worst-tag", `Vòng #${pad(worstLap.idx)}`);
        setText("sw-stat-avg", formatStopwatch(avgMs).compact);

        body.innerHTML = swLaps
            .map((l) => {
                let rank = "normal";
                let rankLabel = "";
                if (swLaps.length >= 2 && l.idx === bestLap.idx) {
                    rank = "best";
                    rankLabel = "Nhanh nhất";
                } else if (swLaps.length >= 2 && l.idx === worstLap.idx) {
                    rank = "worst";
                    rankLabel = "Chậm nhất";
                }
                const ratio = Math.max(10, Math.round((l.lapMs / maxLapMs) * 100));

                return `
                    <div class="util-sw-lap-row" role="listitem" data-lap-rank="${rank}">
                        <div class="util-sw-lap-row__top">
                            <span class="util-sw-lap-row__left">
                                <strong>Vòng #${pad(l.idx)}</strong>
                                ${rankLabel ? `<span class="util-sw-lap-row__badge">${rankLabel}</span>` : ""}
                            </span>
                            <div class="util-sw-lap-row__times">
                                <span>+${l.lapStr}</span>
                                <small>${l.totalStr}</small>
                            </div>
                        </div>
                        <div class="util-sw-lap-row__bar" aria-hidden="true">
                            <div class="util-sw-lap-row__bar-fill" style="--lap-ratio:${ratio}%"></div>
                        </div>
                    </div>
                `;
            })
            .join("");
    };

    // ==================== 1.2. HELPERS COUNTDOWN ====================
    const syncDocumentTitle = (sec, active = false) => {
        if (!active) {
            document.title = BASE_DOC_TITLE;
            return;
        }
        const safeSec = Math.max(0, sec);
        const h = Math.floor(safeSec / 3600);
        const m = Math.floor((safeSec % 3600) / 60);
        const s = safeSec % 60;
        const clockStr = h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
        const title = document.getElementById("cd-input-title")?.value.trim() || "Đếm ngược";
        document.title = `[${clockStr}] ${title}`;
    };

    const syncCountdownVisual = (sec, total = cdTotalSec) => {
        const safeSec = Math.max(0, sec);
        const h = Math.floor(safeSec / 3600);
        const m = Math.floor((safeSec % 3600) / 60);
        const s = safeSec % 60;
        setText("cd-display-digits", `${pad(h)}:${pad(m)}:${pad(s)}`);

        const ratio = total > 0 ? Math.min(1, Math.max(0, safeSec / total)) : 0;
        const pct = Math.round(ratio * 100);
        setText("cd-progress-pct", `${pct}%`);

        const ring = document.getElementById("cd-progress-ring");
        if (ring) {
            ring.style.strokeDasharray = String(RING_CIRCUMFERENCE);
            ring.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));
        }

        const root = document.getElementById("cd-bento-root");
        if (root) {
            const isWarning = cdRunning && safeSec > 0 && safeSec <= 10;
            root.dataset.clockWarning = String(isWarning);
        }

        syncDocumentTitle(safeSec, cdRunning);
    };

    const setCountdownState = (state) => {
        const root = document.getElementById("cd-bento-root");
        const badge = document.getElementById("cd-status-badge");
        const doneBell = document.getElementById("cd-done-bell");
        if (root) {
            root.dataset.clockState = state;
            if (state !== "running") root.dataset.clockWarning = "false";
        }
        if (badge) badge.dataset.clockState = state;
        if (doneBell) doneBell.hidden = state !== "done";
        if (state !== "running") syncDocumentTitle(0, false);
    };

    const renderCountdownHistory = () => {
        const histBody = document.getElementById("cd-history-body");
        const clearBtn = document.getElementById("cd-clear-history-btn");
        if (clearBtn) clearBtn.hidden = !cdHistory.length;
        if (!histBody) return;

        if (!cdHistory.length) {
            histBody.innerHTML = `<p class="util-data-table__empty">Chưa có dữ liệu hẹn giờ. Nhấn <strong>Bắt đầu hẹn giờ</strong> để lưu phiên đầu tiên.</p>`;
            return;
        }
        histBody.innerHTML = cdHistory
            .slice(0, 6)
            .map(
                (item) => `
                    <article class="util-cd-history-tile">
                        <div class="util-cd-history-tile__info">
                            <strong>${escapeHtml(item.title)}</strong>
                            <small>${item.duration} • Lúc ${item.startedAt}</small>
                        </div>
                        <button
                            type="button"
                            class="util-cd-history-tile__replay"
                            data-cd-replay-sec="${item.seconds}"
                            data-cd-replay-title="${escapeHtml(item.title)}"
                            title="Nạp lại mốc ${item.duration}"
                        >
                            ${ico("rotate-ccw")}
                            <span>Nạp lại</span>
                        </button>
                    </article>
                `,
            )
            .join("");
    };

    // ==================== 1.3. HELPERS ALARM ====================
    const isAlarmScheduledOnDay = (repeat, jsDayOfWeek) => {
        if (repeat === "Thứ 2 – Thứ 6") return jsDayOfWeek >= 1 && jsDayOfWeek <= 5;
        if (repeat === "Cuối tuần (T7, CN)") return jsDayOfWeek === 0 || jsDayOfWeek === 6;
        return true;
    };

    const getNextRepeatMode = (current) => {
        const idx = ALARM_REPEAT_MODES.indexOf(current);
        return ALARM_REPEAT_MODES[(idx + 1) % ALARM_REPEAT_MODES.length];
    };

    const getMinutesUntilAlarm = (alarm, now = new Date()) => {
        const nowMin = now.getHours() * 60 + now.getMinutes();
        const targetMin = alarm.hour * 60 + alarm.minute;

        for (let dayOffset = 0; dayOffset <= 7; dayOffset++) {
            const candidateDow = (now.getDay() + dayOffset) % 7;
            if (!isAlarmScheduledOnDay(alarm.repeat, candidateDow)) continue;
            const diff = dayOffset * 24 * 60 + (targetMin - nowMin);
            if (diff > 0) return diff;
        }
        return 24 * 60;
    };

    const formatRemainMinutes = (mins) => {
        const days = Math.floor(mins / (24 * 60));
        const remAfterDays = mins % (24 * 60);
        const h = Math.floor(remAfterDays / 60);
        const m = remAfterDays % 60;
        if (days > 0) return `Còn ${days} ngày ${h} giờ`;
        if (h === 0) return `Còn ${m} phút`;
        if (m === 0) return `Còn ${h} giờ`;
        return `Còn ${h} giờ ${m} phút`;
    };

    const getAlarmPeriodMeta = (hour) => {
        if (hour >= 5 && hour < 11) return { key: "morning", label: "Buổi sáng" };
        if (hour >= 11 && hour < 14) return { key: "noon", label: "Buổi trưa" };
        if (hour >= 14 && hour < 18) return { key: "afternoon", label: "Buổi chiều" };
        if (hour >= 18 && hour < 22) return { key: "evening", label: "Buổi tối" };
        return { key: "night", label: "Đêm khuya" };
    };

    const computeAlarmBentoSpans = (count) => {
        if (count <= 0) return [];
        if (count === 1) return [12];
        if (count === 2) return [7, 5];

        const spans = [7, 5];
        const rem = count - 2;

        if (rem === 1) {
            spans.push(12);
        } else if (rem === 2) {
            spans.push(5, 7);
        } else if (rem === 4) {
            spans.push(5, 7, 7, 5);
        } else {
            const mod = rem % 3;
            const tripleCount = mod === 1 ? rem - 4 : rem - mod;
            for (let i = 0; i < tripleCount; i++) spans.push(4);
            if (mod === 2) spans.push(5, 7);
            else if (mod === 1) spans.push(5, 7, 7, 5);
        }
        return spans;
    };

    const setAlarmRepeatDropdownValue = (repeatVal) => {
        const safeVal = ALARM_REPEAT_MODES.includes(repeatVal) ? repeatVal : "Hằng ngày";
        const textEl = document.getElementById("al-repeat-text");
        if (textEl) {
            textEl.textContent = safeVal;
            textEl.dataset.repeatVal = safeVal;
        }
        document.querySelectorAll("[data-al-repeat]").forEach((b) => {
            const isSel = b.dataset.alRepeat === safeVal;
            b.classList.toggle("is-selected", isSel);
            b.setAttribute("aria-selected", String(isSel));
        });
    };

    const syncAlarmComposerPreview = ({ padInputs = false } = {}) => {
        const hEl = document.getElementById("al-input-hour");
        const mEl = document.getElementById("al-input-minute");
        const h = Math.min(23, Math.max(0, Number(hEl?.value || 0)));
        const m = Math.min(59, Math.max(0, Number(mEl?.value || 0)));
        if (padInputs) {
            if (hEl) hEl.value = pad(h);
            if (mEl) mEl.value = pad(m);
        }
        setText("al-preview-time", `${pad(h)}:${pad(m)}`);
    };

    const exitAlarmEditMode = () => {
        editingAlarmId = null;
        const composer = document.getElementById("al-composer-box");
        const cancelBtn = document.getElementById("al-cancel-edit-btn");
        const addBtn = document.getElementById("al-add-btn");
        if (composer) composer.dataset.editing = "false";
        if (cancelBtn) cancelBtn.hidden = true;
        if (addBtn) addBtn.innerHTML = "<span>+ Lưu báo thức</span>";
        setText("al-composer-mode-label", "Thiết lập giờ báo thức");
        document.querySelectorAll(".util-alarm-item[data-editing='true']").forEach((el) => {
            el.dataset.editing = "false";
        });
    };

    const enterAlarmEditMode = (alarm) => {
        if (!alarm) return;
        editingAlarmId = alarm.id;

        const hEl = document.getElementById("al-input-hour");
        const mEl = document.getElementById("al-input-minute");
        const titleEl = document.getElementById("al-input-title");
        const composer = document.getElementById("al-composer-box");
        const cancelBtn = document.getElementById("al-cancel-edit-btn");
        const addBtn = document.getElementById("al-add-btn");

        if (hEl) hEl.value = pad(alarm.hour);
        if (mEl) mEl.value = pad(alarm.minute);
        if (titleEl) titleEl.value = alarm.title || "";
        setAlarmRepeatDropdownValue(alarm.repeat || "Hằng ngày");
        syncAlarmComposerPreview({ padInputs: true });

        if (composer) {
            composer.dataset.editing = "true";
            composer.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        if (cancelBtn) cancelBtn.hidden = false;
        if (addBtn) addBtn.innerHTML = "<span>Cập nhật báo thức</span>";
        setText("al-composer-mode-label", `Đang sửa báo thức ${pad(alarm.hour)}:${pad(alarm.minute)}`);

        document.querySelectorAll(".util-alarm-item").forEach((el) => {
            el.dataset.editing = String(Number(el.dataset.alarmId) === editingAlarmId);
        });
    };

    const updateAlarmHeroSummary = (now = new Date()) => {
        const heroEl = document.getElementById("al-next-hero");
        const activeAlarms = alarmsList
            .filter((a) => a.enabled)
            .map((a) => ({ ...a, remainMin: getMinutesUntilAlarm(a, now) }))
            .sort((a, b) => a.remainMin - b.remainMin);

        const nextAlarm = activeAlarms[0] || null;

        setText("al-active-count", `${activeAlarms.length} đang bật`);
        setText(
            "al-total-hint",
            alarmsList.length
                ? `${alarmsList.length} báo thức • Bấm giờ để sửa nhanh • Bấm chế độ lặp để đổi 1 chạm`
                : "Chưa có báo thức",
        );

        if (heroEl) heroEl.dataset.empty = String(!nextAlarm);
        if (nextAlarm) {
            setText("al-next-time", `${pad(nextAlarm.hour)}:${pad(nextAlarm.minute)}`);
            setText("al-next-title", nextAlarm.title);
            setText("al-next-countdown", `${formatRemainMinutes(nextAlarm.remainMin)} nữa đổ chuông`);
        } else {
            setText("al-next-time", "--:--");
            setText("al-next-title", "Chưa có báo thức nào đang bật");
            setText("al-next-countdown", "Bật hoặc thêm báo thức ở bên phải");
        }

        return nextAlarm;
    };

    const renderAlarmsList = () => {
        const container = document.getElementById("al-list-container");
        if (!container) return;

        const now = new Date();
        const nextAlarm = updateAlarmHeroSummary(now);

        if (!alarmsList.length) {
            container.innerHTML = `<p class="util-data-table__empty">Chưa có báo thức nào. Thiết lập giờ và nhấn <strong>+ Lưu báo thức</strong> ở trên.</p>`;
            return;
        }

        const sortedAlarms = [...alarmsList].sort((a, b) => {
            if (a.enabled !== b.enabled) return a.enabled ? -1 : 1;
            return getMinutesUntilAlarm(a, now) - getMinutesUntilAlarm(b, now);
        });

        const bentoSpans = computeAlarmBentoSpans(sortedAlarms.length);

        container.innerHTML = sortedAlarms
            .map((a, idx) => {
                const isNext = Boolean(nextAlarm && a.id === nextAlarm.id);
                const isEditing = editingAlarmId === a.id;
                const remainMin = getMinutesUntilAlarm(a, now);
                const period = getAlarmPeriodMeta(a.hour);
                const timeStr = `${pad(a.hour)}:${pad(a.minute)}`;
                const colSpan = bentoSpans[idx] || 4;
                const repeatLabel = a.repeat || "Hằng ngày";

                return `
                    <article
                        class="util-alarm-item ${a.enabled ? "" : "is-disabled"}"
                        data-alarm-id="${a.id}"
                        data-is-next="${isNext}"
                        data-editing="${isEditing}"
                        data-bento-span="${colSpan}"
                        data-alarm-period="${period.key}"
                    >
                        <div class="util-alarm-item__head">
                            <span class="util-alarm-item__period">${period.label}</span>
                            ${isNext ? `<span class="util-alarm-item__next-tag">Sắp kêu</span>` : ""}
                        </div>

                        <div class="util-alarm-item__main">
                            <button
                                type="button"
                                class="util-alarm-item__edit-trigger"
                                data-edit-alarm="${a.id}"
                                aria-label="Chỉnh sửa báo thức ${timeStr} - ${escapeHtml(a.title)}"
                                title="Bấm để nạp lên khung phía trên chỉnh sửa"
                            >
                                <strong class="util-alarm-item__time">${timeStr}</strong>
                                <span class="util-alarm-item__title">${escapeHtml(a.title)}</span>
                            </button>
                            <span class="util-alarm-item__remain">
                                ${a.enabled ? formatRemainMinutes(remainMin) : "Đang tạm tắt"}
                            </span>
                        </div>

                        <footer class="util-alarm-item__foot">
                            <button
                                type="button"
                                class="util-alarm-item__meta"
                                data-cycle-repeat="${a.id}"
                                aria-label="Chế độ lặp: ${escapeHtml(repeatLabel)}. Bấm để đổi sang chế độ tiếp theo"
                                title="Bấm để đổi nhanh chế độ lặp lại"
                            >
                                ${ICON_REPEAT_IMG}
                                <span>${escapeHtml(repeatLabel)}</span>
                            </button>
                            <div class="util-alarm-item__right">
                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked="${a.enabled}"
                                    class="util-alarm-item__toggle ${a.enabled ? "is-on" : ""}"
                                    data-toggle-alarm="${a.id}"
                                    aria-label="Bật hoặc tắt báo thức ${timeStr}"
                                    title="Bật / Tắt báo thức ${timeStr}"
                                ></button>
                                <button
                                    type="button"
                                    class="util-alarm-item__del"
                                    data-del-alarm="${a.id}"
                                    aria-label="Xóa báo thức ${timeStr}"
                                    title="Xóa báo thức"
                                >
                                    <img
                                        src="./assets/icons/trash.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="util-alarm-item__del-icon"
                                    />
                                </button>
                            </div>
                        </footer>
                    </article>
                `;
            })
            .join("");
    };

    const toggleTestSound = (btnEl, customUrl, soundIconId) => {
        if (!btnEl) return;

        const setBtnLabel = (btn, text) => {
            const span = btn.querySelector("span");
            if (span) span.textContent = text;
        };

        const resetAllTestState = () => {
            clearTimeout(testSoundResetTimer);
            document.querySelectorAll("#cd-test-sound-btn, #al-test-sound-btn").forEach((b) => {
                b.dataset.testing = "false";
                setBtnLabel(b, "Nghe thử");
            });
            document.querySelectorAll("#cd-sound-icon, #al-sound-icon").forEach((icon) => {
                icon.classList.remove("is-ringing");
            });
        };

        if (btnEl.dataset.testing === "true" && isAudioPlaying()) {
            stopCurrentAudio();
            resetAllTestState();
            return;
        }

        resetAllTestState();
        btnEl.dataset.testing = "true";
        document.getElementById(soundIconId)?.classList.add("is-ringing");

        if (customUrl) {
            setBtnLabel(btnEl, "Dừng nhạc");
            playSoundEffect(customUrl, { onEnded: resetAllTestState });
        } else {
            playSoundEffect("");
            testSoundResetTimer = setTimeout(resetAllTestState, 1000);
        }
    };

    // ==================== 1.4. PHÍM TẮT NHANH (SPACE / L) ====================
    const bindKeyboardShortcuts = () => {
        if (isShortcutsBound) return;
        isShortcutsBound = true;

        document.addEventListener("keydown", (e) => {
            if (e.ctrlKey || e.metaKey || e.altKey) return;

            const mainEl = document.getElementById("main");
            if (!mainEl || mainEl.dataset.activeCat !== "clock") return;

            const modal = document.getElementById("util-detail-modal");
            const searchModal = document.getElementById("quick-search-modal");
            if ((modal && !modal.hidden) || (searchModal && !searchModal.hidden)) return;

            const tag = e.target?.tagName?.toLowerCase();
            if (tag === "input" || tag === "textarea" || tag === "select" || e.target?.isContentEditable) return;

            const activeSub = mainEl.dataset.activeSub;
            if (e.code === "Space") {
                if (activeSub === "stopwatch") {
                    e.preventDefault();
                    document.getElementById("sw-start-btn")?.click();
                } else if (activeSub === "timer") {
                    e.preventDefault();
                    document.getElementById("cd-start-btn")?.click();
                }
            } else if (e.key.toLowerCase() === "l" && activeSub === "stopwatch") {
                const lapBtn = document.getElementById("sw-lap-btn");
                if (lapBtn && !lapBtn.disabled) {
                    e.preventDefault();
                    lapBtn.click();
                }
            }
        });
    };

    // ==================== ĐĂNG KÝ MODULE THEO KHÓA "clock" ====================
    Hub.registerModule("clock", () => {
        const swStartBtn = document.getElementById("sw-start-btn");
        const swLapBtn = document.getElementById("sw-lap-btn");
        const swResetBtn = document.getElementById("sw-reset-btn");
        const cdStartBtn = document.getElementById("cd-start-btn");
        const cdResetBtn = document.getElementById("cd-reset-btn");

        // Quy chuẩn toàn bộ 5 nút khởi đầu từ ký tự sang SVG .util-ico ngay khi nạp template
        if (swStartBtn) swStartBtn.innerHTML = btnHtml("play", "Bắt đầu");
        if (swLapBtn) swLapBtn.innerHTML = btnHtml("flag", "Ngắt (Vòng)");
        if (swResetBtn) swResetBtn.innerHTML = btnHtml("rotate-ccw", "Đặt lại");
        if (cdStartBtn) cdStartBtn.innerHTML = btnHtml("play", "Bắt đầu hẹn giờ");
        if (cdResetBtn) cdResetBtn.innerHTML = btnHtml("rotate-ccw", "Đặt lại");

        renderStopwatchLaps();
        syncCountdownVisual(cdRemainingSec, cdTotalSec);
        renderCountdownHistory();
        syncAlarmComposerPreview({ padInputs: true });
        renderAlarmsList();
        bindKeyboardShortcuts();

        // ---------- 1.1. ĐỒNG HỒ BẤM GIỜ ----------
        if (swStartBtn) {
            swStartBtn.onclick = () => {
                if (!swRunning) {
                    swRunning = true;
                    swStartTime = performance.now() - swElapsedMs;
                    swStartBtn.innerHTML = btnHtml("pause", "Tạm dừng");
                    if (swLapBtn) swLapBtn.disabled = false;
                    setStopwatchState("running");
                    setText("sw-status-text", "Đang bấm giờ...");
                    setText("sw-head-badge", "Đang chạy");
                    swTimer = setInterval(() => {
                        swElapsedMs = performance.now() - swStartTime;
                        const fmt = formatStopwatch(swElapsedMs);
                        setText("sw-main-display", fmt.main);
                        setText("sw-ms-display", fmt.ms);
                    }, 30);
                } else {
                    swRunning = false;
                    clearInterval(swTimer);
                    swStartBtn.innerHTML = btnHtml("play", "Tiếp tục");
                    setStopwatchState("paused");
                    setText("sw-status-text", "Đang tạm dừng");
                    setText("sw-head-badge", "Tạm dừng");
                }
            };
        }

        if (swLapBtn) {
            swLapBtn.onclick = () => {
                if (!swRunning) return;
                const prevTotalMs = swLaps[0]?.totalMs || 0;
                const lapMs = Math.max(10, swElapsedMs - prevTotalMs);
                const lapFmt = formatStopwatch(lapMs);
                const totalFmt = formatStopwatch(swElapsedMs);
                swLaps.unshift({
                    idx: swLaps.length + 1,
                    lapMs,
                    totalMs: swElapsedMs,
                    lapStr: `${lapFmt.main}${lapFmt.ms}`,
                    totalStr: `${totalFmt.main}${totalFmt.ms}`,
                });
                renderStopwatchLaps();
            };
        }

        if (swResetBtn) {
            swResetBtn.onclick = () => {
                swRunning = false;
                clearInterval(swTimer);
                swElapsedMs = 0;
                swLaps = [];
                setStopwatchState("idle");
                setText("sw-main-display", "00:00:00");
                setText("sw-ms-display", ".00");
                setText("sw-status-text", "Sẵn sàng bấm giờ");
                setText("sw-head-badge", "Chuẩn 1/100s");
                if (swStartBtn) swStartBtn.innerHTML = btnHtml("play", "Bắt đầu");
                if (swLapBtn) swLapBtn.disabled = true;
                renderStopwatchLaps();
            };
        }

        // ---------- 1.2. ĐỒNG HỒ ĐẾM NGƯỢC ----------
        const applyCountdownInputs = (totalSec, customTitle = "") => {
            const safeTotal = Math.max(0, Number(totalSec) || 0);
            cdTimer = null;
            cdTotalSec = Math.max(1, safeTotal);
            cdRemainingSec = safeTotal;
            const hEl = document.getElementById("cd-input-hours");
            const mEl = document.getElementById("cd-input-minutes");
            const sEl = document.getElementById("cd-input-seconds");
            const titleEl = document.getElementById("cd-input-title");
            if (hEl) hEl.value = String(Math.floor(safeTotal / 3600));
            if (mEl) mEl.value = String(Math.floor((safeTotal % 3600) / 60));
            if (sEl) sEl.value = String(safeTotal % 60);
            if (customTitle && titleEl) titleEl.value = customTitle;
            if (cdStartBtn) cdStartBtn.innerHTML = btnHtml("play", "Bắt đầu hẹn giờ");
            syncCountdownVisual(cdRemainingSec, cdTotalSec);
        };

        ["cd-input-hours", "cd-input-minutes", "cd-input-seconds"].forEach((id) => {
            document.getElementById(id)?.addEventListener("input", () => {
                if (cdRunning) return;
                cdTimer = null;
                const h = Number(document.getElementById("cd-input-hours")?.value || 0);
                const m = Number(document.getElementById("cd-input-minutes")?.value || 0);
                const s = Number(document.getElementById("cd-input-seconds")?.value || 0);
                cdRemainingSec = Math.max(0, h * 3600 + m * 60 + s);
                cdTotalSec = Math.max(1, cdRemainingSec);
                if (cdStartBtn) cdStartBtn.innerHTML = btnHtml("play", "Bắt đầu hẹn giờ");
                setCountdownState("idle");
                syncCountdownVisual(cdRemainingSec, cdTotalSec);
                document.querySelectorAll("[data-cd-preset]").forEach((c) => {
                    const isMatch = Number(c.dataset.cdPreset) === cdRemainingSec;
                    c.classList.toggle("is-active", isMatch);
                    c.setAttribute("aria-pressed", String(isMatch));
                });
            });
        });

        document.querySelectorAll("[data-cd-preset]").forEach((tile) => {
            tile.onclick = () => {
                if (cdRunning) return;
                document.querySelectorAll("[data-cd-preset]").forEach((c) => {
                    const isMatch = c === tile;
                    c.classList.toggle("is-active", isMatch);
                    c.setAttribute("aria-pressed", String(isMatch));
                });
                applyCountdownInputs(Number(tile.dataset.cdPreset || 300));
                setCountdownState("idle");
                setText("cd-status-badge", "Đang chờ");
                setText("cd-end-at-label", "Sẵn sàng đếm ngược");
            };
        });

        document.getElementById("cd-history-body")?.addEventListener("click", (e) => {
            const replayBtn = e.target.closest("[data-cd-replay-sec]");
            if (!replayBtn || cdRunning) return;
            applyCountdownInputs(Number(replayBtn.dataset.cdReplaySec || 300), replayBtn.dataset.cdReplayTitle || "");
            setCountdownState("idle");
            setText("cd-status-badge", "Đang chờ");
            setText("cd-end-at-label", "Đã nạp lại mốc thời gian");
        });

        document.getElementById("cd-clear-history-btn")?.addEventListener("click", () => {
            cdHistory = [];
            saveStoredList(CD_HISTORY_STORAGE_KEY, cdHistory);
            renderCountdownHistory();
        });

        const cdAudioInput = document.getElementById("cd-audio-file");
        const cdTestBtn = document.getElementById("cd-test-sound-btn");
        document.getElementById("cd-upload-sound-btn")?.addEventListener("click", () => cdAudioInput?.click());
        cdAudioInput?.addEventListener("change", (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            if (customCountdownAudioUrl) URL.revokeObjectURL(customCountdownAudioUrl);
            customCountdownAudioUrl = URL.createObjectURL(file);
            setText("cd-sound-file-label", `Nhạc riêng: ${file.name}`);
            const cdSoundIcon = document.getElementById("cd-sound-icon");
            if (cdSoundIcon) cdSoundIcon.src = "./assets/icons/music.svg";
            toggleTestSound(cdTestBtn, customCountdownAudioUrl, "cd-sound-icon");
        });

        cdTestBtn?.addEventListener("click", () =>
            toggleTestSound(cdTestBtn, customCountdownAudioUrl, "cd-sound-icon"),
        );

        if (cdStartBtn) {
            cdStartBtn.onclick = () => {
                stopCurrentAudio();
                if (!cdRunning) {
                    const h = Number(document.getElementById("cd-input-hours")?.value || 0);
                    const m = Number(document.getElementById("cd-input-minutes")?.value || 0);
                    const s = Number(document.getElementById("cd-input-seconds")?.value || 0);
                    const title = document.getElementById("cd-input-title")?.value.trim() || "Đồng hồ đếm ngược";
                    const configuredSec = Math.max(1, h * 3600 + m * 60 + s);

                    if (!cdTimer) {
                        cdTotalSec = configuredSec;
                        cdRemainingSec = configuredSec;
                        cdHistory.unshift({
                            idx: cdHistory.length + 1,
                            title,
                            seconds: configuredSec,
                            duration: `${pad(Math.floor(configuredSec / 3600))}:${pad(Math.floor((configuredSec % 3600) / 60))}:${pad(configuredSec % 60)}`,
                            startedAt: new Date().toLocaleTimeString("vi-VN"),
                        });
                        cdHistory = cdHistory.slice(0, 12);
                        saveStoredList(CD_HISTORY_STORAGE_KEY, cdHistory);
                        renderCountdownHistory();
                    }

                    const finishTime = new Date(Date.now() + cdRemainingSec * 1000);
                    setText(
                        "cd-end-at-label",
                        `Kết thúc lúc ${pad(finishTime.getHours())}:${pad(finishTime.getMinutes())}:${pad(finishTime.getSeconds())}`,
                    );

                    cdRunning = true;
                    setCountdownState("running");
                    setText("cd-active-title-label", title);
                    setText("cd-status-badge", "Đang đếm ngược");
                    cdStartBtn.innerHTML = btnHtml("pause", "Tạm dừng");
                    syncCountdownVisual(cdRemainingSec, cdTotalSec);

                    cdTimer = setInterval(() => {
                        cdRemainingSec = Math.max(0, cdRemainingSec - 1);
                        syncCountdownVisual(cdRemainingSec, cdTotalSec);
                        if (cdRemainingSec <= 0) {
                            clearInterval(cdTimer);
                            cdTimer = null;
                            cdRunning = false;
                            setCountdownState("done");
                            cdStartBtn.innerHTML = btnHtml("play", "Bắt đầu hẹn giờ");
                            setText("cd-status-badge", "Đã hết giờ!");
                            setText("cd-end-at-label", "Đã hoàn tất hẹn giờ!");
                            playSoundEffect(customCountdownAudioUrl);
                        }
                    }, 1000);
                } else {
                    cdRunning = false;
                    clearInterval(cdTimer);
                    setCountdownState("paused");
                    cdStartBtn.innerHTML = btnHtml("play", "Tiếp tục");
                    setText("cd-status-badge", "Tạm dừng");
                    setText("cd-end-at-label", "Đang tạm dừng");
                }
            };
        }

        cdResetBtn?.addEventListener("click", () => {
            stopCurrentAudio();
            cdRunning = false;
            clearInterval(cdTimer);
            cdTimer = null;
            const h = Number(document.getElementById("cd-input-hours")?.value || 0);
            const m = Number(document.getElementById("cd-input-minutes")?.value || 0);
            const s = Number(document.getElementById("cd-input-seconds")?.value || 0);
            cdRemainingSec = h * 3600 + m * 60 + s;
            cdTotalSec = Math.max(1, cdRemainingSec);
            setCountdownState("idle");
            syncCountdownVisual(cdRemainingSec, cdTotalSec);
            if (cdStartBtn) cdStartBtn.innerHTML = btnHtml("play", "Bắt đầu hẹn giờ");
            setText("cd-status-badge", "Đang chờ");
            setText("cd-end-at-label", "Nhấn Bắt đầu để đếm ngược");
        });

        // ---------- 1.3. ĐỒNG HỒ BÁO THỨC ----------
        ["al-input-hour", "al-input-minute"].forEach((id) => {
            const el = document.getElementById(id);
            el?.addEventListener("input", () => syncAlarmComposerPreview({ padInputs: false }));
            el?.addEventListener("blur", () => syncAlarmComposerPreview({ padInputs: true }));
        });

        document.querySelectorAll("[data-al-quick]").forEach((chip) => {
            chip.onclick = () => {
                const [qh, qm] = String(chip.dataset.alQuick || "06:30")
                    .split(":")
                    .map(Number);
                const hEl = document.getElementById("al-input-hour");
                const mEl = document.getElementById("al-input-minute");
                if (hEl) hEl.value = pad(qh);
                if (mEl) mEl.value = pad(qm);
                syncAlarmComposerPreview({ padInputs: true });
            };
        });

        const alAudioInput = document.getElementById("al-audio-file");
        const alTestBtn = document.getElementById("al-test-sound-btn");
        document.getElementById("al-upload-sound-btn")?.addEventListener("click", () => alAudioInput?.click());
        alAudioInput?.addEventListener("change", (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            if (customAlarmAudioUrl) URL.revokeObjectURL(customAlarmAudioUrl);
            customAlarmAudioUrl = URL.createObjectURL(file);
            setText("al-sound-file-label", `Nhạc riêng: ${file.name}`);
            const alSoundIcon = document.getElementById("al-sound-icon");
            if (alSoundIcon) alSoundIcon.src = "./assets/icons/music.svg";
            toggleTestSound(alTestBtn, customAlarmAudioUrl, "al-sound-icon");
        });

        alTestBtn?.addEventListener("click", () => toggleTestSound(alTestBtn, customAlarmAudioUrl, "al-sound-icon"));

        document.getElementById("al-repeat-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-al-repeat]");
            if (!btn) return;
            e.stopPropagation();
            setAlarmRepeatDropdownValue(btn.dataset.alRepeat);
            document.getElementById("al-repeat-dropdown")?.removeAttribute("open");
        });

        let hintTimer = null;
        const showAlarmHint = (msg) => {
            const hintEl = document.getElementById("al-form-hint");
            if (!hintEl) return;
            hintEl.textContent = msg;
            hintEl.hidden = false;
            clearTimeout(hintTimer);
            hintTimer = setTimeout(() => {
                hintEl.hidden = true;
            }, 3000);
        };

        document.getElementById("al-cancel-edit-btn")?.addEventListener("click", () => {
            exitAlarmEditMode();
            showAlarmHint("Đã hủy chỉnh sửa báo thức.");
        });

        document.getElementById("al-add-btn")?.addEventListener("click", () => {
            const hour = Math.min(23, Math.max(0, Number(document.getElementById("al-input-hour")?.value || 6)));
            const minute = Math.min(59, Math.max(0, Number(document.getElementById("al-input-minute")?.value || 30)));
            const title = document.getElementById("al-input-title")?.value.trim() || "Nhắc nhở báo thức";
            const repeat = document.getElementById("al-repeat-text")?.dataset.repeatVal || "Hằng ngày";

            if (editingAlarmId !== null) {
                const targetId = editingAlarmId;
                alarmsList = alarmsList.map((a) =>
                    a.id === targetId ? { ...a, hour, minute, title, repeat, enabled: true } : a,
                );
                triggeredAlarmMinuteMap.delete(targetId);
                saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
                exitAlarmEditMode();
                renderAlarmsList();
                showAlarmHint(
                    `Đã cập nhật báo thức ${pad(hour)}:${pad(minute)} (${formatRemainMinutes(getMinutesUntilAlarm({ hour, minute, repeat }))}).`,
                );
                return;
            }

            const duplicate = alarmsList.find(
                (a) => a.hour === hour && a.minute === minute && a.repeat === repeat && a.title === title,
            );
            if (duplicate) {
                duplicate.enabled = true;
                saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
                renderAlarmsList();
                showAlarmHint(`Báo thức ${pad(hour)}:${pad(minute)} (${title}) đã có sẵn và đang được bật!`);
                return;
            }

            const newAlarm = { id: Date.now(), hour, minute, title, repeat, enabled: true };
            alarmsList.push(newAlarm);
            saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
            renderAlarmsList();
            showAlarmHint(
                `Đã lưu báo thức ${pad(hour)}:${pad(minute)} (${formatRemainMinutes(getMinutesUntilAlarm(newAlarm))}).`,
            );
        });

        document.getElementById("al-list-container")?.addEventListener("click", (e) => {
            const editBtn = e.target.closest("[data-edit-alarm]");
            if (editBtn) {
                const id = Number(editBtn.dataset.editAlarm);
                const target = alarmsList.find((a) => a.id === id);
                if (target) enterAlarmEditMode(target);
                return;
            }

            const cycleRepeatBtn = e.target.closest("[data-cycle-repeat]");
            if (cycleRepeatBtn) {
                const id = Number(cycleRepeatBtn.dataset.cycleRepeat);
                let updatedAlarm = null;
                alarmsList = alarmsList.map((a) => {
                    if (a.id !== id) return a;
                    updatedAlarm = { ...a, repeat: getNextRepeatMode(a.repeat || "Hằng ngày") };
                    return updatedAlarm;
                });
                if (!updatedAlarm) return;

                saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
                const labelSpan = cycleRepeatBtn.querySelector("span");
                if (labelSpan) labelSpan.textContent = updatedAlarm.repeat;
                cycleRepeatBtn.classList.remove("is-spinning");
                void cycleRepeatBtn.offsetWidth;
                cycleRepeatBtn.classList.add("is-spinning");

                const cardEl = cycleRepeatBtn.closest(".util-alarm-item");
                const remainEl = cardEl?.querySelector(".util-alarm-item__remain");
                if (remainEl && updatedAlarm.enabled) {
                    remainEl.textContent = formatRemainMinutes(getMinutesUntilAlarm(updatedAlarm));
                }
                updateAlarmHeroSummary();
                showAlarmHint(`Đã chuyển chế độ lặp sang: ${updatedAlarm.repeat}`);

                clearTimeout(repeatSpinTimer);
                repeatSpinTimer = setTimeout(() => renderAlarmsList(), 360);
                return;
            }

            const toggleBtn = e.target.closest("[data-toggle-alarm]");
            if (toggleBtn) {
                const id = Number(toggleBtn.dataset.toggleAlarm);
                let toggledAlarm = null;
                alarmsList = alarmsList.map((a) => {
                    if (a.id !== id) return a;
                    toggledAlarm = { ...a, enabled: !a.enabled };
                    return toggledAlarm;
                });
                if (!toggledAlarm) return;

                saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
                toggleBtn.classList.toggle("is-on", toggledAlarm.enabled);
                toggleBtn.setAttribute("aria-checked", String(toggledAlarm.enabled));

                const cardEl = toggleBtn.closest(".util-alarm-item");
                cardEl?.classList.toggle("is-disabled", !toggledAlarm.enabled);
                const remainEl = cardEl?.querySelector(".util-alarm-item__remain");
                if (remainEl) {
                    remainEl.textContent = toggledAlarm.enabled
                        ? formatRemainMinutes(getMinutesUntilAlarm(toggledAlarm))
                        : "Đang tạm tắt";
                }
                updateAlarmHeroSummary();

                clearTimeout(toggleSortTimer);
                toggleSortTimer = setTimeout(() => renderAlarmsList(), 300);
                return;
            }

            const delBtn = e.target.closest("[data-del-alarm]");
            if (delBtn) {
                const id = Number(delBtn.dataset.delAlarm);
                alarmsList = alarmsList.filter((a) => a.id !== id);
                triggeredAlarmMinuteMap.delete(id);
                if (editingAlarmId === id) exitAlarmEditMode();
                saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
                renderAlarmsList();
            }
        });

        document.getElementById("al-stop-ring-btn")?.addEventListener("click", () => {
            stopCurrentAudio();
            const banner = document.getElementById("al-ringing-banner");
            if (banner) banner.hidden = true;
        });

        document.getElementById("al-snooze-btn")?.addEventListener("click", () => {
            stopCurrentAudio();
            const banner = document.getElementById("al-ringing-banner");
            if (banner) banner.hidden = true;
            const snoozeTime = new Date(Date.now() + 5 * 60000);
            alarmsList.push({
                id: Date.now(),
                hour: snoozeTime.getHours(),
                minute: snoozeTime.getMinutes(),
                title: "Báo lại sau 5 phút (Snooze)",
                repeat: "Chỉ một lần",
                enabled: true,
            });
            saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
            renderAlarmsList();
        });

        let lastMinuteChecked = -1;
        if (alarmClockInterval) clearInterval(alarmClockInterval);
        alarmClockInterval = setInterval(() => {
            const cur = new Date();
            setText(
                "al-live-clock-pill",
                `Giờ hiện tại: ${pad(cur.getHours())}:${pad(cur.getMinutes())}:${pad(cur.getSeconds())}`,
            );

            if (cur.getMinutes() !== lastMinuteChecked) {
                lastMinuteChecked = cur.getMinutes();
                renderAlarmsList();
            }

            const minuteKey = `${cur.getFullYear()}-${cur.getMonth()}-${cur.getDate()}-${cur.getHours()}-${cur.getMinutes()}`;
            let shouldSaveAfterOneTime = false;

            alarmsList.forEach((a) => {
                if (!a.enabled) return;
                if (a.hour !== cur.getHours() || a.minute !== cur.getMinutes()) return;
                if (!isAlarmScheduledOnDay(a.repeat, cur.getDay())) return;
                if (triggeredAlarmMinuteMap.get(a.id) === minuteKey) return;

                triggeredAlarmMinuteMap.set(a.id, minuteKey);
                const banner = document.getElementById("al-ringing-banner");
                if (banner) banner.hidden = false;
                setText("al-ringing-title", `${pad(a.hour)}:${pad(a.minute)} — ${a.title}`);
                playSoundEffect(customAlarmAudioUrl);

                if (a.repeat === "Chỉ một lần") {
                    a.enabled = false;
                    shouldSaveAfterOneTime = true;
                }
            });

            if (shouldSaveAfterOneTime) {
                saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
                renderAlarmsList();
            }
        }, 1000);
    });
})();
