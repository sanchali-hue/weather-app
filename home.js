'use strict';
// Home page JS

const HOUR_ICONS = ['☀️','🌤️','⛅','🌦️','🌧️','⛈️','❄️','🌫️'];
const WEATHER_SEQ = { clear:0, cloudy:2, rain:4, storm:5, snow:6, fog:7 };

function render() {
  const cd = State.city;
  document.body.setAttribute('data-weather', cd.weather);

  // Hero
  const t = tDisp(cd.temp);
  $('hero-temp').textContent = t;
  $('hero-unit').textContent = State.unitC ? '°C' : '°F';
  $('hero-bg-text').textContent = t + '°';
  $('hero-city').textContent = cd.city;
  $('hero-country').textContent = cd.country;
  $('hero-loc-icon').textContent = cd.emoji;
  $('hero-icon').textContent = WEATHER_ICON[cd.weather];
  $('hero-cond').textContent = WEATHER_NAME[cd.weather];
  $('hero-feels').textContent = tStr(cd.feels);
  $('hero-hi').textContent = tStr(cd.hi);
  $('hero-lo').textContent = tStr(cd.lo);
  $('hilo-hi').textContent = tStr(cd.hi);
  $('hilo-lo').textContent = tStr(cd.lo);

  // Stats
  $('stat-hum').textContent = cd.hum + '%';
  $('stat-wind').textContent = cd.wind + ' km/h';
  const uvL = cd.uv <= 2 ? 'Low' : cd.uv <= 5 ? 'Moderate' : cd.uv <= 7 ? 'High' : 'Extreme';
  $('stat-uv').textContent = `${cd.uv} — ${uvL}`;
  $('stat-vis').textContent = cd.vis + ' km';
  const aqiL = cd.aqi < 50 ? 'Good' : cd.aqi < 100 ? 'Moderate' : cd.aqi < 150 ? 'Unhealthy for Some' : 'Unhealthy';
  $('stat-aqi').textContent = `${cd.aqi} — ${aqiL}`;
  $('stat-pres').textContent = cd.pressure + ' hPa';

  buildHourly();
  initReveal();
}

function buildHourly() {
  const cd = State.city;
  const track = $('hourly-track');
  track.innerHTML = '';
  const baseT = cd.temp;
  const iBase = WEATHER_SEQ[cd.weather] || 0;
  const now = new Date();
  const temps = [];

  for (let i = 0; i < 24; i++) {
    const h = new Date(now.getTime() + i * 3600000);
    const t = baseT + Math.sin(i / 3.5) * 3.5 + (Math.random() - 0.5) * 2;
    const rt = Math.round(t);
    temps.push(tDisp(rt));
    const rain = cd.weather === 'rain' ? randInt(45,90) : cd.weather === 'storm' ? randInt(70,100) : randInt(2,25);
    const timeStr = i === 0 ? 'Now' : h.toLocaleTimeString('en-US',{hour:'numeric',hour12:true});
    const iconIdx = (iBase + Math.floor(i / 6)) % HOUR_ICONS.length;

    const card = document.createElement('div');
    card.className = 'h-card' + (i === 0 ? ' now' : '');
    card.innerHTML = `
      <div class="h-time">${timeStr}</div>
      <div class="h-icon">${HOUR_ICONS[iconIdx]}</div>
      <div class="h-temp">${tDisp(rt)}°</div>
      <div class="h-rain">${rain}% 💧</div>
    `;
    track.appendChild(card);
  }

  // Curve
  const canvas = $('curve-canvas');
  if (canvas) {
    requestAnimationFrame(() => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = (canvas.offsetWidth || 800) * dpr;
      canvas.height = 60 * dpr;
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      const W = canvas.offsetWidth || 800, H = 60;
      ctx.clearRect(0,0,W,H);
      const min = Math.min(...temps)-2, max = Math.max(...temps)+2;
      const xS = W / (temps.length-1);
      const pts = temps.map((v,i) => ({ x:i*xS, y:H-((v-min)/(max-min))*(H-16)-8 }));

      const g = ctx.createLinearGradient(0,0,0,H);
      g.addColorStop(0,'rgba(232,197,71,0.18)'); g.addColorStop(1,'rgba(0,0,0,0)');
      ctx.beginPath();
      ctx.moveTo(pts[0].x, H); ctx.lineTo(pts[0].x, pts[0].y);
      for (let i=1;i<pts.length;i++) {
        const p=pts[i-1],n=pts[i];
        ctx.bezierCurveTo(p.x+xS/2,p.y,n.x-xS/2,n.y,n.x,n.y);
      }
      ctx.lineTo(pts[pts.length-1].x,H); ctx.closePath();
      ctx.fillStyle=g; ctx.fill();

      ctx.beginPath(); ctx.moveTo(pts[0].x,pts[0].y);
      for (let i=1;i<pts.length;i++) {
        const p=pts[i-1],n=pts[i];
        ctx.bezierCurveTo(p.x+xS/2,p.y,n.x-xS/2,n.y,n.x,n.y);
      }
      ctx.strokeStyle='rgba(232,197,71,0.7)'; ctx.lineWidth=1.5;
      ctx.shadowColor='rgba(232,197,71,0.3)'; ctx.shadowBlur=6;
      ctx.stroke(); ctx.shadowBlur=0;
    });
  }
}

window.onCityChange = render;
window.onUnitChange = render;

window.addEventListener('DOMContentLoaded', () => {
  runLoader(async () => {
    initSearch(); initUnits(); setNavActive(); initGeoBtn();
    startClock($('hero-time'), $('hero-date'));
    initAI(); initVoice();
    // Load live weather for default city
    await loadLiveCity(State.city?.city || CONFIG.DEFAULT_CITY || 'New Delhi',
      (data) => { setLiveIndicator(data._live || false); render(); },
      () => { render(); } // fallback to mock data
    );
    initParticles(State.city.weather);
  });
});
