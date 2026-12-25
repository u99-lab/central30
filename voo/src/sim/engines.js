import { clamp } from '../core/geo.js';
/** Turbofan: arranque por ar comprimido, dinâmica de N1/N2, EGT, consumo e inversor. */
export class Turbofan {
  constructor(d) { this.d = d; this.reset(false); }
  reset(run) { this.run = run; this.failed = false; this.fire = false; this.n1 = run ? this.d.n1Idle : 0; this.n2 = run ? 67 : 0; this.egt = run ? 420 : 15; this.ff = run ? 0.09 : 0; this.rev = 0; this.thrust = 0; this.oilP = run ? 45 : 0; this.oilT = run ? 70 : 15; this.ice = 0; this.fan = 0; this.torque = 0; }
  get type() { return 'fan'; }
  /** c: {thr 0..1, rev 0..1, master, starter, bleed, fuel, antiIce} ; at: atmosfera ; M: Mach */
  step(dt, c, at, M) {
    const d = this.d, sig = at.rho / 1.225;
    const crank = c.starter && c.bleed, fuelOk = c.master && c.fuel && !this.failed;
    if (!this.run && fuelOk && (this.n2 > 22) && (crank || this.n2 > 30)) this.run = true;      // ignição (ou religação em molinete)
    if (this.run && !fuelOk) this.run = false;
    this.rev = clamp(this.rev + clamp(c.rev - this.rev, -dt / 1.8, dt / 1.8), 0, 1);
    const revLocked = c.rev > 0 && this.rev < 0.95;
    if (this.run) {
      if (this.n2 < 58) { this.n2 += dt * (1.9 + this.n2 * 0.03) * (crank ? 1 : 0.75); this.n1 = Math.max(this.n1, d.n1Idle * clamp((this.n2 - 25) / 35, 0, 1) ** 1.4); this.ff += (0.05 - this.ff) * dt; this.egt += ((this.n2 < 45 ? 610 : 480) - this.egt) * dt * 0.18; }
      else {
        const idle = d.n1Idle + (c.approachIdle ? 6 : 0) + (1 - sig) * 14;
        const cmd = revLocked ? 0 : c.thr, tgt = idle + (d.n1Max - idle) * Math.pow(cmd, 0.62);
        const up = 2.2 + 13 * clamp((this.n1 - 18) / 45, 0, 1);
        this.n1 += clamp((tgt - this.n1) * 1.6, -13, up) * dt;
        const n2t = 62 + 38 * Math.pow(clamp((this.n1 - 15) / 77, 0, 1.1), 0.72); this.n2 += (n2t - this.n2) * Math.min(1, dt * 2.5);
      }
    } else {
      const wm = clamp(M * 32, 0, 22); // molinete
      this.n1 += (wm * 0.7 - this.n1) * dt * 0.14; const n2t = crank ? 26 : wm; this.n2 += clamp((n2t - this.n2) * 0.16, -4, 2.1) * dt; this.ff = 0;
      this.egt += (at.T - 273.15 - this.egt) * dt * 0.02;
    }
    const x = clamp((this.n1 - d.n1Idle) / (d.n1Max - d.n1Idle), 0, 1.05), lapse = Math.pow(sig, 0.72) * (1 - 0.92 * M + 0.38 * M * M);
    const hot = clamp(1 - (at.T - 303.15) * 0.009, 0.75, 1);
    let F = this.run && this.n2 > 55 ? d.T * lapse * hot * (0.042 * (1 - 1.6 * M) + 0.958 * Math.pow(x, 1.62)) * (1 - 0.25 * this.ice) : 0;
    if (this.run && this.n2 > 58) {
      const tsfc = 7.9e-6 * (d.k || 1) * (1 + 1.5 * M) * Math.sqrt(at.T / 288.15), f = Math.max(0.085 * (0.35 + 0.65 * sig), Math.max(0, F) * tsfc); this.ff += (f - this.ff) * Math.min(1, dt * 2);
      this.egt += (390 + 510 * Math.pow(x, 1.3) + (at.T - 288) * 1.2 - this.egt) * dt * 0.35;
    }
    F -= (this.run ? 0 : 0.5 * at.rho * (M * at.a) ** 2 * 0.12); // resistência de molinete
    this.gross = F; this.thrust = F * (1 - this.rev * 1.38);
    this.oilP += ((this.n2 > 10 ? 18 + this.n2 * 0.42 : 0) - this.oilP) * dt * 0.8; this.oilT += ((this.run ? 78 + x * 22 : at.T - 273) - this.oilT) * dt * 0.01;
    this.ice = clamp(this.ice + (c.icing && !c.antiIce && this.run ? c.icing * dt / 260 : -dt / 45), 0, 1); if (this.ice >= 1) { this.failed = true; this.cause = 'gelo'; }
    this.fan += this.n1 * 0.4 * dt; return this.thrust;
  }
}
/** Motor de pistão com hélice de passo fixo: potência por densidade/manete/mistura e equilíbrio de binário. */
export class Piston {
  constructor(d) { this.d = d; this.reset(false); }
  get type() { return 'piston'; }
  reset(run) { this.run = run; this.failed = false; this.rpm = run ? 700 : 0; this.ff = 0; this.thrust = 0; this.torque = 0; this.egt = run ? 550 : 15; this.cht = run ? 150 : 15; this.oilP = run ? 60 : 0; this.oilT = run ? 80 : 15; this.map = 29.9; this.fan = 0; this.ice = 0; this.rough = 0; this.power = 0; this.rev = 0; }
  /** c: {thr, mix, mags 0..3, starter, fuel, icing, antiIce} */
  step(dt, c, at, V) {
    const d = this.d, sig = at.rho / 1.225, n = Math.max(this.rpm, 0) / 60, w = n * 2 * Math.PI;
    const best = 0.32 + 0.6 * sig, r = c.mix / best, mixK = c.mix < 0.05 ? 0 : clamp(1 - 2.6 * Math.max(0, 0.82 - r) ** 1.2 * 2 - 0.35 * Math.max(0, r - 1.12), 0, 1);
    const ign = c.mags === 3 ? 1 : c.mags > 0 ? 0.955 : 0, spark = ign > 0 && c.fuel && mixK > 0.15 && !this.failed;
    if (!this.run && spark && this.rpm > 90 && (c.starter || this.rpm > 350)) this.run = true;
    if (this.run && (!spark || this.rpm < 60)) this.run = false;
    this.map = (at.p / 3386.4) * (0.31 + 0.69 * Math.pow(c.thr, 0.6));
    const pmax = d.P * (1.132 * sig - 0.132), rf = clamp(this.rpm / d.rpmMax, 0, 1.15);
    const tq0 = pmax / (d.rpmMax * Math.PI / 30) * (1.12 - 0.12 * rf * rf), load = 0.105 + 0.895 * Math.pow(c.thr, 0.78);
    this.ice = clamp(this.ice + (c.icing && !c.antiIce ? c.icing * dt / 400 : -dt / 60), 0, 0.6);
    let Q = this.run ? tq0 * load * mixK * ign * (1 - this.ice) * clamp(this.rpm / 420, 0.55, 1) : 0;
    const fr = this.rpm > 5 ? 7.5 + this.rpm * 0.0062 : 0; if (c.starter && this.rpm < 260) Q += 95 * (1 - this.rpm / 300);
    const n0 = Math.max(n, 1.2), J = V / (n0 * d.D), CT = 0.105 - 0.035 * J - 0.05 * J * J, CP = Math.max(-0.02, 0.0605 + 0.01 * J - 0.0405 * J * J), D4 = d.D ** 4;
    let T = at.rho * n * n * D4 * CT, Qp = at.rho * n * n * D4 * d.D * CP / (2 * Math.PI);
    if (n < 1.2) { T = -0.02 * V * V * at.rho; Qp = this.rpm > 0 ? 4 : 0; }
    this.rpm = Math.max(0, this.rpm + (Q - Qp - fr) / 1.75 * dt * 30 / Math.PI); if (this.rpm < 25 && !c.starter && !this.run) this.rpm = 0;
    this.power = Q * w; this.torque = Qp; this.thrust = T; this.fan += this.rpm / 60 * dt;
    const ff = this.run ? (0.00055 + Math.max(0, this.power) * 7.0e-8) * clamp(0.75 + 0.3 * r, 0.7, 1.25) : 0; this.ff += (ff - this.ff) * Math.min(1, dt * 3);
    const pk = clamp(1 - Math.abs(r - 0.93) * 1.1, 0.4, 1); this.egt += ((this.run ? 480 + 330 * load * pk : at.T - 273) - this.egt) * dt * 0.25; this.cht += ((this.run ? 95 + 110 * load - V * 0.35 : at.T - 273) - this.cht) * dt * 0.012;
    this.oilP += ((this.rpm > 100 ? 32 + this.rpm * 0.016 : 0) - this.oilP) * dt; this.oilT += ((this.run ? 82 + 14 * load : at.T - 273) - this.oilT) * dt * 0.01;
    this.rough = this.run ? clamp((1 - mixK) * 1.5 + this.ice, 0, 1) : 0; this.n1 = this.rpm / d.rpmMax * 100; return T;
  }
}
/** Turbo-hélice de velocidade constante (turbina livre): NH, binário, regulador de passo, embandeiramento, regime de solo e inversão. */
export class Turboprop {
  constructor(d) { this.d = d; this.reset(false); }
  get type() { return 'prop'; }
  reset(run) { this.run = run; this.failed = false; this.fire = false; this.n2 = run ? 68 : 0; this.tq = run ? 8 : 0; this.n1 = this.tq; this.np = run ? 71 : 0; this.fth = run ? 0 : 1; this.egt = run ? 520 : 15; this.ff = run ? 0.03 : 0; this.rev = 0; this.thrust = 0; this.power = 0; this.oilP = run ? 55 : 0; this.oilT = run ? 70 : 15; this.ice = 0; this.fan = 0; this.torque = 0; this.beta = 0; }
  /** c: {thr, rev, master, starter, fuel, antiIce, icing, brake (travão de hélice), gnd} ; at: atmosfera ; V: velocidade axial (m/s) */
  step(dt, c, at, V) {
    const d = this.d, sig = at.rho / 1.225, A = Math.PI * d.D * d.D / 4, fuelOk = c.master && c.fuel && !this.failed;
    if (!this.run && fuelOk && this.n2 > 11 && (c.starter || this.n2 > 25)) this.run = true; if (this.run && !fuelOk) this.run = false;
    this.rev += clamp((c.gnd ? c.rev : 0) - this.rev, -dt / 1.2, dt / 1.2);
    // potência disponível: limitada por binário em baixo e por temperatura em altitude
    const avail = d.P * Math.min(1, d.flat * Math.pow(sig, 0.78) * clamp(1 - (at.T - 303.15) * 0.008, 0.7, 1.12)), cmd = this.rev > .05 ? .06 + .5 * this.rev : c.thr; let pt = 0;
    if (this.run) { if (this.n2 < 64) { this.n2 += dt * (2.2 + this.n2 * .055); this.egt += ((this.n2 < 45 ? 690 : 540) - this.egt) * dt * .25; this.ff += (.024 - this.ff) * dt; } else { const t = 66 + 35 * Math.pow(cmd, .55); this.n2 += clamp((t - this.n2) * 1.8, -14, 9) * dt; pt = avail * (.03 + .97 * Math.pow(cmd, 1.15)) * clamp((this.n2 - 60) / Math.max(4, t - 61), .05, 1.05) * (1 - .3 * this.ice); } }
    else { this.n2 += clamp(((c.starter ? 24 : clamp(V * .03, 0, 6)) - this.n2) * .2, -5, 3) * dt; this.ff = 0; this.egt += (at.T - 273.15 - this.egt) * dt * .02; }
    this.power += clamp(pt - this.power, -d.P * dt * .9, d.P * dt * .45); const P = this.power;
    // hélice: embandeira sozinho quando perde potência (ATPCS); travão de hélice só no solo
    const f0 = this.run && !c.brake ? 0 : 1; this.fth += clamp(f0 - this.fth, -dt / 4, dt / 3); const npT = c.brake || !this.run && V < 20 ? 0 : this.run ? (cmd > .9 || c.gnd && cmd < .2 ? (c.gnd && cmd < .2 ? 71 : 100) : c.maxNp ? 100 : 82) : 4 * (1 - this.fth) * 10; this.np += clamp(npT - this.np, -dt * (c.brake ? 25 : 9), dt * 14);
    // impulso: teoria do disco atuador, P·η = T(V + vi)
    const Pe = P * .86 * (1 - this.fth), v = Math.max(V, 0); let vi = Math.cbrt(Math.max(Pe, 0) / (2 * at.rho * A) + 1e-9); for (let k = 0; k < 6; k++) { const g = 2 * at.rho * A * vi * (v + vi) ** 2 - Pe, dg = 2 * at.rho * A * (v + vi) * (v + 3 * vi); vi = Math.max(.01, vi - g / Math.max(dg, 1)); }
    let T = Pe > 0 ? Pe / (v + vi) * .9 : 0; const q = .5 * at.rho * V * V; if (c.gnd && c.thr < .02 && this.run && this.fth < .5) T = T * .35 - q * A * .13; // regime de solo: passo fino trava o avião
    T = T * (1 - this.rev * 1.75) - (this.rev > .1 ? q * A * .1 * this.rev : 0) - q * A * (this.run ? 0 : .012 + .1 * (1 - this.fth) * (this.np > 5 ? 1 : .4)); this.vi = vi; this.thrust = T;
    const w = Math.max(this.np, 10) / 100 * d.rpm * Math.PI / 30; this.torque = P / w; this.tq = clamp(P / d.P * 100 * Math.min(1.25, 100 / Math.max(this.np, 60)), 0, 130); this.n1 = this.tq;
    if (this.run && this.n2 > 62) { const f = Math.max(.024 * (.4 + .6 * sig), P * d.sfc * (1 + .22 * (1 - P / d.P))); this.ff += (f - this.ff) * Math.min(1, dt * 2); this.egt += (480 + 285 * Math.pow(clamp(P / Math.max(avail, 1), 0, 1.1), .8) + (at.T - 288) * .8 - this.egt) * dt * .4; }
    this.oilP += ((this.n2 > 10 ? 20 + this.n2 * .4 : 0) - this.oilP) * dt * .8; this.oilT += ((this.run ? 72 + P / d.P * 25 : at.T - 273) - this.oilT) * dt * .01;
    this.ice = clamp(this.ice + (c.icing && !c.antiIce && this.run ? c.icing * dt / 240 : -dt / 45), 0, 1); if (this.ice >= 1) { this.failed = true; this.cause = 'gelo'; }
    this.fan += this.np / 100 * d.rpm / 60 * 6.2832 * dt; return T;
  }
}
