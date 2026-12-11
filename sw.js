// Central 30 · modo offline: guarda a Central e os jogos no aparelho para dar para jogar sem internet.
// Com internet vai buscar a versão nova primeiro (e guarda-a); sem internet usa a guardada; com internet lenta usa a guardada ao fim de 15 s (3,5 s se a ligação for fraca) e avisa quando chegar a nova.
const CACHE = 'central30-v288';
// internet fraca: o que o aparelho diz (dados móveis lentos / poupança de dados) ou pedidos recentes que demoraram muito
let slowUntil = 0;
function slowNet() { try { const c = self.navigator && self.navigator.connection; if (c && (c.saveData || /2g|3g/.test(c.effectiveType || '') || (c.rtt && c.rtt > 400))) return true; } catch (_) {} return Date.now() < slowUntil; }
function markSlow() { slowUntil = Date.now() + 3 * 60 * 1000; }
<<<<<<< HEAD
const CORE = ['jogos/onze-de-elite.html', 'jogos/onze-de-elite.html?v=8', 'img/oe.jpg', 'img/t/oe.jpg', './', 'index.html', 'max/', 'max/index.html', 'max/favicon.svg', 'max/favicon-48.png', 'max/favicon-96.png', 'max/favicon-192.png', 'max/apple-touch-icon.png', 'aprender/', 'aprender/index.html', 'aprender/catalogo.js', 'aprender/kit.js', 'escola/index.html', 'escola/index.html?v=135', 'corrida/index.html', 'corrida/index.html?v=131', 'joaquim-3d/index.html', 'joaquim-3d/index.html?v=134', 'craques/index.html', 'craques/index.html?v=133', 'liga/index.html', 'liga/index.html?v=131', 'portugal/index.html', 'portugal/index.html?v=173', 'portugal/world/_paises.json', 'favicon.svg', 'favicon-48.png', 'favicon-96.png', 'favicon-192.png', 'apple-touch-icon.png', 'jogos/aa.html', 'jogos/rs.html', 'img/rs.jpg', 'jogos/pr.html', 'jogos/pr.html?v=130', 'img/pr.jpg', 'jogos/ab.html', 'jogos/ab.html?v=130', 'jogos/an.html', 'jogos/bf.html', 'jogos/bf.html?v=14', 'jogos/cb.html', 'jogos/cl.html', 'jogos/cr.html', 'jogos/fb.html', 'jogos/fb.html?v=158', 'jogos/mr.html', 'jogos/pn.html', 'jogos/pn.html?v=173', 'jogos/sl.html', 'jogos/tb.html', 'jogos/tb.html?v=168', 'jogos/ns.html', 'jogos/ns.html?v=180', 'img/ns.jpg', 'jogos/be.html', 'jogos/bb.html', 'img/bb.jpg', 'jogos/be.html?v=181', 'img/be.jpg', 'engines/r160.js', 'engines/r128.js', 'engines/r134.js', 'img/aa.jpg', 'img/ab.jpg', 'img/an.jpg', 'img/bf2.png', 'img/cb.jpg', 'img/cl.png', 'img/cm.jpg', 'img/cq.jpg', 'img/cr.png', 'img/ct.jpg', 'img/ea.jpg', 'img/fb.jpg', 'img/jc.jpg', 'img/lr.jpg', 'img/mr.png', 'img/pn.jpg', 'img/sl.jpg', 'img/tb.jpg'];
=======
const CORE = ['jogos/onze-de-elite.html', 'jogos/onze-de-elite.html?v=8', 'img/oe.jpg', 'img/t/oe.jpg', './', 'index.html', 'max/', 'max/index.html', 'max/favicon.svg', 'max/favicon-48.png', 'max/favicon-96.png', 'max/favicon-192.png', 'max/apple-touch-icon.png', 'aprender/', 'aprender/index.html', 'aprender/catalogo.js', 'aprender/kit.js', 'escola/index.html', 'escola/index.html?v=135', 'corrida/index.html', 'corrida/index.html?v=131', 'joaquim-3d/index.html', 'joaquim-3d/index.html?v=134', 'craques/index.html', 'craques/index.html?v=133', 'liga/index.html', 'liga/index.html?v=131', 'portugal/index.html', 'portugal/index.html?v=173', 'portugal/world/_paises.json', 'favicon.svg', 'favicon-48.png', 'favicon-96.png', 'favicon-192.png', 'apple-touch-icon.png', 'jogos/aa.html', 'jogos/rs.html', 'img/rs.jpg', 'jogos/pr.html', 'jogos/pr.html?v=130', 'img/pr.jpg', 'jogos/ab.html', 'jogos/ab.html?v=130', 'jogos/an.html', 'jogos/bf.html', 'jogos/bf.html?v=14', 'jogos/cb.html', 'jogos/cl.html', 'jogos/cr.html', 'jogos/fb.html', 'jogos/fb.html?v=156', 'jogos/mr.html', 'jogos/pn.html', 'jogos/pn.html?v=173', 'jogos/sl.html', 'jogos/tb.html', 'jogos/tb.html?v=168', 'jogos/ns.html', 'jogos/ns.html?v=180', 'img/ns.jpg', 'jogos/be.html', 'jogos/bb.html', 'img/bb.jpg', 'jogos/be.html?v=181', 'img/be.jpg', 'engines/r160.js', 'engines/r128.js', 'engines/r134.js', 'img/aa.jpg', 'img/ab.jpg', 'img/an.jpg', 'img/bf2.png', 'img/cb.jpg', 'img/cl.png', 'img/cm.jpg', 'img/cq.jpg', 'img/cr.png', 'img/ct.jpg', 'img/ea.jpg', 'img/fb.jpg', 'img/jc.jpg', 'img/lr.jpg', 'img/mr.png', 'img/pn.jpg', 'img/sl.jpg', 'img/tb.jpg'];
>>>>>>> 9606c86 (Fase 3 (parte 2): Neon Strikers — no Difícil o guarda-redes fecha o ângulo)
CORE.push(...["max/jogos/pe.html","max/jogos/pe.html?v=142","max/jogos/kt.html","max/jogos/kt.html?v=142","max/jogos/rn.html","max/jogos/rn.html?v=142","max/jogos/bq.html","max/jogos/bq.html?v=142","max/jogos/mg.html","max/jogos/mg.html?v=142","max/jogos/mt.html","max/jogos/mt.html?v=143","max/jogos/pl.html","max/jogos/pl.html?v=142","max/jogos/ej.html","max/jogos/ej.html?v=142","max/jogos/la.html","max/jogos/la.html?v=142","max/jogos/bw.html","max/jogos/bw.html?v=143","max/jogos/mo.html","max/jogos/mo.html?v=142","max/jogos/ah.html","max/jogos/ah.html?v=142","max/jogos/to.html","max/jogos/to.html?v=142","max/jogos/co.html","max/jogos/co.html?v=142","max/jogos/ps.html","max/jogos/ps.html?v=142","max/jogos/vp.html","max/jogos/vp.html?v=142","max/jogos/tx.html","max/jogos/tx.html?v=142","max/jogos/f5.html","max/jogos/f5.html?v=142","max/jogos/dr.html","max/jogos/dr.html?v=142","distritos/index.html","aprender/onde-fica-distrito/index.html","aprender/onde-fica-concelho/index.html","aprender/rosa-dos-ventos/index.html","aprender/escalas/index.html","aprender/coordenadas/index.html","aprender/linha-do-tempo/index.html","aprender/numeracao-romana/index.html","aprender/deuses/index.html","aprender/camadas-da-terra/index.html","aprender/rochas/index.html","aprender/escala-de-mohs/index.html","aprender/sistema-solar/index.html","aprender/fases-da-lua/index.html","aprender/calculo-rapido/index.html","aprender/numeros-inteiros/index.html","aprender/equacoes/index.html","aprender/fracoes-percentagens/index.html","aprender/angulos/index.html","aprender/classes-de-palavras/index.html","aprender/irregular-verbs/index.html","aprender/capitais-europa/index.html","aprender/capitais-mundo/index.html","aprender/bandeiras/index.html","aprender/monumentos-do-mundo/index.html","aprender/rios-e-serras/index.html","aprender/continentes-e-oceanos/index.html","aprender/reis-de-portugal/index.html","aprender/datas-de-portugal/index.html","aprender/descobrimentos/index.html","aprender/inventores/index.html","aprender/tabuada/index.html","aprender/potencias-e-raizes/index.html","aprender/numeros-primos/index.html","aprender/areas-e-perimetros/index.html","aprender/unidades-de-medida/index.html","aprender/divisibilidade/index.html","aprender/elementos-quimicos/index.html","aprender/corpo-humano/index.html","aprender/estados-da-materia/index.html","aprender/animais-vertebrados/index.html","aprender/ingles-vocabulario/index.html","aprender/frances-vocabulario/index.html","aprender/espanhol-vocabulario/index.html","aprender/antonimos/index.html","aprender/plural-das-palavras/index.html","aprender/kit.css","aprender/mapa.js","distritos/atlas.json","distritos/meta.json"]);
CORE.push(...["aprender/desafios.html"]);
CORE.push(...["jogos/sk.html","jogos/sk.html?v=12","img/sk.jpg","img/t/sk.jpg"]);
CORE.push(...["aprender/recursos-e-ambiente/index.html", "aprender/portugal-seculo-xviii/index.html"]);
self.addEventListener('install', e => {
  e.waitUntil((async()=>{const c=await caches.open(CACHE);let next=0;const work=async()=>{while(next<CORE.length){const u=CORE[next++];const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),15000);try{const req=new Request(u,{cache:'reload',signal:controller.signal});const res=await fetch(req);if(res.ok)await c.put(req,res);}catch(e){}finally{clearTimeout(timer);}}};await Promise.all(Array.from({length:slowNet()?2:6},work));const required=['index.html','max/index.html','aprender/index.html'];for(const path of required){if(!(await c.match(new URL(path,self.registration.scope).href)))throw new Error('Offline shell unavailable: '+path);}await self.skipWaiting();})());
});
self.addEventListener('activate', e => {
  e.waitUntil((async()=>{const ks=(await caches.keys()).filter(k=>/^central30-v\d+$/.test(k)&&k!==CACHE).sort((a,b)=>Number(b.split('v').pop())-Number(a.split('v').pop()));await Promise.all(ks.slice(1).map(k=>caches.delete(k)));await self.clients.claim();})());
});
// sempre que abres a Central com internet, atualiza por trás a cópia guardada de todos os jogos (no máximo de 30 em 30 min),
// para que sem internet joges a versão mais recente e não uma antiga
let lastRefresh = 0;
function refreshCore() {
  const now = Date.now(); if (now - lastRefresh < 30 * 60 * 1000 || slowNet()) return Promise.resolve(); lastRefresh = now;
  return caches.open(CACHE).then(c => {
    const put = (u, keepSearch) => fetch(new Request(u, { cache: 'no-cache' })).then(r => { if (!r || !r.ok) return; const k = new URL(u, self.location); return c.put(new Request(k.origin + k.pathname + (keepSearch ? k.search : ''), { credentials: 'same-origin' }), r); }).catch(() => {});
    // os jogos usam "?v=…" na Central: guarda exatamente a versão que as páginas das Centrais pedem
    const scope = self.registration.scope, pages = [scope + 'index.html', scope + 'max/index.html'];
    const games = () => Promise.all(pages.map(pg => fetch(new Request(pg, { cache: 'no-cache' })).then(r => r.ok ? r.text() : '').then(t => { const base = pg.endsWith('max/index.html') ? scope : scope; const srcs = [...new Set([...t.matchAll(/src:'([^']+\?v=[^']+)'/g)].map(m => m[1]))]; return srcs.reduce((q, src) => q.then(() => slowNet() ? null : put(new URL(src, base).href, true)), Promise.resolve()); }).catch(() => {})));
    // 3 de cada vez e só depois de a página/jogo abrir: antes eram ~250 pedidos ao mesmo tempo, que travavam a internet
    const queue = CORE.slice(); const worker = async () => { while (queue.length) { if (slowNet()) return; await put(queue.shift(), false); } };
    return new Promise(r => setTimeout(r, 12000)).then(() => Promise.all([...Array.from({ length: 3 }, worker), games()]));
  });
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  if (same && req.mode === 'navigate' && self.navigator && self.navigator.onLine !== false) e.waitUntil(refreshCore());
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if ((!same && !font) || (same && !url.pathname.startsWith(new URL(self.registration.scope).pathname))) return;
  // o "?v=…" dos links não conta: é sempre a mesma página
  const versionedGame = same && /\/(?:jogos\/[^/]+\.html|(?:portugal|escola|corrida|joaquim-3d|craques|liga)\/index\.html)$/.test(url.pathname) && url.searchParams.has('v');
  const key = same ? new Request(url.origin + url.pathname + ((versionedGame) ? url.search : ''), { credentials: 'same-origin' }) : req;
  // A atualização manual tem prioridade sobre a cache e não usa o atalho dos 15 segundos.
  if(same&&req.mode==='navigate'&&url.searchParams.has('c30refresh')){
    const root=new URL(self.registration.scope).pathname;
    const home=url.pathname===root+'max/'||url.pathname===root+'max/index.html'?'max/index.html':url.pathname===root+'aprender/'||url.pathname===root+'aprender/index.html'?'aprender/index.html':'index.html';
    e.respondWith((async()=>{const c=await caches.open(CACHE);const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),35000);
      try{const response=await fetch(req,{cache:'no-store',signal:controller.signal});if(!response.ok)throw new Error('HTTP '+response.status);try{await c.put(key,response.clone());if([root,root+'index.html',root+'max/',root+'max/index.html',root+'aprender/',root+'aprender/index.html'].includes(url.pathname))await c.put(new URL(home,self.registration.scope).href,response.clone());}catch(_){}return response;}
      catch(_){const cached=await c.match(key)||await c.match(new URL(home,self.registration.scope).href);if(cached)return cached;return new Response('Não foi possível atualizar. Verifica a ligação e volta a abrir a Central.',{status:503,headers:{'content-type':'text/plain; charset=utf-8'}});}
      finally{clearTimeout(timer)}})());return;
  }
  const img = (same && /\.(jpg|png|svg|webp)$/.test(url.pathname)) || (same && /\/engines\/[^/]+\.js$/.test(url.pathname)) || font;
  let cacheWrite = Promise.resolve();
  const controller=new AbortController();const deadline=setTimeout(()=>controller.abort(),35000);
  const t0 = Date.now();
  const net = fetch(req,{signal:controller.signal,...(same&&req.mode==='navigate'?{cache:'no-cache'}:{})}).then(res => {
    if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); cacheWrite = caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {}); }
    return res;
  }).catch(err => { if (Date.now() - t0 > 4000) markSlow(); throw err; }).finally(()=>{clearTimeout(deadline); if (same && Date.now() - t0 > 4000) markSlow();});
  e.waitUntil(net.then(()=>cacheWrite).catch(()=>{}));
  // sem internet: cada central abre a sua página guardada (antes a MAX podia abrir a Central 30 normal)
  const home = /\/max\//.test(url.pathname) ? 'max/index.html' : (/\/aprender\//.test(url.pathname) ? 'aprender/index.html' : 'index.html');
  const root = new URL(self.registration.scope).pathname;
  const isHome = same && [root, root+'max/', root+'aprender/', root+'index.html', root+'max/index.html', root+'aprender/index.html'].includes(url.pathname);
  const cached = async () => {const c=await caches.open(CACHE);const exact=await c.match(key);if(exact)return exact;if(isHome&&req.mode==='navigate')return c.match(new URL(home,self.registration.scope).href);if(!same||req.mode==='navigate'||/\.html$/i.test(url.pathname)&&!versionedGame)return undefined;const previous=(await caches.keys()).filter(k=>/^central30-v\d+$/.test(k)&&k!==CACHE).sort((a,b)=>Number(b.split('v').pop())-Number(a.split('v').pop()))[0];if(previous)return (await caches.open(previous)).match(key);};
  const fail = () => new Response('Sem internet e esta parte ainda não estava guardada.', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  // imagens: a guardada logo (e atualiza por trás); o resto: a nova, mas se a internet demorar mais de 4 s usa a guardada
  if (img) { e.respondWith(cached().then(r => r || net).catch(() => net).catch(fail)); net.catch(() => {}); return; }
  // com internet lenta espera até 15 s pela versão nova; se mesmo assim tiver de usar a guardada, avisa quando a nova chegar
  let servedOld = false;
  e.respondWith(new Promise(resolve => {
    let done = false; let t, hard; const give = r => { if (!done && r) { done = true; clearTimeout(t); clearTimeout(hard); resolve(r); } };
    t = setTimeout(() => { markSlow(); cached().then(r => { if (!done && r) { servedOld = true; give(r); } }).catch(()=>{}); }, slowNet() ? 3500 : 15000);
    hard = setTimeout(() => give(fail()), 30000);
    net.then(async r => { if(r.status>=500) give(await cached().catch(()=>null)||r); else give(r); }).catch(() => { cached().then(r => give(r || fail())).catch(()=>give(fail())); });
  }));
  e.waitUntil(net.then(r => { if (servedOld && r && r.ok) return self.clients.matchAll().then(cs => cs.forEach(c => c.postMessage({ c30: 'updated', path: url.pathname }))); }).catch(() => {}));
});
