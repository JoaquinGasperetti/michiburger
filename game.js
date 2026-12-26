(() => {
  'use strict';

  const SAVE_KEY = 'michiburger_gpgp_v1';

  const SKINS = [
    { id: 'naranjita', name: 'Naranjita', body: '#F4A261', belly: '#FFE8D2', earInner: '#FFB5C2', stripe: '#D97736', cheek: '#FF85A1', eyes: '#472C1E', accent: '#FF6B6B', pattern: 'tabby' },
    { id: 'crema',     name: 'Siamés',    body: '#F7E7CE', belly: '#FFF8ED', earInner: '#D9A69F', stripe: '#7A523B', cheek: '#FFA3B5', eyes: '#4EA8DE', accent: '#8ECAE6', pattern: 'siamese' },
    { id: 'gris',      name: 'Grisecito', body: '#A5B4C2', belly: '#E8EEF2', earInner: '#FFB5C2', stripe: '#6F8091', cheek: '#FF9BB2', eyes: '#472C1E', accent: '#68C3A3', pattern: 'tabby' },
    { id: 'vaquita',   name: 'Vaquita',   body: '#FFFFFF', belly: '#FFFFFF', earInner: '#FFB5C2', stripe: '#3D312C', cheek: '#FF9BB2', eyes: '#472C1E', accent: '#FF5C8A', pattern: 'cow' },
    { id: 'calico',    name: 'Calicó',    body: '#FFF9F0', belly: '#FFFFFF', earInner: '#FFB5C2', stripe: '#F4A261', stripe2: '#4B3A32', cheek: '#FF9BB2', eyes: '#472C1E', accent: '#FFD166', pattern: 'calico' },
    { id: 'sombra',    name: 'Sombra',    body: '#4A4047', belly: '#695C66', earInner: '#E59BB0', stripe: '#332B31', cheek: '#FF85A1', eyes: '#FFD166', accent: '#FF85A1', pattern: 'solid' }
  ];

  const RANDOM_CAT_NAMES = ['Bigotes', 'Miso', 'Mochi', 'Milanesa', 'Tofu', 'Churro', 'Nube', 'Panchito', 'Galletita', 'Sushi', 'Canela', 'Waffle', 'Pudín', 'Sésamo'];
  const RANDOM_SHOP_NAMES = ['MichiBurger', 'Patita Grill', 'Ronroneo Diner', 'La Michi-Doble', 'Bigote’s', 'Mishi Burgas', 'Cheddar & Miaus'];
  const CUSTOMER_NAMES = ['Don Pelusa', 'Lola', 'Milo', 'Chanchi', 'Biscocho', 'Nina', 'Garfieldito', 'Luna', 'Simón', 'Bambi', 'Pipa', 'Oreo', 'Tito', 'Kira'];

  /* Ingredientes de la estación de armado */
  const INGREDIENTS = [
    { id: 'pan_base', name: 'Pan base',  ico: '🥯', unlockCost: 0,  sound: 'plop' },
    { id: 'carne',    name: 'Carne',     ico: '🥩', unlockCost: 0,  sound: 'sizzle' },
    { id: 'queso',    name: 'Queso',     ico: '🧀', unlockCost: 0,  sound: 'plop' },
    { id: 'lechuga',  name: 'Lechuga',   ico: '🥬', unlockCost: 0,  sound: 'crunch' },
    { id: 'tomate',   name: 'Tomate',    ico: '🍅', unlockCost: 0,  sound: 'squish' },
    { id: 'ketchup',  name: 'Kétchup',   ico: '❤️', unlockCost: 0,  sound: 'squirt' },
    { id: 'bacon',    name: 'Bacon',     ico: '🥓', unlockCost: 60, sound: 'sizzle' },
    { id: 'pan_tapa', name: 'Pan tapa',  ico: '🍞', unlockCost: 0,  sound: 'thump' }
  ];

  const EXTRA_INGREDIENTS = [
    { id: 'atun',     name: 'Atún',      ico: '🐟', unlockCost: 110, sound: 'squish' },
    { id: 'pepinillo',name: 'Pepinillo', ico: '🥒', unlockCost: 85,  sound: 'crunch' },
    { id: 'mayo',     name: 'Mayo',      ico: '🤍', unlockCost: 70,  sound: 'squirt' },
    { id: 'mostaza',  name: 'Mostaza',   ico: '🟡', unlockCost: 65,  sound: 'squirt' }
  ];

  const ALL_ING = [...INGREDIENTS.slice(0, 6), INGREDIENTS[6], ...EXTRA_INGREDIENTS, INGREDIENTS[7]];

  const SHOP_ITEMS = [
    { id: 'ing_bacon',     name: 'Bacon Crocante', ico: '🥓', desc: 'Desbloquea bacon y pedidos con más propina.', cost: 60,  kind: 'ing', ing: 'bacon' },
    { id: 'ing_pepinillo', name: 'Pepinillos',     ico: '🥒', desc: 'Agrega pepinillos crocantes al menú.',        cost: 85,  kind: 'ing', ing: 'pepinillo' },
    { id: 'ing_mayo',      name: 'Mayo Casera',    ico: '🤍', desc: 'Desbloquea la salsa de mayo cremosa.',         cost: 70,  kind: 'ing', ing: 'mayo' },
    { id: 'ing_mostaza',   name: 'Mostaza Miel',   ico: '🟡', desc: 'Toque doradito y dulce para tus burgas.',      cost: 65,  kind: 'ing', ing: 'mostaza' },
    { id: 'ing_atun',      name: 'Atún Gourmet',   ico: '🐟', desc: '¡El favorito de los michis! Paga mucho más.',  cost: 110, kind: 'ing', ing: 'atun' },
    { id: 'tip_jar',       name: 'Frasco Cute',    ico: '🫙', desc: '+40% propinas en pedidos perfectos.',          cost: 90,  kind: 'upg' },
    { id: 'theme_matcha',  name: 'Tema Matcha',    ico: '🍵', desc: 'Paredes verdes pastel relajantes.',            cost: 80,  kind: 'theme', theme: 'matcha' },
    { id: 'theme_sakura',  name: 'Tema Sakura',    ico: '🌸', desc: 'Local rosa cerezo súper tierno.',              cost: 120, kind: 'theme', theme: 'sakura' },
    { id: 'theme_diner',   name: 'Tema Diner',     ico: '🍒', desc: 'Estilo clásico retro celeste y rojo.',         cost: 140, kind: 'theme', theme: 'diner' }
  ];

  /* Plantillas de pedidos estilo Gran Pizza, Buena Pizza */
  const ORDER_TEMPLATES = [
    {
      text: '¡Miau! Dame una clásica con carne, queso y kétchup, porfa.',
      req: ['carne', 'queso', 'ketchup'],
      pay: 22
    },
    {
      text: 'Hoy vengo fresco: solo lechuga y tomate entre los panes.',
      req: ['lechuga', 'tomate'],
      pay: 18
    },
    {
      text: 'Una cheeseburger simple: carne y queso, ¡nada verde!',
      req: ['carne', 'queso'],
      pay: 20
    },
    {
      text: '¡Tengo un hambre voraz! Carne, queso, lechuga, tomate y kétchup.',
      req: ['carne', 'queso', 'lechuga', 'tomate', 'ketchup'],
      pay: 30
    },
    {
      text: 'Algo liviano: solo carne con kétchup, sin queso por favor.',
      req: ['carne', 'ketchup'],
      pay: 19
    },
    {
      text: '¡Doble mimo! Carne, doble queso... digo, queso, tomate y lechuga.',
      req: ['carne', 'queso', 'tomate', 'lechuga'],
      pay: 27
    },
    {
      text: 'Soy un michi crocante: carne, queso y bacon. ¡Bien rico!',
      req: ['carne', 'queso', 'bacon'],
      pay: 34, needs: ['bacon']
    },
    {
      text: 'Quiero la clásica pero con bacon y kétchup encima.',
      req: ['carne', 'queso', 'bacon', 'ketchup'],
      pay: 38, needs: ['bacon']
    },
    {
      text: 'Dame una de atún con lechuga y tomate, ¡me vuelve loco el atún!',
      req: ['atun', 'lechuga', 'tomate'],
      pay: 42, needs: ['atun']
    },
    {
      text: '¡Un lujo felino! Atún, queso y mayo. Ronroneo garantizado.',
      req: ['atun', 'queso', 'mayo'],
      pay: 46, needs: ['atun', 'mayo']
    },
    {
      text: 'Carne, queso, pepinillo y kétchup. Como en las pelis.',
      req: ['carne', 'queso', 'pepinillo', 'ketchup'],
      pay: 35, needs: ['pepinillo']
    },
    {
      text: 'Me gusta cremosito: carne, lechuga, tomate y mayo.',
      req: ['carne', 'lechuga', 'tomate', 'mayo'],
      pay: 34, needs: ['mayo']
    },
    {
      text: '¡Dame un sol en pan! Carne, queso y mostaza, porfa.',
      req: ['carne', 'queso', 'mostaza'],
      pay: 32, needs: ['mostaza']
    },
    {
      text: '¡Hoy celebro mi cumple! Dame todo lo clásico: carne, queso, lechuga, tomate y kétchup.',
      req: ['carne', 'queso', 'lechuga', 'tomate', 'ketchup'],
      pay: 32
    },
    {
      text: 'Solo una de tomate y queso, estilo napolitano felino.',
      req: ['tomate', 'queso'],
      pay: 21
    },
    {
      text: '¿Tenés algo súper sencillo? Carne sola en su pancito, gracias.',
      req: ['carne'],
      pay: 16
    },
    {
      text: 'Quiero bacon, lechuga y tomate. ¡Una BLT de michi!',
      req: ['bacon', 'lechuga', 'tomate'],
      pay: 34, needs: ['bacon']
    }
  ];

  /* ==================== ESTADO ==================== */
  function defaultState() {
    return {
      onboarded: false,
      catName: 'Bigotes',
      shopName: 'MichiBurger',
      skin: 'naranjita',
      theme: 'clasico',
      unlockedThemes: ['clasico'],
      unlockedIngs: ['pan_base', 'carne', 'queso', 'lechuga', 'tomate', 'ketchup', 'pan_tapa'],
      upgrades: [],
      coins: 40,
      day: 1,
      ordersPerDay: 4,
      soundOn: true
    };
  }

  let state = defaultState();
  let dayState = {
    served: 0,
    perfect: 0,
    sales: 0,
    tips: 0,
    currentOrder: null,
    hintShown: false,
    phase: 'closed', // 'opening' | 'serving' | 'reacted' | 'closing' | 'closed'
    stack: []
  };

  let audioCtx = null;

  /* ==================== MEJORAS: CONFETTI, RACHA Y ATAJOS ==================== */
  let perfectStreak = 0;

  function burstConfetti(cx = window.innerWidth / 2, cy = window.innerHeight * 0.42, count = 24) {
    const colors = ['#FF7FA0', '#FFD166', '#7BD8B9', '#8ECAE6', '#FF9F68', '#FFF'];
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'confetti-piece';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const dist = 60 + Math.random() * 110;
      p.style.left = cx + 'px';
      p.style.top = cy + 'px';
      p.style.background = colors[i % colors.length];
      p.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      p.style.setProperty('--dx', Math.round(Math.cos(angle) * dist) + 'px');
      p.style.setProperty('--dy', Math.round(Math.sin(angle) * dist + 70) + 'px');
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 980);
    }
  }

  function updateStreakUI() {
    const badge = document.getElementById('streakBadge');
    if (!badge) return;
    if (perfectStreak >= 2) {
      badge.textContent = `🔥 Racha x${perfectStreak}`;
      badge.classList.add('show');
    } else {
      badge.classList.remove('show');
    }
  }

  // Atajos de teclado útiles en PC (Enter/Espacio para servir o avanzar, Z para deshacer)
  window.addEventListener('keydown', (e) => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    const inPrep = document.getElementById('viewsWrap').classList.contains('in-prep');
    if (e.key.toLowerCase() === 'z' && inPrep) {
      document.getElementById('btnUndo').click();
    } else if (e.key === 'Enter' && inPrep) {
      document.getElementById('btnServe').click();
    }
  });


  /* ==================== AUDIO SINTETIZADO ==================== */
  function ac() {
    if (!state.soundOn) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }
  function tone(f, d, type = 'sine', v = 0.08, slide = 0) {
    const ctx = ac(); if (!ctx) return;
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, f + slide), t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + d + 0.02);
  }
  function noise(d = 0.14, freq = 1400, v = 0.05) {
    const ctx = ac(); if (!ctx) return;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * d), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(); src.buffer = buf;
    const flt = ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.value = freq;
    const g = ctx.createGain(); g.gain.setValueAtTime(v, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + d);
    src.connect(flt); flt.connect(g); g.connect(ctx.destination); src.start();
  }

  function playIngSound(kind) {
    if (kind === 'sizzle') { noise(0.18, 2200, 0.07); tone(220, 0.08, 'triangle', 0.06, -40); }
    else if (kind === 'crunch') { noise(0.09, 3200, 0.06); tone(380, 0.05, 'triangle', 0.05, 80); }
    else if (kind === 'squirt') { tone(360, 0.11, 'sine', 0.07, -180); }
    else if (kind === 'thump') { tone(180, 0.12, 'triangle', 0.11, -70); }
    else if (kind === 'squish') { tone(320, 0.08, 'sine', 0.07, 120); }
    else { tone(300 + Math.random() * 60, 0.07, 'sine', 0.08, 70); }
  }
  function sfxDoorBell() { tone(784, 0.14, 'sine', 0.08); setTimeout(() => tone(1046, 0.24, 'sine', 0.08), 110); }
  function sfxServeBell() { tone(1318, 0.32, 'sine', 0.1); setTimeout(() => tone(1760, 0.26, 'sine', 0.05), 40); }
  function sfxShutter() { for (let i = 0; i < 6; i++) setTimeout(() => noise(0.08, 520 + i * 35, 0.06), i * 115); }
  function sfxHappy() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.14, 'triangle', 0.09), i * 65)); }
  function sfxSad() { tone(340, 0.18, 'sine', 0.08, -90); setTimeout(() => tone(260, 0.24, 'sine', 0.08, -80), 140); }
  function sfxTap() { tone(420, 0.05, 'triangle', 0.06, 60); }
  function haptic(ms = 10) { try { navigator.vibrate?.(ms); } catch (_) {} }

  /* ==================== GUARDADO ==================== */
  function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (_) {} }
  function load() {
    try {
      const r = localStorage.getItem(SAVE_KEY); if (!r) return false;
      const p = JSON.parse(r);
      state = Object.assign(defaultState(), p);
      return true;
    } catch (_) { return false; }
  }

  /* ==================== SVGs KAWAII ==================== */
  function getSkin(id) { return SKINS.find(s => s.id === id) || SKINS[0]; }

  function catSVG(skinId, opts = {}) {
    const s = getSkin(skinId);
    const chefHat = opts.chefHat ? `
      <g transform="translate(50,18)">
        <ellipse cx="-12" cy="2" rx="10" ry="8" fill="#fff" stroke="#472C1E" stroke-width="2.6"/>
        <ellipse cx="12" cy="2" rx="10" ry="8" fill="#fff" stroke="#472C1E" stroke-width="2.6"/>
        <ellipse cx="0" cy="-3" rx="13" ry="10" fill="#fff" stroke="#472C1E" stroke-width="2.6"/>
        <rect x="-15" y="4" width="30" height="10" rx="3" fill="#FFF7EB" stroke="#472C1E" stroke-width="2.6"/>
        <path d="M-12 7 L12 7" stroke="#FF7FA0" stroke-width="2" opacity="0.7"/>
      </g>` : '';
    let mark = '';
    if (s.pattern === 'tabby') mark = `<path d="M44 31 L44 39 M50 29 L50 40 M56 31 L56 39" stroke="${s.stripe}" stroke-width="3.2" stroke-linecap="round"/><path d="M22 54 L30 56 M78 54 L70 56" stroke="${s.stripe}" stroke-width="2.8" stroke-linecap="round"/>`;
    else if (s.pattern === 'siamese') mark = `<ellipse cx="50" cy="56" rx="17" ry="13" fill="${s.stripe}" opacity="0.65"/>`;
    else if (s.pattern === 'cow') mark = `<ellipse cx="30" cy="36" rx="11" ry="9" fill="${s.stripe}" transform="rotate(-18 30 36)"/><ellipse cx="72" cy="40" rx="9" ry="7" fill="${s.stripe}" transform="rotate(20 72 40)"/>`;
    else if (s.pattern === 'calico') mark = `<ellipse cx="29" cy="37" rx="12" ry="9" fill="${s.stripe}" transform="rotate(-15 29 37)"/><ellipse cx="71" cy="37" rx="11" ry="8" fill="${s.stripe2}" transform="rotate(15 71 37)"/>`;

    const earColor = s.pattern === 'siamese' ? s.stripe : s.body;
    const eyes = opts.mood === 'happy'
      ? `<path d="M33 53 Q38 46 43 53" fill="none" stroke="${s.eyes}" stroke-width="3.2" stroke-linecap="round"/><path d="M57 53 Q62 46 67 53" fill="none" stroke="${s.eyes}" stroke-width="3.2" stroke-linecap="round"/>`
      : opts.mood === 'sad'
      ? `<circle cx="38" cy="53" r="4.2" fill="${s.eyes}"/><circle cx="62" cy="53" r="4.2" fill="${s.eyes}"/><path d="M33 46 L42 48 M67 46 L58 48" stroke="#472C1E" stroke-width="2.4" stroke-linecap="round"/>`
      : `<g class="blink-eyes"><circle cx="38" cy="52" r="4.5" fill="${s.eyes}"/><circle cx="62" cy="52" r="4.5" fill="${s.eyes}"/><circle cx="39.6" cy="50.2" r="1.7" fill="#fff"/><circle cx="63.6" cy="50.2" r="1.7" fill="#fff"/></g>`;
    const mouth = opts.mood === 'sad'
      ? `<path d="M44 65 Q50 59 56 65" fill="none" stroke="#472C1E" stroke-width="2.4" stroke-linecap="round"/>`
      : `<path d="M44 62 Q47 66 50 61 Q53 66 56 62" fill="none" stroke="#472C1E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    const scarf = opts.scarf ? `<path d="M30 73 Q50 82 70 73 L72 82 Q50 90 28 82 Z" fill="${opts.scarf}" stroke="#472C1E" stroke-width="2.5"/>` : '';

    return `<svg viewBox="0 0 100 96" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="84" rx="24" ry="15" fill="${s.body}" stroke="#472C1E" stroke-width="3.2"/>
      <ellipse cx="50" cy="86" rx="14" ry="10" fill="${s.belly}"/>
      <g class="ear-l"><path d="M22 44 L19 18 Q20 13 26 16 L41 29 Z" fill="${earColor}" stroke="#472C1E" stroke-width="3.2" stroke-linejoin="round"/><path d="M25 38 L24 22 L35 31 Z" fill="${s.earInner}"/></g>
      <g class="ear-r"><path d="M78 44 L81 18 Q80 13 74 16 L59 29 Z" fill="${earColor}" stroke="#472C1E" stroke-width="3.2" stroke-linejoin="round"/><path d="M75 38 L76 22 L65 31 Z" fill="${s.earInner}"/></g>
      <ellipse cx="50" cy="52" rx="31" ry="26" fill="${s.body}" stroke="#472C1E" stroke-width="3.2"/>
      ${mark}
      <ellipse cx="30" cy="59" rx="6.5" ry="4" fill="${s.cheek}" opacity="0.58"/>
      <ellipse cx="70" cy="59" rx="6.5" ry="4" fill="${s.cheek}" opacity="0.58"/>
      ${eyes}
      <path d="M47 57 Q50 54 53 57 L50 60 Z" fill="#FF85A1"/>
      ${mouth}
      <path d="M18 54 L27 56 M17 60 L26 60 M82 54 L73 56 M83 60 L74 60" stroke="#472C1E" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
      <ellipse cx="36" cy="81" rx="7" ry="5.5" fill="${s.belly}" stroke="#472C1E" stroke-width="2.6"/>
      <ellipse cx="64" cy="81" rx="7" ry="5.5" fill="${s.belly}" stroke="#472C1E" stroke-width="2.6"/>
      <path d="M35 74 Q50 80 65 74" fill="none" stroke="${s.accent}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="50" cy="79" r="4.2" fill="#FFD166" stroke="#472C1E" stroke-width="2"/>
      ${scarf}${chefHat}
    </svg>`;
  }

  /* Capas SVG bonitas para armar la hamburguesa */
  function layerSVG(id) {
    switch (id) {
      case 'pan_base': return `<svg viewBox="0 0 170 30" width="166" height="28"><rect x="12" y="5" width="146" height="22" rx="10" fill="#EFA954" stroke="#472C1E" stroke-width="3.2"/><rect x="18" y="8" width="134" height="7" rx="3.5" fill="#FCE0A6" opacity="0.85"/><path d="M16 20 Q85 25 154 20" fill="none" stroke="#C97F2E" stroke-width="2.5" opacity="0.5"/></svg>`;
      case 'carne': return `<svg viewBox="0 0 170 28" width="162" height="26"><rect x="14" y="4" width="142" height="20" rx="10" fill="#824426" stroke="#472C1E" stroke-width="3.2"/><path d="M22 9 Q85 6 148 9" fill="none" stroke="#A8603C" stroke-width="3" stroke-linecap="round"/><path d="M36 16 L54 16 M76 16 L98 16 M118 16 L136 16" stroke="#532510" stroke-width="3.2" stroke-linecap="round"/></svg>`;
      case 'queso': return `<svg viewBox="0 0 170 28" width="168" height="26"><path d="M10 4 L160 4 L154 17 L124 12 L94 24 L64 12 L34 22 L16 15 Z" fill="#FFD147" stroke="#472C1E" stroke-width="3" stroke-linejoin="round"/><path d="M20 8 L150 8" stroke="#FFF3B0" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/></svg>`;
      case 'lechuga': return `<svg viewBox="0 0 170 26" width="168" height="24"><path d="M6 15 Q17 2 29 12 T51 12 T73 12 T95 12 T117 12 T139 12 T164 14 L159 22 L11 22 Z" fill="#6FD07A" stroke="#472C1E" stroke-width="3" stroke-linejoin="round"/><path d="M18 17 Q50 13 85 17 T152 17" fill="none" stroke="#A9EBB0" stroke-width="2.4" stroke-linecap="round"/></svg>`;
      case 'tomate': return `<svg viewBox="0 0 170 22" width="154" height="20"><rect x="12" y="4" width="66" height="14" rx="7" fill="#FF5D5D" stroke="#472C1E" stroke-width="3"/><rect x="92" y="4" width="66" height="14" rx="7" fill="#FF5D5D" stroke="#472C1E" stroke-width="3"/><line x1="24" y1="9" x2="58" y2="9" stroke="#FFA8A8" stroke-width="2.4" stroke-linecap="round"/><line x1="104" y1="9" x2="138" y2="9" stroke="#FFA8A8" stroke-width="2.4" stroke-linecap="round"/></svg>`;
      case 'bacon': return `<svg viewBox="0 0 170 24" width="162" height="22"><path d="M10 13 Q29 4 48 13 T86 13 T124 13 T160 13" fill="none" stroke="#472C1E" stroke-width="15" stroke-linecap="round"/><path d="M10 13 Q29 4 48 13 T86 13 T124 13 T160 13" fill="none" stroke="#BD3F32" stroke-width="10" stroke-linecap="round"/><path d="M14 13 Q30 7 48 13 T86 13 T124 13 T156 13" fill="none" stroke="#FFD0C2" stroke-width="3" stroke-linecap="round"/></svg>`;
      case 'atun': return `<svg viewBox="0 0 170 26" width="158" height="24"><ellipse cx="85" cy="13" rx="68" ry="10" fill="#F29B9E" stroke="#472C1E" stroke-width="3"/><path d="M36 11 Q56 8 76 12 M92 12 Q114 8 136 12" fill="none" stroke="#FFE2E4" stroke-width="3" stroke-linecap="round"/></svg>`;
      case 'pepinillo': return `<svg viewBox="0 0 170 20" width="154" height="18"><ellipse cx="40" cy="10" rx="24" ry="7" fill="#77B85E" stroke="#472C1E" stroke-width="2.8"/><ellipse cx="85" cy="10" rx="24" ry="7" fill="#77B85E" stroke="#472C1E" stroke-width="2.8"/><ellipse cx="130" cy="10" rx="24" ry="7" fill="#77B85E" stroke="#472C1E" stroke-width="2.8"/><ellipse cx="40" cy="10" rx="12" ry="3" fill="#B5DF9C"/><ellipse cx="85" cy="10" rx="12" ry="3" fill="#B5DF9C"/><ellipse cx="130" cy="10" rx="12" ry="3" fill="#B5DF9C"/></svg>`;
      case 'ketchup': return `<svg viewBox="0 0 170 18" width="152" height="16"><path d="M16 10 Q32 2 48 10 T80 10 T112 10 T144 10 T154 10" fill="none" stroke="#472C1E" stroke-width="10.5" stroke-linecap="round"/><path d="M16 10 Q32 2 48 10 T80 10 T112 10 T144 10 T154 10" fill="none" stroke="#E63946" stroke-width="6.5" stroke-linecap="round"/></svg>`;
      case 'mayo': return `<svg viewBox="0 0 170 18" width="152" height="16"><path d="M16 10 Q32 2 48 10 T80 10 T112 10 T144 10 T154 10" fill="none" stroke="#472C1E" stroke-width="10.5" stroke-linecap="round"/><path d="M16 10 Q32 2 48 10 T80 10 T112 10 T144 10 T154 10" fill="none" stroke="#FFF9E8" stroke-width="6.5" stroke-linecap="round"/></svg>`;
      case 'mostaza': return `<svg viewBox="0 0 170 18" width="152" height="16"><path d="M16 10 Q32 2 48 10 T80 10 T112 10 T144 10 T154 10" fill="none" stroke="#472C1E" stroke-width="10.5" stroke-linecap="round"/><path d="M16 10 Q32 2 48 10 T80 10 T112 10 T144 10 T154 10" fill="none" stroke="#FFBE0B" stroke-width="6.5" stroke-linecap="round"/></svg>`;
      case 'pan_tapa': return `<svg viewBox="0 0 170 46" width="166" height="44"><path d="M10 40 C10 6, 160 6, 160 40 Z" fill="#F2B35E" stroke="#472C1E" stroke-width="3.2"/><path d="M28 24 C48 13, 122 13, 142 24" fill="none" stroke="#FCE0A6" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="52" cy="18" rx="4.2" ry="2.2" fill="#FFF7DC" transform="rotate(-18 52 18)"/><ellipse cx="85" cy="13" rx="4.4" ry="2.2" fill="#FFF7DC"/><ellipse cx="118" cy="18" rx="4.2" ry="2.2" fill="#FFF7DC" transform="rotate(18 118 18)"/><ellipse cx="68" cy="25" rx="3.8" ry="2" fill="#FFF7DC"/><ellipse cx="102" cy="25" rx="3.8" ry="2" fill="#FFF7DC"/></svg>`;
      default: return '';
    }
  }

  /* ==================== PARTICULAS & TOAST ==================== */
  function floatText(targetId, txt, x = 50, y = 42) {
    const host = document.getElementById(targetId); if (!host) return;
    const el = document.createElement('div');
    el.className = 'float-text'; el.textContent = txt;
    el.style.left = x + '%'; el.style.top = y + '%';
    host.appendChild(el); setTimeout(() => el.remove(), 980);
  }
  function toast(msg) {
    const host = document.getElementById('toastHost');
    const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
    host.appendChild(el); setTimeout(() => el.remove(), 2700);
  }

  /* ==================== HUD & RENDER ==================== */
  function renderHud() {
    document.getElementById('hudDay').textContent = `Día ${state.day}`;
    document.getElementById('hudOrders').textContent = `${dayState.served}/${state.ordersPerDay}`;
    document.getElementById('hudCoins').textContent = state.coins;
    document.getElementById('btnSound').textContent = state.soundOn ? '🔊' : '🔇';
    document.getElementById('shopNameMini').textContent = state.shopName;
    document.getElementById('chefTag').textContent = state.catName;
    document.getElementById('chefMiniWrap').innerHTML = catSVG(state.skin, { chefHat: true });
    document.getElementById('shutterCat').innerHTML = catSVG(state.skin, { chefHat: true });

    // Ventana de cielo según el progreso del día
    const ratio = dayState.served / Math.max(1, state.ordersPerDay);
    const tod = dayState.phase === 'closing' || dayState.phase === 'closed' ? 3 : ratio < 0.25 ? 0 : ratio < 0.6 ? 1 : 2;
    document.getElementById('shopWindow').className = 'shop-window tod-' + tod;
    const stg = document.querySelector('.shop-stage');
    if (stg) { stg.classList.toggle('sunset', tod === 2); stg.classList.toggle('night', tod === 3); }

    const sign = document.getElementById('doorSign');
    const isClosed = dayState.phase === 'closing' || dayState.phase === 'closed';
    sign.textContent = isClosed ? 'CERRADO' : 'ABIERTO';
    sign.classList.toggle('closed', isClosed);
  }

  /* ==================== CINEMATICAS EXTERIORES ==================== */
  function setExteriorLook(mode) {
    const sky = document.getElementById('extSky');
    const cel = document.getElementById('extCelestial');
    const cld = document.getElementById('extClouds');
    const isNight = mode === 'night';
    sky.className = 'ext-sky ' + (isNight ? 'night' : 'morning');
    cel.textContent = isNight ? '🌙' : '☀️';
    cld.style.display = isNight ? 'none' : 'block';
    document.getElementById('extCat').innerHTML = catSVG(state.skin, { chefHat: true, mood: isNight ? 'happy' : 'neutral' });
  }

  function playFirstOpeningCinematic() {
    const ext = document.getElementById('exteriorOverlay');
    const sign = document.getElementById('extSign');
    const shutter = document.getElementById('extShutter');
    const doorSign = document.getElementById('extDoorSign');
    const cap = document.getElementById('extCaption');
    const cat = document.getElementById('extCat');
    const panel = document.getElementById('extInputPanel');

    setExteriorLook('morning');
    sign.textContent = '???';
    sign.className = 'ext-sign glow';
    shutter.classList.add('down');
    doorSign.textContent = 'CERRADO';
    doorSign.classList.add('closed');
    cat.className = 'ext-cat excited';
    panel.classList.add('hidden');
    cap.textContent = `¡${state.catName} está súper emocionado por abrir su primer local! ✨`;
    ext.classList.remove('hidden');
    sfxHappy();

    setTimeout(() => {
      cap.textContent = '¡Solo falta ponerle nombre al cartel de la entrada! 🪧';
      document.getElementById('extShopInput').value = state.shopName || 'MichiBurger';
      panel.classList.remove('hidden');
      sfxTap();
    }, 1500);
  }

  function finishFirstOpeningWithName(shopName) {
    state.shopName = shopName;
    const sign = document.getElementById('extSign');
    const panel = document.getElementById('extInputPanel');
    const cap = document.getElementById('extCaption');

    panel.classList.add('hidden');
    sign.textContent = shopName;
    sign.className = 'ext-sign pop';
    cap.textContent = `¡Qué lindo quedó "${shopName}"! 😻`;
    sfxDoorBell();

    setTimeout(() => {
      // Mostrar Certificado Oficial
      document.getElementById('certCatWrap').innerHTML = catSVG(state.skin, { chefHat: true, mood: 'happy' });
      document.getElementById('certCatName').textContent = state.catName;
      document.getElementById('certShopName').textContent = state.shopName;
      const hoy = new Date().toLocaleDateString('es-AR');
      document.getElementById('certDate').textContent = `Emitido el ${hoy} • Día 1`;
      burstConfetti();
      document.getElementById('certModal').classList.remove('hidden');
      sfxHappy();
    }, 950);
  }

  function startDay() {
    dayState = {
      served: 0, perfect: 0, sales: 0, tips: 0,
      currentOrder: null, hintShown: false, phase: 'opening', stack: []
    };
    state.ordersPerDay = Math.min(6, 4 + Math.floor((state.day - 1) / 2));
    document.getElementById('viewsWrap').classList.remove('in-prep');
    document.getElementById('speechBubble').classList.add('hidden');
    document.getElementById('customerActor').innerHTML = '';

    const ext = document.getElementById('exteriorOverlay');
    const shutter = document.getElementById('extShutter');
    const doorSign = document.getElementById('extDoorSign');
    const cap = document.getElementById('extCaption');
    const cat = document.getElementById('extCat');
    const sign = document.getElementById('extSign');

    setExteriorLook('morning');
    sign.textContent = state.shopName;
    sign.className = 'ext-sign';
    document.getElementById('extInputPanel').classList.add('hidden');
    shutter.classList.add('down');
    doorSign.textContent = 'CERRADO';
    doorSign.classList.add('closed');
    cat.className = 'ext-cat excited';
    cap.textContent = `¡Buen día! ${state.catName} abre el Día ${state.day}... ☀️`;
    ext.classList.remove('hidden');
    renderHud();

    setTimeout(() => {
      shutter.classList.remove('down');
      sfxShutter();
    }, 550);

    setTimeout(() => {
      doorSign.textContent = 'ABIERTO';
      doorSign.classList.remove('closed');
      cap.textContent = '¡ABIERTO! ¡A cocinar burgas deliciosas! 🍔';
      sfxDoorBell();
    }, 1500);

    setTimeout(() => {
      ext.classList.add('hidden');
      dayState.phase = 'serving';
      renderHud();
      setTimeout(() => nextCustomer(), 400);
    }, 2400);
  }

  function closeDay() {
    dayState.phase = 'closing';
    document.getElementById('viewsWrap').classList.remove('in-prep');
    document.getElementById('speechBubble').classList.add('hidden');
    renderHud();

    const ext = document.getElementById('exteriorOverlay');
    const shutter = document.getElementById('extShutter');
    const doorSign = document.getElementById('extDoorSign');
    const cap = document.getElementById('extCaption');
    const cat = document.getElementById('extCat');
    const sign = document.getElementById('extSign');

    setExteriorLook('night');
    sign.textContent = state.shopName;
    sign.className = 'ext-sign';
    document.getElementById('extInputPanel').classList.add('hidden');
    shutter.classList.remove('down');
    doorSign.textContent = 'ABIERTO';
    doorSign.classList.remove('closed');
    cat.className = 'ext-cat idle';
    cap.textContent = `Cerrando ${state.shopName}... ¡Gran trabajo hoy! 🌙`;
    ext.classList.remove('hidden');

    setTimeout(() => {
      doorSign.textContent = 'CERRADO';
      doorSign.classList.add('closed');
      shutter.classList.add('down');
      sfxShutter();
    }, 650);

    setTimeout(() => {
      dayState.phase = 'closed';
      ext.classList.add('hidden');
      showDayEndReceipt();
    }, 2150);
  }

  function showDayEndReceipt() {
    const rent = Math.min(18, 6 + (state.day - 1) * 2);
    const totalIn = dayState.sales + dayState.tips;
    const net = totalIn - rent;
    state.coins = Math.max(0, state.coins + net);
    save();
    renderHud();

    document.getElementById('deTitle').textContent = `¡Fin del Día ${state.day}!`;
    document.getElementById('deSub').textContent = `${dayState.perfect} de ${state.ordersPerDay} pedidos perfectos 😻`;
    document.getElementById('deReceipt').innerHTML = `
      <div class="receipt-row"><span>Ventas del día</span><span>+🪙 ${dayState.sales}</span></div>
      <div class="receipt-row"><span>Propinas</span><span>+🪙 ${dayState.tips}</span></div>
      <div class="receipt-row"><span>Alquiler e insumos</span><span style="color:#C24141;">-🪙 ${rent}</span></div>
      <div class="receipt-row total"><span>Ganancia neta</span><span>${net >= 0 ? '+' : ''}🪙 ${net}</span></div>
    `;
    document.getElementById('btnNextDay').textContent = `☀️ Abrir Día ${state.day + 1}`;
    document.getElementById('dayEndModal').classList.remove('hidden');
    sfxHappy();
  }

  /* ==================== CLIENTES & PEDIDOS ==================== */
  function pickOrder() {
    const eligible = ORDER_TEMPLATES.filter(t => !t.needs || t.needs.every(i => state.unlockedIngs.includes(i)));
    const tpl = eligible[Math.floor(Math.random() * eligible.length)] || ORDER_TEMPLATES[0];
    const skin = SKINS[Math.floor(Math.random() * SKINS.length)];
    const cname = CUSTOMER_NAMES[Math.floor(Math.random() * CUSTOMER_NAMES.length)];
    const scarf = Math.random() < 0.5 ? ['#FF85A1', '#8ECAE6', '#FFD166', '#7BD8B9'][Math.floor(Math.random() * 4)] : null;
    return { ...tpl, skinId: skin.id, customerName: cname, scarf };
  }

  function nextCustomer() {
    if (dayState.served >= state.ordersPerDay) {
      closeDay();
      return;
    }
    dayState.currentOrder = pickOrder();
    dayState.hintShown = false;
    dayState.stack = [];
    dayState.phase = 'serving';

    const actor = document.getElementById('customerActor');
    actor.className = 'customer-actor entering';
    actor.innerHTML = `<div class="cat-wrap">${catSVG(dayState.currentOrder.skinId, { scarf: dayState.currentOrder.scarf })}</div>`;

    document.getElementById('speechName').textContent = dayState.currentOrder.customerName;
    document.getElementById('speechText').textContent = dayState.currentOrder.text;
    document.getElementById('speechHint').classList.add('hidden');
    document.getElementById('speechBubble').classList.remove('hidden');

    document.getElementById('counterActions').innerHTML = `
      <button class="btn-act btn-what" id="btnWhat" type="button">¿Cómo?</button>
      <button class="btn-act btn-prep" id="btnPrep" type="button">¡Preparar! 🍳</button>
    `;
    bindCounterButtons();
    sfxDoorBell();
    renderHud();
  }

  function bindCounterButtons() {
    const bw = document.getElementById('btnWhat');
    const bp = document.getElementById('btnPrep');
    const bn = document.getElementById('btnNextCust');
    if (bw) bw.addEventListener('click', () => {
      if (!dayState.currentOrder) return;
      dayState.hintShown = true;
      const hint = document.getElementById('speechHint');
      hint.innerHTML = dayState.currentOrder.req.map(id => {
        const ing = ALL_ING.find(x => x.id === id);
        return `<span class="hint-chip">${ing.ico} ${ing.name}</span>`;
      }).join('');
      hint.classList.remove('hidden');
      sfxTap();
    });
    if (bp) bp.addEventListener('click', openPrepStation);
    if (bn) bn.addEventListener('click', () => {
      const actor = document.getElementById('customerActor');
      actor.className = 'customer-actor leaving';
      document.getElementById('speechBubble').classList.add('hidden');
      sfxTap();
      setTimeout(nextCustomer, 430);
    });
  }

  /* ==================== ESTACION DE COCINA ==================== */
  function openPrepStation() {
    if (!dayState.currentOrder) return;
    sfxTap();
    const o = dayState.currentOrder;
    document.getElementById('reminderAvatar').innerHTML = catSVG(o.skinId, { scarf: o.scarf });
    document.getElementById('reminderQuote').textContent = o.text;
    document.getElementById('reminderChips').innerHTML = dayState.hintShown
      ? o.req.map(id => { const ing = ALL_ING.find(x => x.id === id); return `<span class="hint-chip">${ing.ico} ${ing.name}</span>`; }).join('')
      : '';
    renderPrepTray();
    renderStack();
    document.getElementById('viewsWrap').classList.add('in-prep');
  }

  function renderPrepTray() {
    const tray = document.getElementById('ingTray');
    // Mostramos los 8 principales/desbloqueados ordenados limpio
    tray.innerHTML = ALL_ING.map(ing => {
      const unlocked = state.unlockedIngs.includes(ing.id);
      return `<button class="ing-btn" data-ing="${ing.id}" ${unlocked ? '' : 'disabled'} type="button">
        ${unlocked ? '' : '<span class="lock">🔒</span>'}
        <span class="ico">${ing.ico}</span>
        <span class="lbl">${ing.name}</span>
      </button>`;
    }).join('');

    tray.querySelectorAll('[data-ing]').forEach(btn => {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        addLayer(btn.dataset.ing);
      });
    });
  }

  function updateStackMeta() {
    const el = document.getElementById('burgerStack');
    const n = dayState.stack.length;
    document.getElementById('stackCount').textContent = `${n} capa${n === 1 ? '' : 's'}`;
    document.getElementById('emptyTip').style.display = n === 0 ? 'block' : 'none';
    const scale = n <= 6 ? 1 : n <= 8 ? 0.88 : n <= 10 ? 0.78 : 0.70;
    el.style.transform = `translateX(-50%) scale(${scale})`;
  }

  function addLayer(id) {
    if (dayState.stack.length >= 12) { toast('¡Ya es demasiado alta! 🍔'); return; }
    const ing = ALL_ING.find(x => x.id === id);
    if (!ing) return;
    dayState.stack.push(id);
    const el = document.getElementById('burgerStack');
    const div = document.createElement('div');
    div.className = 'stack-layer drop-anim';
    div.dataset.id = id;
    div.style.zIndex = String(dayState.stack.length);
    div.innerHTML = layerSVG(id);
    el.appendChild(div);
    playIngSound(ing.sound);
    haptic(8);
    updateStackMeta();
  }

  function renderStack() {
    const el = document.getElementById('burgerStack');
    el.innerHTML = dayState.stack.map((id, idx) =>
      `<div class="stack-layer" data-id="${id}" style="z-index:${idx + 1};">${layerSVG(id)}</div>`
    ).join('');
    updateStackMeta();
  }

  function evaluateAndServe() {
    if (dayState.stack.length === 0) {
      toast('¡Armá la hamburguesa primero! 🍔');
      return;
    }
    sfxServeBell();
    haptic(16);
    document.getElementById('viewsWrap').classList.remove('in-prep');

    const o = dayState.currentOrder;
    const built = dayState.stack;
    const hasBase = built.includes('pan_base');
    const hasTop = built.includes('pan_tapa');
    const mids = built.filter(x => x !== 'pan_base' && x !== 'pan_tapa');

    const reqSet = new Set(o.req);
    const midSet = new Set(mids);
    let missing = 0, extra = 0;
    reqSet.forEach(r => { if (!midSet.has(r)) missing++; });
    midSet.forEach(m => { if (!reqSet.has(m)) extra++; });

    const bunPenalty = (!hasBase || !hasTop) ? 1 : 0;
    const errors = missing + extra + bunPenalty;

    const tipBoost = state.upgrades.includes('tip_jar') ? 1.4 : 1;
    let pay = 0, tip = 0, mood = 'happy', reply = '';

    if (errors === 0) {
      pay = o.pay;
      tip = Math.round((6 + Math.floor(Math.random() * 7)) * tipBoost);
      perfectStreak += 1;
      tip += Math.min(18, (perfectStreak - 1) * 3);
      dayState.perfect += 1;
      mood = 'happy';
      burstConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 22);
      updateStreakUI();
      reply = ['¡Miau! ¡Es la mejor burga de mi vida! 💖', '¡PERFECTA! Te dejo una buena propina ✨', '¡Ronroneo total! Volveré mañana 😻'][Math.floor(Math.random() * 3)];
      setTimeout(() => sfxHappy(), 240);
      floatText('floatLayerCounter', `+🪙 ${pay + tip}`, 50, 38);
    } else if (errors <= 1) {
      pay = Math.round(o.pay * 0.72);
      tip = 2;
      perfectStreak = 0;
      updateStreakUI();
      mood = 'neutral';
      reply = !hasBase || !hasTop ? 'Está rica... ¡pero se me cayó sin los panes! 😸' : 'Casi perfecta, ¡faltó o sobró un detalle! Igual gracias.';
      floatText('floatLayerCounter', `+🪙 ${pay + tip}`, 50, 38);
    } else {
      pay = Math.round(o.pay * 0.35);
      tip = 0;
      perfectStreak = 0;
      updateStreakUI();
      mood = 'sad';
      reply = 'Mmm... esto no era lo que pedí, michi... 😿';
      setTimeout(() => sfxSad(), 240);
      floatText('floatLayerCounter', `+🪙 ${pay}`, 50, 38);
    }

    dayState.sales += pay;
    dayState.tips += tip;
    dayState.served += 1;
    dayState.phase = 'reacted';

    document.getElementById('customerActor').className = 'customer-actor';
    document.getElementById('customerActor').innerHTML = `<div class="cat-wrap">${catSVG(o.skinId, { scarf: o.scarf, mood })}</div>`;
    document.getElementById('speechText').textContent = reply;
    document.getElementById('speechHint').classList.add('hidden');

    const isLast = dayState.served >= state.ordersPerDay;
    document.getElementById('counterActions').innerHTML = `
      <button class="btn-act btn-next" id="btnNextCust" type="button">${isLast ? 'Cerrar Local 🌙' : 'Siguiente Michi →'}</button>
    `;
    bindCounterButtons();
    renderHud();
  }

  /* ==================== TIENDA / MEJORAS ==================== */
  function renderShopModal() {
    const list = document.getElementById('shopList');
    list.innerHTML = SHOP_ITEMS.map(item => {
      let owned = false;
      if (item.kind === 'ing') owned = state.unlockedIngs.includes(item.ing);
      else if (item.kind === 'upg') owned = state.upgrades.includes(item.id);
      else if (item.kind === 'theme') owned = state.unlockedThemes.includes(item.theme);

      const isActiveTheme = item.kind === 'theme' && state.theme === item.theme;
      const can = state.coins >= item.cost;

      let btnHtml = '';
      if (item.kind === 'theme' && owned) {
        btnHtml = `<button class="buy-sm owned" data-use-theme="${item.theme}" type="button">${isActiveTheme ? 'En uso' : 'Usar'}</button>`;
      } else if (owned) {
        btnHtml = `<button class="buy-sm owned" disabled type="button">✓ Listo</button>`;
      } else {
        btnHtml = `<button class="buy-sm" data-buy-item="${item.id}" ${can ? '' : 'disabled'} type="button">🪙 ${item.cost}</button>`;
      }

      return `<div class="shop-item">
        <div class="ico">${item.ico}</div>
        <div class="info"><div class="nm">${item.name}</div><div class="ds">${item.desc}</div></div>
        ${btnHtml}
      </div>`;
    }).join('');

    list.querySelectorAll('[data-buy-item]').forEach(btn => {
      btn.addEventListener('click', () => {
        const it = SHOP_ITEMS.find(x => x.id === btn.dataset.buyItem);
        if (!it || state.coins < it.cost) return;
        state.coins -= it.cost;
        if (it.kind === 'ing') state.unlockedIngs.push(it.ing);
        else if (it.kind === 'upg') state.upgrades.push(it.id);
        else if (it.kind === 'theme') {
          state.unlockedThemes.push(it.theme);
          state.theme = it.theme;
          document.body.dataset.theme = it.theme;
        }
        sfxHappy();
        toast(`✨ ¡${it.name} desbloqueado!`);
        save(); renderHud(); renderPrepTray(); renderShopModal();
      });
    });

    list.querySelectorAll('[data-use-theme]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.theme = btn.dataset.useTheme;
        document.body.dataset.theme = state.theme;
        sfxTap(); save(); renderShopModal();
      });
    });
  }

  /* ==================== ONBOARDING ==================== */
  let pickSkin = 'naranjita';
  function renderObSkins() {
    document.getElementById('obCatPreview').innerHTML = catSVG(pickSkin, { chefHat: true });
    const g = document.getElementById('obSkinGrid');
    g.innerHTML = SKINS.map(s => `
      <button type="button" class="skin-option ${pickSkin === s.id ? 'selected' : ''}" data-pick="${s.id}">
        ${pickSkin === s.id ? '<span class="skin-check">✓</span>' : ''}
        <div style="width:50px; height:46px;">${catSVG(s.id)}</div>
        <span class="n">${s.name}</span>
      </button>
    `).join('');
    g.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => {
      pickSkin = b.dataset.pick; sfxTap(); renderObSkins();
    }));
  }
  function openOnboarding(isEdit = false) {
    pickSkin = state.skin;
    document.getElementById('obTitle').textContent = isEdit ? 'Personalizá tu Michi' : '¡Tu Michi Chef!';
    document.getElementById('obSub').textContent = isEdit ? 'Editá el look y los nombres' : 'Elegí su skin y su nombre para empezar';
    document.getElementById('obShopFieldWrap').style.display = isEdit ? 'block' : 'none';
    document.getElementById('btnStartGame').textContent = isEdit ? 'Guardar ✨' : '¡Conocer mi local! 🏪';
    document.getElementById('inputCatName').value = state.catName;
    document.getElementById('inputShopName').value = state.shopName;
    renderObSkins();
    document.getElementById('onboardingModal').classList.remove('hidden');
  }

  /* ==================== EVENTOS ==================== */
  document.getElementById('btnUndo').addEventListener('click', () => {
    if (dayState.stack.length === 0) return;
    dayState.stack.pop();
    const el = document.getElementById('burgerStack');
    if (el.lastElementChild) el.lastElementChild.remove();
    sfxTap();
    updateStackMeta();
  });
  document.getElementById('btnClear').addEventListener('click', () => {
    if (dayState.stack.length === 0) return;
    dayState.stack = []; noise(0.12, 900, 0.05); renderStack(); toast('Tabla limpia 🧹');
  });
  document.getElementById('btnServe').addEventListener('click', evaluateAndServe);
  document.getElementById('btnBackCounter').addEventListener('click', () => {
    document.getElementById('viewsWrap').classList.remove('in-prep'); sfxTap();
  });

  document.getElementById('btnSound').addEventListener('click', () => {
    state.soundOn = !state.soundOn; renderHud(); save(); if (state.soundOn) sfxTap();
  });
  document.getElementById('btnSettings').addEventListener('click', () => {
    renderShopModal(); document.getElementById('shopModal').classList.remove('hidden'); sfxTap();
  });
  document.getElementById('btnCloseShopModal').addEventListener('click', () => {
    document.getElementById('shopModal').classList.add('hidden');
  });
  document.getElementById('btnOpenShopModal').addEventListener('click', () => {
    renderShopModal(); document.getElementById('shopModal').classList.remove('hidden');
  });
  document.getElementById('btnNextDay').addEventListener('click', () => {
    document.getElementById('dayEndModal').classList.add('hidden');
    state.day += 1; save(); startDay();
  });
  document.getElementById('btnEditCatFromShop').addEventListener('click', () => {
    document.getElementById('shopModal').classList.add('hidden');
    openOnboarding(true);
  });
  document.getElementById('btnResetFromShop').addEventListener('click', () => {
    try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
    state = defaultState(); document.body.dataset.theme = state.theme;
    document.getElementById('shopModal').classList.add('hidden');
    document.getElementById('dayEndModal').classList.add('hidden');
    openOnboarding(false);
  });

  document.getElementById('diceCatName').addEventListener('click', () => {
    document.getElementById('inputCatName').value = RANDOM_CAT_NAMES[Math.floor(Math.random() * RANDOM_CAT_NAMES.length)]; sfxTap();
  });
  document.getElementById('diceShopName').addEventListener('click', () => {
    document.getElementById('inputShopName').value = RANDOM_SHOP_NAMES[Math.floor(Math.random() * RANDOM_SHOP_NAMES.length)]; sfxTap();
  });
  document.getElementById('btnStartGame').addEventListener('click', () => {
    state.catName = document.getElementById('inputCatName').value.trim() || 'Bigotes';
    state.skin = pickSkin;
    const firstTime = !state.onboarded;
    if (!firstTime) {
      state.shopName = document.getElementById('inputShopName').value.trim() || state.shopName;
    }
    save();
    document.getElementById('onboardingModal').classList.add('hidden');
    renderHud();
    if (firstTime) {
      playFirstOpeningCinematic();
    }
  });

  document.getElementById('extDiceShop').addEventListener('click', () => {
    document.getElementById('extShopInput').value = RANDOM_SHOP_NAMES[Math.floor(Math.random() * RANDOM_SHOP_NAMES.length)];
    sfxTap();
  });

  document.getElementById('extConfirmShop').addEventListener('click', () => {
    const nm = document.getElementById('extShopInput').value.trim() || 'MichiBurger';
    finishFirstOpeningWithName(nm);
  });

  document.getElementById('btnCertOpen').addEventListener('click', () => {
    state.onboarded = true;
    save();
    document.getElementById('certModal').classList.add('hidden');
    renderHud();
    startDay();
  });

  /* ==================== INIT ==================== */
  window.addEventListener('load', () => {
    const had = load();
    document.body.dataset.theme = state.theme || 'clasico';
    renderHud();
    if (!had || !state.onboarded) openOnboarding(false);
    else startDay();
  });
})();