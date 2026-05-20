// @ts-nocheck
import { useState, useEffect, useCallback, useRef } from 'react';
import { createClient } from '@supabase/supabase-js';

// ── 🔑 INSERISCI QUI LE TUE CHIAVI SUPABASE ──────────────
const SUPABASE_URL = 'https://qjsgbmjmogrdjrjlpghc.supabase.co';
const SUPABASE_ANON =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFqc2dibWptb2dyZGpyamxwZ2hjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYyNzQ5ODYsImV4cCI6MjA5MTg1MDk4Nn0.eTkYhIj567kY4dKt2oS_F4x6fIR3cFZiW_rSNYPW45c';
// ─────────────────────────────────────────────────────────

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

const USERS = ['Elia', 'Mattia', 'Mattia B.', 'Nicola', 'Andrea', 'Costa'];
const USER_COLORS = {
  Elia: '#C5F135',
  Mattia: '#00D1FF',
  'Mattia B.': '#FF6B35',
  Nicola: '#A855F7',
  Andrea: '#F59E0B',
  Costa: '#EC4899',
};
const DEPARTURE = new Date("2026-06-11T22:00:00")
const RACE_START = new Date('2026-06-13T16:00:00');

const C = {
  bg: '#0A0A0A',
  card: '#141414',
  card2: '#1E1E1E',
  border: '#252525',
  accent: '#C5F135',
  accentGlow: 'rgba(197,241,53,0.4)',
  cyan: '#00D1FF',
  cyanGlow: 'rgba(0,209,255,0.35)',
  red: '#FF4C4C',
  redGlow: 'rgba(255,76,76,0.35)',
  purple: '#A855F7',
  white: '#FFFFFF',
  muted: '#666',
  dimmed: '#3A3A3A',
  dark: '#000',
};
const glow = (c, s = 14) => `0 0 ${s}px ${c}, 0 0 ${s * 2}px ${c}`;
const glowT = (c) => `0 0 10px ${c}, 0 0 22px ${c}`;

const SCREEN_BG = {
  home: 'https://qjsgbmjmogrdjrjlpghc.supabase.co/storage/v1/object/public/cars/Ferrari330P41.8ScaleWeathered-Front3.4WEBEDIT_4ce8f14e-f754-4b24-9c52-de032d519670_2000x850_crop_center.webp',
  route:
    'https://qjsgbmjmogrdjrjlpghc.supabase.co/storage/v1/object/public/cars/Immagine%202026-04-15%20223445.png',
  spese:
    'https://qjsgbmjmogrdjrjlpghc.supabase.co/storage/v1/object/public/cars/2.jpg',
  packing:
    'https://qjsgbmjmogrdjrjlpghc.supabase.co/storage/v1/object/public/cars/1.jpeg',
  lemans:
    'https://qjsgbmjmogrdjrjlpghc.supabase.co/storage/v1/object/public/cars/192337287-9ec90b91-5bfe-4357-8289-4c997d9552c7.jpg',
};

const ROUTE_STOPS = [
  { id:1, loc:'Tombolo (PD) — Via di casa', time:'Gio 22:00', e:'🌙', type:'start', note:'Partenza notturna. Camper carico, cibo al sacco pronto, turni di guida organizzati. Max 100 km/h.' },
  { id:2, loc:'Brescia / A4 Ovest', time:'~23:30', e:'⛽', type:'fuel', note:'Primo rifornimento + caffè autogrill. ~120 km percorsi in 1.5h.' },
  { id:3, loc:'Torino Est / A4-A5', time:'~02:00', e:'☕', type:'rest', note:'Pausa obbligatoria — cambio guidatore, caffè, 20 min. ~180 km da Brescia.' },
  { id:4, loc:'Traforo del Monte Bianco', time:'~04:00', e:'🏔️', type:'warn', note:'⚠️ Pedaggio ~€55 A/R — prenotare online su atmb.com! Verificare altezza massima camper. Traversata notturna = meno traffico.' },
  { id:5, loc:'Chamonix / Ingresso Francia', time:'~04:30', e:'🇫🇷', type:'border', note:'Benvenuti in Francia. Nessuna vignette autostradale. Cambio guidatore consigliato.' },
  { id:6, loc:'Annecy / A41', time:'~06:30', e:'🌅', type:'rest', note:'Alba in Savoia — colazione vera! Rifornimento + 45 min di pausa. ~80 km da Chamonix.' },
  { id:7, loc:'Lione / A6 Nord', time:'~09:00', e:'🛣️', type:'pass', note:'Aggirare il centro di Lione. Attenzione traffico mattutino. ~140 km da Annecy.' },
  { id:8, loc:'Mâcon / A6', time:'~10:30', e:'⛽', type:'fuel', note:'Rifornimento + caffè veloce. ~70 km da Lione.' },
  { id:9, loc:'Ristorante / Bistrot — zona Le Mans', time:'~13:00', e:'🍽️', type:'rest', note:'Pranzo vero in un bistrot locale prima del circuito. Meritato dopo 15h di viaggio!' },
  { id:10, loc:'Toyota Camping — Circuit de la Sarthe', time:'~14:00', e:'🏁', type:'dest', note:'Camping ufficiale Toyota. Seguire segnaletica "Toyota Camping". Setup camper e primo giro del circuito a piedi!' },
];

const EXPENSE_CATS = [
  { id: 'carburante', label: 'Carburante', e: '⛽' },
  { id: 'pedaggi', label: 'Pedaggi', e: '🛣️' },
  { id: 'cibo', label: 'Cibo & Drink', e: '🍕' },
  { id: 'circuito', label: 'Circuito', e: '🏁' },
  { id: 'merch', label: 'Merch', e: '🛍️' },
  { id: 'camper', label: 'Camper', e: '🔧' },
  { id: 'altro', label: 'Altro', e: '🎲' },
];

const PACKING_CATS = [
  { id: 'cibo', label: 'Cibo Base', e: '🍝' },
  { id: 'bbq', label: 'BBQ & Carne', e: '🔥' },
  { id: 'bevande', label: 'Bevande', e: '🥤' },
  { id: 'camping', label: 'Camping', e: '🏕️' },
  { id: 'docs', label: 'Documenti', e: '📋' },
  { id: 'tecnico', label: 'Camper Tecnico', e: '🔧' },
  { id: 'salute', label: 'Salute & Comfort', e: '💊' },
  { id: 'custom', label: 'Extra', e: '✨' },
];

const SCHEDULE = [
  { date:'Mer 10 Giugno', events:[
    { time:'tutto il giorno', name:'Scrutineering', desc:'Verifiche tecniche vetture in centro città' },
    { time:'09:00–18:00', name:'M24 Motorsport Museum', desc:'Museo al circuito — auto leggendarie, scenografia immersiva' },
    { time:'20:00', name:'Fan Zone Concerts', desc:'Concerti live dalla serata di mercoledì' },
  ]},
  { date:'Gio 11 Giugno', events:[
    { time:'09:00–00:00', name:'M24 Motorsport Museum', desc:'Aperto tutto il giorno' },
    { time:'10:00–00:00', name:'ACO Village & Fan Zones', desc:'Villaggi aperti — merch, H2 Paddock, esposizioni' },
    { time:'14:45–17:45', name:'Free Practice 3', desc:'Terza sessione libera — prime impressioni notturne' },
    { time:'15:00–17:00', name:'Paddock Support Races', desc:'Visita paddock Porsche Carrera Cup e Ferrari Challenge a Maison Blanche' },
    { time:'18:30', name:'Ferrari Challenge Race 1', desc:'Gara supporto Ferrari' },
    { time:'20:00–23:20', name:'🎸 The Libertines Concert', desc:'Rock britannico — Pete Doherty & Carl Barât live al circuito!' },
    { time:'20:00–21:55', name:'Hyperpole Sessions', desc:'Qualifiche LMP2, LMGT3 e Hypercar — battaglia per la pole position' },
    { time:'22:05', name:'Hyperpole Ceremony', desc:'Cerimonia ufficiale risultati qualifiche' },
    { time:'23:00–00:00', name:'Free Practice 4', desc:'Sessione notturna finale — freni rossi e fiamme dagli scarichi!' },
    { time:'22:00', name:'🌙 PARTENZA NOSTRA', desc:'Da Tombolo (PD) — buon viaggio ragazzi!', hi:true },
  ]},
  { date:'Ven 12 Giugno', events:[
    { time:'~14:00', name:'🟢 ARRIVO AL CIRCUITO', desc:'Toyota Camping — setup camper, primo giro a piedi', hi:true },
    { time:'09:00–21:00', name:'Fan Zones & Kids Zone', desc:'Zone fan attive tutto il giorno' },
    { time:'10:00–00:00', name:'ACO Village aperto', desc:'Merch ufficiale, H2 Paddock, esposizioni' },
    { time:'10:00–13:00', name:'Road to Le Mans — Race', desc:'Gara supporto LMP3/GT3' },
    { time:'15:30–19:00', name:'Track Open to Public', desc:'Camminata sulla pista! A piedi, bici, monopattino, rollerblade' },
    { time:'16:00', name:"Drivers' Parade", desc:'Parata piloti in città — supercars, auto da cinema, goodies distribuiti' },
    { time:'20:00–23:30', name:'🎵 Robin Schulz Concert', desc:'Electro-pop internazionale — oltre 20M album venduti, 8B stream!' },
  ]},
  { date:'Sab 13 Giugno', events:[
    { time:'varie', name:'Free Practice sessions', desc:'Ultime sessioni libere prima della gara' },
    { time:'15:00–23:00', name:"Teloch'Événements", desc:'Garage delle Leggende a Teloché — Derek Bell (5x vincitore Le Mans) presente!' },
    { time:'10:00', name:'Pit Lane Walk', desc:'Accesso ai box per i fan — arrivare presto, posti limitati' },
    { time:'14:00', name:'Cerimonie pre-gara', desc:'Schieramento vetture sul rettilineo principale' },
    { time:'16:00', name:'🏁 PARTENZA GARA', desc:'La 24 Ore inizia! Posizione migliore: Dunlop Bridge o Ford Chicanes', hi:true },
    { time:'notte', name:'Gara in corso', desc:'Tappi orecchie, birre fredde, turni di veglia 🍺🎉' },
  ]},
  { date:'Dom 14 Giugno', events:[
    { time:'08:00–19:00', name:'M24 Museum aperto', desc:'Ultima occasione per visitarlo' },
    { time:'09:00–15:00', name:'Fan Zones', desc:'Ultime ore di attività' },
    { time:'10:00–17:00', name:'ACO Village', desc:'Ultimi acquisti merch ufficiale' },
    { time:'16:00', name:'🏆 FINISH & PODIO', desc:'Fine della 24h — invasione pista + cerimonia podio sul rettilineo!', hi:true },
    { time:'~19:00', name:'🚐 PARTENZA RITORNO', desc:'Verso casa — stessa strada, stessi turni. Arrivo lunedì 15 mattina.', hi:true },
  ]},
  { date:'Lun 15 Giugno', events:[
    { time:'mattina', name:'🏠 Arrivo a casa', desc:'Bentornati! Dormite, lo avete meritato. 🏆' },
  ]},
];

const INITIAL_PACKING = [
  { id: 'p1', name: 'Pasta (3kg)', cat: 'cibo', assigned: null, packed: false },
  {
    id: 'p2',
    name: 'Sughi vari (5-6 barattoli)',
    cat: 'cibo',
    assigned: null,
    packed: false,
  },
  {
    id: 'p3',
    name: 'Olio, sale, pepe, aglio',
    cat: 'cibo',
    assigned: null,
    packed: false,
  },
  {
    id: 'p4',
    name: 'Pane / crackers / grissini',
    cat: 'cibo',
    assigned: null,
    packed: false,
  },
  {
    id: 'p5',
    name: 'Caffè + moka (2 moke)',
    cat: 'cibo',
    assigned: null,
    packed: false,
  },
  { id: 'p6', name: 'Zucchero', cat: 'cibo', assigned: null, packed: false },
  {
    id: 'p7',
    name: 'Colazione: biscotti, cereali, marmellata',
    cat: 'cibo',
    assigned: null,
    packed: false,
  },
  {
    id: 'p8',
    name: 'Frutta e verdura fresca',
    cat: 'cibo',
    assigned: null,
    packed: false,
  },
  {
    id: 'p9',
    name: 'Formaggi e salumi',
    cat: 'cibo',
    assigned: null,
    packed: false,
  },
  { id: 'p10', name: 'Uova', cat: 'cibo', assigned: null, packed: false },
  {
    id: 'p11',
    name: 'Griglia / BBQ portatile',
    cat: 'bbq',
    assigned: 'Andrea',
    packed: false,
  },
  {
    id: 'p12',
    name: 'Carbonella o gas',
    cat: 'bbq',
    assigned: 'Andrea',
    packed: false,
  },
  {
    id: 'p13',
    name: 'Carne (salsicce, bistecche, pollo)',
    cat: 'bbq',
    assigned: 'Andrea',
    packed: false,
  },
  {
    id: 'p14',
    name: 'Pinze, spatola, guanti',
    cat: 'bbq',
    assigned: 'Andrea',
    packed: false,
  },
  {
    id: 'p15',
    name: 'Carta stagnola',
    cat: 'bbq',
    assigned: 'Andrea',
    packed: false,
  },
  {
    id: 'p16',
    name: 'Marinata / spezie BBQ',
    cat: 'bbq',
    assigned: 'Andrea',
    packed: false,
  },
  {
    id: 'p17',
    name: 'Piatti e bicchieri usa e getta',
    cat: 'bbq',
    assigned: null,
    packed: false,
  },
  {
    id: 'p18',
    name: 'Tovaglioli e sacchi spazzatura',
    cat: 'bbq',
    assigned: null,
    packed: false,
  },
  {
    id: 'p19',
    name: 'Acqua (cassetta)',
    cat: 'bevande',
    assigned: null,
    packed: false,
  },
  { id: 'p20', name: 'Birre', cat: 'bevande', assigned: null, packed: false },
  { id: 'p21', name: 'Vino', cat: 'bevande', assigned: null, packed: false },
  {
    id: 'p22',
    name: 'Bevande energetiche (notte gara)',
    cat: 'bevande',
    assigned: null,
    packed: false,
  },
  {
    id: 'p23',
    name: 'Ghiaccio / borsa frigo',
    cat: 'bevande',
    assigned: null,
    packed: false,
  },
  {
    id: 'p24',
    name: 'Sedie pieghevoli (5)',
    cat: 'camping',
    assigned: null,
    packed: false,
  },
  {
    id: 'p25',
    name: 'Tavolo pieghevole',
    cat: 'camping',
    assigned: null,
    packed: false,
  },
  {
    id: 'p26',
    name: 'Tenda da sole / gazebo',
    cat: 'camping',
    assigned: null,
    packed: false,
  },
  {
    id: 'p27',
    name: 'Cavi elettrici / prolunga',
    cat: 'camping',
    assigned: null,
    packed: false,
  },
  {
    id: 'p28',
    name: 'Torce e lampade da campo',
    cat: 'camping',
    assigned: null,
    packed: false,
  },
  {
    id: 'p29',
    name: 'Sacchi a pelo / coperte',
    cat: 'camping',
    assigned: 'ognuno',
    packed: false,
  },
  {
    id: 'p30',
    name: "Carta d'identità / passaporto",
    cat: 'docs',
    assigned: 'ognuno',
    packed: false,
  },
  {
    id: 'p31',
    name: 'Patente di guida',
    cat: 'docs',
    assigned: null,
    packed: false,
  },
  {
    id: 'p32',
    name: 'Assicurazione e libretto camper',
    cat: 'docs',
    assigned: 'Mattia',
    packed: false,
  },
  {
    id: 'p33',
    name: 'Biglietti Le Mans',
    cat: 'docs',
    assigned: 'ognuno',
    packed: false,
  },
  {
    id: 'p34',
    name: 'Tessera europea sanitaria',
    cat: 'docs',
    assigned: 'ognuno',
    packed: false,
  },
  {
    id: 'p35',
    name: 'Carta verde assicurativa camper',
    cat: 'docs',
    assigned: 'Mattia',
    packed: false,
  },
  {
    id: 'p36',
    name: 'Bombola gas camper',
    cat: 'tecnico',
    assigned: 'Mattia',
    packed: false,
  },
  {
    id: 'p37',
    name: 'Acqua serbatoio (riempire prima)',
    cat: 'tecnico',
    assigned: 'Mattia',
    packed: false,
  },
  {
    id: 'p38',
    name: 'Kit attrezzi base',
    cat: 'tecnico',
    assigned: 'Mattia',
    packed: false,
  },
  {
    id: 'p39',
    name: 'Cavo jumper',
    cat: 'tecnico',
    assigned: 'Mattia',
    packed: false,
  },
  {
    id: 'p40',
    name: 'Fusibili di ricambio',
    cat: 'tecnico',
    assigned: 'Mattia',
    packed: false,
  },
  {
    id: 'p41',
    name: 'Triangolo e giubbotto catarifrangente',
    cat: 'tecnico',
    assigned: 'Mattia',
    packed: false,
  },
  {
    id: 'p42',
    name: 'Sacchi neri grandi',
    cat: 'tecnico',
    assigned: null,
    packed: false,
  },
  {
    id: 'p43',
    name: 'Kit pronto soccorso',
    cat: 'salute',
    assigned: null,
    packed: false,
  },
  {
    id: 'p44',
    name: 'Antidolorifici, antiacidi, cerotti',
    cat: 'salute',
    assigned: null,
    packed: false,
  },
  {
    id: 'p45',
    name: 'Crema solare',
    cat: 'salute',
    assigned: null,
    packed: false,
  },
  {
    id: 'p46',
    name: 'Tappi per orecchie ⚠️ FONDAMENTALI',
    cat: 'salute',
    assigned: 'ognuno',
    packed: false,
  },
  {
    id: 'p47',
    name: 'Powerbank',
    cat: 'salute',
    assigned: 'ognuno',
    packed: false,
  },
  {
    id: 'p48',
    name: 'Caricatori e cavi USB',
    cat: 'salute',
    assigned: 'ognuno',
    packed: false,
  },
  {
    id: 'p49',
    name: 'Adattatori prese francesi',
    cat: 'salute',
    assigned: null,
    packed: false,
  },
];

// ── Supabase helpers ─────────────────────────────────────

// Expense: camelCase ↔ snake_case
const toDbExpense = (e) => ({
  id: e.id,
  amount: e.amount,
  description: e.description,
  category: e.category,
  paid_by: e.paidBy,
  split_between: e.splitBetween,
  date: e.date,
});
const fromDbExpense = (r) => ({
  id: r.id,
  amount: r.amount,
  description: r.description,
  category: r.category,
  paidBy: r.paid_by,
  splitBetween: r.split_between,
  date: r.date,
});

const toDbPacking = (i) => ({
  id: i.id,
  name: i.name,
  cat: i.cat,
  assigned: i.assigned,
  packed: i.packed,
  custom: i.custom || false,
  updated_at: new Date().toISOString(),
});

// ── Font loader ──────────────────────────────────────────
function useFonts() {
  useEffect(() => {
    if (document.getElementById('lm-fonts')) return;
    const l = document.createElement('link');
    l.id = 'lm-fonts';
    l.rel = 'stylesheet';
    l.href =
      'https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Inter:wght@400;500;600;700;800&display=swap';
    document.head.appendChild(l);
  }, []);
}

// ── Sync status dot ──────────────────────────────────────
function SyncDot({ status }) {
  const color =
    status === 'ok' ? C.accent : status === 'error' ? C.red : C.cyan;
  return (
    <div
      title={
        status === 'ok'
          ? 'Sincronizzato'
          : status === 'error'
          ? 'Errore connessione'
          : 'Sincronizzando...'
      }
      style={{
        width: 8,
        height: 8,
        borderRadius: '50%',
        background: color,
        boxShadow: glow(color + '88', 4),
        flexShrink: 0,
      }}
    />
  );
}

// ── Background layer ─────────────────────────────────────
function ScreenBg({ screen }) {
  const [loaded, setLoaded] = useState(false);
  const url = SCREEN_BG[screen];
  useEffect(() => {
    setLoaded(false);
    const img = new Image();
    img.onload = () => setLoaded(true);
    img.src = url;
  }, [url]);
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${url})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(3px) brightness(0.28) saturate(0.5)',
          opacity: loaded ? 0.6 : 0,
          transition: 'opacity 0.8s ease',
          transform: 'scale(1.06)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(180deg,${C.bg}99 0%,${C.bg}11 40%,${C.bg}11 60%,${C.bg}ee 100%)`,
        }}
      />
    </div>
  );
}

// ── Primitives ───────────────────────────────────────────
function Avatar({ name, size = 32 }) {
  const c = USER_COLORS[name] || '#888';
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: `${c}18`,
        border: `1.5px solid ${c}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.38,
        fontWeight: 800,
        color: c,
        flexShrink: 0,
        boxShadow: `0 0 8px ${c}44`,
        fontFamily: 'Inter,system-ui,sans-serif',
      }}
    >
      {name[0]}
    </div>
  );
}

function GlowBtn({
  children,
  onClick,
  variant = 'primary',
  small,
  full,
  disabled,
  style = {},
}) {
  const ip = variant === 'primary',
    id = variant === 'danger';
  return (
    <button
      onClick={disabled ? undefined : onClick}
      style={{
        background: ip ? C.accent : id ? `${C.red}18` : 'transparent',
        color: ip ? C.dark : id ? C.red : C.muted,
        border: ip ? 'none' : `1px solid ${id ? C.red + '55' : C.border}`,
        borderRadius: 12,
        padding: small ? '8px 14px' : full ? '16px 20px' : '11px 20px',
        fontSize: small ? 13 : 15,
        fontWeight: 700,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        boxShadow: ip ? glow(C.accentGlow, 7) : 'none',
        transition: 'all 0.17s',
        width: full ? '100%' : undefined,
        touchAction: 'manipulation',
        WebkitTapHighlightColor: 'transparent',
        fontFamily: 'Inter,system-ui,sans-serif',
        ...style,
      }}
    >
      {children}
    </button>
  );
}

function Pill({ label, active, color, onClick }) {
  const c = color || C.accent;
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? `${c}1A` : 'transparent',
        color: active ? c : C.muted,
        border: `1px solid ${active ? c : C.dimmed}`,
        borderRadius: 20,
        padding: '8px 14px',
        fontSize: 13,
        fontWeight: active ? 700 : 400,
        cursor: 'pointer',
        boxShadow: active ? `0 0 10px ${c}44` : 'none',
        transition: 'all 0.15s',
        whiteSpace: 'nowrap',
        touchAction: 'manipulation',
        WebkitTapHighlightColor: 'transparent',
        fontFamily: 'Inter,system-ui,sans-serif',
      }}
    >
      {label}
    </button>
  );
}

function Checkbox({ checked, onChange }) {
  return (
    <button
      onClick={onChange}
      style={{
        width: 24,
        height: 24,
        borderRadius: 7,
        flexShrink: 0,
        cursor: 'pointer',
        background: checked ? C.accent : 'transparent',
        border: `2px solid ${checked ? C.accent : C.dimmed}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: checked ? glow(C.accentGlow, 7) : 'none',
        transition: 'all 0.2s',
        touchAction: 'manipulation',
        WebkitTapHighlightColor: 'transparent',
      }}
    >
      {checked && (
        <svg width="12" height="12" viewBox="0 0 12 12">
          <polyline
            points="1.5,6 4.5,9 10.5,2.5"
            fill="none"
            stroke={C.dark}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}

function Card({ children, glowColor, style = {} }) {
  return (
    <div
      style={{
        background: 'rgba(20,20,20,0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: `1px solid ${glowColor ? `${glowColor}33` : C.border}`,
        borderRadius: 16,
        padding: '14px 16px',
        boxShadow: glowColor ? `0 0 16px ${glowColor}18` : 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function SLabel({ children }) {
  return (
    <div
      style={{
        color: C.muted,
        fontSize: 10,
        textTransform: 'uppercase',
        letterSpacing: 1.5,
        marginBottom: 10,
        fontWeight: 700,
        fontFamily: 'Inter,system-ui,sans-serif',
      }}
    >
      {children}
    </div>
  );
}

function FAB({ onClick, label }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: C.accent,
        color: C.dark,
        border: 'none',
        borderRadius: 14,
        padding: '11px 18px',
        fontSize: 14,
        fontWeight: 800,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 7,
        boxShadow: glow(C.accentGlow, 8),
        transition: 'all 0.17s',
        touchAction: 'manipulation',
        WebkitTapHighlightColor: 'transparent',
        fontFamily: 'Inter,system-ui,sans-serif',
        flexShrink: 0,
      }}
    >
      <svg width="14" height="14" viewBox="0 0 14 14">
        <line
          x1="7"
          y1="1"
          x2="7"
          y2="13"
          stroke={C.dark}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="1"
          y1="7"
          x2="13"
          y2="7"
          stroke={C.dark}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      {label}
    </button>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.88)',
        zIndex: 500,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          background: 'rgba(18,18,18,0.98)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRadius: '22px 22px 0 0',
          padding: '20px 20px 40px',
          maxHeight: '88dvh',
          overflowY: 'auto',
          border: `1px solid ${C.border}`,
          borderBottom: 'none',
        }}
      >
        <div
          style={{
            width: 40,
            height: 4,
            borderRadius: 2,
            background: C.dimmed,
            margin: '0 auto 18px',
          }}
        />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 20,
          }}
        >
          <div
            style={{
              color: C.white,
              fontSize: 17,
              fontWeight: 800,
              fontFamily: 'Inter,system-ui,sans-serif',
            }}
          >
            {title}
          </div>
          <button
            onClick={onClose}
            style={{
              background: C.card2,
              border: `1px solid ${C.border}`,
              borderRadius: '50%',
              width: 32,
              height: 32,
              color: C.muted,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              touchAction: 'manipulation',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            <svg width="10" height="10" viewBox="0 0 10 10">
              <line
                x1="1"
                y1="1"
                x2="9"
                y2="9"
                stroke={C.muted}
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="9"
                y1="1"
                x2="1"
                y2="9"
                stroke={C.muted}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function FLabel({ children }) {
  return (
    <div
      style={{
        color: C.muted,
        fontSize: 11,
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: 1.2,
        marginBottom: 8,
        fontFamily: 'Inter,system-ui,sans-serif',
      }}
    >
      {children}
    </div>
  );
}

function Input({ value, onChange, placeholder, type = 'text', large }) {
  const [focus, setFocus] = useState(false);
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      style={{
        width: '100%',
        background: C.card2,
        color: C.white,
        border: `1.5px solid ${focus ? C.accent : C.border}`,
        borderRadius: 12,
        padding: large ? '14px' : '12px 14px',
        fontSize: large ? 22 : 16,
        fontWeight: large ? 800 : 400,
        boxSizing: 'border-box',
        outline: 'none',
        boxShadow: focus ? `0 0 8px ${C.accentGlow}` : 'none',
        transition: 'border-color 0.15s, box-shadow 0.15s',
        fontFamily: 'Inter,system-ui,sans-serif',
      }}
    />
  );
}

// ── Countdown ────────────────────────────────────────────
function Countdown({ target, label }) {
  const [diff, setDiff] = useState(target - new Date());
  useEffect(() => {
    const t = setInterval(() => setDiff(target - new Date()), 1000);
    return () => clearInterval(t);
  }, [target]);
  const vals = [
    ['g', Math.max(0, Math.floor(diff / 86400000))],
    ['h', Math.max(0, Math.floor((diff % 86400000) / 3600000))],
    ['m', Math.max(0, Math.floor((diff % 3600000) / 60000))],
    ['s', Math.max(0, Math.floor((diff % 60000) / 1000))],
  ];
  return (
    <div style={{ textAlign: 'center' }}>
      <div
        style={{
          display: 'flex',
          gap: 8,
          justifyContent: 'center',
          alignItems: 'baseline',
        }}
      >
        {vals.map(([l, v]) => (
          <div key={l} style={{ textAlign: 'center' }}>
            <div
              style={{
                fontSize: 26,
                fontWeight: 900,
                color: C.accent,
                lineHeight: 1,
                fontVariantNumeric: 'tabular-nums',
                textShadow: glowT(C.accentGlow),
                fontFamily: 'Orbitron,monospace',
              }}
            >
              {String(v).padStart(2, '0')}
            </div>
            <div
              style={{
                fontSize: 9,
                color: C.muted,
                marginTop: 2,
                letterSpacing: 1,
                fontFamily: 'Inter,system-ui,sans-serif',
              }}
            >
              {l}
            </div>
          </div>
        ))}
      </div>
      {label && (
        <div
          style={{
            fontSize: 10,
            color: C.dimmed,
            marginTop: 6,
            fontFamily: 'Inter,system-ui,sans-serif',
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
}

// ── Name Picker ──────────────────────────────────────────
function NamePicker({ onSelect }) {
  const [hov, setHov] = useState(null);
  return (
    <div
      style={{
        minHeight: '100dvh',
        background: C.bg,
        padding: '52px 20px 40px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${SCREEN_BG.home})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(4px) brightness(0.25)',
          transform: 'scale(1.06)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(180deg,${C.bg}88,${C.bg}44,${C.bg}cc)`,
        }}
      />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: 440,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div
            style={{
              fontSize: 56,
              marginBottom: 12,
              filter: 'drop-shadow(0 0 18px rgba(197,241,53,0.5))',
            }}
          >
            🏁
          </div>
          <div
            style={{
              color: C.accent,
              fontSize: 28,
              fontWeight: 900,
              letterSpacing: 2,
              textShadow: glowT(C.accentGlow),
              fontFamily: 'Orbitron,monospace',
            }}
          >
            LE MANS 2026
          </div>
          <div
            style={{
              color: C.muted,
              fontSize: 14,
              marginTop: 6,
              fontFamily: 'Inter,system-ui,sans-serif',
            }}
          >
            Chi sei del Crew?
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 12,
            width: '100%',
          }}
        >
          {USERS.map((name) => {
            const c = USER_COLORS[name];
            const isH = hov === name;
            return (
              <button
                key={name}
                onClick={() => onSelect(name)}
                onMouseOver={() => setHov(name)}
                onMouseOut={() => setHov(null)}
                style={{
                  background: isH ? `${c}18` : 'rgba(20,20,20,0.85)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: `1.5px solid ${isH ? c : C.border}`,
                  borderRadius: 18,
                  padding: '22px 12px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 12,
                  transition: 'all 0.2s',
                  boxShadow: isH ? `0 0 22px ${c}33` : 'none',
                  touchAction: 'manipulation',
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                <Avatar name={name} size={52} />
                <div>
                  <div
                    style={{
                      color: isH ? c : C.white,
                      fontWeight: 700,
                      fontSize: 15,
                      transition: 'color 0.2s',
                      fontFamily: 'Inter,system-ui,sans-serif',
                    }}
                  >
                    {name}
                  </div>
                  {name === 'Costa' && (
                    <div
                      style={{
                        color: C.accent,
                        fontSize: 10,
                        marginTop: 3,
                        fontFamily: 'Inter,system-ui,sans-serif',
                      }}
                    >
                      ci raggiunge in circuito 🏁
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Home ─────────────────────────────────────────────────
function HomeScreen({ user, expenses, packing, setUser, syncStatus }) {
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const packed = packing.filter((i) => i.packed).length;
  const pct = packing.length ? Math.round((packed / packing.length) * 100) : 0;
  return (
    <div style={{ padding: '26px 16px 16px', position: 'relative', zIndex: 1 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 22,
        }}
      >
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: 4,
            }}
          >
            <div
              style={{
                color: C.accent,
                fontSize: 24,
                fontWeight: 900,
                letterSpacing: 2,
                textShadow: glowT(C.accentGlow),
                fontFamily: 'Orbitron,monospace',
              }}
            >
              LE MANS 2026
            </div>
            <SyncDot status={syncStatus} />
          </div>
          <div
            style={{
              color: C.muted,
              fontSize: 12,
              fontFamily: 'Inter,system-ui,sans-serif',
            }}
          >
            12–16 Giugno · Circuit de la Sarthe
          </div>
        </div>
        <button
          onClick={() => {
            if (window.confirm('Cambia utente?')) setUser(null);
          }}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            touchAction: 'manipulation',
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          <Avatar name={user} size={42} />
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 10,
          marginBottom: 12,
        }}
      >
        <Card glowColor={C.accent} style={{ padding: 14 }}>
          <SLabel>Al viaggio 🚀</SLabel>
          <Countdown target={DEPARTURE} label="Gio 11 Giu h22:00" />
        </Card>
        <Card glowColor={C.cyan} style={{ padding: 14 }}>
          <SLabel>Alla gara 🏁</SLabel>
          <Countdown target={RACE_START} label="Sab 13 Giu h16:00" />
        </Card>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 8,
          marginBottom: 12,
        }}
      >
        {[
          ['💶', `€${total.toFixed(0)}`, 'spese', C.accent],
          [`${pct}%`, `${packed}/${packing.length}`, 'packed', C.cyan],
          ['👥', '6', 'crew', C.purple],
        ].map(([ic, v, l, c]) => (
          <Card key={l} style={{ padding: '12px 8px', textAlign: 'center' }}>
            <div style={{ fontSize: 16, marginBottom: 4 }}>{ic}</div>
            <div
              style={{
                color: c,
                fontSize: 17,
                fontWeight: 900,
                textShadow: `0 0 10px ${c}66`,
                fontFamily: 'Orbitron,monospace',
              }}
            >
              {v}
            </div>
            <div
              style={{
                color: C.muted,
                fontSize: 10,
                marginTop: 2,
                fontFamily: 'Inter,system-ui,sans-serif',
              }}
            >
              {l}
            </div>
          </Card>
        ))}
      </div>

      <Card style={{ marginBottom: 12 }}>
        <SLabel>Il viaggio</SLabel>
        {[
          ["📍","Tombolo (PD) → Circuit de la Sarthe, Le Mans"],
          ["🛣️","~1.050 km — ~14h di viaggio a 90-100 km/h"],
          ["⛽","Ducato Caravans International — Fiat Ducato anni '90"],
          ["🌙","Partenza Giovedì 11 Giugno ore 22:00 — viaggio notturno"],
          ["🏠","Ritorno Lunedì 15 Giugno mattina"],
        ].map(([ic, t]) => (
          <div
            key={t}
            style={{
              display: 'flex',
              gap: 10,
              marginBottom: 8,
              alignItems: 'flex-start',
            }}
          >
            <span style={{ fontSize: 14 }}>{ic}</span>
            <span
              style={{
                color: C.white,
                fontSize: 14,
                fontFamily: 'Inter,system-ui,sans-serif',
              }}
            >
              {t}
            </span>
          </div>
        ))}
      </Card>

      <Card>
        <SLabel>Il Crew</SLabel>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          {USERS.map((name) => (
            <div
              key={name}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <div style={{ position: 'relative' }}>
                <Avatar name={name} size={46} />
                {name === user && (
                  <div
                    style={{
                      position: 'absolute',
                      bottom: -1,
                      right: -1,
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      background: C.accent,
                      border: `2px solid ${C.bg}`,
                      boxShadow: glow(C.accentGlow, 6),
                    }}
                  />
                )}
              </div>
              <div
                style={{
                  color: name === user ? C.accent : C.white,
                  fontSize: 11,
                  fontWeight: name === user ? 800 : 400,
                  textShadow:
                    name === user ? `0 0 8px ${C.accentGlow}` : 'none',
                  fontFamily: 'Inter,system-ui,sans-serif',
                }}
              >
                {name.split(' ')[0]}
              </div>
              {name === 'Costa' && (
                <div
                  style={{
                    fontSize: 9,
                    color: C.dimmed,
                    marginTop: -3,
                    fontFamily: 'Inter,system-ui,sans-serif',
                  }}
                >
                  in loco
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ── Route ─────────────────────────────────────────────────
function RouteScreen() {
  const [fp, setFp] = useState(1.75);
  const c1 = ((1050 * 13) / 100) * fp,
    c2 = c1 * 2,
    pp = c2 / 5;
  return (
    <div style={{ padding: '26px 16px 16px', position: 'relative', zIndex: 1 }}>
      <div style={{ marginBottom: 20 }}>
        <div
          style={{
            color: C.white,
            fontSize: 22,
            fontWeight: 900,
            marginBottom: 3,
            fontFamily: 'Orbitron,monospace',
            letterSpacing: 1,
          }}
        >
          ITINERARIO
        </div>
        <div
          style={{
            color: C.muted,
            fontSize: 13,
            fontFamily: 'Inter,system-ui,sans-serif',
          }}
        >
          Tombolo → Circuit de la Sarthe · ~1.050 km
        </div>
      </div>
      <Card glowColor={C.cyan} style={{ marginBottom: 14 }}>
        <SLabel>Calcolo carburante diesel</SLabel>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 14,
          }}
        >
          <span
            style={{
              color: C.white,
              fontSize: 14,
              fontFamily: 'Inter,system-ui,sans-serif',
            }}
          >
            Prezzo €/L
          </span>
          <input
            type="number"
            value={fp}
            step="0.05"
            min="1"
            max="3"
            onChange={(e) => setFp(parseFloat(e.target.value) || 1.75)}
            style={{
              width: 76,
              background: C.card2,
              color: C.cyan,
              border: `1px solid ${C.cyan}44`,
              borderRadius: 10,
              padding: '9px 10px',
              fontSize: 17,
              fontWeight: 800,
              textAlign: 'center',
              outline: 'none',
              boxShadow: `0 0 8px ${C.cyanGlow}`,
              fontFamily: 'Orbitron,monospace',
            }}
          />
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 8,
          }}
        >
          {[
            ['Solo andata', `€${c1.toFixed(0)}`, C.muted],
            ['A/R totale', `€${c2.toFixed(0)}`, C.cyan],
            ['A/R a testa', `€${pp.toFixed(0)}`, C.accent],
          ].map(([l, v, c]) => (
            <div
              key={l}
              style={{
                background: C.card2,
                borderRadius: 12,
                padding: '12px 6px',
                textAlign: 'center',
                border: `1px solid ${c}22`,
              }}
            >
              <div
                style={{
                  color: c,
                  fontSize: 19,
                  fontWeight: 900,
                  textShadow: `0 0 8px ${c}55`,
                  fontFamily: 'Orbitron,monospace',
                }}
              >
                {v}
              </div>
              <div
                style={{
                  color: C.muted,
                  fontSize: 10,
                  marginTop: 3,
                  fontFamily: 'Inter,system-ui,sans-serif',
                }}
              >
                {l}
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            color: C.dimmed,
            fontSize: 11,
            marginTop: 10,
            fontFamily: 'Inter,system-ui,sans-serif',
          }}
        >
          ⚠️ Pedaggi stimati: ~€80-100 A/R (Traforo + Francia)
        </div>
      </Card>
      {ROUTE_STOPS.map((s, i) => {
        const iw = s.type === 'warn',
          id = s.type === 'dest' || s.type === 'start',
          ac = id ? C.accent : iw ? C.red : C.border;
        return (
          <div key={s.id} style={{ display: 'flex', gap: 12 }}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: 36,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  background: `${ac}15`,
                  border: `1.5px solid ${ac}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 15,
                  flexShrink: 0,
                  boxShadow: id
                    ? glow(C.accentGlow, 8)
                    : iw
                    ? glow(C.redGlow, 6)
                    : 'none',
                }}
              >
                {s.e}
              </div>
              {i < ROUTE_STOPS.length - 1 && (
                <div
                  style={{
                    width: 1.5,
                    background: C.border,
                    flex: 1,
                    minHeight: 14,
                    margin: '3px 0',
                  }}
                />
              )}
            </div>
            <div
              style={{
                background: 'rgba(20,20,20,0.85)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: `1px solid ${
                  id ? C.accent + '33' : iw ? C.red + '22' : C.border
                }`,
                borderRadius: 14,
                padding: '11px 14px',
                marginBottom: 6,
                flex: 1,
                boxShadow: id
                  ? `0 0 10px ${C.accentGlow}`
                  : iw
                  ? `0 0 8px ${C.redGlow}`
                  : 'none',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 4,
                }}
              >
                <span
                  style={{
                    color: id ? C.accent : C.white,
                    fontWeight: 700,
                    fontSize: 14,
                    fontFamily: 'Inter,system-ui,sans-serif',
                  }}
                >
                  {s.loc}
                </span>
                <span
                  style={{
                    color: C.cyan,
                    fontSize: 13,
                    fontWeight: 700,
                    fontFamily: 'Orbitron,monospace',
                    textShadow: `0 0 6px ${C.cyanGlow}`,
                  }}
                >
                  {s.time}
                </span>
              </div>
              <div
                style={{
                  color: C.muted,
                  fontSize: 12,
                  marginTop: 3,
                  fontFamily: 'Inter,system-ui,sans-serif',
                }}
              >
                {s.note}
              </div>
            </div>
          </div>
        );
      })}
      <div
        style={{
          background: 'rgba(255,76,76,0.06)',
          border: `1px solid ${C.red}33`,
          borderRadius: 14,
          padding: 14,
          marginTop: 8,
        }}
      >
        <div
          style={{
            color: C.red,
            fontSize: 12,
            fontWeight: 800,
            marginBottom: 8,
            fontFamily: 'Inter,system-ui,sans-serif',
          }}
        >
          ⚠️ Note importanti
        </div>
        {[
          'Portare carta verde / assicurazione camper',
          'Traforo Monte Bianco: verificare altezza, prenotare online',
          'Tenere cash per pedaggi',
          'Ritorno: Dom 15 ~19:00 → Casa Lun 16 ~06:00',
        ].map((t) => (
          <div
            key={t}
            style={{
              color: '#ff9999',
              fontSize: 13,
              marginBottom: 5,
              fontFamily: 'Inter,system-ui,sans-serif',
            }}
          >
            • {t}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Spese ─────────────────────────────────────────────────
function SpesScreen({ user, expenses, onAddExpense, onDeleteExpense }) {
  const [tab, setTab] = useState('lista');
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({
    amount: '',
    desc: '',
    cat: 'carburante',
    paidBy: user,
    split: [...USERS],
  });
  const [saving, setSaving] = useState(false);

  const add = async () => {
    if (!form.amount || !form.desc || !form.split.length) return;
    setSaving(true);
    await onAddExpense({
      id: Date.now().toString(),
      amount: parseFloat(form.amount),
      description: form.desc,
      category: form.cat,
      paidBy: form.paidBy,
      splitBetween: form.split,
      date: new Date().toISOString(),
    });
    setSaving(false);
    setAdding(false);
    setForm({
      amount: '',
      desc: '',
      cat: 'carburante',
      paidBy: user,
      split: [...USERS],
    });
  };

  const bal = {};
  USERS.forEach((u) => (bal[u] = { paid: 0, owed: 0 }));
  expenses.forEach((e) => {
    bal[e.paidBy].paid += e.amount;
    const sh = e.amount / e.splitBetween.length;
    e.splitBetween.forEach((u) => {
      if (bal[u]) bal[u].owed += sh;
    });
  });
  USERS.forEach((u) => (bal[u].net = bal[u].paid - bal[u].owed));
  const sets = [];
  const dm = USERS.filter((u) => bal[u].net < -0.01)
    .map((u) => ({ name: u, net: bal[u].net }))
    .sort((a, b) => a.net - b.net)
    .map((x) => ({ ...x }));
  const cm = USERS.filter((u) => bal[u].net > 0.01)
    .map((u) => ({ name: u, net: bal[u].net }))
    .sort((a, b) => b.net - a.net)
    .map((x) => ({ ...x }));
  let di = 0,
    ci = 0;
  while (di < dm.length && ci < cm.length) {
    const a = Math.min(-dm[di].net, cm[ci].net);
    if (a > 0.01) sets.push({ from: dm[di].name, to: cm[ci].name, amount: a });
    dm[di].net += a;
    cm[ci].net -= a;
    if (Math.abs(dm[di].net) < 0.01) di++;
    if (Math.abs(cm[ci].net) < 0.01) ci++;
  }
  const total = expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div style={{ padding: '26px 16px 16px', position: 'relative', zIndex: 1 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 18,
        }}
      >
        <div>
          <div
            style={{
              color: C.white,
              fontSize: 22,
              fontWeight: 900,
              marginBottom: 2,
              fontFamily: 'Orbitron,monospace',
              letterSpacing: 1,
            }}
          >
            SPESE
          </div>
          <div
            style={{
              color: C.accent,
              fontSize: 28,
              fontWeight: 900,
              textShadow: glowT(C.accentGlow),
              fontFamily: 'Orbitron,monospace',
            }}
          >
            €{total.toFixed(2)}
          </div>
          <div
            style={{
              color: C.muted,
              fontSize: 12,
              marginTop: 2,
              fontFamily: 'Inter,system-ui,sans-serif',
            }}
          >
            media: €{(total / 6).toFixed(2)} a testa
          </div>
        </div>
        <FAB onClick={() => setAdding(true)} label="Aggiungi" />
      </div>
      <div
        style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}
      >
        {[
          ['lista', 'Lista'],
          ['saldi', 'Saldi'],
          ['pagamenti', 'Pagamenti'],
        ].map(([id, lbl]) => (
          <Pill
            key={id}
            label={lbl}
            active={tab === id}
            onClick={() => setTab(id)}
          />
        ))}
      </div>
      {tab === 'lista' &&
        (expenses.length === 0 ? (
          <div
            style={{
              color: C.muted,
              textAlign: 'center',
              padding: 60,
              fontSize: 15,
              fontFamily: 'Inter,system-ui,sans-serif',
            }}
          >
            Nessuna spesa ancora.
            <br />
            Premi + per aggiungere ⛽
          </div>
        ) : (
          [...expenses].reverse().map((e) => {
            const cat = EXPENSE_CATS.find((c) => c.id === e.category);
            return (
              <div
                key={e.id}
                style={{
                  background: 'rgba(20,20,20,0.85)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  border: `1px solid ${C.border}`,
                  borderRadius: 14,
                  padding: '13px 14px',
                  marginBottom: 8,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <div style={{ fontSize: 24, width: 36, textAlign: 'center' }}>
                  {cat?.e}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      color: C.white,
                      fontWeight: 700,
                      fontSize: 15,
                      fontFamily: 'Inter,system-ui,sans-serif',
                    }}
                  >
                    {e.description}
                  </div>
                  <div
                    style={{
                      color: C.muted,
                      fontSize: 12,
                      marginTop: 2,
                      fontFamily: 'Inter,system-ui,sans-serif',
                    }}
                  >
                    <span
                      style={{
                        color: USER_COLORS[e.paidBy] || C.muted,
                        fontWeight: 600,
                      }}
                    >
                      {e.paidBy}
                    </span>{' '}
                    · ÷{e.splitBetween.length}
                  </div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div
                    style={{
                      color: C.accent,
                      fontWeight: 900,
                      fontSize: 19,
                      textShadow: `0 0 8px ${C.accentGlow}`,
                      fontFamily: 'Orbitron,monospace',
                    }}
                  >
                    €{e.amount.toFixed(2)}
                  </div>
                  <button
                    onClick={() => onDeleteExpense(e.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: C.dimmed,
                      cursor: 'pointer',
                      fontSize: 12,
                      padding: 0,
                      marginTop: 2,
                      fontFamily: 'Inter,system-ui,sans-serif',
                      touchAction: 'manipulation',
                      WebkitTapHighlightColor: 'transparent',
                    }}
                  >
                    rimuovi
                  </button>
                </div>
              </div>
            );
          })
        ))}
      {tab === 'saldi' &&
        USERS.map((name) => {
          const b = bal[name],
            net = b.net;
          return (
            <div
              key={name}
              style={{
                background: 'rgba(20,20,20,0.85)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: `1px solid ${
                  net > 0.01
                    ? C.accent + '33'
                    : net < -0.01
                    ? C.red + '33'
                    : C.border
                }`,
                borderRadius: 14,
                padding: '13px 14px',
                marginBottom: 8,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                boxShadow:
                  net > 0.01
                    ? `0 0 10px ${C.accentGlow}`
                    : net < -0.01
                    ? `0 0 10px ${C.redGlow}`
                    : 'none',
              }}
            >
              <Avatar name={name} size={42} />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    color: name === user ? C.accent : C.white,
                    fontWeight: 700,
                    fontSize: 15,
                    fontFamily: 'Inter,system-ui,sans-serif',
                  }}
                >
                  {name}
                  {name === user ? ' (tu)' : ''}
                </div>
                <div
                  style={{
                    color: C.muted,
                    fontSize: 12,
                    marginTop: 2,
                    fontFamily: 'Inter,system-ui,sans-serif',
                  }}
                >
                  pagato €{b.paid.toFixed(2)} · quota €{b.owed.toFixed(2)}
                </div>
              </div>
              <div
                style={{
                  color: net >= 0 ? C.accent : C.red,
                  fontWeight: 900,
                  fontSize: 20,
                  textShadow: `0 0 8px ${net >= 0 ? C.accentGlow : C.redGlow}`,
                  fontFamily: 'Orbitron,monospace',
                }}
              >
                {net >= 0 ? '+' : ''}€{Math.abs(net).toFixed(2)}
              </div>
            </div>
          );
        })}
      {tab === 'pagamenti' &&
        (sets.length === 0 ? (
          <div
            style={{
              color: C.muted,
              textAlign: 'center',
              padding: 60,
              fontSize: 15,
              fontFamily: 'Inter,system-ui,sans-serif',
            }}
          >
            Tutti in pari! 🎉
          </div>
        ) : (
          <>
            {sets.map((s, i) => (
              <div
                key={i}
                style={{
                  background: 'rgba(20,20,20,0.85)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  border: `1px solid ${C.border}`,
                  borderRadius: 14,
                  padding: 14,
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <Avatar name={s.from} size={34} />
                  <span style={{ color: C.muted, fontSize: 16 }}>→</span>
                  <Avatar name={s.to} size={34} />
                  <span
                    style={{
                      color: C.white,
                      fontSize: 14,
                      fontWeight: 700,
                      fontFamily: 'Inter,system-ui,sans-serif',
                    }}
                  >
                    {s.from} → {s.to}
                  </span>
                  <div
                    style={{
                      flex: 1,
                      textAlign: 'right',
                      color: C.accent,
                      fontWeight: 900,
                      fontSize: 20,
                      textShadow: `0 0 8px ${C.accentGlow}`,
                      fontFamily: 'Orbitron,monospace',
                    }}
                  >
                    €{s.amount.toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </>
        ))}
      {adding && (
        <Modal title="Nuova spesa" onClose={() => setAdding(false)}>
          <div style={{ marginBottom: 16 }}>
            <FLabel>Importo (€)</FLabel>
            <Input
              type="number"
              placeholder="0.00"
              value={form.amount}
              onChange={(e) =>
                setForm((f) => ({ ...f, amount: e.target.value }))
              }
              large
            />
          </div>
          <div style={{ marginBottom: 16 }}>
            <FLabel>Descrizione</FLabel>
            <Input
              placeholder="es. Rifornimento A4"
              value={form.desc}
              onChange={(e) => setForm((f) => ({ ...f, desc: e.target.value }))}
            />
          </div>
          <div style={{ marginBottom: 16 }}>
            <FLabel>Categoria</FLabel>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {EXPENSE_CATS.map((c) => (
                <Pill
                  key={c.id}
                  label={`${c.e} ${c.label}`}
                  active={form.cat === c.id}
                  onClick={() => setForm((f) => ({ ...f, cat: c.id }))}
                />
              ))}
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <FLabel>Pagato da</FLabel>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {USERS.map((u) => (
                <Pill
                  key={u}
                  label={u}
                  active={form.paidBy === u}
                  color={USER_COLORS[u]}
                  onClick={() => setForm((f) => ({ ...f, paidBy: u }))}
                />
              ))}
            </div>
          </div>
          <div style={{ marginBottom: 22 }}>
            <FLabel>Dividi tra ({form.split.length})</FLabel>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {USERS.map((u) => {
                const s = form.split.includes(u);
                return (
                  <Pill
                    key={u}
                    label={u}
                    active={s}
                    color={USER_COLORS[u]}
                    onClick={() =>
                      setForm((f) => ({
                        ...f,
                        split: s
                          ? f.split.filter((x) => x !== u)
                          : [...f.split, u],
                      }))
                    }
                  />
                );
              })}
            </div>
          </div>
          <GlowBtn onClick={add} full disabled={saving}>
            {saving ? 'Salvataggio...' : 'Salva Spesa'}
          </GlowBtn>
        </Modal>
      )}
    </div>
  );
}

// ── Packing ───────────────────────────────────────────────
function PackingScreen({
  user,
  packing,
  onToggle,
  onAssign,
  onRemove,
  onAdd,
  onReset,
}) {
  const [filter, setFilter] = useState('tutti');
  const [openCat, setOpenCat] = useState(null);
  const [addModal, setAddModal] = useState(false);
  const [newItem, setNewItem] = useState({
    name: '',
    cat: 'custom',
    assigned: null,
  });

  const addItem = async () => {
    if (!newItem.name.trim()) return;
    await onAdd({
      id: `c_${Date.now()}`,
      name: newItem.name.trim(),
      cat: newItem.cat,
      assigned: newItem.assigned,
      packed: false,
      custom: true,
    });
    setNewItem({ name: '', cat: 'custom', assigned: null });
    setAddModal(false);
  };

  const packed = packing.filter((i) => i.packed).length;
  const pct = packing.length ? Math.round((packed / packing.length) * 100) : 0;
  const getItems = (catId) =>
    packing.filter(
      (i) =>
        i.cat === catId &&
        (filter === 'tutti' ||
          (filter === 'miei' && i.assigned === user) ||
          (filter === 'liberi' && !i.assigned))
    );

  return (
    <div style={{ padding: '26px 16px 16px', position: 'relative', zIndex: 1 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 14,
        }}
      >
        <div>
          <div
            style={{
              color: C.white,
              fontSize: 22,
              fontWeight: 900,
              marginBottom: 3,
              fontFamily: 'Orbitron,monospace',
              letterSpacing: 1,
            }}
          >
            PACKING
          </div>
          <div
            style={{
              color: C.muted,
              fontSize: 13,
              fontFamily: 'Inter,system-ui,sans-serif',
            }}
          >
            {packed}/{packing.length} pronti ·{' '}
            <span
              style={{
                color: C.accent,
                fontWeight: 700,
                textShadow: `0 0 6px ${C.accentGlow}`,
              }}
            >
              {pct}%
            </span>
          </div>
        </div>
        <FAB onClick={() => setAddModal(true)} label="Aggiungi" />
      </div>
      <div
        style={{
          background: C.card2,
          borderRadius: 8,
          height: 5,
          marginBottom: 16,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            background: `linear-gradient(90deg,${C.accent},#a8e000)`,
            borderRadius: 8,
            height: 5,
            width: `${pct}%`,
            transition: 'width 0.5s',
            boxShadow: glow(C.accentGlow, 5),
          }}
        />
      </div>
      <div
        style={{
          display: 'flex',
          gap: 6,
          marginBottom: 16,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        {[
          ['tutti', 'Tutti'],
          ['miei', 'Miei'],
          ['liberi', 'Non assegnati'],
        ].map(([id, lbl]) => (
          <Pill
            key={id}
            label={lbl}
            active={filter === id}
            onClick={() => setFilter(id)}
          />
        ))}
        <button
          onClick={() => {
            if (window.confirm('Reset packing list?')) onReset();
          }}
          style={{
            background: 'transparent',
            border: `1px solid ${C.dimmed}`,
            borderRadius: 20,
            padding: '8px 12px',
            fontSize: 12,
            color: C.dimmed,
            cursor: 'pointer',
            marginLeft: 'auto',
            touchAction: 'manipulation',
            WebkitTapHighlightColor: 'transparent',
            fontFamily: 'Inter,system-ui,sans-serif',
          }}
        >
          reset
        </button>
      </div>
      {PACKING_CATS.map((cat) => {
        const items = getItems(cat.id);
        if (!items.length) return null;
        const cp = items.filter((i) => i.packed).length,
          isOpen = openCat === cat.id,
          done = cp === items.length;
        return (
          <div key={cat.id} style={{ marginBottom: 8 }}>
            <button
              onClick={() => setOpenCat(isOpen ? null : cat.id)}
              style={{
                width: '100%',
                background: 'rgba(20,20,20,0.85)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: `1.5px solid ${
                  done ? C.accent + '55' : isOpen ? C.accent + '22' : C.border
                }`,
                borderRadius: isOpen ? '16px 16px 0 0' : 16,
                padding: '14px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer',
                boxShadow: done
                  ? `0 0 14px ${C.accentGlow}`
                  : isOpen
                  ? `0 0 6px ${C.accentGlow}`
                  : 'none',
                transition: 'all 0.2s',
                touchAction: 'manipulation',
                WebkitTapHighlightColor: 'transparent',
              }}
            >
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 19 }}>{cat.e}</span>
                <span
                  style={{
                    color: done ? C.accent : C.white,
                    fontWeight: 700,
                    fontSize: 14,
                    textShadow: done ? `0 0 8px ${C.accentGlow}` : 'none',
                    fontFamily: 'Inter,system-ui,sans-serif',
                  }}
                >
                  {cat.label}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: 3 }}>
                  {items.slice(0, 8).map((i) => (
                    <div
                      key={i.id}
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: i.packed ? C.accent : C.dimmed,
                        boxShadow: i.packed
                          ? `0 0 4px ${C.accentGlow}`
                          : 'none',
                        transition: 'all 0.2s',
                      }}
                    />
                  ))}
                  {items.length > 8 && (
                    <span
                      style={{ color: C.muted, fontSize: 9, marginLeft: 1 }}
                    >
                      +{items.length - 8}
                    </span>
                  )}
                </div>
                <span
                  style={{
                    color: done ? C.accent : C.muted,
                    fontSize: 13,
                    fontWeight: 700,
                    fontFamily: 'Inter,system-ui,sans-serif',
                  }}
                >
                  {cp}/{items.length}
                </span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  style={{
                    transform: isOpen ? 'rotate(180deg)' : 'none',
                    transition: 'transform 0.2s',
                  }}
                >
                  <polyline
                    points="1,4 6,9 11,4"
                    fill="none"
                    stroke={C.muted}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </button>
            {isOpen && (
              <div
                style={{
                  background: 'rgba(12,12,12,0.92)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  border: `1px solid ${C.border}`,
                  borderTop: 'none',
                  borderRadius: '0 0 16px 16px',
                  overflow: 'hidden',
                }}
              >
                {items.map((item, idx) => (
                  <div
                    key={item.id}
                    style={{
                      padding: '12px 14px',
                      borderBottom:
                        idx < items.length - 1
                          ? `1px solid ${C.border}22`
                          : 'none',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 10,
                      }}
                    >
                      <div style={{ paddingTop: 2 }}>
                        <Checkbox
                          checked={item.packed}
                          onChange={() => onToggle(item)}
                        />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            color: item.packed ? C.muted : C.white,
                            fontSize: 14,
                            textDecoration: item.packed
                              ? 'line-through'
                              : 'none',
                            fontWeight: 500,
                            fontFamily: 'Inter,system-ui,sans-serif',
                          }}
                        >
                          {item.name}
                        </div>
                        <div
                          style={{
                            marginTop: 5,
                            display: 'flex',
                            gap: 5,
                            flexWrap: 'wrap',
                            alignItems: 'center',
                          }}
                        >
                          {item.assigned && item.assigned !== 'ognuno' && (
                            <span
                              style={{
                                background: `${
                                  USER_COLORS[item.assigned] || '#888'
                                }20`,
                                color: USER_COLORS[item.assigned] || '#888',
                                fontSize: 12,
                                padding: '3px 10px',
                                borderRadius: 10,
                                fontWeight: 700,
                                border: `1px solid ${
                                  USER_COLORS[item.assigned] || '#888'
                                }44`,
                                fontFamily: 'Inter,system-ui,sans-serif',
                              }}
                            >
                              {item.assigned}
                            </span>
                          )}
                          {item.assigned === 'ognuno' && (
                            <span
                              style={{
                                color: C.dimmed,
                                fontSize: 12,
                                fontFamily: 'Inter,system-ui,sans-serif',
                              }}
                            >
                              ognuno il proprio
                            </span>
                          )}
                          {!item.assigned && (
                            <>
                              <span
                                style={{
                                  color: C.red,
                                  fontSize: 11,
                                  fontWeight: 600,
                                  fontFamily: 'Inter,system-ui,sans-serif',
                                }}
                              >
                                non assegnato
                              </span>
                              {USERS.slice(0, 5).map((u) => (
                                <button
                                  key={u}
                                  onClick={() => onAssign(item, u)}
                                  style={{
                                    background: `${USER_COLORS[u]}15`,
                                    color: USER_COLORS[u],
                                    border: `1px solid ${USER_COLORS[u]}44`,
                                    borderRadius: 10,
                                    padding: '3px 9px',
                                    fontSize: 11,
                                    cursor: 'pointer',
                                    fontWeight: 600,
                                    touchAction: 'manipulation',
                                    WebkitTapHighlightColor: 'transparent',
                                    fontFamily: 'Inter,system-ui,sans-serif',
                                  }}
                                >
                                  +{u.split(' ')[0]}
                                </button>
                              ))}
                            </>
                          )}
                          {item.assigned && item.assigned !== 'ognuno' && (
                            <button
                              onClick={() => onAssign(item, null)}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: C.dimmed,
                                fontSize: 11,
                                cursor: 'pointer',
                                padding: '0 2px',
                                touchAction: 'manipulation',
                                WebkitTapHighlightColor: 'transparent',
                                fontFamily: 'Inter,system-ui,sans-serif',
                              }}
                            >
                              ✕
                            </button>
                          )}
                          <button onClick={()=>onRemove(item.id)} style={{background:"none",border:"none",color:C.red,fontSize:16,cursor:"pointer",touchAction:"manipulation",WebkitTapHighlightColor:"transparent"}}>🗑️</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
      {addModal && (
        <Modal title="Aggiungi alla lista" onClose={() => setAddModal(false)}>
          <div style={{ marginBottom: 16 }}>
            <FLabel>Nome dell'oggetto</FLabel>
            <Input
              placeholder="es. Vino rosso, telo mare..."
              value={newItem.name}
              onChange={(e) =>
                setNewItem((n) => ({ ...n, name: e.target.value }))
              }
            />
          </div>
          <div style={{ marginBottom: 16 }}>
            <FLabel>Categoria</FLabel>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {PACKING_CATS.map((c) => (
                <Pill
                  key={c.id}
                  label={`${c.e} ${c.label}`}
                  active={newItem.cat === c.id}
                  onClick={() => setNewItem((n) => ({ ...n, cat: c.id }))}
                />
              ))}
            </div>
          </div>
          <div style={{ marginBottom: 24 }}>
            <FLabel>Assegna a (opzionale)</FLabel>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              <Pill
                label="Nessuno"
                active={!newItem.assigned}
                onClick={() => setNewItem((n) => ({ ...n, assigned: null }))}
              />
              {USERS.map((u) => (
                <Pill
                  key={u}
                  label={u}
                  active={newItem.assigned === u}
                  color={USER_COLORS[u]}
                  onClick={() =>
                    setNewItem((n) => ({
                      ...n,
                      assigned: n.assigned === u ? null : u,
                    }))
                  }
                />
              ))}
            </div>
          </div>
          <GlowBtn onClick={addItem} full disabled={!newItem.name.trim()}>
            Aggiungi ✓
          </GlowBtn>
        </Modal>
      )}
    </div>
  );
}

// ── Le Mans ───────────────────────────────────────────────
function LeMansScreen() {
  const [openTip, setOpenTip] = useState(null);
  const tips = [
    {
      t: 'Arrivo e parcheggio camper',
      e: '🅿️',
      b: 'Zone camping dedicate. Entrare dal Gate principale seguendo la segnaletica Camping. Arrivare venerdì presto per posto vicino alla pista. Portare tutta la documentazione del veicolo.',
    },
    {
      t: 'Cibo in circuito',
      e: '🍕',
      b: 'Opzioni limitate e costose. Il camper è la soluzione migliore. Pasta, BBQ e scorte proprie sono la scelta vincente. Stand con code lunghe e prezzi alti.',
    },
    {
      t: 'Migliori punti di vista',
      e: '👁️',
      b: 'Dunlop Bridge (iconico, foto), Ford Chicanes (sorpassi), Porsche Curves (spettacolare di notte), Rettilineo Mulsanne (velocità max), Pit Lane/Traguardo (atmosfera totale).',
    },
    {
      t: 'Gara notturna — tips',
      e: '🌙',
      b: 'Tappi orecchie obbligatori! Più strati di vestiti (freddo dopo mezzanotte). Torcia frontale per muoversi nel buio. Thermos con bevande calde. Tieni aperto il live timing sul telefono.',
    },
    {
      t: 'Fan Zone & attività',
      e: '🎪',
      b: 'Le Mans Village: merch ufficiale, simulatori, esposizioni. Driver autograph sessions (orari sul sito ACO). Classic car display e parata storiche.',
    },
  ];
  return (
    <div style={{ padding: '26px 16px 16px', position: 'relative', zIndex: 1 }}>
      <div
        style={{
          color: C.white,
          fontSize: 22,
          fontWeight: 900,
          marginBottom: 4,
          fontFamily: 'Orbitron,monospace',
          letterSpacing: 1,
        }}
      >
        LE MANS
      </div>
      <div
        style={{
          color: C.muted,
          fontSize: 13,
          marginBottom: 18,
          fontFamily: 'Inter,system-ui,sans-serif',
        }}
      >
        Race weekend 10–16 Giugno 2026
      </div>
      <div
        style={{
          background: `linear-gradient(135deg,${C.accent}14,rgba(0,209,255,0.06))`,
          border: `1.5px solid ${C.accent}44`,
          borderRadius: 18,
          padding: 20,
          marginBottom: 18,
          boxShadow: `0 0 28px ${C.accentGlow}`,
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: 8,
            alignItems: 'center',
            marginBottom: 4,
          }}
        >
          <div
            style={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              background: C.red,
              boxShadow: glow(C.redGlow, 6),
            }}
          />
          <div
            style={{
              color: C.white,
              fontWeight: 900,
              fontSize: 17,
              fontFamily: 'Orbitron,monospace',
              letterSpacing: 0.5,
            }}
          >
            LIVE TIMING
          </div>
        </div>
        <div
          style={{
            color: C.muted,
            fontSize: 13,
            marginBottom: 16,
            fontFamily: 'Inter,system-ui,sans-serif',
          }}
        >
          Segui la gara sul sito ufficiale ACO
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <a
            href="https://www.24h-lemans.com/en/race/live-timing.html"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: C.accent,
              color: C.dark,
              borderRadius: 14,
              padding: '15px',
              textAlign: 'center',
              fontWeight: 900,
              fontSize: 15,
              textDecoration: 'none',
              display: 'block',
              boxShadow: glow(C.accentGlow, 12),
              fontFamily: 'Orbitron,monospace',
              letterSpacing: 1,
            }}
          >
            ▶ APRI LIVE TIMING
          </a>
          <a
            href="https://www.24h-lemans.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: 'transparent',
              color: C.accent,
              border: `1.5px solid ${C.accent}55`,
              borderRadius: 14,
              padding: '13px',
              textAlign: 'center',
              fontWeight: 700,
              fontSize: 13,
              textDecoration: 'none',
              display: 'block',
              fontFamily: 'Inter,system-ui,sans-serif',
            }}
          >
            Sito Ufficiale 24h Le Mans →
          </a>
        </div>
      </div>
      <Card style={{ marginBottom: 16 }}>
        <SLabel>Programma race weekend</SLabel>
        {SCHEDULE.map((day) => (
          <div key={day.date} style={{ marginBottom: 14 }}>
            <div
              style={{
                color: C.cyan,
                fontSize: 12,
                fontWeight: 800,
                marginBottom: 6,
                textShadow: `0 0 8px ${C.cyanGlow}`,
                fontFamily: 'Inter,system-ui,sans-serif',
              }}
            >
              {day.date}
            </div>
            {day.events.map((ev) => (
              <div
                key={ev.name}
                style={{
                  background: ev.hi ? `${C.accent}10` : C.card2,
                  border: `1px solid ${ev.hi ? C.accent + '44' : C.border}`,
                  borderRadius: 10,
                  padding: '10px 12px',
                  marginBottom: 4,
                  display: 'flex',
                  gap: 10,
                  boxShadow: ev.hi ? `0 0 8px ${C.accentGlow}` : 'none',
                }}
              >
                <div
                  style={{
                    color: C.muted,
                    fontSize: 12,
                    width: 64,
                    flexShrink: 0,
                    marginTop: 1,
                    fontFamily: 'Inter,system-ui,sans-serif',
                  }}
                >
                  {ev.time}
                </div>
                <div>
                  <div
                    style={{
                      color: ev.hi ? C.accent : C.white,
                      fontWeight: ev.hi ? 800 : 500,
                      fontSize: 14,
                      textShadow: ev.hi ? `0 0 6px ${C.accentGlow}` : 'none',
                      fontFamily: 'Inter,system-ui,sans-serif',
                    }}
                  >
                    {ev.name}
                  </div>
                  {ev.desc && (
                    <div
                      style={{
                        color: C.muted,
                        fontSize: 12,
                        marginTop: 1,
                        fontFamily: 'Inter,system-ui,sans-serif',
                      }}
                    >
                      {ev.desc}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}
      </Card>
      <SLabel>Guida al circuito</SLabel>
      {tips.map((tip, i) => (
        <div key={i} style={{ marginBottom: 6 }}>
          <button
            onClick={() => setOpenTip(openTip === i ? null : i)}
            style={{
              width: '100%',
              background: 'rgba(20,20,20,0.85)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              border: `1.5px solid ${
                openTip === i ? C.accent + '44' : C.border
              }`,
              borderRadius: openTip === i ? '14px 14px 0 0' : 14,
              padding: '13px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              cursor: 'pointer',
              boxShadow: openTip === i ? `0 0 12px ${C.accentGlow}` : 'none',
              transition: 'all 0.2s',
              touchAction: 'manipulation',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span style={{ fontSize: 17 }}>{tip.e}</span>
              <span
                style={{
                  color: openTip === i ? C.accent : C.white,
                  fontWeight: 700,
                  fontSize: 14,
                  fontFamily: 'Inter,system-ui,sans-serif',
                }}
              >
                {tip.t}
              </span>
            </div>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              style={{
                transform: openTip === i ? 'rotate(180deg)' : 'none',
                transition: 'transform 0.2s',
                flexShrink: 0,
              }}
            >
              <polyline
                points="1,4 6,9 11,4"
                fill="none"
                stroke={C.muted}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          {openTip === i && (
            <div
              style={{
                background: 'rgba(10,10,10,0.92)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: `1px solid ${C.border}`,
                borderTop: 'none',
                borderRadius: '0 0 14px 14px',
                padding: '13px 16px',
                color: C.muted,
                fontSize: 14,
                lineHeight: 1.7,
                fontFamily: 'Inter,system-ui,sans-serif',
              }}
            >
              {tip.b}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Bottom Nav ────────────────────────────────────────────
const NAV_ICONS = {
  home: (
    <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
      <path
        d="M3 9.5L10 3l7 6.5V17a1 1 0 01-1 1H5a1 1 0 01-1-1V9.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 18v-5h6v5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  route: (
    <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
      <circle cx="5" cy="5" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="15" cy="15" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M5 7v2c0 2 2 3 4 3h2c2 0 4 1 4 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  spese: (
    <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
      <rect
        x="2"
        y="5"
        width="16"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M2 9h16" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="6" cy="13" r="1" fill="currentColor" />
    </svg>
  ),
  packing: (
    <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
      <rect
        x="3"
        y="8"
        width="14"
        height="10"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M7 8V6a3 3 0 016 0v2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M7 13h6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  lemans: (
    <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
      <path
        d="M3 17L10 3l7 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 12h9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
};
function BottomNav({ screen, setScreen }) {
  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'route', label: 'Route' },
    { id: 'spese', label: 'Spese' },
    { id: 'packing', label: 'Packing' },
    { id: 'lemans', label: 'Le Mans' },
  ];
  return (
    <div
      style={{
        background: 'rgba(10,10,10,0.96)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: `1px solid ${C.border}`,
        display: 'flex',
        flexShrink: 0,
      }}
    >
      {tabs.map((t) => {
        const active = screen === t.id;
        return (
          <button
            key={t.id}
            onClick={() => setScreen(t.id)}
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              cursor: 'pointer',
              padding: '10px 4px 14px',
              position: 'relative',
              touchAction: 'manipulation',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            {active && (
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 36,
                  height: 2,
                  borderRadius: '0 0 4px 4px',
                  background: C.accent,
                  boxShadow: glow(C.accentGlow, 8),
                }}
              />
            )}
            <div
              style={{
                color: active ? C.accent : C.dimmed,
                transition: 'color 0.15s',
                filter: active
                  ? `drop-shadow(0 0 4px ${C.accentGlow})`
                  : 'none',
              }}
            >
              {NAV_ICONS[t.id]}
            </div>
            <span
              style={{
                fontSize: 10,
                color: active ? C.accent : C.dimmed,
                fontWeight: active ? 800 : 400,
                letterSpacing: 0.3,
                fontFamily: 'Inter,system-ui,sans-serif',
              }}
            >
              {t.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ── Root ──────────────────────────────────────────────────
export default function App() {
  useFonts();

  const [user, setUser] = useState(() => {
    try {
      return localStorage.getItem('lemans_user');
    } catch {
      return null;
    }
  });
  const [screen, setScreen] = useState('home');
  const [expenses, setExpenses] = useState([]);
  const [packing, setPacking] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncStatus, setSyncStatus] = useState('ok');
  const initialized = useRef(false);

  // iOS dvh fix
  useEffect(() => {
    const set = () =>
      document.documentElement.style.setProperty(
        '--vh',
        `${window.innerHeight * 0.01}px`
      );
    set();
    window.addEventListener('resize', set);
    return () => window.removeEventListener('resize', set);
  }, []);

  // Save user to localStorage
  useEffect(() => {
    try {
      if (user) localStorage.setItem('lemans_user', user);
      else localStorage.removeItem('lemans_user');
    } catch {}
  }, [user]);

  // ── Load initial data ──────────────────────────────────
  useEffect(() => {
    if (!user || initialized.current) return;
    initialized.current = true;
    const load = async () => {
      setSyncStatus('loading');
      try {
        // Load expenses
        const { data: expData, error: expErr } = await supabase
          .from('expenses')
          .select('*')
          .order('date', { ascending: true });
        if (!expErr) setExpenses((expData || []).map(fromDbExpense));

        // Load packing — seed if empty
        const { data: packData, error: packErr } = await supabase
          .from('packing_items')
          .select('*');
        if (!packErr) {
          if (packData && packData.length > 0) {
            setPacking(packData);
          } else {
            // First time: seed the DB with initial packing list
            const { error: seedErr } = await supabase
              .from('packing_items')
              .insert(INITIAL_PACKING.map(toDbPacking));
            if (!seedErr) setPacking(INITIAL_PACKING);
          }
        }
        setSyncStatus('ok');
      } catch (e) {
        setSyncStatus('error');
        // Fallback to localStorage
        try {
          const s = JSON.parse(localStorage.getItem('lemans_packing'));
          if (s?.length) setPacking(s);
          else setPacking(INITIAL_PACKING);
          const e2 = JSON.parse(
            localStorage.getItem('lemans_expenses') || '[]'
          );
          setExpenses(e2);
        } catch {}
      }
      setLoading(false);
    };
    load();
  }, [user]);

  // ── Real-time subscriptions ────────────────────────────
  useEffect(() => {
    if (!user) return;
    const expCh = supabase
      .channel('expenses-rt')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'expenses' },
        (payload) => setExpenses((p) => [...p, fromDbExpense(payload.new)])
      )
      .on(
        'postgres_changes',
        { event: 'DELETE', schema: 'public', table: 'expenses' },
        (payload) =>
          setExpenses((p) => p.filter((e) => e.id !== payload.old.id))
      )
      .subscribe();

    const packCh = supabase
      .channel('packing-rt')
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'packing_items' },
        (payload) =>
          setPacking((p) =>
            p.map((i) => (i.id === payload.new.id ? payload.new : i))
          )
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'packing_items' },
        (payload) =>
          setPacking((p) => {
            if (p.find((i) => i.id === payload.new.id)) return p;
            return [...p, payload.new];
          })
      )
      .on(
        'postgres_changes',
        { event: 'DELETE', schema: 'public', table: 'packing_items' },
        (payload) => setPacking((p) => p.filter((i) => i.id !== payload.old.id))
      )
      .subscribe();

    return () => {
      supabase.removeChannel(expCh);
      supabase.removeChannel(packCh);
    };
  }, [user]);

  // ── Expense handlers ──────────────────────────────────
  const handleAddExpense = useCallback(async (exp) => {
    setExpenses((p) => [...p, exp]); // optimistic
    const { error } = await supabase.from('expenses').insert(toDbExpense(exp));
    if (error) {
      setExpenses((p) => p.filter((e) => e.id !== exp.id));
      setSyncStatus('error');
    }
  }, []);

  const handleDeleteExpense = useCallback(async (id) => {
    setExpenses((p) => p.filter((e) => e.id !== id)); // optimistic
    const { error } = await supabase.from('expenses').delete().eq('id', id);
    if (error) setSyncStatus('error');
  }, []);

  // ── Packing handlers ──────────────────────────────────
  const handleToggle = useCallback(async (item) => {
    const updated = { ...item, packed: !item.packed };
    setPacking((p) => p.map((i) => (i.id === item.id ? updated : i))); // optimistic
    const { error } = await supabase
      .from('packing_items')
      .update({ packed: updated.packed, updated_at: new Date().toISOString() })
      .eq('id', item.id);
    if (error) {
      setPacking((p) => p.map((i) => (i.id === item.id ? item : i)));
      setSyncStatus('error');
    }
  }, []);

  const handleAssign = useCallback(async (item, assignee) => {
    const updated = { ...item, assigned: assignee };
    setPacking((p) => p.map((i) => (i.id === item.id ? updated : i)));
    const { error } = await supabase
      .from('packing_items')
      .update({ assigned: assignee, updated_at: new Date().toISOString() })
      .eq('id', item.id);
    if (error) setSyncStatus('error');
  }, []);

  const handleAddPackingItem = useCallback(async (item) => {
    setPacking((p) => [...p, item]);
    const { error } = await supabase
      .from('packing_items')
      .insert(toDbPacking(item));
    if (error) {
      setPacking((p) => p.filter((i) => i.id !== item.id));
      setSyncStatus('error');
    }
  }, []);

  const handleRemovePackingItem = useCallback(async (id) => {
    if (!window.confirm('Rimuovere questo item?')) return;
    setPacking((p) => p.filter((i) => i.id !== id));
    const { error } = await supabase
      .from('packing_items')
      .delete()
      .eq('id', id);
    if (error) setSyncStatus('error');
  }, []);

  const handleResetPacking = useCallback(async () => {
    setPacking(INITIAL_PACKING);
    await supabase.from('packing_items').delete().neq('id', '__never__');
    await supabase
      .from('packing_items')
      .insert(INITIAL_PACKING.map(toDbPacking));
  }, []);

  const handleSetUser = useCallback((u) => {
    setUser(u);
    setScreen('home');
    initialized.current = false;
  }, []);

  if (!user) return <NamePicker onSelect={handleSetUser} />;

  if (loading)
    return (
      <div
        style={{
          minHeight: '100dvh',
          background: C.bg,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
        }}
      >
        <div
          style={{
            fontSize: 48,
            filter: 'drop-shadow(0 0 18px rgba(197,241,53,0.5))',
          }}
        >
          🏁
        </div>
        <div
          style={{
            color: C.accent,
            fontSize: 16,
            fontFamily: 'Orbitron,monospace',
            letterSpacing: 2,
            textShadow: glowT(C.accentGlow),
          }}
        >
          CARICAMENTO...
        </div>
        <div
          style={{
            color: C.muted,
            fontSize: 13,
            fontFamily: 'Inter,system-ui,sans-serif',
          }}
        >
          Connessione al server
        </div>
      </div>
    );

  return (
    <div
      style={{
        background: C.bg,
        width: '100%',
        maxWidth: 500,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        height: '100dvh',
        fontFamily: 'Inter,system-ui,-apple-system,sans-serif',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <ScreenBg screen={screen} />
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          WebkitOverflowScrolling: 'touch',
          overscrollBehavior: 'contain',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {screen === 'home' && (
          <HomeScreen
            user={user}
            expenses={expenses}
            packing={packing}
            setUser={setUser}
            syncStatus={syncStatus}
          />
        )}
        {screen === 'route' && <RouteScreen />}
        {screen === 'spese' && (
          <SpesScreen
            user={user}
            expenses={expenses}
            onAddExpense={handleAddExpense}
            onDeleteExpense={handleDeleteExpense}
          />
        )}
        {screen === 'packing' && (
          <PackingScreen
            user={user}
            packing={packing}
            onToggle={handleToggle}
            onAssign={handleAssign}
            onAdd={handleAddPackingItem}
            onRemove={handleRemovePackingItem}
            onReset={handleResetPacking}
          />
        )}
        {screen === 'lemans' && <LeMansScreen />}
      </div>
      <BottomNav screen={screen} setScreen={setScreen} />
    </div>
  );
}
