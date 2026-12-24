// Banda sonora das Centrais: a secção na página inicial e o leitor que fica aberto enquanto se joga.
// O som só é descarregado quando se escolhe uma música.
// Os MP3 são versões instrumentais feitas para as Centrais; «suno» é a página da música original.
// Uma faixa sem «mp3: true» abre a página dela no Suno, noutro separador; com os ficheiros no site, toca no leitor.
// Para juntar uma música: musica/<f>.mp3, a capa em musica/<f>.jpg (e em PICTURES, no sw.js) e uma linha em FAIXAS.
(() => {
  'use strict';
  const FAIXAS = [
    { mp3: true, suno: 'e54aac19-29c1-46e0-8f01-22e82682985b', nome: 'Nitro Drift', estilo: 'Phonk', f: 'nitro-drift', cor: '#d9b43c' },
    { mp3: true, suno: 'd6317788-eeaf-45ef-a0d3-47261ed86e2e', nome: 'Corre o Sinal', estilo: 'Electro house', f: 'corre-o-sinal', cor: '#d5dde2' },
    { mp3: true, suno: '6c4b5a1c-6dc4-4f71-aa2c-be61a630ffec', nome: 'Drift da Noite', estilo: 'Phonk', f: 'drift-da-noite', cor: '#ff9d4d' },
    { mp3: true, suno: '04ba4201-e2ac-4e7b-b86b-a1f14a5ed6b4', nome: 'Treme a Cidade', estilo: 'Phonk brasileiro', f: 'treme-a-cidade', cor: '#6db4ff' }
  ];
  const haSom = FAIXAS.some(f => f.mp3);
  const html = document.documentElement, $ = id => document.getElementById(id);
  const hero = $('hero'), colecao = $('collection');
  if (!hero || !colecao || $('c30som')) return;
  const max = !!document.querySelector('.rail .nav'); // a MAX tem o menu em cima; a Central 30 tem-no ao lado

  const css = document.createElement('style');
  css.textContent = `
#c30som{margin:0 0 26px}
#c30som .row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
#c30som .faixa{position:relative;min-width:0;text-align:left;text-decoration:none;cursor:pointer;color:inherit;font:inherit}
#c30som .faixa b,#c30som .faixa small{display:block;overflow-wrap:anywhere}
#c30som .capa{position:relative;display:block;flex:none;overflow:hidden}
#c30som .capa img{display:block;width:100%;height:100%;object-fit:cover}
#c30som .tocar{position:absolute;display:grid;place-items:center;border-radius:50%}
#c30som svg,#c30leitor svg,.c30somBtn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#c30som .tocar svg{fill:currentColor;stroke:none}
/* por baixo das janelas da Central (escolha de modo, chat, avisos), mas por cima do jogo */
#c30leitor{position:fixed;z-index:45;right:calc(16px + env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));width:min(380px,calc(100vw - 32px));overflow:hidden;box-shadow:0 24px 80px #000b;transition:opacity .2s,transform .2s}
html.c30playing #c30leitor{z-index:2147482400}
#c30leitor:not(.aberto){opacity:0;visibility:hidden;pointer-events:none;transform:translateY(16px)}
#c30leitor header{display:flex;align-items:center;gap:4px;padding:8px 8px 8px 14px}
#c30leitor header b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#c30leitor header button{flex:none;display:grid;place-items:center;width:40px;height:40px;padding:0;border:0;border-radius:10px;background:none;color:inherit;cursor:pointer}
#c30leitor .corpo{display:grid;grid-template-columns:84px minmax(0,1fr);gap:14px;align-items:center;padding:4px 14px 14px}
#c30leitor .corpo img{display:block;width:84px;height:84px;object-fit:cover;border-radius:12px}
#c30leitor .nome,#c30leitor .estilo{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#c30leitor .estilo{margin-top:2px;font-size:12px;opacity:.75}
#c30leitor .orig{display:inline-block;padding:4px 0;font-size:12px;color:inherit;text-underline-offset:3px}
#c30leitor .orig:focus-visible{outline:2px solid var(--somcor);outline-offset:2px}
#c30leitor .tempo{display:flex;align-items:center;gap:8px;margin-top:2px;font:11px ui-monospace,monospace}
#c30leitor input{flex:1;min-width:0;width:100%;height:24px;margin:0;accent-color:var(--somcor);cursor:pointer}
#c30leitor .comandos{display:flex;align-items:center;gap:6px;padding:0 14px 12px}
#c30leitor .comandos button{flex:none;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:none;color:inherit;cursor:pointer}
#c30leitor .comandos [data-a=toca]{background:var(--sombot);color:var(--sombotx)}
#c30leitor .comandos svg{width:20px;height:20px}
#c30leitor .comandos label{display:flex;flex:1;min-width:0;align-items:center;gap:8px;margin-left:10px}
#c30leitor .comandos label svg{flex:none;width:18px;height:18px}
.c30somBtn{position:relative}
.c30somBtn.ligada:after{content:"";position:absolute;top:4px;right:4px;width:7px;height:7px;border-radius:50%;background:var(--somcor)}
/* telemóvel: a barra do jogo não cabe toda; a música vem primeiro e os restantes botões alcançam-se a deslizar */
@media(max-width:560px){.play-bar .bar-actions{flex:1 1 0;min-width:0;overflow-x:auto;scrollbar-width:none;justify-content:flex-start}.play-bar .bar-actions::-webkit-scrollbar{display:none}.play-bar .bar-actions>*{flex:none}.play-bar .bar-left{flex:none;max-width:45%}.play-bar .c30somBtn{order:-1}.play-bar .session-time{display:none}}
.top-right .c30somBtn{display:inline-flex;align-items:center;gap:7px;cursor:pointer}
` + (max ? `
:root{--somcor:#ff3d8b;--sombot:#ffe14a;--sombotx:#17104a}
#c30som h2{font:800 22px/1.1 var(--disp);letter-spacing:-.03em;margin:0 0 14px}
#c30som .row{gap:16px}
#c30som .faixa{display:block;padding:0;border-radius:20px;overflow:hidden;background:var(--panel);box-shadow:0 0 0 2px #ffffff24;transition:transform .2s,box-shadow .2s}
#c30som .capa{aspect-ratio:1.5}
#c30som .txt{display:block;padding:12px 14px 14px}
#c30som .faixa b{font:800 15px/1.2 var(--disp);letter-spacing:-.02em}
#c30som .faixa small{margin-top:4px;font-size:13px;color:var(--mute)}
#c30som .tocar{right:12px;bottom:12px;width:44px;height:44px;background:var(--yel);color:#17104a;box-shadow:0 6px 20px #0008}
#c30som .faixa.on{box-shadow:0 0 0 3px var(--cor)}
@media(hover:hover){#c30som .faixa:hover{transform:translateY(-4px);box-shadow:0 0 0 3px var(--cor),0 18px 40px #0007}#c30leitor button:not([data-a=toca]):hover{background:#ffffff24}}
#c30leitor{border-radius:22px;border:1px solid #ffffff3d;background:linear-gradient(180deg,#2a1f78,#1b1550);color:#fff}
#c30leitor header b{font:800 13px/1.2 var(--disp)}
#c30leitor .nome{font:800 16px/1.25 var(--disp);letter-spacing:-.02em}
.top-right .c30somBtn{padding:8px 14px;border-radius:999px;border:1px solid var(--line);background:#ffffff14;color:#fff;font:600 13px/1.2 var(--body)}
@media(max-width:980px){html:not(.c30playing) #c30leitor{bottom:calc(96px + env(safe-area-inset-bottom,0px))}}
@media(max-width:780px){#c30som .row{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}#c30som .txt{padding:10px 12px 12px}#c30som .faixa b{font-size:13px}}
` : `
:root{--somcor:#c5f47c;--sombot:#c5f47c;--sombotx:#142018}
#c30som h2{margin:0 0 10px;font:600 10px ui-monospace,monospace;letter-spacing:2px;text-transform:uppercase;color:#9aa8a2}
#c30som .faixa{display:flex;align-items:center;gap:12px;padding:10px;border-radius:12px;border:1px solid #ffffff17;background:#ffffff07;transition:border-color .2s,transform .15s}
#c30som .capa{width:56px;height:56px;border-radius:8px;background:#172026}
#c30som .txt{min-width:0}
#c30som .faixa b{font-size:14px;line-height:1.2;font-weight:600;color:#edf0e9}
#c30som .faixa small{margin-top:3px;font-size:12px;line-height:1.35;color:#9aa8a2}
#c30som .tocar{inset:0;margin:auto;width:28px;height:28px;background:#0b1214c9;color:#c5f47c}
#c30som .tocar svg{width:13px;height:13px}
#c30som .faixa.on{border-color:var(--cor)}
#c30som .faixa:focus-visible{outline:2px solid #c5f47c;outline-offset:3px}
@media(hover:hover){#c30som .faixa:hover{border-color:var(--cor);transform:translateY(-1px)}#c30leitor button:not([data-a=toca]):hover{background:#ffffff14;color:#c5f47c}}
#c30leitor{border-radius:14px;border:1px solid #ffffff25;background:#101b21;color:#e8eee8}
#c30leitor header b{font:600 10px ui-monospace,monospace;letter-spacing:2px;text-transform:uppercase;color:#9aa8a2}
#c30leitor .nome{font-size:16px;font-weight:600}
.top-right .c30somBtn{padding:7px 12px;border-radius:6px;border:1px solid #ffffff24;background:#ffffff0c;color:#dfe8e0;font-size:12px}
@media(hover:hover){.top-right .c30somBtn:hover{border-color:#c5f47c88;color:#c5f47c}}
@media(max-width:1100px){#c30som .row{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:500px){#c30som .faixa{padding:8px;gap:9px}#c30som .capa{width:44px;height:44px}#c30som .faixa b{font-size:12.5px}#c30som .faixa small{font-size:11px}}
`);
  document.head.appendChild(css);

  const NOTA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>';
  const sec = document.createElement('section');
  sec.id = 'c30som'; sec.setAttribute('aria-labelledby', 'c30somT');
  sec.innerHTML = '<h2 id="c30somT">Banda sonora</h2><div class="row">' + FAIXAS.map((f, i) => {
    const dentro = `<span class="capa"><img src="musica/${f.f}.jpg" alt="" width="400" height="400" loading="lazy" decoding="async"><span class="tocar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></span><span class="txt"><b>${f.nome}</b><small>${f.mp3 ? 'Versão da Central' : 'Ouvir no Suno ↗'}</small></span>`;
    return f.mp3 ? `<button type="button" class="faixa" data-faixa="${i}" style="--cor:${f.cor}" aria-label="Ouvir ${f.nome}">${dentro}</button>`
      : `<a class="faixa" href="https://suno.com/song/${f.suno}" target="_blank" rel="noopener noreferrer" style="--cor:${f.cor}" aria-label="Ouvir ${f.nome} no Suno (abre noutro separador)">${dentro}</a>`;
  }).join('') + '</div>';
  ($('c30portas') || hero).after(sec);

  if (!haSom) return; // sem ficheiros não há leitor

  const ico = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const bt = (a, t, d) => `<button type="button" data-a="${a}" title="${t}" aria-label="${t}">${ico(d)}</button>`;
  const PLAY = 'M8 5v14l11-7z', PAUSA = 'M8 5v14M16 5v14';
  const leitor = document.createElement('aside');
  leitor.id = 'c30leitor'; leitor.setAttribute('aria-label', 'Leitor de música');
  leitor.innerHTML = '<header><b>Banda sonora</b>' + bt('min', 'Esconder o leitor (a música continua)', 'm6 9 6 6 6-6') + bt('fim', 'Desligar a música', 'M6 6l12 12M18 6 6 18') +
    '</header><div class="corpo"><img alt=""><div><span class="nome"></span><span class="estilo" role="status"></span><a class="orig" target="_blank" rel="noopener noreferrer">Ouvir a original no Suno ↗</a><div class="tempo"><span>0:00</span><input type="range" min="0" max="100" step="any" value="0" aria-label="Posição na música"><span>0:00</span></div></div></div><div class="comandos">' +
    bt('ant', 'Música anterior', 'M18 6v12l-9-6zM6 6v12') + bt('toca', 'Tocar', PLAY) + bt('seg', 'Música seguinte', 'M6 6v12l9-6zM18 6v12') +
    '<label title="Volume da música">' + ico('M4 9.5v5h3.5L12 18V6L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11') + '<input type="range" min="0" max="1" step="0.01" value="0.5" aria-label="Volume da música"></label></div>';
  document.body.appendChild(leitor);
  const q = s => leitor.querySelector(s);
  const pos = q('.tempo input'), vol = q('label input'), [agora, total] = leitor.querySelectorAll('.tempo span'), toca = q('[data-a=toca]');

  const audio = new Audio(); audio.preload = 'none'; audio.volume = .5; // a meio, para se ouvir também o jogo
  let atual = -1;
  const botoes = [];
  const aJogar = () => html.classList.contains('c30playing');
  const mmss = t => Number.isFinite(t) ? Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0') : '0:00';
  function marcar() {
    const a = atual >= 0 && !audio.paused;
    sec.querySelectorAll('.faixa').forEach((b, i) => {
      if (!FAIXAS[i].mp3) return; const esta = i === atual; b.classList.toggle('on', esta);
      b.querySelector('path').setAttribute('d', esta && a ? 'M7 5h4v14H7zM13 5h4v14h-4z' : PLAY);
      b.setAttribute('aria-label', (esta && a ? 'Pausar ' : 'Ouvir ') + FAIXAS[i].nome);
    });
    toca.querySelector('path').setAttribute('d', a ? PAUSA : PLAY);
    toca.title = a ? 'Pausar' : 'Tocar'; toca.setAttribute('aria-label', toca.title);
    botoes.forEach(b => b.classList.toggle('ligada', a));
  }
  // em ecrã inteiro só se vê o que está dentro do jogo, por isso o leitor muda-se para lá
  const casa = () => { const c = document.fullscreenElement || document.body; if (leitor.parentNode !== c) c.appendChild(leitor); };
  function mostrar(sim) {
    casa(); leitor.classList.toggle('aberto', sim);
    botoes.forEach(b => b.setAttribute('aria-expanded', String(sim)));
    if (!sim && aJogar()) try { $('gameFrame').focus(); } catch (_) {} // as teclas voltam ao jogo
  }
  const falhou = () => { if (atual >= 0) q('.estilo').textContent = 'Não deu para tocar. Vê a internet e tenta outra vez.'; marcar(); };
  function tocar() {
    if (audio.error) audio.load();
    q('.estilo').textContent = FAIXAS[atual].estilo;
    audio.play().catch(e => { if (e.name !== 'AbortError') falhou(); });
  }
  function escolher(i, passo = 1) {
    const n = FAIXAS.length; i = (i + n) % n;
    while (!FAIXAS[i].mp3) i = (i + passo + n) % n;
    const f = FAIXAS[atual = i];
    audio.src = `musica/${f.f}.mp3`;
    q('.corpo img').src = `musica/${f.f}.jpg`; q('.nome').textContent = f.nome; q('.orig').href = 'https://suno.com/song/' + f.suno;
    pos.value = 0; agora.textContent = total.textContent = '0:00';
    if ('mediaSession' in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: f.nome, artist: max ? 'Central 30 MAX' : 'Central 30', artwork: [{ src: `musica/${f.f}.jpg`, sizes: '400x400', type: 'image/jpeg' }] });
    tocar();
  }
  const alternarSom = () => { if (audio.paused) tocar(); else audio.pause(); };
  function desligar() { audio.pause(); atual = -1; audio.removeAttribute('src'); audio.load(); marcar(); mostrar(false); }

  for (const t of ['play', 'pause']) audio.addEventListener(t, marcar);
  audio.addEventListener('error', falhou);
  audio.addEventListener('ended', () => escolher(atual + 1));
  audio.addEventListener('loadedmetadata', () => { total.textContent = mmss(audio.duration); });
  audio.addEventListener('timeupdate', () => { agora.textContent = mmss(audio.currentTime); if (audio.duration) pos.value = audio.currentTime / audio.duration * 100; });
  pos.addEventListener('input', () => { if (audio.duration) audio.currentTime = pos.value / 100 * audio.duration; });
  vol.addEventListener('input', () => { audio.volume = +vol.value; });
  if ('mediaSession' in navigator) for (const [a, d] of [['previoustrack', -1], ['nexttrack', 1]]) try { navigator.mediaSession.setActionHandler(a, () => { if (atual >= 0) escolher(atual + d, d); }); } catch (_) {}

  sec.addEventListener('click', e => {
    const b = e.target.closest('[data-faixa]'); if (!b) return;
    if (+b.dataset.faixa === atual) alternarSom(); else escolher(+b.dataset.faixa);
    mostrar(true);
  });
  leitor.addEventListener('click', e => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'ant') escolher(atual - 1, -1); else if (a === 'seg') escolher(atual + 1); else if (a === 'toca') alternarSom(); else if (a === 'min') mostrar(false); else if (a === 'fim') desligar();
  });
  // as teclas usadas no leitor não chegam aos atalhos da Central
  leitor.addEventListener('keydown', e => { if (e.key !== 'Escape') e.stopPropagation(); });
  document.addEventListener('fullscreenchange', casa);
  function alternar() {
    if (leitor.classList.contains('aberto')) return mostrar(false);
    if (atual < 0) escolher(0);
    mostrar(true);
  }
  function botao(onde, antes, texto) {
    if (!onde) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'c30somBtn'; b.title = 'Música'; b.setAttribute('aria-label', 'Música'); b.setAttribute('aria-expanded', 'false');
    b.innerHTML = NOTA + (texto ? '<span>Música</span>' : '');
    b.addEventListener('click', alternar);
    onde.insertBefore(b, antes); botoes.push(b);
  }
  const topo = document.querySelector('.top-right'), barra = document.querySelector('.bar-actions');
  botao(topo, topo && topo.firstChild, true);
  botao(barra, $('helpButton'), false);

  // ao abrir um jogo o leitor recolhe-se, mas a música continua
  let jogava = aJogar();
  new MutationObserver(() => { const j = aJogar(); if (j === jogava) return; jogava = j; if (j) mostrar(false); }).observe(html, { attributes: true, attributeFilter: ['class'] });
})();
