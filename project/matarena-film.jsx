// Matarena – kort film om hva Matarena er. Bygget på animations-v3 (CompositionStage).
const C = { petrol: '#1a363b', land: '#1f3f46', cream: '#f3eee6', card: '#fbf8f2', coral: '#ff8272', coralDk: '#c4523f', mint: '#c6e2ce', ink3: '#2b3f42' };
const DISPLAY = "'Bricolage Grotesque','Instrument Sans',sans-serif";
const BODY = "'Instrument Sans',Helvetica,Arial,sans-serif";
const CX = 1060, CY = 600;
const FX = { blur: true, cam: true };
const lerp = (a, b, p) => a + (b - a) * p;
const prog = (T, a, d) => clamp((T - a) / Math.max(d, 1e-6), 0, 1);

// The only three motion helpers in the piece.
const MOTION = {
  enter(T, a, b, o = {}) {
    const dy = o.dy ?? 32, blur = o.blur ?? 8;
    const pi = Easing.easeOutQuart(prog(T, a, o.dur ?? 0.9));
    const po = b == null ? 0 : Easing.easeInOutCubic(prog(T, b, o.out ?? 0.6));
    const y = (1 - pi) * dy - po * dy * 0.6 + (o.lift || 0);
    const bl = FX.blur ? Math.max(1 - pi, po) * blur : 0;
    return { opacity: pi * (1 - po), transform: `translate3d(0,${y.toFixed(2)}px,0)`, filter: bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : 'none' };
  },
  draw(T, a, d) { return Easing.easeInOutCubic(prog(T, a, d)); },
  pop(T, a, d = 0.7) { return Easing.easeOutBack(prog(T, a, d)); },
};

const H2 = { margin: 0, fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.02, textWrap: 'balance' };
const EM = { fontStyle: 'normal', color: C.coral };
const PILL = { padding: '12px 22px', borderRadius: 999, background: 'rgba(26,54,59,.82)', boxShadow: 'inset 0 0 0 1.5px rgba(255,130,114,.75),0 12px 30px -12px rgba(0,0,0,.5)', fontSize: 26, fontWeight: 600, lineHeight: 1.2, color: C.cream, whiteSpace: 'nowrap' };

function Eyebrow({ style, color = C.mint, children }) {
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 24, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', lineHeight: 1.2, color, ...style }}>
      <span style={{ width: 10, height: 10, borderRadius: '50%', background: C.coral }}></span>{children}
    </span>
  );
}

// ── Kystdata ────────────────────────────────────────────────
let COAST_D = null;
const coastSubs = new Set();
fetch('assets/vestland-coast.json').then(r => r.json()).then(j => { COAST_D = j.d; coastSubs.forEach(f => f()); }).catch(() => {});
function useCoast() {
  const [, bump] = React.useState(0);
  React.useEffect(() => {
    if (COAST_D) return;
    const cb = () => bump(x => x + 1);
    coastSubs.add(cb);
    return () => coastSubs.delete(cb);
  }, []);
  return COAST_D;
}

const DOTS = [[1163.6,790.5,0],[1042.3,350.4,0],[1116.7,1016.6,1],[1385.1,301.9,1],[1274.9,98.6,0],[1284.9,596.9,0],[1187,356.1,0],[1113.2,119.6,0],[1050.5,114.4,0],[1055.2,234.8,1],[957.9,396.4,0],[1056.9,983.3,0],[1268.5,337.9,0],[1020.6,803.6,0],[1109.7,936,0],[1003,160.2,1],[1011.2,77,1],[1206.3,879.8,0],[1130.7,854.2,0],[1077.4,845.5,0],[1087.4,377.1,0],[1322.4,552.9,0],[1333.5,368,0],[1354.6,421.9,0],[1168.3,922.5,0],[1254.4,677.9,0],[1178.8,32.5,0],[1175.9,993,1],[1133.1,243.4,1],[1180.6,122.5,1],[1420.8,242.8,1],[1038.2,888.4,0],[987.2,351,0],[1133.1,332.7,0],[1083.3,53.6,1],[1063.4,178.8,0],[1178.8,1049.2,0],[1393.3,361.8,0],[1436.6,321.3,1],[1230.9,946.2,0],[1225.7,393,0],[1221.6,775.2,0],[1259.1,870,0],[1272.6,1029.4,1]];
const LIT = DOTS.map((d, i) => ({ x: d[0], y: d[1], i, lit: d[2] })).filter(d => d.lit)
  .sort((a, b) => Math.hypot(a.x - CX, a.y - CY) - Math.hypot(b.x - CX, b.y - CY));
const LIT_ORDER = {};
LIT.forEach((d, k) => { LIT_ORDER[d.i] = k; });
const invIO = p => (p < 0.5 ? Math.cbrt(p / 4) : 1 - Math.cbrt(2 * (1 - p)) / 2);

const CARD = { top: 280, h: 640, gap: 24, left: 100, w: (1720 - 48) / 3, imgH: 320 };
const cardX = i => CARD.left + i * (CARD.w + CARD.gap);
const WIN = [[2.2, 3.6], [3.6, 5.0], [5.0, 6.7]];

function cuesOf(CUES) {
  return { open: CUES['Åpning'], coast: CUES['Kysten'], meet: CUES['Møteplassen'], fest: CUES['Festivalene'], three: CUES['Tre spor'], fwd: CUES['Fremover'], end: CUES['Avslutning'] };
}

function camScale(T, c) {
  const k = FX.cam ? 1 : 0;
  if (T < c.meet) return 1 + 0.06 * k * MOTION.draw(T, c.coast, 7);
  if (T < c.fest) return 1 + 0.06 * k + 0.09 * k * MOTION.draw(T, c.meet, 5.6) + 0.28 * MOTION.draw(T, c.meet + 5.6, 1.4);
  return 1 + 0.14 * k * (1 - MOTION.draw(T, c.fwd - 1.0, 9));
}

function waveH(T, c) {
  if (T < c.fest) return -150 + 770 * MOTION.draw(T, c.open, 1.1) - 770 * MOTION.draw(T, c.open + 4.0, 1.2);
  if (T < c.fwd - 1.0) return 1240;
  if (T < c.end) return lerp(1240, -170, MOTION.draw(T, c.fwd - 1.0, 1.6));
  return lerp(-170, 580, MOTION.draw(T, c.end, 1.2));
}

function lineP(T, c) {
  if (T < c.fest) return MOTION.draw(T, c.open + 0.5, 2.0);
  if (T < c.end) return 1;
  return MOTION.draw(T, c.end + 0.5, 2.0);
}

function pulseOff(T, a, period, travel, stop) {
  if (T < a) return 0.07;
  const n = Math.floor((T - a) / period), launch = a + n * period;
  if (launch > stop) return 0.07;
  const q = MOTION.draw(T, launch, travel);
  return q >= 1 ? 0.07 : 0.07 - 1.07 * q;
}

function cardMotion(i, T, c) {
  const a = c.three - 0.6 + i * 0.25, e = c.three + 6.7 + i * 0.08;
  const w = WIN[i];
  const act = MOTION.draw(T, c.three + w[0], 0.5) * (1 - MOTION.draw(T, c.three + w[1], 0.5));
  return { a, e, act, style: MOTION.enter(T, a, e, { dy: 40, dur: 1.0, lift: -12 * act }), exitOnly: MOTION.enter(T, -1e9, e, { dy: 40, lift: -12 * act }) };
}

// ── Lag 1: kart, prikker, linjer og sirkelen ──────────────────
function MapLayer({ T, c }) {
  const d = useCoast();
  const hidden = T < c.coast - 0.6 || (T >= c.fest + 0.05 && T < c.fwd - 1.0);
  const endF = MOTION.draw(T, c.end + 0.2, 0.8);
  const s = camScale(T, c);
  const swA = c.coast - 0.4, swD = 2.8;
  const swP = MOTION.draw(T, swA, swD);
  const swY = lerp(-40, 1120, swP);
  const swVis = swP > 0 && swP < 1 ? Math.sin(swP * Math.PI) : 0;

  // sirkelen
  const inM = T < c.fest;
  const discP = inM ? MOTION.pop(T, c.meet + 0.9, 0.9) : (T >= c.fwd ? MOTION.pop(T, c.fwd + 0.6, 0.9) : 0);
  const discO = inM ? prog(T, c.meet + 0.9, 0.3) : (T >= c.fwd ? prog(T, c.fwd + 0.6, 0.3) : 0);
  const contO = inM ? prog(T, c.meet + 1.0, 0.4) * (1 - prog(T, c.meet + 5.2, 0.4)) : prog(T, c.fwd + 0.8, 0.4);
  const shift = inM ? 64 : lerp(64, 0, MOTION.draw(T, c.fwd + 1.2, 0.8));
  const teamA = inM ? c.meet + 1.25 : c.fwd + 1.0;
  const rows = [['KI-lag', 170, 'linear-gradient(180deg,#d3eadb,#bcdcc6)', C.petrol, 1.9], ['Verktøyene i dag', 246, 'linear-gradient(180deg,#f1ece3,#e4ddd1)', C.petrol, 1.7], ['Felles data', 262, 'linear-gradient(180deg,#24474e,#1a363b)', C.cream, 1.5]];

  // pulserende ring
  const ringWin = inM ? [c.meet + 1.8, c.meet + 5.2] : [c.fwd + 2.2, c.end + 2];
  let pr = { o: 0, s: 1 };
  if (T >= ringWin[0]) {
    const n = Math.floor((T - ringWin[0]) / 2.0), st = ringWin[0] + n * 2.0;
    if (st <= ringWin[1]) { const q = MOTION.draw(T, st, 1.6); pr = { o: q < 1 ? 0.75 * (1 - q) : 0, s: 1 + 0.6 * q }; }
  }
  const bigRing = T >= c.fwd ? MOTION.draw(T, c.fwd + 2.4, 1.6) : 0;

  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, visibility: hidden ? 'hidden' : 'visible', transformOrigin: `${CX}px ${CY}px`, transform: `scale(${s.toFixed(4)})` }}>
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{ position: 'absolute', left: 0, top: 0, opacity: 1 - 0.5 * endF, clipPath: `inset(0px 0px ${Math.max(0, 1080 - swY).toFixed(1)}px 0px)` }}>
        {d && <path d={d} fill={C.land} fillRule="evenodd" stroke="rgba(243,238,230,.24)" strokeWidth="1.3" strokeLinejoin="round"></path>}
      </svg>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg,rgba(26,54,59,0) 70%,rgba(26,54,59,.55))' }}></div>
      <div style={{ position: 'absolute', left: 0, top: swY - 1, width: 1920, height: 2, opacity: swVis, background: 'linear-gradient(90deg,rgba(255,130,114,0) 38%,rgba(255,130,114,.95) 58%,rgba(255,130,114,.95) 78%,rgba(255,130,114,0))', boxShadow: '0 0 22px rgba(255,130,114,.75)' }}></div>

      <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: 1 - endF }}>
        {LIT.map((p, k) => {
          const a = c.meet + 0.2 + k * 0.08;
          const fade = 1 - MOTION.draw(T, c.meet + 5.2, 0.4);
          const dIn = `M ${p.x} ${p.y} L ${CX} ${CY}`;
          return (
            <g key={'in' + k} opacity={inM ? fade : 0}>
              <path d={dIn} pathLength="1" strokeDasharray="1 1.1" strokeDashoffset={1 - MOTION.draw(T, a, 0.9)} fill="none" stroke={C.cream} strokeOpacity=".22" strokeWidth="1.5"></path>
              <path d={dIn} pathLength="1" strokeDasharray="0.07 2" strokeDashoffset={pulseOff(T, a, 2.0, 1.0, c.meet + 5.0)} fill="none" stroke={C.cream} strokeWidth="3.5" strokeLinecap="round"></path>
            </g>
          );
        })}
        {LIT.map((p, k) => {
          const b = c.fwd + 2.4 + k * 0.09;
          const dOut = `M ${CX} ${CY} L ${p.x} ${p.y}`;
          return (
            <g key={'out' + k} opacity={T >= c.fwd ? 1 : 0}>
              <path d={dOut} pathLength="1" strokeDasharray="1 1.1" strokeDashoffset={1 - MOTION.draw(T, b, 1.1)} fill="none" stroke={C.coral} strokeOpacity=".22" strokeWidth="1.5"></path>
              <path d={dOut} pathLength="1" strokeDasharray="0.07 2" strokeDashoffset={pulseOff(T, b, 2.2, 1.1, c.end + 2)} fill="none" stroke={C.coral} strokeWidth="3.5" strokeLinecap="round"></path>
            </g>
          );
        })}
      </svg>

      {DOTS.map((p, i) => {
        const at = swA + invIO(clamp((p[1] + 40) / 1160, 0, 1)) * swD;
        const ps = MOTION.pop(T, at, 0.6);
        const k = LIT_ORDER[i];
        const lit = k == null || T < c.fwd ? 0 : MOTION.draw(T, c.fwd + 2.4 + k * 0.09 + 0.95, 0.35);
        return (
          <span key={i} style={{ position: 'absolute', left: p[0] - 6, top: p[1] - 6, width: 12, height: 12, borderRadius: '50%', background: 'rgba(243,238,230,.85)', boxShadow: '0 0 0 4px rgba(243,238,230,.08)', opacity: prog(T, at, 0.2) * (1 - endF), transform: `scale(${ps.toFixed(3)})` }}>
            <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: C.coral, boxShadow: '0 0 0 5px rgba(255,130,114,.22),0 0 18px rgba(255,130,114,.85)', opacity: lit, transform: `scale(${1 + 0.25 * lit})` }}></span>
          </span>
        );
      })}

      <div style={{ position: 'absolute', left: CX, top: CY, width: 0, height: 0, opacity: 1 - endF }}>
        <div style={{ position: 'absolute', left: -320, top: -320, width: 640, height: 640, borderRadius: '50%', boxShadow: 'inset 0 0 0 1.5px rgba(255,130,114,.6)', background: 'radial-gradient(circle,rgba(255,130,114,0) 52%,rgba(255,130,114,.08))', opacity: bigRing, transform: `scale(${lerp(0.55, 1, bigRing)})` }}></div>
        <span style={{ position: 'absolute', left: 0, top: 320, ...PILL, fontSize: 24, padding: '10px 20px', ...MOTION.enter(T, c.fwd + 3.2, null, { dy: 16, blur: 4 }), opacity: T >= c.fwd ? MOTION.enter(T, c.fwd + 3.2, null).opacity : 0, transform: `translate(-50%,-50%) ${MOTION.enter(T, c.fwd + 3.2, null, { dy: 16 }).transform}` }}>Smak av kysten · Smak fra Vest · festivalene</span>
        <div style={{ position: 'absolute', left: -300, top: -300, width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle,rgba(255,130,114,.24),rgba(255,130,114,0) 62%)', opacity: discO }}></div>
        <div style={{ position: 'absolute', left: -180, top: -180, width: 360, height: 360, borderRadius: '50%', boxShadow: '0 0 0 2px #ff8272', opacity: pr.o, transform: `scale(${pr.s.toFixed(3)})` }}></div>
        <div style={{ position: 'absolute', left: -180, top: -180, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle at 50% 30%,#ffffff,#f6f1e9 70%)', boxShadow: 'inset 0 0 0 1px rgba(26,54,59,.06),inset 0 -14px 30px -18px rgba(26,54,59,.18),0 0 0 10px rgba(251,248,242,.07),0 0 0 11px rgba(255,130,114,.28),0 30px 80px -20px rgba(0,0,0,.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.petrol, opacity: discO, transform: `scale(${lerp(0.4, 1, discP).toFixed(3)})` }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: contO, transform: `translateY(${shift.toFixed(2)}px)` }}>
            <img src="assets/matarena-logo-teal-hq.png" alt="Matarena" style={{ width: 204, height: 'auto', display: 'block', margin: '-4px 0 -2px' }} />
            <span style={{ display: 'flex', alignItems: 'flex-start', gap: 11, height: 24 }}>
              {[8, 3, 0, 3, 8].map((mt, i) => (
                <span key={i} style={{ width: 14, height: 14, borderRadius: '50%', marginTop: mt, background: C.petrol, boxShadow: '0 0 0 3px #fbf8f2,0 4px 8px -2px rgba(26,54,59,.4)', transform: `scale(${MOTION.pop(T, teamA + i * 0.06, 0.55).toFixed(3)})` }}></span>
              ))}
            </span>
            <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, marginTop: 2 }}>
              {rows.map(([label, w, bg, col, at]) => (
                <span key={label} style={{ width: w, height: 36, borderRadius: 11, background: bg, color: col, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 600, lineHeight: 1, letterSpacing: '-.01em', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.5),0 8px 14px -10px rgba(26,54,59,.55)', ...(inM ? { opacity: 0 } : MOTION.enter(T, c.fwd + at, null, { dy: 18, blur: 0, dur: 0.7 })) }}>{label}</span>
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Lag 2: den kremfargede bølgen (åpning, tre spor, avslutning) ──
function CreamWave({ T, c }) {
  const h = waveH(T, c), p = lineP(T, c);
  const a = Math.sin(T * 0.7) * 14, b = Math.cos(T * 0.55) * 12;
  const band = `M0 -40 H1920 V${h - 10} C 1560 ${h + 40 + a}, 1280 ${h - 50 - b}, 960 ${h - 10} C 640 ${h + 30 - a}, 360 ${h - 50 + b}, 0 ${h} Z`;
  const line = `M0 ${h + 38} C 360 ${h - 12 + b}, 640 ${h + 68 - a}, 960 ${h + 28} C 1280 ${h - 12 - b}, 1560 ${h + 78 + a}, 1920 ${h + 28}`;
  return (
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
      <path d={band} fill={C.cream}></path>
      <path d={line} pathLength="1" strokeDasharray="1 1.1" strokeDashoffset={1 - p} fill="none" stroke={C.coral} strokeWidth="4" strokeLinecap="round"></path>
    </svg>
  );
}

function Opening({ T, c }) {
  const h = waveH(T, c);
  const logo = MOTION.enter(T, c.open + 0.45, null, { dy: 24 });
  const sc = 1 + 0.03 * MOTION.draw(T, c.open, 5);
  return (
    <div style={{ position: 'absolute', inset: 0, visibility: T < c.coast + 0.6 ? 'visible' : 'hidden' }}>
      <img src="assets/matarena-logo-teal-hq.png" alt="Matarena" style={{ position: 'absolute', left: 660, top: h - 320 - 105, width: 600, height: 'auto', display: 'block', opacity: logo.opacity, filter: logo.filter, transform: `${logo.transform} scale(${sc.toFixed(4)})` }} />
      <h1 style={{ ...H2, position: 'absolute', left: 100, right: 100, top: 730, textAlign: 'center', fontSize: 132, lineHeight: 0.95, color: C.cream, ...MOTION.enter(T, c.open + 1.3, c.open + 3.9, { dy: 40 }) }}>Hva er <em style={EM}>Matarena</em>?</h1>
    </div>
  );
}

function CoastText({ T, c }) {
  const out = c.meet;
  const pills = [['Fiskere', 1450, 225], ['Bønder', 1590, 440], ['Produsenter', 1450, 700], ['Kokker', 1340, 925]];
  return (
    <div style={{ position: 'absolute', inset: 0, visibility: T > c.coast && T < c.meet + 1 ? 'visible' : 'hidden' }}>
      <div style={{ position: 'absolute', left: 100, top: 360, width: 760, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <Eyebrow style={MOTION.enter(T, c.coast + 1.0, out)}>Vestland</Eyebrow>
        <h2 style={{ ...H2, fontSize: 68, color: C.cream, ...MOTION.enter(T, c.coast + 1.3, out) }}>Langs kysten finnes <em style={EM}>råvarene</em> – og folka bak dem.</h2>
      </div>
      {pills.map(([n, x, y], i) => {
        const st = MOTION.enter(T, c.coast + 2.9 + i * 0.25, out + 0.05 * i, { dy: 16, blur: 4 });
        return <span key={n} style={{ position: 'absolute', left: x, top: y, ...PILL, fontSize: 24, padding: '10px 20px', ...st, transform: `translate(-50%,-50%) ${st.transform}` }}>{n}</span>;
      })}
    </div>
  );
}

function MeetText({ T, c }) {
  const a = c.meet, out = c.meet + 5.2;
  return (
    <div style={{ position: 'absolute', left: 100, top: 350, width: 720, display: 'flex', flexDirection: 'column', gap: 22, visibility: T > a && T < c.fest ? 'visible' : 'hidden' }}>
      <Eyebrow style={MOTION.enter(T, a + 1.4, out)}>Møteplassen</Eyebrow>
      <h2 style={{ ...H2, fontSize: 84, color: C.cream, ...MOTION.enter(T, a + 1.6, out) }}>Matarena <em style={EM}>samler</em> dem.</h2>
      <p style={{ margin: '6px 0 0', fontSize: 34, lineHeight: 1.3, color: C.mint, textWrap: 'pretty', ...MOTION.enter(T, a + 2.3, out) }}>En arena for maten fra Vestland – og menneskene som lager den.</p>
    </div>
  );
}

// ── Lag 3: tre spor (kort på krem) ─────────────────────────────
const ICON = {
  cloche: <svg viewBox="0 0 40 40" style={{ width: 30, height: 30 }} fill="none" stroke={C.cream} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M7 28 H33"></path><path d="M10 28 C10 20, 14.5 15, 20 15 C25.5 15, 30 20, 30 28" stroke={C.coral}></path><path d="M20 15 V11"></path></svg>,
  net: <svg viewBox="0 0 40 40" style={{ width: 30, height: 30 }} fill="none" stroke={C.cream} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="28" r="3.5"></circle><circle cx="20" cy="12" r="3.5" stroke={C.coral}></circle><circle cx="31" cy="26" r="3.5"></circle><path d="M11 25 L18 15 M23 14 L29 23"></path></svg>,
  fish: <svg viewBox="0 0 40 40" style={{ width: 30, height: 30 }} fill="none" stroke={C.cream} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 20 C 10 12.5, 21 11.5, 28 20 C 21 28.5, 10 27.5, 5 20 Z"></path><path d="M28 20 L35 14.5 V25.5 Z" stroke={C.coral}></path></svg>,
};
const CARDS = [
  { title: 'Festivaler', body: 'Bergen Matfestival, Norsk Siderfestival og Bergen Sjømatfestival.', icon: 'cloche' },
  { title: 'Nettverk', body: 'Smak av kysten og Smak fra Vest – bedrifter som deler erfaringer og løfter hverandre.', icon: 'net' },
  { title: 'Skole', body: 'Sjømatspire – kokker på skolebesøk som gir barn smak for sjømat.', icon: 'fish' },
];

function mixHex(a, b, p) {
  const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16));
  return 'rgb(' + pa.map((v, i) => Math.round(lerp(v, pb[i], p))).join(',') + ')';
}

function ThreeCards({ T, c }) {
  const a = c.three, out = c.three + 6.7;
  const words = ['Festivaler,', 'nettverk', 'og', 'skole'];
  const wordK = [0, 1, null, 2];
  const kb = 1.06 - 0.06 * MOTION.draw(T, a - 0.5, 7.5);
  const m1 = MOTION.draw(T, a + 3.6, 0.6), m2 = MOTION.draw(T, a + 5.0, 0.6);
  const mIn = MOTION.draw(T, a + 2.2, 0.6);
  const mEx = MOTION.enter(T, -1e9, out, { dy: 20 });
  return (
    <div style={{ position: 'absolute', inset: 0, color: C.petrol, visibility: T > c.fest + 6 && T < c.fwd ? 'visible' : 'hidden' }}>
      <div style={{ position: 'absolute', left: 100, top: 64, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Eyebrow color={C.coralDk} style={MOTION.enter(T, a + 0.1, out)}>Det Matarena gjør</Eyebrow>
        <h2 style={{ ...H2, fontSize: 80, display: 'flex', gap: '0 22px', ...MOTION.enter(T, a + 0.3, out) }}>
          {words.map((w, i) => <span key={w} style={{ color: wordK[i] == null ? C.petrol : mixHex(C.petrol, C.coralDk, MOTION.draw(T, a + WIN[wordK[i]][0], 0.5)) }}>{w}</span>)}
        </h2>
      </div>
      {CARDS.map((cd, i) => {
        const m = cardMotion(i, T, c);
        return (
          <div key={cd.title} style={{ position: 'absolute', left: cardX(i), top: CARD.top, width: CARD.w, height: CARD.h, borderRadius: 28, background: C.card, boxShadow: `inset 0 1px 0 rgba(255,255,255,.85),0 0 0 ${lerp(1, 2, m.act)}px ${m.act > 0.01 ? `rgba(255,130,114,${(0.9 * m.act).toFixed(3)})` : 'rgba(26,54,59,.06)'},0 ${lerp(20, 34, m.act)}px ${lerp(40, 60, m.act)}px -28px rgba(26,54,59,.42)`, ...m.style }}>
            <div style={{ position: 'absolute', left: 14, top: 14, width: CARD.w - 28, height: CARD.imgH, borderRadius: 20, overflow: 'hidden', background: i === 0 ? '#e6e0d6' : i === 1 ? '#ffffff' : C.petrol, boxShadow: i === 1 ? 'inset 0 0 0 1px rgba(26,54,59,.08)' : 'none' }}>
              {i === 1 && <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${kb.toFixed(4)})` }}><img src="assets/logo-smak-av-kysten-hq.png" alt="Smak av kysten" style={{ height: 230, width: 'auto', display: 'block' }} /></div>}
              {i === 2 && (
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, transform: `scale(${kb.toFixed(4)})` }}>
                  <svg viewBox="0 0 40 40" style={{ width: 150, height: 150 }} fill="none" stroke={C.coral} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 20 C 10 12.5, 21 11.5, 28 20 C 21 28.5, 10 27.5, 5 20 Z"></path><path d="M28 20 L35 14.5 V25.5 Z"></path><circle cx="12" cy="19" r="1.3" fill={C.coral}></circle></svg>
                  <span style={{ fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.035em', fontSize: 52, lineHeight: 1, color: C.cream }}>Sjømatspire</span>
                </div>
              )}
            </div>
            <div style={{ position: 'absolute', left: 30, right: 30, top: CARD.imgH + 42, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, ...MOTION.enter(T, m.a + 0.35, null, { dy: 20 }) }}>
                <span style={{ flex: 'none', width: 54, height: 54, borderRadius: 16, background: C.petrol, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.1),0 10px 18px -10px rgba(26,54,59,.7)' }}>{ICON[cd.icon]}</span>
                <span style={{ fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.035em', fontSize: 44, lineHeight: 1.05 }}>{cd.title}</span>
              </div>
              <p style={{ margin: 0, fontSize: 28, lineHeight: 1.36, color: C.ink3, textWrap: 'pretty', ...MOTION.enter(T, m.a + 0.5, null, { dy: 20 }) }}>{cd.body}</p>
            </div>
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: cardX(0) + (CARD.w + CARD.gap) * (m1 + m2), top: CARD.top + CARD.h + 26, width: CARD.w, height: 6, borderRadius: 3, background: C.coral, transformOrigin: 'left center', opacity: mEx.opacity, transform: `scaleX(${mIn.toFixed(4)})` }}></div>
    </div>
  );
}

// ── Lag 4: festivalbildet (sirkel → fullskjerm → kort) ─────────
function PhotoLayer({ T, c }) {
  const t0 = c.meet + 5.6, tS = c.fest + 6.6;
  const pS = MOTION.draw(T, tS, 1.4);
  const ix = cardX(0) + 14, iy = CARD.top + 14, iw = CARD.w - 28, ih = CARD.imgH;
  let clip = 'none';
  if (T < c.fest) clip = `circle(${lerp(180 * camScale(t0, c), 1250, MOTION.draw(T, t0, 1.3)).toFixed(1)}px at ${CX}px ${CY}px)`;
  let ex = { opacity: 1, transform: 'none', filter: 'none' };
  if (T >= c.three) ex = cardMotion(0, T, c).exitOnly;
  const kb = 1.10 - 0.10 * MOTION.draw(T, t0, 9.4);
  const ov = prog(T, c.fest + 0.2, 0.6) * (1 - MOTION.draw(T, c.fest + 6.2, 0.5));
  return (
    <div style={{ position: 'absolute', left: lerp(0, ix, pS), top: lerp(0, iy, pS), width: lerp(1920, iw, pS), height: lerp(1080, ih, pS), borderRadius: lerp(0, 20, pS), overflow: 'hidden', clipPath: clip, visibility: T >= t0 && T < c.fwd ? 'visible' : 'hidden', ...ex }}>
      <img src="assets/festival-hero.png" alt="Bergen Matfestival" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block', transform: `scale(${kb.toFixed(4)}) translateX(${lerp(-24, 0, MOTION.draw(T, t0, 9.4)).toFixed(2)}px)` }} />
      <div style={{ position: 'absolute', inset: 0, opacity: ov, background: 'linear-gradient(0deg,rgba(26,54,59,.94) 0%,rgba(26,54,59,.6) 30%,rgba(26,54,59,0) 58%)' }}></div>
    </div>
  );
}

function FestText({ T, c }) {
  const a = c.fest, out = a + 6.2;
  return (
    <div style={{ position: 'absolute', left: 100, right: 100, bottom: 96, display: 'flex', flexDirection: 'column', visibility: T > a && T < c.three ? 'visible' : 'hidden' }}>
      <Eyebrow style={MOTION.enter(T, a + 0.6, out)}>Festivalene</Eyebrow>
      <h2 style={{ ...H2, marginTop: 20, fontSize: 104, color: C.cream, ...MOTION.enter(T, a + 0.9, out, { dy: 40 }) }}>Der byen <em style={EM}>smaker kysten</em>.</h2>
      <div style={{ display: 'flex', gap: 14, marginTop: 34 }}>
        {['Bergen Matfestival', 'Norsk Siderfestival', 'Bergen Sjømatfestival'].map((n, i) => <span key={n} style={{ ...PILL, ...MOTION.enter(T, a + 2.0 + i * 0.18, out + i * 0.05, { dy: 18, blur: 4 }) }}>{n}</span>)}
      </div>
    </div>
  );
}

function FwdText({ T, c }) {
  const a = c.fwd, out = c.fwd + 7.2;
  return (
    <div style={{ position: 'absolute', inset: 0, visibility: T > a && T < c.end + 0.2 ? 'visible' : 'hidden' }}>
      <div style={{ position: 'absolute', left: 100, top: 72, width: 1040, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Eyebrow style={MOTION.enter(T, a + 0.9, out)}>Fremover</Eyebrow>
        <h2 style={{ ...H2, fontSize: 70, color: C.cream, textWrap: 'wrap' }}>
          <span style={{ display: 'block', ...MOTION.enter(T, a + 1.0, out) }}>Matarena går foran med KI –</span>
          <span style={{ display: 'block', ...MOTION.enter(T, a + 2.9, out) }}>og <em style={EM}>løfter hele nettverket</em>.</span>
        </h2>
      </div>
      <p style={{ position: 'absolute', left: 100, top: 790, width: 660, margin: 0, fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.03em', fontSize: 40, lineHeight: 1.12, color: C.cream, textWrap: 'pretty', ...MOTION.enter(T, a + 4.2, out) }}>Det de lærer, kan deles med bedrifter som ikke har tid til å sette seg inn i KI selv.</p>
    </div>
  );
}

function EndContent({ T, c }) {
  const a = c.end, h = waveH(T, c);
  const lg = (d) => MOTION.enter(T, a + d, null, { dy: 24 });
  const dv = (d) => MOTION.draw(T, a + d, 0.7);
  const sc = 1 + 0.025 * MOTION.draw(T, a, 6);
  return (
    <div style={{ position: 'absolute', inset: 0, visibility: T > a ? 'visible' : 'hidden' }}>
      <div style={{ position: 'absolute', left: 100, right: 100, top: h - 580 + 60, height: 440, display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 2px minmax(0,1fr) 2px minmax(0,1fr)', alignItems: 'center', justifyItems: 'center' }}>
        <img src="assets/matarena-logo-teal-hq.png" alt="Matarena" style={{ width: 440, height: 'auto', display: 'block', ...lg(0.7) }} />
        <span style={{ width: 2, height: 200, borderRadius: 2, background: '#d6cec1', transform: `scaleY(${dv(0.85).toFixed(3)})` }}></span>
        <img src="assets/logo-bergen-matfestival.png" alt="Bergen Matfestival" style={{ height: 300, width: 'auto', display: 'block', ...lg(0.85) }} />
        <span style={{ width: 2, height: 200, borderRadius: 2, background: '#d6cec1', transform: `scaleY(${dv(1.0).toFixed(3)})` }}></span>
        <img src="assets/logo-smak-av-kysten-hq.png" alt="Smak av kysten" style={{ height: 265, width: 'auto', display: 'block', ...lg(1.0) }} />
      </div>
      <h2 style={{ ...H2, position: 'absolute', left: 100, right: 100, bottom: 100, fontSize: 124, lineHeight: 0.95, color: C.cream, textAlign: 'center', transformOrigin: '50% 100%', transform: `scale(${sc.toFixed(4)})` }}>
        <span style={{ display: 'block', ...MOTION.enter(T, a + 1.4, null, { dy: 40 }) }}>Mat, mennesker og kyst –</span>
        <span style={{ display: 'block', ...MOTION.enter(T, a + 1.75, null, { dy: 40 }) }}><em style={EM}>samlet</em>.</span>
      </h2>
    </div>
  );
}

function Piece() {
  const { T, CUES } = useComposition();
  const c = cuesOf(CUES);
  const fadeAll = 1 - MOTION.draw(T, c.end + 4.8, 1.0);
  return (
    <div data-screen-label={`t=${Math.floor(T)}s`} style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, background: C.petrol, overflow: 'hidden', fontFamily: BODY, color: C.cream, WebkitFontSmoothing: 'antialiased' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: fadeAll }}>
        <MapLayer T={T} c={c} />
        <CreamWave T={T} c={c} />
        <Opening T={T} c={c} />
        <CoastText T={T} c={c} />
        <MeetText T={T} c={c} />
        <ThreeCards T={T} c={c} />
        <PhotoLayer T={T} c={c} />
        <FestText T={T} c={c} />
        <FwdText T={T} c={c} />
        <EndContent T={T} c={c} />
      </div>
    </div>
  );
}

function MatarenaFilm() {
  const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS || { motionEditor: true, kamera: true, uskarphet: true });
  FX.blur = t.uskarphet !== false;
  FX.cam = t.kamera !== false;
  return (
    <React.Fragment>
      <CompositionStage width={1920} height={1080} scenes={window.OM_SCENES} playback={window.OM_PLAYBACK} bg={C.petrol}>
        <Piece />
      </CompositionStage>
      <TweaksPanel title="Tweaks">
        <TweakToggle label="Motion editor" value={t.motionEditor} onChange={v => setTweak('motionEditor', v)} />
        <TweakToggle label="Kamerabevegelse" value={t.kamera} onChange={v => setTweak('kamera', v)} />
        <TweakToggle label="Uskarphet i overganger" value={t.uskarphet} onChange={v => setTweak('uskarphet', v)} />
      </TweaksPanel>
    </React.Fragment>
  );
}

window.MatarenaFilm = MatarenaFilm;
