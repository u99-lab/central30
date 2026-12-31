// Piloto automático / diretor de voo / autothrust. Produz fator de carga e rolamento desejados; a lei interna está em aircraft.js.
import { clamp, wrapPi, gcDist, bearing, crossTrack, NM, KT, FT, FPM, D2R, R2D, dest } from '../core/geo.js';
import { G0 } from '../core/atmos.js';
export const FL1 = { lead: .8, h: 9, kg: 2 }; export const FLR = { lead: .8, k: .2, v: .6, h: 18, kn: 4 }; // lei de arredondamento, com antecipação do atraso da resposta
export class Autopilot {
  constructor(ac) { this.ac = ac; this.reset(); }
  reset() { this.on = false; this.athr = false; this.lat = 'HDG'; this.ver = 'ALT'; this.arm = { loc: false, gs: false, alt: true }; this.sel = { spd: this.ac.perf.climb, hdg: 0, alt: 1500 * FT, vs: 0 }; this.managed = false; this.phiC = 0; this.nzC = 1; this.gamC = 0; this.thr = 0; this.thrI = 0; this.plan = null; this.leg = 1; this.note = ''; this.lastCas = 0; this.dcas = 0; this.rate = 0; this.copilot = false; this.xte = 0; this.gsDev = 0; this.locDev = 0; this.discT = 0; this.flareT = 0; this.vfilt = 0; this.xi = 0; }
  setPlan(p) { this.plan = p; this.leg = 1; }
  engage(f) { if (this.on) return true; if (f.onGround || Math.abs(f.roll) > 60 * D2R || f.agl < 90) return false; this.on = true; this.nzC = f.nzP; this.gamC = f.vs / Math.max(f.tas, 20); this.phiC = f.roll; if (this.lat === 'HDG' && !this.plan) this.sel.hdg = f.hdg; return true; }
  off(why = '') { if (this.on) { this.on = false; this.note = why; this.discT = 3; } }
  altHold(f) { this.ver = 'ALT'; this.sel.alt = f.altInd ?? f.lla[2]; }
  climb(f) { this.ver = this.sel.alt > (f.altInd ?? f.lla[2]) ? 'CLB' : 'DES'; }
  /** Desvios em relação ao eixo da pista de destino (guia calculada de 3°). */
  approachDev(f) {
    const a = this.plan?.appr; if (!a) return false; const [x, along] = crossTrack(a.p0[0], a.p0[1], a.thr[0], a.thr[1], f.lla[0], f.lla[1]), D = a.len - along; // D: distância à soleira
    this.locX = x; this.D = D; this.gsH = (f.lla[2] - f.ac.gear[1].z) - (a.elev + 15 + D * Math.tan(a.gs)); this.locDev = Math.atan2(x, Math.max(200, D + 2800)) / (2.5 * D2R); this.gsDev = Math.atan2(this.gsH, Math.max(D + 290, 100)) / (0.7 * D2R); this.apprCourse = a.crs; return true;
  }
  step(dt, f) {
    const s = this.sel, V = Math.max(f.tas, 15), gam = Math.atan2(f.vs, Math.max(f.gs, 10)), alt = f.altInd ?? f.lla[2], lim = (this.ac.big ? 25 : 20) * D2R * (f.onGround ? 1 : clamp((f.cas / Math.max(f.vMin, 1) * 1.2 - 1.05) / 0.13, 0.35, 1)); this.discT = Math.max(0, this.discT - dt);
    const acc = (f.cas - this.lastCas) / dt; this.lastCas = f.cas; this.dcas += (clamp(acc, -8, 8) - this.dcas) * Math.min(1, dt * 0.9);
    // sequência da rota
    const P = this.plan; let phi = 0; const dev = this.approachDev(f);
    if (P && this.leg < P.wp.length) {
      const a = P.wp[this.leg - 1], b = P.wp[this.leg], [x, al] = crossTrack(a.lat, a.lon, b.lat, b.lon, f.lla[0], f.lla[1]), D = gcDist(a.lat, a.lon, b.lat, b.lon), rem = D - al; this.xte = x; this.toGo = gcDist(f.lla[0], f.lla[1], b.lat, b.lon); let ant = 0; const c = P.wp[this.leg + 1];
      if (c && !b.fly) { const t = wrapPi(bearing(b.lat, b.lon, c.lat, c.lon) - bearing(b.lat, b.lon, a.lat, a.lon) + Math.PI), R = f.gs * f.gs / (G0 * Math.tan(lim * 0.85)); ant = clamp(R * Math.tan(Math.min(Math.abs(t), 2.2) / 2), 0, 9000); }
      if (rem < ant + 60 && this.leg < P.wp.length - 1) this.leg++;
      const crs = bearing(f.lla[0], f.lla[1], b.lat, b.lon), brg = rem > 4000 ? wrapPi(bearing(a.lat, a.lon, b.lat, b.lon) + 0) : 0; this.crs = al > 0 && rem > 200 ? bearing(...dest(a.lat, a.lon, bearing(a.lat, a.lon, b.lat, b.lon), clamp(al, 0, D - 100)), b.lat, b.lon) : crs;
    }
    const turn = (trkErr, k, v = V) => Math.atan(v * k * trkErr / G0);
    const track = (crs, x, k) => { const cut = Math.atan(x / Math.max(this.ac.big || this.lat !== 'LOC' ? 600 : 280, f.gs * k)); // no Cessna com vento forte a velocidade-solo é pequena: correção mais curta
      return turn(wrapPi(crs - clamp(cut, -0.72, 0.72) - f.track), this.ac.big ? 0.13 : 0.2, this.ac.big ? V : clamp(f.gs, 8, V)); };
    if (this.lat === 'HDG') phi = turn(wrapPi(s.hdg - f.hdg), this.ac.big ? 0.1 : 0.16);
    else if (this.lat === 'NAV') { if (P && this.leg < P.wp.length) phi = track(this.crs, this.xte, 14); else { this.lat = 'HDG'; s.hdg = f.hdg; } }
    else if (this.lat === 'LOC' && dev) { this.xi = clamp(this.xi + this.locX * dt * 0.004, -12, 12); phi = track(this.apprCourse, this.locX + this.xi, this.D < 3000 ? 11 : 13); if (f.agl < 60) { const m = (this.ac.big || f.agl < 6 ? 8 : 14) * D2R; phi = clamp(phi, -m, m); } }
    if (this.arm.loc && dev && this.D > 0 && Math.abs(this.locX) < f.gs * 16 + 120 && Math.abs(wrapPi(this.apprCourse - f.track)) < 1.9 && this.locX * Math.sin(wrapPi(f.track - this.apprCourse)) <= 5) { this.lat = 'LOC'; this.arm.loc = false; this.xi = 0; }
    if (this.arm.gs && this.lat === 'LOC' && dev && Math.abs(this.locX) < 260 && this.gsH > -45 && this.gsH < 90 && this.D > 500) { this.ver = 'GS'; this.arm.gs = false; this.gi = 0; }
    // vertical
    let g = 0, kg = this.kgx || (this.ac.big ? 0.38 : 0.55); const vCap = clamp((s.alt - alt) * 0.11, -22, 22), E = s.alt - alt;
    if (this.ver === 'ALT') g = Math.atan2(clamp(vCap, -8, 8), V);
    else if (this.ver === 'VS') { const v = s.vs; g = v / V; if (this.arm.alt && v && Math.sign(E) === Math.sign(v) && Math.abs(vCap) < Math.abs(v)) this.ver = 'ALT*'; }
    else if (this.ver === 'ALT*') { g = vCap / V; if (Math.abs(E) < 12 && Math.abs(f.vs) < 2.5) this.ver = 'ALT'; }
    else if (this.ver === 'CLB' || this.ver === 'DES') { const up = this.ver === 'CLB', gp = gam + this.dcas / G0, e = this.spdTarget(f) - f.cas; g = up ? clamp(gp - e * 0.012, 0.004, 16 * D2R) : clamp(gp - e * 0.012, -5.5 * D2R, -0.008); if ((up ? E < 0 : E > 0) || Math.abs(E) * 0.11 < Math.abs(f.vs) + 0.3) this.ver = 'ALT*'; }
    else if (this.ver === 'GS' && dev) { this.gi = clamp((this.gi || 0) + this.gsH * dt * 0.00006, -0.012, 0.012); g = -this.plan.appr.gs * (f.gs / V) - clamp(this.gsH * 0.13 / V + this.gi, -0.045, 0.05); if (this.canLand && this.D < (this.ac.big ? 420 : 160) && f.agl - this.ac.gear[1].z < (this.ac.big ? FLR.h : FL1.h + clamp(-f.aglDot - 2, 0, 3) * 2.5)) { this.ver = 'FLARE'; this.flareT = 0; this.fl0 = undefined; } }
    if (this.ver === 'FLARE') { this.flareT += dt; const hr = Math.max(0, f.agl - this.ac.gear[1].z * Math.cos(f.pitch) * Math.cos(f.roll) - (f.cg - this.ac.gear[1].x) * Math.sin(f.pitch) - Math.abs(this.ac.gear[1].y * Math.sin(f.roll) * Math.cos(f.pitch))), hl = this.ac.big ? Math.max(0, hr + clamp(f.aglDot, -5, 0) * FLR.lead) : Math.max(0, hr + clamp(f.aglDot, -4, 0) * FL1.lead), v = -Math.min(hl * (this.ac.big ? FLR.k : 0.2) + (this.ac.big ? FLR.v : 0.3), Math.max(0.4, this.fl0 ??= -f.vs)); g = (v + clamp(f.vs - f.aglDot, -1.5, 1.5)) / V; kg = this.ac.big ? 0.9 : FL1.kg; this.lat = this.plan ? 'LOC' : this.lat; }
    // No modo copiloto, suaviza a inclinação visual na pequena zona de contacto do jogo.
    if (this.copilot && this.ver === 'FLARE' && dev && Math.abs(this.locX) < 12) phi *= .25;
    this.gamC += clamp(g - this.gamC, -(this.ver === 'FLARE' ? 0.12 : 0.02) * dt, (this.ver === 'FLARE' ? 0.12 : 0.02) * dt) * (this.ver === 'GS' ? 1.4 : 1);
    this.phiC += clamp(clamp(phi, -lim, lim) - this.phiC, -(this.ac.big ? 0.07 : 0.09) * dt, (this.ac.big ? 0.07 : 0.09) * dt);
    if (f.onGround && this.ver !== 'FLARE') { this.phiC = 0; this.gamC = 0; }
    const dn = clamp(V / G0 * kg * (this.gamC - gam), this.ver === 'FLARE' ? -0.1 : -0.25, 0.3); let dc = dn; if (this.ver === 'FLARE' && this.ac.big) { const m = f.nzP - Math.cos(f.pitch); this.nm = (this.nm ?? m) + (m - (this.nm ?? m)) * Math.min(1, dt * 6); dc = clamp(dn + FLR.kn * (dn - this.nm), -.18, .45); } else this.nm = undefined; this.nzC = Math.cos(f.pitch) / Math.max(0.5, Math.cos(f.roll)) + dc;
    // proteção de velocidade mínima do AP
    if (this.copilot && !this.ac.big && !f.onGround && this.ver !== 'FLARE') { const v = (f.vMin || 0) / Math.sqrt(Math.max(.5, Math.cos(f.roll))); if (f.cas < v) this.nzC -= clamp((v - f.cas) * .07, 0, .45); } // o copiloto baixa o nariz antes da perda
    if (f.cas < f.vMin && !f.onGround && this.ver !== 'FLARE') this.nzC -= clamp((f.vMin - f.cas) * 0.02, 0, 0.2);
    // autothrust
    if (this.athr) this.autothrust(dt, f);
  }
  spdTarget(f) { const s = this.sel.spd; let v = s * KT; if (this.managed) { const m = this.ac.perf.mcruise; if (m && f.lla[2] > 7000) { const c = f.cas * m / Math.max(f.mach, 0.1); v = Math.min(v, c); } if (this.ac.big && f.lla[2] < 10000 * FT) v = Math.min(v, 250 * KT); } if (this.ac.lim.mmo && f.mach > 0.3) v = Math.min(v, f.cas * (this.ac.lim.mmo - 0.015) / f.mach); return Math.max(v, f.vMin || 0); }
  autothrust(dt, f) {
    let t; if (this.ver === 'FLARE' && f.agl - this.ac.gear[1].z < (this.ac.big ? 6 : 2.5)) { t = 0; this.thrI = 0; }
    else if (this.ver === 'FLARE' && !this.ac.big && this.flareT > 5) { t = Math.max(0, this.thr - .02); this.thrI = t; } // arredondamento prolongado: reduz aos poucos
    else if (this.ver === 'CLB') { t = this.climbThr ?? 0.86; this.thrI = t; } else if (this.ver === 'DES') { t = 0; this.thrI = 0.05; }
    else { const e = this.spdTarget(f) - f.cas, k = this.ac.big ? 0.045 : 0.1; this.thrI = clamp(this.thrI + (e * (this.ac.big ? 0.012 : 0.03) - this.dcas * 0.05) * dt, 0, 1); t = clamp(this.thrI + e * k - this.dcas * (this.ac.big ? 0.3 : 0.12), 0, this.ac.big ? 0.92 : 1); }
    this.thr += clamp(t - this.thr, -0.3 * dt, 0.22 * dt);
  }
}
