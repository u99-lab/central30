// Atmosfera padrão internacional (ISA) com desvio de temperatura e QNH.
export const G0 = 9.80665, RAIR = 287.05287, GAM = 1.4, P0 = 101325, T0 = 288.15, RHO0 = 1.225;
/** h em metros, dT desvio ISA (K), qnh em Pa -> {T,p,rho,a} */
export function atmos(h, dT = 0, qnh = P0, o = {}) {
  h = Math.max(-500, Math.min(h, 25000));
  let T, p;
  if (h < 11000) { T = T0 - 0.0065 * h; p = Math.pow(T / T0, 5.25588); }
  else if (h < 20000) { T = 216.65; p = 0.223361 * Math.exp(-(h - 11000) / 6341.62); }
  else { T = 216.65 + 0.001 * (h - 20000); p = 0.0540328 * Math.pow(T / 216.65, -34.1632); }
  o.T = T + dT; o.p = p * qnh; o.rho = o.p / (RAIR * o.T); o.a = Math.sqrt(GAM * RAIR * o.T); return o;
}
/** Altitude-pressão (m) a partir da pressão estática e do ajuste do altímetro (Pa). */
export const pressAlt = (p, set = P0) => { const r = p / set; return r > 0.223361 ? T0 / 0.0065 * (1 - Math.pow(r, 1 / 5.25588)) : 11000 - 6341.62 * Math.log(r / 0.223361); };
/** Velocidade calibrada (m/s) a partir de Mach e pressão estática. */
export const casFrom = (M, p) => { const q = p * (Math.pow(1 + 0.2 * M * M, 3.5) - 1); return 340.294 * Math.sqrt(5 * (Math.pow(q / P0 + 1, 2 / 7) - 1)); };
export const machFromCas = (cas, p) => { const q = P0 * (Math.pow(1 + 0.2 * (cas / 340.294) ** 2, 3.5) - 1); return Math.sqrt(5 * (Math.pow(q / p + 1, 2 / 7) - 1)); };
