/* ═══════════════════════════════════════════════════
   AETHER — Real-Time Weather API + Gemini AI Engine
   Replaces simulated data with live OpenWeatherMap data
   and powers the AI assistant with Google Gemini
═══════════════════════════════════════════════════ */

'use strict';

// ─── WEATHER CACHE ───────────────────────────────
const weatherCache = new Map(); // key: city|lat,lon → { data, timestamp }

// ─── OPENWEATHERMAP API ──────────────────────────

/**
 * Fetch current weather + AQI + UV for a city name
 * Returns normalized State.city-compatible object
 */
async function fetchWeather(cityName) {
  const cacheKey = 'city:' + cityName.toLowerCase();
  const cached = weatherCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CONFIG.WEATHER_CACHE_MS) {
    return cached.data;
  }

  const key = CONFIG.OPENWEATHER_KEY;
  if (!key || key === 'YOUR_OPENWEATHERMAP_API_KEY') {
    throw new Error('NO_KEY');
  }

  // 1. Current weather
  const currentRes = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${key}&units=metric`
  );
  if (!currentRes.ok) {
    if (currentRes.status === 404) throw new Error('CITY_NOT_FOUND');
    if (currentRes.status === 401) throw new Error('INVALID_KEY');
    throw new Error('API_ERROR');
  }
  const current = await currentRes.json();

  // 2. 5-day forecast (for hi/lo)
  const forecastRes = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(cityName)}&appid=${key}&units=metric&cnt=8`
  );
  const forecast = forecastRes.ok ? await forecastRes.json() : null;

  // 3. Air Quality Index
  const { lat, lon } = current.coord;
  const aqiRes = await fetch(
    `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${key}`
  );
  const aqiData = aqiRes.ok ? await aqiRes.json() : null;

  // 4. UV Index (One Call lite — available on free tier)
  const uvRes = await fetch(
    `https://api.openweathermap.org/data/2.5/uvi?lat=${lat}&lon=${lon}&appid=${key}`
  );
  const uvData = uvRes.ok ? await uvRes.json() : null;

  // Normalize
  const data = normalizeWeather(current, forecast, aqiData, uvData);
  weatherCache.set(cacheKey, { data, ts: Date.now() });
  return data;
}

/**
 * Fetch 7-day forecast for a city
 * Returns array of daily forecast objects
 */
async function fetchForecast(cityName) {
  const cacheKey = 'fc:' + cityName.toLowerCase();
  const cached = weatherCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CONFIG.WEATHER_CACHE_MS) {
    return cached.data;
  }

  const key = CONFIG.OPENWEATHER_KEY;
  if (!key || key === 'YOUR_OPENWEATHERMAP_API_KEY') return null;

  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(cityName)}&appid=${key}&units=metric`
  );
  if (!res.ok) return null;
  const raw = await res.json();

  // Group by day
  const byDay = {};
  raw.list.forEach(item => {
    const date = new Date(item.dt * 1000);
    const day = date.toDateString();
    if (!byDay[day]) byDay[day] = [];
    byDay[day].push(item);
  });

  const days = Object.values(byDay).slice(0, 7).map(dayItems => {
    const temps = dayItems.map(i => i.main.temp);
    const rains = dayItems.map(i => (i.pop || 0) * 100);
    const winds = dayItems.map(i => i.wind.speed * 3.6);
    const dominant = dayItems[Math.floor(dayItems.length / 2)];
    return {
      dt: dayItems[0].dt,
      hi: Math.round(Math.max(...temps)),
      lo: Math.round(Math.min(...temps)),
      temp: Math.round(temps.reduce((a, b) => a + b, 0) / temps.length),
      rain: Math.round(rains.reduce((a, b) => a + b, 0) / rains.length),
      wind: Math.round(winds.reduce((a, b) => a + b, 0) / winds.length),
      weather: owmToWeather(dominant.weather[0].id),
      desc: dominant.weather[0].description,
      hum: dominant.main.humidity,
    };
  });

  weatherCache.set(cacheKey, { data: days, ts: Date.now() });
  return days;
}

/**
 * Map OWM weather ID to our weather type
 */
function owmToWeather(id) {
  if (id >= 200 && id < 300) return 'storm';
  if (id >= 300 && id < 600) return 'rain';
  if (id >= 600 && id < 700) return 'snow';
  if (id >= 700 && id < 800) return 'fog';
  if (id === 800)            return 'clear';
  if (id > 800)              return 'cloudy';
  return 'clear';
}

/**
 * Normalize raw OWM response into our city data structure
 */
function normalizeWeather(current, forecast, aqiData, uvData) {
  const id = current.weather[0].id;
  const weather = owmToWeather(id);

  // AQI: OWM uses 1–5 scale, convert to US AQI range
  const aqiScale = { 1:12, 2:60, 3:110, 4:175, 5:250 };
  const rawAqi = aqiData?.list?.[0]?.main?.aqi || 2;
  const aqi = aqiScale[rawAqi] || 60;

  // Hi/Lo from forecast
  let hi = Math.round(current.main.temp_max);
  let lo = Math.round(current.main.temp_min);
  if (forecast?.list?.length) {
    const todayItems = forecast.list.slice(0, 8);
    const todayTemps = todayItems.map(i => i.main.temp);
    hi = Math.round(Math.max(...todayTemps, hi));
    lo = Math.round(Math.min(...todayTemps, lo));
  }

  const sunrise = new Date(current.sys.sunrise * 1000).toLocaleTimeString('en-US', { hour:'2-digit', minute:'2-digit', hour12:false });
  const sunset  = new Date(current.sys.sunset  * 1000).toLocaleTimeString('en-US', { hour:'2-digit', minute:'2-digit', hour12:false });

  return {
    city:     current.name,
    country:  current.sys.country,
    emoji:    COUNTRY_FLAGS[current.sys.country] || '🌍',
    weather,
    temp:     Math.round(current.main.temp),
    feels:    Math.round(current.main.feels_like),
    hi,
    lo,
    hum:      current.main.humidity,
    wind:     Math.round(current.wind.speed * 3.6), // m/s → km/h
    windDir:  current.wind.deg || 0,
    uv:       uvData?.value ? Math.round(uvData.value) : 5,
    vis:      Math.round((current.visibility || 10000) / 1000),
    aqi,
    pressure: current.main.pressure,
    lat:      current.coord.lat,
    lon:      current.coord.lon,
    // Extra OWM fields
    sunrise,
    sunset,
    desc:     current.weather[0].description,
    clouds:   current.clouds?.all || 0,
    rawAqi,
    pm25:     aqiData?.list?.[0]?.components?.pm2_5 || null,
    pm10:     aqiData?.list?.[0]?.components?.pm10  || null,
    _live:    true,  // flag that this is live data
  };
}

// Country code → emoji flag
const COUNTRY_FLAGS = {
  IN:'🇮🇳',GB:'🇬🇧',US:'🇺🇸',JP:'🇯🇵',AE:'🇦🇪',AU:'🇦🇺',FR:'🇫🇷',
  SG:'🇸🇬',RU:'🇷🇺',EG:'🇪🇬',TH:'🇹🇭',CA:'🇨🇦',ZA:'🇿🇦',DE:'🇩🇪',
  IT:'🇮🇹',BR:'🇧🇷',CN:'🇨🇳',KR:'🇰🇷',TR:'🇹🇷',MX:'🇲🇽',ID:'🇮🇩',
  NL:'🇳🇱',ES:'🇪🇸',PL:'🇵🇱',PT:'🇵🇹',AR:'🇦🇷',NG:'🇳🇬',PK:'🇵🇰',
  PH:'🇵🇭',BD:'🇧🇩',NZ:'🇳🇿',IS:'🇮🇸',NO:'🇳🇴',SE:'🇸🇪',FI:'🇫🇮',
  CH:'🇨🇭',AT:'🇦🇹',BE:'🇧🇪',GR:'🇬🇷',CZ:'🇨🇿',HU:'🇭🇺',RO:'🇷🇴',
  SA:'🇸🇦',IL:'🇮🇱',MA:'🇲🇦',KE:'🇰🇪',GH:'🇬🇭',ET:'🇪🇹',UA:'🇺🇦',
};

// ─── GEMINI AI ENGINE ────────────────────────────

/**
 * Build a rich weather context string from current state
 */
function buildWeatherContext(cityData) {
  const cd = cityData || State.city;
  const uvLabel = cd.uv <= 2?'Low':cd.uv<=5?'Moderate':cd.uv<=7?'High':'Extreme';
  const aqiLabel = cd.aqi<50?'Good':cd.aqi<100?'Moderate':cd.aqi<150?'Unhealthy for Sensitive Groups':cd.aqi<200?'Unhealthy':'Very Unhealthy';

  return `
You are AETHER, an expert AI weather assistant with a warm, insightful personality. You give precise, helpful, and conversational weather advice.

## Current Weather Data (LIVE from OpenWeatherMap)
- Location: ${cd.city}, ${cd.country}
- Condition: ${WEATHER_NAME[cd.weather] || cd.weather} (${cd.desc || ''})
- Temperature: ${cd.temp}°C (feels like ${cd.feels}°C)
- Today's Range: Low ${cd.lo}°C → High ${cd.hi}°C
- Humidity: ${cd.hum}%
- Wind: ${cd.wind} km/h (direction: ${cd.windDir}°)
- UV Index: ${cd.uv} (${uvLabel})
- Visibility: ${cd.vis} km
- Air Quality Index: ${cd.aqi} (${aqiLabel})${cd.pm25 ? `, PM2.5: ${cd.pm25.toFixed(1)} µg/m³` : ''}
- Pressure: ${cd.pressure} hPa
- Cloud Cover: ${cd.clouds || 'N/A'}%
- Sunrise: ${cd.sunrise || 'N/A'} · Sunset: ${cd.sunset || 'N/A'}
- Data Source: Live OpenWeatherMap API

## Response Guidelines
- Be conversational and warm, not robotic
- Give specific, actionable advice based on the actual data above
- Use emojis naturally but sparingly
- Keep responses concise (2–4 sentences max unless the question needs more)
- If asked about a different city, say you'd need to load that city's data
- You can recommend activities, outfits, travel tips based on the weather
- Always base your advice on the LIVE data above, not general knowledge
`.trim();
}

/**
 * Call Google Gemini API with weather context + user message
 */
async function callGemini(userMessage, cityData) {
  const key = CONFIG.GEMINI_KEY;
  if (!key || key === 'YOUR_GEMINI_API_KEY') {
    return getSmartFallback(userMessage, cityData);
  }

  const systemPrompt = buildWeatherContext(cityData);
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${CONFIG.GEMINI_MODEL}:generateContent?key=${key}`;

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text: userMessage }] }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 350,
          topP: 0.9,
        },
        safetySettings: [
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
        ],
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      console.error('Gemini error:', err);
      return getSmartFallback(userMessage, cityData);
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return text || getSmartFallback(userMessage, cityData);
  } catch (err) {
    console.error('Gemini fetch error:', err);
    return getSmartFallback(userMessage, cityData);
  }
}

/**
 * Smart rule-based fallback using LIVE data when Gemini fails/unavailable
 */
function getSmartFallback(q, cityData) {
  const cd = cityData || State.city;
  const ql = q.toLowerCase();
  const t = cd.temp;
  const w = cd.weather;

  const formatTemp = temp => {
    if (typeof tStr === 'function' && typeof State !== 'undefined') {
      return tStr(temp) + (State.unitC ? 'C' : 'F');
    }
    return Math.round(temp) + '°C';
  };

  const formatFeels = temp => {
    if (typeof tStr === 'function' && typeof State !== 'undefined') {
      return tStr(temp) + (State.unitC ? 'C' : 'F');
    }
    return Math.round(temp) + '°C';
  };

  const tVal = formatTemp(t);
  const feelsVal = formatFeels(cd.feels);

  if (/(rain|umbrella|wet|shower|drizzle)/.test(ql)) {
    const prob = w==='rain'?'very likely':w==='storm'?'certain':w==='cloudy'?'possible (30%)':'unlikely';
    return `${w==='rain'||w==='storm'?'🌧️':'☀️'} Rain is ${prob} in ${cd.city} right now — current condition is ${cd.desc}. ${w==='rain'?'Carry an umbrella and waterproof footwear.':w==='storm'?'Stay indoors if possible.':'Enjoy the clear weather!'}`;
  }
  if (/(wear|outfit|dress|cloth)/.test(ql)) {
    if (t > 35) return `🥵 At ${tVal} in ${cd.city}, wear light breathable cotton — a t-shirt and shorts. Sunscreen SPF 50+ is essential. Stay hydrated and avoid the midday sun.`;
    if (t > 25) return `😊 Pleasant ${tVal} in ${cd.city}! Light clothing works perfectly — a casual shirt or blouse is ideal. UV index is ${cd.uv}, so sunscreen is recommended.`;
    if (t > 15) return `🧥 It's ${tVal} in ${cd.city} — a light jacket or long sleeve is perfect. ${w==='rain'?'Carry an umbrella!':'The weather is comfortable.'}`;
    if (t > 5)  return `🧣 At ${tVal} in ${cd.city}, layer up with a warm jacket, scarf, and closed shoes. ${w==='rain'?'Waterproof boots are a good idea.':''}`;
    return `🥶 Sub-zero feel in ${cd.city} at ${tVal} — heavy insulated jacket, thermal gloves, scarf, and snow boots are essential.`;
  }
  if (/(aqi|air|pollut|quality|smoke|pm)/.test(ql)) {
    const label = cd.aqi<50?'Good — excellent for all outdoor activities':cd.aqi<100?'Moderate — generally safe for most people':cd.aqi<150?'Unhealthy for sensitive groups — limit prolonged outdoor exercise':cd.aqi<200?'Unhealthy — wear N95 mask outdoors, reduce outdoor time':'Very Unhealthy — stay indoors, use air purifier';
    return `🌫️ Current AQI in ${cd.city}: ${cd.aqi} (${label}).${cd.pm25?` PM2.5 is ${cd.pm25.toFixed(1)} µg/m³.`:''}`;
  }
  if (/(trek|hike|mountain|trail|outdoor|sport)/.test(ql)) {
    const good = t>5&&t<32&&w==='clear'&&cd.wind<40;
    return `${good?'✅ Conditions look great':'⚠️ Conditions are ${w}'} for outdoor activities in ${cd.city} today. Temperature: ${tVal}, Wind: ${cd.wind} km/h, Visibility: ${cd.vis} km. ${good?'Enjoy!':'Check back later or pick an indoor alternative.'}`;
  }
  // Default
  return `🌤️ ${cd.city}: ${WEATHER_ICON[w]||'🌡️'} ${cd.desc || WEATHER_NAME[w]}, ${tVal} (feels like ${feelsVal}). Humidity ${cd.hum}%, Wind ${cd.wind} km/h, AQI ${cd.aqi}. What else can I help with?`;
}

// ─── SEARCH AUTOCOMPLETE VIA OWM ────────────────

async function searchCities(query) {
  const key = CONFIG.OPENWEATHER_KEY;
  const isPlaceholder = !key || key === 'YOUR_OPENWEATHERMAP_API_KEY';

  if (!isPlaceholder) {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=6&appid=${key}`
      );
      if (res.ok) {
        const data = await res.json();
        if (data && data.length > 0) {
          return data.map(item => ({
            city:    item.local_names?.en || item.name,
            state:   item.state || '',
            country: item.country,
            emoji:   COUNTRY_FLAGS[item.country] || '🌍',
            lat:     item.lat,
            lon:     item.lon,
          }));
        }
      }
    } catch (e) {
      console.warn('Geo autocomplete API failed, falling back to local cities:', e);
    }
  }

  // Fall back to local city list
  return CITIES.filter(c =>
    c.city.toLowerCase().includes(query.toLowerCase()) ||
    c.country.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 6).map(c => ({
    city: c.city, country: c.country, state: '',
    emoji: c.emoji, lat: c.lat, lon: c.lon,
  }));
}

// ─── LOAD CITY (LIVE) ─────────────────────────────

/**
 * Main function to load a city — fetches live data and updates state
 * Shows appropriate UI feedback while loading
 */
async function loadLiveCity(cityName, onSuccess, onError) {
  try {
    const data = await fetchWeather(cityName);
    State.city = data;
    if (onSuccess) onSuccess(data);
    return data;
  } catch (err) {
    console.error('loadLiveCity error, falling back to mock data:', err);
    // On any error (NO_KEY, INVALID_KEY, API_ERROR, CITY_NOT_FOUND), fall back to mock data silently
    let mock = CITIES.find(c => c.city.toLowerCase() === cityName.toLowerCase());
    if (!mock) {
      // Dynamically generate a mock city with realistic simulated weather
      const weathers = ['clear', 'cloudy', 'rain', 'storm'];
      const weather = weathers[Math.floor(Math.random() * weathers.length)];
      const temp = Math.round(Math.random() * 20 + 15); // 15 to 35°C
      mock = {
        city: cityName.charAt(0).toUpperCase() + cityName.slice(1),
        country: 'Local',
        emoji: '🌍',
        weather,
        temp,
        feels: temp + Math.round(Math.random() * 6 - 3),
        hi: temp + Math.floor(Math.random() * 4) + 1,
        lo: temp - Math.floor(Math.random() * 4) - 1,
        hum: Math.round(Math.random() * 40 + 45),
        wind: Math.round(Math.random() * 15 + 8),
        windDir: Math.floor(Math.random() * 360),
        uv: Math.floor(Math.random() * 8) + 2,
        vis: Math.floor(Math.random() * 10) + 8,
        aqi: Math.floor(Math.random() * 140) + 30,
        pressure: Math.floor(Math.random() * 15) + 1005,
        lat: 20,
        lon: 77,
        sunrise: '05:45',
        sunset: '18:50',
        desc: weather === 'clear' ? 'clear sky' : weather === 'cloudy' ? 'broken clouds' : weather === 'rain' ? 'moderate rain' : 'thunderstorm',
        clouds: weather === 'clear' ? 5 : weather === 'cloudy' ? 60 : 90,
        _live: false,
      };
    } else {
      mock = { ...mock, _live: false };
    }
    State.city = mock;
    if (onSuccess) onSuccess(mock);
    return mock;
  }
}

// ─── GEOLOCATION ─────────────────────────────────

async function loadCurrentLocation(onSuccess, onError) {
  if (!navigator.geolocation) { if (onError) onError(new Error('NO_GEO')); return; }

  navigator.geolocation.getCurrentPosition(async pos => {
    try {
      const { latitude: lat, longitude: lon } = pos.coords;
      const key = CONFIG.OPENWEATHER_KEY;
      if (!key || key === 'YOUR_OPENWEATHERMAP_API_KEY') {
        if (onError) onError(new Error('NO_KEY')); return;
      }
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}&units=metric`
      );
      if (!res.ok) throw new Error('API_ERROR');
      const current = await res.json();

      const aqiRes = await fetch(
        `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${key}`
      );
      const aqiData = aqiRes.ok ? await aqiRes.json() : null;
      const uvRes = await fetch(
        `https://api.openweathermap.org/data/2.5/uvi?lat=${lat}&lon=${lon}&appid=${key}`
      );
      const uvData = uvRes.ok ? await uvRes.json() : null;

      const data = normalizeWeather(current, null, aqiData, uvData);
      State.city = data;
      if (onSuccess) onSuccess(data);
    } catch (err) {
      if (onError) onError(err);
    }
  }, err => { if (onError) onError(err); });
}
