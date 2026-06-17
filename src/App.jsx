import { useState, useEffect } from "react";

const C = {
  navy: "#1B2B4B", navyLight: "#243656", gold: "#C9A84C", goldLight: "#E2C06E",
  cream: "#F7F3EC", text: "#1B2B4B", muted: "#7A8599", green: "#2E7D52", white: "#FFFFFF",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Inter', sans-serif; background: ${C.cream}; color: ${C.text}; }
  .app { max-width: 430px; margin: 0 auto; min-height: 100vh; position: relative; overflow: hidden; }

  .screen { padding: 32px 24px; min-height: 100vh; display: flex; flex-direction: column; }
  .screen-dark { background: ${C.navy}; color: ${C.white}; }
  .screen-light { background: ${C.cream}; color: ${C.text}; }

  .logo-text { font-size: 13px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; opacity: 0.6; margin-bottom: auto; }
  .welcome-number { font-size: 96px; font-weight: 900; line-height: 1; color: ${C.gold}; margin: auto 0 8px; }
  .welcome-title { font-size: 32px; font-weight: 900; line-height: 1.1; color: ${C.white}; }
  .welcome-sub { font-size: 15px; color: rgba(255,255,255,0.65); margin-top: 12px; line-height: 1.6; }
  .welcome-tagline { font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: ${C.gold}; text-transform: uppercase; margin-top: 32px; }

  .step-label { font-size: 13px; font-weight: 600; color: ${C.gold}; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 8px; }
  .step-title { font-size: 26px; font-weight: 900; color: ${C.white}; line-height: 1.2; margin-bottom: 8px; }
  .step-sub { font-size: 14px; color: rgba(255,255,255,0.6); line-height: 1.6; margin-bottom: 32px; }
  .step-title-dark { font-size: 26px; font-weight: 900; color: ${C.text}; line-height: 1.2; margin-bottom: 8px; }
  .step-sub-dark { font-size: 14px; color: ${C.muted}; line-height: 1.6; margin-bottom: 32px; }

  .field { margin-bottom: 16px; }
  .field label { display: block; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ${C.gold}; margin-bottom: 8px; }
  .field label.dark { color: ${C.navy}; }
  .field input, .field select { width: 100%; padding: 14px 16px; border-radius: 10px; font-size: 15px; font-family: inherit; outline: none; transition: all 0.2s; }
  .field input.on-dark, .field select.on-dark { background: rgba(255,255,255,0.08); border: 1.5px solid rgba(255,255,255,0.15); color: ${C.white}; }
  .field input.on-dark:focus, .field select.on-dark:focus { border-color: ${C.gold}; background: rgba(255,255,255,0.12); }
  .field input.on-dark::placeholder { color: rgba(255,255,255,0.3); }
  .field input.on-light, .field select.on-light { background: ${C.white}; border: 1.5px solid #DDD8CE; color: ${C.text}; }
  .field input.on-light:focus, .field select.on-light:focus { border-color: ${C.navy}; }
  .field select.on-dark option { background: ${C.navy}; color: ${C.white}; }
  .field .input-prefix { position: relative; }
  .field .input-prefix span { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-size: 15px; font-weight: 600; color: rgba(255,255,255,0.4); }
  .field .input-prefix.light span { color: ${C.muted}; }
  .field .input-prefix input { padding-left: 28px; }
  .field .hint { font-size: 12px; color: rgba(255,255,255,0.4); margin-top: 6px; }
  .field-error { font-size: 12px; color: #E86E5E; margin-top: 6px; }

  .meta-card { background: rgba(255,255,255,0.06); border: 1.5px solid rgba(255,255,255,0.1); border-radius: 14px; padding: 16px; margin-bottom: 12px; }
  .meta-card-title { font-size: 13px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 4px; }
  .meta-card-desc { font-size: 12px; opacity: 0.5; margin-bottom: 12px; }
  .optional-badge { font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; background: rgba(201,168,76,0.15); color: ${C.gold}; padding: 2px 8px; border-radius: 20px; margin-left: 8px; }

  .btn { width: 100%; padding: 16px; border-radius: 12px; font-size: 16px; font-weight: 700; cursor: pointer; border: none; transition: all 0.15s; font-family: inherit; }
  .btn-gold { background: ${C.gold}; color: ${C.navy}; }
  .btn-gold:hover { background: ${C.goldLight}; }
  .btn-outline-dark { background: transparent; border: 1.5px solid #DDD8CE; color: ${C.muted}; font-size: 14px; padding: 12px; margin-top: 8px; font-family: inherit; width: 100%; cursor: pointer; border-radius: 12px; }
  .btn-area { margin-top: auto; padding-top: 24px; }

  .dots { display: flex; gap: 6px; margin-bottom: 32px; }
  .dot { width: 6px; height: 6px; border-radius: 3px; background: rgba(255,255,255,0.2); transition: all 0.3s; }
  .dot.active { width: 20px; background: ${C.gold}; }
  .dot.done { background: rgba(201,168,76,0.5); }

  .dash { background: ${C.cream}; min-height: 100vh; }
  .dash-header { background: ${C.navy}; padding: 20px 24px 0; }
  .dash-top { display: flex; justify-content: space-between; align-items: center; padding-bottom: 20px; }
  .dash-greeting { font-size: 13px; color: rgba(255,255,255,0.5); }
  .dash-name { font-size: 17px; font-weight: 700; color: ${C.white}; }

  .dash-card { background: ${C.navyLight}; border-radius: 20px 20px 0 0; padding: 24px; }
  .status-pill { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 20px; font-size: 12px; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; margin-bottom: 16px; }
  .status-red { background: rgba(217,79,61,0.15); color: #E86E5E; }
  .status-yellow { background: rgba(232,160,32,0.15); color: #F4C24A; }
  .status-green { background: rgba(46,125,82,0.15); color: #4DAF7C; }

  .total-label { font-size: 12px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(255,255,255,0.4); margin-bottom: 4px; }
  .total-amount { font-size: 42px; font-weight: 900; color: ${C.white}; line-height: 1; }
  .total-meta { font-size: 13px; color: rgba(255,255,255,0.45); margin-top: 6px; }
  .total-meta span { color: ${C.gold}; font-weight: 700; }

  .road-wrap { margin: 24px 0 8px; }
  .road-track { height: 8px; background: rgba(255,255,255,0.08); border-radius: 4px; overflow: hidden; }
  .road-fill { height: 100%; background: linear-gradient(90deg, ${C.gold} 0%, ${C.goldLight} 100%); border-radius: 4px; transition: width 0.8s cubic-bezier(0.34,1.56,0.64,1); }
  .road-pct { font-size: 32px; font-weight: 900; color: ${C.gold}; margin-top: 12px; }
  .road-pct span { font-size: 16px; font-weight: 600; color: rgba(255,255,255,0.4); }

  /* COUNTDOWN */
  .countdown-card { margin: 16px 24px 0; background: ${C.white}; border-radius: 18px; padding: 20px 20px 18px; }
  .cd-title { font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: ${C.muted}; margin-bottom: 14px; }
  .cd-counters { display: flex; gap: 12px; margin-bottom: 14px; }
  .cd-box { flex: 1; background: ${C.cream}; border-radius: 14px; padding: 18px 12px 14px; display: flex; flex-direction: column; align-items: center; gap: 6px; }
  .cd-number { font-size: 58px; font-weight: 900; color: ${C.navy}; line-height: 1; letter-spacing: -2px; }
  .cd-unit { font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ${C.muted}; }
  .cd-msg { border-radius: 10px; padding: 11px 14px; font-size: 13px; font-weight: 600; line-height: 1.5; display: flex; align-items: flex-start; gap: 8px; }
  .cd-msg-green { background: rgba(46,125,82,0.08); color: #1a5c33; }
  .cd-msg-red { background: rgba(217,79,61,0.08); color: #8B1A0A; }
  .cd-msg-gold { background: rgba(201,168,76,0.12); color: #7A5C00; }
  .cd-msg-muted { background: ${C.cream}; color: ${C.muted}; }

  .toast-overlay { position: fixed; inset: 0; background: rgba(27,43,75,0.75); backdrop-filter: blur(6px); z-index: 200; display: flex; align-items: flex-end; }
  .toast-card { background: ${C.cream}; border-radius: 28px 28px 0 0; padding: 32px 24px 44px; width: 100%; max-width: 430px; margin: 0 auto; animation: slideUp 0.35s cubic-bezier(0.34,1.56,0.64,1); }
  @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
  .toast-handle { width: 40px; height: 4px; background: #DDD8CE; border-radius: 2px; margin: 0 auto 28px; }
  .toast-emoji { font-size: 52px; text-align: center; display: block; margin-bottom: 16px; }
  .toast-title { font-size: 24px; font-weight: 900; color: ${C.text}; text-align: center; line-height: 1.2; margin-bottom: 8px; }
  .toast-amount { font-size: 36px; font-weight: 900; color: ${C.navy}; text-align: center; margin-bottom: 20px; }
  .toast-pills { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-bottom: 24px; }
  .toast-pill { padding: 7px 14px; border-radius: 20px; font-size: 13px; font-weight: 700; }
  .toast-pill-pct { background: rgba(27,43,75,0.08); color: ${C.navy}; }
  .toast-pill-days { background: rgba(201,168,76,0.15); color: #8A6A10; }
  .toast-pill-cat { background: rgba(46,125,82,0.1); color: ${C.green}; }
  .toast-msg { font-size: 15px; color: ${C.muted}; text-align: center; line-height: 1.6; padding: 0 8px; margin-bottom: 24px; }
  .toast-msg strong { color: ${C.text}; }

  .section { padding: 20px 24px; }
  .section-title { font-size: 13px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: ${C.muted}; margin-bottom: 14px; }
  .goal-item { background: ${C.white}; border-radius: 14px; padding: 16px; margin-bottom: 10px; display: flex; flex-direction: column; gap: 8px; }
  .goal-top { display: flex; justify-content: space-between; align-items: center; }
  .goal-name { font-size: 14px; font-weight: 700; color: ${C.text}; }
  .goal-pct { font-size: 13px; font-weight: 700; color: ${C.muted}; }
  .goal-pct.complete { color: ${C.green}; }
  .goal-bar { height: 5px; background: #EDE9E1; border-radius: 3px; overflow: hidden; }
  .goal-fill { height: 100%; border-radius: 3px; transition: width 0.5s ease; }
  .goal-amounts { display: flex; justify-content: space-between; font-size: 12px; color: ${C.muted}; }

  .msg-card { background: ${C.navy}; border-radius: 14px; padding: 16px 18px; margin: 0 24px 10px; display: flex; gap: 12px; align-items: flex-start; }
  .msg-icon { font-size: 22px; flex-shrink: 0; }
  .msg-text { font-size: 14px; color: rgba(255,255,255,0.85); line-height: 1.5; font-weight: 500; }

  .fab-area { padding: 8px 24px 32px; }
  .fab { width: 100%; padding: 18px; background: ${C.navy}; color: ${C.white}; border: none; border-radius: 16px; font-size: 17px; font-weight: 800; cursor: pointer; font-family: inherit; display: flex; align-items: center; justify-content: center; gap: 10px; transition: all 0.15s; }
  .fab:hover { background: ${C.navyLight}; transform: translateY(-1px); }
  .fab-plus { font-size: 22px; color: ${C.gold}; }

  .hist-item { background: ${C.white}; border-radius: 12px; padding: 14px 16px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; }
  .hist-left { display: flex; flex-direction: column; gap: 3px; }
  .hist-cat { font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: ${C.muted}; }
  .hist-note { font-size: 13px; color: ${C.text}; }
  .hist-date { font-size: 11px; color: ${C.muted}; }
  .hist-amount { font-size: 16px; font-weight: 800; color: ${C.green}; }

  .modal-overlay { position: fixed; inset: 0; background: rgba(27,43,75,0.7); backdrop-filter: blur(4px); z-index: 100; display: flex; align-items: flex-end; }
  .modal { background: ${C.cream}; border-radius: 24px 24px 0 0; padding: 28px 24px 40px; width: 100%; max-width: 430px; margin: 0 auto; }
  .modal-handle { width: 40px; height: 4px; background: #DDD8CE; border-radius: 2px; margin: 0 auto 24px; }
  .modal-title { font-size: 22px; font-weight: 900; color: ${C.text}; margin-bottom: 6px; }
  .modal-sub { font-size: 14px; color: ${C.muted}; margin-bottom: 24px; }
  .cat-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; margin-bottom: 16px; }
  .cat-btn { padding: 12px 8px; border-radius: 10px; border: 1.5px solid #DDD8CE; background: ${C.white}; cursor: pointer; font-size: 12px; font-weight: 700; color: ${C.muted}; font-family: inherit; text-align: center; transition: all 0.15s; }
  .cat-btn.selected { border-color: ${C.navy}; background: ${C.navy}; color: ${C.white}; }
  .cat-icon { font-size: 20px; display: block; margin-bottom: 4px; }

  .nav { display: flex; background: ${C.white}; border-top: 1px solid #EDE9E1; }
  .nav-item { flex: 1; padding: 12px 8px 16px; text-align: center; cursor: pointer; border: none; background: none; font-family: inherit; }
  .nav-icon { font-size: 22px; display: block; }
  .nav-label { font-size: 10px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: ${C.muted}; margin-top: 3px; display: block; }
  .nav-item.active .nav-label { color: ${C.navy}; }

  .empty-state { text-align: center; padding: 48px 24px; color: ${C.muted}; }

  .summary-row { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid #EDE9E1; }
  .summary-row:last-child { border-bottom: none; }
  .summary-label { font-size: 14px; color: ${C.muted}; }
  .summary-val { font-size: 14px; font-weight: 700; color: ${C.text}; }
  .summary-total { background: ${C.navy}; border-radius: 14px; padding: 16px; margin-top: 16px; display: flex; justify-content: space-between; align-items: center; }
  .summary-total-label { font-size: 14px; color: rgba(255,255,255,0.6); }
  .summary-total-val { font-size: 22px; font-weight: 900; color: ${C.gold}; }

  .reset-btn { background: none; border: none; font-size: 11px; color: rgba(255,255,255,0.3); cursor: pointer; font-family: inherit; padding: 4px 8px; border-radius: 6px; }
  .reset-btn:hover { color: rgba(255,255,255,0.6); }

  .meta-completa { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px 24px; background: ${C.navy}; text-align: center; }
  .mc-emoji { font-size: 80px; margin-bottom: 24px; }
  .mc-title { font-size: 32px; font-weight: 900; color: ${C.white}; line-height: 1.1; margin-bottom: 12px; }
  .mc-sub { font-size: 15px; color: rgba(255,255,255,0.6); line-height: 1.6; margin-bottom: 8px; }
  .mc-amount { font-size: 42px; font-weight: 900; color: ${C.gold}; margin: 16px 0 32px; }
  .mc-btns { width: 100%; display: flex; flex-direction: column; gap: 12px; }
  .btn-outline-light { width: 100%; padding: 16px; border-radius: 12px; font-size: 16px; font-weight: 700; cursor: pointer; font-family: inherit; background: transparent; border: 1.5px solid rgba(255,255,255,0.25); color: ${C.white}; transition: all 0.15s; }
  .btn-outline-light:hover { background: rgba(255,255,255,0.08); }

  .extend-overlay { position: fixed; inset: 0; background: rgba(27,43,75,0.7); backdrop-filter: blur(4px); z-index: 100; display: flex; align-items: flex-end; }
  .extend-modal { background: ${C.cream}; border-radius: 24px 24px 0 0; padding: 28px 24px 40px; width: 100%; max-width: 430px; margin: 0 auto; }
`;

// ─── UTILS ───────────────────────────────────────────────────────────
const fmt = (n) => "$" + Number(n || 0).toLocaleString("en-US", { maximumFractionDigits: 0 });

const DAYS_ES   = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const MONTHS_ES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
function fmtDateFull(date) {
  return `${DAYS_ES[date.getDay()]} ${date.getDate()} de ${MONTHS_ES[date.getMonth()]} de ${date.getFullYear()}`;
}

const COUNTRIES = [
  "México","Guatemala","Honduras","El Salvador","Colombia","Venezuela",
  "Ecuador","Perú","Bolivia","Nicaragua","República Dominicana",
  "Cuba","Costa Rica","Panamá","Otro"
];

const CAT_LABELS = { negocio: "💼 Negocio", fondoTransicion: "🛡️ Fondo transición", casa: "🏠 Casa" };
const CAT_NAMES  = { negocio: "negocio", fondoTransicion: "fondo de transición", casa: "casa" };

const STORAGE_PROFILE = "ctr_profile";
const STORAGE_ENTRIES = "ctr_entries";
const STORAGE_PHASE   = "ctr_phase";

function loadFromStorage(key, fallback) {
  try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; } catch { return fallback; }
}
function saveToStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

// ─── CÁLCULO COUNTDOWN ───────────────────────────────────────────────
function calcCountdown(profile, entries) {
  const total = (profile.negocio || 0) + (profile.fondoTransicion || 0) + (profile.casa || 0);
  const saved  = entries.reduce((s, e) => s + e.amount, 0);
  const remaining = Math.max(0, total - saved);
  if (!profile.targetDate) return null;

  const [ty, tm, td] = profile.targetDate.split("-").map(Number);
  const targetDate = new Date(ty, tm - 1, td);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // ── Días base: desde HOY hasta la fecha objetivo ──────────────────
  // Este número baja solo 1 cada día que pasa (reloj natural)
  const baseDays = Math.max(0, Math.ceil((targetDate - today) / 86400000));

  if (remaining === 0) {
    return { remaining, baseDays: 0, adjustedDays: 0, neededPerMonth: 0,
             depositedThisMonth: 0, monthDiff: 0, rhythmStatus: "completo", daysImprovedEst: 0 };
  }

  // ── Valor de 1 día = total_meta / días_base ───────────────────────
  // Cuánto dinero representa un día en tu plan
  const valuePerDay = baseDays > 0 ? total / baseDays : 0;

  // ── Cuota mensual = valuePerDay × 30 ─────────────────────────────
  const neededPerMonth = valuePerDay * 30;

  // ── Depósito del mes calendario actual ───────────────────────────
  const curYear = today.getFullYear(), curMonth = today.getMonth();
  const depositedThisMonth = entries
    .filter(e => { const d = new Date(e.date); return d.getFullYear() === curYear && d.getMonth() === curMonth; })
    .reduce((s, e) => s + e.amount, 0);

  // ── Diferencia vs cuota ───────────────────────────────────────────
  const monthDiff = depositedThisMonth - neededPerMonth;

  // ── Días ganados/perdidos este mes ────────────────────────────────
  // excedente / valuePerDay = días exactos que te acercaste (o alejaste)
  const daysAdjustment = valuePerDay > 0 ? Math.round(monthDiff / valuePerDay) : 0;

  // ── Contador final ────────────────────────────────────────────────
  // baseDays ya descuenta los días naturales que han pasado.
  // Encima, restamos los días ganados por ahorro extra (o sumamos los perdidos).
  const adjustedDays = Math.max(0, baseDays - daysAdjustment);

  let rhythmStatus = "sin_datos";
  if (entries.length === 0) rhythmStatus = "sin_datos";
  else if (monthDiff > 0) rhythmStatus = "adelantado";
  else if (monthDiff < 0) rhythmStatus = "atrasado";
  else rhythmStatus = "justo";

  return {
    remaining, baseDays, adjustedDays, valuePerDay, neededPerMonth,
    depositedThisMonth, monthDiff, rhythmStatus,
    daysAdjustment,
    daysImprovedEst: Math.abs(daysAdjustment),
  };
}

const getStatus = (pct) => {
  if (pct >= 75) return { label: "Listo para volver", cls: "status-green", dot: "🟢" };
  if (pct >= 25) return { label: "Construyendo regreso", cls: "status-yellow", dot: "🟡" };
  return { label: "Sobreviviendo", cls: "status-red", dot: "🔴" };
};

function buildToastMessages(amount, pctBefore, pctAfter, catKey, daysImproved, avgMonthly) {
  const gainPct = pctAfter - pctBefore;
  const catName = CAT_NAMES[catKey];
  const pool = [
    gainPct > 0 ? `Acabas de subir ${gainPct}% en tu ${catName}. Cada avance se nota.` : `Tu ${catName} ya tiene más músculo. Sigue así.`,
    daysImproved > 0 ? `Con este depósito tu fecha proyectada se adelantó ${daysImproved} ${daysImproved === 1 ? "día" : "días"}.` : `Cada registro importa, aunque el camino sea largo.`,
    pctAfter >= 50 ? `Ya cruzaste la mitad del camino. Lo difícil fue llegar hasta aquí.` : `Vas en ${pctAfter}% del total. El que construye no para.`,
    avgMonthly > 0 ? `A este ritmo de ${fmt(Math.round(avgMonthly))}/mes tu fecha se ve más real.` : `Registrar es el primer paso. Ahora a mantener el ritmo.`,
  ];
  return { main: pool[Math.floor(Math.random() * 2)], sub: pool[2 + Math.floor(Math.random() * 2)] };
}

// ─── ONBOARDING ──────────────────────────────────────────────────────
function Welcome({ onNext }) {
  return (
    <div className="screen screen-dark" style={{ justifyContent: "space-between" }}>
      <p className="logo-text">Construye tu Regreso</p>
      <div>
        <div className="welcome-number">↑</div>
        <h1 className="welcome-title">Tu regreso<br />empieza hoy.</h1>
        <p className="welcome-sub">No cuentes los años que llevas aquí.<br />Empieza a contar los pasos que te acercan a casa.</p>
        <p className="welcome-tagline">No cuentes años. Construye tu regreso.</p>
      </div>
      <div className="btn-area"><button className="btn btn-gold" onClick={onNext}>Empezar →</button></div>
    </div>
  );
}

function StepCountry({ data, onChange, onNext }) {
  return (
    <div className="screen screen-dark">
      <p className="logo-text">Construye tu Regreso</p>
      <div className="dots">{[0,1,2,3].map(i => <div key={i} className={`dot ${i===0?"active":""}`} />)}</div>
      <p className="step-label">Paso 1 de 4</p>
      <h2 className="step-title">¿A dónde quieres volver?</h2>
      <p className="step-sub">Tu país, tu meta. Todo gira alrededor de ese regreso.</p>
      <div className="field">
        <label>País de destino</label>
        <select className="on-dark" value={data.country} onChange={e => onChange("country", e.target.value)}>
          <option value="">Selecciona un país</option>
          {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="btn-area">
        <button className="btn btn-gold" disabled={!data.country} onClick={onNext} style={{ opacity: data.country ? 1 : 0.4 }}>Continuar →</button>
      </div>
    </div>
  );
}

function StepMetas({ data, onChange, onNext }) {
  const hasRequired = data.negocio > 0 && data.fondoTransicion > 0;
  return (
    <div className="screen screen-dark" style={{ overflowY: "auto" }}>
      <p className="logo-text" style={{ marginBottom: 16 }}>Construye tu Regreso</p>
      <div className="dots">{[0,1,2,3].map(i => <div key={i} className={`dot ${i===1?"active":i<1?"done":""}`} />)}</div>
      <p className="step-label">Paso 2 de 4</p>
      <h2 className="step-title">Define tus metas</h2>
      <p className="step-sub">¿Cuánto necesitas para construir tu vida al regresar?</p>
      {[
        { key:"negocio", icon:"💼", title:"Negocio", desc:"Capital para crear una fuente de ingreso al regresar.", ph:"30,000", opt:false },
        { key:"fondoTransicion", icon:"🛡️", title:"Fondo de transición", desc:"Vivir al menos 12 meses sin tocar el negocio.", ph:"18,000", opt:false },
        { key:"casa", icon:"🏠", title:"Casa", desc:"Comprar, construir o terminar tu vivienda.", ph:"0", opt:true },
      ].map(({ key, icon, title, desc, ph, opt }) => (
        <div className="meta-card" key={key}>
          <div style={{ display:"flex", alignItems:"center", marginBottom:4 }}>
            <p className="meta-card-title">{icon} {title}</p>
            {opt && <span className="optional-badge">Opcional</span>}
          </div>
          <p className="meta-card-desc">{desc}</p>
          <div className="field">
            <div className="input-prefix">
              <span>$</span>
              <input type="number" className="on-dark" placeholder={ph} value={data[key] || ""}
                onChange={e => onChange(key, Number(e.target.value))} style={{ paddingLeft: 28 }} />
            </div>
          </div>
        </div>
      ))}
      <div className="btn-area" style={{ paddingTop: 16 }}>
        <button className="btn btn-gold" disabled={!hasRequired} onClick={onNext} style={{ opacity: hasRequired ? 1 : 0.4 }}>Continuar →</button>
      </div>
    </div>
  );
}

function StepFecha({ data, onChange, onNext }) {
  const [touched, setTouched] = useState(false);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  // Valida que la fecha elegida sea estrictamente futura
  const isDateValid = () => {
    if (!data.targetDate) return false;
    const [y, m, d] = data.targetDate.split("-").map(Number);
    const chosen = new Date(y, m - 1, d);
    chosen.setHours(0, 0, 0, 0);
    return chosen > today;
  };

  const handleNext = () => {
    setTouched(true);
    if (isDateValid()) onNext();
  };

  const errorMsg = touched && !data.targetDate
    ? "⚠ Elige una fecha para calcular tu cuenta regresiva."
    : touched && !isDateValid()
    ? "⚠ Elige una fecha válida — debe ser a partir de mañana."
    : null;

  return (
    <div className="screen screen-dark">
      <p className="logo-text">Construye tu Regreso</p>
      <div className="dots">{[0,1,2,3].map(i => <div key={i} className={`dot ${i===2?"active":i<2?"done":""}`} />)}</div>
      <p className="step-label">Paso 3 de 4</p>
      <h2 className="step-title">¿Cuándo quieres volver?</h2>
      <p className="step-sub">Tu fecha de regreso es el centro de todo.</p>
      <div className="field">
        <label>Fecha de regreso</label>
        <input type="date" className="on-dark" value={data.targetDate || ""} min={minDate}
          onChange={e => { onChange("targetDate", e.target.value); setTouched(false); }} />
        {errorMsg && <p className="field-error">{errorMsg}</p>}
        {data.targetDate && isDateValid() && (
          <p className="hint">📅 {fmtDateFull((() => { const [y,m,d] = data.targetDate.split("-").map(Number); return new Date(y,m-1,d); })())}</p>
        )}
      </div>
      <div className="btn-area">
        <button className="btn btn-gold" onClick={handleNext}
          style={{ opacity: (data.targetDate && isDateValid()) ? 1 : 0.5 }}>
          Ver mi plan →
        </button>
      </div>
    </div>
  );
}

function StepResumen({ data, onStart }) {
  const total = (data.negocio || 0) + (data.fondoTransicion || 0) + (data.casa || 0);
  const [ty, tm, td] = data.targetDate ? data.targetDate.split("-").map(Number) : [0,0,0];
  const targetDate = data.targetDate ? new Date(ty, tm - 1, td) : null;
  const today = new Date(); today.setHours(0,0,0,0);
  let mLeft = 0;
  if (targetDate) {
    mLeft = (targetDate.getFullYear() - today.getFullYear()) * 12 + (targetDate.getMonth() - today.getMonth());
    if (targetDate.getDate() < today.getDate()) mLeft -= 1;
    if (mLeft < 0) mLeft = 0;
  }
  const neededPerMonth = mLeft > 0 ? Math.ceil(total / mLeft) : null;
  return (
    <div className="screen screen-light">
      <p className="logo-text" style={{ color: C.muted }}>Construye tu Regreso</p>
      <div className="dots">{[0,1,2,3].map(i => <div key={i} className="dot" style={{ background: C.gold, width: i===3?20:6 }} />)}</div>
      <p className="step-label" style={{ color: C.navy }}>Tu plan inicial</p>
      <h2 className="step-title-dark">Tu regreso ya<br />tiene número.</h2>
      <p className="step-sub-dark">Este es el mapa de lo que necesitas construir.</p>
      <div style={{ background: C.white, borderRadius: 16, padding: "4px 16px", marginBottom: 16 }}>
        {data.negocio > 0 && <div className="summary-row"><span className="summary-label">💼 Negocio</span><span className="summary-val">{fmt(data.negocio)}</span></div>}
        <div className="summary-row"><span className="summary-label">🛡️ Fondo de transición</span><span className="summary-val">{fmt(data.fondoTransicion)}</span></div>
        {data.casa > 0 && <div className="summary-row"><span className="summary-label">🏠 Casa</span><span className="summary-val">{fmt(data.casa)}</span></div>}
      </div>
      <div className="summary-total">
        <span className="summary-total-label">Meta Total</span>
        <span className="summary-total-val">{fmt(total)}</span>
      </div>
      {mLeft > 0 && neededPerMonth && (
        <div style={{ background: C.cream, border:`1.5px solid #DDD8CE`, borderRadius:14, padding:16, marginTop:12, display:"flex", justifyContent:"space-between" }}>
          <div>
            <p style={{ fontSize:11, color:C.muted, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.06em" }}>Necesitas ahorrar</p>
            <p style={{ fontSize:20, fontWeight:900, color:C.text, marginTop:2 }}>{fmt(neededPerMonth)}<span style={{ fontSize:13, color:C.muted }}>/mes</span></p>
          </div>
          <div style={{ textAlign:"right" }}>
            <p style={{ fontSize:11, color:C.muted, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.06em" }}>Tiempo restante</p>
            <p style={{ fontSize:20, fontWeight:900, color:C.navy, marginTop:2 }}>{mLeft} <span style={{ fontSize:13, color:C.muted }}>meses</span></p>
          </div>
        </div>
      )}
      {targetDate && <p style={{ textAlign:"center", marginTop:14, fontSize:13, color:C.muted }}>📅 {fmtDateFull(targetDate)}</p>}
      <div className="btn-area"><button className="btn btn-gold" onClick={onStart}>Empezar a construir →</button></div>
    </div>
  );
}

// ─── COUNTDOWN CARD ──────────────────────────────────────────────────
function CountdownCard({ cd }) {
  if (!cd) return null;
  const { adjustedDays, baseDays, rhythmStatus, monthDiff, depositedThisMonth, neededPerMonth, daysAdjustment } = cd;
  const daysImprovedEst = Math.abs(daysAdjustment || 0);

  if (rhythmStatus === "completo") {
    return (
      <div className="countdown-card">
        <p className="cd-title">Contador de Días para Regresar</p>
        <div className="cd-counters">
          <div className="cd-box" style={{ background: "rgba(46,125,82,0.08)", flex: 1 }}>
            <span style={{ fontSize: 40 }}>🎉</span>
            <span className="cd-unit" style={{ color: C.green }}>¡Meta lista!</span>
          </div>
        </div>
        <div className="cd-msg cd-msg-green">✅ Completaste tu meta. Ya puedes regresar.</div>
      </div>
    );
  }

  // Color del cuadro según ritmo
  const boxBg = rhythmStatus === "adelantado" ? "rgba(46,125,82,0.08)"
              : rhythmStatus === "atrasado"   ? "rgba(217,79,61,0.06)"
              : C.cream;
  const numColor = rhythmStatus === "adelantado" ? C.green
                 : rhythmStatus === "atrasado"   ? "#C0392B"
                 : C.navy;

  let msgContent = null;
  if (rhythmStatus === "sin_datos") {
    msgContent = <div className="cd-msg cd-msg-muted">📝 Registra tu primer avance para ajustar tu contador.</div>;
  } else if (rhythmStatus === "adelantado") {
    const adelanto = Math.round(monthDiff);
    msgContent = (
      <div className="cd-msg cd-msg-green">
        🎉 <span>¡Felicidades! Llevas <strong>{fmt(adelanto)} adelantado</strong> este mes — te acercaste <strong>{daysImprovedEst} {daysImprovedEst === 1 ? "día" : "días"}</strong>.</span>
      </div>
    );
  } else if (rhythmStatus === "atrasado") {
    const faltante = Math.round(neededPerMonth - depositedThisMonth);
    msgContent = (
      <div className="cd-msg cd-msg-red">
        💪 <span>Te faltan <strong>{fmt(faltante)}</strong> para tu cuota — el contador se extendió <strong>{daysImprovedEst} {daysImprovedEst === 1 ? "día" : "días"}</strong>.</span>
      </div>
    );
  } else {
    msgContent = (
      <div className="cd-msg cd-msg-gold">
        ✅ <span>Vas <strong>justo a tiempo</strong> este mes con {fmt(Math.round(depositedThisMonth))}. No bajes el ritmo.</span>
      </div>
    );
  }

  return (
    <div className="countdown-card">
      <p className="cd-title">Contador de Días para Regresar</p>
      <div className="cd-counters">
        <div className="cd-box" style={{ background: boxBg, flex: 1 }}>
          <span className="cd-number" style={{ color: numColor }}>{adjustedDays}</span>
          <span className="cd-unit">{adjustedDays === 1 ? "Día" : "Días"}</span>
        </div>
      </div>
      {msgContent}
    </div>
  );
}

// ─── TOAST CELEBRACIÓN ───────────────────────────────────────────────
function ToastCelebracion({ data, onClose }) {
  const { amount, pctBefore, pctAfter, catKey, daysImproved, avgMonthly } = data;
  const gainPct = pctAfter - pctBefore;
  const msgs = buildToastMessages(amount, pctBefore, pctAfter, catKey, daysImproved, avgMonthly);
  const emoji = pctAfter >= 100 ? "🎉" : pctAfter >= 75 ? "🌟" : pctAfter >= 50 ? "🚀" : pctAfter >= 25 ? "💪" : "🌱";
  return (
    <div className="toast-overlay" onClick={onClose}>
      <div className="toast-card" onClick={e => e.stopPropagation()}>
        <div className="toast-handle" />
        <span className="toast-emoji">{emoji}</span>
        <p className="toast-title">¡Avance registrado!</p>
        <p className="toast-amount">+{fmt(amount)}</p>
        <div className="toast-pills">
          {gainPct > 0 && <span className="toast-pill toast-pill-pct">+{gainPct}% completado</span>}
          {daysImproved > 0 && <span className="toast-pill toast-pill-days">⏳ {daysImproved} días más cerca</span>}
          <span className="toast-pill toast-pill-cat">{CAT_LABELS[catKey]}</span>
        </div>
        <p className="toast-msg">{msgs.main}<br /><br /><strong>{msgs.sub}</strong></p>
        <p style={{ textAlign:"center", fontSize:12, color:C.muted, marginBottom:16 }}>
          Progreso total: <strong style={{ color:C.text }}>{pctAfter}%</strong>
        </p>
        <button className="btn btn-gold" onClick={onClose}>Seguir construyendo →</button>
      </div>
    </div>
  );
}

// ─── PANTALLA META COMPLETADA ────────────────────────────────────────
function MetaCompleta({ profile, entries, onReset, onExtender }) {
  const total = (profile.negocio||0)+(profile.fondoTransicion||0)+(profile.casa||0);
  const saved = entries.reduce((s,e) => s+e.amount, 0);
  return (
    <div className="meta-completa">
      <div className="mc-emoji">🎉</div>
      <h1 className="mc-title">¡Lo lograste,<br />es hora de volver!</h1>
      <p className="mc-sub">Completaste tu meta de regreso a</p>
      <p style={{ fontSize:20, fontWeight:900, color:C.gold, marginBottom:4 }}>{profile.country}</p>
      <p className="mc-sub">Total acumulado</p>
      <p className="mc-amount">{fmt(saved)}</p>
      <div className="mc-btns">
        <button className="btn btn-gold" onClick={onExtender}>📈 Extender meta</button>
        <button className="btn-outline-light" onClick={() => onReset(true)}>🔄 Empezar de nuevo</button>
      </div>
    </div>
  );
}

// ─── MODAL EXTENDER META ──────────────────────────────────────────────
function ModalExtenderMeta({ profile, onSave, onClose }) {
  const [negocio,         setNegocio]         = useState(profile.negocio || 0);
  const [fondoTransicion, setFondoTransicion] = useState(profile.fondoTransicion || 0);
  const [casa,            setCasa]            = useState(profile.casa || 0);
  const [targetDate,      setTargetDate]      = useState(profile.targetDate || "");

  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate()+1);
  const minDate = tomorrow.toISOString().split("T")[0];

  const handleSave = () => {
    if (!negocio && !fondoTransicion) return;
    onSave({ negocio: Number(negocio), fondoTransicion: Number(fondoTransicion), casa: Number(casa), targetDate });
  };

  return (
    <div className="extend-overlay" onClick={onClose}>
      <div className="extend-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-handle" />
        <p className="modal-title">Extender meta</p>
        <p className="modal-sub">Ajusta tus nuevas metas y fecha de regreso.</p>
        {[
          { label:"💼 Negocio", val:negocio, set:setNegocio },
          { label:"🛡️ Fondo de transición", val:fondoTransicion, set:setFondoTransicion },
          { label:"🏠 Casa (opcional)", val:casa, set:setCasa },
        ].map(({label,val,set}) => (
          <div className="field" key={label}>
            <label className="dark">{label}</label>
            <div className="input-prefix light">
              <span style={{color:C.muted}}>$</span>
              <input type="number" className="on-light" value={val||""}
                onChange={e=>set(e.target.value)} style={{paddingLeft:28}} />
            </div>
          </div>
        ))}
        <div className="field">
          <label className="dark">Nueva fecha de regreso</label>
          <input type="date" className="on-light" value={targetDate} min={minDate}
            onChange={e=>setTargetDate(e.target.value)} />
        </div>
        <button className="btn btn-gold" onClick={handleSave} style={{marginTop:8}}
          disabled={!negocio&&!fondoTransicion} style={{marginTop:8,opacity:(!negocio&&!fondoTransicion)?0.4:1}}>
          Guardar nueva meta →
        </button>
        <button className="btn-outline-dark" onClick={onClose}>Cancelar</button>
      </div>
    </div>
  );
}

// ─── REDISTRIBUCIÓN DE EXCEDENTE ─────────────────────────────────────
// Si una categoría supera su meta, el sobrante se reparte entre las incompletas
// en proporción a cuánto les falta.
function calcEffectiveSavings(profile, entries) {
  const cats = ["negocio", "fondoTransicion", "casa"].filter(k => (profile[k] || 0) > 0);
  const raw = {};
  cats.forEach(k => {
    raw[k] = entries.filter(e => e.category === k).reduce((s, e) => s + e.amount, 0);
  });

  const effective = { ...raw };
  let overflow = 0;
  cats.forEach(k => {
    const target = profile[k] || 0;
    if (effective[k] > target) {
      overflow += effective[k] - target;
      effective[k] = target;
    }
  });

  if (overflow > 0) {
    const incomplete = cats.filter(k => effective[k] < (profile[k] || 0));
    if (incomplete.length > 0) {
      const totalFalta = incomplete.reduce((s, k) => s + ((profile[k] || 0) - effective[k]), 0);
      incomplete.forEach(k => {
        const proporcion = ((profile[k] || 0) - effective[k]) / totalFalta;
        effective[k] = Math.min(profile[k] || 0, effective[k] + overflow * proporcion);
      });
    }
  }

  return effective;
}

// ─── DASHBOARD ───────────────────────────────────────────────────────
function Dashboard({ profile, entries, onRegister, onReset }) {
  const total = (profile.negocio||0) + (profile.fondoTransicion||0) + (profile.casa||0);
  const saved = entries.reduce((s, e) => s + e.amount, 0);
  const pct = total > 0 ? Math.min(100, Math.round((saved / total) * 100)) : 0;
  const status = getStatus(pct);
  const cd = calcCountdown(profile, entries);
  const msgIdx = Math.floor(Date.now() / 86400000) % 5;
  const MSGS = [
    "Hoy estás más cerca que cuando llegaste.",
    `Ya completaste el ${pct}% de tu meta total.`,
    "Tu regreso ya tiene forma. Sigue construyendo.",
    pct >= 50 ? "Más de la mitad del camino está hecho." : "Cada peso cuenta. No pares.",
    "No cuentes años. Construye tu regreso.",
  ];
  const goalData = [
    { key:"negocio",         label:"💼 Negocio",             target:profile.negocio,         color:C.gold    },
    { key:"fondoTransicion", label:"🛡️ Fondo de transición", target:profile.fondoTransicion, color:"#5B9BD5" },
    ...(profile.casa > 0 ? [{ key:"casa", label:"🏠 Casa", target:profile.casa, color:"#7EC88C" }] : []),
  ];
  return (
    <div className="dash">
      <div className="dash-header">
        <div className="dash-top">
          <div>
            <p className="dash-greeting">Tu camino a</p>
            <p className="dash-name">{profile.country || "casa"}</p>
          </div>
          <button className="reset-btn" onClick={onReset}>reiniciar</button>
        </div>
        <div className="dash-card">
          <div className={`status-pill ${status.cls}`}>{status.dot} {status.label}</div>
          <p className="total-label">Acumulado total</p>
          <p className="total-amount">{fmt(saved)}</p>
          <p className="total-meta">de <span>{fmt(total)}</span> para regresar</p>
          <div className="road-wrap">
            <div className="road-track"><div className="road-fill" style={{ width:`${pct}%` }} /></div>
            <div className="road-pct">{pct}%<span> completado</span></div>
          </div>
          {total - saved > 0 && (
            <p style={{ fontSize:13, color:"rgba(255,255,255,0.45)", marginTop:6 }}>
              Te faltan <span style={{ color:C.gold, fontWeight:700 }}>{fmt(total - saved)}</span> para completar tu meta
            </p>
          )}
        </div>
      </div>

      <CountdownCard cd={cd} />

      <div style={{ height:12 }} />
      <div className="msg-card">
        <span className="msg-icon">{pct>=75?"🌟":pct>=50?"🏗️":pct>=25?"🚀":"🌱"}</span>
        <p className="msg-text">{MSGS[msgIdx]}</p>
      </div>

      <div className="section">
        <p className="section-title">Tus metas</p>
        {(() => {
          const effective = calcEffectiveSavings(profile, entries);
          return goalData.map(g => {
            const rawSaved = entries.filter(e => e.category === g.key).reduce((s, e) => s + e.amount, 0);
            const effSaved = effective[g.key] || 0;
            const overflow = Math.max(0, rawSaved - (g.target || 0));
            const received = Math.max(0, effSaved - rawSaved); // excedente recibido de otra cat
            const gp = g.target > 0 ? Math.min(100, Math.round((effSaved / g.target) * 100)) : 0;
            const complete = gp >= 100;
            return (
              <div className="goal-item" key={g.key}>
                <div className="goal-top">
                  <span className="goal-name">{g.label}</span>
                  <span className={`goal-pct${complete ? " complete" : ""}`}>{gp}%</span>
                </div>
                <div className="goal-bar"><div className="goal-fill" style={{ width:`${gp}%`, background: complete ? C.green : g.color }} /></div>
                <div className="goal-amounts">
                  <span>{fmt(Math.round(effSaved))} ahorrado</span>
                  <span>Meta: {fmt(g.target)}</span>
                </div>
                {overflow > 0 && (
                  <div style={{ fontSize:11, color:"#8A6A10", background:"rgba(201,168,76,0.12)", borderRadius:6, padding:"4px 8px", marginTop:2 }}>
                    ↪ {fmt(Math.round(overflow))} repartido a otras metas
                  </div>
                )}
                {received > 0 && (
                  <div style={{ fontSize:11, color:"#1a5c33", background:"rgba(46,125,82,0.08)", borderRadius:6, padding:"4px 8px", marginTop:2 }}>
                    ✦ Incluye {fmt(Math.round(received))} redirigido de otra meta
                  </div>
                )}
              </div>
            );
          });
        })()}
      </div>

      <div className="fab-area">
        <button className="fab" onClick={onRegister}><span className="fab-plus">+</span>Registrar avance</button>
      </div>
    </div>
  );
}

// ─── HISTORIAL ───────────────────────────────────────────────────────
function Historial({ entries, profile }) {
  const total = (profile.negocio||0)+(profile.fondoTransicion||0)+(profile.casa||0);
  const MILESTONES = [10,25,50,75,100];
  let running = 0;
  const milestoneHits = {};
  [...entries].sort((a,b) => new Date(a.date)-new Date(b.date)).forEach(e => {
    const prev = total > 0 ? Math.round((running/total)*100) : 0;
    running += e.amount;
    const next = total > 0 ? Math.round((running/total)*100) : 0;
    MILESTONES.forEach(m => { if (prev < m && next >= m && !milestoneHits[m]) milestoneHits[m] = e.id; });
  });
  return (
    <div style={{ padding:"20px 0 80px" }}>
      <div style={{ padding:"4px 24px 16px" }}>
        <p style={{ fontSize:22, fontWeight:900, color:C.text }}>Tu camino</p>
        <p style={{ fontSize:14, color:C.muted, marginTop:4 }}>Cada avance te acerca más.</p>
      </div>
      {entries.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize:48, marginBottom:16 }}>📋</div>
          <p style={{ fontSize:15 }}>Aún no hay avances.<br />¡Empieza hoy!</p>
        </div>
      ) : (
        <div style={{ padding:"0 24px" }}>
          {[...entries].reverse().map(e => (
            <div key={e.id}>
              {Object.entries(milestoneHits).find(([,id]) => id===e.id) && (
                <div style={{ textAlign:"center", padding:"12px 0 8px", fontSize:13, fontWeight:700, color:C.gold }}>
                  ✦ Hito — {Object.entries(milestoneHits).find(([,id]) => id===e.id)?.[0]}%
                </div>
              )}
              <div className="hist-item">
                <div className="hist-left">
                  <span className="hist-cat">{CAT_LABELS[e.category]}</span>
                  {e.note && <span className="hist-note">{e.note}</span>}
                  <span className="hist-date">{new Date(e.date).toLocaleDateString("es-MX",{day:"numeric",month:"long"})}</span>
                </div>
                <span className="hist-amount">+{fmt(e.amount)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── MODAL AVANCE ────────────────────────────────────────────────────
function ModalAvance({ profile, onSave, onClose }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("negocio");
  const [note, setNote] = useState("");
  const cats = [
    { key:"negocio", icon:"💼", label:"Negocio" },
    { key:"fondoTransicion", icon:"🛡️", label:"Transición" },
    ...(profile.casa > 0 ? [{ key:"casa", icon:"🏠", label:"Casa" }] : []),
  ];
  const handleSave = () => {
    const amt = Number(amount);
    if (!amt || amt <= 0) return;
    onSave({ amount: amt, category, note, date: new Date().toISOString(), id: Date.now() });
    onClose();
  };
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-handle" />
        <p className="modal-title">Registrar avance</p>
        <p className="modal-sub">Cada peso cuenta. ¿Cuánto sumaste hoy?</p>
        <div className="field">
          <label className="dark">Categoría</label>
          <div className="cat-grid">
            {cats.map(c => (
              <button key={c.key} className={`cat-btn${category===c.key?" selected":""}`} onClick={() => setCategory(c.key)}>
                <span className="cat-icon">{c.icon}</span>{c.label}
              </button>
            ))}
          </div>
        </div>
        <div className="field">
          <label className="dark">Monto</label>
          <div className="input-prefix light">
            <span style={{ color:C.muted }}>$</span>
            <input type="number" className="on-light" placeholder="500" value={amount}
              onChange={e => setAmount(e.target.value)} style={{ paddingLeft:28 }} autoFocus />
          </div>
        </div>
        <div className="field">
          <label className="dark">Nota (opcional)</label>
          <input type="text" className="on-light" placeholder="Ej: Overtime de esta semana"
            value={note} onChange={e => setNote(e.target.value)} />
        </div>
        <button className="btn btn-gold" onClick={handleSave} style={{ marginTop:8 }}>Guardar avance</button>
        <button className="btn btn-outline-dark" onClick={onClose}>Cancelar</button>
      </div>
    </div>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────
function BottomNav({ tab, setTab }) {
  return (
    <nav className="nav">
      {[{key:"dash",icon:"📊",label:"Progreso"},{key:"hist",icon:"📋",label:"Historial"}].map(i => (
        <button key={i.key} className={`nav-item${tab===i.key?" active":""}`} onClick={() => setTab(i.key)}>
          <span className="nav-icon">{i.icon}</span>
          <span className="nav-label">{i.label}</span>
        </button>
      ))}
    </nav>
  );
}

// ─── ROOT ────────────────────────────────────────────────────────────
const DEFAULT_PROFILE = { country:"", negocio:0, fondoTransicion:0, casa:0, targetDate:"" };

export default function App() {
  const [phase,      setPhase]      = useState(() => loadFromStorage(STORAGE_PHASE, "welcome"));
  const [profile,    setProfile]    = useState(() => loadFromStorage(STORAGE_PROFILE, DEFAULT_PROFILE));
  const [entries,    setEntries]    = useState(() => loadFromStorage(STORAGE_ENTRIES, []));
  const [tab,        setTab]        = useState("dash");
  const [showModal,  setShowModal]  = useState(false);
  const [showExtend, setShowExtend] = useState(false);
  const [toast,      setToast]      = useState(null);

  useEffect(() => { saveToStorage(STORAGE_PHASE,   phase);   }, [phase]);
  useEffect(() => { saveToStorage(STORAGE_PROFILE, profile); }, [profile]);
  useEffect(() => { saveToStorage(STORAGE_ENTRIES, entries); }, [entries]);

  const update = (k, v) => setProfile(p => ({ ...p, [k]: v }));

  const handleSaveEntry = (entry) => {
    const total = (profile.negocio||0)+(profile.fondoTransicion||0)+(profile.casa||0);
    const savedBefore = entries.reduce((s, e) => s + e.amount, 0);
    const savedAfter  = savedBefore + entry.amount;
    const pctBefore = total > 0 ? Math.min(100, Math.round((savedBefore/total)*100)) : 0;
    const pctAfter  = total > 0 ? Math.min(100, Math.round((savedAfter /total)*100)) : 0;
    const newEntries = [...entries, entry];
    const cd = calcCountdown(profile, newEntries);
    setEntries(newEntries);
    setShowModal(false);
    setToast({ amount:entry.amount, catKey:entry.category, pctBefore, pctAfter, daysImproved:cd?.daysImprovedEst||0, avgMonthly:cd?.avgMonthly||0 });
  };

  const handleReset = (skipConfirm = false) => {
    if (!skipConfirm && !window.confirm("¿Borrar todo y empezar de nuevo?")) return;
    localStorage.removeItem(STORAGE_PHASE);
    localStorage.removeItem(STORAGE_PROFILE);
    localStorage.removeItem(STORAGE_ENTRIES);
    setToast(null);
    setShowModal(false);
    setShowExtend(false);
    setTab("dash");
    setEntries([]);
    setProfile({ ...DEFAULT_PROFILE });
    setPhase("welcome");
  };

  const handleExtenderMeta = (newProfile) => {
    const updated = { ...profile, ...newProfile };
    setProfile(updated);
    saveToStorage(STORAGE_PROFILE, updated);
    setShowExtend(false);
  };

  const PHASES = {
    welcome: <Welcome onNext={() => setPhase("country")} />,
    country: <StepCountry data={profile} onChange={update} onNext={() => setPhase("metas")} />,
    metas:   <StepMetas   data={profile} onChange={update} onNext={() => setPhase("fecha")} />,
    fecha:   <StepFecha   data={profile} onChange={update} onNext={() => setPhase("resumen")} />,
    resumen: <StepResumen data={profile} onStart={() => setPhase("app")} />,
  };

  if (phase !== "app") return <><style>{css}</style><div className="app">{PHASES[phase]}</div></>;

  return (
    <>
      <style>{css}</style>
      <div className="app">
        {(() => {
          const total = (profile.negocio||0)+(profile.fondoTransicion||0)+(profile.casa||0);
          const saved = entries.reduce((s,e)=>s+e.amount,0);
          const pct   = total > 0 ? Math.round((saved/total)*100) : 0;
          if (pct >= 100) {
            return (
              <>
                <MetaCompleta
                  profile={profile} entries={entries}
                  onReset={handleReset}
                  onExtender={() => setShowExtend(true)}
                />
                {showExtend && (
                  <ModalExtenderMeta
                    profile={profile}
                    onSave={handleExtenderMeta}
                    onClose={() => setShowExtend(false)}
                  />
                )}
              </>
            );
          }
          return (
            <>
              <div style={{ overflowY:"auto", height:"calc(100vh - 56px)" }}>
                {tab === "dash" && <Dashboard profile={profile} entries={entries} onRegister={() => setShowModal(true)} onReset={handleReset} />}
                {tab === "hist" && <Historial entries={entries} profile={profile} />}
              </div>
              <div style={{ position:"fixed", bottom:0, width:"100%", maxWidth:430 }}>
                <BottomNav tab={tab} setTab={setTab} />
              </div>
              {showModal && <ModalAvance profile={profile} onSave={handleSaveEntry} onClose={() => setShowModal(false)} />}
              {toast && <ToastCelebracion data={toast} onClose={() => setToast(null)} />}
            </>
          );
        })()}
      </div>
    </>
  );
}