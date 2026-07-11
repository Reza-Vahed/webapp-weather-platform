(function () {
  "use strict";

  const API_BASE_URL = "https://api.open-meteo.com/v1/forecast";
  const REQUEST_TIMEOUT_MS = 10000;
  const LANG_STORAGE_KEY = "iranWeatherLang";
  const CITY_STORAGE_KEY = "iranWeatherCity";

  const els = {
    appTitle: document.getElementById("app-title"),
    tagline: document.getElementById("tagline"),
    langToggle: document.getElementById("lang-toggle"),
    cityLabel: document.getElementById("city-label"),
    citySelect: document.getElementById("city-select"),
    loading: document.getElementById("loading"),
    loadingText: document.getElementById("loading-text"),
    error: document.getElementById("error"),
    errorMessage: document.getElementById("error-message"),
    retryButton: document.getElementById("retry-button"),
    currentWeather: document.getElementById("current-weather"),
    currentIcon: document.getElementById("current-icon"),
    currentTemp: document.getElementById("current-temp"),
    currentDesc: document.getElementById("current-desc"),
    feelsLikeLabel: document.getElementById("feels-like-label"),
    feelsLikeValue: document.getElementById("feels-like-value"),
    humidityLabel: document.getElementById("humidity-label"),
    humidityValue: document.getElementById("humidity-value"),
    windLabel: document.getElementById("wind-label"),
    windValue: document.getElementById("wind-value"),
    updatedAt: document.getElementById("updated-at"),
    forecast: document.getElementById("forecast"),
    forecastTitle: document.getElementById("forecast-title"),
    forecastList: document.getElementById("forecast-list")
  };

  let state = {
    lang: localStorage.getItem(LANG_STORAGE_KEY) || "fa",
    cityId: localStorage.getItem(CITY_STORAGE_KEY) || CITIES[0].id
  };

  function t(key) {
    return TRANSLATIONS[state.lang][key];
  }

  function getCity(id) {
    return CITIES.find((c) => c.id === id) || CITIES[0];
  }

  function applyLanguage() {
    const dict = TRANSLATIONS[state.lang];
    document.documentElement.lang = dict.htmlLang;
    document.documentElement.dir = dict.dir;

    els.appTitle.textContent = dict.appTitle;
    document.title = `${dict.appTitle} | Iran Weather`;
    els.tagline.textContent = dict.tagline;
    els.langToggle.textContent = dict.langButton;
    els.cityLabel.textContent = dict.cityLabel;
    els.loadingText.textContent = dict.loading;
    els.retryButton.textContent = dict.retry;
    els.feelsLikeLabel.textContent = dict.feelsLike;
    els.humidityLabel.textContent = dict.humidity;
    els.windLabel.textContent = dict.wind;
    els.forecastTitle.textContent = dict.forecastTitle;

    renderCityOptions();
  }

  function renderCityOptions() {
    const previousValue = els.citySelect.value || state.cityId;
    els.citySelect.innerHTML = "";
    CITIES.forEach((city) => {
      const option = document.createElement("option");
      option.value = city.id;
      option.textContent = state.lang === "fa" ? city.fa : city.en;
      els.citySelect.appendChild(option);
    });
    els.citySelect.value = previousValue;
  }

  function showLoading() {
    els.loading.hidden = false;
    els.error.hidden = true;
    els.currentWeather.hidden = true;
    els.forecast.hidden = true;
  }

  function showError(messageKey) {
    els.loading.hidden = true;
    els.error.hidden = false;
    els.currentWeather.hidden = true;
    els.forecast.hidden = true;
    els.errorMessage.textContent = t(messageKey);
  }

  function showData() {
    els.loading.hidden = true;
    els.error.hidden = true;
    els.currentWeather.hidden = false;
    els.forecast.hidden = false;
  }

  function formatDayLabel(dateString) {
    const date = new Date(dateString + "T00:00:00");
    const locale = state.lang === "fa" ? "fa-IR" : "en-US";
    return new Intl.DateTimeFormat(locale, { weekday: "short" }).format(date);
  }

  // Renders Persian-Indic digits (۰-۹) when in Farsi mode so numbers read
  // naturally for Iranian users, while keeping Western digits for English.
  function formatNumber(value) {
    const locale = state.lang === "fa" ? "fa-IR" : "en-US";
    return new Intl.NumberFormat(locale).format(Math.round(value));
  }

  function renderWeather(data) {
    const current = data.current;
    const weatherInfo = getWeatherInfo(current.weather_code);

    els.currentIcon.textContent = weatherInfo.icon;
    els.currentTemp.textContent = `${formatNumber(current.temperature_2m)}°C`;
    els.currentDesc.textContent = state.lang === "fa" ? weatherInfo.fa : weatherInfo.en;
    els.feelsLikeValue.textContent = `${formatNumber(current.apparent_temperature)}°C`;
    els.humidityValue.textContent = `${formatNumber(current.relative_humidity_2m)}%`;
    els.windValue.textContent = `${formatNumber(current.wind_speed_10m)} km/h`;

    const updatedDate = new Date(current.time);
    const locale = state.lang === "fa" ? "fa-IR" : "en-US";
    els.updatedAt.textContent = `${t("updated")}: ${new Intl.DateTimeFormat(locale, {
      hour: "2-digit",
      minute: "2-digit"
    }).format(updatedDate)}`;

    els.forecastList.innerHTML = "";
    const daily = data.daily;
    for (let i = 0; i < daily.time.length; i++) {
      const dayInfo = getWeatherInfo(daily.weather_code[i]);
      const card = document.createElement("div");
      card.className = "forecast-card";
      card.innerHTML = `
        <div class="forecast-day">${formatDayLabel(daily.time[i])}</div>
        <div class="forecast-icon">${dayInfo.icon}</div>
        <div class="forecast-temps">
          <span class="forecast-max">${formatNumber(daily.temperature_2m_max[i])}°</span>
          <span class="forecast-min">${formatNumber(daily.temperature_2m_min[i])}°</span>
        </div>
      `;
      els.forecastList.appendChild(card);
    }

    showData();
  }

  async function fetchWeather(city) {
    showLoading();

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    const url = new URL(API_BASE_URL);
    url.searchParams.set("latitude", city.lat);
    url.searchParams.set("longitude", city.lon);
    url.searchParams.set(
      "current",
      "temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code"
    );
    url.searchParams.set(
      "daily",
      "weather_code,temperature_2m_max,temperature_2m_min"
    );
    url.searchParams.set("timezone", "auto");
    url.searchParams.set("forecast_days", "5");

    try {
      const response = await fetch(url.toString(), { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!response.ok) {
        showError("errorGeneric");
        return;
      }

      let data;
      try {
        data = await response.json();
      } catch (parseError) {
        showError("errorInvalidResponse");
        return;
      }

      if (!data || !data.current || !data.daily) {
        showError("errorInvalidResponse");
        return;
      }

      renderWeather(data);
    } catch (err) {
      clearTimeout(timeoutId);
      if (err.name === "AbortError") {
        showError("errorTimeout");
      } else {
        showError("errorNetwork");
      }
    }
  }

  function loadCurrentCity() {
    const city = getCity(state.cityId);
    fetchWeather(city);
  }

  els.langToggle.addEventListener("click", () => {
    state.lang = state.lang === "fa" ? "en" : "fa";
    localStorage.setItem(LANG_STORAGE_KEY, state.lang);
    applyLanguage();
    loadCurrentCity();
  });

  els.citySelect.addEventListener("change", (event) => {
    state.cityId = event.target.value;
    localStorage.setItem(CITY_STORAGE_KEY, state.cityId);
    loadCurrentCity();
  });

  els.retryButton.addEventListener("click", () => {
    loadCurrentCity();
  });

  applyLanguage();
  els.citySelect.value = state.cityId;
  loadCurrentCity();
})();
