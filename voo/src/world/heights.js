// Relevo: mosaicos Mercator 257x257 (PNG 16 bit) com cache limitada. Funciona no navegador e em Node.
import { R2D, clamp } from '../core/geo.js';
export const merX = (lon, n) => (lon / (2 * Math.PI) + 0.5) * n;
export const merY = (lat, n) => (0.5 - Math.asinh(Math.tan(clamp(lat, -1.4844, 1.4844))) / (2 * Math.PI)) * n;
export const invX = (x, n) => (x / n - 0.5) * 2 * Math.PI;
export const invY = (y, n) => Math.atan(Math.sinh(Math.PI * (1 - 2 * y / n)));
/** Descodificador PNG mínimo (sem canvas, para não sofrer alterações de cor/privacidade do navegador). */
export async function decodePng(buf) {
  const b = new Uint8Array(buf), dv = new DataView(b.buffer, b.byteOffset, b.byteLength); if (dv.getUint32(0) !== 0x89504e47) throw new Error('PNG inválido'); let p = 8, W = 0, Hh = 0, bits = 8, ct = 0; const parts = [];
  while (p < b.length) { const n = dv.getUint32(p), t = dv.getUint32(p + 4); if (t === 0x49484452) { W = dv.getUint32(p + 8); Hh = dv.getUint32(p + 12); bits = b[p + 16]; ct = b[p + 17]; } else if (t === 0x49444154) parts.push(b.subarray(p + 8, p + 8 + n)); else if (t === 0x49454e44) break; p += 12 + n; }
  const raw = new Uint8Array(await new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()); const ch = ct === 2 ? 3 : ct === 6 ? 4 : 1, bpp = ch * bits / 8, st = W * bpp, out = new Uint8Array(st * Hh);
  for (let y = 0; y < Hh; y++) { const f = raw[y * (st + 1)], s = y * (st + 1) + 1, o = y * st; for (let x = 0; x < st; x++) { const a = x >= bpp ? out[o + x - bpp] : 0, u = y ? out[o + x - st] : 0, c = x >= bpp && y ? out[o + x - st - bpp] : 0; let v = raw[s + x]; if (f === 1) v += a; else if (f === 2) v += u; else if (f === 3) v += (a + u) >> 1; else if (f === 4) { const q = a + u - c, A = Math.abs(q - a), B = Math.abs(q - u), C = Math.abs(q - c); v += A <= B && A <= C ? a : B <= C ? u : c; } out[o + x] = v; } }
  return { W, H: Hh, ch, bits, data: out };
}
export class Heights {
  /** get(path) -> Promise<ArrayBuffer> ; index: {z: ['x_y']} */
  constructor(get, index, max = 420) { this.get = get; this.idx = {}; for (const z in index) this.idx[z] = new Set(index[z]); this.zs = [12, 10, 7, 5, 3]; this.t = new Map(); this.pend = new Map(); this.fail = new Map(); this.max = max; this.online = null; this.version = 0; this.last = null; this.cg = null; }
  /** Ajuste do relevo grosseiro (níveis 3 a 7) à altitude oficial dos aeroportos. rows: linhas da base; corr: {icao: [d3, d5, d7]} em metros, calculado por tools/altitudes.mjs. */
  setCorr(rows, corr) { const g = this.cg = new Map(); for (const r of rows) { const d = corr[r[0]] || [0, 0, 0]; const o = { rw: r[10], la: r[5] / R2D, lo: r[6] / R2D, c: Math.cos(r[5] / R2D), d }; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const w = Math.ceil(.4 / Math.max(.2, o.c)); if (Math.abs(j) > w) continue; const k = (Math.floor(r[5]) + i) * 400 + ((Math.floor(r[6]) + j + 540) % 360); if (!g.has(k)) g.set(k, []); g.get(k).push(o); } } }
  /** Altura corrigida: exata em cada aeroporto e sem efeito a mais de 24 km; o mar mantém-se ao nível zero. */
  adj(lat, lon, z, h) {
    if (z >= 10 || !this.cg) return h; const L = this.cg.get(Math.floor(lat * R2D) * 400 + ((Math.floor(lon * R2D) + 540) % 360)); if (!L) return h; const R = 24000, i = z >> 1; let W = 0, S = 0, m = 0, n = 0, N = null;
    for (const o of L) { let dl = lon - o.lo; if (dl > Math.PI) dl -= 2 * Math.PI; else if (dl < -Math.PI) dl += 2 * Math.PI; const x = dl * o.c * 6371000, y = (lat - o.la) * 6371000, q = x * x + y * y; if (q >= R * R) continue; const r = Math.sqrt(q) + 1; if (r < 9000) (N ||= []).push(o); const k = Math.max(0, (R - r) / (R * r)), w = k * k, u = Math.max(0, Math.min(1, (R - r) / (R - 3000))); W += w; const v = o.d[i - 1] ?? 0; S += w * v; if (v > 40 && r < 5000) { const e = Math.min(1, (5000 - r) / 3500); n = Math.max(n, e * e * (3 - 2 * e)); } /* ilhas pequenas que o relevo grosseiro não conhece */ m = Math.max(m, u * u * (3 - 2 * u)); }
    if (!W || h <= .01 && !n) return h;  const c = S / W * m; const e = c < 0 ? Math.max(Math.min(h, .5), h + c) : h + c * Math.max(n, Math.min(1, Math.max(0, h) / 8)); return N && e > .01 ? this.clear(lat, lon, e, N) : e;
  }
  /** Superfície livre de obstáculos (2 % a partir de 60 m da cabeceira, 15 % para os lados): o relevo grosseiro não pode invadir as aproximações nem cair a pique junto à pista. */
  clear(lat, lon, h, N) {
    let hi = 1e9, lo = -1e9; for (const o of N) { if (!o.rs) { const K = 6371000; o.rs = (o.rw || []).filter(r => r[5] != null && r[7] != null).map(r => { const ax = (r[6] / R2D - o.lo) * o.c * K, ay = (r[5] / R2D - o.la) * K, bx = (r[8] / R2D - o.lo) * o.c * K, by = (r[7] / R2D - o.la) * K, L = Math.hypot(bx - ax, by - ay) || 1; return { ax, ay, ux: (bx - ax) / L, uy: (by - ay) / L, L, a: r[9], b: r[10], w: Math.max(90, r[3] * 2) }; }).filter(r => Number.isFinite(r.a) && Number.isFinite(r.b) && r.L > 100); }
      let dl = lon - o.lo; if (dl > Math.PI) dl -= 2 * Math.PI; else if (dl < -Math.PI) dl += 2 * Math.PI; const X = dl * o.c * 6371000, Y = (lat - o.la) * 6371000;
      for (const r of o.rs) { const px = X - r.ax, py = Y - r.ay, t = px * r.ux + py * r.uy, s = Math.abs(px * r.uy - py * r.ux), d = t < 0 ? -t : t > r.L ? t - r.L : 0; if (d > 6000) continue; const e = r.a + (r.b - r.a) * Math.max(0, Math.min(1, t / r.L)), v = Math.max(0, s - r.w - d * .15), u = Math.max(0, d - 60); hi = Math.min(hi, e + u * .02 + v * .15); lo = Math.max(lo, e - 1 - u * .03 - v * .15); } }
    return hi < 1e8 ? Math.max(Math.min(h, hi), Math.min(lo, hi), .5 * (h > .01)) : h;
  }
  has(z, x, y) { return !!this.idx[z]?.has(x + '_' + y); }
  /** Mosaico de dados mais fino disponível (instalado) para um mosaico z/x/y. */
  best(z, x, y) { for (const q of this.zs) { if (q > z) continue; const d = z - q, X = x >> d, Y = y >> d; if (this.has(q, X, Y) || (this.online && q >= 10 && this.online.has(q, X, Y))) return [q, X, Y]; } return [3, x >> (z - 3), y >> (z - 3)]; }
  async load(z, x, y) {
    const k = z + '_' + x + '_' + y; if (this.t.has(k)) return this.t.get(k); if (this.pend.has(k)) return this.pend.get(k); const f = this.fail.get(k); if (f && f > 2) return null;
    const p = (async () => { try { const local = this.has(z, x, y), h = local ? await this.dec(await this.get(`data/t/${k}.png`)) : await this.online.fetch(z, x, y); this.t.set(k, h); h.key = k; h.z = z; h.used = performance.now(); this.version++; if (this.t.size > this.max) this.trim(); return h; } catch (e) { this.fail.set(k, (f || 0) + 1); this.onError?.(k, e); return null; } finally { this.pend.delete(k); } })(); this.pend.set(k, p); return p;
  }
  async dec(buf) { const p = await decodePng(buf), n = p.W * p.H, h = new Float32Array(n); for (let i = 0; i < n; i++) h[i] = ((p.data[2 * i] << 8) | p.data[2 * i + 1]) / 6 - 500; return h; }
  trim() { const a = [...this.t.values()].filter(h => h.z >= 7).sort((a, b) => a.used - b.used); for (let i = 0; i < a.length && this.t.size > this.max * 0.85; i++) this.t.delete(a[i].key); }
  static sample(h, u, v) { const x = clamp(u * 256, 0, 255.9999), y = clamp(v * 256, 0, 255.9999), i = x | 0, j = y | 0, a = x - i, b = y - j, k = j * 257 + i; return (h[k] * (1 - a) + h[k + 1] * a) * (1 - b) + (h[k + 257] * (1 - a) + h[k + 258] * a) * b; }
  /** Altura do terreno (m MSL) com os melhores dados carregados; null se nada carregado. */
  at(lat, lon) {
    const X = merX(lon, 4096), Y = merY(lat, 4096); const L = this.last; if (L && L.t.z === 12) { const u = X - L.x, v = Y - L.y; if (u >= 0 && u < 1 && v >= 0 && v < 1 && this.t.has(L.t.key)) { L.t.used = this.now || 0; return Heights.sample(L.t, u, v); } }
    for (const z of this.zs) { const s = 2 ** (z - 12), x = X * s, y = Y * s, xi = Math.floor(x), yi = Math.floor(y), n = 2 ** z, t = this.t.get(z + '_' + ((xi % n + n) % n) + '_' + clamp(yi, 0, n - 1)); if (t) { t.used = this.now || t.used; if (z === 12) this.last = { t, x: xi, y: yi }; return this.adj(lat, lon, z, Heights.sample(t, x - xi, clamp(y - yi, 0, 1))); } } return null;
  }
  /** Garante dados finos num raio (m) à volta de um ponto. */
  async ensure(lat, lon, r = 6000) { const jobs = [], dl = r / (6371000 * Math.cos(lat)), da = r / 6371000; for (const z of this.zs) { const n = 2 ** z, x0 = Math.floor(merX(lon - dl, n)), x1 = Math.floor(merX(lon + dl, n)), y0 = Math.floor(merY(lat + da, n)), y1 = Math.floor(merY(lat - da, n)); for (let x = x0; x <= x1; x++) for (let y = Math.max(0, y0); y <= Math.min(n - 1, y1); y++) { const X = (x % n + n) % n; if (this.has(z, X, y) || (this.online && z >= 10 && this.online.has(z, X, y))) jobs.push(this.load(z, X, y)); } } await Promise.all(jobs); }
}
/** Relevo mundial em linha (AWS Terrain Tiles, dados abertos) quando a página pode aceder à rede. */
export class OnlineTerrain {
  constructor(get) { this.get = get; this.ok = true; this.err = 0; } has(z) { return this.ok && (z === 10 || z === 12); }
  async fetch(z, x, y) { try { const p = await decodePng(await this.get(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`)); const o = new Float32Array(66049), g = (i, j) => { const k = (clamp(j, 0, 255) * 256 + clamp(i, 0, 255)) * p.ch; return p.data[k] * 256 + p.data[k + 1] + p.data[k + 2] / 256 - 32768; }; for (let j = 0; j < 257; j++) for (let i = 0; i < 257; i++) { const h = (g(i, j) + g(i - 1, j) + g(i, j - 1) + g(i - 1, j - 1)) / 4; o[j * 257 + i] = h < -5 ? 0 : h; } this.err = 0; return o; } catch (e) { if (++this.err > 3) this.ok = false; throw e; } }
}
export { R2D };
