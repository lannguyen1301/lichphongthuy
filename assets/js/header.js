// assets/js/header.js
// Chuyên trách Header: Sticky & Smart Auto-Hide Mobile, Đồng hồ + Vòng sáng dạ quang 60s,
// Thời tiết Open-Meteo (chống race condition, Reverse Geocoding 2 tầng, Popover, tìm toàn cầu, Micro-toast),
// Tìm kiếm nhanh Ctrl + K (Singleton chống trùng ID, tìm sâu lazy-load 8 kho dữ liệu),
// Điều phối Overlay Backdrop + Khóa cuộn nền trên html + Đóng chéo với Sidebar & Dropdown Ngôn ngữ / Theme Ngũ hành
(() => {
    const THEME_STORAGE_KEY = "feng_shui_theme";
    const WX_CITY_KEY = "feng_shui_weather_city";
    const WX_CACHE_KEY = "feng_shui_weather_cache_v1";
    const WX_TOAST_SESSION_KEY = "feng_shui_weather_toast_seen";
    const WX_CACHE_TTL_MS = 20 * 60 * 1000;
    const LEGACY_GPS_LABEL = "Vị trí của bạn";

    let isHeaderGlobalBound = false;
    let clockTimer = null;
    let weatherToastTimer = null;
    let weatherSearchTimer = null;
    let weatherFetchSeq = 0;
    let weatherSearchSeq = 0;
    let activeWeatherRegion = "vn";
    let activeSearchIdx = 0;
    let currentSearchItems = [];
    let lastFocusedBeforeSearch = null;
    let lastScrollY = window.scrollY || 0;
    let scrollRafId = null;

    // Kho dữ liệu tìm sâu (lazy-load lần đầu mở Ctrl + K)
    let deepSearchLoaded = false;
    let deepSearchPromise = null;
    let deepHolidayItems = [];
    let deepCityItems = [];

    const pad = (n) => String(n).padStart(2, "0");

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const normalizeText = (str) =>
        String(str || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .trim();

    const toSlug = (str) =>
        normalizeText(str)
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

    const fetchJsonWithTimeout = async (url, timeoutMs = 5500) => {
        const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
        try {
            const res = await fetch(url, controller ? { signal: controller.signal } : undefined);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return await res.json();
        } finally {
            if (timer) clearTimeout(timer);
        }
    };

    // ==================== 1. THEME NGŨ HÀNH ====================
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "earth";
    document.documentElement.setAttribute("data-theme", savedTheme);

    const applyTheme = (selectedTheme) => {
        if (!selectedTheme) return;
        document.documentElement.setAttribute("data-theme", selectedTheme);
        localStorage.setItem(THEME_STORAGE_KEY, selectedTheme);

        document.querySelectorAll(".header__theme-btn").forEach((btn) => {
            const isMatch = btn.dataset.theme === selectedTheme;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-pressed", String(Boolean(isMatch)));
        });

        window.dispatchEvent(new CustomEvent("theme-changed", { detail: { theme: selectedTheme } }));
    };

    window.setFengShuiTheme = applyTheme;

    // ==================== 2. ĐỒNG HỒ THỜI GIAN THỰC & PHA VÒNG SÁNG 60S ====================
    const syncOrbitPhase = () => {
        const pill = document.getElementById("header-datetime-pill");
        if (!pill || pill.dataset.orbitSynced === "true") return;
        const now = new Date();
        const offsetSec = now.getSeconds() + now.getMilliseconds() / 1000;
        pill.style.setProperty("--orbit-delay", `-${offsetSec.toFixed(2)}s`);
        pill.dataset.orbitSynced = "true";
    };

    const updateHeaderClock = () => {
        if (document.hidden) return;
        const dateEl = document.getElementById("current-date");
        const timeEl = document.getElementById("current-time");
        if (!dateEl || !timeEl) return;

        const now = new Date();
        const dd = pad(now.getDate());
        const mm = pad(now.getMonth() + 1);
        const yyyy = now.getFullYear();
        const hh = pad(now.getHours());
        const min = pad(now.getMinutes());
        const ss = pad(now.getSeconds());

        dateEl.textContent = `${dd}/${mm}/${yyyy}`;
        dateEl.setAttribute("datetime", `${yyyy}-${mm}-${dd}`);
        timeEl.textContent = `${hh}:${min}:${ss}`;
        timeEl.setAttribute("datetime", `${hh}:${min}:${ss}`);
    };

    // ==================== 3. DỰ BÁO THỜI TIẾT OPEN-METEO (TOÀN CẦU + REVERSE GEOCODING) ====================
    const WEATHER_REGIONS = {
        vn: [
            { id: "hcm", shortName: "TP. HCM", name: "TP. Hồ Chí Minh", lat: 10.8231, lon: 106.6297, region: "vn" },
            { id: "hn", shortName: "Hà Nội", name: "Hà Nội", lat: 21.0285, lon: 105.8542, region: "vn" },
            { id: "dn", shortName: "Đà Nẵng", name: "Đà Nẵng", lat: 16.0544, lon: 108.2022, region: "vn" },
            { id: "ct", shortName: "Cần Thơ", name: "Cần Thơ", lat: 10.0452, lon: 105.7469, region: "vn" },
            { id: "hp", shortName: "Hải Phòng", name: "Hải Phòng", lat: 20.8449, lon: 106.6881, region: "vn" },
            { id: "dl", shortName: "Đà Lạt", name: "Đà Lạt", lat: 11.9404, lon: 108.4583, region: "vn" },
        ],
        intl: [
            { id: "tokyo", shortName: "Tokyo", name: "Tokyo, Nhật Bản", lat: 35.6762, lon: 139.6503, region: "intl" },
            { id: "seoul", shortName: "Seoul", name: "Seoul, Hàn Quốc", lat: 37.5665, lon: 126.978, region: "intl" },
            { id: "sg", shortName: "Singapore", name: "Singapore", lat: 1.3521, lon: 103.8198, region: "intl" },
            { id: "sydney", shortName: "Sydney", name: "Sydney, Úc", lat: -33.8688, lon: 151.2093, region: "intl" },
            { id: "london", shortName: "London", name: "London, Anh", lat: 51.5072, lon: -0.1276, region: "intl" },
            { id: "nyc", shortName: "New York", name: "New York, Mỹ", lat: 40.7128, lon: -74.006, region: "intl" },
        ],
    };

    const ALL_PRESET_CITIES = [...WEATHER_REGIONS.vn, ...WEATHER_REGIONS.intl];

    const formatUniquePlaceLabel = (candidates = []) => {
        const picked = [];
        for (const raw of candidates) {
            const clean = String(raw || "")
                .replace(/^(Tỉnh|Thành phố|TP\.)\s+/i, (m) => (/^TP\./i.test(m) ? "TP. " : ""))
                .trim();
            if (!clean) continue;
            const norm = normalizeText(clean);
            const isDup = picked.some((existing) => {
                const exNorm = normalizeText(existing);
                return exNorm === norm || exNorm.includes(norm) || norm.includes(exNorm);
            });
            if (!isDup) picked.push(clean);
            if (picked.length >= 2) break;
        }
        return picked.join(", ");
    };

    const reverseGeocodeCoords = async (lat, lon) => {
        try {
            const bdcUrl =
                `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(lat)}` +
                `&longitude=${encodeURIComponent(lon)}&localityLanguage=vi`;
            const data = await fetchJsonWithTimeout(bdcUrl, 5000);
            const cc = String(data.countryCode || "").toUpperCase();
            const isVn = cc === "VN";
            const label = isVn
                ? formatUniquePlaceLabel([data.locality, data.city, data.principalSubdivision])
                : formatUniquePlaceLabel([data.city || data.locality, data.principalSubdivision, data.countryName]);

            if (label) {
                return { name: label, region: isVn ? "vn" : "intl" };
            }
        } catch (err) {
            // Chuyển sang tầng dự phòng Nominatim
        }

        try {
            const nomUrl =
                `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}` +
                `&lon=${encodeURIComponent(lon)}&accept-language=vi&zoom=13`;
            const data = await fetchJsonWithTimeout(nomUrl, 5500);
            const addr = data.address || {};
            const cc = String(addr.country_code || "").toUpperCase();
            const isVn = cc === "VN";
            const localPart =
                addr.suburb || addr.quarter || addr.city_district || addr.town || addr.village || addr.county || "";
            const regionPart = addr.city || addr.state || addr.province || "";
            const label = isVn
                ? formatUniquePlaceLabel([localPart, regionPart])
                : formatUniquePlaceLabel([addr.city || localPart, addr.country || regionPart]);

            if (label) {
                return { name: label, region: isVn ? "vn" : "intl" };
            }
        } catch (err) {
            // Dùng fallback tọa độ gọn bên dưới
        }

        const latDir = lat >= 0 ? "N" : "S";
        const lonDir = lon >= 0 ? "E" : "W";
        return {
            name: `Vị trí hiện tại (${Math.abs(lat).toFixed(2)}°${latDir}, ${Math.abs(lon).toFixed(2)}°${lonDir})`,
            region: "vn",
        };
    };

    const mapWmoWeather = (code, isDay = 1) => {
        const c = Number(code);
        if (c === 0 || c === 1) {
            return isDay
                ? {
                      label: c === 0 ? "Trời nắng quang" : "Nắng nhẹ",
                      icon: "wx-clear-day.svg",
                      fallback: "term-summer-sun.svg",
                      kind: "clear-day",
                  }
                : {
                      label: "Đêm quang mây",
                      icon: "wx-clear-night.svg",
                      fallback: "term-autumn-day-night.svg",
                      kind: "clear-night",
                  };
        }
        if (c === 2) {
            return {
                label: "Ít mây, dịu mát",
                icon: "wx-partly-cloudy.svg",
                fallback: "term-spring-clear.svg",
                kind: "cloudy",
            };
        }
        if (c === 3) {
            return {
                label: "Nhiều mây, âm u",
                icon: "wx-cloudy.svg",
                fallback: "term-autumn-cool.svg",
                kind: "cloudy",
            };
        }
        if (c === 45 || c === 48) {
            return {
                label: "Có sương mù",
                icon: "wx-fog.svg",
                fallback: "term-dew.svg",
                kind: "fog",
            };
        }
        if ((c >= 51 && c <= 57) || c === 61 || c === 80) {
            return {
                label: "Mưa nhỏ / mưa rào nhẹ",
                icon: "wx-drizzle.svg",
                fallback: "term-rain.svg",
                kind: "rain",
            };
        }
        if (c === 63 || c === 65 || c === 66 || c === 67 || c === 81 || c === 82) {
            return {
                label: "Mưa vừa đến mưa to",
                icon: "wx-rain.svg",
                fallback: "term-grain-rain.svg",
                kind: "heavy-rain",
            };
        }
        if (c >= 95) {
            return {
                label: "Mưa dông, có sấm sét",
                icon: "wx-storm.svg",
                fallback: "term-thunder.svg",
                kind: "storm",
            };
        }
        return {
            label: "Thời tiết ổn định",
            icon: "wx-partly-cloudy.svg",
            fallback: "term-spring-clear.svg",
            kind: "cloudy",
        };
    };

    const setWeatherIconWithFallback = (imgEl, iconName, fallbackName) => {
        if (!imgEl) return;
        const primaryPath = `./assets/icons/weather/${iconName}`;
        const fallbackPath = `./assets/icons/weather/${fallbackName || "term-spring-clear.svg"}`;
        imgEl.onerror = () => {
            imgEl.onerror = null;
            imgEl.src = fallbackPath;
        };
        imgEl.src = primaryPath;
    };

    const bindMetricIconFallbacks = () => {
        document.querySelectorAll(".header__weather-metric-icon[data-fallback]").forEach((img) => {
            if (img.dataset.fallbackBound === "true") return;
            img.dataset.fallbackBound = "true";
            const fb = `./assets/icons/weather/${img.dataset.fallback}`;
            img.addEventListener("error", () => {
                if (!img.src.endsWith(img.dataset.fallback)) img.src = fb;
            });
            if (img.complete && img.naturalWidth === 0) img.src = fb;
        });
    };

    const getSavedWeatherCity = () => {
        try {
            const raw = localStorage.getItem(WX_CITY_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed.lat === "number" && typeof parsed.lon === "number") {
                    return parsed;
                }
            }
        } catch (err) {
            // Dùng thành phố mặc định
        }
        return WEATHER_REGIONS.vn[0];
    };

    const saveWeatherCity = (cityObj) => {
        try {
            localStorage.setItem(WX_CITY_KEY, JSON.stringify(cityObj));
        } catch (err) {
            // Bỏ qua nếu bộ nhớ đầy
        }
    };

    const evaluateWeatherAlert = (data) => {
        const wmo = mapWmoWeather(data.weatherCode, data.isDay);
        const hasUv = data.uvIndex != null && Number.isFinite(Number(data.uvIndex));
        const hasAqi = data.usAqi != null && Number.isFinite(Number(data.usAqi));
        const uv = hasUv ? Number(data.uvIndex) : 0;
        const aqi = hasAqi ? Number(data.usAqi) : 0;
        const rainProb = Number(data.rainProb || 0);
        const feels = Number(data.apparentTemp ?? data.temp ?? 0);
        const pm25Text = data.pm25 != null ? `, PM2.5 ${data.pm25} µg/m³` : "";

        if (wmo.kind === "storm") {
            return {
                severity: "danger",
                pill: "Cảnh báo dông sét",
                toast: `Có mưa dông tại ${data.cityName} — Hạn chế di chuyển ngoài trời`,
                advice: "Khu vực đang có mưa dông hoặc sấm sét. Nên tránh trú nơi an toàn, hạn chế di chuyển và rút thiết bị điện nếu cần.",
            };
        }
        if (hasAqi && aqi >= 150) {
            return {
                severity: "danger",
                pill: `AQI xấu (${Math.round(aqi)})`,
                toast: `Không khí xấu (AQI ${Math.round(aqi)}) — Nên đeo khẩu trang lọc bụi`,
                advice: `Chất lượng không khí ở mức xấu (AQI ${Math.round(aqi)}${pm25Text}). Nên đeo khẩu trang lọc bụi mịn và hạn chế vận động mạnh ngoài trời.`,
            };
        }
        if (hasUv && uv >= 11) {
            return {
                severity: "danger",
                pill: `UV cực cao (${uv.toFixed(1)})`,
                toast: `Tia UV cực cao (${uv.toFixed(1)}) — Cần che chắn kỹ khi ra ngoài`,
                advice: `Chỉ số tia UV đạt mức cực cao (${uv.toFixed(1)}). Tránh phơi nắng trực tiếp giai đoạn giữa trưa, dùng kem chống nắng, kính râm và áo dài tay.`,
            };
        }
        if (hasUv && uv >= 8) {
            return {
                severity: "warn",
                pill: `UV cao (${uv.toFixed(1)})`,
                toast: `Tia UV cao (${uv.toFixed(1)}) — Nhớ mang kính râm & áo chống nắng`,
                advice: `Tia UV hiện ở mức cao (${uv.toFixed(1)}). Nên che chắn kỹ, mang kính râm và uống đủ nước khi di chuyển ngoài trời.`,
            };
        }
        if (hasAqi && aqi >= 101) {
            return {
                severity: "warn",
                pill: `Bụi mịn cao (AQI ${Math.round(aqi)})`,
                toast: `Bụi mịn tăng cao (AQI ${Math.round(aqi)}) — Nhóm nhạy cảm nên đeo khẩu trang`,
                advice: `Không khí kém cho nhóm nhạy cảm (AQI ${Math.round(aqi)}${pm25Text}). Nên đeo khẩu trang khi ra đường giờ cao điểm.`,
            };
        }
        if (wmo.kind === "heavy-rain" || wmo.kind === "rain" || rainProb >= 60) {
            return {
                severity: "rain",
                pill: rainProb >= 60 ? `Khả năng mưa ${rainProb}%` : "Trời đang mưa",
                toast:
                    rainProb >= 60
                        ? `Khả năng mưa ${rainProb}% vài giờ tới — Nhớ mang theo áo mưa/ô`
                        : `${wmo.label} — Nhớ mang theo áo mưa hoặc ô`,
                advice: `Khả năng mưa trong 3 giờ tới khoảng ${rainProb}%. Bạn nên chuẩn bị sẵn áo mưa hoặc ô và chủ động thời gian xuất hành.`,
            };
        }
        if (feels >= 37) {
            return {
                severity: "warn",
                pill: `Nắng nóng ${Math.round(feels)}°C`,
                toast: `Trời nắng nóng cảm nhận ${Math.round(feels)}°C — Nhớ bổ sung nước`,
                advice: `Nhiệt độ cảm nhận lên tới ${Math.round(feels)}°C. Nên bổ sung nước thường xuyên và tránh hoạt động gắng sức dưới nắng gắt.`,
            };
        }
        const okMetrics = [];
        if (hasUv) okMetrics.push(`UV ${uv.toFixed(1)}`);
        if (hasAqi) okMetrics.push(`AQI ${Math.round(aqi)}`);
        const okSuffix = okMetrics.length ? ` (${okMetrics.join(", ")})` : "";
        return {
            severity: "ok",
            pill: "Thời tiết dễ chịu",
            toast: "",
            advice: `Thời tiết tương đối thuận lợi cho việc xuất hành và sinh hoạt thường ngày${okSuffix}.`,
        };
    };

    const showWeatherMicroToast = (cityId, alertInfo) => {
        const toastEl = document.getElementById("header-weather-toast");
        const toastTextEl = document.getElementById("header-weather-toast-text");
        if (!toastEl || !toastTextEl || !alertInfo.toast || alertInfo.severity === "ok") return;

        const hourBucket = `${cityId}_${alertInfo.severity}_${new Date().getHours()}`;
        try {
            if (sessionStorage.getItem(WX_TOAST_SESSION_KEY) === hourBucket) return;
            sessionStorage.setItem(WX_TOAST_SESSION_KEY, hourBucket);
        } catch (err) {
            // Tiếp tục hiển thị nếu trình duyệt chặn sessionStorage
        }

        toastTextEl.textContent = alertInfo.toast;
        toastEl.hidden = false;

        clearTimeout(weatherToastTimer);
        weatherToastTimer = setTimeout(() => {
            toastEl.hidden = true;
        }, 5500);
    };

    const syncWeatherRegionTabs = (regionKey) => {
        activeWeatherRegion = regionKey === "intl" ? "intl" : "vn";
        const tabGroup = document.getElementById("header-weather-region-tabs");
        if (!tabGroup) return;

        const idx = activeWeatherRegion === "intl" ? 1 : 0;
        tabGroup.style.setProperty("--seg-index", String(idx));
        tabGroup.querySelectorAll("[data-wx-region]").forEach((btn) => {
            const isMatch = btn.dataset.wxRegion === activeWeatherRegion;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-selected", String(isMatch));
        });
    };

    const renderWeatherCitiesChips = (activeCityId) => {
        const container = document.getElementById("header-weather-cities");
        if (!container) return;

        const list = WEATHER_REGIONS[activeWeatherRegion] || WEATHER_REGIONS.vn;
        container.innerHTML = list
            .map(
                (c) => `
                    <button
                        type="button"
                        class="header__weather-city-chip ${c.id === activeCityId ? "is-active" : ""}"
                        data-wx-city-id="${c.id}"
                        title="${escapeHtml(c.name)}"
                    >
                        ${escapeHtml(c.shortName || c.name)}
                    </button>
                `,
            )
            .join("");
    };

    const updateWeatherHoverTooltip = (triggerEl, data, wmo, alertInfo) => {
        if (!triggerEl) return;
        triggerEl.removeAttribute("title");
        triggerEl.classList.add("has-bento-tooltip");
        triggerEl.setAttribute(
            "aria-label",
            `${data.cityName}: ${Math.round(data.temp)}°C, ${wmo.label}, ${alertInfo.pill}. Bấm để xem chi tiết.`,
        );

        let tipEl = triggerEl.querySelector("#header-weather-tooltip");
        if (!tipEl) {
            tipEl = document.createElement("span");
            tipEl.id = "header-weather-tooltip";
            tipEl.className = "bento-tooltip";
            tipEl.setAttribute("role", "tooltip");
            triggerEl.appendChild(tipEl);
        }

        const uvText = data.uvIndex != null ? Number(data.uvIndex).toFixed(1) : "--";
        const aqiText = data.usAqi != null ? String(Math.round(data.usAqi)) : "--";

        tipEl.innerHTML = `
            <strong class="bento-tooltip__title">
                <i class="util-ico util-ico--sm util-ico--sparkle" aria-hidden="true"></i>
                <span>${escapeHtml(data.cityName)} • ${Math.round(data.temp)}°C (${escapeHtml(wmo.label)})</span>
            </strong>
            <span class="bento-tooltip__desc">
                ${escapeHtml(alertInfo.pill)} • UV ${uvText} • AQI ${aqiText} • Mưa ${Math.round(data.rainProb)}%
            </span>
            <span class="bento-tooltip__tag">
                <span>Bấm để xem chi tiết &amp; đổi thành phố</span>
                <i class="util-ico util-ico--sm util-ico--arrow-right" aria-hidden="true"></i>
            </span>
        `;
    };

    const renderWeatherUI = (data, { allowToast = false } = {}) => {
        const root = document.getElementById("header-weather-root");
        if (!root || !data) return;

        const wmo = mapWmoWeather(data.weatherCode, data.isDay);
        const alertInfo = evaluateWeatherAlert(data);

        root.dataset.severity = alertInfo.severity;
        root.dataset.wxKind = wmo.kind;

        const tempRounded = `${Math.round(data.temp)}°`;
        const tempEl = document.getElementById("header-weather-temp");
        const dotEl = document.getElementById("header-weather-dot");
        const triggerEl = document.getElementById("header-weather-trigger");

        if (tempEl) tempEl.textContent = tempRounded;
        if (dotEl) dotEl.hidden = alertInfo.severity === "ok";
        updateWeatherHoverTooltip(triggerEl, data, wmo, alertInfo);

        setWeatherIconWithFallback(document.getElementById("header-weather-icon"), wmo.icon, wmo.fallback);
        setWeatherIconWithFallback(document.getElementById("header-weather-hero-icon"), wmo.icon, wmo.fallback);

        const setEl = (id, text) => {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        };

        let uvDisplay = "--";
        if (data.uvIndex != null && Number.isFinite(Number(data.uvIndex))) {
            const uvVal = Number(data.uvIndex);
            let uvLevel = "Thấp";
            if (uvVal >= 11) uvLevel = "Cực hại";
            else if (uvVal >= 8) uvLevel = "Rất cao";
            else if (uvVal >= 6) uvLevel = "Cao";
            else if (uvVal >= 3) uvLevel = "Trung bình";
            uvDisplay = `${uvVal.toFixed(1)} • ${uvLevel}`;
        }

        const aqiDisplay =
            data.usAqi != null && Number.isFinite(Number(data.usAqi))
                ? data.pm25 != null
                    ? `${Math.round(data.usAqi)} • ${data.pm25} µg/m³`
                    : `${Math.round(data.usAqi)}`
                : "--";

        setEl("header-weather-city", data.cityName);
        setEl("header-weather-desc", wmo.label);
        setEl("header-weather-hero-temp", `${Math.round(data.temp)}°C`);
        setEl("header-weather-feels", `Cảm nhận: ${Math.round(data.apparentTemp)}°C`);
        setEl("header-weather-status-pill", alertInfo.pill);
        setEl("header-weather-rain", `${Math.round(data.rainProb)}% (3 giờ tới)`);
        setEl("header-weather-uv", uvDisplay);
        setEl("header-weather-aqi", aqiDisplay);
        setEl("header-weather-wind", `${Math.round(data.humidity)}% • ${Math.round(data.windSpeed)} km/h`);
        setEl("header-weather-advice", alertInfo.advice);

        const updatedDate = new Date(data.fetchedAt || Date.now());
        setEl(
            "header-weather-updated",
            `Cập nhật ${pad(updatedDate.getHours())}:${pad(updatedDate.getMinutes())} • Open-Meteo`,
        );

        renderWeatherCitiesChips(data.cityId);

        if (allowToast) {
            showWeatherMicroToast(data.cityId, alertInfo);
        }
    };

    const readWeatherCache = (cityKey) => {
        try {
            const raw = localStorage.getItem(WX_CACHE_KEY);
            if (!raw) return null;
            const cache = JSON.parse(raw);
            if (!cache || cache.cityKey !== cityKey) return null;
            if (Date.now() - cache.fetchedAt > WX_CACHE_TTL_MS) return null;
            return cache;
        } catch (err) {
            return null;
        }
    };

    const fetchWeatherForCity = async (cityObj, { forceRefresh = false, allowToast = true } = {}) => {
        const reqId = ++weatherFetchSeq;
        const cityKey = `${cityObj.lat.toFixed(2)},${cityObj.lon.toFixed(2)}`;

        if (!forceRefresh) {
            const cached = readWeatherCache(cityKey);
            if (cached) {
                const syncedCache =
                    cityObj.name && cached.cityName !== cityObj.name ? { ...cached, cityName: cityObj.name } : cached;
                renderWeatherUI(syncedCache, { allowToast });
                return;
            }
        }

        const forecastUrl =
            `https://api.open-meteo.com/v1/forecast?latitude=${cityObj.lat}&longitude=${cityObj.lon}` +
            `&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day` +
            `&hourly=precipitation_probability&forecast_days=2&timezone=auto`;

        const airUrl =
            `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${cityObj.lat}&longitude=${cityObj.lon}` +
            `&current=us_aqi,pm2_5,uv_index&timezone=auto`;

        try {
            const [fJson, aJson] = await Promise.all([
                fetchJsonWithTimeout(forecastUrl, 6500),
                fetchJsonWithTimeout(airUrl, 6500).catch(() => ({})),
            ]);

            if (reqId !== weatherFetchSeq) return;

            const cur = fJson.current || {};
            const air = aJson.current || {};

            const hourlyTimes = Array.isArray(fJson.hourly?.time) ? fJson.hourly.time : [];
            const curHourPrefix = typeof cur.time === "string" ? cur.time.slice(0, 13) : "";
            const matchedHourIdx = curHourPrefix
                ? hourlyTimes.findIndex((t) => String(t).startsWith(curHourPrefix))
                : -1;
            const startHourIdx = matchedHourIdx >= 0 ? matchedHourIdx : new Date().getHours();

            const probs = Array.isArray(fJson.hourly?.precipitation_probability)
                ? fJson.hourly.precipitation_probability.slice(startHourIdx, startHourIdx + 3)
                : [];
            const maxRainProb = probs.length ? Math.max(...probs.map((v) => Number(v) || 0)) : 0;

            const payload = {
                cityKey,
                cityId: cityObj.id || "custom",
                cityName: cityObj.name,
                temp: Number(cur.temperature_2m ?? 0),
                apparentTemp: Number(cur.apparent_temperature ?? cur.temperature_2m ?? 0),
                humidity: Number(cur.relative_humidity_2m ?? 0),
                weatherCode: Number(cur.weather_code ?? 2),
                windSpeed: Number(cur.wind_speed_10m ?? 0),
                isDay: Number(cur.is_day ?? 1),
                rainProb: maxRainProb,
                usAqi: air.us_aqi != null ? Number(air.us_aqi) : null,
                pm25: air.pm2_5 != null ? Number(air.pm2_5).toFixed(1) : null,
                uvIndex: air.uv_index != null ? Number(air.uv_index) : null,
                fetchedAt: Date.now(),
            };

            try {
                localStorage.setItem(WX_CACHE_KEY, JSON.stringify(payload));
            } catch (err) {
                // Bỏ qua lỗi quota
            }
            renderWeatherUI(payload, { allowToast });
        } catch (err) {
            if (reqId !== weatherFetchSeq) return;
            const descEl = document.getElementById("header-weather-desc");
            if (descEl) descEl.textContent = "Không thể kết nối máy chủ thời tiết";
        }
    };

    const searchGlobalCities = async (query) => {
        const listEl = document.getElementById("header-weather-search-results");
        if (!listEl) return;

        const reqId = ++weatherSearchSeq;
        const q = query.trim();
        if (q.length < 2) {
            listEl.hidden = true;
            listEl.innerHTML = "";
            return;
        }

        listEl.hidden = false;
        listEl.innerHTML = `<li class="header__weather-search-empty">Đang tìm "${escapeHtml(q)}"...</li>`;

        try {
            const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=vi&format=json`;
            const json = await fetchJsonWithTimeout(url, 6000);
            if (reqId !== weatherSearchSeq) return;

            const items = Array.isArray(json.results) ? json.results : [];

            if (!items.length) {
                listEl.innerHTML = `<li class="header__weather-search-empty">Không tìm thấy địa điểm khớp "${escapeHtml(q)}"</li>`;
                return;
            }

            listEl.innerHTML = items
                .map((item) => {
                    const regionCode = item.country_code === "VN" ? "vn" : "intl";
                    const displayLabel = item.country ? `${item.name}, ${item.country}` : item.name;
                    const subLabel = item.admin1 && item.admin1 !== item.name ? item.admin1 : item.country_code || "";
                    return `
                        <li role="none">
                            <button
                                type="button"
                                role="option"
                                class="header__weather-search-item"
                                data-geo-name="${escapeHtml(displayLabel)}"
                                data-geo-lat="${item.latitude}"
                                data-geo-lon="${item.longitude}"
                                data-geo-region="${regionCode}"
                            >
                                <strong>${escapeHtml(displayLabel)}</strong>
                                <span>${escapeHtml(subLabel)}</span>
                            </button>
                        </li>
                    `;
                })
                .join("");
        } catch (err) {
            if (reqId !== weatherSearchSeq) return;
            listEl.innerHTML = `<li class="header__weather-search-empty">Lỗi kết nối dịch vụ tìm kiếm địa điểm</li>`;
        }
    };

    const bindWeatherEvents = () => {
        const root = document.getElementById("header-weather-root");
        if (!root || root.dataset.wxBound === "true") return;
        root.dataset.wxBound = "true";

        bindMetricIconFallbacks();

        const dropdown = document.getElementById("header-weather-dropdown");
        const trigger = document.getElementById("header-weather-trigger");
        const toastEl = document.getElementById("header-weather-toast");
        const searchInput = document.getElementById("header-weather-search-input");
        const searchList = document.getElementById("header-weather-search-results");

        trigger?.removeAttribute("title");

        trigger?.addEventListener("mouseenter", () => {
            if (toastEl && !toastEl.hidden) toastEl.hidden = true;
        });

        dropdown?.addEventListener("toggle", () => {
            const summary = dropdown.querySelector("summary");
            summary?.setAttribute("aria-expanded", String(dropdown.open));
            if (dropdown.open && toastEl) toastEl.hidden = true;
            if (!dropdown.open && searchList) searchList.hidden = true;
        });

        document.getElementById("header-weather-region-tabs")?.addEventListener("click", (e) => {
            const tab = e.target.closest("[data-wx-region]");
            if (!tab) return;
            syncWeatherRegionTabs(tab.dataset.wxRegion);
            renderWeatherCitiesChips(getSavedWeatherCity().id);
        });

        document.getElementById("header-weather-cities")?.addEventListener("click", (e) => {
            const chip = e.target.closest("[data-wx-city-id]");
            if (!chip) return;
            const found = ALL_PRESET_CITIES.find((c) => c.id === chip.dataset.wxCityId);
            if (!found) return;
            saveWeatherCity(found);
            fetchWeatherForCity(found, { forceRefresh: false, allowToast: false });
        });

        searchInput?.addEventListener("input", () => {
            clearTimeout(weatherSearchTimer);
            const val = searchInput.value;
            if (val.trim().length < 2) {
                weatherSearchSeq += 1;
                if (searchList) searchList.hidden = true;
                return;
            }
            weatherSearchTimer = setTimeout(() => searchGlobalCities(val), 320);
        });

        searchList?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-geo-lat]");
            if (!btn) return;
            const customCity = {
                id: `geo_${Number(btn.dataset.geoLat).toFixed(2)}_${Number(btn.dataset.geoLon).toFixed(2)}`,
                name: btn.dataset.geoName || "Địa điểm đã chọn",
                lat: Number(btn.dataset.geoLat),
                lon: Number(btn.dataset.geoLon),
                region: btn.dataset.geoRegion || "intl",
            };
            saveWeatherCity(customCity);
            syncWeatherRegionTabs(customCity.region);
            if (searchInput) searchInput.value = "";
            searchList.hidden = true;
            fetchWeatherForCity(customCity, { forceRefresh: true, allowToast: false });
        });

        document.getElementById("header-weather-popover")?.addEventListener("click", (e) => {
            e.stopPropagation();
        });

        document.getElementById("header-weather-refresh-btn")?.addEventListener("click", async (e) => {
            e.preventDefault();
            e.stopPropagation();
            const btn = e.currentTarget;
            if (btn.disabled) return;

            const labelEl = btn.querySelector("span");
            const iconEl = btn.querySelector(".header__weather-ico");
            const defaultLabel = btn.dataset.defaultLabel || labelEl?.textContent?.trim() || "Làm mới";
            btn.dataset.defaultLabel = defaultLabel;

            btn.disabled = true;
            btn.classList.remove("is-done", "is-error");
            btn.classList.add("is-loading");
            if (labelEl) labelEl.textContent = "Đang làm mới";
            if (iconEl) {
                iconEl.classList.remove("header__weather-ico--check");
                iconEl.classList.add("header__weather-ico--refresh", "is-spinning");
            }

            const minDelay = new Promise((resolve) => setTimeout(resolve, 650));
            await Promise.all([
                fetchWeatherForCity(getSavedWeatherCity(), { forceRefresh: true, allowToast: false }),
                minDelay,
            ]);

            const descText = document.getElementById("header-weather-desc")?.textContent || "";
            const isFailed = descText.includes("Không thể kết nối");

            btn.classList.remove("is-loading");
            btn.classList.add(isFailed ? "is-error" : "is-done");
            if (labelEl) labelEl.textContent = isFailed ? "Lỗi kết nối" : "Đã cập nhật";
            if (iconEl) {
                iconEl.classList.remove("is-spinning");
                iconEl.classList.toggle("header__weather-ico--check", !isFailed);
                iconEl.classList.toggle("header__weather-ico--refresh", isFailed);
            }

            setTimeout(() => {
                btn.classList.remove("is-done", "is-error");
                if (labelEl) labelEl.textContent = defaultLabel;
                if (iconEl) {
                    iconEl.classList.remove("header__weather-ico--check", "is-spinning");
                    iconEl.classList.add("header__weather-ico--refresh");
                }
                btn.disabled = false;
            }, 1800);
        });

        document.getElementById("header-weather-gps-btn")?.addEventListener("click", (e) => {
            const btn = e.currentTarget;
            const labelEl = btn.querySelector("span") || btn;
            const descEl = document.getElementById("header-weather-desc");

            if (!navigator.geolocation) {
                if (descEl) descEl.textContent = "Trình duyệt không hỗ trợ định vị vị trí";
                return;
            }

            btn.disabled = true;
            labelEl.textContent = "Đang định vị...";

            navigator.geolocation.getCurrentPosition(
                async (pos) => {
                    const lat = pos.coords.latitude;
                    const lon = pos.coords.longitude;
                    const place = await reverseGeocodeCoords(lat, lon);
                    const gpsCity = {
                        id: "gps",
                        name: place.name,
                        lat,
                        lon,
                        region: place.region,
                    };
                    saveWeatherCity(gpsCity);
                    syncWeatherRegionTabs(gpsCity.region);
                    try {
                        await fetchWeatherForCity(gpsCity, { forceRefresh: true, allowToast: false });
                    } finally {
                        btn.disabled = false;
                        labelEl.textContent = "Vị trí tôi";
                    }
                },
                (err) => {
                    btn.disabled = false;
                    labelEl.textContent = "Vị trí tôi";
                    if (!descEl) return;
                    if (err?.code === 1) {
                        descEl.textContent = "Bạn đang chặn quyền vị trí — hãy cho phép Location trên trình duyệt";
                    } else if (err?.code === 3) {
                        descEl.textContent = "Hết thời gian định vị — thử bấm lại hoặc tìm thành phố bên dưới";
                    } else {
                        descEl.textContent = "Không lấy được vị trí hiện tại — hãy chọn thành phố bên dưới";
                    }
                },
                { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 },
            );
        });

        document.getElementById("header-weather-toast-open")?.addEventListener("click", () => {
            if (toastEl) toastEl.hidden = true;
            if (dropdown) dropdown.open = true;
        });

        document.getElementById("header-weather-toast-close")?.addEventListener("click", () => {
            if (toastEl) toastEl.hidden = true;
        });

        const initialCity = getSavedWeatherCity();
        syncWeatherRegionTabs(initialCity.region || "vn");
        renderWeatherCitiesChips(initialCity.id);
        fetchWeatherForCity(initialCity, { forceRefresh: false, allowToast: true });

        if (initialCity.id === "gps" && initialCity.name === LEGACY_GPS_LABEL) {
            reverseGeocodeCoords(initialCity.lat, initialCity.lon).then((place) => {
                if (!place?.name || place.name === LEGACY_GPS_LABEL) return;
                const upgraded = { ...initialCity, name: place.name, region: place.region };
                saveWeatherCity(upgraded);
                syncWeatherRegionTabs(upgraded.region);
                fetchWeatherForCity(upgraded, { forceRefresh: false, allowToast: false });
            });
        }
    };

    // ==================== 4. TÌM KIẾM NHANH (CTRL + K — SINGLETON + TÌM SÂU 8 KHO DỮ LIỆU) ====================
    const DEEP_SEARCH_CONFIG = {
        holidaysVnUrl: "./api/holidays/vietnam.json",
        holidaysBudUrl: "./api/holidays/buddhism.json",
        worldCitiesUrl: "./api/world-cities.json",
        worldEventsUrl: "./api/world-events.json",

        iching: {
            url: "./api/iching-cards.json",
            detailPage: "./iching-detail.html",
            paramKey: "slug",
        },
        tarot: {
            url: "./api/tarot.json",
            globalCandidates: ["TAROT_CARDS", "TAROT_DATA", "TarotData", "tarotCards"],
            detailPage: "./tarot-detail.html",
            paramKey: "slug",
        },
        numerology: {
            url: "./api/numerology-cards.json",
            detailPage: "./numerology-detail.html",
            paramKey: "slug",
        },
        phitinh: {
            url: "./api/phitinh-data.json",
            detailPage: "./phitinh-detail.html",
            paramKey: "star",
        },
        vankhan: {
            url: "./api/vankhan-data.json",
            detailPage: "./vankhan-detail.html",
            paramKey: "slug",
        },
    };

    let deepIchingItems = [];
    let deepTarotItems = [];
    let deepNumerologyItems = [];
    let deepPhiTinhItems = [];
    let deepVanKhanItems = [];
    let deepHistoryItems = [];
    let deepHistoryByDay = new Map();

    const extractCollection = (payload) => {
        if (Array.isArray(payload)) return payload;
        if (!payload || typeof payload !== "object") return [];
        for (const key of ["cards", "items", "data", "hexagrams", "stars", "list", "results"]) {
            if (Array.isArray(payload[key])) return payload[key];
        }
        const vals = Object.values(payload);
        return vals.length && vals.every((v) => v && typeof v === "object") ? vals : [];
    };

    const pickLocalizedText = (val) => {
        if (typeof val === "string") return val.trim();
        if (val && typeof val === "object") {
            return String(val.vi || val.vn || val.en || val.label || "").trim();
        }
        return "";
    };

    const joinKeywordList = (...sources) => {
        const out = [];
        sources.forEach((src) => {
            if (Array.isArray(src)) {
                src.forEach((v) => {
                    const txt = pickLocalizedText(v);
                    if (txt) out.push(txt);
                });
            } else {
                const txt = pickLocalizedText(src);
                if (txt) out.push(txt);
            }
        });
        return out.join(", ");
    };

    const buildDetailHref = (cfg, raw, fallbackSlug) => {
        const paramVal =
            cfg.paramKey === "id"
                ? (raw.id ?? raw.number ?? fallbackSlug)
                : cfg.paramKey === "number"
                  ? (raw.number ?? raw.id ?? fallbackSlug)
                  : raw.slug || raw.id || fallbackSlug;
        return `${cfg.detailPage}?${encodeURIComponent(cfg.paramKey)}=${encodeURIComponent(String(paramVal))}`;
    };

    const scoreSearchItem = (item, normQ) => {
        const normTitle = normalizeText(item.title);
        if (normTitle === normQ) return 100;
        if (normTitle.startsWith(normQ)) return 80;
        if (normTitle.includes(normQ)) return 60;
        if (item.searchKey && item.searchKey.includes(normQ)) return 30;
        return 0;
    };

    const STATIC_SEARCH_ITEMS = [
        // 1. Nhóm Lịch & Trạch Nhật
        {
            group: "Lịch & Trạch Nhật",
            title: "Lịch Tháng Vạn Niên",
            sub: "Xem lịch Âm – Dương theo tháng, ngày Hoàng Đạo & sự kiện",
            badge: "Trang chủ",
            href: "./index.html",
            keywords: "lich thang trang chu am lich duong lich van nien",
        },
        {
            group: "Lịch & Trạch Nhật",
            title: "Lịch Dụng Sự & Chọn Ngày Tốt",
            sub: "Quét 30–90 ngày tốt hợp tuổi: Khai trương, Cưới hỏi, Động thổ, Nhập trạch, Mua xe",
            badge: "Ngày tốt",
            href: "./dungsu.html",
            keywords:
                "lich dung su chon ngay tot trach nhat khai truong cuoi hoi dong tho nhap trach mua xe xuat hanh ky hop dong tam nuong nguyet ky sat chu",
        },
        {
            group: "Lịch & Trạch Nhật",
            title: "Bấm Đốt Tính Trùng Tang (Hiếu Sự)",
            sub: "Tính 4 cung Tuổi – Tháng – Ngày – Giờ mất (Nhập Mộ, Thiên Di, Trùng Tang)",
            badge: "Hiếu sự",
            href: "./dungsu.html#trungtang",
            keywords: "trung tang nhap mo thien di hieu su an tang cai tang",
        },
        {
            group: "Lịch & Trạch Nhật",
            title: "Chi Tiết Ngày Hôm Nay",
            sub: "Hướng xuất hành, 12 canh giờ, 28 Tú, Khổng Minh Lục Diệu",
            badge: "Lịch ngày",
            href: "./day.html",
            keywords: "lich ngay chi tiet ngay hom nay huong xuat hanh luc dieu nhi thap bat tu",
        },
        {
            group: "Lịch & Trạch Nhật",
            title: "Lịch Tuần Phong Thủy",
            sub: "Chọn ngày vàng theo việc, biểu đồ nhịp cát khí 7 ngày & nhắc việc",
            badge: "Lịch tuần",
            href: "./week.html",
            keywords: "lich tuan 7 ngay chon ngay vang nhac viec",
        },
        {
            group: "Lịch & Trạch Nhật",
            title: "Lịch Năm (12 Tháng & 24 Tiết Khí)",
            sub: "Tổng quan vận niên, bộ lọc lễ Tết, Mùng 1 & Rằm cả năm",
            badge: "Lịch năm",
            href: "./year.html",
            keywords: "lich nam 12 thang van nien nghi le dai 24 tiet khi",
        },
        {
            group: "Lịch & Trạch Nhật",
            title: "Sự Kiện & Lễ Tết Trong Năm",
            sub: "Đồng hồ đếm ngược lễ Tết, lịch nghỉ lễ, mẹo ghép phép & lời chúc",
            badge: "Lễ Tết",
            href: "./festival.html",
            keywords: "su kien le tet dem nguoc nghi le ghep phep tet nguyen dan gio to trung thu vu lan",
        },
        {
            group: "Lịch & Trạch Nhật",
            title: "Đồng Hồ 12 Canh Giờ & Giờ Quốc Tế",
            sub: "Tra cứu giờ Hoàng Đạo / Hắc Đạo, 12 con giáp & 24 thành phố toàn cầu",
            badge: "Canh giờ",
            href: "./clock.html",
            keywords: "dong ho 12 canh gio gio hoang dao gio hac dao ty suu dan mao gio quoc te",
        },

        // 2. Nhóm Mệnh Lý & Phong Thủy
        {
            group: "Mệnh Lý & Phong Thủy",
            title: "Lập Lá Số Bát Tự (Tứ Trụ)",
            sub: "Tính Năm – Tháng – Ngày – Giờ, Ngũ Hành, Dụng Thần & 8 Đại Vận",
            badge: "Bát Tự",
            href: "./bazi.html",
            keywords: "bat tu tu tru la so ngu hanh dung than menh dai van",
        },
        {
            group: "Mệnh Lý & Phong Thủy",
            title: "Lập Lá Số Tử Vi Nam Phái",
            sub: "An 12 cung, 14 Chính Tinh, 110 sao & luận giải đại tiểu hạn",
            badge: "Tử Vi",
            href: "./tuvi.html",
            keywords: "tu vi nam phai la so 12 cung chinh tinh tu hoa dai han tieu han",
        },
        {
            group: "Mệnh Lý & Phong Thủy",
            title: "Xem Tuổi Hợp – Xung (Vợ Chồng, Làm Ăn & Sinh Con)",
            sub: "Chấm điểm 5 tiêu chí Nạp Âm, Can Chi, Cung Phi & quét năm sinh con hợp cha mẹ",
            badge: "Hợp tuổi",
            href: "./xemtuoi.html",
            keywords: "xem tuoi hop xung vo chong ket hon lam an doi tac chon nam sinh con cung phi",
        },
        {
            group: "Mệnh Lý & Phong Thủy",
            title: "Huyền Không Phi Tinh Vận 9",
            sub: "Tinh bàn Niên – Nguyệt – Nhật & Trạch Bàn 24 Sơn Hướng Cửu Tử",
            badge: "Phi Tinh",
            href: "./phitinh.html",
            keywords: "huyen khong phi tinh van 9 cuu tinh trach ban 24 son cuu tu bat bach",
        },
        {
            group: "Mệnh Lý & Phong Thủy",
            title: "Xem Hướng Nhà & La Bàn Bát Trạch",
            sub: "Tính Đông / Tây Tứ Mệnh, xoay la bàn 8 hướng Sinh Khí – Thiên Y & bố trí 6 phòng",
            badge: "Bát Trạch",
            href: "./battrach.html",
            keywords:
                "bat trach huong nha la ban dong tu menh tay tu menh sinh khi thien y dien nien phuc vi huong bep ban tho",
        },

        // 3. Nhóm Vận Hạn & Nghi Lễ
        {
            group: "Vận Hạn & Nghi Lễ",
            title: "Bảng Sao Hạn Gia Đình (Cửu Diệu & Bát Hạn)",
            sub: "Tính tuổi mụ chuẩn Âm lịch, sao chiếu mệnh, Tam Tai, Kim Lâu, Hoang Ốc & xuất PDF/Word",
            badge: "Sao Hạn",
            href: "./saohan.html",
            keywords: "sao han cuu dieu la hau ke do thai bach moc duc tam tai kim lau hoang oc cung sao giai han",
        },
        {
            group: "Vận Hạn & Nghi Lễ",
            title: "Xem Tuổi Xông Đất Đầu Năm",
            sub: "Top 10 tuổi xông nhà Đại Cát, chấm trực tiếp người thân & giờ đẹp sáng Mùng 1 Tết",
            badge: "Xông Đất",
            href: "./xongdat.html",
            keywords: "xong dat xong nha dau nam 2027 dinh mui mung 1 tet hop tuoi gia chu",
        },
        {
            group: "Vận Hạn & Nghi Lễ",
            title: "Kho Văn Khấn Cổ Truyền Việt Nam",
            sub: "Mùng 1, Rằm, Thần Tài, Ông Táo, Giao Thừa, Khai Trương, Nhập Trạch, Cúng Sao (tự điền tên)",
            badge: "Văn Khấn",
            href: "./vankhan.html",
            keywords:
                "van khan bai cung mung 1 ram than tai ong cong ong tao giao thua tat nien khai truong nhap trach dong tho cung sao ngay gio",
        },

        // 4. Nhóm Tiện Ích Cổ Học
        {
            group: "Tiện Ích Cổ Học",
            title: "Gieo Quẻ Kinh Dịch (64 Quẻ)",
            sub: "Gieo 3 đồng xu Lục Hào, Hào Động, Quẻ Biến & tra cứu 64 lá bài",
            badge: "Kinh Dịch",
            href: "./utilities.html#divination/iching",
            keywords: "kinh dich 64 que gieo que luc hao hao dong que bien chu dich",
        },
        {
            group: "Tiện Ích Cổ Học",
            title: "Rút Bài Tarot (78 Lá Rider-Waite)",
            sub: "Tráo quạt 9 lá, lật 3D Xuôi/Ngược & tra cứu trọn bộ 78 lá",
            badge: "Tarot",
            href: "./utilities.html#divination/tarot",
            keywords: "tarot rut bai 78 la rider waite bo an chinh an phu",
        },
        {
            group: "Tiện Ích Cổ Học",
            title: "Thần Số Học Pythagoras (60 Lá)",
            sub: "Con số Chủ Đạo, Biểu đồ 3x3, 8 Mũi tên & Lịch năng lượng ngày",
            badge: "Thần số học",
            href: "./utilities.html#numerology/num-personal",
            keywords: "than so hoc pythagoras so chu dao duong doi bieu do ngay sinh 60 la",
        },
        {
            group: "Tiện Ích Cổ Học",
            title: "12 Cung Hoàng Đạo (Horoscope)",
            sub: "Tra cứu cung theo ngày sinh, nguyên tố, hành tinh & vận trình hôm nay",
            badge: "Hoàng đạo",
            href: "./utilities.html#horoscope",
            keywords: "cung hoang dao horoscope chiem tinh 12 cung ma ket bach duong kim nguu",
        },
        {
            group: "Tiện Ích Cổ Học",
            title: "Từ Điển Cổ Học & Nạp Âm",
            sub: "Tra cứu 60 Hoa Giáp, Nạp Âm Ngũ Hành, Bát Quái & thuật ngữ phong thủy",
            badge: "Từ điển",
            href: "./utilities.html#fengshui",
            keywords: "tu dien co hoc nap am hoa giap bat quai phong thuy ngu hanh",
        },
        {
            group: "Tiện Ích Cổ Học",
            title: "Tính Khoảng Cách & Đếm Ngày Công",
            sub: "Đếm số ngày giữa 2 mốc, cộng/trừ ngày & tính ngày công hành chính VN",
            badge: "Tiện ích",
            href: "./utilities.html#datediff",
            keywords: "dem ngay khoang cach cong ngay tinh thoi gian ngay cong van phong",
        },
        {
            group: "Tiện Ích Cổ Học",
            title: "Biểu Đồ Nhịp Sinh Học (Biorhythm)",
            sub: "Dự báo chu kỳ Thể chất, Cảm xúc & Trí tuệ trong 30 ngày tới",
            badge: "Tiện ích",
            href: "./utilities.html#biorhythm",
            keywords: "nhip sinh hoc biorhythm the chat cam xuc tri tue chu ky",
        },

        // 5. Hành động nhanh
        {
            group: "Hành động nhanh",
            title: "Đổi Ngày Âm ⇄ Dương Nhanh",
            sub: "Mở hộp thoại quy đổi hai chiều Dương lịch và Âm lịch",
            badge: "Hộp thoại",
            action: "open-converter",
            keywords: "doi ngay am duong chuyen doi quy doi lich converter",
        },
        {
            group: "Hành động nhanh",
            title: "Dự Báo Thời Tiết, Tia UV & AQI",
            sub: "Xem nhiệt độ, khả năng mưa và chất lượng không khí hôm nay",
            badge: "Thời tiết",
            action: "open-weather",
            keywords: "thoi tiet mua nang uv aqi bui min khong khi nhiet do",
        },
        {
            group: "Hành động nhanh",
            title: "Hồ Sơ Bản Mệnh & Lịch Ăn Chay",
            sub: "Quản lý ngày sinh, người thân và nhắc nhở Mùng 1 / Rằm",
            badge: "Hồ sơ",
            href: "./profile.html",
            keywords: "ho so profile an chay nhac nho nguoi than ban menh",
        },
        {
            group: "Lễ & Dấu mốc phổ biến",
            title: "Bảng 24 Tiết Khí Trong Năm",
            sub: "Lập Xuân, Thanh Minh, Hạ Chí, Lập Thu, Đông Chí...",
            badge: "Tiết khí",
            href: "./year.html#year-terms-section",
            keywords:
                "24 tiet khi lap xuan vu thuy kinh trap xuan phan thanh minh coc vu lap ha ha chi lap thu thu phan lap dong dong chi",
        },
    ];

    const loadTarotSource = async () => {
        if (DEEP_SEARCH_CONFIG.tarot.url) {
            try {
                const json = await fetchJsonWithTimeout(DEEP_SEARCH_CONFIG.tarot.url, 4500);
                const list = extractCollection(json);
                if (list.length) return list;
            } catch (err) {
                // Chuyển sang kiểm tra biến global từ tarot.js
            }
        }

        for (const globalName of DEEP_SEARCH_CONFIG.tarot.globalCandidates || []) {
            const candidate = window[globalName];
            const list = extractCollection(candidate);
            if (list.length) return list;
        }
        return [];
    };

    const buildHistorySearchHrefFallback = (entry, viewDay, viewMonth, occasionType, coverMonth) => {
        const rawSlug = String(entry?.image_slug || entry?.slug || "");
        const cleanSlug = rawSlug
            .split("/")
            .pop()
            .trim()
            .replace(/\.(webp|jpg|jpeg|png)$/i, "");
        const folder = cleanSlug.replace(/-\d{2}-\d{2}-\d{4}.*$/, "") || cleanSlug;
        const scope = String(entry?.pham_vi || entry?.scope || entry?.category_id || "").toLowerCase();
        const catStr = String(entry?.category_id || entry?.loai || "").toLowerCase();
        const isIntl = Boolean(entry?.is_international) || scope.includes("world-event") || scope.includes("quoc-te");
        const type = isIntl
            ? "world-events"
            : catStr.includes("event") || catStr.includes("su-kien")
              ? "events"
              : "figures";

        const params = new URLSearchParams({
            type,
            folder,
            slug: rawSlug,
            month: pad(viewMonth),
        });
        if (viewDay >= 1 && viewDay <= 31) params.set("day", pad(viewDay));
        if (occasionType) params.set("occasion", occasionType);
        if (coverMonth && coverMonth !== viewMonth) params.set("srcMonth", pad(coverMonth));
        return `./detail.html?${params.toString()}`;
    };

    const parseHistoryDM = (raw) => {
        const str = String(raw ?? "").trim();
        if (!str || /^(không có|khong co|không rõ|chưa rõ|n\/a|\?)$/i.test(str)) return null;
        const m = str.match(/(?:^|\D)(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?(?=\D|$)/);
        if (!m) return null;
        const day = Number(m[1]);
        const month = Number(m[2]);
        if (day < 1 || day > 31 || month < 1 || month > 12) return null;
        return { day, month, year: m[3] || "" };
    };

    const loadHistorySearchIndex = async () => {
        const primaryItems = [];
        const byDayMap = new Map();
        const seenPrimary = new Set();

        const pushToDayMap = (dayKey, record) => {
            if (!byDayMap.has(dayKey)) byDayMap.set(dayKey, []);
            const bucket = byDayMap.get(dayKey);
            if (!bucket.some((it) => it.href === record.href)) bucket.push(record);
        };

        if (window.HistoryEngine) {
            const HE = window.HistoryEngine;
            await HE.hydrateAllMonthsInBackground().catch(() => {});
            const allMonths = await Promise.all(
                Array.from({ length: 12 }, (_, idx) => HE.getMonthItems(idx + 1).catch(() => [])),
            );

            allMonths.flat().forEach((item) => {
                if (!item || !item.ten) return;
                const isIntl = HE.isInternationalEntry(item);
                const mediaType = HE.resolveMediaType(item);
                const badge = isIntl
                    ? "Quốc tế"
                    : mediaType === "events"
                      ? "Sự kiện VN"
                      : item.occasionType === "death"
                        ? "Ngày mất"
                        : "Danh nhân";
                const dateTag = `${pad(item.viewDay)}/${pad(item.viewMonth)}`;
                const href = HE.buildDetailUrl(item, item.viewMonth, item.viewDay);

                const dayRecord = {
                    group: "Ngày này năm xưa",
                    title: item.ten,
                    sub: item.hien_thi_nhan_dip || `${dateTag} • ${item.linh_vuc || "Lịch sử"}`,
                    badge,
                    href,
                    priority: item.priority || 2,
                };
                pushToDayMap(dateTag, dayRecord);

                const primaryKey = item.image_slug || item.slug || item.id || item.ten;
                if (item.isPrimary && !seenPrimary.has(primaryKey)) {
                    seenPrimary.add(primaryKey);
                    const subParts = [dateTag, item.linh_vuc, item.hien_thi_nhan_dip].filter(Boolean);
                    primaryItems.push({
                        group: "Lịch sử & Danh nhân",
                        title: item.ten,
                        sub: subParts.join(" • "),
                        badge: isIntl ? "Quốc tế" : mediaType === "events" ? "Sự kiện" : "Danh nhân",
                        href,
                        searchKey: normalizeText(
                            `${item.ten} ${item.linh_vuc || ""} ${item.hien_thi_nhan_dip || ""} ${item.ngay_sinh || ""} ${item.nam_sinh || ""} ${item.ngay_mat || ""} ${item.nam_mat || ""} ${item.nam || ""} ${dateTag}`,
                        ),
                    });
                }
            });

            return { primaryItems, byDayMap };
        }

        const [monthResults, worldRaw] = await Promise.all([
            Promise.all(
                Array.from({ length: 12 }, (_, idx) => {
                    const m = idx + 1;
                    return fetchJsonWithTimeout(`./api/thang-${pad(m)}.json`, 4500)
                        .then((data) => ({ m, list: extractCollection(data) }))
                        .catch(() => ({ m, list: [] }));
                }),
            ),
            fetchJsonWithTimeout(DEEP_SEARCH_CONFIG.worldEventsUrl, 4500).catch(() => []),
        ]);

        const registerEntry = (entry, srcMonth, isIntlForce = false) => {
            if (!entry || typeof entry !== "object" || !entry.ten) return;
            const isIntl =
                isIntlForce ||
                Boolean(entry.is_international) ||
                String(entry.category_id || "")
                    .toLowerCase()
                    .includes("world-event");
            const isEvent =
                isIntl ||
                String(entry.category_id || entry.loai || "")
                    .toLowerCase()
                    .includes("event");
            const primaryKey = entry.image_slug || entry.slug || entry.id || entry.ten;

            const birth = !isEvent ? parseHistoryDM(entry.ngay_sinh) : null;
            const death = !isEvent ? parseHistoryDM(entry.ngay_mat) : null;
            const origOcc = String(entry.hien_thi_nhan_dip || "").trim();
            const origIsDeath = /(ngày mất|tưởng nhớ|hy sinh|từ trần|qua đời|nhập niết bàn|ngày giỗ)/i.test(origOcc);

            const slots = [];
            if (isEvent) {
                const dm =
                    (Number(entry.day) >= 1 && Number(entry.day) <= 31
                        ? { day: Number(entry.day), month: Number(entry.month) || srcMonth }
                        : null) || parseHistoryDM(entry.ngay_hien_thi || entry.ngay_duong || origOcc);
                if (dm) {
                    slots.push({
                        day: dm.day,
                        month: dm.month,
                        occasionType: "event",
                        isPrimary: true,
                        priority: 1,
                        text: origOcc || entry.ten,
                    });
                }
            } else if (birth || death) {
                const birthPrimary = Boolean(birth && (!origIsDeath || !death));
                if (birth) {
                    slots.push({
                        day: birth.day,
                        month: birth.month,
                        occasionType: "birth",
                        isPrimary: birthPrimary,
                        priority: 1,
                        text:
                            birthPrimary && origOcc
                                ? origOcc
                                : `Kỷ niệm ngày sinh của ${entry.ten} (${pad(birth.day)}/${pad(birth.month)}).`,
                    });
                }
                if (death && (!birth || birth.day !== death.day || birth.month !== death.month)) {
                    const deathPrimary = !birthPrimary;
                    const customDeath = String(entry.hien_thi_ngay_mat || "").trim();
                    const autoDeath = `Tưởng nhớ ngày mất của ${entry.ten} (${pad(death.day)}/${pad(death.month)}${entry.nam_mat && !/^không/i.test(entry.nam_mat) ? `/${entry.nam_mat}` : ""}).`;
                    slots.push({
                        day: death.day,
                        month: death.month,
                        occasionType: "death",
                        isPrimary: deathPrimary,
                        priority: deathPrimary ? 2 : 3,
                        text: deathPrimary && origOcc ? origOcc : customDeath || autoDeath,
                    });
                }
            } else {
                const dm = parseHistoryDM(entry.ngay_hien_thi || entry.ngay_duong || origOcc);
                if (dm) {
                    const occType = origIsDeath ? "death" : "birth";
                    slots.push({
                        day: dm.day,
                        month: dm.month,
                        occasionType: occType,
                        isPrimary: true,
                        priority: occType === "death" ? 2 : 1,
                        text: origOcc || entry.ten,
                    });
                }
            }

            slots.forEach((slot) => {
                const dateTag = `${pad(slot.day)}/${pad(slot.month)}`;
                const href = buildHistorySearchHrefFallback(entry, slot.day, slot.month, slot.occasionType, srcMonth);
                const badge = isIntl
                    ? "Quốc tế"
                    : isEvent
                      ? "Sự kiện VN"
                      : slot.occasionType === "death"
                        ? "Ngày mất"
                        : "Danh nhân";

                pushToDayMap(dateTag, {
                    group: "Ngày này năm xưa",
                    title: entry.ten,
                    sub: slot.text,
                    badge,
                    href,
                    priority: slot.priority,
                });

                if (slot.isPrimary && !seenPrimary.has(primaryKey)) {
                    seenPrimary.add(primaryKey);
                    primaryItems.push({
                        group: "Lịch sử & Danh nhân",
                        title: entry.ten,
                        sub: [dateTag, entry.linh_vuc, slot.text].filter(Boolean).join(" • "),
                        badge: isIntl ? "Quốc tế" : isEvent ? "Sự kiện" : "Danh nhân",
                        href,
                        searchKey: normalizeText(
                            `${entry.ten} ${entry.linh_vuc || ""} ${slot.text} ${entry.ngay_sinh || ""} ${entry.nam_sinh || ""} ${entry.ngay_mat || ""} ${entry.nam_mat || ""} ${entry.nam || ""} ${dateTag}`,
                        ),
                    });
                }
            });
        };

        monthResults.forEach(({ m, list }) => list.forEach((entry) => registerEntry(entry, m, false)));
        extractCollection(worldRaw).forEach((entry) => registerEntry(entry, Number(entry.month) || 1, true));

        byDayMap.forEach((bucket) => bucket.sort((a, b) => (a.priority || 2) - (b.priority || 2)));
        return { primaryItems, byDayMap };
    };

    const normalizeIchingRecords = (rawList) =>
        extractCollection(rawList)
            .map((raw, idx) => {
                if (!raw || typeof raw !== "object") return null;
                const num = raw.number ?? (typeof raw.id === "number" ? raw.id : idx + 1);
                const nameVi = raw.ten_que || pickLocalizedText(raw.name) || raw.title || "";
                if (!nameVi) return null;

                const nameEn = typeof raw.name === "object" ? raw.name.en || "" : raw.en_name || "";
                const han = raw.han_tu || raw.chinese || (typeof raw.name === "object" ? raw.name.han || "" : "");
                const status = raw.trang_thai || raw.status || raw.fortune || "";
                const nature = raw.tuong_que || raw.nature || raw.thuong_ha || "";
                const keywords = joinKeywordList(raw.tu_khoa, raw.keywords);
                const summary = raw.summary || raw.loi_khuyen || raw.meaning || "";
                const slug = raw.slug || `${pad(num)}-${toSlug(nameVi)}`;

                const subParts = [nature, keywords || summary].filter(Boolean);
                return {
                    group: "Kinh Dịch (64 Quẻ)",
                    title: `Quẻ ${pad(num)}: ${nameVi}${han ? ` (${han})` : ""}`,
                    sub: subParts.join(" • ") || "Xem tượng quẻ, hào từ và lời khuyên ứng dụng",
                    badge: status || "Kinh Dịch",
                    href: buildDetailHref(DEEP_SEARCH_CONFIG.iching, raw, slug),
                    searchKey: normalizeText(
                        `que ${num} ${pad(num)} ${nameVi} ${nameEn} ${han} ${raw.ma_hao || ""} ${nature} ${status} ${keywords} ${summary}`,
                    ),
                };
            })
            .filter(Boolean);

    const normalizeTarotRecords = (rawList) =>
        extractCollection(rawList)
            .map((raw, idx) => {
                if (!raw || typeof raw !== "object") return null;
                const nameVi = pickLocalizedText(raw.name) || raw.title_vi || raw.title || "";
                const nameEn = typeof raw.name === "object" ? raw.name.en || "" : raw.name_en || raw.en || "";
                const mainTitle =
                    nameVi && nameEn && normalizeText(nameVi) !== normalizeText(nameEn)
                        ? `${nameVi} (${nameEn})`
                        : nameVi || nameEn;
                if (!mainTitle) return null;

                const num = raw.number ?? idx;
                const roman = raw.roman || "";
                const arcana = raw.arcana || raw.suit || raw.group || "Tarot";
                const keywords = joinKeywordList(raw.keywords, raw.upright?.keywords, raw.reversed?.keywords);
                const summary =
                    pickLocalizedText(raw.summary) ||
                    pickLocalizedText(raw.upright?.summary) ||
                    pickLocalizedText(raw.upright?.message) ||
                    "";
                const slug =
                    raw.slug || (typeof raw.id === "string" ? raw.id : `${pad(num)}-${toSlug(nameEn || nameVi)}`);

                return {
                    group: "Tarot (78 Lá)",
                    title: roman ? `${roman}. ${mainTitle}` : mainTitle,
                    sub: summary || keywords || "Xem luận giải lá xuôi, lá ngược và thông điệp",
                    badge: typeof arcana === "string" ? arcana : "Tarot",
                    href: buildDetailHref(DEEP_SEARCH_CONFIG.tarot, raw, slug),
                    searchKey: normalizeText(
                        `tarot ${roman} ${num} ${pad(num)} ${nameVi} ${nameEn} ${arcana} ${raw.element || ""} ${keywords} ${summary}`,
                    ),
                };
            })
            .filter(Boolean);

    const normalizeNumerologyRecords = (rawList) =>
        extractCollection(rawList)
            .map((raw, idx) => {
                if (!raw || typeof raw !== "object") return null;
                const title = pickLocalizedText(raw.title) || pickLocalizedText(raw.name) || raw.ten_the || "";
                if (!title) return null;

                const num = raw.number ?? raw.so ?? raw.code ?? idx + 1;
                const groupTag = pickLocalizedText(raw.category) || pickLocalizedText(raw.group) || "Thần số học";
                const keywords = joinKeywordList(raw.keywords, raw.tu_khoa);
                const summary =
                    pickLocalizedText(raw.summary) ||
                    pickLocalizedText(raw.message) ||
                    pickLocalizedText(raw.meaning) ||
                    "";
                const slug = raw.slug || (typeof raw.id === "string" ? raw.id : `${pad(num)}-${toSlug(title)}`);

                const titleHasNumber = new RegExp(`\\b${num}\\b`).test(title);
                return {
                    group: "Thần Số Học (60 Lá)",
                    title: titleHasNumber ? title : `Số ${num} • ${title}`,
                    sub: summary || keywords || "Xem thông điệp năng lượng, điểm mạnh và bài học",
                    badge: groupTag,
                    href: buildDetailHref(DEEP_SEARCH_CONFIG.numerology, raw, slug),
                    searchKey: normalizeText(
                        `than so hoc so ${num} ${pad(num)} ${title} ${groupTag} ${keywords} ${summary}`,
                    ),
                };
            })
            .filter(Boolean);

    const normalizePhiTinhRecords = (rawList) =>
        extractCollection(rawList)
            .map((raw, idx) => {
                if (!raw || typeof raw !== "object") return null;
                const num = raw.star ?? raw.number ?? raw.id ?? idx + 1;
                const title = pickLocalizedText(raw.name) || raw.title || raw.ten_sao || "";
                if (!title) return null;

                const elem = pickLocalizedText(raw.element) || raw.ngu_hanh || "";
                const nature = pickLocalizedText(raw.nature) || raw.tinh_chat || "";
                const keywords = joinKeywordList(raw.keywords, raw.tu_khoa);
                const summary = pickLocalizedText(raw.summary) || raw.mo_ta || raw.meaning || "";

                return {
                    group: "Huyền Không Phi Tinh (9 Sao)",
                    title: title.includes(String(num)) ? title : `Cửu Tinh số ${num} • ${title}`,
                    sub:
                        [elem, nature, summary || keywords].filter(Boolean).join(" • ") ||
                        "Xem ý nghĩa, kích hoạt & hóa giải Vận 9",
                    badge: "Phi Tinh",
                    href: `${DEEP_SEARCH_CONFIG.phitinh.detailPage}?star=${encodeURIComponent(String(num))}`,
                    searchKey: normalizeText(
                        `phi tinh cuu tinh sao ${num} ${title} ${elem} ${nature} ${keywords} ${summary}`,
                    ),
                };
            })
            .filter(Boolean);

    const normalizeVanKhanRecords = (rawList) =>
        extractCollection(rawList)
            .map((raw) => {
                if (!raw || typeof raw !== "object" || !raw.title || !raw.slug) return null;
                return {
                    group: "Kho Văn Khấn Cổ Truyền",
                    title: raw.title,
                    sub: raw.occasion
                        ? `${raw.occasion} — ${raw.shortDesc || ""}`
                        : raw.shortDesc || "Đọc bài văn khấn tự điền tên tín chủ & checklist sắm lễ",
                    badge: raw.categoryLabel || "Văn khấn",
                    href: `${DEEP_SEARCH_CONFIG.vankhan.detailPage}?slug=${encodeURIComponent(raw.slug)}`,
                    searchKey: normalizeText(
                        `van khan bai cung ${raw.title} ${raw.categoryLabel || ""} ${raw.occasion || ""} ${raw.shortDesc || ""}`,
                    ),
                };
            })
            .filter(Boolean);

    // Tải lười (lazy-load) toàn bộ 8 kho dữ liệu ở lần đầu bấm Ctrl + K
    const ensureDeepSearchIndexLoaded = () => {
        if (deepSearchLoaded) return Promise.resolve();
        if (deepSearchPromise) return deepSearchPromise;

        deepSearchPromise = Promise.all([
            fetchJsonWithTimeout(DEEP_SEARCH_CONFIG.holidaysVnUrl, 4500).catch(() => []),
            fetchJsonWithTimeout(DEEP_SEARCH_CONFIG.holidaysBudUrl, 4500).catch(() => []),
            fetchJsonWithTimeout(DEEP_SEARCH_CONFIG.worldCitiesUrl, 4500).catch(() => []),
            fetchJsonWithTimeout(DEEP_SEARCH_CONFIG.iching.url, 4500).catch(() => []),
            loadTarotSource().catch(() => []),
            fetchJsonWithTimeout(DEEP_SEARCH_CONFIG.numerology.url, 4500).catch(() => []),
            fetchJsonWithTimeout(DEEP_SEARCH_CONFIG.phitinh.url, 4500).catch(() => []),
            fetchJsonWithTimeout(DEEP_SEARCH_CONFIG.vankhan.url, 4500).catch(() => []),
            loadHistorySearchIndex().catch(() => ({ primaryItems: [], byDayMap: new Map() })),
        ])
            .then(
                ([
                    vnHolidays,
                    budHolidays,
                    cities,
                    ichingRaw,
                    tarotRaw,
                    numerologyRaw,
                    phitinhRaw,
                    vankhanRaw,
                    historyBundle,
                ]) => {
                    const seenSlugs = new Set();
                    const allHolidays = [...extractCollection(vnHolidays), ...extractCollection(budHolidays)];

                    deepHolidayItems = [];
                    allHolidays.forEach((raw) => {
                        if (!raw || typeof raw !== "object") return;
                        const title = raw.name?.vi || raw.short_label || "";
                        if (!title) return;
                        const slug = raw.slug || toSlug(title);
                        if (!slug || seenSlugs.has(slug)) return;
                        seenSlugs.add(slug);

                        const calTag =
                            raw.tradition === "buddhism"
                                ? "Phật giáo"
                                : raw.calendar_type === "lunar"
                                  ? "Lễ Âm lịch"
                                  : raw.is_day_off
                                    ? "Nghỉ lễ"
                                    : "Lễ Dương lịch";
                        const dateHint =
                            raw.day && raw.month
                                ? `${pad(raw.day)}/${pad(raw.month)} ${raw.calendar_type === "lunar" ? "ÂL" : "DL"}`
                                : "";
                        const summary = raw.summary || `Xem đếm ngược, phong tục và lời chúc cho ${title}`;

                        deepHolidayItems.push({
                            group: "Lễ Tết & Sự kiện",
                            title,
                            sub: dateHint ? `${dateHint} — ${summary}` : summary,
                            badge: calTag,
                            href: `./festival.html?event=${encodeURIComponent(slug)}`,
                            searchKey: normalizeText(`${title} ${raw.short_label || ""} ${dateHint} ${summary}`),
                        });
                    });

                    deepCityItems = extractCollection(cities)
                        .filter((c) => c && c.id && c.name)
                        .map((c) => ({
                            group: "Giờ Quốc Tế",
                            title: `Giờ ${c.name}, ${c.country || ""}`.replace(/,\s*$/, ""),
                            sub: `${c.region || "Quốc tế"} • Múi giờ ${c.tz || ""} • Xem đồng hồ & 12 canh giờ`,
                            badge: "Đồng hồ",
                            href: `./clock.html?city=${encodeURIComponent(c.id)}`,
                            searchKey: normalizeText(
                                `${c.name} ${c.country || ""} ${c.region || ""} ${(c.landmarks || []).join(" ")}`,
                            ),
                        }));

                    deepIchingItems = normalizeIchingRecords(ichingRaw);
                    deepTarotItems = normalizeTarotRecords(tarotRaw);
                    deepNumerologyItems = normalizeNumerologyRecords(numerologyRaw);
                    deepPhiTinhItems = normalizePhiTinhRecords(phitinhRaw);
                    deepVanKhanItems = normalizeVanKhanRecords(vankhanRaw);
                    deepHistoryItems = historyBundle?.primaryItems || [];
                    deepHistoryByDay = historyBundle?.byDayMap || new Map();

                    deepSearchLoaded = true;

                    const modal = document.getElementById("quick-search-modal");
                    const input = modal?.querySelector("#quick-search-input");
                    if (modal && !modal.hidden && input && input.value.trim().length >= 2) {
                        renderQuickSearchResults(input.value);
                    }
                },
            )
            .catch(() => {
                deepSearchPromise = null;
            });

        return deepSearchPromise;
    };

    window.QuickSearchDebug = () => ({
        loaded: deepSearchLoaded,
        history: deepHistoryItems.length,
        historyDays: deepHistoryByDay.size,
        holidays: deepHolidayItems.length,
        vankhan: deepVanKhanItems.length,
        phitinh: deepPhiTinhItems.length,
        cities: deepCityItems.length,
        iching: deepIchingItems.length,
        tarot: deepTarotItems.length,
        numerology: deepNumerologyItems.length,
    });

    const ensureQuickSearchModal = () => {
        const allModals = Array.from(document.querySelectorAll("#quick-search-modal"));
        let modal = allModals.find((el) => el.dataset.searchBound === "true") || allModals[0] || null;

        allModals.forEach((el) => {
            if (el !== modal) el.remove();
        });

        if (!modal) {
            const wrapper = document.createElement("div");
            wrapper.innerHTML = `
                <div
                    class="quick-search"
                    id="quick-search-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="quick-search-label"
                    hidden
                >
                    <div class="quick-search__backdrop" id="quick-search-backdrop" aria-hidden="true"></div>
                    <div class="quick-search__dialog" role="document">
                        <div class="quick-search__bar">
                            <label for="quick-search-input" id="quick-search-label" class="clock-page__sr-only">
                                Tìm kiếm nhanh ngày tốt, năm, văn khấn, sao hạn, xông đất, bát trạch, danh nhân, Kinh Dịch và Tarot
                            </label>
                            <img
                                src="./assets/icons/search.svg"
                                alt=""
                                aria-hidden="true"
                                class="quick-search__bar-icon"
                            />
                            <input
                                type="search"
                                id="quick-search-input"
                                class="quick-search__input"
                                placeholder="Gõ ngày (21/12), năm (2027), văn khấn, xông đất, sao hạn, bát trạch, Kinh Dịch..."
                                autocomplete="off"
                                spellcheck="false"
                            />
                            <button
                                type="button"
                                class="quick-search__close"
                                id="quick-search-close"
                                aria-label="Đóng hộp tìm kiếm nhanh"
                                title="Đóng (Esc)"
                            >
                                Esc
                            </button>
                        </div>
                        <div class="quick-search__body">
                            <ul
                                class="quick-search__list"
                                id="quick-search-results"
                                role="listbox"
                                aria-label="Kết quả tìm kiếm nhanh"
                            ></ul>
                        </div>
                        <footer class="quick-search__foot">
                            <span class="quick-search__hint"><kbd>&#8593;</kbd><kbd>&#8595;</kbd> Di chuyển</span>
                            <span class="quick-search__hint"><kbd>Enter</kbd> Mở nhanh</span>
                            <span class="quick-search__hint"><kbd>Esc</kbd> Đóng</span>
                        </footer>
                    </div>
                </div>
            `.trim();
            modal = wrapper.firstElementChild;
            document.body.appendChild(modal);
        } else if (modal.parentElement !== document.body) {
            document.body.appendChild(modal);
        }

        if (modal.dataset.searchBound !== "true") {
            modal.dataset.searchBound = "true";

            modal.querySelector("#quick-search-close")?.addEventListener("click", () => closeQuickSearch());
            modal.querySelector("#quick-search-backdrop")?.addEventListener("click", () => closeQuickSearch());

            const input = modal.querySelector("#quick-search-input");
            input?.addEventListener("input", () => renderQuickSearchResults(input.value));
            input?.addEventListener("keydown", (e) => {
                if (!currentSearchItems.length) return;
                if (e.key === "ArrowDown") {
                    e.preventDefault();
                    activeSearchIdx = (activeSearchIdx + 1) % currentSearchItems.length;
                    updateActiveSearchVisual();
                } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    activeSearchIdx = (activeSearchIdx - 1 + currentSearchItems.length) % currentSearchItems.length;
                    updateActiveSearchVisual();
                } else if (e.key === "Enter") {
                    e.preventDefault();
                    executeSearchItem(currentSearchItems[activeSearchIdx]);
                }
            });

            modal.querySelector("#quick-search-results")?.addEventListener("click", (e) => {
                const btn = e.target.closest("[data-search-idx]");
                if (!btn) return;
                executeSearchItem(currentSearchItems[Number(btn.dataset.searchIdx)]);
            });
        }

        return modal;
    };

    const filterTopMatches = (list, normQ, limit = 4) =>
        list
            .map((item) => ({ item, score: scoreSearchItem(item, normQ) }))
            .filter((entry) => entry.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map((entry) => entry.item);

    const buildDynamicSearchItems = (rawQuery) => {
        const q = rawQuery.trim();
        const dynamic = [];

        // Hỗ trợ gõ ngày dạng dd/mm/yyyy hoặc dd/mm -> hiện cả Lịch Ngày/Tháng + Sự kiện "Ngày này năm xưa"
        const dmy = q.match(/^(\d{1,2})[/.-](\d{1,2})(?:[/.-](\d{4}))?$/);
        if (dmy) {
            const d = Number(dmy[1]);
            const m = Number(dmy[2]);
            const y = dmy[3] ? Number(dmy[3]) : new Date().getFullYear();
            if (y >= 1900 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= new Date(y, m, 0).getDate()) {
                const iso = `${y}-${pad(m)}-${pad(d)}`;
                let lunarSub = `Mở trang Chi Tiết Ngày ${pad(d)}/${pad(m)}/${y}`;
                if (window.LunarEngine?.getFullDayInfo) {
                    const info = window.LunarEngine.getFullDayInfo(d, m, y);
                    lunarSub = `Âm lịch ${info.lunarDay}/${info.lunarMonth}${info.lunarLeap ? "N" : ""} • Ngày ${info.dayCanChi} • ${info.dayNapAm}`;
                }
                dynamic.push(
                    {
                        group: "Nhảy thẳng tới ngày",
                        title: `Xem Chi Tiết Ngày ${pad(d)}/${pad(m)}/${y}`,
                        sub: lunarSub,
                        badge: "Lịch ngày",
                        href: `./day.html?date=${iso}`,
                    },
                    {
                        group: "Nhảy thẳng tới ngày",
                        title: `Xem trên Lịch Tháng ${pad(m)}/${y}`,
                        sub: `Định vị ngày ${pad(d)}/${pad(m)}/${y} trên lưới tháng`,
                        badge: "Lịch tháng",
                        href: `./index.html?date=${iso}`,
                    },
                );

                const dayHistoryHits = deepHistoryByDay.get(`${pad(d)}/${pad(m)}`) || [];
                dynamic.push(...dayHistoryHits.slice(0, 4));
            }
        }

        const yearMatch = q.match(/^(\d{4})$/);
        if (yearMatch) {
            const y = Number(yearMatch[1]);
            if (y >= 1900 && y <= 2100) {
                let cc = "";
                if (window.LunarEngine) {
                    cc = `${window.LunarEngine.THIEN_CAN[(y + 6) % 10]} ${window.LunarEngine.DIA_CHI[(y + 8) % 12]}`;
                }
                const ccTag = cc ? ` (${cc})` : "";
                dynamic.push(
                    {
                        group: "Nhảy thẳng tới năm",
                        title: `Mở Lịch Năm ${y}${ccTag}`,
                        sub: `Xem 12 tháng, Mùng 1 Tết và bảng 24 Tiết khí năm ${y}`,
                        badge: `Lịch ${y}`,
                        href: `./year.html?year=${y}`,
                    },
                    {
                        group: "Nhảy thẳng tới năm",
                        title: `Xem Sao Hạn Gia Đình Năm ${y}${ccTag}`,
                        sub: `Lập bảng Cửu Diệu, Bát Hạn, Tam Tai & Kim Lâu cho cả nhà năm ${y}`,
                        badge: "Sao Hạn",
                        href: `./saohan.html?year=${y}`,
                    },
                );
                if (y >= 2020 && y <= 2060) {
                    dynamic.push({
                        group: "Nhảy thẳng tới năm",
                        title: `Xem Tuổi Xông Đất Năm ${y}${ccTag}`,
                        sub: `Tìm Top 10 tuổi Đại Cát & giờ Hoàng Đạo mở cửa sáng Mùng 1 Tết ${y}`,
                        badge: "Xông Đất",
                        href: `./xongdat.html?year=${y}`,
                    });
                }
            }
        }

        const normQ = normalizeText(q);
        if (normQ && window.SolarTermsShared?.TERMS_24) {
            window.SolarTermsShared.TERMS_24.forEach((t) => {
                if (normalizeText(`${t.name} ${t.season} ${t.meaning}`).includes(normQ)) {
                    dynamic.push({
                        group: "24 Tiết Khí",
                        title: `Tiết ${t.name}`,
                        sub: `${t.season} — ${t.meaning}`,
                        badge: "Giải nghĩa",
                        action: "open-solar-term",
                        termSlug: t.slug,
                    });
                }
            });
        }

        const matchedStatic = !normQ
            ? STATIC_SEARCH_ITEMS.slice(0, 10)
            : STATIC_SEARCH_ITEMS.filter((it) =>
                  normalizeText(`${it.title} ${it.sub} ${it.keywords || ""}`).includes(normQ),
              );

        let matchedDeep = [];
        if (normQ.length >= 2) {
            matchedDeep = [
                ...filterTopMatches(deepVanKhanItems, normQ, 4),
                ...filterTopMatches(deepPhiTinhItems, normQ, 3),
                ...(!dmy ? filterTopMatches(deepHistoryItems, normQ, 4) : []),
                ...filterTopMatches(deepHolidayItems, normQ, 4),
                ...filterTopMatches(deepIchingItems, normQ, 4),
                ...filterTopMatches(deepTarotItems, normQ, 4),
                ...filterTopMatches(deepNumerologyItems, normQ, 4),
                ...filterTopMatches(deepCityItems, normQ, 3),
            ];
        }

        return [...dynamic, ...matchedStatic, ...matchedDeep].slice(0, 20);
    };

    const executeSearchItem = (item) => {
        if (!item) return;

        const opensAnotherOverlay =
            item.action === "open-converter" || item.action === "open-weather" || item.action === "open-solar-term";
        closeQuickSearch({ restoreFocus: !opensAnotherOverlay });

        if (item.action === "open-converter") {
            if (typeof window.openConverterModal === "function") {
                window.openConverterModal(true);
            } else {
                document.getElementById("widget-trigger-btn")?.click();
            }
            return;
        }
        if (item.action === "open-weather") {
            const wxDrop = document.getElementById("header-weather-dropdown");
            if (wxDrop) {
                wxDrop.open = true;
                wxDrop.querySelector("summary")?.focus();
            }
            return;
        }
        if (item.action === "open-solar-term" && window.SolarTermsShared?.openTermModal) {
            window.SolarTermsShared.openTermModal(item.termSlug);
            return;
        }
        if (item.href) {
            window.location.href = item.href;
        }
    };

    const renderQuickSearchResults = (query = "") => {
        const listEl = document.getElementById("quick-search-results");
        if (!listEl) return;

        currentSearchItems = buildDynamicSearchItems(query);
        activeSearchIdx = 0;

        if (!currentSearchItems.length) {
            listEl.innerHTML = `<li class="quick-search__empty">Không tìm thấy kết quả khớp "${escapeHtml(query)}". Thử gõ ngày <b>21/12</b>, năm <b>2027</b>, <b>Văn khấn Thần Tài</b>, <b>Xông đất</b>, <b>Bát Trạch</b> hoặc <b>Càn Vi Thiên</b>.</li>`;
            return;
        }

        let lastGroup = "";
        listEl.innerHTML = currentSearchItems
            .map((item, idx) => {
                const groupHeader =
                    item.group !== lastGroup
                        ? `<li class="quick-search__group-label" role="presentation">${escapeHtml(item.group)}</li>`
                        : "";
                lastGroup = item.group;

                return `
                    ${groupHeader}
                    <li role="none">
                        <button
                            type="button"
                            role="option"
                            aria-selected="${idx === activeSearchIdx}"
                            class="quick-search__item ${idx === activeSearchIdx ? "is-active" : ""}"
                            data-search-idx="${idx}"
                        >
                            <span class="quick-search__item-main">
                                <strong class="quick-search__item-title">${escapeHtml(item.title)}</strong>
                                <span class="quick-search__item-sub">${escapeHtml(item.sub)}</span>
                            </span>
                            <span class="quick-search__item-meta">
                                <span class="quick-search__item-badge">${escapeHtml(item.badge)}</span>
                                <span class="quick-search__item-arrow" aria-hidden="true">&#8594;</span>
                            </span>
                        </button>
                    </li>
                `;
            })
            .join("");
    };

    const updateActiveSearchVisual = () => {
        const listEl = document.getElementById("quick-search-results");
        if (!listEl) return;
        listEl.querySelectorAll("[data-search-idx]").forEach((btn) => {
            const isMatch = Number(btn.dataset.searchIdx) === activeSearchIdx;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-selected", String(isMatch));
            if (isMatch) btn.scrollIntoView({ block: "nearest" });
        });
    };

    const openQuickSearch = () => {
        const modal = ensureQuickSearchModal();
        const input = modal.querySelector("#quick-search-input");
        const trigger = document.getElementById("header-search-trigger");

        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "quick-search" } }));
        closeAllHeaderDropdowns();

        lastFocusedBeforeSearch = document.activeElement;
        modal.hidden = false;
        syncOverlayLock();
        trigger?.setAttribute("aria-expanded", "true");

        ensureDeepSearchIndexLoaded();

        if (input) {
            input.value = "";
            renderQuickSearchResults("");
            setTimeout(() => input.focus(), 20);
        }
    };

    const closeQuickSearch = ({ restoreFocus = true } = {}) => {
        const modal = document.getElementById("quick-search-modal");
        const trigger = document.getElementById("header-search-trigger");
        if (!modal || modal.hidden) return;

        modal.hidden = true;
        syncOverlayLock();
        trigger?.setAttribute("aria-expanded", "false");
        if (restoreFocus && lastFocusedBeforeSearch && typeof lastFocusedBeforeSearch.focus === "function") {
            lastFocusedBeforeSearch.focus();
        }
        lastFocusedBeforeSearch = null;
    };

    // ==================== 5. ĐIỀU PHỐI OVERLAY, BACKDROP & SMART HEADER MOBILE ====================
    const HEADER_DROPDOWN_SELECTOR = ".js-header-dropdown, #header-weather-dropdown";
    const isMobileViewport = () => window.matchMedia?.("(max-width: 767.98px)")?.matches ?? window.innerWidth < 768;

    const closeAllHeaderDropdowns = (exceptEl = null) => {
        document.querySelectorAll(`${HEADER_DROPDOWN_SELECTOR}, .js-cal-dropdown`).forEach((d) => {
            if (d !== exceptEl && d.hasAttribute("open")) {
                d.removeAttribute("open");
            }
        });
    };

    const ensureHeaderBackdrop = () => {
        let backdrop = document.getElementById("header-dropdown-backdrop");
        if (!backdrop) {
            backdrop = document.createElement("div");
            backdrop.id = "header-dropdown-backdrop";
            backdrop.className = "header-backdrop";
            backdrop.setAttribute("aria-hidden", "true");
            document.body.appendChild(backdrop);
        }
        if (backdrop.dataset.bound !== "true") {
            backdrop.dataset.bound = "true";
            backdrop.addEventListener("click", () => {
                closeAllHeaderDropdowns();
                syncOverlayLock();
            });
        }
        return backdrop;
    };

    const hasAnyOverlayOpen = () => {
        const sidebarOpen = Boolean(document.getElementById("calendar-sidebar")?.classList.contains("is-open"));
        const searchModal = document.getElementById("quick-search-modal");
        const searchOpen = Boolean(searchModal && !searchModal.hidden);
        const headerDropdownOpen = Boolean(
            document.querySelector(".js-header-dropdown[open], #header-weather-dropdown[open]"),
        );
        return { sidebarOpen, searchOpen, headerDropdownOpen };
    };

    const syncOverlayLock = () => {
        const { sidebarOpen, searchOpen, headerDropdownOpen } = hasAnyOverlayOpen();
        const mobile = isMobileViewport();

        const headerBackdrop = document.getElementById("header-dropdown-backdrop");
        if (headerBackdrop) {
            headerBackdrop.classList.toggle("is-active", mobile && headerDropdownOpen && !sidebarOpen);
        }

        // Chỉ khóa cuộn trên html để giữ nguyên position: sticky của .header trên Mobile
        const shouldLockScroll = searchOpen || (mobile && (sidebarOpen || headerDropdownOpen));
        document.documentElement.classList.toggle("is-mobile-overlay-open", shouldLockScroll);

        if (sidebarOpen || headerDropdownOpen || searchOpen) {
            const header = document.getElementById("header") || document.getElementById("site-header");
            header?.classList.remove("header--hidden");
        }
    };

    window.syncUiOverlayLock = syncOverlayLock;

    const initHeader = () => {
        const header = document.getElementById("header") || document.getElementById("site-header");
        if (!header) return;

        ensureHeaderBackdrop();

        const activeTheme = document.documentElement.getAttribute("data-theme") || "earth";
        const dropdowns = header.querySelectorAll(HEADER_DROPDOWN_SELECTOR);
        const themeBtns = header.querySelectorAll(".header__theme-btn");
        const langLinks = header.querySelectorAll(".header__lang-link[data-lang]");

        header.classList.toggle("header--scrolled", window.scrollY > 10);

        dropdowns.forEach((current) => {
            const summary = current.querySelector("summary");
            if (summary) summary.setAttribute("aria-expanded", String(current.open));

            current.ontoggle = () => {
                summary?.setAttribute("aria-expanded", String(current.open));
                if (current.open) {
                    closeAllHeaderDropdowns(current);
                    window.dispatchEvent(
                        new CustomEvent("ui:close-overlays", {
                            detail: { except: "header-dropdown", source: current },
                        }),
                    );
                }
                syncOverlayLock();
            };
        });

        themeBtns.forEach((btn) => {
            const isCurrent = btn.dataset.theme === activeTheme;
            btn.classList.toggle("is-active", isCurrent);
            btn.setAttribute("aria-pressed", String(isCurrent));

            btn.onclick = () => {
                applyTheme(btn.dataset.theme);
                btn.closest("details")?.removeAttribute("open");
            };
        });

        langLinks.forEach((link) => {
            if (link.dataset.langBound === "true") return;
            link.dataset.langBound = "true";
            link.addEventListener("click", (e) => {
                e.preventDefault();
                const langCode = link.dataset.lang || "vi";
                if (typeof window.setFengShuiLang === "function") {
                    window.setFengShuiLang(langCode);
                } else {
                    const currentLabel = document.getElementById("header-lang-current");
                    if (currentLabel) currentLabel.textContent = link.textContent.trim();
                    langLinks.forEach((l) => {
                        const isMatch = l === link;
                        l.classList.toggle("header__lang-link--active", isMatch);
                        if (isMatch) l.setAttribute("aria-current", "true");
                        else l.removeAttribute("aria-current");
                    });
                    window.dispatchEvent(new CustomEvent("lang-changed", { detail: { lang: langCode } }));
                }
                link.closest("details")?.removeAttribute("open");
            });
        });

        syncOrbitPhase();
        updateHeaderClock();
        if (clockTimer) clearInterval(clockTimer);
        clockTimer = setInterval(updateHeaderClock, 1000);

        bindWeatherEvents();
        ensureQuickSearchModal();
        syncOverlayLock();
    };

    const handleHeaderScroll = () => {
        scrollRafId = null;
        const header = document.getElementById("header") || document.getElementById("site-header");
        if (!header) return;

        const currentY = Math.max(0, window.scrollY || 0);
        header.classList.toggle("header--scrolled", currentY > 10);

        if (!isMobileViewport()) {
            header.classList.remove("header--hidden");
            lastScrollY = currentY;
            return;
        }

        const { sidebarOpen, searchOpen, headerDropdownOpen } = hasAnyOverlayOpen();
        if (sidebarOpen || searchOpen || headerDropdownOpen || currentY <= 72) {
            header.classList.remove("header--hidden");
            lastScrollY = currentY;
            return;
        }

        const delta = currentY - lastScrollY;
        if (delta > 10) {
            header.classList.add("header--hidden");
            lastScrollY = currentY;
        } else if (delta < -8) {
            header.classList.remove("header--hidden");
            lastScrollY = currentY;
        }
    };

    const bindHeaderGlobalListeners = () => {
        if (isHeaderGlobalBound) return;
        isHeaderGlobalBound = true;

        window.addEventListener(
            "scroll",
            () => {
                if (!scrollRafId) {
                    scrollRafId = requestAnimationFrame(handleHeaderScroll);
                }
            },
            { passive: true },
        );

        window.addEventListener("resize", () => {
            if (!isMobileViewport()) {
                const header = document.getElementById("header") || document.getElementById("site-header");
                header?.classList.remove("header--hidden");
            }
            syncOverlayLock();
        });

        window.addEventListener("ui:close-overlays", (e) => {
            if (e.detail?.except !== "header-dropdown") {
                closeAllHeaderDropdowns(e.detail?.source || null);
            }
            if (e.detail?.except !== "quick-search") {
                closeQuickSearch({ restoreFocus: false });
            }
            syncOverlayLock();
        });

        document.addEventListener("visibilitychange", () => {
            if (!document.hidden) updateHeaderClock();
        });

        document.addEventListener("click", (e) => {
            if (e.target.closest("#header-search-trigger")) {
                e.preventDefault();
                openQuickSearch();
                return;
            }

            const clickPath = typeof e.composedPath === "function" ? e.composedPath() : [];
            let closedAny = false;
            document.querySelectorAll(`${HEADER_DROPDOWN_SELECTOR}, .js-cal-dropdown`).forEach((dropdown) => {
                if (dropdown.hasAttribute("open") && !dropdown.contains(e.target) && !clickPath.includes(dropdown)) {
                    dropdown.removeAttribute("open");
                    closedAny = true;
                }
            });
            if (closedAny) syncOverlayLock();
        });

        document.addEventListener("keydown", (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                const modal = document.getElementById("quick-search-modal");
                if (modal && !modal.hidden) closeQuickSearch();
                else openQuickSearch();
                return;
            }

            if (e.key === "Escape") {
                closeQuickSearch();
                closeAllHeaderDropdowns();
                syncOverlayLock();
            }
        });
    };

    document.addEventListener("DOMContentLoaded", () => {
        bindHeaderGlobalListeners();
        initHeader();
    });

    window.addEventListener("template-loaded", initHeader);
})();
