// Dinâmica de voo com 6 graus de liberdade. Passo fixo (DT). Estado em ECEF de dupla precisão, atitude em quaternion.
// Forças e momentos calculados por elementos (4 faixas por semiasa, estabilizadores, fuselagem), motores e contactos individuais.
import { clamp, llaToEcef, ecefToLla, nedBasis, qToMat, qNorm, attitudeToQ, localScale, wrap360, R2D, D2R, KT } from '../core/geo.js';
import { atmos, casFrom, G0, pressAlt } from '../core/atmos.js';
import { Turbofan, Piston, Turboprop } from './engines.js';
export const DT = 1 / 120;
const SF = [[0.135, 0.29], [0.385, 0.265], [0.635, 0.24], [0.885, 0.205]]; // fração da semienvergadura, peso base
export class FDM {
  /** ground(lat,lon,out): out.h (m MSL), out.surf 0 mar|1 terreno|2 pavimento, out.wet 0..1 (m. de água relativa) */
  constructor(ac, ground) {
    this.ac = ac; this.ground = ground; this.eng = ac.eng.map(e => e.type === 'fan' ? new Turbofan(e) : e.type === 'prop' ? new Turboprop(e) : new Piston(e));
    const w = ac.wing, tot = SF.reduce((s, f) => s + (1 - (1 - w.taper) * f[0]), 0); this.strips = []; let mx = 0;
    for (const s of [-1, 1]) SF.forEach((f, i) => { const A = ac.S / 2 * (1 - (1 - w.taper) * f[0]) / tot, y = s * f[0] * ac.span / 2; mx += Math.abs(y) * A / ac.S; this.strips.push({ s, i, y, A, z: w.z, x: 0, tw: w.tip * (f[0] - 0.4), cl: 0 }); });
    for (const t of this.strips) { t.x = -w.sweepX * (Math.abs(t.y) - mx); if (this.eng[0].type === 'prop') { const L = ac.eng.map((e, k) => k).filter(k => Math.sign(ac.eng[k].y) === t.s && Math.abs(Math.abs(ac.eng[k].y) - Math.abs(t.y)) < ac.eng[k].D * .75); if (L.length) t.bl = L; } }
    this.pos = [0, 0, 0]; this.vel = [0, 0, 0]; this.q = [1, 0, 0, 0]; this.w = [0, 0, 0]; this.lla = [0, 0, 0]; this.b = new Float64Array(9); this.R = new Float64Array(9); this.Rn = new Float64Array(9);
    this.at = {}; this.wind = [0, 0, 0]; this.gust = [0, 0, 0]; this.gustP = 0; this.dT = 0; this.qnh = 101325; this.g = {}; this.F = [0, 0, 0]; this.M = [0, 0, 0]; this.dbg = {}; this.events = [];
    this.inp = { elev: 0, ail: 0, rud: 0, trim: 0, thr: ac.eng.map(() => 0), rev: 0, mix: 1, brakeL: 0, brakeR: 0, steer: 0 };
    this.fail = { gear: [0, 0, 0], elev: 0 }; this.resetState();
  }
  rigY = 0.052;
  resetState() { this.tas = this.cas = this.mach = this.alpha = this.beta = this.over = this.aglDot = this.aqua = this.nzP = this.vs = this.gs = this.track = 0; this.flapJam = false; this.flapDmg = 0; this.liftT = 0; this.rollSp = 0;
    const a = this.ac; this.fuel = a.fuelMax * 0.5; this.pax = 0; this.cargo = 0; this.flap = 0; this.flapT = 0; this.spoil = 0; this.spoilT = 0; this.gearPos = 1; this.gearT = 1; this.flex = 0; this.flexV = 0; this.nz = 1; this.nzP = 1; this.time = 0;
    this.wheels = a.gear.map(g => ({ g, c: 0, N: 0, w: 0, bx: 0, by: 0, on: false, slip: 0, rot: 0, broken: false, steer: 0 })); this.hits = a.points.map(() => 0);
    this.dmg = { gear: [0, 0, 0], asa: 0, asaE: 0, asaD: 0, cauda: 0, motor: [0, 0], fuselagem: 0, total: 0, destroyed: false, why: '' }; this.airborne = false; this.touch = null; this.onGround = false; this.iceW = 0; this.lost = 0; this.stall = 0; this.over = 0;
    this.w[0] = this.w[1] = this.w[2] = 0; this.vel.fill(0); this.gust.fill(0); this.gustP = 0; this.eng.forEach(e => e.reset(false)); this.events.length = 0; this.mass(); this.fail.gear = [0, 0, 0]; this.fail.elev = 0; const i = this.inp; i.elev = i.ail = i.rud = i.trim = i.rev = i.brakeL = i.brakeR = i.steer = 0; i.mix = 1; i.thr.fill(0); this.acc = [0, 0, 0]; this.odo = 0; this.agl = 0;
  }
  mass() {
    const a = this.ac, s = a.stations; let m = a.oew + a.crew, x = a.oew * a.cgEmpty + a.crew * s.crew; const add = (k, p) => { m += k; x += k * p; };
    const n = s.pax.reduce((t, p) => t + p[1], 0); let left = this.pax; for (const p of s.pax) { const k = Math.min(p[1], !a.big ? left : this.pax * p[1] / n); left -= k; add(k * a.paxKg, p[0]); }
    for (const c of s.cargo) add(this.cargo * c[1], c[0]); add(this.fuel, s.fuel); add(this.iceW, 0);
    this.m = m; this.cg = x / m; const k = Math.pow(m / a.Iref, 0.85); this.I = [a.I[0] * k, a.I[1] * k, a.I[2] * k]; return m;
  }
  /** Coloca o avião. gs: velocidade relativa ao solo (m/s) ou {tas}. alt MSL do ponto de referência. */
  place(lat, lon, alt, hdg, pitch = 0, roll = 0, speed = 0, gamma = 0, inWind = false) {
    llaToEcef(lat, lon, alt, this.pos); this.lla = [lat, lon, alt]; nedBasis(lat, lon, this.b); this.q = attitudeToQ(lat, lon, roll, pitch, hdg);
    const n = Math.cos(hdg) * Math.cos(gamma) * speed + (inWind ? this.wind[0] : 0), e = Math.sin(hdg) * Math.cos(gamma) * speed + (inWind ? this.wind[1] : 0), d = -Math.sin(gamma) * speed, b = this.b;
    for (let i = 0; i < 3; i++) this.vel[i] = b[i] * n + b[3 + i] * e + b[6 + i] * d; this.w.fill(0); this.updateDerived(); this.ground(lat, lon, this.g); this.agl = alt - this.g.h;
  }
  /** Assenta o avião no solo em equilíbrio estático. */
  placeOnGround(lat, lon, hdg) {
    this.gearPos = this.gearT = 1; this.mass(); const a = this.ac, W = this.m * G0, gn = a.gear[0], gm = a.gear[1], L = gn.x - gm.x, fn = (this.cg - gm.x) / L; const cn = W * fn / gn.k, cm = W * (1 - fn) / 2 / gm.k;
    const zn = gn.z - cn, zm = gm.z - cm, pitch = Math.atan2(zn - zm, L) ; this.ground(lat, lon, this.g);
    const h = this.g.h + gm.z * Math.cos(pitch) + (this.cg - gm.x) * Math.sin(pitch) - cm; this.place(lat, lon, h, hdg, pitch); this.wheels.forEach((w, i) => { w.c = i ? cm : cn; w.w = 0; w.bx = w.by = 0; w.on = true; w.N = i ? W * (1 - fn) / 2 : W * fn; }); this.onGround = true; this.airborne = false;
  }
  updateDerived() {
    ecefToLla(this.pos, this.lla); const b = nedBasis(this.lla[0], this.lla[1], this.b), R = qToMat(this.q, this.R), N = this.Rn, v = this.vel;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) N[i * 3 + j] = b[i * 3] * R[j] + b[i * 3 + 1] * R[3 + j] + b[i * 3 + 2] * R[6 + j];
    this.vn = b[0] * v[0] + b[1] * v[1] + b[2] * v[2]; this.ve = b[3] * v[0] + b[4] * v[1] + b[5] * v[2]; this.vd = b[6] * v[0] + b[7] * v[1] + b[8] * v[2];
    this.pitch = Math.asin(clamp(-N[6], -1, 1)); this.roll = Math.atan2(N[7], N[8]); this.hdg = Math.atan2(N[3], N[0]); if (this.hdg < 0) this.hdg += 2 * Math.PI;
    this.gs = Math.hypot(this.vn, this.ve); this.track = this.gs > 0.5 ? (Math.atan2(this.ve, this.vn) + 2 * Math.PI) % (2 * Math.PI) : this.hdg; this.vs = -this.vd;
  }
  step(dt = DT) {
    const a = this.ac, wg = a.wing, I = this.inp, F = this.F, M = this.M; this.updateDerived();
    const [lat, lon, h] = this.lla, N = this.Rn, at = atmos(h, this.dT, this.qnh, this.at); this.time += dt; if ((this.frame = (this.frame | 0) + 1) % 60 === 0) this.mass();
    // velocidade relativa ao ar no referencial do corpo
    const wn = this.vn - this.wind[0], we = this.ve - this.wind[1], wd = this.vd - this.wind[2];
    const u = N[0] * wn + N[3] * we + N[6] * wd - this.gust[0], v = N[1] * wn + N[4] * we + N[7] * wd - this.gust[1], w = N[2] * wn + N[5] * we + N[8] * wd - this.gust[2];
    const V = Math.hypot(u, v, w), Mach = V / at.a; this.tas = V; this.mach = Mach; this.cas = casFrom(Mach, at.p); this.alpha = V > 3 ? Math.atan2(w, Math.abs(u) + 1e-6) : 0; this.beta = V > 3 ? Math.asin(clamp(v / V, -1, 1)) : 0;
    const p = this.w[0], q = this.w[1], r = this.w[2]; F[0] = F[1] = F[2] = M[0] = M[1] = M[2] = 0;
    const add = (fx, fy, fz, x, y, z) => { F[0] += fx; F[1] += fy; F[2] += fz; M[0] += y * fz - z * fy; M[1] += z * fx - x * fz; M[2] += x * fy - y * fx; }; const cg = this.cg;
    // solo por baixo
    if (this.agl < 400 || this.frame % 12 === 0) { this.ground(lat, lon, this.g); } { const g1 = h - this.g.h, d = (g1 - this.agl) / dt; this.agl = g1; if (Math.abs(d) < 200) this.aglDot += (d - this.aglDot) * Math.min(1, dt * 8); else this.aglDot = this.vs; }
    // dispositivos
    const fi = this.flap, f0 = Math.floor(fi), f1 = Math.min(f0 + 1, a.flaps.length - 1), ft = fi - f0, A0 = a.flaps[f0], A1 = a.flaps[f1], dcl = A0.dcl + (A1.dcl - A0.dcl) * ft, das = A0.da + (A1.da - A0.da) * ft, dcd = A0.cd + (A1.cd - A0.cd) * ft, dcm = A0.cm + (A1.cm - A0.cm) * ft;
    const pg = 1 / Math.sqrt(Math.max(0.36, 1 - Math.min(Mach, 0.82) ** 2)), hw = Math.max(0.5, this.agl - wg.z), ge0 = (16 * hw / a.span) ** 2, ge = ge0 / (1 + ge0), aw = wg.a * (0.9 + 0.1 * pg) * (1 + 0.06 * (1 - ge));
    let CLt = 0, Lsum = 0, stallMax = 0; const iceS = this.iceW / a.oew * 12, sp = this.spoil; let Dt = 0;
    const slip = this.eng[0].type === 'piston' ? Math.max(0, this.eng[0].thrust) / (at.rho * Math.PI * 0.93) : 0; // aumento de pressão dinâmica no rasto do hélice
    for (const s of this.strips) {
      const X = s.x - cg, vx = u - r * s.y + q * s.z, vz = w + p * s.y - q * X + s.s * v * wg.dihedral + (this.gustP * s.y), vy = v; const V2 = vx * vx + vz * vz; if (V2 < 0.5) { s.cl = 0; continue; }
      let al = Math.atan2(vz, Math.abs(vx) + 1e-6); if (vx < 0) al *= 0.2; const bw = s.bl ? s.bl.reduce((t, k) => t + Math.max(0, this.eng[k].thrust), 0) / (Math.PI * this.eng[0].d.D ** 2 / 4) * .42 : 0; /* asa soprada pelo hélice: mais pressão dinâmica na faixa atrás de cada motor */ const fl = wg.flapStrips[s.i], ail = -s.s * wg.ail * wg.ailStrips[s.i] * I.ail * (0.35 + 0.65 * Math.min(1, 1.2 - 0.5 * Mach));
      const as = wg.aStall + das * fl - iceS * 0.5 - (s.s > 0 ? 0.0035 : 0) - Math.max(0, Mach - 0.5) * 0.16, a2 = al + s.tw, k = 55, lin = wg.cl0 + aw * a2 + dcl * fl + ail - sp * wg.spLift * (s.i < 3 ? 1 : 0.3);
      const e1 = Math.exp(clamp(-k * (a2 - as), -40, 40)), e2 = Math.exp(clamp(k * (a2 + as * 0.95 + 0.05), -40, 40)), sg = (1 + e1 + e2) / ((1 + e1) * (1 + e2)), sa = Math.sin(a2), ca = Math.cos(a2);
      const lim = wg.cl0 + aw * as + dcl * fl, clS = 0.72 * Math.sign(a2) * lim * Math.exp(-Math.abs(Math.abs(a2) - as) * 3.2) + 1.3 * sa * Math.abs(sa) * ca, cl = (1 - sg) * lin + sg * clS;
      const cd = wg.cd0 + dcd * fl * 0.9 + wg.K * ge * cl * cl + sg * (0.08 + 1.7 * sa * sa) + iceS * 0.15 + sp * wg.spDrag * (s.i < 3 ? 1.3 : 0) + (this.dmg.asa * 0.05) + Math.abs(ail) * 0.02;
      const Q = (0.5 * at.rho * V2 + bw) * s.A * (s.s < 0 ? 1 - this.dmg.asaE : 1 - this.dmg.asaD), L = Q * cl, D = Q * cd, V1 = Math.sqrt(V2), sx = vz / V1, cx = vx / V1; stallMax = Math.max(stallMax, sg); s.cl = cl; CLt += cl * s.A; Lsum += L; Dt += D;
      add(L * sx - D * cx, 0, -L * cx - D * sx, X, s.y, s.z); M[1] += Q * (wg.cm0 + dcm * fl) * a.mac;
    }
    CLt /= a.S; this.cl = CLt; this.stall = stallMax; this.lift = Lsum;
    const Qb = 0.5 * at.rho * V * V, dir = u >= 0 ? 1 : -1;
    { // resistência de onda e de trem
      const mdd = wg.mcrit - 0.1 * Math.max(0, CLt - 0.4), cw = Mach > mdd ? 22 * (Mach - mdd) ** 3 * 8 + 0.9 * (Mach - mdd) ** 2 : 0, cg2 = a.gearCd * this.gearPos + cw; if (V > 0.5) { const D = Qb * a.S * cg2; Dt += D; add(-D * u / V, -D * v / V, -D * w / V, -cg, 0, a.gearCd && this.gearPos ? 1.2 : 0); }
    }
    { // estabilizador horizontal
      const T = a.htail, X = T.x - cg, eps = 2 * (CLt - 0.0) / (Math.PI * a.span * a.span / a.S) * (0.25 + 0.75 * ge), vz = w - q * X, vx = u + q * T.z, q2 = 0.5 * at.rho * (vx * vx + vz * vz + slip * 1.1) * 0.95; let al = Math.atan2(vz, Math.abs(vx) + 0.5) - eps + T.it;
      const el = I.elev, act = al - T.tau * el - T.trim * I.trim, ex = clamp(Math.abs(act) - 0.3, 0, 1), cl = T.a * clamp(act, -0.3, 0.3) * (1 - ex), L = q2 * T.S * cl * (dir > 0 ? 1 : -0.4) * (1 - this.dmg.cauda * 0.7); add(L * eps - q2 * T.S * (0.008 + 0.06 * cl * cl) * dir, 0, -L, X, 0, T.z); this.tail = L; Dt += q2 * T.S * 0.008;
    }
    { // deriva e leme
      const T = a.vtail, X = T.x - cg, vy = v + r * X - p * T.z, vx = Math.abs(u) + 0.5, q2 = 0.5 * at.rho * (u * u + vy * vy + slip * 0.8), be = Math.atan2(vy, vx) + T.tau * I.rud, c = T.a * clamp(be, -0.35, 0.35), Y = -q2 * T.S * c * (1 - this.dmg.cauda * 0.7) * dir; add(-q2 * T.S * (0.007 + 0.05 * c * c) * dir, Y, 0, X, 0, T.z);
      if (slip) M[2] -= 0.5 * at.rho * slip * T.S * 0.045 * Math.abs(X) * 0.6; // rasto helicoidal
    }
    { // fuselagem: instável em arfagem/guinada, força lateral
      const s = a.fus; M[1] += Qb * a.S * a.mac * s.cm * clamp(this.alpha, -0.5, 0.5) * dir; M[2] -= Qb * a.S * a.span * s.cn * clamp(this.beta, -0.5, 0.5) * dir; F[1] -= Qb * a.S * s.side * clamp(this.beta, -0.6, 0.6); M[1] -= Qb * a.S * a.mac * 1.5 * q * a.mac / (2 * Math.max(V, 5));
    }
    this.drag = Dt; this.thrustT = 0;
    this.eng.forEach((e, i) => { const d = a.eng[i], T = e.thrust; this.thrustT += T; add(T, 0, 0, d.x - cg, d.y, d.z); if (e.type === 'piston') { M[0] -= e.torque - Math.min(Qb, 2600) * 0.158 * dir; /* incidência da asa e deriva reguladas para anular binário e rasto em cruzeiro */ M[2] += Math.min(Qb, 2600) * this.rigY * dir; M[2] -= T * 0.012 * clamp(this.alpha * 8, -1, 2); } });
    const af = [F[0], F[1], F[2]];
    // contactos com o solo
    this.contact(dt, add, cg); this.nz = -F[2] / (this.m * G0); this.nx = F[0] / (this.m * G0); this.ny = F[1] / (this.m * G0); this.nzP += (this.nz - this.nzP) * Math.min(1, dt * 6);
    // flexão das asas (1.º modo)
    const tgt = a.flexK * (Lsum / 9.81 / a.oew * 0.62 - 0.22 * (this.fuel / a.fuelMax) * this.nz * (a.big ? 1 : 0.2)); this.flexV += (a.flexW * a.flexW * (tgt - this.flex) - 2 * 0.16 * a.flexW * this.flexV) * dt; this.flex += this.flexV * dt;
    // integração
    const g = 9.80665 * (6371000 / (6371000 + h)) ** 2, R = this.R, b = this.b, im = 1 / this.m; const ax = F[0] * im, ay = F[1] * im, az = F[2] * im; this.acc[0] = ax; this.acc[1] = ay; this.acc[2] = az;
    for (let i = 0; i < 3; i++) this.vel[i] += (R[i * 3] * ax + R[i * 3 + 1] * ay + R[i * 3 + 2] * az + b[6 + i] * g) * dt;
    const J = this.I; const pd = (M[0] - (J[2] - J[1]) * q * r) / J[0], qd = (M[1] - (J[0] - J[2]) * p * r) / J[1], rd = (M[2] - (J[1] - J[0]) * p * q) / J[2];
    this.w[0] = clamp(p + pd * dt, -6, 6); this.w[1] = clamp(q + qd * dt, -4, 4); this.w[2] = clamp(r + rd * dt, -4, 4);
    for (let i = 0; i < 3; i++) this.pos[i] += this.vel[i] * dt; this.odo += this.gs * dt;
    const Q0 = this.q, [P, Qq, Rr] = this.w, hdt = dt / 2, [w0, x0, y0, z0] = Q0; Q0[0] += (-x0 * P - y0 * Qq - z0 * Rr) * hdt; Q0[1] += (w0 * P + y0 * Rr - z0 * Qq) * hdt; Q0[2] += (w0 * Qq - x0 * Rr + z0 * P) * hdt; Q0[3] += (w0 * Rr + x0 * Qq - y0 * P) * hdt; qNorm(Q0);
    this.dbg.L = Lsum; this.dbg.D = Dt; this.dbg.T = this.thrustT; this.dbg.Fa = af; this.structure(dt);
    if (!Number.isFinite(this.pos[0] + this.vel[0] + this.q[0] + this.w[0])) throw new Error('Física: valor não finito no estado do avião');
  }
  contact(dt, add, cg) {
    const a = this.ac, N = this.Rn, h = this.lla[2]; if (this.agl > 45) { for (const w of this.wheels) { w.on = false; w.c = w.N = 0; w.bx = w.by = 0; w.w *= 1 - 0.25 * dt; w.rot += w.w * dt; } this.onGround = false; this.airborne = true; return; }
    const sc = localScale(this.lla[0]), g = this.gp || (this.gp = {}), [p, q, r] = this.w; const vb = [N[0] * this.vn + N[3] * this.ve + N[6] * this.vd, N[1] * this.vn + N[4] * this.ve + N[7] * this.vd, N[2] * this.vn + N[5] * this.ve + N[8] * this.vd];
    let any = false, was = this.onGround; const hit = (x, y, z) => { const n = N[0] * x + N[1] * y + N[2] * z, e = N[3] * x + N[4] * y + N[5] * z, d = N[6] * x + N[7] * y + N[8] * z; this.ground(this.lla[0] + n / sc.n, this.lla[1] + e / sc.e, g); return g.h - (h - d); };
    const vel = (x, y, z) => { const X = vb[0] + q * z - r * y, Y = vb[1] + r * x - p * z, Z = vb[2] + p * y - q * x; return [N[0] * X + N[1] * Y + N[2] * Z, N[3] * X + N[4] * Y + N[5] * Z, N[6] * X + N[7] * Y + N[8] * Z]; };
    const body = (fn, fe, fd, x, y, z) => add(N[0] * fn + N[3] * fe + N[6] * fd, N[1] * fn + N[4] * fe + N[7] * fd, N[2] * fn + N[5] * fe + N[8] * fd, x, y, z);
    for (let i = 0; i < 3; i++) {
      const w = this.wheels[i], G = w.g; w.steer = 0; if (w.broken || this.gearPos < 0.98 || this.fail.gear[i]) { w.on = false; w.c = w.N = w.bx = w.by = w.slip = 0; w.w *= Math.exp(-.45 * dt); w.rot += w.w * dt; continue; }
      const X = G.x - cg, dep = hit(X, G.y, G.z); if (dep <= 0) { if (w.on && w.c > 0) w.c = 0; w.on = false; w.N = 0; w.bx = w.by = 0; w.slip = 0; w.w *= Math.exp(-0.15 * dt); w.rot += w.w * dt; continue; }
      const vel3 = vel(X, G.y, G.z - dep), vz = vel3[2];
      if (g.surf === 0) { const sp = Math.hypot(vel3[0], vel3[1], vz), A = G.R * .22 * Math.min(1, dep / .4), K = Math.min(500 * A * sp, this.m * 9 / Math.max(sp, 1)); w.on = false; w.c = w.N = 0; w.bx = w.by = 0; body(-vel3[0] * K, -vel3[1] * K, -vz * K, X, G.y, G.z); continue; } // na água as rodas afundam e só oferecem resistência
      if (!w.on) { w.on = true; w.hitV = vz; this.events.push({ t: 'toque', i, vs: vz, v: Math.hypot(vel3[0], vel3[1]) }); }
      any = true; w.c = Math.min(dep, G.max * 1.25); let Nf = G.k * Math.min(dep, G.max) + G.c * vz * (vz < 0 ? 1.6 : 1) * Math.min(1, dep / 0.05); if (dep > G.max) Nf += G.k * 7 * (dep - G.max) * (vz < 0 ? .12 : 1); // batente: a energia fica na estrutura
      Nf = Math.max(0, Nf); w.N = Nf;
      // direção da roda no plano do solo
      const st = G.steer ? clamp(this.inp.steer, -1, 1) * a.steerMax * clamp(1 - (this.gs - 4) / a.steerV, 0.045, 1) : 0; w.steer = st; const cs = Math.cos(st), ss = Math.sin(st); let fn = N[0] * cs + N[1] * ss, fe = N[3] * cs + N[4] * ss; const L = Math.hypot(fn, fe) || 1; fn /= L; fe /= L;
      const vx = vel3[0] * fn + vel3[1] * fe, vy = -vel3[0] * fe + vel3[1] * fn, sp = Math.hypot(vx, vy), wet = g.wet || 0, vap = 9 * Math.sqrt(a.tyrePsi) * KT, aq = wet > 0.6 ? clamp((sp / vap - 0.85) * 4, 0, 1) * clamp((wet - 0.6) * 4, 0, 1) : 0; this.aqua = Math.max(this.aqua * 0.99 || 0, aq);
      const ice = g.ice || 0; let mu = (g.surf === 2 ? 0.78 - 0.32 * Math.min(1, wet * 1.6) : g.surf === 1 ? 0.45 - 0.15 * wet : 0.1); mu = mu * (1 - 0.8 * ice) * (1 - 0.92 * aq) * (1 - Math.min(0.3, sp * 0.0022)); const cap = mu * Nf, roll = (g.surf === 2 ? 0.014 : g.surf === 1 ? 0.055 : 0.4) * Nf;
      const br = G.brake ? (G.brake === 1 ? this.inp.brakeL : this.inp.brakeR) * a.brakeMax * (1 - this.dmg.gear[i]) : 0; // força de travagem pedida
      const kt = G.k * 0.75, ct = 2 * Math.sqrt(kt * this.m * 0.33) * 0.55; // rigidez lateral do pneu (modelo de cerdas)
      w.by += vy * dt; let fy = -(kt * w.by + ct * vy); if (Math.abs(fy) > cap) { fy = Math.sign(fy) * cap; w.by = clamp(-(fy + ct * vy) / kt, -0.2, 0.2); }
      let fx = 0; const lock = br + roll, spin = vx - w.w * G.R; w.slip = 0;
      if (Math.abs(vx) < 0.35 && br > 0.02 * Nf) { w.bx += vx * dt; fx = -(kt * w.bx + ct * vx); const c2 = Math.min(cap, lock); if (Math.abs(fx) > c2) { fx = Math.sign(fx) * c2; w.bx = clamp(-(fx + ct * vx) / kt, -0.2, 0.2); } w.w = vx / G.R; }
      else { w.bx = 0; const rs = Math.abs(vx) < 0.5 ? vx / 0.5 : Math.sign(vx); fx = -Math.min(lock, cap) * rs; // aderência limita a travagem (antibloqueio)
        if (Math.abs(spin) > 0.6) { const ff = Math.sign(spin) * cap * 0.8, dw = ff * G.R / (0.6 * G.m * G.R * G.R) * dt; w.slip = Math.abs(spin) * Nf / (this.m * G0); if (Math.abs(dw * G.R) > Math.abs(spin)) w.w = vx / G.R; else { w.w += dw; fx -= ff * 0.8; } } else w.w = vx / G.R; }
      const m2 = Math.hypot(fx, fy); if (m2 > cap && m2 > 0) { fx *= cap / m2; fy *= cap / m2; } w.fy = fy; w.fx = fx; w.lat = Math.abs(vy); w.rot += w.w * dt; w.brk = Math.min(br, cap);
      body(fn * fx - fe * fy, fe * fx + fn * fy, -Nf, X, G.y, G.z - dep);
    }
    if (this.agl < 25) for (let i = 0; i < a.points.length; i++) {
      const P = a.points[i], X = P.x - cg, dep = hit(X, P.y, P.z); if (dep <= 0) { this.hits[i] = 0; continue; }
      const vv = vel(X, P.y, P.z), wat = g.surf === 0, k = this.m * (wat ? 22 : 90), c = this.m * 9, sp = Math.hypot(vv[0], vv[1]), s = sp || 1, Nf = clamp(k * dep + c * vv[2], 0, this.m * 90) * (vv[2] < -.3 && !wat ? .15 : 1), mu = wat ? Math.min(2.2, .06 * sp + .05) * Math.min(1, sp / .4) : 0.42 * Math.min(1, sp / 0.4); if (!this.hits[i]) this.events.push({ t: 'estrutura', n: P.n, i, vs: vv[2], v: sp, y: P.y, agua: g.surf === 0 }); this.hits[i] = dep; any = true; body(-vv[0] / s * mu * Nf, -vv[1] / s * mu * Nf, -Nf, X, P.y, P.z); this.scrape(P, sp, dt);
    }
    if (this.dmg.destroyed && this.agl < 40) { const m = this.m, up = Math.max(0, -this.vd); body(-this.vn * m * .9, -this.ve * m * .9, up * m * 14, 0, 0, 0); for (let i = 0; i < 3; i++) this.w[i] *= 1 - Math.min(.5, 2.5 * dt); } // destroços não voam nem ressaltam
    this.onGround = any; if (any && this.airborne) { this.touchdown(); this.airborne = false; } else if (!any && was) { this.liftT = this.time; } if (!any && this.time - (this.liftT || 0) > 0.6 && this.agl > a.gear[1].z + 0.35) this.airborne = true;
    this.landWatch();
  }
  touchdown() { this.touch = { t: this.time, vs: Math.min(0, this.agl < 30 ? this.aglDot : this.vs), gs: this.gs, cas: this.cas, pitch: this.pitch, roll: this.roll, nz: this.nz, lat: this.lla[0], lon: this.lla[1], hdg: this.hdg, crab: ((this.track - this.hdg + 3 * Math.PI) % (2 * Math.PI)) - Math.PI, surf: this.g.surf, done: false, mass: this.m, n: ((this.touch && this.time - this.touch.t < 12 ? this.touch.n : 0) || 0) + 1 }; this.events.push({ t: 'aterragem', d: this.touch }); }
  landWatch() { const t = this.touch; if (!t || t.done) return; t.nz = Math.max(t.nz, this.nz || 0); if (this.time - t.t > 0.7) { t.done = true; const v = -t.vs, l = this.ac.ld; t.cls = v < l[0] ? 'suave' : v < l[1] ? 'normal' : v < l[2] ? 'dura' : v < l[3] ? 'perigosa' : 'colisão'; this.landDamage(v, t); this.events.push({ t: 'classificada', d: t }); } }
  landDamage(v, t) { const l = this.ac.ld; if (v > l[2]) { const x = clamp((v - l[2]) / (l[3] - l[2]), 0, 1); for (let i = 1; i < 3; i++) this.dmg.gear[i] = Math.max(this.dmg.gear[i], x); this.dmg.fuselagem = Math.max(this.dmg.fuselagem, x * 0.5); this.dmg.asa = Math.max(this.dmg.asa, x * 0.3); } if (v > l[3]) { this.wheels.forEach((w, i) => { if (i) w.broken = true; }); this.dmg.gear = [this.dmg.gear[0], 1, 1]; this.events.push({ t: 'colapso' }); } if (v > l[3] * 1.8) this.destroy('Impacto violento com o solo'); this.tally(); }
  scrape(P, v, dt) { const d = this.dmg, x = clamp(v / 60, 0, 1) * dt * 0.25; if (P.n === 'asa') { if (P.y < 0) d.asaE = Math.min(0.5, d.asaE + x); else d.asaD = Math.min(0.5, d.asaD + x); } else if (P.n === 'cauda') d.cauda = Math.min(1, d.cauda + x * 0.5); else if (P.n === 'motor') { const i = this.eng.length > 1 && P.y > 0 ? 1 : 0; d.motor[i] = Math.min(1, d.motor[i] + x * 2); if (d.motor[i] > 0.4 && !this.eng[i].failed) { this.eng[i].failed = true; this.eng[i].cause = 'impacto'; } } else d.fuselagem = Math.min(1, d.fuselagem + x * 0.4); this.tally(); }
  /** Impacto de uma parte do avião com um objeto. v: velocidade normal (m/s). */
  impact(part, v, i = 0) { if (v < 0.6) return; const d = this.dmg, x = clamp(v / 18, 0.02, 1); if (part === 'asa') { if (i < 0) d.asaE = Math.min(1, d.asaE + x); else d.asaD = Math.min(1, d.asaD + x); } else if (part === 'cauda') d.cauda = Math.min(1, d.cauda + x); else if (part === 'motor') { const k = i > 0 ? 1 : 0; d.motor[k] = Math.min(1, d.motor[k] + x); if (x > 0.25 && this.eng[k]) { this.eng[k].failed = true; this.eng[k].cause = 'impacto'; } } else if (part === 'trem') d.gear[Math.max(0, i)] = Math.min(1, d.gear[Math.max(0, i)] + x); else d.fuselagem = Math.min(1, d.fuselagem + x); if (v > 14) this.destroy('Colisão com um obstáculo'); this.tally(); }
  destroy(w) { if (!this.dmg.destroyed) { this.dmg.destroyed = true; this.dmg.why = w; this.events.push({ t: 'destruido', why: w }); this.eng.forEach(e => { e.failed = true; }); } }
  tally() { const d = this.dmg; d.total = clamp(Math.max(d.asa, d.asaE, d.asaD, d.cauda, d.fuselagem, ...d.motor, ...d.gear.map(x => x * 0.8)), 0, 1); }
  structure(dt) {
    const l = this.ac.lim, n = this.flap > 0.2 ? l.nzFlap : l.nz, d = this.dmg; const inAir = !this.onGround;
    const ov = inAir && this.time - (this.touch ? this.touch.t : -9) > 1 ? Math.max(this.nzP - n[1] * 1.05, n[0] * 1.05 - this.nzP) : 0; if (ov > 0) { d.asa = Math.min(1, d.asa + ov * dt * 0.5); if (ov > n[1] * 0.55) { d.asa = 1; this.destroy('Falha estrutural da asa por excesso de carga'); } this.tally(); }
    const vo = Math.max(this.cas / l.vne, this.mach / (l.mmo + 0.0)) - 1.04; this.over = vo + 0.04; if (vo > 0) { d.cauda = Math.min(1, d.cauda + vo * dt * 0.5); d.asa = Math.min(1, d.asa + vo * dt * 0.35); if (vo > 0.32) this.destroy('Desintegração por excesso de velocidade'); this.tally(); }
    const vfe = this.ac.flaps[Math.ceil(this.flap - 0.05)]?.vfe || 999; if (this.cas > vfe * 1.12 && !this.flapJam) { this.flapDmg = (this.flapDmg || 0) + dt * (this.cas / vfe - 1.1); if (this.flapDmg > 1.5) { this.flapJam = true; this.events.push({ t: 'flapsbloqueados' }); } }
  }
}
export const kias = f => f.cas / KT;
export { pressAlt, wrap360, R2D, D2R };
