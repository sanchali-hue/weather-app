/* ═══════════════════════════════════════════════════
   AETHER — Shared JS (v2 — Live Data)
   Data, utilities, UI, AI, voice — all pages
═══════════════════════════════════════════════════ */

'use strict';

// ─── FALLBACK CITY DATA (used when no API key) ───
const CITIES = [
  { city:'New Delhi', country:'India', emoji:'🇮🇳', weather:'clear', temp:29, feels:32, hi:35, lo:24, hum:68, wind:14, windDir:225, uv:7, vis:10, aqi:156, pressure:1013, lat:28.61, lon:77.21, sunrise:'05:27', sunset:'19:18', desc:'clear sky', clouds:5 },
  { city:'Mumbai', country:'India', emoji:'🇮🇳', weather:'rain', temp:26, feels:28, hi:29, lo:23, hum:88, wind:22, windDir:200, uv:5, vis:7, aqi:98, pressure:1007, lat:19.08, lon:72.88, sunrise:'06:02', sunset:'19:19', desc:'moderate rain', clouds:90 },
  { city:'London', country:'UK', emoji:'🇬🇧', weather:'cloudy', temp:14, feels:11, hi:17, lo:10, hum:74, wind:18, windDir:270, uv:3, vis:12, aqi:42, pressure:1018, lat:51.51, lon:-0.13, sunrise:'04:43', sunset:'21:22', desc:'overcast clouds', clouds:95 },
  { city:'Tokyo', country:'Japan', emoji:'🇯🇵', weather:'clear', temp:22, feels:21, hi:25, lo:17, hum:62, wind:10, windDir:180, uv:6, vis:15, aqi:34, pressure:1015, lat:35.68, lon:139.65, sunrise:'04:25', sunset:'19:01', desc:'clear sky', clouds:10 },
  { city:'New York', country:'USA', emoji:'🇺🇸', weather:'cloudy', temp:18, feels:16, hi:21, lo:13, hum:58, wind:20, windDir:300, uv:5, vis:16, aqi:55, pressure:1016, lat:40.71, lon:-74.01, sunrise:'05:25', sunset:'20:30', desc:'broken clouds', clouds:70 },
  { city:'Dubai', country:'UAE', emoji:'🇦🇪', weather:'clear', temp:40, feels:44, hi:43, lo:35, hum:35, wind:12, windDir:90, uv:11, vis:20, aqi:78, pressure:1006, lat:25.20, lon:55.27, sunrise:'05:32', sunset:'19:18', desc:'clear sky', clouds:0 },
  { city:'Sydney', country:'Australia', emoji:'🇦🇺', weather:'clear', temp:20, feels:18, hi:24, lo:16, hum:55, wind:16, windDir:135, uv:7, vis:18, aqi:28, pressure:1020, lat:-33.87, lon:151.21, sunrise:'07:01', sunset:'17:00', desc:'clear sky', clouds:5 },
  { city:'Paris', country:'France', emoji:'🇫🇷', weather:'cloudy', temp:16, feels:14, hi:19, lo:11, hum:70, wind:14, windDir:250, uv:4, vis:14, aqi:48, pressure:1014, lat:48.86, lon:2.35, sunrise:'05:49', sunset:'21:57', desc:'scattered clouds', clouds:55 },
  { city:'Singapore', country:'Singapore', emoji:'🇸🇬', weather:'storm', temp:30, feels:35, hi:32, lo:27, hum:85, wind:25, windDir:160, uv:8, vis:8, aqi:82, pressure:1008, lat:1.35, lon:103.82, sunrise:'07:00', sunset:'19:12', desc:'thunderstorm', clouds:100 },
  { city:'Moscow', country:'Russia', emoji:'🇷🇺', weather:'snow', temp:-2, feels:-7, hi:1, lo:-5, hum:80, wind:18, windDir:10, uv:1, vis:6, aqi:30, pressure:1022, lat:55.76, lon:37.62, sunrise:'03:50', sunset:'21:31', desc:'light snow', clouds:90 },
  { city:'Cairo', country:'Egypt', emoji:'🇪🇬', weather:'clear', temp:33, feels:36, hi:38, lo:27, hum:30, wind:10, windDir:45, uv:9, vis:18, aqi:130, pressure:1009, lat:30.04, lon:31.24, sunrise:'05:15', sunset:'19:10', desc:'clear sky', clouds:0 },
  { city:'Bangkok', country:'Thailand', emoji:'🇹🇭', weather:'rain', temp:32, feels:37, hi:34, lo:29, hum:82, wind:15, windDir:190, uv:7, vis:9, aqi:110, pressure:1006, lat:13.76, lon:100.50, sunrise:'05:57', sunset:'18:43', desc:'heavy rain', clouds:85 },
  { city:'Toronto', country:'Canada', emoji:'🇨🇦', weather:'cloudy', temp:12, feels:9, hi:16, lo:8, hum:65, wind:22, windDir:280, uv:4, vis:14, aqi:25, pressure:1017, lat:43.65, lon:-79.38, sunrise:'05:37', sunset:'21:01', desc:'few clouds', clouds:30 },
  { city:'Cape Town', country:'South Africa', emoji:'🇿🇦', weather:'clear', temp:17, feels:15, hi:21, lo:13, hum:60, wind:28, windDir:330, uv:5, vis:20, aqi:20, pressure:1021, lat:-33.92, lon:18.42, sunrise:'07:53', sunset:'17:43', desc:'clear sky', clouds:0 },
  { city:'Bangalore', country:'India', emoji:'🇮🇳', weather:'cloudy', temp:24, feels:25, hi:28, lo:20, hum:65, wind:10, windDir:200, uv:6, vis:14, aqi:62, pressure:1015, lat:12.97, lon:77.59, sunrise:'06:04', sunset:'18:50', desc:'broken clouds', clouds:60 },
  { city:'Reykjavik', country:'Iceland', emoji:'🇮🇸', weather:'fog', temp:4, feels:0, hi:7, lo:1, hum:85, wind:30, windDir:320, uv:1, vis:4, aqi:8, pressure:1003, lat:64.13, lon:-21.82, sunrise:'03:03', sunset:'24:00', desc:'fog', clouds:100 },
  { city:'Seoul', country:'South Korea', emoji:'🇰🇷', weather:'clear', temp:20, feels:18, hi:24, lo:14, hum:55, wind:12, windDir:170, uv:6, vis:16, aqi:45, pressure:1016, lat:37.57, lon:126.98, sunrise:'05:11', sunset:'19:56', desc:'clear sky', clouds:5 },
  { city:'Istanbul', country:'Turkey', emoji:'🇹🇷', weather:'cloudy', temp:19, feels:17, hi:23, lo:14, hum:68, wind:16, windDir:240, uv:5, vis:13, aqi:55, pressure:1012, lat:41.01, lon:28.95, sunrise:'05:29', sunset:'20:30', desc:'cloudy', clouds:75 },
];

const WEATHER_ICON = { clear:'☀️', cloudy:'⛅', rain:'🌧️', storm:'⛈️', snow:'❄️', fog:'🌫️' };
const WEATHER_NAME = { clear:'Clear Sky', cloudy:'Partly Cloudy', rain:'Heavy Rain', storm:'Thunderstorm', snow:'Snowfall', fog:'Dense Fog' };
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const DAYS_FULL = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

// Load state from localStorage if available
let savedCity = null;
try {
  const saved = localStorage.getItem('aether_city');
  if (saved) savedCity = JSON.parse(saved);
} catch (e) { console.warn('Could not load city from localStorage', e); }

let savedUnit = true;
try {
  const saved = localStorage.getItem('aether_unit_c');
  if (saved !== null) savedUnit = saved === 'true';
} catch (e) { console.warn('Could not load unit from localStorage', e); }

// ─── STATE ───────────────────────────────────────
const State = {
  city:    savedCity || CITIES[0],
  unitC:   savedUnit,
  aiOpen:  false,
  loading: false,
};

// ─── UTILS ───────────────────────────────────────
const $ = id => document.getElementById(id);
const toF = c => Math.round(c * 9/5 + 32);
const tDisp = c => State.unitC ? Math.round(c) : toF(Math.round(c));
const tStr  = c => tDisp(c) + '°';
const rand  = (a, b) => Math.random() * (b - a) + a;
const randInt = (a, b) => Math.floor(rand(a, b));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ─── CLOCK ───────────────────────────────────────
function startClock(timeEl, dateEl) {
  function tick() {
    const n = new Date();
    if (timeEl) timeEl.textContent = n.toLocaleTimeString('en-US', { hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false });
    if (dateEl) dateEl.textContent = n.toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric', year:'numeric' }).toUpperCase();
  }
  tick(); setInterval(tick, 1000);
}

// ─── LOADER ──────────────────────────────────────
function runLoader(cb) {
  const bar = $('loader-bar');
  let p = 0;
  const iv = setInterval(() => {
    p += randInt(8, 20);
    if (bar) bar.style.width = Math.min(p, 88) + '%';
    if (p >= 88) clearInterval(iv);
  }, 80);
  setTimeout(() => {
    if (bar) bar.style.width = '100%';
    setTimeout(() => { const l=$('loader'); if(l) l.classList.add('out'); if(cb) cb(); }, 450);
  }, 1400);
}

// ─── LIVE DATA INDICATOR ─────────────────────────
function setLiveIndicator(isLive) {
  const badge = document.querySelector('.live-badge');
  if (!badge) return;
  badge.innerHTML = isLive
    ? '<span class="live-dot"></span>Live'
    : '<span class="live-dot" style="background:var(--text-muted)"></span>Simulated';
  badge.style.color = isLive ? 'var(--green)' : 'var(--text-muted)';
}

// ─── SEARCH ──────────────────────────────────────
let searchDebounce = null;

function initSearch() {
  const input    = $('search-input');
  const dropdown = $('search-dropdown');
  if (!input || !dropdown) return;

  input.addEventListener('input', () => {
    clearTimeout(searchDebounce);
    const q = input.value.trim();
    if (q.length < 2) { dropdown.classList.remove('show'); return; }
    searchDebounce = setTimeout(async () => {
      try {
        const results = await searchCities(q);
        if (!results.length) { dropdown.classList.remove('show'); return; }
        dropdown.innerHTML = results.map(r => `
          <div class="sug-item" data-city="${r.city}" data-country="${r.country}">
            <div class="sug-left">
              <span class="sug-city">${r.city} ${r.emoji || '🌍'}</span>
              <span class="sug-country">${r.state ? r.state + ', ' : ''}${r.country}</span>
            </div>
          </div>
        `).join('');
        dropdown.classList.add('show');
        dropdown.querySelectorAll('.sug-item').forEach(item => {
          item.addEventListener('click', async () => {
            input.value = ''; dropdown.classList.remove('show');
            await selectCity(item.dataset.city);
          });
        });
      } catch (e) { console.error('Search error:', e); }
    }, 350);
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.search-bar')) dropdown.classList.remove('show');
  });

  // Enter key
  input.addEventListener('keydown', async e => {
    if (e.key === 'Enter') {
      const q = input.value.trim();
      if (q) { dropdown.classList.remove('show'); input.value = ''; await selectCity(q); }
    }
  });
}

// ─── CITY SELECTION (LIVE) ───────────────────────
async function selectCity(cityName) {
  showCityLoading(true);
  await loadLiveCity(cityName,
    (data) => {
      showCityLoading(false);
      setLiveIndicator(data._live || false);
      try { localStorage.setItem('aether_city', JSON.stringify(data)); } catch (e) {}
      if (window.onCityChange) window.onCityChange(data);
    },
    (err) => {
      showCityLoading(false);
      showError(err.message === 'CITY_NOT_FOUND' ? `City "${cityName}" not found.` : 'Failed to load weather data.');
    }
  );
}

function showCityLoading(show) {
  State.loading = show;
  // Show a small loading toast
  let toast = $('loading-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'loading-toast';
    toast.style.cssText = 'position:fixed;top:70px;left:50%;transform:translateX(-50%);background:var(--surface-2);border:1px solid var(--border-hover);border-radius:var(--r-md);padding:10px 20px;font-size:0.82rem;color:var(--text-secondary);z-index:9000;transition:all 0.25s;display:flex;align-items:center;gap:8px;';
    toast.innerHTML = '<div style="width:12px;height:12px;border:2px solid var(--gold);border-top-color:transparent;border-radius:50%;animation:spin 0.8s linear infinite"></div> Fetching live weather…';
    document.body.appendChild(toast);
    const style = document.createElement('style');
    style.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
    document.head.appendChild(style);
  }
  toast.style.opacity = show ? '1' : '0';
  toast.style.pointerEvents = show ? 'none' : 'none';
}

function showError(msg) {
  let toast = $('error-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'error-toast';
    toast.style.cssText = 'position:fixed;top:70px;left:50%;transform:translateX(-50%);background:rgba(212,88,74,0.12);border:1px solid rgba(212,88,74,0.35);border-radius:var(--r-md);padding:10px 20px;font-size:0.82rem;color:var(--red);z-index:9000;';
    document.body.appendChild(toast);
  }
  toast.textContent = '⚠️ ' + msg;
  toast.style.opacity = '1';
  setTimeout(() => { toast.style.opacity = '0'; }, 4000);
}

// ─── UNITS ───────────────────────────────────────
function initUnits() {
  const cBtn = $('unit-c'), fBtn = $('unit-f');
  if (!cBtn || !fBtn) return;
  
  if (State.unitC) {
    cBtn.classList.add('active');
    fBtn.classList.remove('active');
  } else {
    fBtn.classList.add('active');
    cBtn.classList.remove('active');
  }

  cBtn.addEventListener('click', () => {
    State.unitC=true;
    cBtn.classList.add('active');
    fBtn.classList.remove('active');
    try { localStorage.setItem('aether_unit_c', 'true'); } catch(e){}
    if(window.onUnitChange) window.onUnitChange();
  });
  fBtn.addEventListener('click', () => {
    State.unitC=false;
    fBtn.classList.add('active');
    cBtn.classList.remove('active');
    try { localStorage.setItem('aether_unit_c', 'false'); } catch(e){}
    if(window.onUnitChange) window.onUnitChange();
  });
}

// ─── GEOLOCATION BUTTON ──────────────────────────
function initGeoBtn() {
  const btn = $('geo-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    btn.style.opacity = '0.5';
    loadCurrentLocation(
      (data) => {
        btn.style.opacity='1';
        setLiveIndicator(true);
        try { localStorage.setItem('aether_city', JSON.stringify(data)); } catch (e) {}
        if(window.onCityChange) window.onCityChange(data);
      },
      (err) => { btn.style.opacity='1'; showError('Could not get your location.'); }
    );
  });
}

// ─── REVEAL ──────────────────────────────────────
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); obs.unobserve(e.target); } });
  }, { threshold: 0.06, rootMargin:'0px 0px -20px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// ─── NAV ACTIVE ──────────────────────────────────
function setNavActive() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href') || '';
    a.classList.toggle('active', page === href || (page === '' && href === 'index.html') || (page === 'index.html' && href === 'index.html'));
  });
}

// ─── AI ASSISTANT (Gemini-powered) ───────────────
let aiHistory = []; // store conversation for context

function extractCityFromQuery(text) {
  const textClean = text.toLowerCase().trim();
  
  // 1. Matches: "... in/of/for/at [city]"
  const matchIn = textClean.match(/\b(?:in|of|for|at)\b\s+([a-z\s]+?)(?:\?|\.|$)/);
  if (matchIn && matchIn[1]) {
    const city = matchIn[1].trim();
    if (city.length > 2) return city;
  }
  
  // 2. Matches: "[city] weather", "[city] temp"
  const matchWeather = textClean.match(/([a-z\s]+?)\s+(?:weather|forecast|temp|temperature|aqi|wind|humidity|rain|snow)/);
  if (matchWeather && matchWeather[1]) {
    const city = matchWeather[1].trim();
    if (city.length > 2) return city;
  }

  // 3. Check if the message is just a city name or starts/ends with a known city from our list
  for (const c of CITIES) {
    if (textClean.includes(c.city.toLowerCase())) {
      return c.city;
    }
  }

  return null;
}

function initAI() {
  const panel   = $('ai-panel');
  const togBtn  = $('ai-toggle-btn');
  const closeBtn= $('ai-close');
  const msgs    = $('ai-msgs');
  const input   = $('ai-input');
  const sendBtn = $('ai-send-btn');
  if (!panel || !togBtn) return;

  let welcomeSent = false;
  function sendWelcomeMessage() {
    const hasKey = CONFIG?.GEMINI_KEY && CONFIG.GEMINI_KEY !== 'YOUR_GEMINI_API_KEY';
    const tempDisp = tStr(State.city.temp) + (State.unitC ? 'C' : 'F');
    addMsg(
      hasKey
        ? `Hello! I'm AETHER, your AI weather assistant powered by Gemini. I have live weather data for **${State.city.city}** — ${WEATHER_ICON[State.city.weather]} **${tempDisp}**, ${State.city.desc || WEATHER_NAME[State.city.weather]}. Ask me anything!`
        : `Hello! I'm AETHER. Showing weather for **${State.city.city}**: ${WEATHER_ICON[State.city.weather]} ${tempDisp}. Add your Gemini API key in config.js for full AI conversations!`
      , 'bot');
  }

  togBtn.addEventListener('click', () => {
    State.aiOpen=!State.aiOpen;
    panel.classList.toggle('open',State.aiOpen);
    if (State.aiOpen && !welcomeSent) {
      sendWelcomeMessage();
      welcomeSent = true;
    }
  });
  if (closeBtn) closeBtn.addEventListener('click', () => { State.aiOpen=false; panel.classList.remove('open'); });

  document.querySelectorAll('.ai-sug').forEach(btn => {
    btn.addEventListener('click', () => {
      State.aiOpen=true; panel.classList.add('open');
      if (!welcomeSent) {
        sendWelcomeMessage();
        welcomeSent = true;
      }
      sendMsg(btn.dataset.q);
    });
  });

  if (sendBtn) sendBtn.addEventListener('click', () => sendMsg(input?.value));
  if (input)   input.addEventListener('keydown', e => { if(e.key==='Enter') sendMsg(input.value); });

  async function sendMsg(text) {
    if (!text?.trim()) return;
    const userText = text.trim();
    if (input) input.value = '';
    addMsg(userText, 'user');
    const typing = addTyping();
    
    // Check if user is asking about a different city
    const targetCity = extractCityFromQuery(userText);
    if (targetCity && targetCity.toLowerCase() !== State.city.city.toLowerCase()) {
      try {
        const successData = await loadLiveCity(targetCity);
        if (successData) {
          setLiveIndicator(successData._live || false);
          if (window.onCityChange) window.onCityChange(successData);
          
          const reply = await callGemini(userText, successData);
          typing.remove();
          addMsg(reply, 'bot');
          aiHistory.push({ user: userText, bot: reply });
          return;
        }
      } catch (err) {
        console.error('AI city switch failed:', err);
      }
    }
    
    try {
      const reply = await callGemini(userText, State.city);
      typing.remove();
      addMsg(reply, 'bot');
      aiHistory.push({ user: userText, bot: reply });
    } catch(e) {
      typing.remove();
      addMsg('Something went wrong. Please try again.', 'bot');
    }
  }

  function addMsg(text, role) {
    if (!msgs) return;
    const d = document.createElement('div');
    d.className = `ai-msg ${role}`;
    d.innerHTML = `<div class="ai-msg-bub">${text.replace(/\n/g,'<br>').replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\*(.*?)\*/g,'<em>$1</em>')}</div>`;
    msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
  }
  function addTyping() {
    if (!msgs) return { remove(){} };
    const d = document.createElement('div');
    d.className = 'ai-msg bot';
    d.innerHTML = `<div class="ai-msg-bub typing-dots"><span></span><span></span><span></span></div>`;
    msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
    return d;
  }


}

// ─── VOICE ───────────────────────────────────────
function initVoice() {
  const overlay  = $('voice-overlay');
  const closeBtn = $('voice-close-btn');
  const micBtns  = document.querySelectorAll('.mic-btn');
  const status   = $('voice-status');
  const hint     = $('voice-hint');
  if (!overlay) return;
  micBtns.forEach(b => b.addEventListener('click', openVoice));
  if (closeBtn) closeBtn.addEventListener('click', () => overlay.classList.add('hidden'));

  function openVoice() {
    overlay.classList.remove('hidden');
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { if(status) status.textContent='Not supported'; if(hint) hint.textContent='Use Chrome or Edge for voice features.'; return; }
    const rec = new SR(); rec.lang='en-US'; rec.interimResults=true;
    if (status) status.textContent='Listening…';
    if (hint) hint.textContent='Say a city name or ask a question';
    rec.onresult = async e => {
      const t = Array.from(e.results).map(r=>r[0].transcript).join('').trim();
      if (hint) hint.textContent = t;
      if (e.results[0].isFinal) {
        overlay.classList.add('hidden');
        
        const textClean = t.toLowerCase();
        const isQuestion = /(?:will|how|what|is|why|when|can|should|rain|snow|temp|weather|aqi|outfit|wear|dress)/.test(textClean);
        
        if (!isQuestion) {
          try {
            const results = await searchCities(t);
            if (results && results.length > 0) {
              await selectCity(results[0].city);
              return;
            }
          } catch (err) {
            console.error('Voice city search failed:', err);
          }
        }
        
        const panel = $('ai-panel');
        const input = $('ai-input');
        if (panel) { State.aiOpen = true; panel.classList.add('open'); }
        if (input) { input.value = t; $('ai-send-btn')?.click(); }
      }
    };
    rec.onerror = () => { if(status) status.textContent='Error. Try again.'; };
    rec.start();
  }
}

// ─── PARTICLES ───────────────────────────────────
function initParticles(weather) {
  const canvas = $('particles'); if(!canvas) return;
  const resize = () => { canvas.width=innerWidth; canvas.height=innerHeight; };
  resize(); addEventListener('resize', resize);
  const ctx = canvas.getContext('2d');
  const parts = [];

  if (weather==='rain'||weather==='storm') {
    for(let i=0;i<120;i++) parts.push({x:rand(0,canvas.width),y:rand(0,canvas.height),len:rand(10,22),spd:rand(9,15),a:rand(0.08,0.25)});
  } else if (weather==='snow') {
    for(let i=0;i<80;i++) parts.push({x:rand(0,canvas.width),y:rand(0,canvas.height),r:rand(1,3.5),spd:rand(0.4,1.2),drift:rand(-0.3,0.3),a:rand(0.2,0.5)});
  } else {
    for(let i=0;i<28;i++) parts.push({x:rand(0,canvas.width),y:rand(0,canvas.height),r:rand(0.8,2),vx:rand(-0.15,0.15),vy:rand(-0.15,0.15),a:rand(0.015,0.055)});
  }

  (function draw(){
    requestAnimationFrame(draw);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    parts.forEach(p=>{
      if(weather==='rain'||weather==='storm'){
        p.y+=p.spd; p.x+=p.spd*0.15;
        if(p.y>canvas.height){p.y=-20;p.x=rand(0,canvas.width);}
        ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(p.x+p.len*0.15,p.y+p.len);
        ctx.strokeStyle=`rgba(180,220,255,${p.a})`; ctx.lineWidth=1; ctx.stroke();
      } else if(weather==='snow'){
        p.y+=p.spd; p.x+=p.drift+Math.sin(p.y/120)*0.2;
        if(p.y>canvas.height){p.y=-5;p.x=rand(0,canvas.width);}
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fillStyle=`rgba(220,235,255,${p.a})`; ctx.fill();
      } else {
        p.x+=p.vx; p.y+=p.vy;
        if(p.x<0)p.x=canvas.width; if(p.x>canvas.width)p.x=0;
        if(p.y<0)p.y=canvas.height; if(p.y>canvas.height)p.y=0;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fillStyle=`rgba(242,237,228,${p.a})`; ctx.fill();
      }
    });
    if(weather==='storm'&&Math.random()<0.002){
      ctx.save(); const lx=rand(canvas.width*0.1,canvas.width*0.9);
      ctx.strokeStyle='rgba(255,255,200,0.85)'; ctx.lineWidth=1.5; ctx.shadowColor='rgba(255,255,150,0.6)'; ctx.shadowBlur=14;
      ctx.beginPath(); ctx.moveTo(lx,0); let cx2=lx,cy2=0;
      while(cy2<canvas.height*0.6){cx2+=randInt(-30,30);cy2+=randInt(15,50);ctx.lineTo(cx2,cy2);}
      ctx.stroke(); ctx.restore();
    }
  })();
}

// ─── CHART HELPERS ───────────────────────────────
function drawLineChart(canvas, datasets, xLabels) {
  if(!canvas) return;
  const dpr=devicePixelRatio||1, W=canvas.offsetWidth||400, H=canvas.height/dpr||160;
  canvas.width=W*dpr; canvas.height=H*dpr;
  const ctx=canvas.getContext('2d'); ctx.scale(dpr,dpr);
  const p={l:44,r:16,t:14,b:28}, iW=W-p.l-p.r, iH=H-p.t-p.b;
  ctx.clearRect(0,0,W,H);
  const allV=datasets.flatMap(d=>d.data), minV=Math.min(...allV)*0.9, maxV=Math.max(...allV)*1.1;
  for(let i=0;i<=4;i++){
    const y=p.t+(i/4)*iH;
    ctx.beginPath(); ctx.moveTo(p.l,y); ctx.lineTo(p.l+iW,y);
    ctx.strokeStyle='rgba(255,255,255,0.04)'; ctx.lineWidth=1; ctx.stroke();
    ctx.fillStyle='rgba(154,148,140,0.6)'; ctx.font=`10px DM Sans,sans-serif`; ctx.textAlign='right';
    ctx.fillText(Math.round(maxV-(i/4)*(maxV-minV)), p.l-5, y+4);
  }
  xLabels.forEach((l,i)=>{ const x=p.l+(i/(xLabels.length-1))*iW; ctx.fillStyle='rgba(154,148,140,0.6)'; ctx.font='10px DM Sans,sans-serif'; ctx.textAlign='center'; ctx.fillText(l,x,H-6); });
  datasets.forEach(ds=>{
    const pts=ds.data.map((v,i)=>({x:p.l+(i/(ds.data.length-1))*iW,y:p.t+(1-(v-minV)/(maxV-minV))*iH}));
    const fg=ctx.createLinearGradient(0,p.t,0,p.t+iH); fg.addColorStop(0,(ds.color||'#E8C547')+'28'); fg.addColorStop(1,'rgba(0,0,0,0)');
    ctx.beginPath(); ctx.moveTo(pts[0].x,p.t+iH); ctx.lineTo(pts[0].x,pts[0].y);
    for(let i=1;i<pts.length;i++){const pp=pts[i-1],np=pts[i]; ctx.bezierCurveTo(pp.x+(np.x-pp.x)/2,pp.y,np.x-(np.x-pp.x)/2,np.y,np.x,np.y);}
    ctx.lineTo(pts[pts.length-1].x,p.t+iH); ctx.closePath(); ctx.fillStyle=fg; ctx.fill();
    ctx.beginPath(); ctx.moveTo(pts[0].x,pts[0].y);
    for(let i=1;i<pts.length;i++){const pp=pts[i-1],np=pts[i]; ctx.bezierCurveTo(pp.x+(np.x-pp.x)/2,pp.y,np.x-(np.x-pp.x)/2,np.y,np.x,np.y);}
    ctx.strokeStyle=ds.color||'#E8C547'; ctx.lineWidth=2; ctx.shadowColor=(ds.color||'#E8C547')+'50'; ctx.shadowBlur=5; ctx.stroke(); ctx.shadowBlur=0;
    pts.forEach(pt=>{ctx.beginPath();ctx.arc(pt.x,pt.y,3,0,Math.PI*2);ctx.fillStyle=ds.color||'#E8C547';ctx.fill();});
  });
}

function drawBarChart(canvas, labels, values, colors) {
  if(!canvas) return;
  const dpr=devicePixelRatio||1, W=canvas.offsetWidth||400, H=canvas.height/dpr||160;
  canvas.width=W*dpr; canvas.height=H*dpr;
  const ctx=canvas.getContext('2d'); ctx.scale(dpr,dpr);
  const p={l:44,r:16,t:14,b:28}, iW=W-p.l-p.r, iH=H-p.t-p.b;
  ctx.clearRect(0,0,W,H);
  const maxV=Math.max(...values)*1.1, bW=(iW/values.length)*0.55, gap=iW/values.length;
  for(let i=0;i<=4;i++){const y=p.t+(i/4)*iH; ctx.beginPath();ctx.moveTo(p.l,y);ctx.lineTo(p.l+iW,y); ctx.strokeStyle='rgba(255,255,255,0.04)';ctx.lineWidth=1;ctx.stroke(); ctx.fillStyle='rgba(154,148,140,0.6)';ctx.font='10px DM Sans,sans-serif';ctx.textAlign='right'; ctx.fillText(Math.round(maxV-(i/4)*maxV),p.l-5,y+4);}
  values.forEach((v,i)=>{
    const x=p.l+gap*i+gap/2-bW/2, bH=(v/maxV)*iH, y=p.t+iH-bH, col=colors[i%colors.length];
    const g=ctx.createLinearGradient(0,y,0,y+bH); g.addColorStop(0,col); g.addColorStop(1,col+'30');
    ctx.beginPath(); if(ctx.roundRect) ctx.roundRect(x,y,bW,bH,3); else ctx.rect(x,y,bW,bH);
    ctx.fillStyle=g; ctx.shadowColor=col+'40'; ctx.shadowBlur=6; ctx.fill(); ctx.shadowBlur=0;
    ctx.fillStyle='rgba(154,148,140,0.6)'; ctx.font='10px DM Sans,sans-serif'; ctx.textAlign='center';
    ctx.fillText(labels[i],p.l+gap*i+gap/2,H-6);
  });
}
