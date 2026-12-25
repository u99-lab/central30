// Definições, perfil de carreira e voo guardado. Funciona mesmo quando o armazenamento do navegador está bloqueado.
const mem = {}; let okLS = true; try { localStorage.setItem('wfs.t', '1'); localStorage.removeItem('wfs.t'); } catch { okLS = false; }
export const persistent = okLS; export function load(k, d) { try { const v = okLS ? localStorage.getItem('wfs.' + k) : mem[k]; return v ? JSON.parse(v) : d; } catch { return d; } }
export function save(k, v) { const s = JSON.stringify(v); try { if (okLS) localStorage.setItem('wfs.' + k, s); else mem[k] = s; return true; } catch { mem[k] = s; return false; } }
export const DEF = {
  v: 2, quality: 'auto', gx: {}, dynRes: false, fps: 30, vol: .8, vEng: .9, vAmb: .8, vWarn: .9, vVoice: 1, mute: false, voices: true, subs: true, atc: true, density: .5, realism: 1, invY: false, sensP: 1, sensR: 1, sensY: 1, dead: .08, expo: .35, touchUI: 'auto', joySize: 1, joySide: 'esq', hudOp: .92, units: 'aviacao', fov: 68, insCk: false, shake: 1, tilt: false, online: true, keys: {}, pad: null, failOn: false, failRate: 1, damage: true, livery: 0, autoQNH: true, camSmooth: 1
};
export function settings() { const o = load('def', {}), s = { ...DEF, ...o, v: 2 }; if (o.quality !== undefined && !(o.v >= 2) && o.fps === 60) s.fps = 30; /* 30 imagens por segundo passou a ser o normal */ for (const k in DEF) if (typeof s[k] !== typeof DEF[k] && DEF[k] !== null) s[k] = DEF[k]; return s; }
