/* ═══════════════════════════════════════════════════
   AETHER — WEATHER INTELLIGENCE PLATFORM
   Main JavaScript Engine
═══════════════════════════════════════════════════ */

'use strict';

// ─── STATE ───────────────────────────────────────────
const State = {
  city: 'New Delhi',
  country: 'India',
  lat: 28.6139,
  lon: 77.2090,
  weather: 'clear',   // clear | cloudy | rain | storm | snow | fog
  tempC: 29,
  feelsC: 32,
  hiC: 35,
  loC: 24,
  humidity: 68,
  pressure: 1013,
  windSpeed: 14,
  windDir: 225,
  uvIndex: 7,
  visibility: 10,
  aqi: 156,
  unitC: true,        // celsius or fahrenheit
  aiOpen: false,
  compareCities: [],
};

// ─── CITY DATABASE ───────────────────────────────────
const CITIES = [
  { city:'New Delhi', country:'India', lat:28.6139, lon:77.2090, weather:'clear', temp:29, feels:32, hi:35, lo:24, hum:68, wind:14, uv:7, vis:10, aqi:156, pressure:1013 },
  { city:'Mumbai', country:'India', lat:19.0760, lon:72.8777, weather:'rain', temp:26, feels:28, hi:29, lo:23, hum:88, wind:22, uv:5, vis:7, aqi:98, pressure:1007 },
  { city:'London', country:'UK', lat:51.5074, lon:-0.1278, weather:'cloudy', temp:14, feels:11, hi:17, lo:10, hum:74, wind:18, uv:3, vis:12, aqi:42, pressure:1018 },
  { city:'Tokyo', country:'Japan', lat:35.6762, lon:139.6503, weather:'clear', temp:22, feels:21, hi:25, lo:17, hum:62, wind:10, uv:6, vis:15, aqi:34, pressure:1015 },
  { city:'New York', country:'USA', lat:40.7128, lon:-74.0060, weather:'cloudy', temp:18, feels:16, hi:21, lo:13, hum:58, wind:20, uv:5, vis:16, aqi:55, pressure:1016 },
  { city:'Dubai', country:'UAE', lat:25.2048, lon:55.2708, weather:'clear', temp:40, feels:44, hi:43, lo:35, hum:35, wind:12, uv:11, vis:20, aqi:78, pressure:1006 },
  { city:'Sydney', country:'Australia', lat:-33.8688, lon:151.2093, weather:'clear', temp:20, feels:18, hi:24, lo:16, hum:55, wind:16, uv:7, vis:18, aqi:28, pressure:1020 },
  { city:'Paris', country:'France', lat:48.8566, lon:2.3522, weather:'cloudy', temp:16, feels:14, hi:19, lo:11, hum:70, wind:14, uv:4, vis:14, aqi:48, pressure:1014 },
  { city:'Singapore', country:'Singapore', lat:1.3521, lon:103.8198, weather:'storm', temp:30, feels:35, hi:32, lo:27, hum:85, wind:25, uv:8, vis:8, aqi:82, pressure:1008 },
  { city:'Moscow', country:'Russia', lat:55.7558, lon:37.6173, weather:'snow', temp:-2, feels:-7, hi:1, lo:-5, hum:80, wind:18, uv:1, vis:6, aqi:30, pressure:1022 },
  { city:'Cairo', country:'Egypt', lat:30.0444, lon:31.2357, weather:'clear', temp:33, feels:36, hi:38, lo:27, hum:30, wind:10, uv:9, vis:18, aqi:130, pressure:1009 },
  { city:'Bangkok', country:'Thailand', lat:13.7563, lon:100.5018, weather:'rain', temp:32, feels:37, hi:34, lo:29, hum:82, wind:15, uv:7, vis:9, aqi:110, pressure:1006 },
  { city:'Toronto', country:'Canada', lat:43.6532, lon:-79.3832, weather:'cloudy', temp:12, feels:9, hi:16, lo:8, hum:65, wind:22, uv:4, vis:14, aqi:25, pressure:1017 },
  { city:'São Paulo', country:'Brazil', lat:-23.5505, lon:-46.6333, weather:'rain', temp:21, feels:23, hi:25, lo:18, hum:78, wind:14, uv:6, vis:10, aqi:60, pressure:1012 },
  { city:'Cape Town', country:'South Africa', lat:-33.9249, lon:18.4241, weather:'clear', temp:17, feels:15, hi:21, lo:13, hum:60, wind:28, uv:5, vis:20, aqi:20, pressure:1021 },
  { city:'Reykjavik', country:'Iceland', lat:64.1265, lon:-21.8174, weather:'fog', temp:4, feels:0, hi:7, lo:1, hum:85, wind:30, uv:1, vis:4, aqi:8, pressure:1003 },
  { city:'Chennai', country:'India', lat:13.0827, lon:80.2707, weather:'clear', temp:34, feels:38, hi:37, lo:29, hum:72, wind:16, uv:9, vis:12, aqi:88, pressure:1010 },
  { city:'Bangalore', country:'India', lat:12.9716, lon:77.5946, weather:'cloudy', temp:24, feels:25, hi:28, lo:20, hum:65, wind:10, uv:6, vis:14, aqi:62, pressure:1015 },
];

// ─── WEATHER ICON MAP ─────────────────────────────────
const WEATHER_ICONS = {
  clear: '☀️', cloudy: '⛅', rain: '🌧️', storm: '⛈️', snow: '❄️', fog: '🌫️',
};
const WEATHER_NAMES = {
  clear: 'Clear Sky', cloudy: 'Partly Cloudy', rain: 'Heavy Rain', storm: 'Thunderstorm', snow: 'Snowfall', fog: 'Dense Fog',
};

// ─── HELPERS ─────────────────────────────────────────
const $ = id => document.getElementById(id);
const toF = c => Math.round(c * 9/5 + 32);
const temp = c => State.unitC ? `${c}°` : `${toF(c)}°`;
const rand = (a, b) => Math.random() * (b - a) + a;
const randInt = (a, b) => Math.floor(rand(a, b));
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function updateClockAndDate() {
  const now = new Date();
  const t = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const d = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  $('hero-time').textContent = t;
  $('hero-date').textContent = d;
}

// ─── LOADER ──────────────────────────────────────────
function initLoader() {
  const bar = $('loader-bar');
  let prog = 0;
  const iv = setInterval(() => {
    prog += randInt(8, 18);
    bar.style.width = Math.min(prog, 95) + '%';
    if (prog >= 95) clearInterval(iv);
  }, 120);

  setTimeout(() => {
    bar.style.width = '100%';
    setTimeout(() => {
      $('loader').classList.add('hidden');
      initApp();
    }, 600);
  }, 2200);
}

// ─── LOAD CITY DATA ──────────────────────────────────
function loadCity(cityData) {
  Object.assign(State, {
    city: cityData.city,
    country: cityData.country,
    lat: cityData.lat,
    lon: cityData.lon,
    weather: cityData.weather,
    tempC: cityData.temp,
    feelsC: cityData.feels,
    hiC: cityData.hi,
    loC: cityData.lo,
    humidity: cityData.hum,
    windSpeed: cityData.wind,
    uvIndex: cityData.uv,
    visibility: cityData.vis,
    aqi: cityData.aqi,
    pressure: cityData.pressure,
  });
  updateHero();
  updateAnalytics();
  updateOutfits();
  updateAlerts();
  document.body.setAttribute('data-weather', State.weather);
  resetParticles();
}

// ─── HERO ─────────────────────────────────────────────
function updateHero() {
  $('hero-city').textContent = State.city;
  $('hero-country').textContent = State.country;
  const t = State.unitC ? State.tempC : toF(State.tempC);
  const sc = State.unitC ? 'C' : 'F';
  $('hero-temp').textContent = t;
  $('hero-scale').textContent = sc;
  $('hero-condition').textContent = WEATHER_ICONS[State.weather] + ' ' + WEATHER_NAMES[State.weather];
  $('hero-feels').textContent = temp(State.feelsC);
  $('hero-hi').textContent = 'Hi: ' + temp(State.hiC);
  $('hero-lo').textContent = 'Lo: ' + temp(State.loC);
  $('h-humidity').textContent = State.humidity + '%';
  $('h-wind').textContent = State.windSpeed + ' km/h';
  $('h-uv').textContent = State.uvIndex;
  $('h-vis').textContent = State.visibility + ' km';
  $('h-aqi').textContent = State.aqi;
  $('h-pressure').textContent = State.pressure + ' hPa';
}

// ─── UNIT TOGGLE ─────────────────────────────────────
$('celsius-btn').addEventListener('click', () => {
  State.unitC = true;
  $('celsius-btn').classList.add('active');
  $('fahrenheit-btn').classList.remove('active');
  updateHero(); buildHourly(); buildForecast(); updateAnalytics();
});
$('fahrenheit-btn').addEventListener('click', () => {
  State.unitC = false;
  $('fahrenheit-btn').classList.add('active');
  $('celsius-btn').classList.remove('active');
  updateHero(); buildHourly(); buildForecast(); updateAnalytics();
});

// ─── ALERTS ──────────────────────────────────────────
const ALERTS = [
  { title: '🌊 Flood Warning', desc: 'Heavy rainfall expected in coastal areas. Avoid low-lying regions.', region: 'Western Coasts', sev: 'extreme', icon: '🌊' },
  { title: '☀️ Heatwave Alert', desc: 'Extreme heat advisory issued. Stay hydrated and avoid direct sunlight between 11am–4pm.', region: 'North India, Delhi NCR', sev: 'high', icon: '🔥' },
  { title: '💨 Cyclone Watch', desc: 'Tropical cyclone forming in Bay of Bengal. Landfall expected in 72 hours.', region: 'Bay of Bengal, East Coast', sev: 'extreme', icon: '🌀' },
  { title: '🌫️ Air Quality Alert', desc: 'AQI has crossed 200 (Very Unhealthy). Outdoor activity strongly discouraged.', region: 'Delhi, Noida, Gurugram', sev: 'high', icon: '😷' },
  { title: '⛈️ Thunderstorm Warning', desc: 'Isolated thunderstorms with lightning and gusty winds. Seek shelter indoors.', region: 'Central India', sev: 'moderate', icon: '⚡' },
  { title: '❄️ Frost Advisory', desc: 'Sub-zero temperatures expected overnight. Protect sensitive plants and pipes.', region: 'North India, Himachal', sev: 'moderate', icon: '🧊' },
];

function buildAlerts() {
  const grid = $('alerts-grid');
  grid.innerHTML = '';
  ALERTS.forEach((a, i) => {
    const div = document.createElement('div');
    div.className = `alert-card ${a.sev}`;
    div.style.animationDelay = (i * 0.1) + 's';
    div.innerHTML = `
      <div class="alert-sev-bar"></div>
      <div class="alert-card-icon">${a.icon}</div>
      <div class="alert-card-body">
        <div class="alert-card-title">${a.title}</div>
        <div class="alert-card-desc">${a.desc}</div>
        <div class="alert-card-meta">📍 ${a.region}</div>
      </div>
      <div class="alert-severity-badge">${a.sev.toUpperCase()}</div>
    `;
    grid.appendChild(div);
  });
}

function updateAlerts() {
  // Show a top banner based on current city weather
  const banner = $('alert-banner');
  if (State.weather === 'storm') {
    const inner = banner.querySelector('.alert-inner');
    inner.className = 'alert-inner critical';
    $('alert-text').textContent = '⚡ THUNDERSTORM WARNING — Stay indoors. Lightning and strong winds expected in ' + State.city + '.';
    banner.classList.remove('hidden');
    setTimeout(() => banner.classList.add('hidden'), 12000);
  } else if (State.weather === 'rain') {
    const inner = banner.querySelector('.alert-inner');
    inner.className = 'alert-inner warning';
    $('alert-text').textContent = '🌧️ HEAVY RAIN ADVISORY — Waterlogging possible in low-lying areas of ' + State.city + '.';
    banner.classList.remove('hidden');
    setTimeout(() => banner.classList.add('hidden'), 10000);
  } else {
    banner.classList.add('hidden');
  }
}

window.closeAlert = () => $('alert-banner').classList.add('hidden');

$('alert-bell').addEventListener('click', () => {
  document.querySelector('#alerts-section').scrollIntoView({ behavior: 'smooth' });
});

// ─── SEARCH ──────────────────────────────────────────
const searchInput = $('city-search');
const suggestionsPanel = $('search-suggestions');

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  if (q.length < 1) { suggestionsPanel.classList.remove('open'); return; }
  const matches = CITIES.filter(c => c.city.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)).slice(0, 8);
  if (!matches.length) { suggestionsPanel.classList.remove('open'); return; }
  suggestionsPanel.innerHTML = matches.map(c => `
    <div class="sug-item" data-city="${c.city}">
      <span class="sug-icon">${WEATHER_ICONS[c.weather]}</span>
      <span>
        <span class="sug-city">${c.city}</span>
        <span class="sug-country"> · ${c.country}</span>
      </span>
      <span style="margin-left:auto;font-family:var(--font-mono);font-size:0.8rem;color:var(--electric-blue)">${c.temp}°C</span>
    </div>
  `).join('');
  suggestionsPanel.classList.add('open');
  suggestionsPanel.querySelectorAll('.sug-item').forEach(item => {
    item.addEventListener('click', () => {
      const cd = CITIES.find(c => c.city === item.dataset.city);
      if (cd) { loadCity(cd); searchInput.value = ''; suggestionsPanel.classList.remove('open'); }
    });
  });
});

document.addEventListener('click', e => {
  if (!e.target.closest('#search-wrap')) suggestionsPanel.classList.remove('open');
});

// ─── HOURLY FORECAST ─────────────────────────────────
const HOUR_ICONS = ['☀️','☀️','🌤️','⛅','🌦️','🌧️','⛈️','❄️','🌫️'];
const HOUR_CONDS = ['Clear','Sunny','Mostly Clear','Partly Cloudy','Light Rain','Rain','Thunderstorm','Snow','Foggy'];

function buildHourly() {
  const track = $('hourly-track');
  track.innerHTML = '';
  const base = State.tempC;
  const condIdx = ['clear','clear','cloudy','cloudy','rain','rain','storm','snow','fog'].indexOf(State.weather);
  const iconBase = Math.max(0, condIdx);
  const now = new Date();

  const hours = Array.from({ length: 24 }, (_, i) => {
    const h = new Date(now.getTime() + i * 3600000);
    const t = base + Math.sin(i / 3) * 4 + rand(-2, 2);
    const rain = State.weather === 'rain' ? randInt(40, 90) : State.weather === 'storm' ? randInt(70, 100) : randInt(0, 20);
    return { h, t: Math.round(t), rain, idx: iconBase };
  });

  hours.forEach((hr, i) => {
    const div = document.createElement('div');
    div.className = 'hourly-card' + (i === 0 ? ' now' : '');
    const timeStr = i === 0 ? 'Now' : hr.h.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
    const displayT = State.unitC ? hr.t : toF(hr.t);
    div.innerHTML = `
      <div class="h-time">${timeStr}</div>
      <div class="h-icon">${HOUR_ICONS[hr.idx % HOUR_ICONS.length]}</div>
      <div class="h-temp">${displayT}°</div>
      <div class="h-rain">💧 ${hr.rain}%</div>
    `;
    track.appendChild(div);
  });

  // Draw temperature curve
  drawTempCurve(hours.map(h => State.unitC ? h.t : toF(h.t)));
}

function drawTempCurve(temps) {
  const canvas = $('temp-curve-canvas');
  const dpr = window.devicePixelRatio || 1;
  canvas.width = canvas.offsetWidth * dpr || 1400;
  canvas.height = 80 * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const W = canvas.offsetWidth || 700;
  const H = 80;
  const min = Math.min(...temps) - 2;
  const max = Math.max(...temps) + 2;
  const xStep = W / (temps.length - 1);

  ctx.clearRect(0, 0, W, H);

  // Gradient fill
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, 'rgba(0,191,255,0.25)');
  grad.addColorStop(1, 'rgba(0,191,255,0)');

  ctx.beginPath();
  ctx.moveTo(0, H - ((temps[0] - min) / (max - min)) * (H - 20) - 10);
  for (let i = 1; i < temps.length; i++) {
    const x = i * xStep;
    const y = H - ((temps[i] - min) / (max - min)) * (H - 20) - 10;
    const px = (i - 1) * xStep, py = H - ((temps[i-1] - min) / (max - min)) * (H - 20) - 10;
    ctx.bezierCurveTo(px + xStep/2, py, x - xStep/2, y, x, y);
  }
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
  ctx.fillStyle = grad; ctx.fill();

  // Line
  ctx.beginPath();
  ctx.moveTo(0, H - ((temps[0] - min) / (max - min)) * (H - 20) - 10);
  for (let i = 1; i < temps.length; i++) {
    const x = i * xStep;
    const y = H - ((temps[i] - min) / (max - min)) * (H - 20) - 10;
    const px = (i - 1) * xStep, py = H - ((temps[i-1] - min) / (max - min)) * (H - 20) - 10;
    ctx.bezierCurveTo(px + xStep/2, py, x - xStep/2, y, x, y);
  }
  ctx.strokeStyle = 'rgba(0,191,255,0.8)';
  ctx.lineWidth = 2;
  ctx.shadowColor = 'rgba(0,191,255,0.5)';
  ctx.shadowBlur = 8;
  ctx.stroke();
  ctx.shadowBlur = 0;
}

// ─── 7-DAY FORECAST ──────────────────────────────────
const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

function buildForecast() {
  const grid = $('forecast-grid');
  grid.innerHTML = '';
  const today = new Date();
  const weathers = ['clear','cloudy','rain','clear','storm','cloudy','snow'];

  for (let i = 0; i < 7; i++) {
    const d = new Date(today); d.setDate(today.getDate() + i);
    const w = weathers[(weathers.indexOf(State.weather) + i) % weathers.length];
    const hi = State.hiC + randInt(-3, 3);
    const lo = State.loC + randInt(-3, 3);
    const rain = w === 'rain' ? randInt(60, 95) : w === 'storm' ? randInt(80, 100) : randInt(5, 30);
    const wind = State.windSpeed + randInt(-5, 5);
    const hum = State.humidity + randInt(-10, 10);

    const card = document.createElement('div');
    card.className = 'forecast-card reveal' + (i === 0 ? ' today' : '');
    const dayStr = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : DAYS[d.getDay()];
    const hiD = State.unitC ? hi : toF(hi);
    const loD = State.unitC ? lo : toF(lo);
    card.innerHTML = `
      <div class="fc-day">${dayStr}</div>
      <div class="fc-icon">${WEATHER_ICONS[w]}</div>
      <div class="fc-hi">${hiD}°</div>
      <div class="fc-lo">${loD}°</div>
      <div class="fc-info">
        <div class="fc-info-row">💧 ${rain}%</div>
        <div class="fc-info-row">💨 ${wind} km/h</div>
        <div class="fc-info-row">🌊 ${clamp(hum,10,100)}%</div>
      </div>
    `;
    grid.appendChild(card);
  }
  observeReveal();
}

// ─── ANALYTICS ───────────────────────────────────────
function updateAnalytics() {
  $('mc-humidity-val').textContent = State.humidity + '%';
  $('mc-pressure-val').textContent = State.pressure + ' hPa';
  const uvLabels = ['','Minimal','Low','Moderate','Moderate','Moderate','High','High','Very High','Very High','Extreme','Extreme'];
  $('mc-uv-val').textContent = State.uvIndex + ' ' + (uvLabels[State.uvIndex] || 'Extreme');
  const aqiLabel = State.aqi < 50 ? 'Good' : State.aqi < 100 ? 'Moderate' : State.aqi < 150 ? 'Unhealthy S' : State.aqi < 200 ? 'Unhealthy' : 'Very Unhealthy';
  $('mc-aqi-val').textContent = State.aqi + ' ' + aqiLabel;
  $('mc-wind-val').textContent = State.windSpeed + ' km/h';
  $('mc-vis-val').textContent = State.visibility + ' km';

  // Update gauge bars
  document.querySelectorAll('.radial-gauge').forEach(g => {
    const v = parseInt(g.dataset.value);
    const c = g.dataset.color;
    g.style.setProperty('--gauge-width', v + '%');
    g.style.setProperty('--gauge-color', c);
  });

  drawSunArc();
  drawMoon();
  drawWindCompass();
  drawCharts();
}

function drawSunArc() {
  const c = $('sun-arc-canvas');
  if (!c) return;
  const ctx = c.getContext('2d');
  const W = 200, H = 80;
  ctx.clearRect(0, 0, W, H);

  // Arc
  ctx.beginPath();
  ctx.arc(100, 80, 70, Math.PI, 0, false);
  ctx.strokeStyle = 'rgba(245,158,11,0.3)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Current sun position (approx 60% through the day)
  const prog = 0.62;
  const angle = Math.PI + prog * Math.PI;
  const sx = 100 + 70 * Math.cos(angle);
  const sy = 80 + 70 * Math.sin(angle);

  ctx.beginPath();
  ctx.arc(sx, sy, 8, 0, Math.PI * 2);
  const sunGrad = ctx.createRadialGradient(sx, sy, 0, sx, sy, 8);
  sunGrad.addColorStop(0, '#FFF');
  sunGrad.addColorStop(1, '#F59E0B');
  ctx.fillStyle = sunGrad;
  ctx.shadowColor = '#F59E0B';
  ctx.shadowBlur = 12;
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.fillStyle = 'rgba(226,232,240,0.6)';
  ctx.font = '10px JetBrains Mono, monospace';
  ctx.textAlign = 'left'; ctx.fillText('05:27', 8, 76);
  ctx.textAlign = 'right'; ctx.fillText('19:18', 192, 76);
}

function drawMoon() {
  const wrap = $('moon-wrap');
  if (wrap) wrap.textContent = '🌖';
}

function drawWindCompass() {
  const wrap = $('wind-compass');
  if (!wrap) return;
  wrap.innerHTML = `<canvas id="wind-canvas" width="80" height="80"></canvas>`;
  const c = document.getElementById('wind-canvas');
  const ctx = c.getContext('2d');
  const cx = 40, cy = 40, r = 32;

  ctx.clearRect(0, 0, 80, 80);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ['N','E','S','W'].forEach((dir, i) => {
    const a = (i * Math.PI / 2) - Math.PI / 2;
    const tx = cx + (r + 10) * Math.cos(a), ty = cy + (r + 10) * Math.sin(a);
    ctx.fillStyle = 'rgba(226,232,240,0.4)';
    ctx.font = '9px Space Grotesk, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(dir, tx, ty);
  });

  const windAngle = (State.windDir - 90) * Math.PI / 180;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + r * 0.7 * Math.cos(windAngle), cy + r * 0.7 * Math.sin(windAngle));
  ctx.strokeStyle = '#00BFFF';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.shadowColor = '#00BFFF'; ctx.shadowBlur = 6;
  ctx.stroke(); ctx.shadowBlur = 0;

  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  ctx.fillStyle = '#00BFFF'; ctx.fill();
}

// ─── CHARTS ──────────────────────────────────────────
function drawCharts() {
  drawTempTrendChart();
  drawPrecipChart();
  drawAQIChart();
  drawCompareChart();
}

function makeGradient(ctx, h, c1, c2) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, c1); g.addColorStop(1, c2);
  return g;
}

function drawLineChart(canvasId, labels, datasets, yLabel='') {
  const canvas = $(canvasId);
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = (canvas.offsetWidth || 400) * dpr;
  canvas.height = 160 * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const W = canvas.offsetWidth || 400, H = 160;
  const pad = { l: 44, r: 16, t: 16, b: 32 };
  const iW = W - pad.l - pad.r, iH = H - pad.t - pad.b;

  ctx.clearRect(0, 0, W, H);

  const allVals = datasets.flatMap(d => d.data);
  const minV = Math.min(...allVals) * 0.9, maxV = Math.max(...allVals) * 1.1;

  // Grid lines
  for (let i = 0; i <= 4; i++) {
    const y = pad.t + (i / 4) * iH;
    ctx.beginPath();
    ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + iW, y);
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1; ctx.stroke();
    const val = maxV - (i / 4) * (maxV - minV);
    ctx.fillStyle = 'rgba(226,232,240,0.3)';
    ctx.font = `10px JetBrains Mono, monospace`;
    ctx.textAlign = 'right';
    ctx.fillText(Math.round(val), pad.l - 6, y + 4);
  }

  // X labels
  labels.forEach((l, i) => {
    const x = pad.l + (i / (labels.length - 1)) * iW;
    ctx.fillStyle = 'rgba(226,232,240,0.3)';
    ctx.font = '10px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(l, x, H - 8);
  });

  // Datasets
  datasets.forEach(ds => {
    const pts = ds.data.map((v, i) => ({
      x: pad.l + (i / (ds.data.length - 1)) * iW,
      y: pad.t + (1 - (v - minV) / (maxV - minV)) * iH,
    }));

    // Area
    const aGrad = ctx.createLinearGradient(0, pad.t, 0, pad.t + iH);
    aGrad.addColorStop(0, ds.fillStart || 'rgba(0,191,255,0.2)');
    aGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pad.t + iH);
    ctx.lineTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i-1], n = pts[i];
      ctx.bezierCurveTo(p.x + (n.x-p.x)/2, p.y, n.x - (n.x-p.x)/2, n.y, n.x, n.y);
    }
    ctx.lineTo(pts[pts.length-1].x, pad.t + iH);
    ctx.closePath();
    ctx.fillStyle = aGrad; ctx.fill();

    // Line
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i-1], n = pts[i];
      ctx.bezierCurveTo(p.x + (n.x-p.x)/2, p.y, n.x - (n.x-p.x)/2, n.y, n.x, n.y);
    }
    ctx.strokeStyle = ds.color || '#00BFFF';
    ctx.lineWidth = 2;
    ctx.shadowColor = ds.color || '#00BFFF';
    ctx.shadowBlur = 6;
    ctx.stroke(); ctx.shadowBlur = 0;

    // Points
    pts.forEach(pt => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = ds.color || '#00BFFF';
      ctx.fill();
    });
  });
}

function drawBarChart(canvasId, labels, values, colors) {
  const canvas = $(canvasId);
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = (canvas.offsetWidth || 400) * dpr;
  canvas.height = 160 * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const W = canvas.offsetWidth || 400, H = 160;
  const pad = { l: 44, r: 16, t: 16, b: 32 };
  const iW = W - pad.l - pad.r, iH = H - pad.t - pad.b;
  ctx.clearRect(0, 0, W, H);
  const maxV = Math.max(...values) * 1.1;
  const barW = (iW / values.length) * 0.6;
  const gap = iW / values.length;

  for (let i = 0; i <= 4; i++) {
    const y = pad.t + (i / 4) * iH;
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + iW, y);
    ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = 'rgba(226,232,240,0.3)'; ctx.font = '10px JetBrains Mono, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(Math.round(maxV - (i/4)*maxV), pad.l - 6, y + 4);
  }

  values.forEach((v, i) => {
    const x = pad.l + gap * i + gap/2 - barW/2;
    const bH = (v / maxV) * iH;
    const y = pad.t + iH - bH;
    const g = ctx.createLinearGradient(0, y, 0, y + bH);
    g.addColorStop(0, colors[i % colors.length] || '#00BFFF');
    g.addColorStop(1, 'rgba(0,0,0,0.1)');
    ctx.beginPath();
    ctx.roundRect(x, y, barW, bH, 4);
    ctx.fillStyle = g;
    ctx.shadowColor = colors[i % colors.length] || '#00BFFF';
    ctx.shadowBlur = 8;
    ctx.fill(); ctx.shadowBlur = 0;

    ctx.fillStyle = 'rgba(226,232,240,0.4)'; ctx.font = '10px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(labels[i], pad.l + gap * i + gap/2, H - 8);
  });
}

function drawTempTrendChart() {
  const base = State.tempC;
  const vals = Array.from({length: 7}, (_, i) => base + randInt(-5, 5));
  const today = new Date();
  const labels = Array.from({length: 7}, (_, i) => {
    const d = new Date(today); d.setDate(today.getDate() + i);
    return DAYS[d.getDay()].slice(0, 3);
  });
  drawLineChart('temp-trend-canvas', labels, [
    { data: vals.map(v => State.unitC ? v : toF(v)), color: '#00BFFF', fillStart: 'rgba(0,191,255,0.2)' },
    { data: vals.map(v => State.unitC ? v - 8 : toF(v - 8)), color: '#8B5CF6', fillStart: 'rgba(139,92,246,0.1)' },
  ]);
}

function drawPrecipChart() {
  const today = new Date();
  const labels = Array.from({length: 7}, (_, i) => {
    const d = new Date(today); d.setDate(today.getDate() + i);
    return DAYS[d.getDay()].slice(0, 3);
  });
  const base = State.weather === 'rain' ? 60 : State.weather === 'storm' ? 80 : 20;
  const vals = Array.from({length: 7}, () => clamp(base + randInt(-20, 20), 0, 100));
  drawBarChart('precip-canvas', labels, vals, ['#22D3EE','#00BFFF','#0EA5E9','#38BDF8','#7DD3FC','#BAE6FD','#E0F2FE']);
}

function drawAQIChart() {
  const today = new Date();
  const labels = Array.from({length: 7}, (_, i) => {
    const d = new Date(today); d.setDate(today.getDate() + i);
    return DAYS[d.getDay()].slice(0, 3);
  });
  const vals = Array.from({length: 7}, () => clamp(State.aqi + randInt(-30, 30), 0, 300));
  const colors = vals.map(v => v < 50 ? '#10B981' : v < 100 ? '#F59E0B' : v < 150 ? '#F97316' : '#EF4444');
  drawBarChart('aqi-canvas', labels, vals, colors);
}

// ─── CITY COMPARISON ─────────────────────────────────
const DEFAULT_COMPARE = ['Mumbai', 'London', 'Tokyo', 'New York'];
const COMPARE_COLORS = ['#00BFFF','#8B5CF6','#22D3EE','#F59E0B','#EF4444','#10B981'];

function initCompareCities() {
  State.compareCities = DEFAULT_COMPARE.map(name => CITIES.find(c => c.city === name)).filter(Boolean);
  renderCompare();
}

function renderCompare() {
  const grid = $('compare-grid');
  grid.innerHTML = '';
  State.compareCities.forEach((cd, i) => {
    const card = document.createElement('div');
    card.className = 'compare-city-card';
    const t = State.unitC ? cd.temp : toF(cd.temp);
    card.innerHTML = `
      <button class="remove-city" onclick="removeCity(${i})">✕</button>
      <div class="ccc-name">${cd.city} ${WEATHER_ICONS[cd.weather]}</div>
      <div class="ccc-country">${cd.country}</div>
      <div class="ccc-temp">${t}°</div>
      <div class="ccc-cond">${WEATHER_NAMES[cd.weather]}</div>
      <div class="ccc-stats">
        <div class="ccc-stat"><span class="ccc-stat-label">💧 Humidity</span><span class="ccc-stat-val">${cd.hum}%</span></div>
        <div class="ccc-stat"><span class="ccc-stat-label">💨 Wind</span><span class="ccc-stat-val">${cd.wind} km/h</span></div>
        <div class="ccc-stat"><span class="ccc-stat-label">🌫️ AQI</span><span class="ccc-stat-val">${cd.aqi}</span></div>
        <div class="ccc-stat"><span class="ccc-stat-label">☀️ UV</span><span class="ccc-stat-val">${cd.uv}</span></div>
      </div>
    `;
    grid.appendChild(card);
  });
  drawCompareChart();
}

window.removeCity = (idx) => {
  State.compareCities.splice(idx, 1);
  renderCompare();
};

$('add-city-btn').addEventListener('click', () => {
  const q = $('cmp-search').value.trim().toLowerCase();
  const match = CITIES.find(c => c.city.toLowerCase().includes(q));
  if (match && !State.compareCities.find(c => c.city === match.city)) {
    State.compareCities.push(match);
    renderCompare();
    $('cmp-search').value = '';
  }
});

$('cmp-search').addEventListener('keydown', e => { if (e.key === 'Enter') $('add-city-btn').click(); });

function drawCompareChart() {
  const canvas = $('compare-chart-canvas');
  if (!canvas || !State.compareCities.length) return;
  const labels = ['Temp', 'Humidity', 'Wind', 'UV', 'AQI/10'];
  drawLineChart('compare-chart-canvas', State.compareCities.map(c => c.city), State.compareCities.map((cd, i) => ({
    data: [
      State.unitC ? cd.temp : toF(cd.temp),
      cd.hum, cd.wind, cd.uv * 5, cd.aqi / 5,
    ],
    color: COMPARE_COLORS[i % COMPARE_COLORS.length],
    fillStart: COMPARE_COLORS[i % COMPARE_COLORS.length].replace(')', ',0.1)').replace('rgb', 'rgba'),
  })));
}

// ─── OUTFIT RECOMMENDER ──────────────────────────────
const OUTFIT_DB = {
  clear: [
    { emoji:'👕', name:'Cotton T-Shirt', desc:'Light breathable cotton for comfortable day wear', score:98 },
    { emoji:'🕶️', name:'UV Sunglasses', desc:'Block harmful UV rays on bright sunny days', score:95 },
    { emoji:'🧴', name:'Sunscreen SPF 50+', desc:'Essential UV protection for outdoor activities', score:100 },
    { emoji:'🩳', name:'Shorts', desc:'Stay cool and comfortable in warm weather', score:92 },
    { emoji:'💧', name:'Water Bottle', desc:'Stay hydrated — drink at least 3L in this heat', score:100 },
  ],
  cloudy: [
    { emoji:'👔', name:'Light Shirt', desc:'A comfortable long-sleeve for mild cloudy days', score:88 },
    { emoji:'🧥', name:'Light Jacket', desc:'In case it gets breezy or drizzles', score:75 },
    { emoji:'👟', name:'Casual Sneakers', desc:'Comfortable for extended outdoor walks', score:90 },
  ],
  rain: [
    { emoji:'☂️', name:'Umbrella', desc:'Essential! Heavy rain forecast for today', score:100 },
    { emoji:'🥾', name:'Waterproof Boots', desc:'Keep your feet dry in wet conditions', score:97 },
    { emoji:'🧥', name:'Raincoat', desc:'Windproof and waterproof outer layer', score:99 },
    { emoji:'🎒', name:'Dry-Bag Backpack', desc:'Protect electronics from water damage', score:88 },
  ],
  storm: [
    { emoji:'🏠', name:'Stay Home', desc:'Severe storm conditions — avoid unnecessary travel', score:100 },
    { emoji:'🔦', name:'Emergency Torch', desc:'Power outages possible during thunderstorms', score:95 },
    { emoji:'📱', name:'Charge Devices', desc:'Keep devices charged in case of power cuts', score:90 },
  ],
  snow: [
    { emoji:'🧤', name:'Thermal Gloves', desc:'Essential hand protection in sub-zero temps', score:100 },
    { emoji:'🧣', name:'Woollen Scarf', desc:'Keep neck and face warm in freezing winds', score:98 },
    { emoji:'🥾', name:'Snow Boots', desc:'Anti-slip insulated boots for icy conditions', score:100 },
    { emoji:'🧥', name:'Heavy Down Jacket', desc:'Rated to -15°C for extreme cold protection', score:100 },
    { emoji:'🧢', name:'Thermal Beanie', desc:'Prevent heat loss from your head', score:95 },
  ],
  fog: [
    { emoji:'🔦', name:'Reflective Gear', desc:'Stay visible in low-visibility foggy conditions', score:95 },
    { emoji:'😷', name:'N95 Mask', desc:'Fog may carry pollutants — protect your lungs', score:88 },
    { emoji:'🧥', name:'Light Hoodie', desc:'Comfortable in cool, damp foggy weather', score:82 },
  ],
};

function updateOutfits() {
  const grid = $('outfit-grid');
  const outfits = OUTFIT_DB[State.weather] || OUTFIT_DB.clear;
  grid.innerHTML = outfits.map(o => `
    <div class="outfit-card reveal">
      <span class="outfit-emoji">${o.emoji}</span>
      <div class="outfit-name">${o.name}</div>
      <div class="outfit-desc">${o.desc}</div>
      <div class="outfit-score">✓ ${o.score}% Match</div>
    </div>
  `).join('');
  observeReveal();
}

// ─── TRAVEL RECOMMENDATIONS ──────────────────────────
const TRAVEL_DESTINATIONS = [
  { name:'Maldives', country:'Indian Ocean', emoji:'🏝️', temp:28, cond:'Sunny', tags:['beach','paradise','snorkeling'], type:'beach', score:97 },
  { name:'Goa', country:'India', emoji:'🌊', temp:30, cond:'Partly Cloudy', tags:['beach','nightlife','culture'], type:'beach', score:91 },
  { name:'Manali', country:'India', emoji:'🏔️', temp:8, cond:'Clear', tags:['trek','mountains','snow'], type:'trek', score:94 },
  { name:'Shimla', country:'India', emoji:'❄️', temp:5, cond:'Snowy', tags:['snow','heritage','scenic'], type:'snow', score:89 },
  { name:'Ladakh', country:'India', emoji:'🏔️', temp:12, cond:'Clear', tags:['trek','adventure','altitude'], type:'trek', score:96 },
  { name:'Kyoto', country:'Japan', emoji:'⛩️', temp:20, cond:'Clear', tags:['culture','temples','tradition'], type:'culture', score:93 },
  { name:'Santorini', country:'Greece', emoji:'🌅', temp:24, cond:'Sunny', tags:['beach','romantic','views'], type:'beach', score:95 },
  { name:'Swiss Alps', country:'Switzerland', emoji:'🎿', temp:-3, cond:'Snowing', tags:['snow','skiing','alps'], type:'snow', score:98 },
  { name:'Bali', country:'Indonesia', emoji:'🌺', temp:29, cond:'Partly Cloudy', tags:['beach','spiritual','culture'], type:'beach', score:92 },
  { name:'Himalayan Trek', country:'Nepal', emoji:'🗻', temp:5, cond:'Clear', tags:['trek','Everest','adventure'], type:'trek', score:97 },
  { name:'Rome', country:'Italy', emoji:'🏛️', temp:22, cond:'Sunny', tags:['culture','history','food'], type:'culture', score:90 },
  { name:'Hokkaido', country:'Japan', emoji:'🌨️', temp:-5, cond:'Snowing', tags:['snow','skiing','onsen'], type:'snow', score:94 },
];

let activeFilter = 'all';

function buildTravel() {
  const grid = $('travel-grid');
  const filtered = activeFilter === 'all' ? TRAVEL_DESTINATIONS : TRAVEL_DESTINATIONS.filter(d => d.type === activeFilter);
  grid.innerHTML = filtered.map(dest => `
    <div class="travel-card reveal" onclick="">
      <div class="travel-img" style="font-size:4rem;background:linear-gradient(135deg,rgba(0,191,255,0.1),rgba(139,92,246,0.1))">${dest.emoji}</div>
      <div class="travel-body">
        <div class="travel-name">${dest.name}</div>
        <div class="travel-country">📍 ${dest.country}</div>
        <div class="travel-weather">${WEATHER_ICONS[dest.cond === 'Snowing' ? 'snow' : dest.cond.includes('Cloud') ? 'cloudy' : 'clear']} ${dest.cond} · ${dest.temp}°C</div>
        <div class="travel-tags">${dest.tags.map(t => `<span class="travel-tag">${t}</span>`).join('')}</div>
        <div class="travel-score">AI Travel Score: <span>${dest.score}/100</span></div>
      </div>
    </div>
  `).join('');
  observeReveal();
}

document.querySelectorAll('.tf-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.type;
    buildTravel();
  });
});

// ─── NEWS HUB ────────────────────────────────────────
const NEWS = [
  { tag:'breaking', title:'Monster Cyclone Approaches Eastern Coast at 180 km/h', excerpt:'Meteorologists warn of catastrophic storm surge expected within 48 hours. Coastal evacuations underway across three states.', source:'Weather Intel', time:'2 min ago' },
  { tag:'climate', title:'Arctic Ice Sheet Reaches Record Low for June', excerpt:'New satellite data confirms the Arctic ice extent has shrunk to historically unprecedented levels, raising sea level concerns globally.', source:'Climate Monitor', time:'18 min ago' },
  { tag:'disaster', title:'Flash Floods Devastate Central Europe — 40,000 Displaced', excerpt:'Rivers across Germany and Austria have burst their banks following 72 hours of relentless rainfall, triggering the worst floods in decades.', source:'Global Disasters', time:'45 min ago' },
  { tag:'science', title:'New AI Model Predicts Hurricanes 2 Weeks Earlier Than Before', excerpt:'Scientists at NOAA unveil a machine learning breakthrough that extends hurricane prediction windows from 5 days to 14 days with 93% accuracy.', source:'Science Today', time:'1 hr ago' },
  { tag:'breaking', title:'Heatwave Kills Power Grid in Nevada — 3 Million Homes Affected', excerpt:'Temperatures exceeding 54°C (129°F) have crippled the regional power grid as unprecedented demand overwhelms aging infrastructure.', source:'Energy Crisis', time:'2 hr ago' },
  { tag:'climate', title:'Coral Bleaching Event Threatens 50% of Great Barrier Reef', excerpt:'The fourth mass bleaching event in seven years puts Australia\'s iconic reef at existential risk, scientists warn in a new assessment.', source:'Ocean Watch', time:'3 hr ago' },
  { tag:'science', title:'Atmospheric River Explains California\'s Dramatic Rainfall Patterns', excerpt:'New research maps how massive corridors of moisture in the atmosphere can deliver a year\'s worth of rain in just a few days.', source:'Earth Science', time:'5 hr ago' },
  { tag:'disaster', title:'Wildfire Season Begins Months Early Across Southern Europe', excerpt:'Fires have already consumed over 100,000 hectares in Spain, Portugal, and Greece due to record-breaking spring heat and drought conditions.', source:'Fire Alert', time:'6 hr ago' },
  { tag:'climate', title:'Monsoon 2026 Forecast: 15% Above Normal Rainfall Predicted', excerpt:'India Meteorological Department predicts an exceptionally strong monsoon season, providing relief after two consecutive drought years.', source:'IMD Report', time:'8 hr ago' },
];

function buildNews() {
  const grid = $('news-grid');
  grid.innerHTML = NEWS.map(n => `
    <div class="news-card reveal">
      <span class="news-tag ${n.tag}">${n.tag}</span>
      <div class="news-headline">${n.title}</div>
      <div class="news-excerpt">${n.excerpt}</div>
      <div class="news-meta">
        <span>${n.source}</span>
        <span class="news-dot"></span>
        <span>${n.time}</span>
      </div>
    </div>
  `).join('');
  observeReveal();
}

// ─── AI ASSISTANT ─────────────────────────────────────
const AI_RESPONSES = {
  rain: [
    "🌧️ Yes! Rain is highly likely tomorrow with a **82% probability**. Rainfall intensity: Moderate to Heavy. I recommend carrying an umbrella and waterproof footwear. Avoid low-lying areas prone to waterlogging.",
    "☔ Rain is in the forecast! Expect showers between **2 PM – 8 PM** with peaks around 5 PM. Wind gusts may reach 35 km/h. Best to stay indoors if possible.",
  ],
  trek: [
    "🏔️ Based on current weather patterns, **this weekend is excellent for trekking** in the higher Himalayas! Clear skies with temperatures between 8–15°C. I recommend: Manali (9/10), Chopta (8/10), Triund (8.5/10). Pack thermal layers and rain gear just in case.",
    "⛰️ Trekking conditions look **favorable this weekend**! Low precipitation probability (12%), good visibility (15+ km), and mild winds (< 20 km/h). Best trails: Kedarkantha ⭐ 9.2/10, Valley of Flowers ⭐ 8.8/10",
  ],
  travel: [
    "✈️ **Top 3 travel picks this week based on weather:**\n\n🥇 **Goa** — Sunny, 29°C, perfect beach weather (Score: 94/100)\n🥈 **Shimla** — Cool & clear, 14°C, scenic hills (Score: 91/100)\n🥉 **Jaipur** — Mostly sunny, 32°C, ideal for heritage tours (Score: 88/100)",
    "🌍 For **ideal travel this week**, I recommend:\n\n🏖️ **Maldives** (Score: 97) — Sunny & warm, crystal clear waters\n🗻 **Ladakh** (Score: 96) — Dry and clear, best trekking window\n⛩️ **Kyoto** (Score: 93) — Pleasant 20°C, low rain probability",
  ],
  outfit: [
    `👔 For today's weather (${State.weather}, ${State.tempC}°C), I recommend:\n\n• ${OUTFIT_DB[State.weather]?.[0]?.emoji} ${OUTFIT_DB[State.weather]?.[0]?.name}\n• ${OUTFIT_DB[State.weather]?.[1]?.emoji} ${OUTFIT_DB[State.weather]?.[1]?.name}\n• Stay ${State.tempC > 30 ? 'cool and hydrated' : 'warm and layered'}!\n\nComfort rating: ${State.tempC > 30 ? '⚠️ Hot — limit outdoor exposure' : '✅ Comfortable conditions'}`,
  ],
  aqi: [
    `🌫️ Current AQI in ${State.city}: **${State.aqi}** — ${State.aqi > 150 ? '🔴 Unhealthy' : state.aqi > 100 ? '🟠 Moderate' : '🟢 Good'}.\n\n${State.aqi > 150 ? '⚠️ Avoid outdoor exercise. Wear N95 masks outdoors. Keep windows closed. Use air purifiers indoors.' : '✅ Air quality is acceptable. Sensitive individuals should limit prolonged outdoor exertion.'}`,
    `🫁 AQI of ${State.aqi} means **${State.aqi > 200 ? 'hazardous conditions' : State.aqi > 150 ? 'unhealthy for all' : State.aqi > 100 ? 'unhealthy for sensitive groups' : 'generally safe'}**. PM2.5 is the primary pollutant today. ${State.aqi > 100 ? 'Wear a mask and limit outdoor time.' : 'Enjoy outdoor activities!'}`
  ],
  default: [
    `🌤️ Current weather in **${State.city}**: ${WEATHER_ICONS[State.weather]} ${WEATHER_NAMES[State.weather]}, **${State.tempC}°C** (feels like ${State.feelsC}°C). Humidity: ${State.humidity}%, Wind: ${State.windSpeed} km/h. It's ${State.tempC > 35 ? 'extremely hot' : State.tempC > 28 ? 'warm and pleasant' : State.tempC > 18 ? 'mildly comfortable' : 'cool'} today!`,
    "🌍 I can answer questions about weather, forecasts, travel recommendations, outfit suggestions, and air quality. What would you like to know?",
    `⏰ Today in ${State.city}: High of ${State.hiC}°C around 2 PM, Low of ${State.loC}°C after midnight. ${State.weather === 'rain' ? 'Carry an umbrella — rain expected!' : State.weather === 'storm' ? '⚡ Stay indoors — storms are active!' : 'Enjoy the weather!'}`,
  ],
};

function getAIResponse(q) {
  const ql = q.toLowerCase();
  if (ql.includes('rain') || ql.includes('umbrella') || ql.includes('wet')) return AI_RESPONSES.rain[randInt(0, AI_RESPONSES.rain.length)];
  if (ql.includes('trek') || ql.includes('hiking') || ql.includes('mountain')) return AI_RESPONSES.trek[randInt(0, AI_RESPONSES.trek.length)];
  if (ql.includes('travel') || ql.includes('city') || ql.includes('destination') || ql.includes('best')) return AI_RESPONSES.travel[randInt(0, AI_RESPONSES.travel.length)];
  if (ql.includes('wear') || ql.includes('outfit') || ql.includes('dress') || ql.includes('cloth')) return AI_RESPONSES.outfit[0];
  if (ql.includes('aqi') || ql.includes('air') || ql.includes('pollut') || ql.includes('quality')) return AI_RESPONSES.aqi[randInt(0, AI_RESPONSES.aqi.length)];
  return AI_RESPONSES.default[randInt(0, AI_RESPONSES.default.length)];
}

function appendMsg(text, role) {
  const msgs = $('ai-messages');
  const div = document.createElement('div');
  div.className = `ai-msg ${role}`;
  div.innerHTML = `<div class="ai-msg-bubble">${text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>')}</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function showTyping() {
  const msgs = $('ai-messages');
  const div = document.createElement('div');
  div.className = 'ai-msg bot typing-msg';
  div.innerHTML = `<div class="ai-msg-bubble typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return div;
}

function sendAIMessage(q) {
  if (!q.trim()) return;
  appendMsg(q, 'user');
  $('ai-input').value = '';
  const typing = showTyping();
  setTimeout(() => {
    typing.remove();
    appendMsg(getAIResponse(q), 'bot');
  }, 800 + randInt(200, 600));
}

$('ai-send').addEventListener('click', () => sendAIMessage($('ai-input').value));
$('ai-input').addEventListener('keydown', e => { if (e.key === 'Enter') sendAIMessage($('ai-input').value); });
document.querySelectorAll('.ai-sug').forEach(btn => {
  btn.addEventListener('click', () => { openAI(); sendAIMessage(btn.dataset.q); });
});

function openAI() {
  State.aiOpen = true;
  $('ai-assistant').classList.add('open');
}

$('ai-toggle').addEventListener('click', () => {
  State.aiOpen = !State.aiOpen;
  $('ai-assistant').classList.toggle('open', State.aiOpen);
});
$('ai-minimize').addEventListener('click', () => {
  State.aiOpen = false;
  $('ai-assistant').classList.remove('open');
});

function initAIWelcome() {
  setTimeout(() => {
    appendMsg(`🌍 Hello! I'm **AETHER AI**, your intelligent weather companion. I'm tracking weather across Earth right now.\n\nCurrent conditions in **${State.city}**: ${WEATHER_ICONS[State.weather]} ${State.tempC}°C — ${WEATHER_NAMES[State.weather]}.\n\nAsk me anything about weather, travel, outfits, or air quality!`, 'bot');
  }, 500);
}

// ─── VOICE ASSISTANT ─────────────────────────────────
$('voice-btn').addEventListener('click', openVoice);

function openVoice() {
  $('voice-overlay').classList.remove('hidden');
  startVoice();
}

function startVoice() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    $('voice-status').textContent = 'Voice not supported';
    $('voice-transcript').textContent = 'Please use Chrome or Edge for voice features.';
    return;
  }
  const rec = new SpeechRecognition();
  rec.lang = 'en-US';
  rec.interimResults = true;
  rec.maxAlternatives = 1;
  $('voice-status').textContent = 'Listening…';
  $('voice-transcript').textContent = 'Say something like "Weather in Tokyo"';

  rec.onresult = e => {
    const transcript = Array.from(e.results).map(r => r[0].transcript).join('');
    $('voice-transcript').textContent = transcript;
    if (e.results[0].isFinal) {
      processVoiceCommand(transcript);
    }
  };
  rec.onerror = e => { $('voice-status').textContent = 'Error: ' + e.error; };
  rec.onend = () => { $('voice-status').textContent = 'Done. Processing…'; };
  rec.start();
}

function processVoiceCommand(text) {
  const tl = text.toLowerCase();
  const cityMatch = CITIES.find(c => tl.includes(c.city.toLowerCase()));
  if (cityMatch) {
    $('voice-status').textContent = '✓ Found: ' + cityMatch.city;
    setTimeout(() => {
      $('voice-overlay').classList.add('hidden');
      loadCity(cityMatch);
      openAI();
      sendAIMessage('Weather in ' + cityMatch.city);
    }, 1200);
  } else {
    $('voice-status').textContent = '✓ Processing…';
    setTimeout(() => {
      $('voice-overlay').classList.add('hidden');
      openAI();
      sendAIMessage(text);
    }, 800);
  }
}

$('voice-close').addEventListener('click', () => $('voice-overlay').classList.add('hidden'));

// ─── 3D GLOBE (Three.js) ─────────────────────────────
let globeScene, globeCamera, globeRenderer, globeMesh, cloudsMesh, globeAnim;
let globeDragging = false, globeLastX = 0, globeLastY = 0, globeRotV = 0, globeRotH = 0;

function initGlobe() {
  const container = $('globe-container');
  if (!container || !window.THREE) return;
  const W = container.clientWidth, H = container.clientHeight || 400;

  globeScene = new THREE.Scene();
  globeCamera = new THREE.PerspectiveCamera(45, W / H, 0.1, 1000);
  globeCamera.position.z = 2.5;

  globeRenderer = new THREE.WebGLRenderer({ canvas: $('globe-canvas'), antialias: true, alpha: true });
  globeRenderer.setSize(W, H);
  globeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  globeRenderer.setClearColor(0x000000, 0);

  // Earth sphere
  const geom = new THREE.SphereGeometry(1, 64, 64);
  const mat = new THREE.MeshPhongMaterial({
    color: 0x1a4a7a,
    emissive: 0x0a1a3a,
    specular: 0x004488,
    shininess: 60,
  });
  globeMesh = new THREE.Mesh(geom, mat);
  globeScene.add(globeMesh);

  // Procedural land patches using color map texture
  const earthTex = createEarthTexture();
  mat.map = earthTex;
  mat.needsUpdate = true;

  // Cloud layer
  const cloudGeom = new THREE.SphereGeometry(1.01, 48, 48);
  const cloudMat = new THREE.MeshPhongMaterial({
    transparent: true,
    opacity: 0.3,
    color: 0xdddddd,
  });
  const cloudTex = createCloudTexture();
  cloudMat.map = cloudTex;
  cloudMat.alphaMap = cloudTex;
  cloudsMesh = new THREE.Mesh(cloudGeom, cloudMat);
  globeScene.add(cloudsMesh);

  // Atmosphere glow
  const atmGeom = new THREE.SphereGeometry(1.08, 32, 32);
  const atmMat = new THREE.MeshPhongMaterial({
    color: 0x0088ff,
    transparent: true,
    opacity: 0.08,
    side: THREE.FrontSide,
  });
  globeScene.add(new THREE.Mesh(atmGeom, atmMat));

  // Outer glow
  const glowGeom = new THREE.SphereGeometry(1.15, 32, 32);
  const glowMat = new THREE.MeshPhongMaterial({
    color: 0x002266,
    transparent: true,
    opacity: 0.04,
    side: THREE.FrontSide,
  });
  globeScene.add(new THREE.Mesh(glowGeom, glowMat));

  // Lights
  const ambient = new THREE.AmbientLight(0x112233, 1.5);
  globeScene.add(ambient);
  const sun = new THREE.DirectionalLight(0xffffff, 2.0);
  sun.position.set(5, 3, 5);
  globeScene.add(sun);
  const rimLight = new THREE.DirectionalLight(0x0044ff, 0.4);
  rimLight.position.set(-5, -2, -2);
  globeScene.add(rimLight);

  // Stars
  const starGeom = new THREE.BufferGeometry();
  const starCount = 3000;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount * 3; i++) starPos[i] = (Math.random() - 0.5) * 200;
  starGeom.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.15, transparent: true, opacity: 0.6 });
  globeScene.add(new THREE.Points(starGeom, starMat));

  // Drag controls
  const canvas = $('globe-canvas');
  canvas.addEventListener('mousedown', e => { globeDragging = true; globeLastX = e.clientX; globeLastY = e.clientY; });
  window.addEventListener('mousemove', e => {
    if (!globeDragging) return;
    const dx = e.clientX - globeLastX, dy = e.clientY - globeLastY;
    globeRotH += dx * 0.005; globeRotV += dy * 0.003;
    globeLastX = e.clientX; globeLastY = e.clientY;
  });
  window.addEventListener('mouseup', () => globeDragging = false);
  canvas.addEventListener('wheel', e => {
    globeCamera.position.z = clamp(globeCamera.position.z + e.deltaY * 0.003, 1.5, 5);
  });
  canvas.addEventListener('touchstart', e => {
    globeDragging = true;
    globeLastX = e.touches[0].clientX;
    globeLastY = e.touches[0].clientY;
  });
  canvas.addEventListener('touchmove', e => {
    if (!globeDragging) return;
    const dx = e.touches[0].clientX - globeLastX;
    const dy = e.touches[0].clientY - globeLastY;
    globeRotH += dx * 0.005; globeRotV += dy * 0.003;
    globeLastX = e.touches[0].clientX;
    globeLastY = e.touches[0].clientY;
  });
  canvas.addEventListener('touchend', () => globeDragging = false);

  $('globe-zoom-in').addEventListener('click', () => { globeCamera.position.z = Math.max(1.5, globeCamera.position.z - 0.3); });
  $('globe-zoom-out').addEventListener('click', () => { globeCamera.position.z = Math.min(5, globeCamera.position.z + 0.3); });
  $('globe-reset').addEventListener('click', () => { globeCamera.position.z = 2.5; globeRotH = 0; globeRotV = 0; });

  window.addEventListener('resize', () => {
    const W2 = container.clientWidth, H2 = container.clientHeight || 400;
    globeCamera.aspect = W2 / H2;
    globeCamera.updateProjectionMatrix();
    globeRenderer.setSize(W2, H2);
  });

  animateGlobe();
}

function createEarthTexture() {
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = size; c.height = size / 2;
  const ctx = c.getContext('2d');

  // Ocean base
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, size/2);
  oceanGrad.addColorStop(0, '#0a2a5e');
  oceanGrad.addColorStop(0.5, '#0d3878');
  oceanGrad.addColorStop(1, '#061830');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, size, size/2);

  // Landmasses (simplified blobs)
  ctx.fillStyle = '#2d5a27';
  const lands = [
    [200, 100, 140, 80],  // N America
    [250, 180, 80, 60],   // S America
    [500, 80, 100, 90],   // Europe
    [550, 140, 180, 100], // Africa
    [700, 80, 200, 110],  // Asia
    [820, 200, 80, 60],   // Australia
  ];
  lands.forEach(([x, y, w, h]) => {
    ctx.beginPath();
    ctx.ellipse(x * size/1024, y * size/512, w * size/1024/2, h * size/512/2, 0, 0, Math.PI*2);
    ctx.fill();
  });

  // Ice caps
  ctx.fillStyle = 'rgba(220,240,255,0.6)';
  ctx.fillRect(0, 0, size, 20);
  ctx.fillRect(0, size/2 - 20, size, 20);

  // Grid overlay (latitude lines)
  ctx.strokeStyle = 'rgba(255,255,255,0.03)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 10; i++) {
    ctx.beginPath();
    ctx.moveTo(0, (i / 10) * size / 2);
    ctx.lineTo(size, (i / 10) * size / 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  return tex;
}

function createCloudTexture() {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size; c.height = size / 2;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, size, size / 2);

  // Random cloud patches
  for (let i = 0; i < 60; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size / 2;
    const r = 10 + Math.random() * 40;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0.5)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, r * 2, r, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  return new THREE.CanvasTexture(c);
}

function animateGlobe() {
  globeAnim = requestAnimationFrame(animateGlobe);
  if (!globeDragging) {
    globeRotH += 0.001;
    globeRotV *= 0.95;
  }
  globeRotV = clamp(globeRotV, -0.5, 0.5);
  if (globeMesh) {
    globeMesh.rotation.y = globeRotH;
    globeMesh.rotation.x = globeRotV;
  }
  if (cloudsMesh) {
    cloudsMesh.rotation.y = globeRotH * 1.02;
    cloudsMesh.rotation.x = globeRotV;
  }
  globeRenderer.render(globeScene, globeCamera);
}

// ─── RADAR MAP ───────────────────────────────────────
let radarCtx, radarW, radarH, radarAnim2;
const radarParticles = [];

function initRadar() {
  const canvas = $('radar-canvas');
  const container = $('radar-container');
  radarW = container.clientWidth || 500;
  radarH = container.clientHeight || 400;
  canvas.width = radarW;
  canvas.height = radarH;
  radarCtx = canvas.getContext('2d');

  for (let i = 0; i < 80; i++) {
    radarParticles.push({
      x: Math.random() * radarW,
      y: Math.random() * radarH,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      r: 1 + Math.random() * 3,
      alpha: 0.2 + Math.random() * 0.5,
      color: `hsl(${190 + Math.random() * 60},80%,60%)`,
    });
  }
  updateRadarLegend('rain');
  animateRadar();

  document.querySelectorAll('[data-radar]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-radar]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateRadarLegend(btn.dataset.radar);
    });
  });
}

function updateRadarLegend(type) {
  const legend = $('radar-legend');
  const configs = {
    rain: [{ col:'#00E5FF', label:'Light' }, { col:'#00BFFF', label:'Moderate' }, { col:'#0066FF', label:'Heavy' }, { col:'#8B00FF', label:'Extreme' }],
    wind: [{ col:'#A8FF78', label:'< 20 km/h' }, { col:'#78FFD6', label:'20–50' }, { col:'#78CFFF', label:'50–80' }, { col:'#FF6B6B', label:'> 80' }],
    temp: [{ col:'#3B82F6', label:'< 0°C' }, { col:'#22D3EE', label:'0–15°C' }, { col:'#F59E0B', label:'15–30°C' }, { col:'#EF4444', label:'> 30°C' }],
    aqi: [{ col:'#10B981', label:'Good' }, { col:'#F59E0B', label:'Moderate' }, { col:'#EF4444', label:'Unhealthy' }, { col:'#7C3AED', label:'Hazardous' }],
  };
  const items = configs[type] || configs.rain;
  legend.innerHTML = items.map(i => `<div class="legend-item"><div class="legend-dot" style="background:${i.col}"></div><span>${i.label}</span></div>`).join('');
}

function animateRadar() {
  radarAnim2 = requestAnimationFrame(animateRadar);
  const ctx = radarCtx;
  ctx.clearRect(0, 0, radarW, radarH);

  // Background
  const bgGrad = ctx.createRadialGradient(radarW/2, radarH/2, 0, radarW/2, radarH/2, radarW/2);
  bgGrad.addColorStop(0, 'rgba(0,20,60,0.95)');
  bgGrad.addColorStop(1, 'rgba(0,5,20,0.98)');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, radarW, radarH);

  // Grid circles
  const cx = radarW / 2, cy = radarH / 2;
  [0.25, 0.5, 0.75, 1.0].forEach(r => {
    ctx.beginPath();
    ctx.arc(cx, cy, r * Math.min(radarW, radarH) / 2.2, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(0,191,255,0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();
  });

  // Crosshairs
  ctx.beginPath();
  ctx.moveTo(0, cy); ctx.lineTo(radarW, cy);
  ctx.moveTo(cx, 0); ctx.lineTo(cx, radarH);
  ctx.strokeStyle = 'rgba(0,191,255,0.06)';
  ctx.stroke();

  // Weather blobs
  const blobTime = Date.now() / 2000;
  const blobs = [
    { x: cx - 80, y: cy - 60, r: 70, h: '#00BFFF' },
    { x: cx + 100, y: cy + 40, r: 55, h: '#8B5CF6' },
    { x: cx - 40, y: cy + 90, r: 45, h: '#22D3EE' },
    { x: cx + 60, y: cy - 100, r: 50, h: '#EF4444', opacity: 0.3 },
  ];
  blobs.forEach((b, i) => {
    const pulse = 1 + 0.05 * Math.sin(blobTime * 2 + i);
    const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * pulse);
    g.addColorStop(0, b.h + 'aa');
    g.addColorStop(0.5, b.h + '44');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(b.x + Math.sin(blobTime + i) * 10, b.y + Math.cos(blobTime * 0.7 + i) * 8, b.r * pulse, 0, Math.PI * 2);
    ctx.fill();
  });

  // Wind particles
  radarParticles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = radarW; if (p.x > radarW) p.x = 0;
    if (p.y < 0) p.y = radarH; if (p.y > radarH) p.y = 0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  });

  // Radar sweep
  const sweepAngle = (Date.now() / 1500) % (Math.PI * 2);
  const sweepGrad = ctx.createConicalGradient
    ? ctx.createConicalGradient(cx, cy, sweepAngle - 0.8, sweepAngle)
    : null;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(sweepAngle);
  const sweepFan = ctx.createLinearGradient(0, 0, Math.min(radarW, radarH) / 2, 0);
  sweepFan.addColorStop(0, 'rgba(0,191,255,0.4)');
  sweepFan.addColorStop(1, 'rgba(0,191,255,0)');
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, Math.min(radarW, radarH) / 2.2, -0.4, 0);
  ctx.closePath();
  ctx.fillStyle = sweepFan;
  ctx.fill();
  ctx.restore();

  // Sweep line
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(sweepAngle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.min(radarW, radarH) / 2.2, 0);
  ctx.strokeStyle = 'rgba(0,255,255,0.6)';
  ctx.lineWidth = 1.5;
  ctx.shadowColor = '#00FFFF';
  ctx.shadowBlur = 8;
  ctx.stroke();
  ctx.restore();

  // Center dot
  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  const cdot = ctx.createRadialGradient(cx, cy, 0, cx, cy, 4);
  cdot.addColorStop(0, '#fff'); cdot.addColorStop(1, '#00BFFF');
  ctx.fillStyle = cdot; ctx.shadowColor = '#00BFFF'; ctx.shadowBlur = 10;
  ctx.fill(); ctx.shadowBlur = 0;
}

// ─── BG CANVAS AMBIENT EFFECT ────────────────────────
function initBgCanvas() {
  const canvas = $('bg-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  function draw() {
    requestAnimationFrame(draw);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = Date.now() / 8000;

    // Animated gradient nebulas
    const nebulas = [
      { x: 0.2, y: 0.2, r: 0.4, col: 'rgba(0,80,180,0.06)' },
      { x: 0.8, y: 0.3, r: 0.35, col: 'rgba(80,0,180,0.05)' },
      { x: 0.5, y: 0.8, r: 0.5, col: 'rgba(0,120,200,0.04)' },
    ];
    nebulas.forEach((n, i) => {
      const px = (n.x + 0.05 * Math.sin(t + i)) * canvas.width;
      const py = (n.y + 0.04 * Math.cos(t * 1.3 + i)) * canvas.height;
      const r = n.r * Math.max(canvas.width, canvas.height);
      const g = ctx.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, n.col);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    });
  }
  draw();
}

// ─── PARTICLE ENGINE ─────────────────────────────────
let pCanvas, pCtx, particles = [];

function initParticleCanvas() {
  pCanvas = $('particle-canvas');
  pCtx = pCanvas.getContext('2d');
  pCanvas.width = window.innerWidth;
  pCanvas.height = window.innerHeight;
  window.addEventListener('resize', () => {
    pCanvas.width = window.innerWidth;
    pCanvas.height = window.innerHeight;
    resetParticles();
  });
}

function resetParticles() {
  particles = [];
  const w = State.weather;
  if (w === 'rain' || w === 'storm') spawnRain();
  else if (w === 'snow') spawnSnow();
  else if (w === 'clear') spawnDust();
  animateParticles();
}

function spawnRain() {
  for (let i = 0; i < 200; i++) {
    particles.push({
      type: 'rain',
      x: Math.random() * pCanvas.width,
      y: Math.random() * pCanvas.height,
      len: 10 + Math.random() * 20,
      speed: 8 + Math.random() * 8,
      alpha: 0.2 + Math.random() * 0.4,
      width: 1,
    });
  }
}

function spawnSnow() {
  for (let i = 0; i < 150; i++) {
    particles.push({
      type: 'snow',
      x: Math.random() * pCanvas.width,
      y: Math.random() * pCanvas.height,
      r: 1 + Math.random() * 4,
      speed: 0.5 + Math.random() * 1.5,
      drift: (Math.random() - 0.5) * 0.5,
      alpha: 0.3 + Math.random() * 0.5,
    });
  }
}

function spawnDust() {
  for (let i = 0; i < 60; i++) {
    particles.push({
      type: 'dust',
      x: Math.random() * pCanvas.width,
      y: Math.random() * pCanvas.height,
      r: 1 + Math.random() * 2,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      alpha: 0.05 + Math.random() * 0.1,
    });
  }
}

let pAnimFrame;
function animateParticles() {
  cancelAnimationFrame(pAnimFrame);
  pAnimFrame = requestAnimationFrame(animateParticles);
  pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);

  particles.forEach(p => {
    if (p.type === 'rain') {
      p.y += p.speed;
      p.x += 1;
      if (p.y > pCanvas.height || p.x > pCanvas.width) {
        p.y = -20; p.x = Math.random() * pCanvas.width;
      }
      pCtx.beginPath();
      pCtx.moveTo(p.x, p.y);
      pCtx.lineTo(p.x + p.len * 0.4, p.y + p.len);
      pCtx.strokeStyle = `rgba(150,210,255,${p.alpha})`;
      pCtx.lineWidth = p.width;
      pCtx.stroke();
    } else if (p.type === 'snow') {
      p.y += p.speed;
      p.x += p.drift + Math.sin(p.y / 80) * 0.3;
      if (p.y > pCanvas.height) { p.y = -5; p.x = Math.random() * pCanvas.width; }
      pCtx.beginPath();
      pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      pCtx.fillStyle = `rgba(220,240,255,${p.alpha})`;
      pCtx.fill();
    } else if (p.type === 'dust') {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = pCanvas.width; if (p.x > pCanvas.width) p.x = 0;
      if (p.y < 0) p.y = pCanvas.height; if (p.y > pCanvas.height) p.y = 0;
      pCtx.beginPath();
      pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      pCtx.fillStyle = `rgba(180,200,255,${p.alpha})`;
      pCtx.fill();
    }
  });

  // Lightning for storm
  if (State.weather === 'storm' && Math.random() < 0.003) {
    drawLightning(pCtx, pCanvas.width, pCanvas.height);
  }
}

function drawLightning(ctx, W, H) {
  const x = randInt(W * 0.2, W * 0.8);
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,180,0.9)';
  ctx.lineWidth = 2;
  ctx.shadowColor = 'rgba(255,255,100,0.8)';
  ctx.shadowBlur = 20;
  ctx.beginPath();
  let lx = x, ly = 0;
  ctx.moveTo(lx, ly);
  while (ly < H * 0.7) {
    lx += randInt(-30, 30);
    ly += randInt(20, 60);
    ctx.lineTo(lx, ly);
  }
  ctx.stroke();
  ctx.restore();
}

// ─── INTERSECTION OBSERVER ───────────────────────────
function observeReveal() {
  const els = document.querySelectorAll('.reveal:not(.visible)');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => obs.observe(el));
}

// ─── INIT APP ─────────────────────────────────────────
function initApp() {
  updateClockAndDate();
  setInterval(updateClockAndDate, 1000);

  loadCity(CITIES[0]);
  buildHourly();
  buildForecast();
  buildAlerts();
  buildNews();
  buildTravel();
  updateOutfits();
  initCompareCities();
  initGlobe();
  initRadar();
  initAIWelcome();
  observeReveal();
  initBgCanvas();
  initParticleCanvas();
  resetParticles();

  // Gauge animation after a tick
  setTimeout(() => {
    document.querySelectorAll('.radial-gauge').forEach(g => {
      const v = g.dataset.value;
      g.style.setProperty('--gauge-width', v + '%');
      g.style.setProperty('--gauge-color', g.dataset.color);
    });
    drawSunArc();
    drawMoon();
    drawWindCompass();
    drawCharts();
  }, 300);

  // Stagger alert badge shimmer
  let alertCount = 3;
  setInterval(() => {
    alertCount = randInt(2, 6);
    $('alert-count').textContent = alertCount;
  }, 8000);
}

// ─── BOOTSTRAP ────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  initBgCanvas();
  initParticleCanvas();
  initLoader();
});
