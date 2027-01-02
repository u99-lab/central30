// Câmaras: todas calculadas a partir do estado físico, sem inversões e sem alterar a simulação.
import { THREE } from '../gfx/core.js'; import { P } from '../aircraft/build.js'; import { clamp, lerp, wrapPi, gcDist, KT } from '../core/geo.js'; import { geoQ, bodyQ } from '../gfx/fleet.js?v=425'; import { VIS } from '../aircraft/kinds.js';
export const CAMS = [['cockpit', 'Cockpit'], ['persegue', 'Perseguição'], ['livre', 'Exterior livre'], ['asaE', 'Asa esquerda'], ['asaD', 'Asa direita'], ['janela', 'Janela do passageiro'], ['cabina', 'Passear na cabina'], ['motor', 'Motor'], ['trem', 'Trem de aterragem'], ['torre', 'Torre de controlo'], ['pista', 'Passagem junto à pista'], ['cine', 'Cinematográfica']];
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Ea = new THREE.Euler(), M = new THREE.Matrix4(), UP = V(0, 1, 0);
export class Cameras {
  constructor(set) { this.set = set; this.id = 'persegue'; this.yaw = 0; this.pitch = 0; this.zoom = 1; this.pos = V(); this.q = new THREE.Quaternion(); this.fov = 60; this.h = 0; this.walk = null; this.cut = true; this.t = 0; this.look = { x: 0, y: 0 }; this.sh = V(); this.spot = null; this.cq = new THREE.Quaternion(); this.drag = 0; this.pv = V(); }
  list(big) { return CAMS.filter(([k]) => big || !['janela', 'cabina'].includes(k)); }
  go(id, big) { if (!this.list(big).some(c => c[0] === id)) return false; this.back = this.drag = 0; this.h0 = undefined; this.id = id; this.yaw = this.pitch = 0; this.zoom = 1; this.cut = true; this.spot = null; this.watchYaw = this.watchPitch = this.watchFov = undefined; this.ct = 0; this.dragging = false; this.ck = undefined; this.cs = null; return true; }
  next(big, d = 1) { const L = this.list(big), i = L.findIndex(c => c[0] === this.id); this.go(L[(i + d + L.length) % L.length][0], big); return this.id; }
  center() { this.back = this.drag = 0; this.yaw = this.pitch = 0; this.zoom = 1; }
  get name() { return CAMS.find(c => c[0] === this.id)?.[1]; } get inside() { return this.id === 'cockpit' || this.id === 'janela' || this.id === 'cabina'; }
  /** Arrastar "agarra" a imagem: igual em todas as câmaras, sem eixos invertidos. */
  rotate(dx, dy) { const k = .0042 * (this.fov / 60), inn = this.inside || ['asaE', 'asaD', 'motor', 'trem', 'torre', 'pista'].includes(this.id); this.yaw += dx * k * (inn ? 1 : -1); this.pitch = clamp(this.pitch + dy * k, -1.45, 1.45); this.back = 0; this.drag = 1; if (this.id === 'cockpit') this.yaw = clamp(this.yaw, -2.6, 2.6); }
  wheel(d) { this.zoom = clamp(this.zoom * Math.exp(d * .0011), .25, 8); }
  /** A: {lla,N,cg,v:[n,e,d],hdg,pitch,roll,agl,gnd,gs,sig,nz}, F: Frame, dt; env:{big,eye,yaw,pit,cabin,tower(af)->{lat,lon,alt},hgt(lat,lon),shake,ground} */
  update(A, F, dt, env) {
    this.t += dt; this.ct = (this.ct || 0) + dt; const big = env.big, L = A.lla, q = this.aq ||= new THREE.Quaternion(), p = this.ap ||= V(); bodyQ(F, L[0], L[1], A.N, q); F.llaScene(L[0], L[1], L[2], p); const org = this.org ||= V(); org.copy(P(-A.cg, 0, 0)).applyQuaternion(q).add(p); this.mq = q; const K = env.vis || VIS[big ? 'a320' : 'c172'], S = K.S, id = this.id, geo = this.gq ||= new THREE.Quaternion(); geoQ(F, L[0], L[1], geo); let near = .4, fov = 60; const sh = this.sh; if (env.shake) { const a = clamp(A.sig * .0035 * clamp(A.gs / 60, 0, 1) + (A.gnd ? clamp(A.gs / 80, 0, 1) * .0035 : 0) + (A.burn || 0) * .003, 0, .03) * env.shake, w = (f, k) => Math.sin(this.t * f + k) + Math.sin(this.t * f * 1.73 + k * 2.1); sh.set(w(31, 1) * a, w(37, 2) * a * 1.3, w(29, 4) * a * .5); } else sh.set(0, 0, 0);
    const rel = (x, y, z, yaw, pit, yaw0 = 0, pit0 = 0) => { this.pos.set(x, y, z).add(sh).applyQuaternion(q).add(org); this.q.setFromEuler(Ea.set(clamp(pit0 + pit, -1.5, 1.5), yaw0 + yaw, 0, 'YXZ')).premultiply(q); };
    if (id === 'cockpit') { const g = clamp((A.nz - 1) * .012, -.02, .03); rel(env.eye.x + clamp(this.yaw * -.09, -.16, .16), env.eye.y - g, env.eye.z, this.yaw, this.pitch, env.yaw || 0, env.pit || 0); fov = clamp(this.set.fov * this.zoom, 18, 95); near = .03; }
    else if (id === 'janela') { rel(env.seat.x, env.seat.y, env.seat.z, this.yaw, this.pitch, Math.PI / 2 * (env.seat.x < 0 ? 1 : -1), -.08); fov = clamp(62 * this.zoom, 18, 90); }
    else if (id === 'cabina') { const w = this.walk ||= (env.walk0 || V(0, 1.05, -8)).clone(); rel(w.x, w.y, w.z, this.yaw, this.pitch, Math.PI, -.05); fov = clamp(70 * this.zoom, 22, 92); }
    else if (id === 'asaE' || id === 'asaD') { const s = id === 'asaE' ? -1 : 1, q = K.asa; rel(s * q[0], q[1], q[2], this.yaw, this.pitch, s * q[3], q[4]); fov = clamp(62 * this.zoom, 18, 95); }
    else if (id === 'motor') { rel(K.motor[0], K.motor[1], K.motor[2], this.yaw, this.pitch, K.motor[3], K.motor[4]); fov = clamp(58 * this.zoom, 18, 95); }
    else if (id === 'trem') { rel(K.trem[0], K.trem[1], K.trem[2], this.yaw, this.pitch, Math.PI + K.trem[3], K.trem[4]); fov = clamp(70 * this.zoom, 18, 95); }
    else if (id === 'torre' || id === 'pista') {
      // A posição de observação é fixa até mudar de câmara. Não alterna de lado ao afastar-se.
      const s = this.spot ||= (id === 'torre' ? env.tower() : env.runwaySpot?.() || this.mkSpot(A, env));
      if (!s) { this.go('persegue', big); return this.update(A, F, dt, env); }
      F.llaScene(s.lat, s.lon, s.alt, this.pos);
      // Panorâmica e inclinação suavizadas no referencial geográfico do próprio observador.
      // Evita a singularidade do lookAt quando o avião passa quase por cima da câmara.
      const base = this.watchBase ||= new THREE.Quaternion(), inv = this.watchInv ||= new THREE.Quaternion();
      geoQ(F, s.lat, s.lon, base); inv.copy(base).invert();
      const d = this.pv.copy(org).sub(this.pos).applyQuaternion(inv), D = Math.max(1, d.length()), H = Math.hypot(d.x, d.z);
      const yaw = H > Math.max(2, D * .045) ? Math.atan2(-d.x, -d.z) : (this.watchYaw ?? 0);
      const pit = clamp(Math.atan2(d.y, H), -1.53, 1.53);
      const aimFov = clamp(2 * Math.atan((big ? 34 * Math.max(.8, S) : 11) * (id === 'torre' ? 1.3 : 1.7) / D) * 57.3 * this.zoom, 1.8, 70);
      if (this.cut || !Number.isFinite(this.watchYaw)) { this.watchYaw = yaw; this.watchPitch = pit; this.watchFov = aimFov; }
      else { const step = Math.min(Math.max(dt, 0), .1), rate = lerp(2.0, .38, clamp(D / 12000, 0, 1)), blend = 1 - Math.exp(-step * lerp(7, 2.5, clamp(D / 12000, 0, 1)));
        this.watchYaw = wrapPi(this.watchYaw + clamp(wrapPi(yaw - this.watchYaw) * blend, -rate * step, rate * step));
        this.watchPitch += clamp((pit - this.watchPitch) * blend, -rate * step, rate * step);
        this.watchFov += (aimFov - this.watchFov) * (1 - Math.exp(-step * 4));
      }
      this.q.setFromEuler(Ea.set(clamp(this.watchPitch + this.pitch, -1.55, 1.55), this.watchYaw + this.yaw, 0, 'YXZ')).premultiply(base);
      fov = this.watchFov; near = .7;
    } else {
      const spd = Math.hypot(A.v[0], A.v[1]), trk = spd > 3 && !A.gnd ? Math.atan2(A.v[1], A.v[0]) : A.hdg; const tg = id === 'persegue' ? A.hdg + clamp(wrapPi(trk - A.hdg), -.3, .3) * .4 : A.hdg; if (this.cut || !Number.isFinite(this.h)) { this.h = tg; this.gam = 0; } else this.h += wrapPi(tg - this.h) * (1 - Math.exp(-dt * 2.2)); const gam = spd > 8 ? Math.atan2(-A.v[2], spd) : 0; this.gam = (this.gam || 0) + (gam - (this.gam || 0)) * (1 - Math.exp(-dt * 1.5));
      if (id === 'persegue' && !this.dragging && this.drag > 0 && this.set.camSmooth) { this.drag -= dt * .25; if (this.drag <= 0) { this.back = 1; } } if (this.back > 0 && !this.dragging) { const decay = Math.exp(-dt * 1.5); this.yaw *= decay; this.pitch *= decay; if (Math.abs(this.yaw) + Math.abs(this.pitch) < .01) this.back = 0; }
      let yaw = this.h + this.yaw, el = clamp((id === 'cine' ? .16 : .2) - this.gam * .55 + this.pitch, -1.35, 1.5), D = 46 * S * this.zoom + (id === 'persegue' ? A.gs * .035 : 0); if (id === 'livre') { yaw = this.yaw + .6 + (this.h0 ??= this.h); el = clamp(.18 + this.pitch, -1.35, 1.5); D = 52 * S * this.zoom; } else this.h0 = undefined;
      if (id === 'cine') { const k = Math.floor(this.ct / 11), u = (this.ct % 11) / 11; if (k !== this.ck) { this.ck = k; this.cs = [[.5, .1, 1.1, 34], [2.6, .05, .8, 28], [-1.9, .32, 1.5, 40], [3.5, .5, 1.9, 30], [-.7, -.02, .7, 45], [1.6, .12, 2.6, 22]][k % 6]; } const c = this.cs; yaw = this.h + c[0] + (u - .5) * .5 + this.yaw; el = clamp(c[1] + (u - .5) * .08 + this.pitch, -1.2, 1.4); D = 40 * S * c[2] * this.zoom; fov = c[3]; } else fov = 55;
      const aspect=clamp((globalThis.innerWidth||1280)/Math.max(1,globalThis.innerHeight||720),.7,1.4); D=Math.max(D,32*S,24*S/Math.tan(fov*Math.PI/360)/aspect); const f = V(-Math.sin(yaw) * Math.cos(el), Math.sin(el), Math.cos(yaw) * Math.cos(el)).multiplyScalar(D).applyQuaternion(geo), lift = K.lift; const up = this.uu ||= V(); up.set(0, 1, 0).applyQuaternion(geo); this.pos.copy(p).add(f).addScaledVector(up, lift); const tgt = this.pv.copy(p).addScaledVector(up, lift); const g = env.ground(this.pos); if (g != null) { const d = this.pos.clone().sub(p).dot(up) + L[2], m = g + (big ? 1.6 : .7); if (d < m) this.pos.addScaledVector(up, m - d); } M.lookAt(this.pos, tgt, up); this.q.setFromRotationMatrix(M); near = big ? 1 : .4;
    }
    this.fov = fov; this.near = near; this.cut = false; return this;
  }
  mkSpot(A, env) { const L = A.lla, s = Math.max(A.gs, 8), big = env.big, d = clamp(s * 6, big ? 160 : 60, big ? 900 : 380), t = Math.atan2(A.v[1], A.v[0] || 1e-6), h = A.gs > 2 ? t : A.hdg, sd = (big ? 90 : 38), lat = L[0] + (Math.cos(h) * d - Math.sin(h) * sd) / 6362000, lon = L[1] + (Math.sin(h) * d + Math.cos(h) * sd) / (6378000 * Math.cos(L[0])), g = env.hgt(lat, lon) ?? 0; return { lat, lon, alt: g + (big ? 5 : 3) }; }
}
const gq2 = new THREE.Quaternion(); function geoUp(F, s, o) { geoQ(F, s.lat, s.lon, gq2); return o.set(0, 1, 0).applyQuaternion(gq2); }
