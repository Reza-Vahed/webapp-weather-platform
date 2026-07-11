# Iran Weather | آب و هوای ایران

A small, bilingual (Farsi/English) weather web app for major Iranian cities. Pick a city, see the current conditions and a 5-day forecast, and switch languages instantly — including a full right-to-left (RTL) layout for Farsi.

## Features

- **12 major Iranian cities**: Tehran, Mashhad, Isfahan, Shiraz, Tabriz, Karaj, Ahvaz, Qom, Kermanshah, Yazd, Rasht, Bandar Abbas.
- **Current conditions**: temperature, "feels like", humidity, wind speed, and a weather icon/description.
- **5-day forecast** with daily high/low temperatures.
- **Bilingual UI (فارسی / English)**: one click switches all text, number formatting (Persian digits ۰-۹ in Farsi mode), and text direction (RTL/LTR). The chosen language and city are remembered between visits (`localStorage`).
- **Robust error handling**: network failures, request timeouts (10s), and invalid/unexpected API responses each show a clear, bilingual message with a retry button — the app never shows a blank screen.
- **Responsive design**: works on both desktop and mobile browsers.

## Why Open-Meteo?

This project uses the [Open-Meteo](https://open-meteo.com) API because it is:

- **Completely free**, with no API key and no account required for the endpoints used here.
- **CORS-enabled**, so it can be called directly from the browser — no backend/proxy needed.
- **Reliable** for the small feature set required here (current conditions + short-term daily forecast).

Because no backend and no API key are needed, the app is a **pure static site**: plain HTML, CSS, and vanilla JavaScript, no build step, no framework, no `npm install` required to run it.

## Tech stack

- HTML5, CSS3 (no framework, no CSS preprocessor)
- Vanilla JavaScript (no framework, no bundler)
- [Open-Meteo Forecast API](https://open-meteo.com/en/docs) for weather data
- Persisted user preferences via `localStorage`

## Project structure

```
webapp-weather-platform/
├── index.html          # App markup/structure
├── css/
│   └── style.css       # Styling, responsive layout, RTL rules
├── js/
│   ├── app.js           # App logic: fetching, rendering, language toggle, error handling
│   ├── cities.js         # List of Iranian cities with coordinates
│   ├── i18n.js            # Farsi/English text strings
│   └── weatherCodes.js     # Maps WMO weather codes to icons/descriptions
├── .env.example         # Documents optional environment variables
├── .gitignore
├── LICENSE              # MIT license
└── README.md
```

## Getting started

No installation or build step is required — this is a static site.

1. Clone the repository:
   ```bash
   git clone https://github.com/Reza-Vahed/webapp-weather-platform.git
   cd webapp-weather-platform
   ```
2. Serve the folder with any static file server, for example:
   ```bash
   python3 -m http.server 8000
   # then open http://localhost:8000 in your browser
   ```
   Opening `index.html` directly by double-clicking it also works in most browsers, since the app only makes a `fetch()` call to a CORS-enabled public API and uses plain (non-module) scripts.
3. That's it — pick a city and the current weather loads automatically.

### Environment variables

See [`.env.example`](.env.example). The default setup (Open-Meteo) needs **no API key at all**. The file is provided for convention and for future extensibility (e.g. if you add a provider such as OpenWeatherMap that requires a key). If you do add one, copy `.env.example` to `.env` and fill in your real key there — `.env` is already excluded via `.gitignore` and must never be committed.

## API notes

- Endpoint used: `https://api.open-meteo.com/v1/forecast`
- Parameters: `current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`, `daily=weather_code,temperature_2m_max,temperature_2m_min`, `timezone=auto`, `forecast_days=5`.
- No authentication, no rate-limit key required for the free tier used here. See the [Open-Meteo docs](https://open-meteo.com/en/docs) for full details and fair-use limits.

## Error handling

The app distinguishes three failure modes and shows a bilingual message for each, with a "Retry"/"تلاش مجدد" button:

- **Timeout** — the request takes longer than 10 seconds.
- **Network failure** — the API could not be reached at all.
- **Invalid response** — the API responded, but with an unexpected/unparseable payload.

## Screenshots

No image assets are bundled with the repository; instead, here's what each state looks like functionally:

- **Farsi (default)**: RTL layout, Persian-tile-inspired header pattern, Persian digits for all numbers (e.g. ۳۲°C), city selector and forecast cards in Farsi.
- **English**: LTR layout, Western digits, same data and layout mirrored left-to-right.
- **Error state**: a soft red banner with a bilingual explanation and a retry button, current-weather and forecast sections are hidden until data loads successfully.

## License

Released under the [MIT License](LICENSE).
