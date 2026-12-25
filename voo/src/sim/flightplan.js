// Planeamento: escolha de pista pelo vento, rota ortodrómica, perfil vertical, combustível e duração.
import { D2R, R2D, NM, FT, KT, gcDist, bearing, dest, wrapPi, clamp } from '../core/geo.js';
import { rwyProblem } from './aircraft-data.js';
/** Sentidos que na realidade não se usam: nl = sem aterragens, nd = sem descolagens (AIP: Frankfurt 18 só descola para sul; Schiphol 18R/36L e 18L/36R são de sentido único por operação). */
const RULE = { EDDF: { nl: ['18', '36'], nd: ['36', '07L', '25R'] }, EHAM: { nl: ['36L', '18L'], nd: ['18R', '36R'] } };
/** Extremidades utilizáveis de um aeroporto. r = linha da base de dados. */
export function runwayEnds(a) {
  const o = []; for (const r of a[10]) for (const e of [0, 1]) {
    const la = r[5 + e * 2] * D2R, lo = r[6 + e * 2] * D2R, la2 = r[7 - e * 2] * D2R, lo2 = r[8 - e * 2] * D2R, crs = bearing(la, lo, la2, lo2), disp = r[11 + e] || 0;
    const thr = disp ? dest(la, lo, crs, disp) : [la, lo]; const q = RULE[a[0]]; o.push({ id: r[e], nl: !!q?.nl?.includes(r[e]), nd: !!q?.nd?.includes(r[e]), r, e, start: [la, lo], end: [la2, lo2], thr, crs, len: r[2], wid: r[3], surf: r[4], elev: r[9 + e] + (r[10 - e] - r[9 + e]) * disp / r[2], elev0: r[9 + e], elev1: r[10 - e], lda: r[2] - disp, lit: r[13] });
  } return o;
}
export function headwind(end, w) { const d = wrapPi(w.dir * D2R - end.crs); return [w.kt * Math.cos(d), w.kt * Math.sin(d)]; }
/** Melhor extremidade para o vento e o avião (null se nenhuma servir). hgt opcional: verifica obstáculos na aproximação. */
export function bestEnd(ac, a, w, hgt = null, appr = false) {
  let b = null, s = -1e9; for (const e of runwayEnds(a)) { if (rwyProblem(ac, e.r)) continue; if (appr ? e.nl : e.nd) continue; const [h] = headwind(e, w); let v = h * 14 + Math.min(e.len, 3500) * 0.03 + (e.surf ? -40 : 0); if (hgt && appr) v -= obstacle(e, hgt, 3 * D2R, ac.big ? 34000 : 15000) * 3; if (v > s) { s = v; b = e; } } return b;
}
/** Penetração máxima (m) do terreno acima da ladeira de aproximação menos 40 m. */
export function obstacle(e, hgt, gs = 3 * D2R, far = 15000) { let m = 0; for (let d = 700; d < far; d += 400) { const p = dest(...e.thr, e.crs + Math.PI, d), h = hgt(p[0], p[1]); if (h == null) continue; m = Math.max(m, h - (e.elev + 15 + d * Math.tan(gs)) + Math.min(40, d * 0.012)); } return m; }
export function fuelNeed(ac, dist, ft) { const p = ac.perf, big = ac.big; if (big) { const h = dist / (p.cruiseTas * KT) / 3600, k = p.burn / 2150; return Math.min(ac.fuelMax, ft / p.cruiseFt * p.climbBurn + h * p.burn * 1.07 + 1650 * k); } const h = dist / (p.cruiseTas * KT) / 3600; return Math.min(ac.fuelMax, 5 + p.climbBurn + h * p.burn + p.burn * 0.75); }
/** Constrói o plano. dep/arr = linhas da base de dados; o destino pode ser igual à origem com via[]. */
export function makePlan(ac, dep, arr, o = {}) {
  const de = o.depEnd || bestEnd(ac, dep, o.depWind || { dir: 0, kt: 0 }), ae = o.arrEnd || bestEnd(ac, arr, o.arrWind || { dir: 0, kt: 0 }, o.hgt, true); if (!de || !ae) return null; const p = ac.perf, big = ac.big;
  const gs = (o.gs || 3) * D2R, F = big ? 10.5 * NM : 4.2 * NM, I = big ? 17 * NM : 7 * NM, wp = [], add = (n, q, x = {}) => wp.push({ n, lat: q[0], lon: q[1], ...x });
  add(`${dep[0]}/${de.id}`, de.start, { t: 'dep' }); const out = dest(...de.end, de.crs, big ? 5 * NM : 1.3 * NM); add('SAÍDA', out, { t: 'sid' });
  const faf = dest(...ae.thr, ae.crs + Math.PI, F), iaf = dest(...ae.thr, ae.crs + Math.PI, I); let prev = out; const via = o.via || []; for (const v of via) { add(v.n, [v.lat, v.lon], { t: 'via' }); prev = [v.lat, v.lon]; }
  const rel = wrapPi(bearing(...prev, ...iaf) - ae.crs), dIAF = gcDist(...prev, ...iaf);
  if (Math.abs(rel) > 100 * D2R && dIAF > 2 * NM) { const s = rel > 0 ? 1 : -1, ab = dest(...ae.thr, ae.crs + s * -Math.PI / 2, big ? 7 * NM : 2.2 * NM); const dw = dest(...ab, ae.crs + Math.PI, big ? 2 * NM : 0), bs = dest(...iaf, ae.crs + s * -Math.PI / 2, big ? 7 * NM : 2.2 * NM); if (gcDist(...prev, ...bs) > 4 * NM || via.length || !big) { add('VENTO', dw, { t: 'star' }); } add('BASE', bs, { t: 'star' }); }
  // pontos intermédios da ortodromia em rotas longas
  const k = wp.length; const q1 = wp[1 + via.length] || wp[1], q2 = wp[2 + via.length] || { lat: iaf[0], lon: iaf[1] }; const D0 = gcDist(q1.lat, q1.lon, q2.lat, q2.lon);
  if (D0 > 900e3) { const n = Math.floor(D0 / 600e3), ins = []; let c = [q1.lat, q1.lon]; for (let i = 1; i <= n; i++) { const b = bearing(...c, q2.lat, q2.lon); c = dest(...c, b, D0 / (n + 1)); ins.push({ n: coordName(c), lat: c[0], lon: c[1], t: 'rota' }); } wp.splice(2 + via.length, 0, ...ins); }
  add('INTERC', iaf, { t: 'iaf', fly: false }); add('FAF', faf, { t: 'faf' }); add(`${arr[0]}/${ae.id}`, ae.thr, { t: 'thr', fly: true });
  let dist = 0; wp.forEach((w, i) => { if (i) dist += gcDist(wp[i - 1].lat, wp[i - 1].lon, w.lat, w.lon); w.d = dist; });
  const hmax = Math.max(dep[7], arr[7]) / FT; let ft = o.ft; if (!ft) { if (big) { const t = dist / NM; ft = clamp(Math.round((t < 120 ? 9000 + t * 85 : t < 350 ? 19000 + (t - 120) * 60 : Math.max(34000, ac.perf.cruiseFt - 2000) + (t > 900 ? 2000 : 0)) * (ac.perf.mcruise ? 1 : .85) / 1000) * 1000, 8000, ac.perf.cruiseFt + 1000); } else { ft = clamp(Math.ceil((hmax + 1800 + Math.min(dist / NM * 25, 2500)) / 500) * 500, 2500, 9500); } if (o.minFt > ac.perf.maxFt && !o.via?.length && !o.ft && dep !== arr) return { relevo: true }; if (o.minFt) ft = Math.max(ft, Math.min(ac.perf.maxFt, Math.ceil(o.minFt / 500) * 500)); }
  const pf = ae.elev + 15 + F * Math.tan(gs); let tr = -1e9; if (o.hgt) for (let d = F * .9; d < I + (big ? 6000 : 2000); d += big ? 1000 : 500) for (const q of big ? [-1500, 0, 1500] : [-500, 0, 500]) tr = Math.max(tr, o.hgt(...dest(...dest(...ae.thr, ae.crs + Math.PI, d), ae.crs + Math.PI / 2, q)) ?? -1e9); /* altitude de interceção: acima do relevo entre a interceção e o ponto final, sem passar da ladeira */ const iftft = Math.round(Math.max(big ? 3000 : 1000, pf / FT, Math.min(tr + (big ? 300 : 150), ae.elev + 15 + I * Math.tan(gs) - 30) / FT) / 100) * 100; const p0 = dest(...ae.thr, ae.crs + Math.PI, 40 * NM);
  const tas = p.cruiseTas * KT * (big && ac.perf.mcruise && ft < 28000 ? 0.86 : 1); let tw = 0, eq = 0; // vento em rota: distância equivalente no ar
  for (let i = 1; i < wp.length; i++) { const a = wp[i - 1], b = wp[i], d = b.d - a.d; let c = 0; if (o.wind) { const w = o.wind((a.lat + b.lat) / 2, (a.lon + b.lon) / 2, ft * FT), q = bearing(a.lat, a.lon, b.lat, b.lon); c = w.n * Math.cos(q) + w.e * Math.sin(q); } tw += c * d; eq += d * tas / Math.max(tas * 0.35, tas + c); } tw /= dist || 1;
  const time = eq / tas + (big ? 420 + ft / ac.perf.cruiseFt * 420 : 300), fuel = fuelNeed(ac, eq, ft);
  return { ac: ac.id, dep, arr, depEnd: de, arrEnd: ae, wp, dist, ft, alt: ft * FT, ialtFt: iftft, time, fuel, tw, eq, short: fuel >= ac.fuelMax, appr: { thr: ae.thr, crs: bearing(...dest(...ae.thr, ae.crs + Math.PI, 3000), ...ae.thr), p0, len: gcDist(...p0, ...ae.thr), elev: ae.elev, gs, id: ae.id, end: ae.end } };
}
/** Circuito de aproximação falhada: segue em frente, vira para o lado com terreno mais baixo e regressa à final. */
export function missedRoute(P, pos, big, hgt) {
  const c = P.appr.crs, T = P.appr.thr, k = big ? 1 : .32, L = P.arrEnd.lda || 2500, n = P.wp.length, tail = P.wp.slice(n - 3).map(w => ({ ...w })), mk = s => { const u = dest(...T, c, L + 5500 * k), a = dest(...u, c + s * Math.PI / 2, 9000 * k), b = dest(tail[0].lat, tail[0].lon, c + s * Math.PI / 2, 9000 * k); return [['SUBIDA', u, 'miss'], ['VENTO', a, 'star'], ['BASE', b, 'star']]; }, high = r => { let m = -1e9; if (hgt) for (let i = 1; i < 3; i++) for (let t = 0; t <= 1; t += .1) m = Math.max(m, hgt(r[i - 1][1][0] + (r[i][1][0] - r[i - 1][1][0]) * t, r[i - 1][1][1] + (r[i][1][1] - r[i - 1][1][1]) * t) ?? 0); return m; }; const A = mk(-1), B = mk(1), ha = high(A), hb = high(B), R = ha <= hb + 30 ? A : B, top = Math.min(ha, hb);
  P.wp = [{ n: 'POSIÇÃO', lat: pos[0], lon: pos[1], t: 'dep' }, ...R.map(r => ({ n: r[0], lat: r[1][0], lon: r[1][1], t: r[2] })), ...tail]; let d = 0; P.wp.forEach((w, i) => { if (i) d += gcDist(P.wp[i - 1].lat, P.wp[i - 1].lon, w.lat, w.lon); w.d = d; }); P.dist = d; P.missFt = Math.max(P.ialtFt, top > -1e8 ? Math.ceil((top + 300) / FT / 100) * 100 : 0); return P;
}
const coordName = c => `${Math.abs(Math.round(c[0] * R2D))}${c[0] >= 0 ? 'N' : 'S'}${String(Math.abs(Math.round(c[1] * R2D))).padStart(3, '0')}${c[1] >= 0 ? 'E' : 'W'}`;
/** Alcance (m) com a carga dada, mantendo reservas. */
export function range(ac, payload) { const f = Math.min(ac.fuelMax, ac.mtow - ac.oew - ac.crew - payload); return f <= 0 ? 0 : ac.big ? Math.max(0, (f - 1650 * ac.perf.burn / 2150 - ac.perf.climbBurn) / (ac.perf.burn * 1.07)) * ac.perf.cruiseTas * KT * 3600 : Math.max(0, (f - 9 - ac.perf.burn * 0.75) / ac.perf.burn) * ac.perf.cruiseTas * KT * 3600; }
