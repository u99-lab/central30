// Geodesia WGS84. Ângulos em radianos, distâncias em metros. Dupla precisão em todo o lado.
export const D2R = Math.PI / 180, R2D = 180 / Math.PI;
export const FT = 0.3048, NM = 1852, KT = NM / 3600, FPM = FT / 60;
export const A = 6378137, E2 = 6.69437999014e-3, B = A * Math.sqrt(1 - E2), RM = 6371008.8;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const wrapPi = a => { a = (a + Math.PI) % (2 * Math.PI); return a < 0 ? a + Math.PI : a - Math.PI; };
export const wrap360 = d => ((d % 360) + 360) % 360;
export const wrapLon = l => wrapPi(l);
// Raios visuais do tráfego do jogo (metros); a simulação conserva os aviões ainda além deste raio.
export const trafficViewRange = big => big ? 80000 : 32000;
export function llaToEcef(lat, lon, h, o = [0, 0, 0]) {
  const s = Math.sin(lat), c = Math.cos(lat), n = A / Math.sqrt(1 - E2 * s * s);
  o[0] = (n + h) * c * Math.cos(lon); o[1] = (n + h) * c * Math.sin(lon); o[2] = (n * (1 - E2) + h) * s; return o;
}
export function ecefToLla(p, o = [0, 0, 0]) {
  const r = Math.hypot(p[0], p[1]);
  o[1] = r < 1e-6 ? 0 : Math.atan2(p[1], p[0]);
  let lat = Math.atan2(p[2], r * (1 - E2)), h = 0;
  for (let i = 0; i < 5; i++) {
    const s = Math.sin(lat), c = Math.cos(lat), n = A / Math.sqrt(1 - E2 * s * s);
    h = Math.abs(c) > 0.7 ? r / c - n : p[2] / s - n * (1 - E2);
    const l = Math.atan2(p[2], r * (1 - E2 * n / (n + h)));
    if (Math.abs(l - lat) < 1e-13) { lat = l; break; } lat = l;
  }
  o[0] = lat; o[2] = h; return o;
}
/** Base local: linhas Norte, Este, Baixo em coordenadas ECEF (9 valores). */
export function nedBasis(lat, lon, o = new Float64Array(9)) {
  const sa = Math.sin(lat), ca = Math.cos(lat), so = Math.sin(lon), co = Math.cos(lon);
  o[0] = -sa * co; o[1] = -sa * so; o[2] = ca; o[3] = -so; o[4] = co; o[5] = 0; o[6] = -ca * co; o[7] = -ca * so; o[8] = -sa; return o;
}
export function gcDist(a1, o1, a2, o2) {
  const s = Math.sin((a2 - a1) / 2), t = Math.sin((o2 - o1) / 2);
  return 2 * RM * Math.asin(Math.min(1, Math.sqrt(s * s + Math.cos(a1) * Math.cos(a2) * t * t)));
}
export function bearing(a1, o1, a2, o2) {
  const d = o2 - o1;
  return Math.atan2(Math.sin(d) * Math.cos(a2), Math.cos(a1) * Math.sin(a2) - Math.sin(a1) * Math.cos(a2) * Math.cos(d));
}
export function dest(a, o, brg, d) {
  const r = d / RM, s = Math.sin(a) * Math.cos(r) + Math.cos(a) * Math.sin(r) * Math.cos(brg), l = Math.asin(clamp(s, -1, 1));
  return [l, wrapLon(o + Math.atan2(Math.sin(brg) * Math.sin(r) * Math.cos(a), Math.cos(r) - Math.sin(a) * s))];
}
/** Desvio lateral (m, + à direita) e distância percorrida ao longo do segmento 1→2. */
export function crossTrack(a1, o1, a2, o2, a, o) {
  const d = gcDist(a1, o1, a, o) / RM, t = bearing(a1, o1, a, o) - bearing(a1, o1, a2, o2);
  const x = Math.asin(clamp(Math.sin(d) * Math.sin(t), -1, 1));
  return [x * RM, Math.atan2(Math.sin(d) * Math.cos(t), Math.cos(d)) * RM];
}
/** Escalas locais (m/rad) para o plano tangente do aeródromo. */
export function localScale(lat) {
  const s2 = Math.sin(lat) ** 2, w = 1 - E2 * s2;
  return { n: A * (1 - E2) / (w * Math.sqrt(w)), e: A / Math.sqrt(w) * Math.cos(lat) };
}
// Quaternions [w,x,y,z]
export const qMul = (a, b, o = [0, 0, 0, 0]) => {
  const [w, x, y, z] = a, [W, X, Y, Z] = b;
  o[0] = w * W - x * X - y * Y - z * Z; o[1] = w * X + x * W + y * Z - z * Y; o[2] = w * Y - x * Z + y * W + z * X; o[3] = w * Z + x * Y - y * X + z * W; return o;
};
export const qNorm = q => { const n = 1 / Math.hypot(q[0], q[1], q[2], q[3]); q[0] *= n; q[1] *= n; q[2] *= n; q[3] *= n; return q; };
export function qToMat(q, m = new Float64Array(9)) { // colunas = eixos do corpo no referencial exterior
  const [w, x, y, z] = q;
  m[0] = 1 - 2 * (y * y + z * z); m[1] = 2 * (x * y - w * z); m[2] = 2 * (x * z + w * y);
  m[3] = 2 * (x * y + w * z); m[4] = 1 - 2 * (x * x + z * z); m[5] = 2 * (y * z - w * x);
  m[6] = 2 * (x * z - w * y); m[7] = 2 * (y * z + w * x); m[8] = 1 - 2 * (x * x + y * y); return m;
}
export function matToQ(m) {
  const t = m[0] + m[4] + m[8]; let q;
  if (t > 0) { const s = Math.sqrt(t + 1) * 2; q = [s / 4, (m[7] - m[5]) / s, (m[2] - m[6]) / s, (m[3] - m[1]) / s]; }
  else if (m[0] > m[4] && m[0] > m[8]) { const s = Math.sqrt(1 + m[0] - m[4] - m[8]) * 2; q = [(m[7] - m[5]) / s, s / 4, (m[1] + m[3]) / s, (m[2] + m[6]) / s]; }
  else if (m[4] > m[8]) { const s = Math.sqrt(1 + m[4] - m[0] - m[8]) * 2; q = [(m[2] - m[6]) / s, (m[1] + m[3]) / s, s / 4, (m[5] + m[7]) / s]; }
  else { const s = Math.sqrt(1 + m[8] - m[0] - m[4]) * 2; q = [(m[3] - m[1]) / s, (m[2] + m[6]) / s, (m[5] + m[7]) / s, s / 4]; }
  return qNorm(q);
}
/** Atitude (rolamento, arfagem, rumo) no referencial NED -> quaternion corpo→ECEF. */
export function attitudeToQ(lat, lon, roll, pitch, hdg) {
  const cr = Math.cos(roll / 2), sr = Math.sin(roll / 2), cp = Math.cos(pitch / 2), sp = Math.sin(pitch / 2), cy = Math.cos(hdg / 2), sy = Math.sin(hdg / 2);
  const q = [cr * cp * cy + sr * sp * sy, sr * cp * cy - cr * sp * sy, cr * sp * cy + sr * cp * sy, cr * cp * sy - sr * sp * cy];
  const b = nedBasis(lat, lon), m = [b[0], b[3], b[6], b[1], b[4], b[7], b[2], b[5], b[8]];
  return qNorm(qMul(matToQ(m), q));
}
export const fmtTime = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return h ? `${h} h ${String(m).padStart(2, '0')} min` : `${m} min`; };
/** Gerador pseudoaleatório determinístico. */
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
