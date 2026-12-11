/* Intesa - scheda gioco per Home Assistant. Nessuna dipendenza esterna. */
const LEVELS = [
  { k: "V", n: "Sguardi", c: "#2F7D5B", t: "#FFFFFF", d: "Si parla e ci si guarda. Complicit\u00e0, domande, occhi negli occhi, quasi nessun contatto: \u00e8 il livello per cominciare." },
  { k: "G", n: "Tocchi", c: "#E8B93A", t: "#1A1A1A", d: "Ci si tocca. Carezze, massaggi, abbracci e baci: il contatto \u00e8 dolce, lento e giocoso." },
  { k: "A", n: "Scintille", c: "#C2571A", t: "#FFFFFF", d: "Ci si provoca e ci si stuzzica, a parole e con maliziose sfide. L'aria comincia a scaldarsi." },
  { k: "R", n: "Fiamme", c: "#B3261E", t: "#FFFFFF", d: "Ci si lascia andare. Tutto \u00e8 concesso nel rispetto dell'altro. \u00c8 il livello pi\u00f9 intimo e acceso, per quando l'incendio \u00e8 ormai indomabile." },
  { k: "J", n: "Jolly", c: "#2B5C9E", t: "#FFFFFF", d: "Carte speciali che escono a sorpresa dai mazzi dei livelli. Chi le pesca le usa subito o le mette da parte per un altro momento." },
];
const LV = Object.fromEntries(LEVELS.map((l) => [l.k, l]));
const ICON = {
  gear: "M19.14,12.94C19.18,12.64 19.2,12.33 19.2,12C19.2,11.68 19.18,11.36 19.13,11.06L21.16,9.48C21.34,9.34 21.39,9.07 21.28,8.87L19.36,5.55C19.24,5.33 18.99,5.26 18.77,5.33L16.38,6.29C15.88,5.91 15.35,5.59 14.76,5.35L14.4,2.81C14.36,2.57 14.16,2.4 13.92,2.4H10.08C9.84,2.4 9.65,2.57 9.61,2.81L9.25,5.35C8.66,5.59 8.12,5.92 7.63,6.29L5.24,5.33C5.02,5.25 4.77,5.33 4.65,5.55L2.74,8.87C2.62,9.08 2.66,9.34 2.86,9.48L4.89,11.06C4.84,11.36 4.8,11.69 4.8,12C4.8,12.31 4.82,12.64 4.87,12.94L2.84,14.52C2.66,14.66 2.61,14.93 2.72,15.13L4.64,18.45C4.76,18.67 5.01,18.74 5.23,18.67L7.62,17.71C8.12,18.09 8.65,18.41 9.24,18.65L9.6,21.19C9.65,21.43 9.84,21.6 10.08,21.6H13.92C14.16,21.6 14.36,21.43 14.39,21.19L14.75,18.65C15.34,18.41 15.88,18.09 16.37,17.71L18.76,18.67C18.98,18.75 19.23,18.67 19.35,18.45L21.27,15.13C21.39,14.91 21.34,14.66 21.15,14.52L19.14,12.94M12,15.6C10.02,15.6 8.4,13.98 8.4,12C8.4,10.02 10.02,8.4 12,8.4C13.98,8.4 15.6,10.02 15.6,12C15.6,13.98 13.98,15.6 12,15.6Z",
  edit: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z",
  volOn: "M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z",
  volOff: "M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z",
  restart: "M12,6V9L16,5L12,1V4A8,8 0 0,0 4,12C4,13.57 4.46,15.03 5.24,16.26L6.7,14.8C6.25,13.97 6,13 6,12A6,6 0 0,1 12,6M18.76,7.74L17.3,9.2C17.74,10.04 18,11 18,12A6,6 0 0,1 12,18V15L8,19L12,23V20A8,8 0 0,0 20,12C20,10.43 19.54,8.97 18.76,7.74Z",
  flag: "M14.4,6L14,4H5V21H7V14H12.6L13,16H20V6H14.4Z",
  chev: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",
  lock: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z",
  back: "M19,15.59L17.59,17L14,13.41L10.41,17L9,15.59L12.59,12L9,8.41L10.41,7L14,10.59L17.59,7L19,8.41L15.41,12L19,15.59M22,3A2,2 0 0,1 24,5V19A2,2 0 0,1 22,21H7C6.31,21 5.77,20.65 5.41,20.12L0,12L5.41,3.88C5.77,3.35 6.31,3 7,3H22M22,5H7L2.28,12L7,19H22V5Z",
  del: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z",
};
const NUMW = { un: 1, una: 1, due: 2, tre: 3, quattro: 4, cinque: 5, dieci: 10 };

function autoTimer(text) {
  const m = /(\d+|un|una|due|tre|quattro|cinque|dieci)\s*(minut[oi]|min\b|second[oi]|sec\b)/i.exec(text || "");
  if (!m) return 0;
  const raw = m[1].toLowerCase();
  const n = /^\d+$/.test(raw) ? parseInt(raw, 10) : NUMW[raw];
  return /^min/i.test(m[2]) ? n * 60 : n;
}
const fmt = (s) => {
  s = Math.max(0, Math.ceil(s));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
};
const shuffle = (a) => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const uid = () => "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

function svg(path, size = 20) {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 24 24");
  s.setAttribute("width", size);
  s.setAttribute("height", size);
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", path);
  p.setAttribute("fill", "currentColor");
  s.appendChild(p);
  return s;
}
function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "class") e.className = v;
    else if (k === "style") e.style.cssText = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (v !== undefined && v !== null) e[k] = v;
  }
  for (const k of kids.flat()) if (k !== null && k !== undefined) e.append(k);
  return e;
}

const CSS = `
:host{display:block}
*{box-sizing:border-box}
.wrap{max-width:560px;margin:0 auto;padding:12px;color:var(--primary-text-color,#222);font-family:var(--paper-font-body1_-_font-family,inherit)}
.row{display:flex;gap:8px;align-items:center}
.tabs{display:flex;gap:6px;flex:1}
.tab{flex:1;text-align:center;padding:10px 2px;border-radius:10px;font-size:13px;cursor:pointer;border:1px solid var(--divider-color,#ddd);background:var(--card-background-color,#fff);color:var(--secondary-text-color,#666);user-select:none}
.tab.on{color:#fff;font-weight:600;border-color:transparent}
.ib{border:1px solid var(--divider-color,#ddd);background:var(--card-background-color,#fff);color:var(--primary-text-color,#222);border-radius:10px;width:40px;height:40px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none}
.turn{display:flex;justify-content:space-between;align-items:center;margin:12px 0 4px;gap:8px}
.chip{font-size:13px;padding:6px 14px;border-radius:999px;border:1px solid var(--divider-color,#ccc);cursor:pointer;background:var(--card-background-color,#fff);color:var(--primary-text-color,#222);user-select:none}
.chip.on{background:var(--primary-text-color,#222);color:var(--card-background-color,#fff);border-color:transparent}
.msg{font-size:13px;color:var(--secondary-text-color,#666);text-align:right;flex:1}
.stage{perspective:1200px;margin:10px 0;cursor:pointer}
.inner{display:grid;width:100%;min-height:max(230px,min(56vw,300px));transition:transform .7s cubic-bezier(.3,.7,.3,1);transform-style:preserve-3d}
.inner.flip{transform:rotateY(180deg)}
.inner.wob{animation:wob .38s ease-in-out}
@keyframes wob{0%,100%{transform:rotate(0)}20%{transform:rotate(-3deg) translateX(-6px)}50%{transform:rotate(3deg) translateX(6px)}80%{transform:rotate(-2deg)}}
.face{grid-area:1/1;border-radius:18px;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden;display:flex;flex-direction:column}
.back{align-items:center;justify-content:center;color:#fff;box-shadow:0 1px 0 rgba(255,255,255,.25) inset,6px 6px 0 -2px rgba(0,0,0,.18),12px 12px 0 -4px rgba(0,0,0,.1)}
.back .big{font-size:26px;font-weight:600;letter-spacing:.5px}
.back .sm{font-size:14px;opacity:.9;margin-top:6px}
.front.sx{box-shadow:0 0 0 3px #D4A017,0 0 26px rgba(255,196,60,.65);animation:sxg 1.2s ease-out 3}
@keyframes sxg{0%,100%{box-shadow:0 0 0 3px #D4A017,0 0 10px rgba(255,196,60,.3)}50%{box-shadow:0 0 0 3px #D4A017,0 0 34px rgba(255,196,60,.9)}}
.front{transform:rotateY(180deg);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#ddd)}
.band{height:34px;display:flex;align-items:center;justify-content:space-between;padding:0 16px;font-size:12px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase}
.body{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:18px 22px;gap:8px}
.ttl{font-size:22px;font-weight:600}
.ttl.b{font-size:clamp(16px,4.4vw,21px);font-weight:700}
.txt{font-size:clamp(16px,4.4vw,21px);line-height:1.45}
.foot{height:28px;display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--secondary-text-color,#666)}
.acts{display:flex;flex-direction:column;gap:8px;min-height:84px;justify-content:center}
.hint{text-align:center;font-size:13px;color:var(--secondary-text-color,#666)}
.clock{text-align:center;font-size:44px;font-weight:600;font-variant-numeric:tabular-nums}
.clock.warn{color:#c62828}
.btns{display:flex;gap:8px}
.btn{flex:1;padding:13px 10px;border-radius:12px;border:1px solid var(--divider-color,#ccc);background:var(--card-background-color,#fff);color:var(--primary-text-color,#222);font-size:15px;cursor:pointer;font-family:inherit}
.btn.pri{background:var(--primary-text-color,#222);color:var(--card-background-color,#fff);border-color:transparent;font-weight:600}
.btn.sm{padding:8px 12px;font-size:13px;flex:none}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
.col{border:1px solid var(--divider-color,#ddd);border-radius:12px;padding:8px 10px;min-height:62px}
.col h4{margin:0 0 6px;font-size:12px;font-weight:600;color:var(--secondary-text-color,#666);text-transform:uppercase;letter-spacing:.5px}
.jc{display:inline-block;margin:2px 4px 2px 0;padding:6px 12px;border-radius:999px;background:#E6F1FB;color:#0C447C;border:1px solid #85B7EB;font-size:13px;cursor:pointer;user-select:none}
.none{font-size:12px;color:var(--secondary-text-color,#888)}
h3{margin:0;font-size:18px}
.sub{font-size:12px;color:var(--secondary-text-color,#666);margin:8px 0 4px}
.item{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-top:1px solid var(--divider-color,#e0e0e0)}
.sw{width:38px;height:22px;border-radius:11px;background:var(--divider-color,#bbb);position:relative;cursor:pointer;flex:none;margin-top:2px}
.sw::after{content:"";position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#fff;transition:left .15s}
.sw.on{background:#2e7d32}.sw.on::after{left:18px}
.it{flex:1;min-width:0}
.it p{margin:0;font-size:14px;line-height:1.4;word-break:break-word}
.it small{color:var(--secondary-text-color,#777);font-size:12px}
.it.off p{opacity:.45}
.badge{display:inline-block;font-size:11px;padding:1px 7px;border-radius:999px;background:var(--secondary-background-color,#eee);margin-right:6px}
textarea,input,select{width:100%;font-family:inherit;font-size:14px;padding:8px;border-radius:8px;border:1px solid var(--divider-color,#ccc);background:var(--card-background-color,#fff);color:var(--primary-text-color,#222)}
textarea{resize:vertical}
.form{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.lbl{font-size:12px;color:var(--secondary-text-color,#666);display:block;margin-bottom:2px}
.lvdesc{background:var(--secondary-background-color,#f4f4f6);border-radius:10px;padding:10px 12px;margin:6px 0 4px;font-size:13px;line-height:1.4;color:var(--primary-text-color,#222)}
.home{display:flex;flex-direction:column;gap:14px;padding:26px 0 8px}
.home h2{text-align:center;font-size:26px;margin:0 0 6px}
.home .hrt{text-align:center;color:#C0392B;font-size:44px;line-height:1}
.hbtn{border:0;border-radius:18px;padding:22px 16px;font-size:19px;font-weight:600;cursor:pointer;color:#fff;background:linear-gradient(135deg,#E0455B,#B3243B);box-shadow:0 4px 12px rgba(179,36,59,.3)}
.hbtn.sec{background:var(--card-background-color,#fff);color:var(--primary-text-color,#222);border:1px solid var(--divider-color,#ccc);box-shadow:none}
.hbtn.res{padding:14px;font-size:16px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#222);border:1px dashed var(--divider-color,#aaa);box-shadow:none}
.hbtn small{display:block;font-size:12px;font-weight:400;opacity:.85;margin-top:4px}
.setbtn{align-self:center;display:flex;gap:6px;align-items:center;border:1px solid var(--divider-color,#ddd);background:var(--card-background-color,#fff);color:var(--secondary-text-color,#666);border-radius:12px;padding:10px 16px;font-size:14px;cursor:pointer;margin-top:10px}
.sec3{margin:18px 0 6px;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--secondary-text-color,#666);font-weight:600}
.sep{border-top:1px solid var(--divider-color,#ddd);margin:14px 0 4px}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:10px;font-size:13px;z-index:9;pointer-events:none}
.err{padding:16px;color:#c62828;font-size:14px}
.ov{position:fixed;top:0;left:0;width:100vw;height:100vh;height:100dvh;background:rgba(0,0,0,.55);z-index:10;display:flex;align-items:center;justify-content:center;padding:16px}
.pkw{width:100%;max-width:440px}
.pk{background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#ddd);border-radius:18px;overflow:hidden;min-height:260px;display:flex;flex-direction:column;max-height:80vh;overflow-y:auto}
.applied{margin-top:8px;display:flex;flex-direction:column;gap:6px}
.ap{background:#E6F1FB;color:#0C447C;border:1px solid #85B7EB;border-radius:10px;padding:8px 12px;font-size:13px;line-height:1.4}
.stats{margin-top:14px;border:1px solid var(--divider-color,#ddd);border-radius:12px}
.sth{width:100%;display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:transparent;border:0;color:var(--primary-text-color,#222);font-size:14px;font-weight:600;cursor:pointer;font-family:inherit}
.stb{padding:0 14px 14px}
.sth svg{transition:transform .2s}.sth.open svg{transform:rotate(180deg)}
.lvgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0 12px}
.lvc{border-radius:10px;text-align:center;padding:8px 2px;color:#fff}
.lvc .n{font-size:22px;font-weight:600;line-height:1.1}
.lvc .l{font-size:11px;opacity:.95}
.gm{display:flex;align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--divider-color,#e0e0e0);font-size:13px}
.gm .d{flex:1;min-width:0}
.gm small{color:var(--secondary-text-color,#777);display:block}
.dlg{background:var(--card-background-color,#fff);border-radius:18px;padding:18px;width:100%;max-width:420px}
.dlg h3{margin-bottom:6px}
.dlg p{margin:0 0 4px;font-size:14px;color:var(--secondary-text-color,#666)}
.heat{display:flex;gap:5px;align-items:flex-end}
.seg{flex:1;display:flex;flex-direction:column;align-items:center;gap:1px;padding:9px 2px 8px;border-radius:12px;cursor:pointer;user-select:none;color:var(--secondary-text-color,#666);background:color-mix(in srgb,var(--c) 12%,var(--card-background-color,#fff));border:1px solid color-mix(in srgb,var(--c) 35%,transparent);transition:all .25s}
.seg.reached{background:var(--c);color:var(--t);opacity:.78;border-color:transparent}
.seg.on{background:var(--c);color:var(--t);border-color:transparent;padding-top:14px;padding-bottom:12px;box-shadow:0 0 0 2px var(--card-background-color,#fff),0 0 0 4px var(--c);font-weight:600}
.seg .num{font-size:11px;opacity:.85}.seg .nm{font-size:14px}.seg .cn{font-size:10px;opacity:.9}
.hbar{height:6px;border-radius:3px;margin:9px 2px 2px;background:var(--divider-color,#ddd);overflow:hidden}
.hfill{height:100%;border-radius:3px;background-image:linear-gradient(90deg,#2F7D5B,#E8B93A,#C2571A,#B3261E);background-repeat:no-repeat;transition:width .4s}
.fl{display:flex;gap:8px}
.footrow{display:grid;grid-template-columns:1fr 0 1fr;align-items:center;margin-top:12px}
.footrow>:last-child{justify-self:end}
.invb{background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#ddd);border-radius:14px;padding:10px 12px;margin-bottom:10px;display:flex;flex-direction:column;gap:8px;font-size:14px}
.invb.pend{border:2px solid #C0392B;background:#FDECEA;color:#7a1f16;font-size:17px;padding:16px;animation:invp 1.6s ease-in-out infinite}
.invb.pend button{padding:14px;font-size:16px}
@keyframes invp{0%,100%{box-shadow:0 0 0 0 rgba(192,57,43,.45)}50%{box-shadow:0 0 0 8px rgba(192,57,43,0)}}
.invbtn{width:100%;border:2px solid #CB3A4F;border-radius:16px;padding:14px;font-size:17px;font-weight:600;cursor:pointer;font-family:inherit;color:var(--primary-text-color,#222);background:transparent;box-shadow:none}
.invb .r{display:flex;gap:8px}
.invb button{flex:1;border:0;border-radius:10px;padding:10px;font-size:14px;cursor:pointer;background:#222;color:#fff}
.invb button.sec{background:transparent;color:inherit;border:1px solid currentColor}
.fc{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px}
.newg{display:flex;gap:6px;align-items:center;border:1px solid var(--divider-color,#ddd);background:var(--card-background-color,#fff);color:var(--secondary-text-color,#666);border-radius:10px;padding:8px 14px;font-size:13px;cursor:pointer;font-family:inherit}
.lockbtn{border:1px solid var(--divider-color,#ddd);background:var(--card-background-color,#fff);color:var(--secondary-text-color,#666);border-radius:10px;width:38px;height:38px;display:flex;align-items:center;justify-content:center;cursor:pointer}
.lockscr{display:flex;flex-direction:column;align-items:center;justify-content:space-between;min-height:86vh;min-height:86dvh;padding:22px 0 12px;gap:18px}
.lktop{display:flex;flex-direction:column;align-items:center;gap:12px}
.lockscr h3{font-size:24px}
.dots{display:flex;gap:20px;height:26px;align-items:center}
.dot{width:20px;height:20px;border-radius:50%;border:2px solid var(--primary-text-color,#222)}
.dot.f{background:var(--primary-text-color,#222)}
.dots.shake{animation:wob .38s ease-in-out}
.pad{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;width:100%;max-width:440px}
.key{height:clamp(70px,11vh,108px);height:clamp(70px,11dvh,108px);border-radius:50%;border:1px solid var(--divider-color,#ccc);background:var(--card-background-color,#fff);color:var(--primary-text-color,#222);font-size:clamp(28px,4.6vh,40px);cursor:pointer;display:flex;align-items:center;justify-content:center;font-family:inherit}
.key.ghost{border-color:transparent;background:transparent}
.perr{min-height:18px;font-size:13px;color:#c62828;text-align:center}
`;

class IntesaCard extends HTMLElement {
  _k(key) { return key + ((this.config && this.config.storage_prefix) || ""); }
  _lsGet(key) {
    const k = this._k(key);
    try { const v = localStorage.getItem(k); if (v !== null) return v; } catch (e) { /* ignore */ }
    return (this._mem && this._mem[k]) || null;
  }
  _lsSet(key, val) {
    const k = this._k(key);
    this._mem = this._mem || {};
    this._mem[k] = String(val);
    try { localStorage.setItem(k, String(val)); } catch (e) { /* ignore */ }
  }
  _lsDel(key) {
    const k = this._k(key);
    if (this._mem) delete this._mem[k];
    try { localStorage.removeItem(k); } catch (e) { /* ignore */ }
  }
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.client = uid();
    this.deck = [];
    this.settings = { lui: "Lui", lei: "Lei", title: "Intesa", jolly_chance: 15, read_seconds: 8 };
    this.state = {};
    this.view = "home";
    this.edLevel = "V";
    this.editId = null;
    this._shown = null;
    this._mute = false;
    this._beeped = {};
    this._ready = false;
    this._saveTimers = {};
    this.stats = [];
    this.secret = [];
    this.invite = null;
    this.lock = { locked: true, remaining: null };
    this._lockRecv = Date.now();
    this._users = null;
    this._secAuthor = "lui";
    this._secLevel = "V";
    this._drawing = false;
    this._statsOpen = false;
    this._endDlg = false;
    this.pin = { set: false, v: 0 };
    this._pinEntry = "";
    this._pinBusy = false;
    this._pinMsg = "";
  }

  setConfig(config) {
    this.config = config || {};
    this._mute = this._lsGet("intesa_mute") === "1";
    if (!this.root) this._build();
  }
  getCardSize() { return 8; }
  static getStubConfig() { return {}; }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first && this.root) this._init();
  }

  _build() {
    const style = el("style");
    style.textContent = CSS;
    this.root = el("div", { class: "wrap" });
    this.shadowRoot.append(style, this.root);
    this.root.addEventListener("pointerdown", () => { this._audio(); this._wake(); }, { passive: true });
    this.root.append(el("div", { class: "err" }, "Caricamento di Intesa\u2026"));
    if (this._hass) this._init();
  }

  async _init() {
    if (this._ready || this._initing) return;
    this._initing = true;
    try {
      const d = await this._hass.callWS({ type: "intesa/get" });
      this.deck = d.deck || [];
      this.settings = { ...this.settings, ...(d.settings || {}) };
      this.state = d.state || {};
      this.pin = d.pin || { set: false, v: 0 };
      this.stats = d.stats || [];
      this.secret = d.secret || [];
      this.invite = d.invite || null;
      this._setLock(d.lock);
      this._invSeen = this.invite ? this.invite.ts : 0;
      this._norm();
      if (this._needSave) { this._needSave = false; this._saveState(); }
      await this._hass.connection.subscribeMessage((ev) => this._onEvent(ev), { type: "intesa/subscribe" });
      this._ready = true;
      this._tickTimer = setInterval(() => this._tick(), 250);
      this._render();
    } catch (e) {
      this.root.replaceChildren(
        el("div", { class: "err" }, "Intesa non risponde. Controlla che l'integrazione sia installata e configurata (Impostazioni > Dispositivi e servizi > Aggiungi integrazione > Intesa), poi ricarica la pagina.")
      );
    }
    this._initing = false;
  }

  _my() {
    const uid = this._hass && this._hass.user && this._hass.user.id;
    const st = this.settings;
    if (uid && st.user_lui === uid && st.user_lei !== uid) return "lui";
    if (uid && st.user_lei === uid && st.user_lui !== uid) return "lei";
    const w = this._lsGet("intesa_who");
    return w === "lui" || w === "lei" ? w : null;
  }
  _who() { return this._mapped() ? this._my() : this._secAuthor; }
  _mapped() {
    const uid = this._hass && this._hass.user && this._hass.user.id;
    return !!uid && (this.settings.user_lui === uid || this.settings.user_lei === uid) && this.settings.user_lui !== this.settings.user_lei;
  }
  _invLive() {
    const i = this.invite;
    return i && Date.now() / 1000 - i.ts < 12 * 3600 ? i : null;
  }
  async _inv(type, extra = {}) {
    try {
      const r = await this._hass.callWS({ type: "intesa/" + type, client: this.client, ...extra });
      this.invite = r.invite;
      if (this.invite) this._invSeen = this.invite.ts;
      this._render();
    } catch (e) { this._toast("Operazione non riuscita."); }
  }
  _inviteBar() {
    const i = this._invLive();
    const my = this._my();
    if (!i || !my) return null;
    const other = i.from === "lui" ? "lei" : "lui";
    if (i.status === "pending" && i.from !== my) {
      return el("div", { class: "invb pend" }, el("div", {}, el("b", {}, this._name(i.from)), " ti invita a giocare. Hai voglia?"),
        el("div", { class: "r" },
          el("button", { onclick: () => this._inv("invite_reply", { accept: true, as: my }) }, "Accetto"),
          el("button", { class: "sec", onclick: () => this._inv("invite_reply", { accept: false, as: my }) }, "Non accetto")));
    }
    if (i.from !== my) return null;
    if (i.status === "pending") {
      return el("div", { class: "invb" }, el("div", {}, "Invito inviato a " + this._name(other) + ". In attesa di risposta."),
        el("div", { class: "r" }, el("button", { class: "sec", onclick: () => this._inv("invite_clear") }, "Annulla invito")));
    }
    return el("div", { class: "invb" },
      el("div", {}, i.status === "accepted" ? this._name(other) + " ha accettato. Quando volete, si gioca." : this._name(other) + " per ora non pu\u00f2. Sar\u00e0 per la prossima."),
      el("div", { class: "r" }, el("button", { onclick: () => this._inv("invite_clear") }, "Ok")));
  }
  _inviteNotice() {
    const i = this._invLive();
    if (!i) return null;
    const my = this._my();
    let txt = null;
    if (i.status === "pending" && (!my || i.from !== my)) txt = "Notifica per te, sblocca per continuare.";
    else if (my && i.from === my && i.status !== "pending") txt = "Hai una risposta al tuo invito. Sblocca per vederla.";
    return txt ? el("div", { class: "invb pend", style: "text-align:center" }, txt) : null;
  }
  _inviteControls(big) {
    const wrap = el("div", { class: "fc", style: "margin:0 0 12px" });
    let my = this._my();
    if (!this._mapped()) {
      const row = el("div", { class: "row", style: "justify-content:center;width:100%" }, el("span", { class: "lbl", style: "margin:0 4px 0 0" }, "Sono:"));
      ["lui", "lei"].forEach((w) => row.append(el("span", { class: "chip" + (my === w ? " on" : ""), onclick: () => { this._lsSet("intesa_who", w); this._render(); } }, this._name(w))));
      wrap.append(row);
    }
    if (my) {
      const other = my === "lui" ? "lei" : "lui";
      const i = this._invLive();
      if (!(i && i.status === "pending" && i.from === my)) {
        wrap.append(el("button", { class: "invbtn", onclick: () => this._inv("invite", { from: my }) }, "\u2764  Invita " + this._name(other) + " a giocare"));
      }
    }
    return wrap;
  }

  _awake() { return this._lsGet("intesa_awake") !== "0"; }
  async _wake() {
    if (!this._awake() || this._wl || !navigator.wakeLock || document.visibilityState !== "visible") return;
    try {
      this._wl = await navigator.wakeLock.request("screen");
      this._wl.addEventListener("release", () => { this._wl = null; });
    } catch (e) { this._wl = null; }
  }
  _unwake() {
    if (this._wl) { this._wl.release().catch(() => {}); this._wl = null; }
  }
  disconnectedCallback() {
    clearInterval(this._tickTimer);
    this._ready = false;
    this._initing = false;
    this._unwake();
    if (this._vis) document.removeEventListener("visibilitychange", this._vis);
  }
  connectedCallback() {
    if (this._hass && this.root && !this._ready) this._init();
    this._vis = () => { if (document.visibilityState === "visible") this._wake(); };
    document.addEventListener("visibilitychange", this._vis);
    this._wake();
  }

  _norm() {
    const s = this.state;
    if (!s.turn) { s.turn = Math.random() < 0.5 ? "lui" : "lei"; this._needSave = true; }
    s.level = s.level || "V";
    s.piles = s.piles || {};
    s.col = s.col || {};
    s.col.lui = s.col.lui || [];
    s.col.lei = s.col.lei || [];
    s.cur = s.cur || null;
    s.counts = s.counts || { V: 0, G: 0, A: 0, R: 0 };
    ["V", "G", "A", "R"].forEach((k) => { s.counts[k] = s.counts[k] || 0; });
    if (!s.startedAt) { s.startedAt = Date.now(); this._needSave = true; }
  }

  _onEvent(ev) {
    if (!ev || ev.client === this.client) return;
    if (ev.kind === "deck") this.deck = ev.payload;
    else if (ev.kind === "settings") this.settings = { ...this.settings, ...ev.payload };
    else if (ev.kind === "state") { this.state = ev.payload; this._norm(); }
    else if (ev.kind === "stats") this.stats = ev.payload || [];
    else if (ev.kind === "secret") this.secret = ev.payload || [];
    else if (ev.kind === "invite") {
      this.invite = ev.payload || null;
      if (this.invite && this.invite.ts !== this._invSeen && !this._mute && (this._locked() || this.view === "home")) {
        this._invSeen = this.invite.ts;
        [660, 880].forEach((f, i) => this._beep(f, 0.18, i * 0.22));
      }
    }
    else if (ev.kind === "lock") {
      const was = this._locked();
      this._setLock(ev.payload);
      if (this._locked() && !was) { this.view = "home"; this.editId = null; this._pinEntry = ""; this._pinMsg = ""; }
      else if (this._locked() === was) return;
    }
    else if (ev.kind === "pin") { this.pin = ev.payload; this._pinEntry = ""; this._pinMsg = ""; }
    if (this.view === "config" && this.editId) return;
    this._render();
  }

  /* ---------- persistenza ---------- */
  _saveState() {
    clearTimeout(this._saveTimers.state);
    this._saveTimers.state = setTimeout(() => {
      this._hass.callWS({ type: "intesa/save_state", state: this.state, client: this.client }).catch(() => {});
    }, 120);
  }
  _saveDeck() {
    clearTimeout(this._saveTimers.deck);
    this._saveTimers.deck = setTimeout(() => {
      this._hass.callWS({ type: "intesa/save_deck", deck: this.deck, client: this.client }).catch(() => {});
    }, 400);
  }
  _saveSettings() {
    clearTimeout(this._saveTimers.set);
    this._saveTimers.set = setTimeout(() => {
      this._hass.callWS({ type: "intesa/save_settings", settings: this.settings, client: this.client }).catch(() => {});
    }, 400);
  }

  /* ---------- audio ---------- */
  _audio() {
    try {
      if (!this._ac) this._ac = new (window.AudioContext || window.webkitAudioContext)();
      if (this._ac.state === "suspended") this._ac.resume();
    } catch (e) { /* ignore */ }
  }
  _jingle() {
    // jingle morbido per la carta segreta (file secret.mp3 dell'integrazione)
    if (this._mute) return;
    try {
      if (!this._jAudio) {
        this._jAudio = new Audio(window.INTESA_JINGLE_URL || "/intesa_static/secret.mp3");
        this._jAudio.volume = 0.8;
      }
      this._jAudio.currentTime = 0;
      setTimeout(() => { const p = this._jAudio.play(); if (p && p.catch) p.catch(() => {}); }, 300);
    } catch (e) { /* audio non disponibile */ }
  }
  _beep(freq, dur = 0.15, when = 0, vol = 0.35) {
    const ac = this._ac;
    if (!ac || this._mute) return;
    const t = ac.currentTime + when;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(ac.destination);
    o.start(t);
    o.stop(t + dur + 0.03);
  }
  _toast(text) {
    const t = el("div", { class: "toast" }, text);
    this.shadowRoot.append(t);
    setTimeout(() => t.remove(), 2200);
  }

  /* ---------- mazzo ---------- */
  _card(id) { return this.deck.find((c) => c.id === id); }
  _title() { return (this.config && this.config.title) || this.settings.title || "Intesa"; }
  _name(who) { return who === "lui" ? this.settings.lui : this.settings.lei; }
  _inUse() {
    const s = this.state;
    const ids = new Set([...s.col.lui, ...s.col.lei]);
    if (s.cur) ids.add(s.cur.id);
    return ids;
  }
  _pool(level) {
    const used = this._inUse();
    return this.deck.filter((c) => c.level === level && c.enabled && !used.has(c.id)).map((c) => c.id);
  }
  _secretIds(level) { return this.secret.filter((c) => c.level === level).map((c) => c.id); }
  _pile(level) {
    const valid = (this.state.piles[level] || []).filter((id) => {
      const c = this._card(id);
      if (c) return c.enabled && c.level === level;
      return this.secret.some((x) => x.id === id && x.level === level);
    });
    this.state.piles[level] = valid;
    return valid;
  }
  _remaining(level) {
    const p = this.state.piles[level];
    const n = p ? this._pile(level).length : 0;
    return n > 0 ? n : this._pool(level).length + this._secretIds(level).length;
  }
  _take(level) {
    let pile = this._pile(level);
    if (!pile.length) {
      pile = shuffle(this._pool(level));
      // le carte segrete finiscono nella prima met\u00e0 del mazzo, cos\u00ec escono durante la partita
      this._secretIds(level).forEach((id) => {
        const at = Math.floor(Math.random() * (Math.max(1, Math.ceil(pile.length / 2)) + 1));
        pile.splice(at, 0, id);
      });
      this.state.piles[level] = pile;
    }
    if (!pile.length) return null;
    // opzione: le carte segrete vanno sempre all'altra persona
    let at = 0;
    if (this.settings.secret_to_other) {
      at = pile.findIndex((id) => {
        const m = this.secret.find((x) => x.id === id);
        return !(m && m.author === this.state.turn);
      });
      if (at < 0) return null;
    }
    return pile.splice(at, 1)[0];
  }
  _mkTimer(card) {
    const dur = card ? autoTimer(card.text) : 0;
    if (!dur) return null;
    const now = Date.now();
    const rs = Math.max(0, +this.settings.read_seconds || 0) * 1000;
    return { dur, readUntil: now + rs, endsAt: now + rs + dur * 1000, pausedLeft: null };
  }

  /* ---------- azioni di gioco ---------- */
  _wobbleAndDraw() {
    if (this.state.cur) return;
    this._audio();
    const inner = this.root.querySelector(".inner");
    if (inner) { inner.classList.add("wob"); setTimeout(() => inner.classList.remove("wob"), 400); }
    setTimeout(() => this._draw(), 360);
  }
  async _draw() {
    const s = this.state;
    if (s.cur || this._drawing) return;
    const jollyChance = Math.max(0, +this.settings.jolly_chance || 0);
    let id = null;
    let jolly = false;
    if (Math.random() * 100 < jollyChance) {
      id = this._take("J");
      jolly = !!id;
    }
    if (!id) id = this._take(s.level);
    if (!id) {
      const j = this._take("J");
      if (j) { id = j; jolly = true; }
    }
    if (!id) {
      const onlyOwn = this.settings.secret_to_other && this._pile(s.level).length > 0;
      this._toast(onlyOwn ? "Restano solo carte segrete scritte da te: tocca all'altra persona." : "Nessuna carta abilitata in questo livello. Apri l'editor.");
      return;
    }
    let card = this._card(id);
    let secretBy = null;
    if (!card) {
      const meta = this.secret.find((x) => x.id === id);
      if (!meta) { this._saveState(); this._render(); return; }
      this._drawing = true;
      try {
        const r = await this._hass.callWS({ type: "intesa/reveal_secret", secret_id: id, client: this.client });
        card = r.card;
        secretBy = meta.author;
        if (!this._card(card.id)) this.deck.push(card);
        this.secret = this.secret.filter((x) => x.id !== id);
      } catch (e) {
        this._drawing = false;
        this._toast("Carta segreta non disponibile.");
        return;
      }
      this._drawing = false;
      if (s.cur) return;
    }
    s.cur = { id, by: s.turn, mode: jolly ? "choice" : "play", passTurn: true, timer: jolly ? null : this._mkTimer(card), key: uid(), secretBy };
    this._saveState();
    this._render();
  }
  _useNow() {
    const c = this.state.cur;
    if (!c) return;
    c.mode = "play";
    c.timer = this._mkTimer(this._card(c.id));
    this._saveState();
    this._render();
  }
  _stash() {
    const c = this.state.cur;
    if (!c) return;
    this.state.col[c.by].push(c.id);
    this.state.cur = null;
    this._saveState();
    this._render();
  }
  _peekOpen(who, id) { this._peek = { who, id }; this._render(); }
  _peekClose() { this._peek = null; this._render(); }
  _peekUse() {
    const p = this._peek;
    const s = this.state;
    if (!p) return;
    if (!s.col[p.who].includes(p.id)) { this._peek = null; this._render(); return; }
    if (s.cur && s.cur.mode === "choice") { this._toast("Decidi prima cosa fare con il Jolly appena pescato."); return; }
    s.col[p.who] = s.col[p.who].filter((x) => x !== p.id);
    if (s.cur) {
      s.cur.applied = s.cur.applied || [];
      s.cur.applied.push(p.id);
      this._toast("Jolly usato sulla carta in gioco");
    } else {
      s.cur = { id: p.id, by: p.who, mode: "play", passTurn: false, timer: this._mkTimer(this._card(p.id)), key: uid() };
    }
    this._peek = null;
    this._saveState();
    this._render();
  }
  _renderPeek() {
    const p = this._peek;
    const card = this._card(p.id);
    if (!card || !this.state.col[p.who].includes(p.id)) { this._peek = null; return null; }
    const lc = LV.J;
    const face = el("div", { class: "pk" },
      el("div", { class: "band", style: `background:${lc.c};color:${lc.t}` }, el("span", {}, "Jolly di " + this._name(p.who)), el("span", {})),
      el("div", { class: "body" }, card.title ? el("div", { class: "ttl" }, card.title) : null, el("div", { class: "txt" }, card.text)));
    const cur = this.state.cur;
    const label = cur && cur.mode === "play" ? "Usa sulla carta in gioco" : "Usa ora";
    return el("div", { class: "ov", onclick: (e) => { if (e.target.classList.contains("ov")) this._peekClose(); } },
      el("div", { class: "pkw" }, face, el("div", { class: "btns", style: "margin-top:10px" },
        el("button", { class: "btn pri", onclick: () => this._peekUse() }, label),
        el("button", { class: "btn", onclick: () => this._peekClose() }, "Chiudi"))));
  }
  _tapCard() {
    const c = this.state.cur;
    if (!c || c.mode !== "play") return;
    if (c.timer && this._phase(c.timer).name !== "done") {
      const t = performance.now();
      if (!this._tapAt || t - this._tapAt > 3000) {
        this._tapAt = t;
        this._toast("Timer in corso: tocca di nuovo la carta per concluderla");
        return;
      }
    }
    this._tapAt = 0;
    this._done();
  }
  _skip() {
    if (!this.state.cur) return;
    this.state.cur = null;
    this._saveState();
    this._render();
    this._toast("Carta saltata, il turno non cambia");
  }
  _done() {
    const c = this.state.cur;
    if (!c) return;
    const card = this._card(c.id);
    if (card && this.state.counts[card.level] !== undefined) this.state.counts[card.level] += 1;
    if (c.passTurn) this.state.turn = this.state.turn === "lui" ? "lei" : "lui";
    this.state.cur = null;
    this._saveState();
    this._render();
  }
  _timerStartNow() {
    const t = this.state.cur && this.state.cur.timer;
    if (!t) return;
    const now = Date.now();
    t.readUntil = now;
    t.endsAt = now + t.dur * 1000;
    this._saveState();
    this._render();
  }
  _timerPause() {
    const t = this.state.cur && this.state.cur.timer;
    if (!t) return;
    const ph = this._phase(t);
    if (ph.name === "paused" || ph.name === "done") return;
    t.pausedLeft = ph.name === "reading" ? t.dur : ph.left;
    this._saveState();
    this._render();
  }
  _timerResume() {
    const t = this.state.cur && this.state.cur.timer;
    if (!t || t.pausedLeft === null) return;
    const now = Date.now();
    t.readUntil = now;
    t.endsAt = now + t.pausedLeft * 1000;
    t.pausedLeft = null;
    this._saveState();
    this._render();
  }
  _resetGame() {
    const first = Math.random() < 0.5 ? "lui" : "lei";
    this.state = { turn: first, level: this.state.level, piles: {}, col: { lui: [], lei: [] }, cur: null, counts: { V: 0, G: 0, A: 0, R: 0 }, startedAt: Date.now() };
    this._saveState();
    this._toast("Nuova partita: inizia " + this._name(first));
  }
  _newGame() {
    if (!confirm("Iniziare una nuova partita? Mazzi rimescolati e Jolly messi da parte azzerati. Le statistiche di questa partita non vengono salvate.")) return;
    this._resetGame();
    this._render();
  }
  _endGame(save) {
    if (save) {
      const s = this.state;
      this.stats = this.stats.concat([{ id: uid(), ended_at: new Date(Date.now()).toISOString(), started_at: new Date(s.startedAt || Date.now()).toISOString(), counts: { ...s.counts } }]);
      this._saveStatsNow();
    }
    this._endDlg = false;
    this._resetGame();
    this._render();
    if (save) this._toast("Statistiche salvate");
  }
  _saveStatsNow() {
    this._hass.callWS({ type: "intesa/save_stats", stats: this.stats, client: this.client }).catch(() => {});
  }
  _phase(t) {
    if (t.pausedLeft !== null && t.pausedLeft !== undefined) return { name: "paused", left: t.pausedLeft };
    const now = Date.now();
    if (now < t.readUntil) return { name: "reading", wait: (t.readUntil - now) / 1000 };
    if (now < t.endsAt) return { name: "running", left: (t.endsAt - now) / 1000 };
    return { name: "done", left: 0 };
  }

  /* ---------- timer tick: aggiornamento e suoni ---------- */
  _tick() {
    if (this._lastLocked === false && this._locked()) {
      // blocco automatico scaduto
      this.view = "home"; this.editId = null; this._pinEntry = ""; this._pinMsg = "";
      this._render();
    }
    const cur = this.state.cur;
    if (!cur || !cur.timer || cur.mode !== "play") return;
    const ph = this._phase(cur.timer);
    const key = cur.key;
    if (ph.name === "running") {
      const r = Math.ceil(ph.left);
      if (r <= 10 && r >= 1 && this._beeped[key] !== r) {
        this._beeped[key] = r;
        this._beep(r <= 3 ? 1000 : 760, 0.12);
      }
    } else if (ph.name === "done" && this._beeped[key] !== "end") {
      this._beeped[key] = "end";
      [0, 0.45, 0.9].forEach((w) => this._beep(1100, 0.32, w, 0.5));
    }
    this._paintTimer(ph);
  }
  _paintTimer(ph) {
    if (this.view !== "play") return;
    const clock = this.root.querySelector(".clock");
    const hint = this.root.querySelector(".acts .hint");
    if (!clock && !hint) { if (this._lastPhase && this._lastPhase !== ph.name) this._render(); this._lastPhase = ph.name; return; }
    if (this._lastPhase !== ph.name) { this._lastPhase = ph.name; this._render(); return; }
    if (ph.name === "reading" && hint) hint.textContent = "Leggi con calma: il timer parte tra " + Math.ceil(ph.wait) + " s";
    if (ph.name === "running" && clock) {
      clock.textContent = fmt(ph.left);
      clock.classList.toggle("warn", Math.ceil(ph.left) <= 10);
    }
  }

  /* ---------- rendering ---------- */
  _render() {
    if (!this._ready) return;
    if (this._unlocking) return;
    this._lastLocked = this._locked();
    if (this.view !== "config" || this._locked()) this._secOpen = null;
    if (this._locked()) {
      const note = this._inviteNotice();
      this.root.replaceChildren(...(note ? [note] : []), this._renderLock());
      return;
    }
    const v = this.view;
    const body = v === "config" ? this._renderConfig() : v === "settings" ? this._renderSettings() : v === "play" ? this._renderPlay() : this._renderHome();
    if (v === "play") {
      body.append(this._renderStats());
      if (this._endDlg) body.append(this._renderEnd());
      body.append(el("div", { class: "fc" },
        el("button", { class: "newg", onclick: () => this._newGame() }, svg(ICON.restart, 18), "Nuova partita"),
        el("button", { class: "newg", onclick: () => { this._endDlg = true; this._render(); } }, svg(ICON.flag, 18), "Termina partita")));
    }
    body.append(el("div", { class: "footrow" },
      v === "play" ? el("div", { class: "fl" }, el("button", { class: "newg", title: "Torna al menu", onclick: () => { this.view = "home"; this._render(); } }, "Menu")) : el("div"),
      el("div"),
      this.pin.set ? el("button", { class: "lockbtn", title: "Blocca con il PIN", onclick: () => this._lock() }, svg(ICON.lock, 20)) : el("div")));
    this.root.replaceChildren(body);
    const sc = this.state.cur;
    if (v === "play" && sc && sc.secretBy && this._jingleKey !== sc.key) { this._jingleKey = sc.key; this._jingle(); }
    this._shown = this.state.cur ? this.state.cur.key : null;
    const cur = this.state.cur;
    this._lastPhase = cur && cur.timer && cur.mode === "play" ? this._phase(cur.timer).name : null;
  }

  _inProgress() {
    const s = this.state;
    const n = Object.values(s.counts || {}).reduce((a, b) => a + (+b || 0), 0);
    return !!(s.cur || n > 0 || (s.col && (s.col.lui.length || s.col.lei.length)) || Object.values(s.piles || {}).some((p) => p && p.length));
  }
  _startNew() {
    if (this._inProgress() && !confirm("C'\u00e8 una partita in corso. Iniziarne una nuova? Le statistiche di quella in corso non vengono salvate.")) return;
    this._resetGame();
    this.view = "play";
    this._render();
  }
  _renderHome() {
    const f = el("div", { class: "home" },
      el("div", { class: "hrt" }, "\u2764"),
      el("h2", {}, this._title()));
    const bar = this._inviteBar();
    if (bar) f.append(bar);
    f.append(this._inviteControls(true));
    f.append(
      el("button", { class: "hbtn", onclick: () => this._startNew() }, "Inizia nuova partita", el("small", {}, "Chi comincia lo decide il caso")),
      el("button", { class: "hbtn sec", onclick: () => { this.view = "config"; this.editId = null; this._render(); } }, "Configura nuova partita", el("small", {}, "Carte, livelli, jolly e carte segrete")));
    if (this._inProgress()) {
      f.append(el("button", { class: "hbtn res", onclick: () => { this.view = "play"; this._render(); } }, "Riprendi la partita in corso"));
    }
    f.append(el("button", { class: "setbtn", onclick: () => { this.view = "settings"; this._render(); } }, svg(ICON.gear, 18), "Impostazioni"));
    return f;
  }

  _renderPlay() {
    const s = this.state;
    const cur = s.cur;
    const frag = el("div");
    const lvKey = cur ? (this._card(cur.id) || {}).level || s.level : s.level;

    const order = LEVELS.filter((l) => l.k !== "J");
    const idx = order.findIndex((l) => l.k === s.level);
    const heat = el("div", { class: "heat" });
    order.forEach((l, i) => {
      const n = (s.counts && s.counts[l.k]) || 0;
      heat.append(el("div", {
        class: "seg" + (i === idx ? " on" : i < idx ? " reached" : ""),
        style: `--c:${l.c};--t:${l.t}`,
        onclick: () => {
          if (cur) { this._toast("Concludi prima la carta in gioco."); return; }
          s.level = l.k;
          this._saveState();
          this._render();
        },
      }, el("span", { class: "num" }, String(i + 1)), el("span", { class: "nm" }, l.n), el("span", { class: "cn" }, n + (n === 1 ? " carta" : " carte"))));
    });
    const p = (idx + 1) / order.length;
    const bar = el("div", { class: "hbar" }, el("div", { class: "hfill", style: `width:${p * 100}%;background-size:${100 / p}% 100%` }));
    frag.append(heat, bar);

    const chip = (who) => el("span", {
      class: "chip" + (s.turn === who ? " on" : ""),
      onclick: () => { if (cur) return; s.turn = who; this._saveState(); this._render(); },
    }, this._name(who));
    let msg = "";
    if (!cur) msg = "Tocca a " + this._name(s.turn) + ": pesca dal mazzo " + LV[s.level].n;
    else msg = "Carta per " + this._name(cur.by === "lui" ? "lei" : "lui") + ", pescata da " + this._name(cur.by);
    frag.append(el("div", { class: "turn" }, el("div", { class: "row" }, chip("lui"), chip("lei")), el("div", { class: "msg" }, msg)));

    const L = LV[lvKey] || LV.V;
    const back = el("div", { class: "face back", style: `background:${LV[s.level].c};color:${LV[s.level].t}` },
      el("div", { class: "big" }, LV[s.level].n), el("div", { class: "sm" }, this._remaining(s.level) + (this._remaining(s.level) === 1 ? " carta" : " carte")));
    const card = cur ? this._card(cur.id) : null;
    const isJ = card && card.level === "J";
    const front = el("div", { class: "face front" + (cur && cur.secretBy ? " sx" : "") });
    if (card) {
      const lc = LV[card.level];
      front.append(
        el("div", { class: "band", style: `background:${lc.c};color:${lc.t}` }, el("span", {}, isJ ? "Jolly" : lc.n), el("span", {}, cur.secretBy ? "Segreta di " + this._name(cur.secretBy) : "")),
        el("div", { class: "body" }, card.title ? el("div", { class: isJ ? "ttl" : "ttl b" }, card.title) : null, el("div", { class: "txt" }, card.text)),
        el("div", { class: "foot" }, autoTimer(card.text) ? "Timer: " + fmt(autoTimer(card.text)) : this._title())
      );
    }
    const inner = el("div", { class: "inner" + (cur ? " flip" : "") }, back, front);
    frag.append(el("div", { class: "stage", onclick: () => { if (!cur) this._wobbleAndDraw(); else this._tapCard(); } }, inner));

    const acts = el("div", { class: "acts" });
    const nextName = this._name(cur && cur.passTurn ? (s.turn === "lui" ? "lei" : "lui") : s.turn);
    const skipBtn = () => el("button", { class: "btn pri", onclick: () => this._skip() }, "Salta carta");
    if (!cur) acts.append(el("div", { class: "hint" }, "Tocca il mazzo per pescare"));
    else if (cur.mode === "choice") {
      acts.append(el("div", { class: "hint" }, "Hai pescato un Jolly"),
        el("div", { class: "btns" }, el("button", { class: "btn pri", onclick: () => this._useNow() }, "Usa subito"), el("button", { class: "btn", onclick: () => this._stash() }, "Metti da parte")));
    } else {
      const tapHint = el("div", { class: "hint" }, cur.passTurn ? "Tocca la carta quando avete finito: tocca a " + nextName : "Tocca la carta quando avete finito");
      if (cur.timer) {
        const ph = this._phase(cur.timer);
        if (ph.name === "reading") {
          acts.append(el("div", { class: "hint" }, "Leggi con calma: il timer parte tra " + Math.ceil(ph.wait) + " s"),
            el("div", { class: "btns" }, el("button", { class: "btn", onclick: () => this._timerStartNow() }, "Avvia ora"), skipBtn()), tapHint);
        } else if (ph.name === "running") {
          acts.append(el("div", { class: "clock" + (Math.ceil(ph.left) <= 10 ? " warn" : "") }, fmt(ph.left)),
            el("div", { class: "btns" }, el("button", { class: "btn", onclick: () => this._timerPause() }, "Pausa"), skipBtn()), tapHint);
        } else if (ph.name === "paused") {
          acts.append(el("div", { class: "clock" }, fmt(ph.left)),
            el("div", { class: "btns" }, el("button", { class: "btn", onclick: () => this._timerResume() }, "Riprendi"), skipBtn()), tapHint);
        } else {
          acts.append(el("div", { class: "clock warn" }, "Tempo scaduto"), tapHint, el("div", { class: "btns" }, skipBtn()));
        }
      } else {
        acts.append(tapHint, el("div", { class: "btns" }, skipBtn()));
      }
    }
    frag.append(acts);
    if (cur && cur.applied && cur.applied.length) {
      const box = el("div", { class: "applied" });
      cur.applied.forEach((id) => {
        const j = this._card(id);
        if (j) box.append(el("div", { class: "ap" }, el("b", {}, "Jolly in uso: " + (j.title || "Jolly") + ". "), j.text));
      });
      frag.append(box);
    }

    const cols = el("div", { class: "cols" });
    ["lui", "lei"].forEach((who) => {
      const box = el("div", { class: "col" }, el("h4", {}, "Jolly di " + this._name(who)));
      const list = s.col[who].map((id) => this._card(id)).filter(Boolean);
      if (!list.length) box.append(el("span", { class: "none" }, "Nessuno"));
      list.forEach((c) => box.append(el("span", { class: "jc", onclick: () => this._peekOpen(who, c.id) }, c.title || "Jolly")));
      cols.append(box);
    });
    frag.append(cols);
    const pk = this._peek ? this._renderPeek() : null;
    if (pk) frag.append(pk);
    return frag;
  }

  /* ---------- statistiche ---------- */
  _lvGrid(counts) {
    const g = el("div", { class: "lvgrid" });
    ["V", "G", "A", "R"].forEach((k) => {
      const l = LV[k];
      g.append(el("div", { class: "lvc", style: `background:${l.c};color:${l.t}` }, el("div", { class: "n" }, String(counts[k] || 0)), el("div", { class: "l" }, l.n)));
    });
    return g;
  }
  _dur(ms) {
    if (!(ms > 0)) return "meno di 1 min";
    const m = Math.round(ms / 60000);
    if (m < 1) return "meno di 1 min";
    const h = Math.floor(m / 60), r = m % 60;
    return h ? h + " h " + (r ? r + " min" : "") : m + " min";
  }
  _gameMs(g) {
    const a = Date.parse(g.started_at), b = Date.parse(g.ended_at);
    return isNaN(a) || isNaN(b) ? 0 : b - a;
  }
  _renderStats() {
    const wrap = el("div", { class: "stats" });
    const head = el("button", { class: "sth" + (this._statsOpen ? " open" : ""), onclick: () => { this._statsOpen = !this._statsOpen; this._render(); } },
      el("span", {}, "Statistiche"), svg(ICON.chev, 20));
    wrap.append(head);
    if (!this._statsOpen) return wrap;
    const body = el("div", { class: "stb" });
    const cur = this.state.counts;
    const curTot = ["V", "G", "A", "R"].reduce((a, k) => a + (cur[k] || 0), 0);
    const curMs = this.state.startedAt ? Date.now() - this.state.startedAt : 0;
    body.append(el("div", { class: "sub" }, "Partita in corso: " + curTot + " carte completate" + (curMs ? " \u00b7 durata " + this._dur(curMs) : "")), this._lvGrid(cur));
    if (this.stats.length) {
      const tot = { V: 0, G: 0, A: 0, R: 0 };
      this.stats.forEach((g) => ["V", "G", "A", "R"].forEach((k) => { tot[k] += (g.counts && g.counts[k]) || 0; }));
      const totMs = this.stats.reduce((a, g) => a + this._gameMs(g), 0);
      body.append(el("div", { class: "sub" }, "Totale di " + this.stats.length + (this.stats.length === 1 ? " partita salvata" : " partite salvate") + (totMs ? " \u00b7 durata complessiva " + this._dur(totMs) : "")), this._lvGrid(tot));
      body.append(el("div", { class: "sub" }, "Partite salvate"));
      this.stats.slice().reverse().forEach((g) => {
        const d = new Date(g.ended_at);
        const when = isNaN(d) ? "" : d.toLocaleString("it-IT", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
        const c = g.counts || {};
        const total = ["V", "G", "A", "R"].reduce((a, k) => a + (c[k] || 0), 0);
        body.append(el("div", { class: "gm" },
          el("div", { class: "d" }, when, el("small", {}, LV.V.n + " " + (c.V || 0) + " \u00b7 " + LV.G.n + " " + (c.G || 0) + " \u00b7 " + LV.A.n + " " + (c.A || 0) + " \u00b7 " + LV.R.n + " " + (c.R || 0) + " \u00b7 totale " + total + (this._gameMs(g) ? " \u00b7 durata " + this._dur(this._gameMs(g)) : ""))),
          el("button", { class: "ib", style: "width:34px;height:34px", title: "Elimina", onclick: () => {
            if (!confirm("Eliminare questa partita dalle statistiche?")) return;
            this.stats = this.stats.filter((x) => x.id !== g.id);
            this._saveStatsNow();
            this._render();
          } }, svg(ICON.del, 16))));
      });
    } else {
      body.append(el("div", { class: "none" }, "Nessuna partita salvata. Alla fine di una partita tocca Termina partita e poi Salva statistiche."));
    }
    wrap.append(body);
    return wrap;
  }
  _renderEnd() {
    const c = this.state.counts;
    const tot = ["V", "G", "A", "R"].reduce((a, k) => a + (c[k] || 0), 0);
    return el("div", { class: "ov", onclick: (e) => { if (e.target.classList.contains("ov")) { this._endDlg = false; this._render(); } } },
      el("div", { class: "dlg" },
        el("h3", {}, "Terminare la partita?"),
        el("p", {}, "Carte completate: " + tot + (this.state.startedAt ? ", durata " + this._dur(Date.now() - this.state.startedAt) : "") + ". Vuoi salvare le statistiche di questa partita?"),
        this._lvGrid(c),
        el("div", { class: "btns", style: "flex-direction:column" },
          el("button", { class: "btn pri", onclick: () => this._endGame(true) }, "Salva statistiche"),
          el("button", { class: "btn", onclick: () => this._endGame(false) }, "Non salvare"),
          el("button", { class: "btn", onclick: () => { this._endDlg = false; this._render(); } }, "Annulla"))));
  }

  /* ---------- PIN ---------- */
  _setLock(l) {
    this.lock = l || { locked: false, remaining: null };
    this._lockRecv = Date.now();
  }
  _locked() {
    if (!this.pin.set) return false;
    if (this.lock.locked) return true;
    return this.lock.remaining != null && Date.now() > this._lockRecv + this.lock.remaining * 1000;
  }
  _lock() {
    this._setLock({ locked: true, remaining: null });
    this._hass.callWS({ type: "intesa/lock", client: this.client }).catch(() => {});
    this.view = "home";
    this.editId = null;
    this._pinEntry = "";
    this._pinMsg = "";
    this._render();
  }
  _renderLock() {
    const dots = el("div", { class: "dots" });
    for (let i = 0; i < 4; i++) dots.append(el("div", { class: "dot" + (i < this._pinEntry.length ? " f" : "") }));
    const err = el("div", { class: "perr" }, this._pinMsg);
    const press = (d) => {
      if (this._pinBusy || this._pinEntry.length >= 4) return;
      this._pinEntry += d;
      this._pinMsg = "";
      this._render();
      if (this._pinEntry.length === 4) this._submitPin();
    };
    const pad = el("div", { class: "pad" });
    ["1", "2", "3", "4", "5", "6", "7", "8", "9"].forEach((d) => pad.append(el("button", { class: "key", onclick: () => press(d) }, d)));
    pad.append(el("div"), el("button", { class: "key", onclick: () => press("0") }, "0"),
      el("button", { class: "key ghost", title: "Cancella", onclick: () => { this._pinEntry = this._pinEntry.slice(0, -1); this._pinMsg = ""; this._render(); } }, svg(ICON.back, 32)));
    this._dotsEl = dots;
    return el("div", { class: "lockscr" }, el("div", { class: "lktop" }, svg(ICON.lock, 44), el("h3", {}, this._title()), el("div", { class: "hint" }, "Inserisci il PIN"), dots, err), pad);
  }
  async _submitPin() {
    this._pinBusy = true;
    const entry = this._pinEntry;
    let res = null;
    try { res = await this._hass.callWS({ type: "intesa/verify_pin", pin: entry, client: this.client }); } catch (e) { res = { ok: false, retry_in: 0 }; }
    this._pinBusy = false;
    if (res.ok) {
      this._setLock(res.lock || { locked: false, remaining: null });
      this.view = "home";
      this._pinMsg = "";
      await this._unlockFx();
      this._pinEntry = "";
      this._render();
      return;
    }
    this._pinMsg = res.retry_in > 0 ? "Troppi tentativi. Riprova tra " + res.retry_in + " s" : "PIN errato";
    this._pinEntry = "";
    this._render();
    if (this._dotsEl) { this._dotsEl.classList.add("shake"); }
  }
  _unlockFx() {
    return new Promise((done) => {
      const scr = this.root.querySelector(".lockscr");
      if (!scr || !scr.animate) { done(); return; }
      this._unlocking = true;
      const NS = "http://www.w3.org/2000/svg", D = "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
      const heart = (sz, col) => {
        const e = document.createElementNS(NS, "svg");
        e.setAttribute("viewBox", "0 0 24 24"); e.setAttribute("width", sz); e.setAttribute("height", sz);
        const p = document.createElementNS(NS, "path"); p.setAttribute("d", D); p.setAttribute("fill", col); e.appendChild(p);
        e.style.cssText = "position:absolute;left:50%;top:45%;margin:" + (-sz / 2) + "px 0 0 " + (-sz / 2) + "px;pointer-events:none;opacity:0";
        return e;
      };
      scr.style.position = "relative"; scr.style.overflow = "hidden";
      const fin = () => { this._unlocking = false; done(); };
      const W = Math.min(scr.clientWidth || 300, 360);
      const big = heart(Math.round(W * 0.5), "#C0392B");
      scr.append(big);
      setTimeout(() => {
        scr.querySelectorAll(".lktop,.pad").forEach((n) => n.animate([{ opacity: 1 }, { opacity: 0.25 }], { duration: 250, fill: "forwards" }));
        big.animate([{ opacity: 0, transform: "scale(0)" }, { opacity: 1, transform: "scale(1.25)", offset: 0.6 }, { opacity: 1, transform: "scale(1)" }], { duration: 380, easing: "ease-out", fill: "forwards" });
      }, 300);
      setTimeout(() => big.animate([{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }], { duration: 200, fill: "forwards" }), 700);
      setTimeout(() => {
        big.animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.5)" }], { duration: 140, fill: "forwards" });
        for (let i = 0; i < 26; i++) {
          const a = Math.random() * Math.PI * 2, r = W * (0.25 + Math.random() * 0.4), sz = 12 + Math.random() * 20, rot = (Math.random() - 0.5) * 160;
          const h = heart(sz, i % 3 ? "#C0392B" : "#E0455B"); scr.append(h);
          h.animate([{ opacity: 1, transform: "translate(0,0) scale(.3) rotate(0deg)" },
            { opacity: 1, transform: "translate(" + Math.cos(a) * r * 0.7 + "px," + Math.sin(a) * r * 0.7 + "px) scale(1) rotate(" + rot * 0.6 + "deg)", offset: 0.45 },
            { opacity: 0, transform: "translate(" + Math.cos(a) * r + "px," + (Math.sin(a) * r + 24) + "px) scale(.8) rotate(" + rot + "deg)" }],
          { duration: 620, delay: Math.random() * 60, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" });
        }
      }, 1000);
      setTimeout(fin, 1250);
    });
  }
  async _savePin(oldPin, newPin, done) {
    if (newPin !== null && !/^\d{4}$/.test(newPin)) { this._toast("Il nuovo PIN deve avere 4 cifre."); return; }
    try {
      const r = await this._hass.callWS({ type: "intesa/set_pin", old_pin: oldPin || undefined, new_pin: newPin, client: this.client });
      if (!r.ok) { this._toast(r.retry_in > 0 ? "Troppi tentativi. Riprova tra " + r.retry_in + " s" : "PIN attuale errato."); return; }
      this.pin = { set: r.set, v: r.v };
      this._setLock(r.lock || { locked: false, remaining: null });
      this._toast(r.set ? "PIN salvato" : "PIN rimosso");
      done();
    } catch (e) { this._toast("Impossibile salvare il PIN."); }
  }
  _pinBox() {
    const num = (ph) => el("input", { type: "password", inputMode: "numeric", maxLength: 4, placeholder: ph, autocomplete: "off" });
    const old = this.pin.set ? num("PIN attuale") : null;
    const nw = num("Nuovo PIN (4 cifre)");
    const cf = num("Ripeti il nuovo PIN");
    const clear = () => { [old, nw, cf].forEach((i) => { if (i) i.value = ""; }); };
    const rows = [el("h3", { style: "font-size:15px" }, "PIN di protezione"),
      el("div", { class: "sub", style: "margin:0" }, this.pin.set
        ? "La scheda \u00e8 protetta. Il lucchetto in basso a destra blocca tutti i dispositivi; lo sblocco con il PIN vale per tutti."
        : "Nessun PIN impostato. Imposta 4 cifre per bloccare la scheda: apparir\u00e0 un lucchetto in basso a destra.")];
    const form = el("div", { class: "form" }, old, nw, cf,
      el("div", { class: "row", style: "flex-wrap:wrap" },
        el("button", { class: "btn pri", onclick: () => {
          if (nw.value !== cf.value) { this._toast("I due PIN non coincidono."); return; }
          this._savePin(old ? old.value : "", nw.value, () => { clear(); this._render(); });
        } }, this.pin.set ? "Cambia PIN" : "Imposta PIN"),
        this.pin.set ? el("button", { class: "btn", onclick: () => {
          if (!old.value) { this._toast("Inserisci il PIN attuale."); return; }
          this._savePin(old.value, null, () => { clear(); this._render(); });
        } }, "Rimuovi PIN") : null));
    return el("div", {}, ...rows, form);
  }

  /* ---------- editor ---------- */
  _renderConfig() {
    const frag = el("div");
    frag.append(el("div", { class: "row", style: "justify-content:space-between;margin-bottom:10px" }, el("h3", {}, "Configura partita"),
      el("button", { class: "btn sm", onclick: () => { this.editId = null; this.view = "home"; this._render(); } }, "Indietro")));

    const tabs = el("div", { class: "tabs", style: "margin-bottom:8px" });
    LEVELS.forEach((l) => {
      const all = this.deck.filter((c) => c.level === l.k);
      const on = all.filter((c) => c.enabled).length;
      const act = this.edLevel === l.k;
      tabs.append(el("div", {
        class: "tab" + (act ? " on" : ""), style: (act ? `background:${l.c};color:${l.t};` : "") + "font-size:12px",
        onclick: () => { this.edLevel = l.k; this.editId = null; this._render(); },
      }, l.n + " " + on + "/" + all.length));
    });
    const secTab = el("div", {
      class: "tab" + (this.edLevel === "S" ? " on" : ""), style: (this.edLevel === "S" ? "background:#5B4B8A;color:#fff;" : "") + "font-size:12px",
      onclick: () => { this.edLevel = "S"; this.editId = null; this._render(); },
    }, "Segrete " + this.secret.length);
    tabs.append(secTab);
    tabs.style.flexWrap = "wrap";
    [...tabs.children].forEach((t) => { t.style.flex = "1 1 30%"; });
    frag.append(tabs);
    if (this.edLevel === "S") {
      frag.append(el("div", { class: "lvdesc", style: "border-left:4px solid #5B4B8A" }, el("b", {}, "Segrete: "),
        "Sorprese scritte in segreto. L'altro non ne vede il testo finch\u00e9 la carta non esce durante il gioco, nel mazzo del livello che hai scelto."),
        this._secretOptions(), el("div", { class: "sep" }), this._secretBox());
      return frag;
    }

    const L0 = LV[this.edLevel];
    frag.append(el("div", { class: "lvdesc", style: `border-left:4px solid ${L0.c}` }, el("b", {}, L0.n + ": "), L0.d));
    const vis = this.deck.filter((c) => c.level === this.edLevel);
    const bulk = (v) => { vis.forEach((c) => { c.enabled = v; }); this._saveDeck(); this._render(); };
    frag.append(el("div", { class: "row", style: "margin:8px 0" },
      el("button", { class: "btn sm", onclick: () => bulk(true) }, "Abilita tutte"),
      el("button", { class: "btn sm", onclick: () => bulk(false) }, "Disabilita tutte")));

    if (!vis.length) frag.append(el("div", { class: "sub" }, "Nessuna carta qui."));
    vis.forEach((c) => frag.append(this.editId === c.id ? this._editRow(c) : this._viewRow(c)));

    frag.append(el("div", { class: "sep" }), this._newForm());
    return frag;
  }

  _secretOptions() {
    const chk = (key, label, hint) => {
      const i = el("input", { type: "checkbox", checked: !!this.settings[key], style: "width:auto" });
      i.addEventListener("change", () => { this.settings[key] = i.checked; this._saveSettings(); this._render(); });
      return el("div", { style: "margin:6px 0" }, el("label", { class: "row", style: "font-size:14px;gap:8px" }, i, label), el("div", { class: "sub", style: "margin:2px 0 0 26px" }, hint));
    };
    return el("div", {}, el("h3", { style: "font-size:15px;margin-top:16px" }, "Comportamento delle carte segrete"),
      chk("secret_to_other", "Escono sempre all'altra persona", "Una carta segreta non esce mai a chi l'ha scritta. Spento: escono a caso."));
  }

  _secretBox() {
    const box = el("div");
    const who = el("div", { class: "row", style: "margin:8px 0" });
    if (this._mapped()) {
      who.append(el("span", { class: "lbl", style: "margin:0" }, "Scrivi come " + this._name(this._my()) + " (riconosciuto dal tuo utente)"));
    } else {
      who.append(el("span", { class: "lbl", style: "margin:0 4px 0 0" }, "Chi scrive?"));
      ["lui", "lei"].forEach((w) => who.append(el("span", { class: "chip" + (this._secAuthor === w ? " on" : ""), onclick: () => { this._secAuthor = w; this._render(); } }, this._name(w))));
    }
    const lv = el("select", {}, LEVELS.filter((l) => l.k !== "J").map((l) => el("option", { value: l.k, selected: l.k === this._secLevel }, l.n)));
    lv.addEventListener("change", () => { this._secLevel = lv.value; });
    const stitle = el("input", { placeholder: "Titolo (facoltativo)", autocomplete: "off" });
    const text = el("textarea", { rows: 3, placeholder: "Scrivi la carta segreta", autocomplete: "off" });
    const hint = el("div", { class: "sub", style: "margin:0" }, "Il timer parte da solo se nel testo c'\u00e8 un tempo, per esempio \"2 minuti\".");
    box.append(who, el("div", { class: "form" }, lv, stitle, text, hint,
      el("button", { class: "btn pri", onclick: async () => {
        const t = text.value.trim();
        if (!t) { this._toast("Scrivi il testo della carta."); return; }
        try {
          const r = await this._hass.callWS({ type: "intesa/add_secret", author: this._who(), level: lv.value, title: stitle.value.trim(), text: t, client: this.client });
          this.secret = r.secret;
          text.value = "";
          stitle.value = "";
          this._render();
          this._toast("Carta segreta aggiunta. Il testo ora \u00e8 nascosto.");
        } catch (e) { this._toast("Impossibile aggiungere la carta."); }
      } }, "Aggiungi carta segreta")));
    const vis = this.secret;
    const me = this._who();
    box.append(el("div", { class: "sub" }, vis.length ? "Carte segrete nel mazzo: " + vis.length : "Nessuna carta segreta."));
    vis.forEach((c) => {
      const l = LV[c.level];
      const mine = !!me && c.author === me;
      const open = this._secOpen && this._secOpen[c.id] !== undefined;
      const row = el("div", { class: "gm", style: "flex-wrap:wrap" },
        el("div", { class: "d" }, "Segreta di " + this._name(c.author), el("small", {}, "Livello " + l.n + (mine ? " \u00b7 scritta da te" : " \u00b7 testo nascosto"))));
      if (mine) {
        row.append(el("button", { class: "btn sm", onclick: async () => {
          if (open) { delete this._secOpen[c.id]; this._render(); return; }
          try {
            const r = await this._hass.callWS({ type: "intesa/read_secret", secret_id: c.id, as: me });
            this._secOpen = this._secOpen || {};
            this._secOpen[c.id] = (r.title ? r.title + "\n" : "") + r.text;
            this._render();
          } catch (e) { this._toast("Impossibile aprire la carta."); }
        } }, open ? "Nascondi" : "Apri"));
        row.append(el("button", { class: "ib", style: "width:34px;height:34px", title: "Elimina", onclick: async () => {
          if (!confirm("Eliminare questa carta segreta?")) return;
          try {
            const r = await this._hass.callWS({ type: "intesa/delete_secret", secret_id: c.id, as: me, client: this.client });
            this.secret = r.secret;
            if (this._secOpen) delete this._secOpen[c.id];
            this._render();
          } catch (e) { this._toast("Impossibile eliminare."); }
        } }, svg(ICON.del, 16)));
        if (open) row.append(el("div", { style: "flex-basis:100%;margin-top:6px;padding:10px;border-radius:10px;background:#EFEAF8;color:#2a2147;font-size:14px;white-space:pre-wrap" }, this._secOpen[c.id]));
      }
      box.append(row);
    });
    return box;
  }

  _viewRow(c) {
    const sw = el("div", { class: "sw" + (c.enabled ? " on" : ""), onclick: () => { c.enabled = !c.enabled; this._saveDeck(); this._render(); } });
    const meta = el("small", {}, autoTimer(c.text) ? "timer " + fmt(autoTimer(c.text)) : "senza timer");
    const it = el("div", { class: "it" + (c.enabled ? "" : " off") },
      c.title ? el("p", { style: "font-weight:600" }, c.title) : null, el("p", {}, c.text), meta);
    return el("div", { class: "item" }, sw, it,
      el("button", { class: "ib", style: "width:34px;height:34px", title: "Modifica", onclick: () => { this.editId = c.id; this._render(); } }, svg(ICON.edit, 18)));
  }

  _editRow(c) {
    const title = el("input", { value: c.title || "", placeholder: c.level === "J" ? "Titolo del Jolly (grande, sopra il testo)" : "Titolo (in grassetto all'inizio)" });
    const text = el("textarea", { rows: 4, value: c.text });
    const hint = el("div", { class: "sub", style: "margin:0" }, "Il timer parte da solo se nel testo c'\u00e8 un tempo, per esempio \"2 minuti\" o \"30 secondi\".");
    const form = el("div", { class: "form" }, title, text, hint,
      el("div", { class: "row" },
        el("button", { class: "btn pri sm", onclick: () => {
          const t = text.value.trim();
          if (!t) { this._toast("Scrivi il testo della carta."); return; }
          c.text = t;
          if (title) c.title = title.value.trim();
          this.editId = null; this._saveDeck(); this._render();
        } }, "Salva"),
        el("button", { class: "btn sm", onclick: () => { this.editId = null; this._render(); } }, "Annulla"),
        el("button", { class: "btn sm", style: "margin-left:auto;color:#c62828", onclick: () => {
          if (!confirm("Eliminare questa carta? Dalle impostazioni potrai ripristinare quelle predefinite.")) return;
          this.deck = this.deck.filter((x) => x.id !== c.id);
          this.editId = null; this._saveDeck(); this._render();
        } }, svg(ICON.del, 16))));
    return el("div", { class: "item", style: "display:block" }, form);
  }

  _newForm() {
    const lv = el("select", {}, LEVELS.map((l) => el("option", { value: l.k, selected: l.k === this.edLevel }, l.n)));
    const title = el("input", { placeholder: "Titolo (facoltativo)" });
    const text = el("textarea", { rows: 3, placeholder: "Scrivi il testo della nuova carta" });
    const hint = el("div", { class: "sub", style: "margin:0" }, "Il timer parte da solo se nel testo c'\u00e8 un tempo, per esempio \"2 minuti\" o \"30 secondi\".");
    return el("div", {}, el("h3", { style: "font-size:15px" }, "Nuova carta"), el("div", { class: "form" },
      el("div", { class: "grid2" }, lv, title), text, hint,
      el("button", { class: "btn pri", onclick: () => {
        const t = text.value.trim();
        if (!t) { this._toast("Scrivi il testo della carta."); return; }
        this.deck.push({ id: uid(), level: lv.value, title: title.value.trim(), text: t, enabled: true, source: "Mia" });
        this.edLevel = lv.value;
        this._saveDeck(); this._render(); this._toast("Carta aggiunta");
      } }, "Aggiungi carta")));
  }

  _identityBox() {
    const box = el("div");
    if (this._users === null) {
      this._users = { loading: true };
      this._hass.callWS({ type: "intesa/list_users" }).then((r) => { this._users = r; this._render(); }).catch(() => { this._users = { users: [], notify: [], admin: false }; this._render(); });
      return box.appendChild(el("div", { class: "sub" }, "Caricamento...")), box;
    }
    const u = this._users;
    if (u.loading) return box;
    if (!u.admin) { box.append(el("div", { class: "sub" }, "Solo un amministratore di Home Assistant pu\u00f2 abbinare utenti e notifiche.")); return box; }
    const sel = (key, label, items, none) => {
      const s2 = el("select", {}, el("option", { value: "" }, none), ...items.map((x) => el("option", { value: x.id, selected: x.id === this.settings[key] }, x.name)));
      s2.addEventListener("change", () => { this.settings[key] = s2.value; this._saveSettings(); setTimeout(() => this._render(), 50); });
      return el("div", {}, el("label", { class: "lbl" }, label), s2);
    };
    const users = u.users || [];
    const nts = (u.notify || []).map((n) => ({ id: n, name: "notify." + n }));
    box.append(
      el("div", { class: "sub", style: "margin-top:0" }, "Abbina ogni persona al suo utente di Home Assistant: la scheda la riconosce da sola. Scegli anche il servizio notify che riceve gli inviti (di solito l'app mobile)."),
      el("div", { class: "grid2" }, sel("user_lui", "Utente di " + this._name("lui"), users, "Non abbinato"), sel("user_lei", "Utente di " + this._name("lei"), users, "Non abbinato")),
      (() => {
        const i = el("input", { type: "text", value: this.settings.notify_url || "/love" });
        i.addEventListener("change", () => { this.settings.notify_url = i.value.trim() || "/love"; this._saveSettings(); });
        return el("div", {}, el("label", { class: "lbl" }, "Pagina aperta toccando la notifica"), i);
      })(),
      el("div", { class: "grid2" }, sel("notify_lui", "Notifica a " + this._name("lui"), nts, "Nessuna"), sel("notify_lei", "Notifica a " + this._name("lei"), nts, "Nessuna")));
    return box;
  }

  _renderSettings() {
    const mk = (k, label, type = "text", extra = {}) => {
      const i = el("input", { type, value: this.settings[k], ...extra });
      i.addEventListener("change", () => {
        this.settings[k] = type === "number" ? Math.max(0, parseInt(i.value, 10) || 0) : (i.value.trim() || this.settings[k]);
        this._saveSettings();
      });
      return el("div", {}, el("label", { class: "lbl" }, label), i);
    };
    const frag = el("div");
    frag.append(el("div", { class: "row", style: "justify-content:space-between;margin-bottom:6px" }, el("h3", {}, "Impostazioni"),
      el("button", { class: "btn sm", onclick: () => { this.view = "home"; this._render(); } }, "Indietro")));

    frag.append(el("div", { class: "sec3" }, "Generale"), el("div", { class: "form" },
      mk("title", "Titolo della scheda"),
      el("div", { class: "grid2" }, mk("lui", "Nome di lui"), mk("lei", "Nome di lei"))));

    frag.append(el("div", { class: "sec3" }, "Gioco"), el("div", { class: "form" },
      el("div", { class: "grid2" }, mk("jolly_chance", "Probabilit\u00e0 Jolly (%)", "number", { min: 0, max: 100 }), mk("read_seconds", "Secondi per leggere", "number", { min: 0, max: 60 }))));

    const audio = el("input", { type: "checkbox", checked: !this._mute, style: "width:auto" });
    audio.addEventListener("change", () => { this._mute = !audio.checked; this._lsSet("intesa_mute", this._mute ? "1" : "0"); this._audio(); });
    const aw = el("input", { type: "checkbox", checked: this._awake(), style: "width:auto" });
    aw.addEventListener("change", () => { this._lsSet("intesa_awake", aw.checked ? "1" : "0"); if (aw.checked) this._wake(); else this._unwake(); });
    frag.append(el("div", { class: "sec3" }, "Audio e schermo (questo dispositivo)"), el("div", { class: "form" },
      el("label", { class: "row", style: "font-size:14px;gap:8px" }, audio, "Audio attivo (bip, jingle delle segrete e inviti)"),
      el("label", { class: "row", style: "font-size:14px;gap:8px" }, aw, "Tieni lo schermo acceso")));

    frag.append(el("div", { class: "sec3" }, "Utenti Home Assistant e notifiche"), this._identityBox());

    frag.append(el("div", { class: "sec3" }, "Blocco"), el("div", { class: "form" },
      el("div", { class: "grid2" }, mk("autolock_hours", "Blocco automatico dopo (ore, 0 = mai)", "number", { min: 0, max: 72 }), el("div"))),
      el("div", { class: "sep" }), this._pinBox());
    return frag;
  }
}

if (!customElements.get("intesa-card")) customElements.define("intesa-card", IntesaCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "intesa-card")) {
  window.customCards.push({ type: "intesa-card", name: "Intesa", description: "Gioco di carte per coppie: livelli, mazzo, timer, Jolly ed editor." });
}
