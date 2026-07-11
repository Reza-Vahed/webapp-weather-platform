// All user-facing text, keyed by language code. Used together with
// data-i18n attributes in index.html.
const TRANSLATIONS = {
  en: {
    dir: "ltr",
    htmlLang: "en",
    appTitle: "Iran Weather",
    tagline: "Current weather and forecast for Iranian cities",
    cityLabel: "City",
    loading: "Loading weather data…",
    feelsLike: "Feels like",
    humidity: "Humidity",
    wind: "Wind",
    forecastTitle: "5-Day Forecast",
    retry: "Retry",
    errorGeneric: "Something went wrong while loading weather data. Please try again.",
    errorTimeout: "The request took too long to respond. Please check your connection and try again.",
    errorNetwork: "Could not reach the weather service. Please check your internet connection.",
    errorInvalidResponse: "The weather service returned an unexpected response. Please try again later.",
    updated: "Last updated",
    langButton: "فارسی"
  },
  fa: {
    dir: "rtl",
    htmlLang: "fa",
    appTitle: "آب و هوای ایران",
    tagline: "وضعیت آب و هوای فعلی و پیش‌بینی برای شهرهای ایران",
    cityLabel: "شهر",
    loading: "در حال دریافت اطلاعات آب و هوا…",
    feelsLike: "احساس دما",
    humidity: "رطوبت",
    wind: "باد",
    forecastTitle: "پیش‌بینی ۵ روز آینده",
    retry: "تلاش مجدد",
    errorGeneric: "مشکلی در دریافت اطلاعات آب و هوا پیش آمد. لطفاً دوباره تلاش کنید.",
    errorTimeout: "درخواست بیش از حد طول کشید. لطفاً اتصال اینترنت خود را بررسی و دوباره تلاش کنید.",
    errorNetwork: "امکان اتصال به سرویس آب و هوا وجود ندارد. لطفاً اتصال اینترنت خود را بررسی کنید.",
    errorInvalidResponse: "پاسخ دریافتی از سرویس آب و هوا نامعتبر بود. لطفاً بعداً دوباره تلاش کنید.",
    updated: "آخرین بروزرسانی",
    langButton: "English"
  }
};
