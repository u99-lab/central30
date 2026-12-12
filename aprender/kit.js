/* Central 30 · Aprender — motor comum: cabeçalho, perguntas, ordenar, memória e resultado. */
(function () {
  // Mantém a identidade do Aprende+ em todas as atividades que usam este motor.
  /* o mesmo ícone do Aprende+ em todas as páginas (separador e ecrã principal) */
  const kitBase = (document.currentScript && document.currentScript.src) || location.href;
  document.head.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"]').forEach((l) => l.remove());
  for (const [rel, file, type, sizes] of [['icon', 'favicon.svg?v=a1', 'image/svg+xml'], ['icon', 'favicon-192.png?v=a1', 'image/png', '192x192'], ['apple-touch-icon', 'apple-touch-icon.png?v=a1']]) {
    const link = document.createElement('link'); link.rel = rel; link.href = new URL(file, kitBase).href; if (type) link.type = type; if (sizes) link.sizes = sizes; document.head.append(link);
  }
  if (!document.querySelector('meta[name="apple-mobile-web-app-title"]')) { const m = document.createElement('meta'); m.name = 'apple-mobile-web-app-title'; m.content = 'Aprende+'; document.head.append(m); }

// Reinício único dos dados da Central 30, MAX e Aprende+.
try {
  const RESET = '2026-12-08-reset2';
  const owned = k => typeof k === 'string' && /^(?:c30|central30|craques3d[._-]|vfig[._-]|patrao[._-]|jdc[._-]|aeronaut[._-]|baia-escarlate-|rotadosol[._-]|cq[._-]|lr[-._]|ea[._-]|pn[._-]|csl_|max[._-]|poeira[._-]|megaRacer3D_|arenabrawl3d$|cubolandia-|onze-elite-|shapelivre(?:\.|\d|$)|football3d_)/i.test(k);
  if ((localStorage.getItem('c30.reset')||'') < RESET) {
    const del = [];
    for (let i=0;i<localStorage.length;i++) { const k=localStorage.key(i); if(owned(k)) del.push(k); }
    del.forEach(k=>localStorage.removeItem(k));
    localStorage.setItem('c30.reset', RESET);
    if (del.length) window.__C30_DID_RESET=true;
  }
  if ((sessionStorage.getItem('c30.reset')||'') < RESET) {
    const del=[];
    for (let i=0;i<sessionStorage.length;i++) { const k=sessionStorage.key(i); if(owned(k)) del.push(k); }
    del.forEach(k=>sessionStorage.removeItem(k));
    sessionStorage.setItem('c30.reset',RESET);
  }
} catch(e) {}


  const K = (window.K = {});
  const SUBJ = { geo: 'Geografia', his: 'História', cie: 'Ciências', mat: 'Matemática', lin: 'Línguas' };

  K.$ = (s, r = document) => r.querySelector(s);
  K.el = (tag, attrs, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === false || v == null) continue;
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) { if (c == null || c === false) continue; e.append(c.nodeType ? c : document.createTextNode(String(c))); }
    return e;
  };
  K.shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  K.rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  K.pick = (a, n) => K.shuffle(a).slice(0, n);
  K.one = (a) => a[(Math.random() * a.length) | 0];
  K.fmt = (n) => Number(n).toLocaleString('pt-PT');
  /* opções erradas numéricas plausíveis à volta da certa */
  K.near = (ans, spread = 3, n = 3, step = 1) => {
    const set = new Set([ans]); let tries = 0;
    while (set.size < n + 1 && tries++ < 200) { const d = K.rand(-spread, spread) * step; if (d) set.add(+(ans + d).toFixed(6)); }
    return [...set].slice(1).map(String);
  };

  /* Memória segundo as Definições da Central ("Guardar dados do jogo"):
     Sim → os melhores resultados ficam guardados; Não → só duram enquanto a página estiver aberta. */
  const store = (k) => 'c30aprender_' + k;
  K.keep = () => { try { return !!JSON.parse(localStorage.getItem('c30.settings') || '{}').keepProgress; } catch (e) { return false; } };
  const volatileBest = new Map();
  addEventListener('storage', e => { if (e.key === 'c30.reset' || e.key === 'c30.progressWipe' || (e.key === 'c30.settings' && !K.keep())) { volatileBest.clear(); const badge = document.getElementById('kbest'); if (badge) badge.textContent = ''; } });
  K.best = {
    get(k) { let saved=0; try { if(K.keep()) saved=Number(localStorage.getItem(store(k)))||0; } catch(e) {} return Math.max(0,Number.isFinite(saved)?saved:0,volatileBest.get(k)||0); },
    set(k, v) { v=Number(v); if(!Number.isFinite(v)||v<0||v<=K.best.get(k))return; volatileBest.set(k,v); try { if(K.keep()) localStorage.setItem(store(k),String(v)); } catch(e) {} },
  };

  /* regressa à página inicial do Aprende+ */
  K.backHref = () => '../';

  K.page = ({ title, subject, emoji, intro, key }) => {
    document.title = title + ' · Aprende+';
    const best = key ? K.el('span', { class: 'best', id: 'kbest' }) : null;
    const head = K.el('header', { class: 'kh' },
      K.el('a', { class: 'back', href: K.backHref(), 'aria-label': 'Voltar ao Aprende+' }, 'Aprende+'),
      K.el('div', { class: 'kt' }, K.el('span', { class: 'chip s-' + subject }, SUBJ[subject] || subject), K.el('h1', {}, (emoji ? emoji + ' ' : '') + title)),
      best);
    const main = K.el('main', { class: 'km' });
    if (intro) main.append(K.el('p', { class: 'intro', html: intro }));
    document.body.prepend(head, main);
    K.showBest = () => { if (best) { const b = K.best.get(key); best.textContent = b ? 'Melhor: ' + b : '';  } };
    K.showBest();
    return main;
  };

  K.toast = (msg) => {
    let t = K.$('.toast'); if (!t) { t = K.el('div', { class: 'toast', role: 'status' }); document.body.append(t); }
    t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1800);
  };

  K.result = (root, { score, total, key, again, note, unit, errs, train, training }) => {
    if (key) K.best.set(key, score); K.showBest && K.showBest();
    const r = total > 0 ? score / total : unit === 'pontos' ? score / 100 : 0;
    const stars = r >= 0.9 ? 3 : r >= 0.6 ? 2 : r >= 0.3 ? 1 : 0;
    const msg = r >= 0.9 ? 'Excelente! Dominas este tema.' : r >= 0.6 ? 'Muito bem! Mais uma ronda e chegas lá.' : r >= 0.3 ? 'Bom começo. Tenta outra vez.' : 'Continua a praticar, vais melhorar.';
    root.innerHTML = '';
    const best = key ? K.best.get(key) : 0;
    root.append(K.el('div', { class: 'card res' },
      K.el('div', { class: 'stars', 'aria-label': stars + ' estrelas de 3' }, '★'.repeat(stars) + '☆'.repeat(3 - stars)),
      K.el('div', { class: 'big' }, String(score), total ? K.el('small', {}, ' / ' + total) : K.el('small', {}, unit ? ' ' + unit : '')),
      K.el('p', {}, note || msg),
      key ? K.el('p', {}, 'O teu melhor: ' + best) : null,
      errs && errs.length ? K.el('div', { class: 'errs' }, K.el('p', {}, 'Para rever:'), K.el('ul', {}, ...errs.map((q) => K.el('li', { html: q.q + ' → <b>' + q.a + '</b>' })))) : null,
      K.el('div', { class: 'row', style: 'justify-content:center;margin-top:8px' },
        errs && errs.length && train ? K.el('button', { class: 'btn primary', onclick: train }, 'Treinar os erros (' + errs.length + ')') : null,
        K.el('button', { class: 'btn' + (errs && errs.length && train ? '' : ' primary'), onclick: again }, errs !== undefined ? 'Ronda nova' : 'Jogar outra vez'),
        K.el('a', { class: 'btn', href: K.backHref() }, 'Outras atividades'))));
    root.querySelector('.btn.primary').focus();
  };

  /* Perguntas de escolha múltipla.
     q: { q: texto, o: [opções], a: opção certa (texto), e: explicação, v: html/nó visual (opcional), keep: não baralhar } */
  /* memória das perguntas já vistas, por atividade e neste dispositivo: a ronda nova começa pelas que ainda não saíram */
  const quizDeck = function quizDeck(shuffle, store) {
  const recent = new Map();
  let tick = 0;
  try { const m = JSON.parse(localStorage.getItem(store) || 'null'); if (m && Array.isArray(m.r)) { m.r.forEach(([k, v]) => recent.set(k, v)); tick = m.t || 0; } } catch (e) {}
  const save = () => { try { localStorage.setItem(store, JSON.stringify({ t: tick, r: [...recent.entries()].sort((a, b) => b[1] - a[1]).slice(0, 400) })); } catch (e) {} };
  const id = q => JSON.stringify([String(q.q).replace(/\s+/g,' ').trim(),String(q.a)]);
  return function select(questions, gen, n) {
    const pool = new Map();
    const add = q => { if(q && Array.isArray(q.o) && q.q != null && q.a != null && !pool.has(id(q))) pool.set(id(q),q); };
    if(gen) {
      // Sample more than a round, but cap the work even for small generators.
      for(let j=0;j<Math.min(240,Math.max(32,n*8));j++) add(gen(j%n));
    } else (questions || []).forEach(add);
    const ordered = shuffle([...pool.entries()]).sort((a,b)=>(recent.get(a[0])||0)-(recent.get(b[0])||0));
    const selected = ordered.slice(0,n);
    for(const [k] of selected) recent.set(k,++tick);
    save();
    if(recent.size>2000) for(const [k] of [...recent.entries()].sort((a,b)=>a[1]-b[1]).slice(0,recent.size-1500)) recent.delete(k);
    return selected.map(([,q])=>q);
  };
};
  K.quiz = (root, { key, questions, gen, n = 10, onShow }) => {
    let qs, i, score, done, errs = [], training = false;
    const select = quizDeck(K.shuffle, 'aprende.kq.' + (key || location.pathname));
    const train = (list) => { qs = K.shuffle(list.slice()); i = 0; score = 0; errs = []; training = true; show(); };
    const start = () => {
      qs = select(questions, gen, n); errs = []; training = false;
      i = 0; score = 0; if(!qs.length){root.textContent='Ainda não há perguntas disponíveis.';return;} show();
    };
    const show = () => {
      done = false;
      const q = qs[i];
      const choices = [...new Map(q.o.map(o=>[String(o),o])).values()]; if(!choices.some(o=>String(o)===String(q.a)))choices.push(q.a); const opts = q.keep ? choices : K.shuffle(choices);
      root.innerHTML = '';
      const card = K.el('div', { class: 'card' });
      card.append(K.el('div', { class: 'prog' }, K.el('span', {}, (training ? 'Treino dos erros · ' : '') + (i + 1) + '/' + qs.length), K.el('div', { class: 'bar' }, K.el('i', { style: 'width:' + (i / qs.length) * 100 + '%' })), K.el('span', {}, '✔ ' + score)));
      if (q.v) { const v = K.el('div', { class: 'visual' }); if (typeof q.v === 'string') v.innerHTML = q.v; else v.append(q.v); card.append(v); }
      card.append(K.el('div', { class: 'q', html: q.q }));
      const box = K.el('div', { class: 'opts' + (opts.some((o) => String(o).length > 38) ? ' one' : '') });
      opts.forEach((o, j) => box.append(K.el('button', { class: 'opt', 'data-o': o, onclick: () => answer(o) }, K.el('kbd', {}, String(j + 1)), K.el('span', { html: String(o) }))));
      card.append(box);
      root.append(card);
      onShow && onShow(q, card);
    };
    const answer = (o) => {
      if (done) return; done = true;
      const q = qs[i], ok = String(o) === String(q.a);
      if (ok) score++; else errs.push(q);
      root.querySelectorAll('.opt').forEach((b) => {
        b.disabled = true;
        if (b.dataset.o === String(q.a)) b.classList.add('ok');
        else if (b.dataset.o === String(o)) b.classList.add('no');
      });
      const last = i === qs.length - 1;
      const next = K.el('button', { class: 'btn primary', onclick: () => { if (last) { const er = errs.slice(); K.result(root, { score, total: qs.length, key: training ? null : key, again: start, errs: er, train: () => train(er), training }); } else { i++; show(); } } }, last ? 'Ver resultado' : 'Seguinte →');
      /* resposta errada: diz porque a opção escolhida não serve (q.w = { opção: explicação }, se existir) e qual é a certa */
      const whyW = !ok && q.w && q.w[String(o)];
      const fbHtml = ok ? '<b class="ok">Certo!</b> ' + (q.e || '') : '<b class="no">Não é bem.</b> Escolheste <b>' + o + '</b>' + (whyW ? ': ' + whyW + ' ' : ', mas a resposta certa é <b>' + q.a + '</b>. ') + (whyW ? 'A resposta certa é <b>' + q.a + '</b>. ' : '') + (q.e || '');
      root.querySelector('.card').append(K.el('div', { class: 'fb', role: 'status' }, K.el('p', { html: fbHtml }), next));
      next.focus();
    };
    root._keys && removeEventListener('keydown', root._keys);
    root._keys = (e) => {
      if (!root.isConnected || e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.target?.matches?.('input,select,textarea,[contenteditable=true]')) return;
      const n = +e.key; if (n >= 1 && n <= 9) { const b = root.querySelectorAll('.opt')[n - 1]; if (b && !b.disabled) b.click(); }
    };
    addEventListener('keydown', root._keys);
    start();
  };

  /* Ordenar: items [{t, s (subtítulo depois de verificar), v (valor para ordenar)}] */
  K.order = (root, { key, prompt, items, n = 6, hint }) => {
    let cur, sel, checked, earned, revealed;
    const start = () => { cur = K.shuffle(K.pick(items, Math.min(n, items.length))); sel = -1; checked = false; earned=0; revealed=false; draw(); };
    const swap = (a, b) => { if (b < 0 || b >= cur.length) return; [cur[a], cur[b]] = [cur[b], cur[a]]; sel = -1; draw(); };
    const draw = () => {
      root.innerHTML = '';
      const card = K.el('div', { class: 'card' });
      card.append(K.el('div', { class: 'q', html: prompt }));
      if (hint) card.append(K.el('p', { class: 'muted', style: 'margin:-6px 0 14px' }, hint));
      const sorted = cur.slice().sort((a, b) => a.v - b.v);
      const ol = K.el('ol', { class: 'olist' });
      cur.forEach((it, j) => {
        const st = checked ? (sorted[j].v === it.v ? ' ok' : ' no') : sel === j ? ' sel' : '';
        ol.append(K.el('li', { class: 'oitem' + st },
          K.el('span', { class: 'pos' }, String(j + 1)),
          K.el('span', { class: 'lab', role: 'button', tabindex: checked ? -1 : 0, 'aria-pressed': sel === j ? 'true' : 'false',
            onclick: () => { if (checked) return; if (sel < 0) { sel = j; draw(); } else if (sel === j) { sel = -1; draw(); } else swap(sel, j); },
            onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.target.click(); } } },
            it.t, checked && it.s ? K.el('small', {}, it.s) : null),
          checked ? null : K.el('span', { class: 'mv' },
            K.el('button', { 'aria-label': 'Subir ' + it.t, onclick: () => swap(j, j - 1), disabled: j === 0 }, '↑'),
            K.el('button', { 'aria-label': 'Descer ' + it.t, onclick: () => swap(j, j + 1), disabled: j === cur.length - 1 }, '↓'))));
      });
      card.append(ol);
      const row = K.el('div', { class: 'row', style: 'margin-top:16px' });
      if (!checked) row.append(K.el('button', { class: 'btn primary', onclick: () => { if(checked)return; earned=cur.filter((it,j)=>sorted[j].v===it.v).length; checked=true; if(key)K.best.set(key,earned); K.showBest&&K.showBest(); draw(); } }, 'Verificar'), K.el('span', { class: 'muted' }, 'Toca em dois para trocar, ou usa ↑ ↓.'));
      else {
        const sc = earned;
        row.append(K.el('b', {}, revealed ? 'Solução · resultado: '+sc+' de '+cur.length+' ' : sc === cur.length ? '🎉 Tudo certo! ' : sc + ' de ' + cur.length + ' no lugar certo. '),
          K.el('button', { class: 'btn primary', onclick: start }, 'Nova ronda'));
        if (sc < cur.length && !revealed) row.append(K.el('button', { class: 'btn', onclick: () => { cur = sorted.slice(); revealed=true; draw(); } }, 'Ver a ordem certa'));
      }
      card.append(row);
      root.append(card);
    };
    start();
  };

  /* Jogo da memória: pairs [[a, b, tagA, tagB]] */
  K.memory = (root, { key, pairs, n = 8, tags }) => {
    let cards, open, moves, found, lock;
    const start = () => {
      const ps = K.pick(pairs, Math.min(n, pairs.length));
      if(!ps.length){root.textContent='Ainda não há pares disponíveis.';return;}
      cards = K.shuffle(ps.flatMap((p, id) => [{ id, t: p[0], tag: tags && tags[0] }, { id, t: p[1], tag: tags && tags[1] }]));
      open = []; moves = 0; found = 0; lock = false; draw();
    };
    const draw = () => {
      root.innerHTML = '';
      const card = K.el('div', { class: 'card' });
      card.append(K.el('div', { class: 'prog' }, K.el('span', {}, 'Pares: ' + found + '/' + cards.length / 2), K.el('div', { class: 'bar' }, K.el('i', { style: 'width:' + (found / (cards.length / 2)) * 100 + '%' })), K.el('span', {}, 'Jogadas: ' + moves)));
      const g = K.el('div', { class: 'mem', style: 'margin-top:14px' });
      cards.forEach((c, j) => {
        const st = c.done ? ' done' : open.includes(j) ? ' up' : '';
        g.append(K.el('button', { class: 'mc' + st, 'aria-label': c.done || open.includes(j) ? c.t : 'Carta escondida', onclick: () => flip(j) },
          K.el('span', {}, c.t, c.tag ? K.el('small', { class: 'tag' }, c.tag) : null)));
      });
      card.append(g); root.append(card);
    };
    const flip = (j) => {
      if (lock || cards[j].done || open.includes(j)) return;
      open.push(j); draw();
      if (open.length === 2) {
        moves++; lock = true;
        const [a, b] = open;
        setTimeout(() => {
          if (cards[a].id === cards[b].id) { cards[a].done = cards[b].done = true; found++; }
          open = []; lock = false; draw();
          if (found === cards.length / 2) {
            const pts = Math.max(1, 100 - (moves - found) * 6);
            K.result(root, { score: pts, total: 0, unit: 'pontos', key, again: start, note: 'Encontraste todos os pares em ' + moves + ' jogadas.' });
          }
        }, cards[a].id === cards[b].id ? 350 : 900);
      }
    };
    start();
  };

  /* SVG rápido */
  K.svg = (w, h, inner, attrs = '') => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" ${attrs}>${inner}</svg>`;
})();
