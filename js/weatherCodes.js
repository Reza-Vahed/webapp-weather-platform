// Maps WMO weather interpretation codes (used by Open-Meteo) to an icon and
// a bilingual description. Reference: https://open-meteo.com/en/docs
const WEATHER_CODES = {
  0: { icon: "☀️", en: "Clear sky", fa: "آسمان صاف" },
  1: { icon: "🌤️", en: "Mainly clear", fa: "عمدتاً صاف" },
  2: { icon: "⛅", en: "Partly cloudy", fa: "نیمه ابری" },
  3: { icon: "☁️", en: "Overcast", fa: "ابری" },
  45: { icon: "🌫️", en: "Fog", fa: "مه" },
  48: { icon: "🌫️", en: "Depositing rime fog", fa: "مه یخ‌زده" },
  51: { icon: "🌦️", en: "Light drizzle", fa: "نم‌نم باران سبک" },
  53: { icon: "🌦️", en: "Moderate drizzle", fa: "نم‌نم باران متوسط" },
  55: { icon: "🌦️", en: "Dense drizzle", fa: "نم‌نم باران شدید" },
  56: { icon: "🌧️", en: "Light freezing drizzle", fa: "نم‌نم باران یخ‌زده سبک" },
  57: { icon: "🌧️", en: "Dense freezing drizzle", fa: "نم‌نم باران یخ‌زده شدید" },
  61: { icon: "🌧️", en: "Slight rain", fa: "باران سبک" },
  63: { icon: "🌧️", en: "Moderate rain", fa: "باران متوسط" },
  65: { icon: "🌧️", en: "Heavy rain", fa: "باران شدید" },
  66: { icon: "🌧️", en: "Light freezing rain", fa: "باران یخ‌زده سبک" },
  67: { icon: "🌧️", en: "Heavy freezing rain", fa: "باران یخ‌زده شدید" },
  71: { icon: "❄️", en: "Slight snow fall", fa: "برف سبک" },
  73: { icon: "❄️", en: "Moderate snow fall", fa: "برف متوسط" },
  75: { icon: "❄️", en: "Heavy snow fall", fa: "برف شدید" },
  77: { icon: "❄️", en: "Snow grains", fa: "دانه‌های برف" },
  80: { icon: "🌦️", en: "Slight rain showers", fa: "رگبار باران سبک" },
  81: { icon: "🌦️", en: "Moderate rain showers", fa: "رگبار باران متوسط" },
  82: { icon: "🌦️", en: "Violent rain showers", fa: "رگبار باران شدید" },
  85: { icon: "🌨️", en: "Slight snow showers", fa: "رگبار برف سبک" },
  86: { icon: "🌨️", en: "Heavy snow showers", fa: "رگبار برف شدید" },
  95: { icon: "⛈️", en: "Thunderstorm", fa: "رعد و برق" },
  96: { icon: "⛈️", en: "Thunderstorm with slight hail", fa: "رعد و برق با تگرگ سبک" },
  99: { icon: "⛈️", en: "Thunderstorm with heavy hail", fa: "رعد و برق با تگرگ شدید" }
};

function getWeatherInfo(code) {
  return WEATHER_CODES[code] || { icon: "❓", en: "Unknown", fa: "نامشخص" };
}
