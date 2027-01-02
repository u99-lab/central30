// Definições, perfil de carreira e voo guardado. Funciona mesmo quando o armazenamento do navegador está bloqueado.
// O consentimento pertence apenas a este simulador.
const flag='wfs.memory-v1',mem=new Map();
const permitted=()=>!globalThis.__C30_SESSION__||globalThis.__C30_SETTINGS__?.keepProgress===true;
export let persistent=false;
try{persistent=permitted()&&localStorage.getItem(flag)==='1'}catch{}
export function setMemory(on){
  if(on&&!permitted())return 'Ativa primeiro «Guardar dados» na Central e volta a abrir o jogo.';
  try{
    if(on)localStorage.setItem(flag,'1');else localStorage.removeItem(flag);
    persistent=!!on;mem.clear();return '';
  }catch{return 'O navegador bloqueou a memória.'}
}
export function load(k,d){
  try{
    const v=mem.has(k)?mem.get(k):persistent?localStorage.getItem('wfs.'+k):null;
    return v==null?d:JSON.parse(v);
  }catch{return d}
}
export function save(k,v){
  let s;
  try{s=JSON.stringify(v);if(s===undefined)return false}catch{return false}
  if(persistent&&permitted()){
    try{localStorage.setItem('wfs.'+k,s);mem.delete(k);return true}catch{}
  }
  mem.set(k,s);return false;
}
export const DEF = {
  v: 2, quality: 'auto', gx: {}, dynRes: false, fps: 30, vol: .8, vEng: .9, vAmb: .8, vWarn: .9, vVoice: 1, mute: false, voices: true, subs: true, atc: true, density: .5, realism: 1, invY: false, sensP: 1, sensR: 1, sensY: 1, dead: .08, expo: .35, touchUI: 'auto', joySize: 1, joySide: 'esq', hudOp: .92, units: 'aviacao', fov: 68, insCk: false, shake: 1, tilt: false, online: true, keys: {}, pad: null, failOn: false, failRate: 1, damage: true, livery: 0, autoQNH: true, camSmooth: 1
};
export function settings() { const raw=load('def', {}), o=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{}, s = { ...DEF, ...o, v: 2 }; if (o.quality !== undefined && !(o.v >= 2) && o.fps === 60) s.fps = 30; /* 30 imagens por segundo passou a ser o normal */ for (const k in DEF) if (typeof s[k] !== typeof DEF[k] && DEF[k] !== null || typeof DEF[k]==='number'&&!Number.isFinite(s[k])) s[k] = DEF[k]; for(const k of ['keys','gx'])if(!s[k]||typeof s[k]!=='object'||Array.isArray(s[k]))s[k]={};for(const k of ['vol','vEng','vAmb','vWarn','vVoice','density','expo'])s[k]=Math.max(0,Math.min(1,s[k]));s.dead=Math.max(0,Math.min(.9,s.dead));s.fov=Math.max(18,Math.min(95,s.fov));if(![30,60,0,45,120].includes(s.fps))s.fps=DEF.fps;return s; }
