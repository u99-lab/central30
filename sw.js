// Central 30 · modo offline: guarda a Central e os jogos no aparelho para dar para jogar sem internet.
// Com internet vai buscar a versão nova primeiro (e guarda-a); sem internet usa a guardada; com internet lenta usa a guardada ao fim de 15 s (3,5 s se a ligação for fraca) e avisa quando chegar a nova.
const CACHE = 'central30-v426';
const COVER_REV = '414';
const coverRev = u => u + '?v=' + (/\/fb\.jpg$/.test(u) ? '420' : COVER_REV);
// internet fraca: o que o aparelho diz (dados móveis lentos / poupança de dados) ou pedidos recentes que demoraram muito
let slowUntil = 0;
function slowNet() { try { const c = self.navigator && self.navigator.connection; if (c && (c.saveData || /2g|3g/.test(c.effectiveType || '') || (c.rtt && c.rtt > 400))) return true; } catch (_) {} return Date.now() < slowUntil; }
function markSlow() { slowUntil = Date.now() + 3 * 60 * 1000; }
const START = [
  './', 'index.html', 'max/', 'max/index.html',
  'aprender/', 'aprender/index.html', 'portal/', 'portal/index.html',
  'aprender/catalogo.js', 'aprender/kit.js'
];
// O catálogo pede miniaturas mesmo para jogos que ainda não apareceram no ecrã.
// Cada par partilha a mesma ilustração. As miniaturas das capas PNG são JPEG.
const COVERS = [
  'img/sr.jpg', 'img/fo.jpg', 'img/et.jpg', 'img/bb.jpg', 'img/oe.jpg', 'img/be.jpg', 'img/pr.jpg',
  'img/ct.jpg', 'img/mr.png', 'img/cl.png', 'img/fb.jpg', 'img/sl.jpg', 'img/cr.png',
  'img/bf2.png', 'img/wf.jpg', 'img/aa.jpg', 'img/ab.jpg', 'img/rs.jpg', 'img/tb.jpg',
  'img/ns.jpg', 'img/sk.jpg', 'img/pn.jpg', 'img/jc.jpg', 'img/cb.jpg', 'img/lr.jpg',
  'img/cm.jpg', 'img/cq.jpg', 'img/ea.jpg', 'max/img/f5.jpg', 'max/img/dr.jpg', 'max/img/tx.jpg',
  'max/img/pe.jpg', 'max/img/kt.jpg', 'max/img/rn.jpg', 'max/img/bq.jpg', 'max/img/mg.jpg', 'max/img/mt.jpg',
  'max/img/pl.jpg', 'max/img/ej.jpg', 'max/img/la.jpg', 'max/img/bw.jpg', 'max/img/mo.jpg', 'max/img/ah.jpg',
  'max/img/to.jpg', 'max/img/co.jpg', 'max/img/ps.jpg', 'max/img/vp.jpg'
];
const ALTERNATE = new Map();
const THUMBS = COVERS.map(cover => {
  const small = cover.replace('img/', 'img/t/').replace(/\.png$/, '.jpg');
  const a = new URL(cover, self.registration.scope).href;
  const b = new URL(small, self.registration.scope).href;
  ALTERNATE.set(a, b);
  ALTERNATE.set(b, a);
  ALTERNATE.set(coverRev(a),coverRev(b));
  ALTERNATE.set(coverRev(b),coverRev(a));
  return small;
});
const PICTURES = [...THUMBS.map(coverRev), ...COVERS.map(coverRev),
  'max/favicon.svg', 'max/favicon-48.png', 'max/favicon-96.png', 'max/favicon-192.png',
  'max/apple-touch-icon.png', 'favicon.svg', 'favicon-48.png', 'favicon-96.png',
  'favicon-192.png', 'apple-touch-icon.png', 'aprender/apple-touch-icon.png', 'aprender/favicon-192.png',
  'aprender/favicon-48.png', 'aprender/favicon-96.png', 'aprender/favicon.svg', 'caderneta/favicon.svg',
  'max/apple-touch-icon-original-fixed.png', 'max/favicon-original-fixed-192.png', 'max/favicon-original-fixed-48.png', 'max/favicon-original-fixed-96.png',
  'max/favicon-original-fixed.svg', 'img/distritos.jpg', 'img/arena-cover.svg', 'jogos/onze-capa.webp',
  'og-central30.jpg'
];
const CORE = [...START,
  'jogos/onze-de-elite.html', 'jogos/onze-de-elite.html?v=386', 'escola/index.html', 'escola/index.html?v=135',
  'corrida/index.html', 'corrida/index.html?v=131', 'joaquim-3d/index.html', 'joaquim-3d/index.html?v=134',
  'c30-cups.js?v=1', 'craques/index.html', 'craques/index.html?v=134', 'liga/index.html', 'liga/index.html?v=418',
  'portugal/index.html', 'portugal/index.html?v=386', 'figueira/index.html', 'figueira/assets/index-cp4.js','figueira/assets/index-B_n5xqnb.css','figueira/assets/lite-cp4.js', 'camiao/index.html', 'camiao/index.html?v=423', 'camiao/game.js?v=423', 'portugal/world/_paises.json', 'jogos/aa.html',
  'jogos/rs.html', 'jogos/pr.html', 'jogos/pr.html?v=130', 'jogos/ab.html',
  'jogos/ab.html?v=418', 'voo/index.html', 'voo/index.html?v=419', 'jogos/bf.html', 'jogos/bf.html?v=15',
  'jogos/cb.html', 'jogos/cl.html', 'jogos/cr.html', 'jogos/cr.html?v=415', 'jogos/fb.html',
  'jogos/fb.html?v=424', 'jogos/mr.html', 'jogos/pn.html', 'jogos/pn.html?v=173',
  'jogos/sl.html', 'jogos/tb.html', 'jogos/tb.html?v=418', 'jogos/ns.html',
  'jogos/ns.html?v=182', 'jogos/be.html', 'jogos/bb.html','jogos/bb.html?v=3', 'jogos/be.html?v=182',
  'engines/r160.js', 'engines/r128.js', 'engines/r134.js', 'max/jogos/pe.html',
  'max/jogos/pe.html?v=144', 'max/jogos/kt.html', 'max/jogos/kt.html?v=144', 'max/jogos/rn.html',
  'max/jogos/rn.html?v=143', 'max/jogos/bq.html', 'max/jogos/bq.html?v=143', 'max/jogos/mg.html',
  'max/jogos/mg.html?v=143', 'max/jogos/mt.html', 'max/jogos/mt.html?v=144', 'max/jogos/pl.html',
  'max/jogos/pl.html?v=145', 'max/jogos/ej.html', 'max/jogos/ej.html?v=144', 'max/jogos/la.html',
  'max/jogos/la.html?v=143', 'max/jogos/bw.html', 'max/jogos/bw.html?v=144', 'max/jogos/mo.html',
  'max/jogos/mo.html?v=144', 'max/jogos/ah.html', 'max/jogos/ah.html?v=143', 'max/jogos/to.html',
  'max/jogos/to.html?v=143', 'max/jogos/co.html', 'max/jogos/co.html?v=144', 'max/jogos/ps.html',
  'max/jogos/ps.html?v=143', 'max/jogos/vp.html', 'max/jogos/vp.html?v=144', 'max/jogos/tx.html',
  'max/jogos/tx.html?v=146', 'max/jogos/f5.html', 'max/jogos/f5.html?v=144', 'max/jogos/dr.html',
  'max/jogos/dr.html?v=143', 'distritos/index.html', 'aprender/onde-fica-distrito/index.html', 'aprender/onde-fica-concelho/index.html',
  'aprender/rosa-dos-ventos/index.html', 'aprender/escalas/index.html', 'aprender/coordenadas/index.html', 'aprender/linha-do-tempo/index.html',
  'aprender/numeracao-romana/index.html', 'aprender/deuses/index.html', 'aprender/camadas-da-terra/index.html', 'aprender/rochas/index.html',
  'aprender/escala-de-mohs/index.html', 'aprender/sistema-solar/index.html', 'aprender/fases-da-lua/index.html', 'aprender/calculo-rapido/index.html',
  'aprender/numeros-inteiros/index.html', 'aprender/equacoes/index.html', 'aprender/fracoes-percentagens/index.html', 'aprender/angulos/index.html',
  'aprender/classes-de-palavras/index.html', 'aprender/irregular-verbs/index.html', 'aprender/capitais-europa/index.html', 'aprender/capitais-mundo/index.html',
  'aprender/bandeiras/index.html', 'aprender/monumentos-do-mundo/index.html', 'aprender/rios-e-serras/index.html', 'aprender/continentes-e-oceanos/index.html',
  'aprender/reis-de-portugal/index.html', 'aprender/datas-de-portugal/index.html', 'aprender/descobrimentos/index.html', 'aprender/inventores/index.html',
  'aprender/tabuada/index.html', 'aprender/potencias-e-raizes/index.html', 'aprender/numeros-primos/index.html', 'aprender/areas-e-perimetros/index.html',
  'aprender/unidades-de-medida/index.html', 'aprender/divisibilidade/index.html', 'aprender/elementos-quimicos/index.html', 'aprender/corpo-humano/index.html',
  'aprender/estados-da-materia/index.html', 'aprender/animais-vertebrados/index.html', 'aprender/ingles-vocabulario/index.html', 'aprender/frances-vocabulario/index.html',
  'aprender/espanhol-vocabulario/index.html', 'aprender/antonimos/index.html', 'aprender/plural-das-palavras/index.html', 'aprender/kit.css',
  'aprender/mapa.js', 'distritos/atlas.json', 'distritos/meta.json', 'aprender/desafios.html',
  'jogos/sr.html', 'jogos/sr.html?v=387', 'jogos/sk.html', 'jogos/sk.html?v=13',
  'aprender/recursos-e-ambiente/index.html', 'aprender/portugal-seculo-xviii/index.html',
  'musica/musica.js', 'musica/musica.js?v=3', 'musica/nitro-drift.mp3', 'musica/corre-o-sinal.mp3',
  'musica/drift-da-noite.mp3'
];

// Interface, simulador e índices. As regiões 3D são guardadas quando visitadas.
const FLIGHT = [
  'voo/css/app.css',
  'voo/data/a-index.json',
  'voo/data/airports.json',
  'voo/data/b-index.json',
  'voo/data/borders.json',
  'voo/data/cities.json',
  'voo/data/freq.json',
  'voo/data/navaids.json',
  'voo/data/p-index.json',
  'voo/data/t-corr.json',
  'voo/data/t-index.json',
  'voo/src/aircraft/a320.js',
  'voo/src/aircraft/atr72.js',
  'voo/src/aircraft/build.js',
  'voo/src/aircraft/c172.js',
  'voo/src/aircraft/kinds.js',
  'voo/src/app/cameras.js', 'voo/src/app/cameras.js?v=425',
  'voo/src/app/dom.js',
  'voo/src/app/flight.js', 'voo/src/app/flight.js?v=425',
  'voo/src/app/globe.js',
  'voo/src/app/hud.js', 'voo/src/app/hud.js?v=425',
  'voo/src/app/input.js',
  'voo/src/app/loader.js', 'voo/src/app/loader.js?v=419',
  'voo/src/app/main.js', 'voo/src/app/main.js?v=425', 'voo/src/app/main.js?v=426', 'voo/src/app/main.js?v=419',
  'voo/src/app/pages.js', 'voo/src/app/pages.js?v=425', 'voo/src/app/pages.js?v=426',
  'voo/src/app/store.js',
  'voo/src/app/world.js', 'voo/src/app/world.js?v=425', 'voo/src/app/world.js?v=426', 'voo/src/app/world.js?v=419',
  'voo/src/audio/sound.js', 'voo/src/audio/sound.js?v=425',
  'voo/src/cockpit/atr.js',
  'voo/src/cockpit/cabin.js',
  'voo/src/cockpit/cockpit.js',
  'voo/src/cockpit/controls.js',
  'voo/src/cockpit/displays.js',
  'voo/src/core/astro.js',
  'voo/src/core/atmos.js',
  'voo/src/core/geo.js',
  'voo/src/game/atc.js',
  'voo/src/game/failures.js',
  'voo/src/game/ground.js',
  'voo/src/game/modes.js',
  'voo/src/game/replay.js', 'voo/src/game/replay.js?v=425',
  'voo/src/game/session.js', 'voo/src/game/session.js?v=425',
  'voo/src/game/traffic.js',
  'voo/src/game/warnings.js',
  'voo/src/gfx/airport.js',
  'voo/src/gfx/apron.js',
  'voo/src/gfx/building.js',
  'voo/src/gfx/city.js', 'voo/src/gfx/city.js?v=426',
  'voo/src/gfx/clouds.js',
  'voo/src/gfx/core.js',
  'voo/src/gfx/fleet.js', 'voo/src/gfx/fleet.js?v=425',
  'voo/src/gfx/fx.js',
  'voo/src/gfx/planet.js', 'voo/src/gfx/planet.js?v=425', 'voo/src/gfx/planet.js?v=426', 'voo/src/gfx/planet.js?v=419',
  'voo/src/gfx/sky.js',
  'voo/src/gfx/stage.js', 'voo/src/gfx/stage.js?v=425', 'voo/src/gfx/stage.js?v=426', 'voo/src/gfx/stage.js?v=419',
  'voo/src/sim/aircraft-data.js',
  'voo/src/sim/aircraft.js',
  'voo/src/sim/autopilot.js',
  'voo/src/sim/copilot.js',
  'voo/src/sim/engines.js',
  'voo/src/sim/fdm.js',
  'voo/src/sim/flightplan.js',
  'voo/src/sim/systems.js',
  'voo/src/sim/weather.js',
  'voo/src/world/airfield.js',
  'voo/src/world/heights.js',
  'voo/src/world/names.js',
  'voo/vendor/three.core.min.js',
  'voo/vendor/three.module.min.js'
];
async function prepareOffline(cache, essentialsOnly = false) {
  // Primeiro as páginas, as miniaturas e as capas. Só depois os jogos mais pesados.
  const queue = [...new Set([...START, ...PICTURES, ...(essentialsOnly ? [] : [...CORE.slice(START.length), ...FLIGHT])])];
  const retry = [];
  const previous=(await caches.keys()).filter(k=>/^central30-v\d+$/.test(k)&&k!==CACHE).sort((a,b)=>Number(b.split('v').pop())-Number(a.split('v').pop()))[0];
  const old=previous?await caches.open(previous):null;
  let next = 0;
  async function save(path) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const req = new Request(path, {cache:'reload', signal:controller.signal});
      if(old&&PICTURES.includes(path)&&path.endsWith('?v='+COVER_REV)){const saved=await old.match(req.url);if(saved){await cache.put(req,saved);return true;}}
      const res = await fetch(req);
      if (!res.ok) return false;
      await cache.put(req, res);
      return true;
    } catch (_) {
      return false;
    } finally { clearTimeout(timer); }
  }
  async function work() {
    while (next < queue.length) {
      const path = queue[next++];
      if (!await save(path) && PICTURES.includes(path) && retry.length < 6) retry.push(path);
    }
  }
  await Promise.all(Array.from({length:slowNet() ? 2 : 6}, work));
  // Repetir falhas pontuais, com um limite para ligações lentas.
  if (retry.length && self.navigator.onLine !== false) {
    queue.push(...retry);
    await Promise.all([work(), work()]);
  }
}
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await prepareOffline(c, true);
    for (const path of ['index.html','max/index.html','aprender/index.html','portal/index.html']) {
      if (!await c.match(new URL(path, self.registration.scope).href)) throw new Error('Offline shell unavailable: ' + path);
    }
    await self.skipWaiting();
  })());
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
    const scheduled = new Set(CORE); const games = () => Promise.all(pages.map(pg => fetch(new Request(pg, { cache: 'no-cache' })).then(r => r.ok ? r.text() : '').then(t => { const base = pg.endsWith('max/index.html') ? scope : scope; const srcs = [...new Set([...t.matchAll(/src:'([^']+\?v=[^']+)'/g)].map(m => m[1]))]; return srcs.filter(src=>!scheduled.has(src)&&scheduled.add(src)).reduce((q, src) => q.then(() => slowNet() ? null : put(new URL(src, base).href, true)), Promise.resolve()); }).catch(() => {})));
    // 3 de cada vez e só depois de a página/jogo abrir: antes eram ~250 pedidos ao mesmo tempo, que travavam a internet
    // As imagens vistas já são atualizadas ao abrir. Aqui repõem-se só as que faltam.
    const queue = [...new Set([...PICTURES, ...CORE, ...FLIGHT])];
    const worker = async () => {
      while (queue.length) {
        if (slowNet()) return;
        const path = queue.shift();
        if (PICTURES.includes(path) && await c.match(new URL(path, scope).href)) continue;
        await put(path, path.includes('?v='));
      }
    };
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
  const versionedGame = same && /\/(?:camiao\/(?:game\.js|index\.html)|jogos\/[^/]+\.html|voo\/src\/.+\.js|(?:portugal|escola|corrida|joaquim-3d|craques|liga|voo|figueira)\/index\.html)$/.test(url.pathname) && url.searchParams.has('v');
  const versionedPicture = same && /\/(?:max\/)?img\/(?:t\/)?[^/]+\.(?:png|jpg|webp|svg)$/i.test(url.pathname) && url.searchParams.has('v');
  const key = same ? new Request(url.origin + url.pathname + ((versionedGame||versionedPicture) ? url.search : ''), { credentials: 'same-origin' }) : req;
  const root = new URL(self.registration.scope).pathname;
  const home = ['max/','aprender/','portal/',''].find(dir =>
    url.pathname === root + dir || url.pathname === root + dir + 'index.html');
  const isHome = same && home !== undefined;
  const homeURL = isHome ? new URL(home + 'index.html', self.registration.scope).href : null;
  // A atualização manual tem prioridade sobre a cache e não usa o atalho dos 15 segundos.
  if(same&&req.mode==='navigate'&&url.searchParams.has('c30refresh')){
    e.respondWith((async()=>{const c=await caches.open(CACHE);const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),35000);
      try{const response=await fetch(req,{cache:'no-store',signal:controller.signal});if(!response.ok)throw new Error('HTTP '+response.status);try{await c.put(key,response.clone());if(isHome)await c.put(homeURL,response.clone());}catch(_){}return response;}
      catch(_){const cached=await c.match(key)||(isHome && await c.match(homeURL));if(cached)return cached;return new Response('Não foi possível atualizar. Verifica a ligação e volta a abrir a Central.',{status:503,headers:{'content-type':'text/plain; charset=utf-8'}});}
      finally{clearTimeout(timer)}})());return;
  }
  const img = (same && /\.(jpg|png|svg|webp)$/.test(url.pathname)) || (same && /\/engines\/[^/]+\.js$/.test(url.pathname)) || font;
  let cacheWrite = Promise.resolve();
  const controller=new AbortController();const deadline=setTimeout(()=>controller.abort(),120000);
  const t0 = Date.now();
  const net = fetch(req,{signal:controller.signal,...(versionedPicture?{cache:'reload'}:same&&(req.mode==='navigate'||/\.(?:html|js|json)$/i.test(url.pathname))?{cache:'no-cache'}:{})}).then(res => {
    if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); cacheWrite = caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {}); }
    return res;
  }).catch(err => { if (Date.now() - t0 > 4000) markSlow(); throw err; }).finally(()=>{clearTimeout(deadline); if (same && Date.now() - t0 > 4000) markSlow();});
  e.waitUntil(net.then(()=>cacheWrite).catch(()=>{}));
  // sem internet: cada central abre a sua página guardada (antes a MAX podia abrir a Central 30 normal)
  const cached = async (target = key) => {
    const c = await caches.open(CACHE);
    const exact = await c.match(target);
    if (exact) return exact;
    if (isHome && req.mode === 'navigate'){const h=await c.match(homeURL);if(h)return h;}
    if (same && req.mode === 'navigate' && url.pathname.endsWith('/')) {
      const entry = await c.match(url.origin+url.pathname+'index.html');
      if(entry)return entry;
    }
    if (!same) return;
    const previous = (await caches.keys()).filter(k => /^central30-v\d+$/.test(k) && k !== CACHE)
      .sort((a,b) => Number(b.split('v').pop()) - Number(a.split('v').pop()))[0];
    if (previous){const old=await caches.open(previous);const exact=await old.match(target);if(exact)return exact;if(isHome&&req.mode==='navigate'){const home=await old.match(homeURL);if(home)return home;}if(req.mode==='navigate'&&url.pathname.endsWith('/')){const dir=await old.match(url.origin+url.pathname+'index.html');if(dir)return dir;}if(versionedGame&&self.navigator.onLine===false)return old.match(url.origin+url.pathname);}
  };
  const fail = () => new Response('Sem internet e esta parte ainda não estava guardada.', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  // imagens: a guardada logo (e atualiza por trás); o resto: a nova, mas se a internet demorar mais de 4 s usa a guardada
  if (img) {
    e.respondWith((async () => {
      const exact = await cached().catch(() => null);
      if (exact) return exact;
      if(versionedPicture&&self.navigator.onLine===false){const b=await cached(url.origin+url.pathname).catch(()=>null);if(b)return b;}
      const other = ALTERNATE.get(key.url);
      const fallbackBase = versionedPicture ? url.origin+url.pathname : null;
      const fallbackPicture = async () => {if(!fallbackBase)return null;return await cached(fallbackBase).catch(()=>null)||await cached(ALTERNATE.get(fallbackBase)||fallbackBase).catch(()=>null)};
      // Se a rede falhar, usar a outra resolução do mesmo jogo sem substituir a original.
      const offline = self.navigator.onLine === false;
      if (other && offline) {
        const backup = await cached(other).catch(() => null);
        if (backup) return backup;
      }
      const response = await (versionedPicture ? Promise.race([net.catch(()=>null),new Promise(resolve=>setTimeout(()=>resolve(null),3500))]) : net.catch(()=>null));
      if (response && (response.ok || response.type === 'opaque')) return response;
      if (other && !offline) {
        const backup = await cached(other).catch(() => null);
        if (backup) return backup;
      }
      const fallback=await fallbackPicture();if(fallback)return fallback;if(versionedPicture&&!response){const late=await net.catch(()=>null);if(late?.ok)return late;}return response || fail();
    })());
    return;
  }
  // com internet lenta espera até 15 s pela versão nova; se mesmo assim tiver de usar a guardada, avisa quando a nova chegar
  let servedOld = false;
  e.respondWith(new Promise(resolve => {
    let done = false; let t, hard; const give = r => { if (!done && r) { done = true; clearTimeout(t); clearTimeout(hard); resolve(r); } };
    t = setTimeout(() => { markSlow(); cached().then(r => { if (!done && r) { servedOld = true; give(r); } }).catch(()=>{}); }, slowNet() ? 3500 : 15000);
    hard = setTimeout(() => give(fail()), 121000);
    net.then(async r => { if(r.status>=500) give(await cached().catch(()=>null)||r); else give(r); }).catch(() => { cached().then(r => give(r || fail())).catch(()=>give(fail())); });
  }));
  e.waitUntil(net.then(r => { if (servedOld && r && r.ok) return self.clients.matchAll().then(cs => cs.forEach(c => c.postMessage({ c30: 'updated', path: url.pathname }))); }).catch(() => {}));
});

