// Carregamento com limite de tempo, novas tentativas, progresso real e registo de recursos em falta.
export class Loader {
  constructor() { this.n = 0; this.ok = 0; this.bytes = 0; this.miss = new Map(); this.active = 0; this.wait = []; this.mobile = globalThis.matchMedia?.('(pointer:coarse)')?.matches || (globalThis.navigator?.maxTouchPoints||0)>1; this.max = this.mobile ? 2 : 8; this.packLimit = this.mobile ? 2 : 10; this.packBudget = (this.mobile ? 16 : 96) * 1024 * 1024; this.packBytes = 0; this.onfail = null; this.ix = null; this.pk = new Map(); this.pending = new Map(); }
  slot() { if (this.active < this.max) { this.active++; return Promise.resolve(); } return new Promise(r => this.wait.push(r)); } free() { const w = this.wait.shift(); if (w) w(); else this.active--; }
  /** Edição empacotada: índice dos mosaicos agrupados em data/q/N.bin (ver tools/pack.mjs). */
  async packs(url) { this.ix = new Map(Object.entries(await this.json(url, { timeout: 45000 }))); }
  pack(n) {
    if (this.pk.has(n)) {
      const buf = this.pk.get(n);
      this.pk.delete(n); this.pk.set(n, buf);
      return Promise.resolve(buf);
    }
    if (this.pending.has(n)) return this.pending.get(n);
    const task = this.raw(`data/q/${n}.bin`, { timeout: 60000 }).then(buf => {
      // Respeita também o tamanho em bytes; alguns pacotes são muito maiores do que outros.
      if (buf.byteLength <= this.packBudget) {
        this.pk.set(n, buf); this.packBytes += buf.byteLength;
        while (this.pk.size > this.packLimit || this.packBytes > this.packBudget) this.dropPack(this.pk.keys().next().value);
      }
      return buf;
    }).finally(() => this.pending.delete(n));
    this.pending.set(n, task);
    return task;
  }
  trim() { if(this.mobile)for(const n of [...this.pk.keys()])this.dropPack(n); }
  dropPack(n) { const b = this.pk.get(n); if (b) { this.packBytes -= b.byteLength; this.pk.delete(n); } }
  async get(url, o) { const e = this.ix && url.startsWith('data/') && this.ix.get(url.slice(5)); if (!e) return this.raw(url, o); if(!Array.isArray(e)||e.length<3||!Number.isSafeInteger(e[1])||!Number.isSafeInteger(e[2])||e[1]<0||e[2]<=0)throw new Error('Índice de recurso inválido: '+url); const b = await this.pack(e[0]); if(e[1]+e[2]>b.byteLength){this.dropPack(e[0]);throw new Error('Pacote incompleto: '+url);} return b.slice(e[1], e[1] + e[2]); }
  /** Devolve ArrayBuffer. Erros 404 não são repetidos. */
  async raw(url, o = {}) {
    this.n++; await this.slot(); try {
      let last; for (let i = 0; i < Math.max(1,Math.min(5,o.tries || 3)); i++) { const c = new AbortController(), t = setTimeout(() => c.abort(), o.timeout || 20000); try { const r = await fetch(url, { signal: c.signal }); if (r.status === 404) { const e = new Error(`Recurso inexistente: ${url}`); e.final = true; throw e; } if (!r.ok) throw new Error(`Erro ${r.status} em ${url}`); const b = await r.arrayBuffer(); this.ok++; this.bytes += b.byteLength; this.miss.delete(url); return b; } catch (e) { last = e.name === 'AbortError' ? new Error(`Tempo esgotado: ${url}`) : e; if (e.final) break; await new Promise(r => setTimeout(r, 350 * 2 ** i)); } finally { clearTimeout(t); } }
      this.miss.set(url, last.message); try{this.onfail?.(url,last)}catch{} throw last;
    } finally { this.free(); }
  }
  async json(url, o) { return JSON.parse(new TextDecoder().decode(await this.get(url, o))); }
}
