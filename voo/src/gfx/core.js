// Referencial flutuante, uniformes partilhados, perspetiva aérea e agendador de tarefas.
import * as THREE from 'three';
import { llaToEcef, nedBasis, gcDist } from '../core/geo.js';
export { THREE };
export const U = { uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color(1, 1, 1) }, uHor: { value: new THREE.Color(.6, .7, .85) }, uHorS: { value: new THREE.Color(.9, .85, .75) }, uZen: { value: new THREE.Color(.1, .25, .6) }, uAlt: { value: 0 }, uHaze: { value: 1e-4 }, uTime: { value: 0 }, uNight: { value: 0 }, uWet: { value: 0 }, uSnow: { value: 0 }, uCov: { value: 0 }, uWOff: { value: new THREE.Vector2() }, uWind: { value: new THREE.Vector2(3, 1) }, uDetail: { value: null }, uWater: { value: 1 }, uFogIn: { value: 0 }, uLamp: { value: 0 }, uHz: { value: 1300 }, uInvE: { value: 1 }, uPx: { value: 1 } };
const FOGF = `
uniform vec3 uSun,uHor,uHorS; uniform float uAlt,uHaze,uFogIn,uHz; varying vec3 vWp;
vec3 aerial(vec3 c){ vec3 d=vWp-cameraPosition; float L=length(d); vec3 v=d/max(L,1e-3); float h0=uAlt+cameraPosition.y, h1=max(0.,uAlt+vWp.y+dot(vWp.xz,vWp.xz)/12742000.); float dh=h1-h0;
 float a=abs(dh)<1.?exp(-h0/uHz):(exp(-h0/uHz)-exp(-h1/uHz))*uHz/dh; float b=abs(dh)<1.?exp(-h0/8000.):(exp(-h0/8000.)-exp(-h1/8000.))*8000./dh;
 vec3 T=exp(-(uHaze*a+vec3(5.8,13.5,28.)*1e-6*.75*b)*L-uFogIn*L); float g=pow(max(dot(v,uSun),0.),5.); vec3 S=mix(uHor,uHorS,g*.8)*.92; return c*T+S*(1.-T); }
`;
/** Aplica perspetiva aérea e uniformes comuns a qualquer material do Three.js. */
export function patch(m, o = {}) {
  m.fog = false; m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, o.uniforms || {}); s.vertexShader = 'varying vec3 vWp;\n' + (o.vpars || '') + '\n' + s.vertexShader.replace('#include <fog_vertex>', '').replace('#include <project_vertex>', `#include <project_vertex>\n vec4 wfsW=vec4(transformed,1.);\n#ifdef USE_INSTANCING\n wfsW=instanceMatrix*wfsW;\n#endif\n wfsW=modelMatrix*wfsW; vWp=wfsW.xyz;\n${o.vert || ''}`);
    if (o.vbegin) s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + o.vbegin);
    s.fragmentShader = FOGF + (o.pars || '') + '\n' + s.fragmentShader.replace('#include <map_fragment>', (o.map || '#include <map_fragment>') + '\n' + (o.color || '')).replace('#include <opaque_fragment>', `${o.out || ''}\n#include <opaque_fragment>\n${o.final || ''}\n gl_FragColor.rgb=aerial(gl_FragColor.rgb);`).replace('#include <fog_fragment>', ''); if (o.normal) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + o.normal); if (o.rough) s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + o.rough); if (o.emis) s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + o.emis);
  }; m.customProgramCacheKey = () => (o.key || 'p') ; return m;
}
export const AERIAL = FOGF;
/** Referencial: cena = Este (x), Cima (y), Sul (z) em torno de uma âncora próxima da câmara. */
export class Frame {
  constructor() { this.a = [0, 0, 0]; this.lla = [0, 0, 0]; this.m = new Float64Array(9); this.nodes = new Set(); this.q = new THREE.Quaternion(); this.shift = new THREE.Vector3(); this.M = new THREE.Matrix4(); this.ready = false; this.off = [0, 0]; }
  setAnchor(lat, lon) { const old = this.ready ? [...this.a] : null; this.lla = [lat, lon, 0]; llaToEcef(lat, lon, 0, this.a); const b = nedBasis(lat, lon), m = this.m; for (let i = 0; i < 3; i++) { m[i] = b[3 + i]; m[3 + i] = -b[6 + i]; m[6 + i] = -b[i]; } if (old) { const s = this.toScene(old, new THREE.Vector3()); this.shift.copy(s); this.off[0] -= s.x; this.off[1] -= s.z; } this.ready = true; this.M.set(m[0], m[1], m[2], 0, m[3], m[4], m[5], 0, m[6], m[7], m[8], 0, 0, 0, 0, 1); this.q.setFromRotationMatrix(this.M); for (const o of this.nodes) this.place(o); }
  toScene(e, o) { const x = e[0] - this.a[0], y = e[1] - this.a[1], z = e[2] - this.a[2], m = this.m; return o.set(m[0] * x + m[1] * y + m[2] * z, m[3] * x + m[4] * y + m[5] * z, m[6] * x + m[7] * y + m[8] * z); }
  dir(v, o) { const m = this.m; return o.set(m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]); }
  llaScene(lat, lon, h, o = new THREE.Vector3()) { return this.toScene(llaToEcef(lat, lon, h, tmp), o); }
  /** Regista um objeto ancorado a um ponto geográfico, com eixos locais Este/Cima/Sul. */
  add(o, lat, lon, h = 0) { const b = nedBasis(lat, lon), M = new THREE.Matrix4().set(b[3], -b[6], -b[0], 0, b[4], -b[7], -b[1], 0, b[5], -b[8], -b[2], 0, 0, 0, 0, 1); o.userData.geo = { e: llaToEcef(lat, lon, h), q: new THREE.Quaternion().setFromRotationMatrix(M) }; this.nodes.add(o); this.place(o); return o; }
  remove(o) { this.nodes.delete(o); } place(o) { const g = o.userData.geo; this.toScene(g.e, o.position); o.quaternion.copy(this.q).multiply(g.q); o.updateMatrix(); o.updateMatrixWorld(true); }
}
const tmp = [0, 0, 0];
/** Conversor geográfico -> coordenadas locais de um nó. */
export class Local { constructor(lat, lon, h = 0) { this.e = llaToEcef(lat, lon, h); const b = nedBasis(lat, lon); this.b = b; this.t = [0, 0, 0]; } to(lat, lon, h, o = [0, 0, 0]) { const p = llaToEcef(lat, lon, h, this.t), e = this.e, b = this.b, x = p[0] - e[0], y = p[1] - e[1], z = p[2] - e[2]; o[0] = b[3] * x + b[4] * y + b[5] * z; o[1] = -(b[6] * x + b[7] * y + b[8] * z); o[2] = -(b[0] * x + b[1] * y + b[2] * z); return o; } }
/** Tarefas em fatias (geradores) com orçamento por frame. */
export class Jobs { constructor() { this.q = []; } add(gen, pr = 0) { const j = { gen, pr, cancel: false }; this.q.push(j); this.q.sort((a, b) => a.pr - b.pr); return j; } run(ms) { const t = performance.now(); while (this.q.length && performance.now() - t < ms) { const j = this.q[0]; if (j.cancel) { this.q.shift(); continue; } let r; try { r = j.gen.next(); } catch (e) { this.q.shift(); this.onError?.(e); continue; } if (r.done) this.q.splice(this.q.indexOf(j), 1); } } clear() { this.q.length = 0; } }
export function disposeTree(o) { o.traverse(c => { c.geometry?.dispose(); const m = c.material; if (m) for (const x of Array.isArray(m) ? m : [m]) { if (x.userData.shared) continue; for (const k in x) if (x[k]?.isTexture && !x[k].userData.shared) x[k].dispose(); x.dispose(); } }); }
export function canvasTex(w, h, draw, o = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (o.srgb !== false) t.colorSpace = THREE.SRGBColorSpace; if (o.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = o.aniso || 4; return t; }
/** Junta geometrias indexadas ou não (posição, normal, uv, cor). */
export function merge(gs) {
  let n = 0, ni = 0; const hasC = gs.some(g => g.attributes.color), hasU = gs.some(g => g.attributes.uv); for (const g of gs) { n += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; } const P = new Float32Array(n * 3), N = new Float32Array(n * 3), Uv = hasU && new Float32Array(n * 2), C = hasC && new Float32Array(n * 3).fill(1), I = n > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let o = 0, k = 0;
  for (const g of gs) { const a = g.attributes, c = a.position.count; P.set(a.position.array.subarray(0, c * 3), o * 3); if (a.normal) N.set(a.normal.array.subarray(0, c * 3), o * 3); if (Uv && a.uv) Uv.set(a.uv.array.subarray(0, c * 2), o * 2); if (C && a.color) C.set(a.color.array.subarray(0, c * 3), o * 3); if (g.index) for (let i = 0; i < g.index.count; i++) I[k++] = g.index.array[i] + o; else for (let i = 0; i < c; i++) I[k++] = i + o; o += c; }
  const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.BufferAttribute(P, 3)); r.setAttribute('normal', new THREE.BufferAttribute(N, 3)); if (Uv) r.setAttribute('uv', new THREE.BufferAttribute(Uv, 2)); if (C) r.setAttribute('color', new THREE.BufferAttribute(C, 3)); r.setIndex(new THREE.BufferAttribute(I, 1)); return r;
}
export function tint(g, c) { const k = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; }
export { gcDist };
