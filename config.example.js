/* ═══════════════════════════════════════════════════
   AETHER — API Configuration Template
   Copy this file to config.js and replace with your real API keys
═══════════════════════════════════════════════════ */

const CONFIG = {
  // ─── OpenWeatherMap ─────────────────────────────
  // Get your free key at: https://openweathermap.org/api
  OPENWEATHER_KEY: 'YOUR_OPENWEATHERMAP_API_KEY',

  // ─── Google Gemini ──────────────────────────────
  // Get your key at: https://aistudio.google.com/app/apikey
  GEMINI_KEY: 'YOUR_GEMINI_API_KEY',

  // ─── Settings ───────────────────────────────────
  GEMINI_MODEL: 'gemini-1.5-flash',
  WEATHER_CACHE_MS: 10 * 60 * 1000,
  DEFAULT_CITY: 'New Delhi',
};
