// Posição do Sol e da Lua (algoritmos de baixa precisão, erro < 0,02° Sol, ~0,5° Lua).
import { D2R, nedBasis } from './geo.js';
const days = ms => ms / 86400000 - 10957.5; // dias desde J2000
const gmst = d => (280.46061837 + 360.98564736629 * d) * D2R;
function toEcef(ra, dec, d) { const h = ra - gmst(d), c = Math.cos(dec); return [c * Math.cos(h), c * Math.sin(h), Math.sin(dec)]; }
export function sunEcef(ms) {
  const d = days(ms), g = (357.529 + 0.98560028 * d) * D2R, L = (280.459 + 0.98564736 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * D2R, e = (23.439 - 3.6e-7 * d) * D2R;
  return toEcef(Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), Math.asin(Math.sin(e) * Math.sin(L)), d);
}
export function moonEcef(ms) {
  const d = days(ms), L = (218.316 + 13.176396 * d) * D2R, M = (134.963 + 13.064993 * d) * D2R, F = (93.272 + 13.22935 * d) * D2R, e = 23.439 * D2R;
  const l = L + 6.289 * D2R * Math.sin(M), b = 5.128 * D2R * Math.sin(F);
  return toEcef(Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l)), Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l)), d);
}
/** Elevação e azimute (rad) de um vetor ECEF visto de lat/lon. */
export function azEl(v, lat, lon) { const b = nedBasis(lat, lon), n = b[0] * v[0] + b[1] * v[1] + b[2] * v[2], e = b[3] * v[0] + b[4] * v[1], dn = b[6] * v[0] + b[7] * v[1] + b[8] * v[2]; return [Math.asin(Math.max(-1, Math.min(1, -dn))), Math.atan2(e, n)]; }
export const siderealAngle = ms => gmst(days(ms)) % (2 * Math.PI);
/** Desvio (min) do fuso horário IANA num instante. */
export function tzOffset(zone, ms) {
  try {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(ms).map(x => [x.type, +x.value]));
    return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000) / 60000);
  } catch { return 0; }
}
