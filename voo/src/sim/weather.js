// Meteorologia regional, contínua no espaço e no tempo. Modos: predefinições, dinâmica (campos de ruído por região) e real (Open-Meteo).
import { clamp, lerp, smooth, D2R, KT, wrapPi, rng, gcDist, FT } from '../core/geo.js';
const H = (x, y, z) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647 - 1640531527); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
function noise(x, y, s) { const X = Math.floor(x), Y = Math.floor(y), u = x - X, v = y - Y, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return lerp(lerp(H(X, Y, s), H(X + 1, Y, s), a), lerp(H(X, Y + 1, s), H(X + 1, Y + 1, s), a), b); }
/** Ruído sem costura na esfera: projeta em 3 planos do vetor unitário. */
export function sphNoise(lat, lon, f, s, t = 0) { const c = Math.cos(lat), x = c * Math.cos(lon) * f, y = c * Math.sin(lon) * f, z = Math.sin(lat) * f; return (noise(x + t, y - t * .7 + 40, s) + noise(y + 90 + t * .5, z, s + 7) + noise(z + 200, x + t * .3, s + 13)) / 3; }
// cobertura 0..1, base/topo (m AGL), vento (kt/dir), visibilidade (m), prec 0..1, trov 0..1, dT, qnh hPa, turb 0..1
export const PRESETS = {
  limpo: { nome: 'Céu limpo', cov: 0.04, base: 1800, top: 2300, kt: 4, dir: 330, gust: 0, vis: 60000, prec: 0, storm: 0, dT: 3, qnh: 1019, turb: 0.05 },
  pouco: { nome: 'Pouco nublado', cov: 0.32, base: 1300, top: 2300, kt: 8, dir: 320, gust: 3, vis: 40000, prec: 0, storm: 0, dT: 2, qnh: 1016, turb: 0.15 },
  nublado: { nome: 'Muito nublado', cov: 0.72, base: 900, top: 2600, kt: 11, dir: 290, gust: 4, vis: 18000, prec: 0, storm: 0, dT: 0, qnh: 1011, turb: 0.22 },
  chuva: { nome: 'Chuva', cov: 0.92, base: 600, top: 4200, kt: 15, dir: 220, gust: 7, vis: 7000, prec: 0.55, storm: 0, dT: -2, qnh: 1004, turb: 0.3 },
  trovoada: { nome: 'Trovoada', cov: 0.9, base: 800, top: 9500, kt: 20, dir: 230, gust: 14, vis: 6000, prec: 0.95, storm: 1, dT: 2, qnh: 999, turb: 0.75 },
  neve: { nome: 'Neve', cov: 0.95, base: 500, top: 3800, kt: 9, dir: 20, gust: 4, vis: 3000, prec: 0.5, storm: 0, dT: -17, qnh: 1008, turb: 0.15 },
  nevoeiro: { nome: 'Nevoeiro', cov: 0.2, base: 1600, top: 2100, kt: 2, dir: 0, gust: 0, vis: 700, prec: 0, storm: 0, dT: -4, qnh: 1022, turb: 0 },
  vento: { nome: 'Vento forte', cov: 0.4, base: 1200, top: 2200, kt: 26, dir: 0, gust: 12, vis: 30000, prec: 0, storm: 0, dT: 0, qnh: 1008, turb: 0.55 },
  dinamica: { nome: 'Dinâmica por região (simulada)' }, real: { nome: 'Real (Open‑Meteo)' }
};
const KEYS = ['cov', 'base', 'top', 'kt', 'gust', 'vis', 'prec', 'storm', 'dT', 'qnh', 'turb'];
export class Weather {
  constructor(mode = 'pouco', seed = 1) { this.set(mode); this.seed = seed; this.real = []; this.status = ''; this.t = 0; this.r = rng(seed * 7919); this.cache = null; }
  set(mode, over = {}) { this.mode = PRESETS[mode] ? mode : 'pouco'; this.over = over; this.cache = null; }
  /** Meteorologia à superfície num ponto. */
  surface(lat, lon, o = {}) {
    if (this.mode === 'real' && this.real.length) { // interpolação por inverso da distância das estações/pontos obtidos
      let W = 0, wx = 0, wy = 0; for (const k of KEYS) o[k] = 0; for (const p of this.real) { const w = 1 / (gcDist(lat, lon, p.lat, p.lon) ** 2 + 4e8); W += w; for (const k of KEYS) o[k] += p[k] * w; wx += Math.cos(p.dir * D2R) * w; wy += Math.sin(p.dir * D2R) * w; } for (const k of KEYS) o[k] /= W; o.dir = (Math.atan2(wy, wx) / D2R + 360) % 360; return o;
    }
    if (this.mode === 'dinamica' || this.mode === 'real') {
      const t = this.t / 5400, s = this.seed, a = clamp((sphNoise(lat, lon, 26, s, t) - 0.32) * 2.6, 0, 1), low = clamp((sphNoise(lat, lon, 9, s + 3, t * .4) - 0.35) * 3, 0, 1), k = clamp(a * 0.75 + low * 0.4, 0, 1), d = sphNoise(lat, lon, 12, s + 9, t * .5), st = smooth(0.86, 0.98, k) * smooth(0.5, 0.62, sphNoise(lat, lon, 40, s + 21, t)), fog = smooth(0.72, 0.8, sphNoise(lat, lon, 60, s + 5, t * .2)) * (1 - k);
      o.cov = 0.05 + k * 0.92; o.base = lerp(1900, 550, k * k); o.top = o.base + lerp(500, 3600, k) + st * 5000; o.prec = smooth(0.66, 0.95, k); o.storm = st; o.kt = 3 + 20 * low * (0.5 + a * 0.6) + st * 6; o.dir = (300 + (d - .5) * 500 + 720) % 360; o.gust = o.kt > 12 ? (o.kt - 9) * 0.5 + st * 8 : 0; o.vis = lerp(50000, 6500, o.prec) * (1 - 0.96 * fog); o.dT = 3 - 6 * k + (d - .5) * 6; o.qnh = 1021 - 22 * low - 6 * a; o.turb = clamp(0.08 + o.kt * 0.014 + st * 0.5, 0, 1); return o;
    }
    Object.assign(o, PRESETS[this.mode], this.over); const n = sphNoise(lat, lon, 80, this.seed, this.t / 9000) - 0.5; o.cov = clamp(o.cov + n * 0.35 * o.cov, 0, 1); o.kt = Math.max(0, o.kt * (1 + n * 0.5)); o.dir = (o.dir + n * 40 + 360) % 360; return o;
  }
  /** Temperatura sazonal/latitudinal: desvio ISA à superfície. */
  isaDev(lat, w, ms) { const d = new Date(ms), day = (d.getUTCMonth() * 30.4 + d.getUTCDate()) / 365, season = Math.cos((day - 0.55) * 2 * Math.PI) * (lat >= 0 ? 1 : -1); return this.mode === 'real' && this.real.length ? w.dT : w.dT + clamp(14 - Math.abs(lat) * R(1) * 0.42, -26, 14) + season * 7 * smooth(8, 40, Math.abs(lat) * R(1)); }
  /** Vento (NED m/s, sentido para onde sopra), turbulência e gelo à altitude dada. */
  at(lat, lon, alt, agl, ms, o = {}) {
    const w = this.surface(lat, lon, this.tmp || (this.tmp = {})), hg = Math.max(agl, 1.5), low = clamp(Math.log(Math.min(hg, 600) / 0.05) / Math.log(10 / 0.05), 0.4, 1.75);
    const jet = 55 * KT * smooth(3000, 11000, alt) * (0.35 + 1.1 * sphNoise(lat, lon, 8, this.seed + 31, this.t / 20000)) * smooth(0.05, 0.6, Math.abs(Math.sin(2 * lat))) * (this.mode === 'limpo' ? 0.6 : 1), sp = w.kt * KT * low * (1 - 0.5 * smooth(3000, 9000, alt)), a = (w.dir + 25 * smooth(100, 1500, agl)) * D2R;
    o.n = -Math.cos(a) * sp; o.e = -Math.sin(a) * sp + jet; o.d = 0; const edge = clamp((w.top-w.base)*.16, 15, 110);
    const inCloud = w.cov * smooth(w.base-edge, w.base+edge, agl) * (1-smooth(w.top-edge, w.top+edge, agl));
    o.sig = (w.turb * 1.4 * (0.35 + 0.65 * (1 - smooth(1500, 5000, agl))) + w.kt * KT * 0.09 * (1 - smooth(50, 900, agl)) + inCloud * (0.6 + w.storm * 5.5)); o.gust = w.gust * KT * (1 - smooth(300, 1500, agl)); o.dT = this.isaDev(lat, w, ms); o.qnh = w.qnh * 100; o.inCloud = inCloud; const T = 15 - 0.0065 * alt + o.dT; o.tC = T;
    o.icing = T < 1 && T > -22 && (inCloud > 0.35 || (w.prec > 0.3 && agl < w.top && T < 0)) ? 0.4 + 0.6 * w.prec : 0; const Ts = 15 - 0.0065 * (alt - agl) + o.dT; o.snow = Ts < 1.5; o.wet = w.prec > 0.05 && !o.snow ? clamp(0.25 + w.prec * 0.75, 0, 1) : 0; o.ice = o.snow && w.prec > 0.05 ? 0.35 + 0.4 * w.prec : 0; o.w = w; return o;
  }
  /** METAR simulado em texto português. */
  text(lat, lon, elev, ms) { const o = this.at(lat, lon, elev, 2, ms, {}), w = o.w, c = w.cov < 0.1 ? 'céu limpo' : w.cov < 0.35 ? 'pouco nublado' : w.cov < 0.6 ? 'nublado' : w.cov < 0.85 ? 'muito nublado' : 'encoberto'; return `Vento ${String(Math.round(w.dir / 10) * 10 || 360).padStart(3, '0')}°/${Math.round(w.kt)} nós${w.gust > 4 ? ` (raj. ${Math.round(w.kt + w.gust)})` : ''}, ${w.vis >= 10000 ? '10 km ou mais' : w.vis >= 5000 ? Math.round(w.vis / 1000) + ' km' : Math.round(w.vis / 100) * 100 + ' m'}, ${c}${w.cov >= 0.1 ? ` a ${Math.round(w.base / FT / 100) * 100} pés` : ''}${w.storm > .4 ? ', trovoada' : w.prec > .1 ? (o.snow ? ', neve' : ', chuva') : ''}, ${Math.round(o.tC)} °C, QNH ${Math.round(w.qnh)}`; }
  /** Dados reais (gratuitos, sem chave). Falha -> meteorologia simulada, assinalada em status. */
  async loadReal(points, ftch = globalThis.fetch) {
    try {
      const c = new AbortController(), to = setTimeout(() => c.abort(), 8000); const u = `https://api.open-meteo.com/v1/forecast?latitude=${points.map(p => (p[0] / D2R).toFixed(3))}&longitude=${points.map(p => (p[1] / D2R).toFixed(3))}&current=temperature_2m,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m,visibility&wind_speed_unit=kn`;
      const r = await ftch(u, { signal: c.signal }); clearTimeout(to); if (!r.ok) throw new Error('HTTP ' + r.status); let j = await r.json(); if (!Array.isArray(j)) j = [j];
      this.real = j.map((q, i) => { const k = q.current, cod = k.weather_code, st = cod >= 95 ? 1 : 0, cov = k.cloud_cover / 100; return { lat: points[i][0], lon: points[i][1], cov, base: cod === 45 || cod === 48 ? 300 : lerp(1700, 600, cov), top: lerp(2300, 4500, cov) + st * 5000, kt: k.wind_speed_10m, dir: k.wind_direction_10m, gust: Math.max(0, k.wind_gusts_10m - k.wind_speed_10m) * 0.6, vis: k.visibility ?? 30000, prec: clamp(k.precipitation / 4, 0, 1), storm: st, dT: k.temperature_2m - (15 - 0.0065 * (q.elevation || 0)), qnh: k.pressure_msl, turb: clamp(0.05 + k.wind_speed_10m * 0.012 + st * 0.5, 0, 1) }; });
      this.status = 'Meteorologia real: Open‑Meteo'; return true;
    } catch (e) { this.real = []; this.status = 'Dados reais indisponíveis: a usar meteorologia simulada por região'; this.err = String(e.message || e); return false; }
  }
}
const R = () => 180 / Math.PI;
