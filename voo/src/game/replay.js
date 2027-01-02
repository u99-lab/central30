// Repetição: grava a trajetória e o estado reais em memória circular limitada; a reprodução não altera a simulação.
import { clamp, wrapPi, trafficViewRange } from '../core/geo.js'; import { qNorm } from '../core/geo.js';
const N = 36, MAX = 12000; // 20 min a 10 Hz
const TN = 17, TM = 80, TS = 1300; // tráfego: até 80 aviões por instantâneo, 1 por segundo (Float32, coordenadas relativas ao aeroporto)
const SN = ['parado', 'push', 'taxi', 'espera', 'alinha', 'descola', 'subida', 'final', 'borrego', 'circuito', 'rolagem', 'taxiin', 'cruzeiro'], SI = Object.fromEntries(SN.map((n, i) => [n, i]));
export class Replay {
  constructor() { this.b = new Float64Array(N * MAX); this.tb = null; this.clear(); } clear() { this.n = 0; this.head = 0; this.tn = 0; this.th = 0; this.ta = 0; this.ghost = new Map(); this.tq = null; this.acc = 0; this.ev = []; this.on = false; this.pos = 0; this.rate = 1; this.play = true; }
  rec(s, dt, x) { this.acc += dt; if (this.acc < .1) return; this.acc = 0; const f = s.a.f, i = f.inp, k = this.head * N, b = this.b, L = f.lla, sw = s.a.sys.sw; const v = [f.time, L[0], L[1], L[2], f.q[0], f.q[1], f.q[2], f.q[3], f.cas, f.gs, i.elev, i.ail, i.rud, f.flap, f.spoil, f.rollSp, f.gearPos, Math.max(f.eng[0].rev || 0, f.eng[1]?.rev || 0), f.wheels[0].c, f.wheels[1].c, f.wheels[2].c, f.wheels[0].rot, f.wheels[1].rot, f.wheels[2].rot, f.wheels[0].steer, f.eng[0].n1 || f.eng[0].rpm || 0, f.eng[1]?.n1 || 0, f.eng[0].fan || 0, f.eng[1]?.fan || 0, s.ground.door, s.ground.cargo, s.ms, f.flex, (s.a.sys.dc && sw.beacon ? 1 : 0) | (s.a.sys.dc && sw.nav ? 2 : 0) | (s.a.sys.dc && sw.strobe ? 4 : 0) | (s.a.sys.dc && sw.land ? 8 : 0) | (s.a.sys.dc && sw.taxi ? 16 : 0) | (f.onGround ? 32 : 0) | (f.dmg.destroyed ? 64 : 0) | (s.a.sys.dc && sw.logo ? 128 : 0), f.agl, f.vs]; for (let j = 0; j < N; j++) b[k + j] = v[j]; this.head = (this.head + 1) % MAX; this.n = Math.min(this.n + 1, MAX); while (this.ev.length && this.ev[0].t < this.t0) this.ev.shift(); }
  /** Instantâneo do tráfego próximo em movimento e dos aviões estacionados à vista (1 Hz). */
  recT(s, dt) {
    this.ta += dt; if (this.ta < 1) return; this.ta -= 1; const f = s.a.f, P = s.traffic.p, L = []; for (const p of P) { const d = Math.hypot((p.lat - f.lla[0]) * 6.37e6, wrapPi(p.lon - f.lla[1]) * 6.37e6 * Math.cos(f.lla[0])); if (d < (p.gnd ? 5000 : trafficViewRange(p.big))) L.push([p.st === 'parado' ? d + 1e5 : d, p]); } L.sort((a, b) => a[0] - b[0]);
    this.tb ||= Array.from({ length: TS }, () => ({ t: 0, n: 0, p: new Array(TM).fill(null), d: new Float32Array(TN * TM) })); const S = this.tb[this.th]; S.t = f.time; S.n = Math.min(TM, L.length); S.p.fill(null);
    for (let i = 0; i < S.n; i++) { const p = L[i][1], k = i * TN; S.p[i] = p; S.d[k] = p.x; S.d[k + 1] = p.y; S.d[k + 2] = p.z; S.d[k + 3] = p.hdg; S.d[k + 4] = p.pitch || 0; S.d[k + 5] = p.roll || 0; S.d[k + 6] = p.v; S.d[k + 7] = p.gear; S.d[k + 8] = p.flap || 0; S.d[k + 9] = p.eng || 0; S.d[k + 10] = SI[p.st] ?? 0; S.d[k + 11] = p.gnd ? 1 : 0; S.d[k + 12] = p.lights ? 1 : 0; S.d[k + 13] = p.rev || 0; S.d[k + 14] = p.spoil || 0; S.d[k + 15] = p.t || 0; S.d[k + 16] = p.stand?.k ?? -1; }
    this.th = (this.th + 1) % TS; this.tn = Math.min(this.tn + 1, TS);
  }
  /** Tráfego gravado no instante atual, interpolado; objetos próprios para não tocar na simulação. */
  traffic() {
    const T = this.t0 + this.pos, o = (this.tq ||= { p: [] }); o.p.length = 0;
    if (!this.tn) return o;
    const at = i => this.tb[((this.th - this.tn + i) % TS + TS) % TS];
    if (T < at(0).t) return o;
    let a = 0, c = this.tn - 1;
    if (T >= at(c).t) a = c;
    else while (c - a > 1) { const m = (a + c) >> 1; if (at(m).t <= T) a = m; else c = m; }
    const A = at(a), B = at(c), dt = B.t - A.t, t = dt > 0 && dt < 8 ? clamp((T - A.t) / dt, 0, 1) : 0;
    for (let i = 0; i < A.n; i++) {
      const p = A.p[i], j = B.p.indexOf(p); let g = this.ghost.get(p.id);
      if (!g) this.ghost.set(p.id, g = { id: p.id, kind: p.kind, big: p.big, liv: p.liv, call: p.call, af: p.af, gz: p.gz, R: p.R });
      const x = i * TN, y = j * TN, L = q => j < 0 ? A.d[x + q] : A.d[x + q] + (B.d[y + q] - A.d[x + q]) * t;
      g.x = L(0); g.y = L(1); g.z = L(2); g.hdg = j < 0 ? A.d[x + 3] : A.d[x + 3] + wrapPi(B.d[y + 3] - A.d[x + 3]) * t;
      g.pitch = L(4); g.roll = L(5); g.v = L(6); g.gear = L(7); g.flap = L(8); g.eng = L(9);
      g.st = SN[A.d[x + 10]] || 'taxi'; g.gnd = !!A.d[x + 11]; g.lights = !!A.d[x + 12]; g.rev = L(13); g.spoil = L(14); g.t = L(15); g.stand = A.d[x + 16] < 0 ? null : { k: A.d[x + 16] };
      const q = g.af.ll(g.x, g.y); g.lat = q[0]; g.lon = q[1]; g.alt = g.z; o.p.push(g);
    } return o;
  }
  mark(t, text) { this.ev.push({ t, text }); if (this.ev.length > 200) this.ev.shift(); }
  at(i) { return ((this.head - this.n + i) % MAX + MAX) % MAX * N; } get t0() { return this.n ? this.b[this.at(0)] : 0; } get t1() { return this.n ? this.b[this.at(this.n - 1)] : 0; } get dur() { return this.t1 - this.t0; }
  start() { if (this.n < 20) return false; this.on = true; this.pos = Math.max(0, this.dur - 60); this.play = true; this.rate = 1; return true; } stop() { this.on = false; }
  step(dt) { if (!this.play) return; this.pos = clamp(this.pos + dt * this.rate, 0, this.dur); if (this.pos >= this.dur) this.play = false; } seek(p) { this.pos = clamp(p, 0, this.dur); }
  /** Estado interpolado no instante atual. */
  get(o = {}) { const T = this.t0 + this.pos; let a = 0, c = this.n - 1; while (c - a > 1) { const m = (a + c) >> 1; if (this.b[this.at(m)] <= T) a = m; else c = m; } const A = this.at(a), B = this.at(c), b = this.b, dt = b[B] - b[A], t = dt > 0 && dt < 5 ? clamp((T - b[A]) / dt, 0, 1) : 0, L = j => b[A + j] + (b[B + j] - b[A + j]) * t; const s = b[A + 4] * b[B + 4] + b[A + 5] * b[B + 5] + b[A + 6] * b[B + 6] + b[A + 7] * b[B + 7] < 0 ? -1 : 1; o.time = T; o.lla = [L(1), b[A + 2] + wrapPi(b[B + 2] - b[A + 2]) * t, L(3)]; o.q = qNorm([4, 5, 6, 7].map(j => b[A + j] + (b[B + j] * s - b[A + j]) * t)); const K = ['cas', 'gs', 'elev', 'ail', 'rud', 'flap', 'spoil', 'rollSp', 'gear', 'rev']; K.forEach((k, i) => { o[k] = L(8 + i); }); o.comp = [L(18), L(19), L(20)]; o.rot = [L(21), L(22), L(23)]; o.steer = L(24); o.n1 = [L(25), L(26)]; o.fan = [L(27), L(28)]; o.door = L(29); o.cargo = L(30); o.ms = L(31); o.flex = L(32); o.bits = b[(T >= b[B] ? B : A) + 33]; o.agl = L(34); o.vs = L(35); return o; }
}
