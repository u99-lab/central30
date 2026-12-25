// Junta física, sistemas, leis de comando e piloto automático de uma aeronave.
import { FDM, DT } from './fdm.js'; import { Systems } from './systems.js'; import { Autopilot } from './autopilot.js'; import { AIRCRAFT } from './aircraft-data.js';
import { clamp, D2R, R2D, KT, FT, wrapPi, rng, lerp, crossTrack } from '../core/geo.js'; import { G0, pressAlt, P0 } from '../core/atmos.js';
export { DT };
export class Aircraft {
  constructor(id, ground, seed = 5) {
    this.ac = AIRCRAFT[id]; this.id = id; this.f = new FDM(this.ac, ground); this.sys = new Systems(this.ac); this.ap = new Autopilot(this.ac); this.seed = seed; const w = this.ac.wing; this.kAil = this.f.strips.reduce((s, t) => s + w.ail * w.ailStrips[t.i] * t.A * Math.abs(t.y), 0);
    this.realism = 'intermedio'; this.reset();
  }
  reset() {
    this.f.resetState(); this.sys.reset(); this.ap.reset(); this.r = rng(this.seed); this.iE = 0; this.iR = 0; this.iY = 0; this.p = { pitch: 0, roll: 0, yaw: 0, thr: 0, brake: 0, brakeL: 0, brakeR: 0, flap: 0, spoiler: 0, armed: false, gear: 1, park: true, rev: 0, mix: 1, trim: 0, autobrake: 0, toga: false };
    this.env = { icing: 0, wet: 0, ice: 0, sig: 0, gust: 0 }; this.warn = {}; this.altSet = P0; this.vMin = 0; this.auto = null; this.stab = 0; this.abI = 0; this.gT = 0; this.rowT = 0; this.pitotV = 0; this.staticP = 0; this.flapMotor = 0; this.gearMotor = 0; this.thrCmd = 0; this.hyA = 1; this.tick = 0; this.flapStuck = false; this.instr();
  }
  /** Configuração inicial. */
  load({ fuel, pax = 0, cargo = 0 }) { const f = this.f; f.fuel = clamp(fuel, 0, this.ac.fuelMax); f.pax = clamp(pax, 0, this.ac.paxMax); f.cargo = clamp(cargo, 0, this.ac.cargoMax); f.mass(); }
  running(night = false) { this.sys.ready(night); this.f.eng.forEach(e => e.reset(true)); this.p.mix = 1; }
  setFlap(i, now) { this.p.flap = i; if (now) this.f.flap = i; }
  setGear(d, now) { this.p.gear = d; if (now) { this.f.gearPos = this.f.gearT = d; } }
  /** Velocidade de perda 1g (m/s CAS) na configuração dada. */
  vs1g(flap = this.f.flap, m = this.f.m) { const w = this.ac.wing, a = this.ac.flaps, i = clamp(Math.round(flap), 0, a.length - 1), F = a[i], cl = (w.cl0 + w.a * (w.aStall + F.da) + F.dcl) * 0.93; return Math.sqrt(2 * m * G0 / (1.225 * this.ac.S * cl)); }
  vapp(flap = this.ac.perf.apprFlap) { return this.vs1g(flap) * (this.ac.big ? 1.23 : 1.3) + (this.ac.big ? 2.5 : 0); }
  vr(flap) { return this.vs1g(flap) * (this.ac.big ? 1.12 : 1.1); }
  step(dt = DT) {
    const f = this.f, p = this.p, ap = this.ap, s = this.sys, ac = this.ac, I = f.inp, e = this.env; this.tick++;
    // rajadas e turbulência: ruído filtrado de 1.ª ordem (Dryden simplificado)
    const V = Math.max(f.tas || 0, 12), L = clamp(f.agl || 0, 40, 530), k = V / L * dt, sg = e.sig * (this.realism === 'iniciante' ? 0.4 : 1), n = () => (this.r() + this.r() + this.r() - 1.5) * 2; if (sg > 0.01) { const q = Math.sqrt(2 * k); f.gust[0] += -f.gust[0] * k + sg * q * n(); f.gust[1] += -f.gust[1] * k + sg * q * n(); const Lw = clamp(f.agl || 0, 4, 530), kw = Math.min(.5, V / Math.max(Lw, 10) * dt); f.gust[2] += -f.gust[2] * kw + sg * 0.75 * Math.sqrt(Lw / (Lw + ac.span)) * Math.sqrt(2 * kw) * n(); /* Dryden, MIL-F-8785C: junto ao solo a escala vertical é a altura e a envergadura faz a média */ f.gustP += -f.gustP * V / (ac.span * 1.3) * dt + sg / ac.span * 0.55 * Math.sqrt(2 * V / (ac.span * 1.3) * dt) * n(); } else { for (let i = 0; i < 3; i++) f.gust[i] *= 1 - dt; f.gustP *= 1 - dt; }
    if (this.auto) this.auto.step(dt);
    if (ap.on || ap.fd || ap.athr) { f.vMin = this.vMin; ap.canLand = ap.copilot || ac.autoland; f.altInd = this.baroMSL ? undefined : undefined; ap.step(dt, f); }
    this.surfaces(dt); s.step(dt, f, e);
    // motores
    const thr = ap.athr && ac.athr || (ap.copilot && ap.athr) ? ap.thr : p.thr; this.thrCmd = p.toga ? 1 : thr; f.at.T && f.eng.forEach((x, i) => { const c = s.engCtl(i, f, this.engThr?.[i] ?? this.thrCmd, ac.rev && f.onGround ? p.rev : 0, p.mix, e); c.maxNp = p.toga || f.gearPos > .5 && !f.onGround; const bf = x.failed; if (x.type === 'fan') x.step(dt, c, f.at, f.mach || 0); else x.step(dt, c, f.at, Math.max(0, f.tas * Math.cos(f.alpha || 0))); f.fuel = Math.max(0, f.fuel - x.ff * dt); if (x.failed && !bf) f.events.push({ t: 'motor', i, why: x.cause }); });
    f.step(dt); this.instr(dt);
  }
  surfaces(dt) {
    const f = this.f, p = this.p, ap = this.ap, s = this.sys, ac = this.ac, I = f.inp; const q = 0.5 * (f.at.rho || 1.2) * (f.tas || 0) ** 2, qs = q + (ac.big ? 0 : 0.35 * Math.max(0, f.eng[0].thrust) / 2.9), h = ac.htail, Kel = Math.max(qs, 60) * h.S * h.a * h.tau * Math.abs(h.x - f.cg) / f.I[1], Kai = Math.max(q, 60) * this.kAil / f.I[0];
    const [P, Q, R] = f.w, G = G0 / Math.max(f.tas, 20), assisted = ac.fbw ? s.ctl > 0.5 && s.dc : this.realism === 'iniciante'; const air = !f.onGround; this.law = ac.fbw ? (assisted ? 'NORMAL' : s.ctl > 0.5 ? 'DIRETA' : 'MECÂNICA') : assisted ? 'ASSISTIDA' : 'DIRETA'; this.airT = air ? (this.airT || 0) + dt : 0;
    let el, ai, ru = p.yaw, qc = null, pc = null; const over = ap.on && !ap.copilot && (Math.abs(p.pitch) > 0.45 || Math.abs(p.roll) > 0.45); if (over) ap.off('comando manual');
    if (ap.on && air) { qc = G * (ap.nzC - Math.cos(f.pitch) * Math.cos(f.roll)); pc = clamp((ap.phiC - f.roll) * (ac.fbw ? 1.1 : 1.5), -0.17, 0.17); }
    else if (ap.on && ap.pitchC != null) { qc = clamp((ap.pitchC - f.pitch) * 1.2, -0.05, 0.06); pc = clamp(-f.roll * 1.2, -.1, .1); }
    else if (assisted && air && f.tas > 25) {
      const b = f.roll, vs = this.vs1g(), room = clamp((f.cas - vs * 1.08) / (vs * 0.16), 0, 1); // proteção de ângulo de ataque
      let nz = Math.cos(f.pitch) / Math.max(0.7, Math.cos(clamp(b, -0.6, 0.6))) * (p.pitch < -0.02 ? 1 : 1); nz += p.pitch > 0 ? p.pitch * (ac.fbw ? 1.35 : 0.9) * room : p.pitch * (ac.fbw ? 1.35 : 0.9); if (p.pitch <= 0.02 && room < 0.5) nz -= (0.5 - room) * 0.35; const pm = (ac.fbw ? 30 : 22) * D2R, pn = -(ac.fbw ? 15 : 18) * D2R; if (f.pitch > pm - 0.09 && nz > 1) nz = Math.min(nz, Math.cos(f.pitch) - (f.pitch - pm) * 4); if (f.pitch < pn + 0.09 && p.pitch < 0) nz = Math.max(nz, Math.cos(f.pitch) - (f.pitch - pn) * 4); if (f.over > 0.0 && f.over > 0.01) nz += Math.min(0.5, f.over * 8); qc = G * (nz - Math.cos(f.pitch) * Math.cos(b));
      const bm = (ac.fbw ? 67 : 45) * D2R, bh = (ac.fbw ? 33 : 30) * D2R; if (ac.fbw) { pc = p.roll * 15 * D2R; if (Math.abs(p.roll) < 0.03 && Math.abs(b) > bh) pc = -(Math.abs(b) - bh) * Math.sign(b) * 0.7; if (Math.abs(b) > bm - 0.17 && pc * b > 0) pc *= clamp((bm - Math.abs(b)) / 0.17, -0.5, 1); } else pc = clamp((p.roll * bm - b) * 1.5, -0.35, 0.35);
    }
    if (qc != null) { const w = ac.fbw ? 3 : 4.5, e = qc - Q; this.iE = clamp(this.iE + e * w * 1.6 * dt, -Kel, Kel); el = clamp((e * w + this.iE) / Kel, -1, 1); }
    else { const dir = ac.fbw && f.onGround; el = p.pitch * (dir ? 0.85 : 1); if (dir && f.cas > this.vs1g() && p.pitch > 0) el = clamp(((p.pitch * 0.07 - Q) * 2.4) / Kel + p.pitch * 0.45, 0, 1); this.iE = el * Kel * 0.9; if (this.airT < 0.1) this.iE *= 0.5; }
    if (pc != null) { const w = ac.fbw ? 2.6 : 4, e = pc - P; this.iR = clamp(this.iR + e * w * 0.8 * dt, -0.6 * Kai, 0.6 * Kai); ai = clamp((e * w + this.iR) / Kai, -1, 1); } else { ai = p.roll; this.iR = 0; if (!ac.fbw && air && this.realism !== 'simulador' && Math.abs(p.roll) < .04) ai -= clamp(f.roll * .22 + P * .12, -.09, .09); } // ajuda: asas ao nível quando se larga o manche
    const coord = ac.fbw || ac.yd || this.realism !== 'simulador' || ap.on; if (coord && f.tas > 25 && (air || ac.fbw)) { const rk = clamp(45 / Math.max(f.tas, 30), 0.25, 1), rt = G * Math.sin(f.roll) * Math.cos(f.pitch); this.iY = air ? clamp(this.iY + (f.beta * (ac.kY ?? 1.2)) * dt, ac.big ? -0.8 : -0.35, ac.big ? 0.8 : 0.35) : this.iY * (1 - dt); ru = clamp(p.yaw * (ac.fbw ? 1 : 0.9) + (Math.abs(p.yaw) < 0.1 && air ? f.beta * 1.8 + this.iY : 0) * 1 - (R - rt) * (ac.kR ?? 1.6) * rk * (air ? 1 : 0.4), -1, 1); if (ac.fbw) ru *= clamp(1.25 - f.cas / 230, 0.12, 1); } if (this.auto?.rud != null) ru = this.auto.rud; else if (ap.on && f.onGround && ap.ver === 'FLARE') ru = this.rolloutSteer();
    // compensação
    const tr = (ac.fbw ? 0.05 : 0.11) * dt; if ((assisted || ap.on) && air) { const d = clamp(I.elev * 1.5, -1, 1) * tr * 2; p.trim = clamp(p.trim + d, -1, 1); } I.trim = s.ctl > 0.05 || !ac.fbw ? p.trim : I.trim;
    const hyd = ac.fbw ? s.ctl : 1, rl = (ac.fbw ? 2.2 : 4.5) * dt * hyd, jam = f.fail.elev; const go = (k, v, m = 1) => { I[k] += clamp(v * m - I[k], -rl, rl); }; if (ac.fbw && hyd < 0.05) { I.elev *= 1 - dt; I.ail *= 1 - dt; go('rud', p.yaw); } else { go('elev', el, jam ? 0.25 : 1); go('ail', ai); go('rud', ru); }
    if (ac.fbw && Math.abs(ai) > 0.35 && air) f.rollSp = Math.sign(ai) * (Math.abs(ai) - 0.35); else f.rollSp = 0;
    I.steer = s.steerHyd ? clamp(this.auto?.steer ?? (Math.abs(p.yaw) > 0.01 ? p.yaw : (ap.on && f.onGround ? ru : 0)), -1, 1) : 0; if (p.steer) I.steer = p.steer;
    // flaps, spoilers, trem, travões
    const fp = ac.big ? s.hyd.G > 1000 || s.hyd.Y > 1000 : s.dc, f0 = f.flap; if (fp && !f.flapJam && !this.flapStuck) f.flap += clamp(p.flap - f.flap, -ac.flapRate * dt, ac.flapRate * dt); this.flapMotor = Math.abs(f.flap - f0) > 1e-6 ? 1 : 0;
    const main = f.wheels[1].on && f.wheels[2].on; let sp = 0; if (ac.spoilers) { if (p.armed && main && this.thrCmd < 0.06 && f.gs > 15) this.gsp = true; if (!main && f.agl > 12 || this.thrCmd > 0.1 || (!p.armed && f.gs < 10) || f.gs < 6) this.gsp = false; sp = this.gsp ? 1 : p.spoiler * (f.onGround ? 1 : 0.5) * (f.flap > 3.5 ? 0 : 1); const sr = dt * hyd; f.spoil += clamp(sp - f.spoil, -sr * 0.7, sr * 1.4); }
    if (ac.retr) { const g0 = f.gearPos, t = p.gear; if ((s.gearHyd || (t === 1 && this.gravityGear)) && !(t === 0 && f.onGround)) f.gearPos += clamp(t - f.gearPos, -dt / ac.gearTime, dt / ac.gearTime); this.gearMotor = f.gearPos !== g0 ? 1 : 0; }
    let b = Math.max(p.brake, this.auto?.brake || 0); if (p.autobrake && main && this.gsp && p.brake < 0.05) { const tg = [0, 1.7, 3, 4.5][p.autobrake], dec = -f.acc[0] - G0 * Math.sin(f.pitch); this.abI = clamp(this.abI + (tg - dec) * 0.35 * dt, 0, 1); b = Math.max(b, this.abI); } else this.abI = 0; if (p.brake > 0.3) p.autobrake = p.autobrake && main ? 0 : p.autobrake; const bh = ac.big ? (s.brakeHyd ? 1 : s.accu > 0 ? 0.6 : 0) : 1; if (ac.big && !s.brakeHyd && b > 0) s.accu = Math.max(0, s.accu - dt * b / 40); const pk = p.park ? 1 : 0; I.brakeL += clamp(Math.max(b, p.brakeL, pk) * bh - I.brakeL, -4 * dt, 2.5 * dt); I.brakeR += clamp(Math.max(b, p.brakeR, pk) * bh - I.brakeR, -4 * dt, 2.5 * dt);
  }
  rolloutSteer() { const f = this.f, a = this.ap.plan?.appr; if (!a) return 0; this.ap.approachDev(f); return clamp(-(this.ap.locX * 0.02) + wrapPi(a.crs - f.hdg) * 2.2 - f.w[2] * 1.5, -1, 1); }
  instr(dt = DT) { // instrumentos alimentados pela física; a falha do pitot/estática é representada na origem
    const f = this.f; if (!f.at.p) return; const ice = this.sys.probeIce > 0.8 || this.sys.instFail.pitot; if (!ice) { this.ias = f.cas; } else { const h = f.lla[2]; this.iceH ??= h; this.ias = Math.max(0, (this.ias || 0) + (h - this.iceH) * 0.06 * 0.1); this.iceH = h; } if (!ice) this.iceH = undefined;
    if (!this.sys.instFail.estatica) { this.palt = pressAlt(f.at.p); this.altBaro = pressAlt(f.at.p, this.altSet); this.vsi = (this.vsi || 0) + (f.vs - (this.vsi || 0)) * Math.min(1, dt * (this.ac.big ? 3 : 0.9)); }
    if (this.tick % 30 === 0) { const v = this.vs1g(); this.vMin = v * (this.ac.big ? 1.21 : 1.2); this.vStall = v; }
  }
}
