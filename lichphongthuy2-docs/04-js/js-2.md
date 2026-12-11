### header.js (1182 dòng)

```js
// assets/js/header.js
// Chuyên trách Header: Sticky Scroll, Đồng hồ + Vòng sáng dạ quang 60s,
// Thời tiết Open-Meteo (Bento Tooltip + Popover + Tìm kiếm thành phố toàn cầu + Tab VN/Quốc tế + Micro-toast),
// Tìm kiếm nhanh (Ctrl + K tự khởi tạo Singleton trên body), Dropdown Ngôn ngữ & Theme Ngũ hành
(() => {
    const THEME_STORAGE_KEY = "feng_shui_theme";
    const WX_CITY_KEY = "feng_shui_weather_city";
    const WX_CACHE_KEY = "feng_shui_weather_cache_v1";
    const WX_TOAST_SESSION_KEY = "feng_shui_weather_toast_seen";
    const WX_CACHE_TTL_MS = 20 * 60 * 1000;

    let isHeaderGlobalBound = false;
    let clockTimer = null;
    let weatherToastTimer = null;
    let weatherSearchTimer = null;
    let activeWeatherRegion = "vn";
    let activeSearchIdx = 0;
    let currentSearchItems = [];
    let lastFocusedBeforeSearch = null;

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

    // ==================== 3. DỰ BÁO THỜI TIẾT OPEN-METEO (TOÀN CẦU + UV / AQI / MƯA) ====================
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
        const uv = Number(data.uvIndex || 0);
        const aqi = Number(data.usAqi || 0);
        const rainProb = Number(data.rainProb || 0);
        const feels = Number(data.apparentTemp || data.temp || 0);

        if (wmo.kind === "storm") {
            return {
                severity: "danger",
                pill: "Cảnh báo dông sét",
                toast: `Có mưa dông tại ${data.cityName} — Hạn chế di chuyển ngoài trời`,
                advice: "Khu vực đang có mưa dông hoặc sấm sét. Nên tránh trú nơi an toàn, hạn chế di chuyển và rút thiết bị điện nếu cần.",
            };
        }
        if (aqi >= 150) {
            return {
                severity: "danger",
                pill: `AQI xấu (${Math.round(aqi)})`,
                toast: `Không khí xấu (AQI ${Math.round(aqi)}) — Nên đeo khẩu trang lọc bụi`,
                advice: `Chất lượng không khí ở mức xấu (AQI ${Math.round(aqi)}, PM2.5 ${data.pm25} µg/m³). Nên đeo khẩu trang lọc bụi mịn và hạn chế vận động mạnh ngoài trời.`,
            };
        }
        if (uv >= 11) {
            return {
                severity: "danger",
                pill: `UV cực cao (${uv.toFixed(1)})`,
                toast: `Tia UV cực cao (${uv.toFixed(1)}) — Cần che chắn kỹ khi ra ngoài`,
                advice: `Chỉ số tia UV đạt mức cực cao (${uv.toFixed(1)}). Tránh phơi nắng trực tiếp giai đoạn giữa trưa, dùng kem chống nắng, kính râm và áo dài tay.`,
            };
        }
        if (uv >= 8) {
            return {
                severity: "warn",
                pill: `UV cao (${uv.toFixed(1)})`,
                toast: `Tia UV cao (${uv.toFixed(1)}) — Nhớ mang kính râm & áo chống nắng`,
                advice: `Tia UV hiện ở mức cao (${uv.toFixed(1)}). Nên che chắn kỹ, mang kính râm và uống đủ nước khi di chuyển ngoài trời.`,
            };
        }
        if (aqi >= 101) {
            return {
                severity: "warn",
                pill: `Bụi mịn cao (AQI ${Math.round(aqi)})`,
                toast: `Bụi mịn tăng cao (AQI ${Math.round(aqi)}) — Nhóm nhạy cảm nên đeo khẩu trang`,
                advice: `Không khí kém cho nhóm nhạy cảm (AQI ${Math.round(aqi)}, PM2.5 ${data.pm25} µg/m³). Nên đeo khẩu trang khi ra đường giờ cao điểm.`,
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
        return {
            severity: "ok",
            pill: "Thời tiết dễ chịu",
            toast: "",
            advice: `Thời tiết tương đối thuận lợi cho việc xuất hành và sinh hoạt thường ngày (UV ${uv.toFixed(1)}, AQI ${Math.round(aqi)}).`,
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

        tipEl.innerHTML = `
            <strong class="bento-tooltip__title">
                ✦ ${escapeHtml(data.cityName)} • ${Math.round(data.temp)}°C (${escapeHtml(wmo.label)})
            </strong>
            <span class="bento-tooltip__desc">
                ${escapeHtml(alertInfo.pill)} • UV ${Number(data.uvIndex).toFixed(1)} • AQI ${Math.round(data.usAqi)} • Mưa ${Math.round(data.rainProb)}%
            </span>
            <span class="bento-tooltip__tag">✦ Bấm để xem chi tiết &amp; đổi thành phố &#8594;</span>
        `;
    };

    const renderWeatherUI = (data, { allowToast = false } = {}) => {
        const root = document.getElementById("header-weather-root");
        if (!root || !data) return;

        const wmo = mapWmoWeather(data.weatherCode, data.isDay);
        const alertInfo = evaluateWeatherAlert(data);

        // Đoạn 1: Gắn cả mức cảnh báo và loại thời tiết để CSS chạy animation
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

        // Đoạn 2: Phân mức UV dạng if/else ngắn gọn thay cho 1 dòng dài
        const uvVal = Number(data.uvIndex || 0);
        let uvLevel = "Thấp";
        if (uvVal >= 11) uvLevel = "Cực hại";
        else if (uvVal >= 8) uvLevel = "Rất cao";
        else if (uvVal >= 6) uvLevel = "Cao";
        else if (uvVal >= 3) uvLevel = "Trung bình";

        setEl("header-weather-city", data.cityName);
        setEl("header-weather-desc", wmo.label);
        setEl("header-weather-hero-temp", `${Math.round(data.temp)}°C`);
        setEl("header-weather-feels", `Cảm nhận: ${Math.round(data.apparentTemp)}°C`);
        setEl("header-weather-status-pill", alertInfo.pill);
        setEl("header-weather-rain", `${Math.round(data.rainProb)}% (3 giờ tới)`);
        setEl("header-weather-uv", `${uvVal.toFixed(1)} • ${uvLevel}`);
        setEl("header-weather-aqi", `${Math.round(data.usAqi)} • ${data.pm25} µg/m³`);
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
        const cityKey = `${cityObj.lat.toFixed(2)},${cityObj.lon.toFixed(2)}`;
        if (!forceRefresh) {
            const cached = readWeatherCache(cityKey);
            if (cached) {
                renderWeatherUI(cached, { allowToast });
                return;
            }
        }

        const forecastUrl =
            `https://api.open-meteo.com/v1/forecast?latitude=${cityObj.lat}&longitude=${cityObj.lon}` +
            `&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day` +
            `&hourly=precipitation_probability&forecast_days=1&timezone=auto`;

        const airUrl =
            `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${cityObj.lat}&longitude=${cityObj.lon}` +
            `&current=us_aqi,pm2_5,uv_index&timezone=auto`;

        try {
            const [fRes, aRes] = await Promise.all([fetch(forecastUrl), fetch(airUrl)]);
            if (!fRes.ok) throw new Error("Forecast error");
            const fJson = await fRes.json();
            const aJson = aRes.ok ? await aRes.json() : {};

            const cur = fJson.current || {};
            const air = aJson.current || {};

            const nowHour = new Date().getHours();
            const probs = Array.isArray(fJson.hourly?.precipitation_probability)
                ? fJson.hourly.precipitation_probability.slice(nowHour, nowHour + 3)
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
                usAqi: Number(air.us_aqi ?? 35),
                pm25: Number(air.pm2_5 ?? 10).toFixed(1),
                uvIndex: Number(air.uv_index ?? 0),
                fetchedAt: Date.now(),
            };

            try {
                localStorage.setItem(WX_CACHE_KEY, JSON.stringify(payload));
            } catch (err) {
                // Bỏ qua lỗi quota
            }
            renderWeatherUI(payload, { allowToast });
        } catch (err) {
            const descEl = document.getElementById("header-weather-desc");
            if (descEl) descEl.textContent = "Không thể kết nối máy chủ thời tiết";
        }
    };

    const searchGlobalCities = async (query) => {
        const listEl = document.getElementById("header-weather-search-results");
        if (!listEl) return;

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
            const res = await fetch(url);
            if (!res.ok) throw new Error("Geocoding failed");
            const json = await res.json();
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

        // Chuyển tab Việt Nam | Quốc tế
        document.getElementById("header-weather-region-tabs")?.addEventListener("click", (e) => {
            const tab = e.target.closest("[data-wx-region]");
            if (!tab) return;
            syncWeatherRegionTabs(tab.dataset.wxRegion);
            renderWeatherCitiesChips(getSavedWeatherCity().id);
        });

        // Chọn 1 trong 6 thành phố nhanh
        document.getElementById("header-weather-cities")?.addEventListener("click", (e) => {
            const chip = e.target.closest("[data-wx-city-id]");
            if (!chip) return;
            const found = ALL_PRESET_CITIES.find((c) => c.id === chip.dataset.wxCityId);
            if (!found) return;
            saveWeatherCity(found);
            fetchWeatherForCity(found, { forceRefresh: false, allowToast: false });
        });

        // Ô tìm kiếm thành phố toàn cầu (debounce 320ms)
        searchInput?.addEventListener("input", () => {
            clearTimeout(weatherSearchTimer);
            const val = searchInput.value;
            if (val.trim().length < 2) {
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

        document.getElementById("header-weather-refresh-btn")?.addEventListener("click", () => {
            fetchWeatherForCity(getSavedWeatherCity(), { forceRefresh: true, allowToast: false });
        });

        document.getElementById("header-weather-gps-btn")?.addEventListener("click", (e) => {
            const btn = e.currentTarget;
            if (!navigator.geolocation) return;
            btn.disabled = true;
            btn.textContent = "Đang định vị...";
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const gpsCity = {
                        id: "gps",
                        name: "Vị trí của bạn",
                        lat: pos.coords.latitude,
                        lon: pos.coords.longitude,
                        region: "vn",
                    };
                    saveWeatherCity(gpsCity);
                    fetchWeatherForCity(gpsCity, { forceRefresh: true, allowToast: false }).finally(() => {
                        btn.disabled = false;
                        btn.textContent = "Vị trí tôi";
                    });
                },
                () => {
                    btn.disabled = false;
                    btn.textContent = "Vị trí tôi";
                },
                { timeout: 8000 },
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
    };

    // ==================== 4. TÌM KIẾM NHANH (CTRL + K — SINGLETON GẮN TRÊN BODY) ====================
    const STATIC_SEARCH_ITEMS = [
        {
            group: "Trang & Công cụ",
            title: "Lịch Tháng Vạn Niên",
            sub: "Xem lịch Âm – Dương theo tháng, ngày Hoàng Đạo & sự kiện",
            badge: "Trang chủ",
            href: "./index.html",
            keywords: "lich thang trang chu am lich duong lich van nien",
        },
        {
            group: "Trang & Công cụ",
            title: "Chi Tiết Ngày Hôm Nay",
            sub: "Hướng xuất hành, 12 canh giờ, 28 Tú, Khổng Minh Lục Diệu",
            badge: "Lịch ngày",
            href: "./day.html",
            keywords: "lich ngay chi tiet ngay hom nay huong xuat hanh luc dieu nhi thap bat tu",
        },
        {
            group: "Trang & Công cụ",
            title: "Lịch Năm (12 Tháng & 24 Tiết Khí)",
            sub: "Tổng quan vận niên, bộ lọc lễ Tết, Mùng 1 & Rằm cả năm",
            badge: "Lịch năm",
            href: "./year.html",
            keywords: "lich nam 12 thang van nien nghi le dai 24 tiet khi",
        },
        {
            group: "Trang & Công cụ",
            title: "Lập Lá Số Bát Tự (Tứ Trụ)",
            sub: "Tính Năm – Tháng – Ngày – Giờ, Ngũ Hành & Dụng Thần",
            badge: "Huyền học",
            href: "./bazi.html",
            keywords: "bat tu tu tru la so ngu hanh dung than menh",
        },
        {
            group: "Trang & Công cụ",
            title: "Đồng Hồ 12 Canh Giờ",
            sub: "Tra cứu giờ Hoàng Đạo / Hắc Đạo, 12 con giáp theo thời gian thực",
            badge: "Canh giờ",
            href: "./clock.html",
            keywords: "dong ho 12 canh gio gio hoang dao gio hac dao ty suu dan mao",
        },
        {
            group: "Trang & Công cụ",
            title: "Kho Tiện Ích & Huyền Học",
            sub: "Kinh Dịch, Thần Số Học, Từ điển cổ học & tiện ích tra cứu",
            badge: "Tiện ích",
            href: "./utilities.html",
            keywords: "tien ich utilities kinh dich than so hoc tu dien co hoc",
        },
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
            title: "Tết Nguyên Đán & Nghỉ Lễ Trong Năm",
            sub: "Xem nhanh toàn bộ ngày lễ lớn và đếm ngược trên Lịch Năm",
            badge: "Lễ Tết",
            href: "./year.html",
            keywords: "tet nguyen dan mung 1 tet gio to hung vuong trung thu vu lan 30/4 2/9",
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

    const ensureQuickSearchModal = () => {
        let modal = document.getElementById("quick-search-modal");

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
                                Tìm kiếm nhanh ngày, năm, tiết khí, lễ Tết và tiện ích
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
                                placeholder="Gõ ngày (VD: 15/08/2026), năm (2027), tiết khí, Bát Tự, lễ Tết..."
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

            modal.querySelector("#quick-search-close")?.addEventListener("click", closeQuickSearch);
            modal.querySelector("#quick-search-backdrop")?.addEventListener("click", closeQuickSearch);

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

    const buildDynamicSearchItems = (rawQuery) => {
        const q = rawQuery.trim();
        const dynamic = [];

        const dmy = q.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
        if (dmy) {
            const d = Number(dmy[1]);
            const m = Number(dmy[2]);
            const y = Number(dmy[3]);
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
            }
        }

        const yearMatch = q.match(/^(\d{4})$/);
        if (yearMatch) {
            const y = Number(yearMatch[1]);
            if (y >= 1900 && y <= 2100) {
                let yearSub = `Xem toàn bộ 12 tháng, ngày lễ và 24 Tiết khí năm ${y}`;
                if (window.LunarEngine) {
                    const cc = `${window.LunarEngine.THIEN_CAN[(y + 6) % 10]} ${window.LunarEngine.DIA_CHI[(y + 8) % 12]}`;
                    yearSub = `Năm ${cc} • Xem 12 tháng, Mùng 1 Tết và 24 Tiết khí`;
                }
                dynamic.push({
                    group: "Nhảy thẳng tới năm",
                    title: `Mở Lịch Năm ${y}`,
                    sub: yearSub,
                    badge: `Năm ${y}`,
                    href: `./year.html?year=${y}`,
                });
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
            ? STATIC_SEARCH_ITEMS.slice(0, 8)
            : STATIC_SEARCH_ITEMS.filter((it) =>
                  normalizeText(`${it.title} ${it.sub} ${it.keywords || ""}`).includes(normQ),
              );

        return [...dynamic, ...matchedStatic].slice(0, 10);
    };

    const executeSearchItem = (item) => {
        if (!item) return;
        closeQuickSearch();

        if (item.action === "open-converter") {
            document.getElementById("widget-trigger-btn")?.click();
            return;
        }
        if (item.action === "open-weather") {
            const wxDrop = document.getElementById("header-weather-dropdown");
            if (wxDrop) wxDrop.open = true;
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
            listEl.innerHTML = `<li class="quick-search__empty">Không tìm thấy kết quả khớp "${escapeHtml(query)}". Thử gõ ngày dạng <b>15/08/2026</b> hoặc năm <b>2027</b>.</li>`;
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

        document.querySelectorAll(".js-header-dropdown[open], .js-cal-dropdown[open]").forEach((d) => {
            d.removeAttribute("open");
        });

        lastFocusedBeforeSearch = document.activeElement;
        modal.hidden = false;
        document.body.style.overflow = "hidden";
        trigger?.setAttribute("aria-expanded", "true");

        if (input) {
            input.value = "";
            renderQuickSearchResults("");
            setTimeout(() => input.focus(), 20);
        }
    };

    const closeQuickSearch = () => {
        const modal = document.getElementById("quick-search-modal");
        const trigger = document.getElementById("header-search-trigger");
        if (!modal || modal.hidden) return;

        modal.hidden = true;
        document.body.style.overflow = "";
        trigger?.setAttribute("aria-expanded", "false");
        if (lastFocusedBeforeSearch && typeof lastFocusedBeforeSearch.focus === "function") {
            lastFocusedBeforeSearch.focus();
            lastFocusedBeforeSearch = null;
        }
    };

    // ==================== 5. KHỞI TẠO HEADER & SỰ KIỆN TOÀN CỤC ====================
    const initHeader = () => {
        const header = document.getElementById("header") || document.getElementById("site-header");
        if (!header) return;

        const activeTheme = document.documentElement.getAttribute("data-theme") || "earth";
        const dropdowns = header.querySelectorAll(".js-header-dropdown");
        const themeBtns = header.querySelectorAll(".header__theme-btn");

        header.classList.toggle("header--scrolled", window.scrollY > 10);

        dropdowns.forEach((current) => {
            current.ontoggle = () => {
                if (current.open) {
                    document.querySelectorAll(".js-header-dropdown[open], .js-cal-dropdown[open]").forEach((other) => {
                        if (other !== current) other.removeAttribute("open");
                    });
                }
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

        syncOrbitPhase();
        updateHeaderClock();
        if (clockTimer) clearInterval(clockTimer);
        clockTimer = setInterval(updateHeaderClock, 1000);

        bindWeatherEvents();
        ensureQuickSearchModal();
    };

    const bindHeaderGlobalListeners = () => {
        if (isHeaderGlobalBound) return;
        isHeaderGlobalBound = true;

        window.addEventListener(
            "scroll",
            () => {
                const header = document.getElementById("header") || document.getElementById("site-header");
                if (header) {
                    header.classList.toggle("header--scrolled", window.scrollY > 10);
                }
            },
            { passive: true },
        );

        document.addEventListener("click", (e) => {
            if (e.target.closest("#header-search-trigger")) {
                e.preventDefault();
                openQuickSearch();
                return;
            }

            document.querySelectorAll(".js-header-dropdown[open], .js-cal-dropdown[open]").forEach((dropdown) => {
                if (!dropdown.contains(e.target)) dropdown.removeAttribute("open");
            });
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
                document.querySelectorAll(".js-header-dropdown[open], .js-cal-dropdown[open]").forEach((dropdown) => {
                    dropdown.removeAttribute("open");
                });
            }
        });
    };

    document.addEventListener("DOMContentLoaded", () => {
        bindHeaderGlobalListeners();
        initHeader();
    });

    window.addEventListener("template-loaded", initHeader);
})();
```

### footer.js (105 dòng)

```js
// assets/js/footer.js
// Chuyên trách Footer (Bento 2 tầng): Đổi nhanh 5 Bản mệnh, Form nhận lịch có trạng thái lỗi/thành công,
// Mở Modal Đổi Ngày & Nút cuộn đầu trang — tương thích nạp động qua template-loaded
(() => {
    const syncFooterThemeDots = (activeTheme) => {
        document.querySelectorAll(".footer__element-dot").forEach((dot) => {
            const isMatch = dot.dataset.quickTheme === activeTheme;
            dot.classList.toggle("is-active", isMatch);
            dot.setAttribute("aria-pressed", String(isMatch));
        });
    };

    const initFooter = () => {
        const footer = document.getElementById("footer");
        if (!footer || !footer.querySelector(".footer__top-tier")) return;

        const activeTheme = document.documentElement.getAttribute("data-theme") || "earth";
        syncFooterThemeDots(activeTheme);

        // Chặn gắn trùng listener khi nhiều template cùng phát sự kiện template-loaded
        if (footer.dataset.footerBound === "true") return;
        footer.dataset.footerBound = "true";

        // Cập nhật năm hiện tại ở thanh bản quyền
        const yearEl = document.getElementById("footer-year");
        if (yearEl) {
            const currentYear = String(new Date().getFullYear());
            yearEl.textContent = currentYear;
            yearEl.setAttribute("datetime", currentYear);
        }

        // 1. Đổi nhanh 5 Bản mệnh Ngũ Hành
        footer.querySelectorAll(".footer__element-dot").forEach((dot) => {
            dot.addEventListener("click", () => {
                if (typeof window.setFengShuiTheme === "function") {
                    window.setFengShuiTheme(dot.dataset.quickTheme);
                }
            });
        });

        // 2. Cuộn mượt lên đầu trang
        const scrollTopBtn = footer.querySelector('[data-footer-action="scroll-top"]');
        scrollTopBtn?.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

        // 3. Mở Modal Đổi Ngày Âm ⇄ Dương
        const converterBtn = footer.querySelector('[data-footer-action="open-converter"]');
        converterBtn?.addEventListener("click", () => {
            if (typeof window.openConverterModal === "function") {
                window.openConverterModal(true);
            } else {
                document.getElementById("widget-trigger-btn")?.click();
            }
        });

        // 4. Xử lý Form nhận lịch ngày tốt (Phân biệt màu lỗi / thành công + aria-invalid)
        const newsletterForm = document.getElementById("footer-newsletter-form");
        const emailInput = document.getElementById("footer-email");
        const feedbackEl = document.getElementById("footer-form-feedback");

        const setFeedback = (message, status) => {
            if (!feedbackEl) return;
            feedbackEl.hidden = !message;
            feedbackEl.textContent = message;
            feedbackEl.classList.remove("footer__feedback--success", "footer__feedback--error");
            if (status) feedbackEl.classList.add(`footer__feedback--${status}`);
        };

        emailInput?.addEventListener("input", () => {
            if (emailInput.getAttribute("aria-invalid") === "true") {
                emailInput.setAttribute("aria-invalid", "false");
                setFeedback("", null);
            }
        });

        newsletterForm?.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!emailInput) return;

            const value = emailInput.value.trim();
            if (!value || !emailInput.checkValidity()) {
                emailInput.setAttribute("aria-invalid", "true");
                setFeedback("Vui lòng nhập địa chỉ email hợp lệ!", "error");
                emailInput.focus();
                return;
            }

            emailInput.setAttribute("aria-invalid", "false");
            setFeedback("Đăng ký nhận lịch ngày tốt thành công!", "success");
            emailInput.value = "";
        });
    };

    window.addEventListener("theme-changed", (e) => {
        if (e.detail?.theme) syncFooterThemeDots(e.detail.theme);
    });

    document.addEventListener("DOMContentLoaded", initFooter);
    window.addEventListener("template-loaded", initFooter);
})();
```

### sidebar.js (71 dòng)

```js
// assets/js/sidebar.js
// Chuyên trách duy nhất Sidebar: Bật/tắt ngăn kéo Mobile Drawer, Khóa cuộn <body> & Đồng bộ Active Link
(() => {
    let isSidebarGlobalBound = false;

    const toggleSidebar = (forceClose = false) => {
        const sidebar = document.getElementById("calendar-sidebar");
        const burgerBtn = document.getElementById("burger-btn");
        const backdrop = document.getElementById("sidebar-backdrop");
        if (!sidebar || !burgerBtn || !backdrop) return;

        const isOpen = sidebar.classList.contains("is-open");
        const nextState = forceClose ? false : !isOpen;

        sidebar.classList.toggle("is-open", nextState);
        burgerBtn.classList.toggle("is-active", nextState);
        backdrop.classList.toggle("is-active", nextState);
        burgerBtn.setAttribute("aria-expanded", String(nextState));

        document.body.style.overflow = nextState ? "hidden" : "";
    };

    const syncActiveSidebarLink = () => {
        const rawPage = window.location.pathname.split("/").pop() || "index.html";
        let targetNavPage = rawPage;
        if (rawPage === "detail.html") {
            targetNavPage = "index.html";
        } else if (rawPage === "iching-detail.html" || rawPage === "tarot-detail.html") {
            targetNavPage = "utilities.html";
        }

        const sidebarLinks = document.querySelectorAll(".sidebar__link[data-nav-page]");
        sidebarLinks.forEach((link) => {
            const isMatch = link.dataset.navPage === targetNavPage;
            link.classList.toggle("sidebar__link--active", isMatch);
            if (isMatch) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
        });
    };

    const initSidebar = () => {
        const burgerBtn = document.getElementById("burger-btn");
        const backdrop = document.getElementById("sidebar-backdrop");

        if (burgerBtn) burgerBtn.onclick = () => toggleSidebar();
        if (backdrop) backdrop.onclick = () => toggleSidebar(true);

        syncActiveSidebarLink();
    };

    if (!isSidebarGlobalBound) {
        isSidebarGlobalBound = true;

        window.addEventListener("resize", () => {
            const sidebar = document.getElementById("calendar-sidebar");
            if (window.innerWidth >= 768 && sidebar?.classList.contains("is-open")) {
                toggleSidebar(true);
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") toggleSidebar(true);
        });
    }

    document.addEventListener("DOMContentLoaded", initSidebar);
    window.addEventListener("template-loaded", initSidebar);
})();
```

### converter-modal.js (453 dòng)

```js
// assets/js/converter-modal.js
// Chuyên trách duy nhất Bento Modal Đổi Ngày Âm ⇄ Dương (Gọi trực tiếp window.LunarEngine)
(() => {
    let isModalKeyBound = false;
    let convertMode = "solar2lunar";
    let selectedInputDay = 7;
    let selectedInputMonth = 11;
    let selectedInputYear = 2026;
    let yearGridStart = 2020;
    let resolvedSolarDate = { day: 7, month: 11, year: 2026 };

    const pad = (n) => String(n).padStart(2, "0");

    const setConvText = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value ?? "";
    };

    const setConvAttr = (id, attr, value) => {
        const el = document.getElementById(id);
        if (el && value !== undefined && value !== null) el.setAttribute(attr, value);
    };

    const VI_SOLAR_MONTH_NAMES = [
        "",
        "Tháng Một",
        "Tháng Hai",
        "Tháng Ba",
        "Tháng Tư",
        "Tháng Năm",
        "Tháng Sáu",
        "Tháng Bảy",
        "Tháng Tám",
        "Tháng Chín",
        "Tháng Mười",
        "Tháng Mười Một",
        "Tháng Mười Hai",
    ];

    const VI_LUNAR_MONTH_NAMES = [
        "",
        "Tháng Giêng",
        "Tháng Hai",
        "Tháng Ba",
        "Tháng Tư",
        "Tháng Năm",
        "Tháng Sáu",
        "Tháng Bảy",
        "Tháng Tám",
        "Tháng Chín",
        "Tháng Mười",
        "Tháng Mười Một",
        "Tháng Chạp",
    ];

    const toggleConverterModal = (forceOpen = null) => {
        const modal = document.getElementById("converter-modal");
        const triggerBtn = document.getElementById("widget-trigger-btn");
        if (!modal) return;

        const shouldOpen = forceOpen !== null ? forceOpen : modal.hidden;
        modal.hidden = !shouldOpen;

        if (triggerBtn) {
            triggerBtn.classList.toggle("is-active", shouldOpen);
            triggerBtn.setAttribute("aria-expanded", String(shouldOpen));
        }

        document.body.style.overflow = shouldOpen ? "hidden" : "";
    };

    window.openConverterModal = toggleConverterModal;

    const renderCustomBentoPickers = () => {
        const dayListEl = document.getElementById("conv-day-list");
        const monthListEl = document.getElementById("conv-month-list");
        const yearListEl = document.getElementById("conv-year-list");

        if (!dayListEl || !monthListEl || !yearListEl) return;

        const maxDays =
            convertMode === "solar2lunar" ? new Date(selectedInputYear, selectedInputMonth, 0).getDate() : 30;

        if (selectedInputDay > maxDays) selectedInputDay = maxDays;

        setConvText("conv-day-text", `Ngày ${pad(selectedInputDay)}`);
        setConvText("conv-month-text", `Tháng ${pad(selectedInputMonth)}`);
        setConvText("conv-year-text", `Năm ${selectedInputYear}`);

        let daysHtml = "";
        for (let d = 1; d <= maxDays; d++) {
            const isSel = d === selectedInputDay;
            daysHtml += `<li><button type="button" role="option" aria-selected="${isSel}" data-conv-day="${d}" class="converter-modal__option-btn ${isSel ? "is-selected" : ""}">${pad(d)}</button></li>`;
        }
        dayListEl.innerHTML = daysHtml;

        let monthsHtml = "";
        for (let m = 1; m <= 12; m++) {
            const isSel = m === selectedInputMonth;
            monthsHtml += `<li><button type="button" role="option" aria-selected="${isSel}" data-conv-month="${m}" class="converter-modal__option-btn ${isSel ? "is-selected" : ""}">Tháng ${m}</button></li>`;
        }
        monthListEl.innerHTML = monthsHtml;

        setConvText("conv-year-range-label", `${yearGridStart} - ${yearGridStart + 11}`);
        let yearsHtml = "";
        for (let y = yearGridStart; y < yearGridStart + 12; y++) {
            const isSel = y === selectedInputYear;
            yearsHtml += `<li><button type="button" role="option" aria-selected="${isSel}" data-conv-year="${y}" class="converter-modal__option-btn ${isSel ? "is-selected" : ""}">${y}</button></li>`;
        }
        yearListEl.innerHTML = yearsHtml;
    };

    const syncLeapToggleUI = (lunarLeapFromResult = 0) => {
        const leapToggleBtn = document.getElementById("conv-leap-toggle-btn");
        const leapCheckbox = document.getElementById("conv-leap-checkbox");
        const leapStatusText = document.getElementById("conv-leap-status-text");
        if (!leapToggleBtn || !leapCheckbox || !leapStatusText) return;

        if (convertMode === "solar2lunar") {
            leapToggleBtn.classList.add("is-disabled");
            leapToggleBtn.classList.remove("is-active");
            leapCheckbox.checked = Boolean(lunarLeapFromResult);
            leapToggleBtn.setAttribute("aria-pressed", String(Boolean(lunarLeapFromResult)));
            leapStatusText.textContent = lunarLeapFromResult ? "Tự động (Tháng nhuận)" : "Tự động (Tháng thường)";
        } else {
            leapToggleBtn.classList.remove("is-disabled");
            const isChecked = Boolean(leapCheckbox.checked);
            leapToggleBtn.classList.toggle("is-active", isChecked);
            leapToggleBtn.setAttribute("aria-pressed", String(isChecked));
            leapStatusText.textContent = isChecked ? "Đang chọn: Tháng Nhuận" : "Tính theo: Tháng thường";
        }
    };

    const runConversionAndRender = () => {
        if (!window.LunarEngine) return;

        const leapCheckbox = document.getElementById("conv-leap-checkbox");
        const isLeapChecked = leapCheckbox?.checked ? 1 : 0;

        let sDay = selectedInputDay;
        let sMonth = selectedInputMonth;
        let sYear = selectedInputYear;

        if (convertMode === "lunar2solar") {
            let converted = window.LunarEngine.convertLunar2Solar(
                selectedInputDay,
                selectedInputMonth,
                selectedInputYear,
                isLeapChecked,
            );
            if (!converted || converted.sDay === 0) {
                if (leapCheckbox) leapCheckbox.checked = false;
                converted = window.LunarEngine.convertLunar2Solar(
                    selectedInputDay,
                    selectedInputMonth,
                    selectedInputYear,
                    0,
                );
            }
            if (converted && converted.sDay > 0) {
                sDay = converted.sDay;
                sMonth = converted.sMonth;
                sYear = converted.sYear;
            }
        }

        resolvedSolarDate = { day: sDay, month: sMonth, year: sYear };
        const info = window.LunarEngine.getFullDayInfo(sDay, sMonth, sYear);
        if (!info) return;

        syncLeapToggleUI(info.lunarLeap);

        setConvText("conv-res-solar", `${pad(sDay)}/${pad(sMonth)}/${sYear}`);
        setConvText("conv-res-weekday", info.bilingualWeekday);
        setConvText(
            "conv-res-solar-full",
            `${VI_SOLAR_MONTH_NAMES[sMonth]} (${info.solarMonthEnLabel}) • Năm ${sYear}`,
        );

        const sizeText = info.isFullMonth ? "Tháng Đủ" : "Tháng Thiếu";
        const leapText = info.lunarLeap ? " • Nhuận" : "";
        setConvText("conv-res-lunar-tag", `Âm lịch • ${sizeText}${leapText}`);

        setConvText("conv-res-lunar", `${pad(info.lunarDay)}/${pad(info.lunarMonth)}/${info.lunarYear}`);
        setConvText("conv-res-year-canchi", `Năm ${info.yearCanChi}`);
        setConvText("conv-res-year-napam", `Mệnh năm: ${info.yearNapAm}`);
        setConvAttr("conv-res-year-zodiac", "src", `./assets/icons/zodiac/${info.yearZodiacFile}.svg`);

        const dayZodiacPath = `./assets/icons/zodiac/${info.zodiacFile}.svg`;
        const monthZodiacPath = `./assets/icons/zodiac/${info.monthZodiacFile}.svg`;

        setConvAttr("conv-icon-day-zodiac", "src", dayZodiacPath);
        setConvAttr("conv-bg-day-zodiac", "src", dayZodiacPath);
        setConvText("conv-res-day-canchi", info.dayCanChi);
        setConvText(
            "conv-res-day-status-sub",
            info.fortuneStatus === "good"
                ? "Ngày Hoàng Đạo"
                : info.fortuneStatus === "bad"
                  ? "Ngày Hắc Đạo"
                  : "Ngày Bình Thường",
        );

        setConvAttr("conv-icon-month-zodiac", "src", monthZodiacPath);
        setConvAttr("conv-bg-month-zodiac", "src", monthZodiacPath);
        setConvText("conv-res-month-canchi", info.monthCanChi);
        setConvText(
            "conv-res-month-lunar-sub",
            `${VI_LUNAR_MONTH_NAMES[info.lunarMonth]} (${info.isFullMonth ? "Đủ" : "Thiếu"})`,
        );

        if (info.elementInfo?.icon) {
            setConvAttr("conv-icon-element", "src", `./assets/icons/${info.elementInfo.icon}`);
        }
        setConvText("conv-res-napam", info.dayNapAm);
        setConvText("conv-res-element-sub", info.elementInfo?.label || "");

        setConvText("conv-res-term", info.solarTerm);
        if (info.trucObj) {
            setConvText("conv-res-truc", `Trực ${info.trucObj.name} • ${info.trucObj.short}`);
        }

        const fortunePill = document.getElementById("conv-res-fortune-pill");
        const hoursGrid = document.getElementById("conv-res-hours-grid");

        if (fortunePill) fortunePill.dataset.fortune = info.fortuneStatus || "normal";
        setConvText(
            "conv-res-fortune-title",
            info.fortuneStatus === "good"
                ? "Ngày Hoàng Đạo (Tốt)"
                : info.fortuneStatus === "bad"
                  ? "Ngày Hắc Đạo (Xấu)"
                  : "Ngày Bình Thường",
        );

        if (hoursGrid && Array.isArray(info.goodHourCards)) {
            hoursGrid.innerHTML = info.goodHourCards
                .map(
                    (card) => `
                        <article class="converter-modal__hour-card" title="Giờ Hoàng Đạo: ${card.hourCanChi} (${card.range})">
                            <div class="converter-modal__hour-top">
                                <span class="converter-modal__hour-dot" aria-hidden="true"></span>
                                <strong class="converter-modal__hour-name">${card.hourCanChi}</strong>
                            </div>
                            <span class="converter-modal__hour-time">${card.range}</span>
                            <img
                                src="./assets/icons/zodiac/${card.icon}"
                                alt=""
                                aria-hidden="true"
                                class="converter-modal__hour-zodiac"
                            />
                        </article>
                    `,
                )
                .join("");
        }
    };

    const setConverterToToday = () => {
        if (!window.LunarEngine) return;
        const now = new Date();
        const leapCheckbox = document.getElementById("conv-leap-checkbox");
        if (leapCheckbox) leapCheckbox.checked = false;

        if (convertMode === "solar2lunar") {
            selectedInputDay = now.getDate();
            selectedInputMonth = now.getMonth() + 1;
            selectedInputYear = now.getFullYear();
        } else {
            const lunarToday = window.LunarEngine.convertSolar2Lunar(
                now.getDate(),
                now.getMonth() + 1,
                now.getFullYear(),
            );
            selectedInputDay = lunarToday.lunarDay;
            selectedInputMonth = lunarToday.lunarMonth;
            selectedInputYear = lunarToday.lunarYear;
            if (leapCheckbox) leapCheckbox.checked = Boolean(lunarToday.lunarLeap);
        }

        yearGridStart = Math.floor(selectedInputYear / 12) * 12 - 4;
        renderCustomBentoPickers();
        runConversionAndRender();
    };

    const initConverterModal = () => {
        const modal = document.getElementById("converter-modal");
        const widgetBtn = document.getElementById("widget-trigger-btn");
        if (!modal) return;

        if (widgetBtn) {
            widgetBtn.onclick = (e) => {
                e.preventDefault();
                toggleConverterModal();
            };
        }

        if (modal.dataset.bound === "true") return;
        modal.dataset.bound = "true";

        const closeBtn = document.getElementById("converter-modal-close");
        const backdrop = document.getElementById("converter-modal-backdrop");
        const dayDropdown = document.getElementById("conv-day-dropdown");
        const monthDropdown = document.getElementById("conv-month-dropdown");
        const yearDropdown = document.getElementById("conv-year-dropdown");
        const prevRangeBtn = document.getElementById("conv-year-prev-range");
        const nextRangeBtn = document.getElementById("conv-year-next-range");
        const leapToggleBtn = document.getElementById("conv-leap-toggle-btn");
        const leapCheckbox = document.getElementById("conv-leap-checkbox");
        const swapBtn = document.getElementById("conv-swap-direction-btn");
        const todayBtn = document.getElementById("conv-btn-today");
        const jumpBtn = document.getElementById("conv-btn-jump");
        const tabs = modal.querySelectorAll(".converter-modal__tab");

        if (closeBtn) closeBtn.onclick = () => toggleConverterModal(false);
        if (backdrop) backdrop.onclick = () => toggleConverterModal(false);

        const switchConvertMode = (nextMode) => {
            convertMode = nextMode;
            tabs.forEach((t) => {
                const isMatch = t.dataset.convertMode === convertMode;
                t.classList.toggle("is-active", isMatch);
                t.setAttribute("aria-selected", String(isMatch));
            });

            const isLunarInput = convertMode === "lunar2solar";
            setConvText("conv-day-label", isLunarInput ? "Ngày Âm" : "Ngày Dương");
            setConvText("conv-month-label", isLunarInput ? "Tháng Âm" : "Tháng Dương");
            if (!isLunarInput && leapCheckbox) leapCheckbox.checked = false;

            renderCustomBentoPickers();
            runConversionAndRender();
        };

        tabs.forEach((tab) => {
            tab.onclick = () => switchConvertMode(tab.dataset.convertMode || "solar2lunar");
        });

        if (swapBtn) {
            swapBtn.onclick = () => {
                switchConvertMode(convertMode === "solar2lunar" ? "lunar2solar" : "solar2lunar");
            };
        }

        if (leapToggleBtn && leapCheckbox) {
            leapToggleBtn.onclick = () => {
                if (convertMode !== "lunar2solar") return;
                leapCheckbox.checked = !leapCheckbox.checked;
                runConversionAndRender();
            };
        }

        [dayDropdown, monthDropdown, yearDropdown].forEach((current) => {
            if (!current) return;
            current.ontoggle = () => {
                if (current.open) {
                    [dayDropdown, monthDropdown, yearDropdown].forEach((other) => {
                        if (other && other !== current) other.removeAttribute("open");
                    });
                }
            };
        });

        dayDropdown?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-conv-day]");
            if (!btn) return;
            e.stopPropagation();
            selectedInputDay = Number(btn.dataset.convDay);
            dayDropdown.removeAttribute("open");
            renderCustomBentoPickers();
            runConversionAndRender();
        });

        monthDropdown?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-conv-month]");
            if (!btn) return;
            e.stopPropagation();
            selectedInputMonth = Number(btn.dataset.convMonth);
            monthDropdown.removeAttribute("open");
            renderCustomBentoPickers();
            runConversionAndRender();
        });

        yearDropdown?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-conv-year]");
            if (!btn) return;
            e.stopPropagation();
            selectedInputYear = Number(btn.dataset.convYear);
            yearDropdown.removeAttribute("open");
            renderCustomBentoPickers();
            runConversionAndRender();
        });

        if (prevRangeBtn) {
            prevRangeBtn.onclick = (e) => {
                e.stopPropagation();
                yearGridStart -= 12;
                renderCustomBentoPickers();
            };
        }

        if (nextRangeBtn) {
            nextRangeBtn.onclick = (e) => {
                e.stopPropagation();
                yearGridStart += 12;
                renderCustomBentoPickers();
            };
        }

        if (todayBtn) todayBtn.onclick = setConverterToToday;

        if (jumpBtn) {
            jumpBtn.onclick = () => {
                const { day, month, year } = resolvedSolarDate;
                toggleConverterModal(false);

                if (
                    document.getElementById("month-cal-grid") ||
                    document.getElementById("day-lucdieu-grid") ||
                    document.getElementById("bazi-pillars-grid")
                ) {
                    window.dispatchEvent(
                        new CustomEvent("converter-jump-to-date", {
                            detail: { year, month, day },
                        }),
                    );
                    document.getElementById("bloc-media-box")?.scrollIntoView({ behavior: "smooth" });
                } else {
                    window.location.href = `./day.html?date=${year}-${pad(month)}-${pad(day)}`;
                }
            };
        }

        setConverterToToday();
    };

    if (!isModalKeyBound) {
        isModalKeyBound = true;
        document.addEventListener("keydown", (e) => {
            const modal = document.getElementById("converter-modal");
            if (e.key === "Escape" && modal && !modal.hidden) {
                toggleConverterModal(false);
            }
        });
    }

    document.addEventListener("DOMContentLoaded", initConverterModal);
    window.addEventListener("template-loaded", initConverterModal);
})();
```
