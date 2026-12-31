// Música de fundo: reprodução contínua, com preparação da próxima faixa.
// Mantém o volume geral e a pausa da Central. Não altera as músicas dos jogos.
(() => {
  'use strict';
  const FAIXAS = ['nitro-drift', 'corre-o-sinal', 'drift-da-noite'];
  const VOLUME = .4;
  const TEM_MUSICA = new Set(['pn', 'sr', 'rs', 'be', 'cr']);
  const COMECA = {};
  for (const [i, ids] of [[0, 'mr sl kt dr mo tx la pr bb bq sk f5'], [2, 'cl bf aa pl ns ab mt']]) for (const id of ids.split(' ')) COMECA[id] = i;

  let jogo = null, sessao = null, faixa = 0, som = null, proximo = null, voz = null, ponto = 0;
  let pedido = null, geracao = 0, esperar = 0, ultimaRetoma = 0, falhas = 0;
  const mod = (x, d) => ((x % d) + d) % d;
  const getJogo = () => { try { return active && !returning ? active.id : null; } catch (_) { return null; } };
  const getSessao = () => { try { return activeSession; } catch (_) { return null; } };
  const aTocar = () => { try { return !!active && !returning && !paused && !modalOpen && !document.hidden && document.getElementById('loader').hidden; } catch (_) { return false; } };
  const desligar = v => { try { v.f.disconnect(); } catch (_) {} try { v.g.disconnect(); } catch (_) {} };
  const posicao = v => mod(v.offset + Math.max(0, v.ctx.currentTime - v.inicio), v.buf.duration);

  function parar(guardar = true, fade = .12) {
    if (!voz) return;
    const v = voz; voz = null;
    if (guardar) ponto = posicao(v);
    v.f.onended = () => desligar(v);
    const t = v.ctx.currentTime;
    try {
      if (v.ctx.state !== 'running' || fade <= 0) { v.f.stop(); desligar(v); return; }
      if (v.g.gain.cancelAndHoldAtTime) v.g.gain.cancelAndHoldAtTime(t);
      else { const value = v.g.gain.value; v.g.gain.cancelScheduledValues(t); v.g.gain.setValueAtTime(value, t); }
      v.g.gain.linearRampToValueAtTime(0, t + fade);
      v.f.stop(t + fade + .01);
    } catch (_) { try { v.f.stop(); } catch (_) {} desligar(v); }
  }

  function tocar(buf, offset = 0, fade = .22) {
    const ctx = audio;
    let v;
    try {
      const f = ctx.createBufferSource(), g = ctx.createGain();
      f.buffer = buf; f.loop = true; f.connect(g); g.connect(master);
      const inicio = ctx.currentTime;
      v = { f, g, ctx, buf, inicio, offset: mod(offset, buf.duration) };
      g.gain.setValueAtTime(0, inicio); g.gain.linearRampToValueAtTime(VOLUME, inicio + fade);
      f.onended = () => {
        if (voz === v) { ponto = posicao(v); voz = null; }
        desligar(v);
      };
      f.start(0, v.offset);
      voz = v; return true;
    } catch (_) { if (v) desligar(v); return false; }
  }

  function descodificar(ctx, dados) {
    return new Promise((ok, erro) => {
      try { const p = ctx.decodeAudioData(dados, ok, erro); if (p && p.then) p.then(ok, erro); }
      catch (e) { erro(e); }
    });
  }

  async function carregar(n) {
    if (pedido || Date.now() < esperar) return;
    const token = { geracao, controller: new AbortController() };
    pedido = token;
    const timeout = setTimeout(() => token.controller.abort(), 28000);
    try {
      const r = await fetch('musica/' + FAIXAS[n] + '.mp3', { signal: token.controller.signal, cache: 'force-cache' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const dados = await r.arrayBuffer();
      if (token.geracao !== geracao) return;
      let buf;
      // iPad: descodifica a 24 kHz para limitar a memória mesmo com duas faixas.
      if (typeof OfflineAudioContext !== 'undefined' && matchMedia('(pointer:coarse)').matches) {
        try { buf = await descodificar(new OfflineAudioContext(2, 1, 24000), dados.slice(0)); } catch (_) {}
      }
      if (!buf) buf = await descodificar(audio, dados);
      if (token.geracao !== geracao) return;
      if (!buf || !Number.isFinite(buf.duration) || buf.duration <= 0) throw new Error('Faixa sem duração válida');
      if (!som && n === faixa) som = buf;
      else if (n === (faixa + 1) % FAIXAS.length) proximo = buf;
      falhas = 0; esperar = 0;
    } catch (_) {
      if (token.geracao !== geracao) return;
      // Se não houver próxima faixa, a atual continua em loop. Se ainda não há
      // música, tenta outra em vez de ficar preso a um ficheiro indisponível.
      if (!som) { faixa = (faixa + 1) % FAIXAS.length; falhas++; }
      esperar = Date.now() + (som ? 5000 : Math.min(12000, falhas * 1500));
    } finally { clearTimeout(timeout); if (pedido === token) pedido = null; }
  }

  function mudar(id, session) {
    geracao++; if (pedido) pedido.controller.abort(); pedido = null;
    parar(false); jogo = id; sessao = session; faixa = COMECA[id] ?? 1;
    som = proximo = null; ponto = esperar = falhas = 0;
  }

  function atualizar() {
    const id = getJogo(), session = getSessao();
    if (id !== jogo || session !== sessao) mudar(id, session);
    if (!id || TEM_MUSICA.has(id)) return;
    if (document.hidden || !aTocar()) {
      parar();
      // Carrega a primeira música durante o ecrã de carregamento.
      if (!document.hidden && !som && audio && audio.state !== 'closed' && !document.getElementById('loader').hidden) carregar(faixa);
      return;
    }
    if (!audio || !master || audio.state === 'closed') { initAudio(); return; }
    if (audio.state !== 'running') {
      // Safari/iPad pode interromper o AudioContext ao mudar de app ou de saída de som.
      if (Date.now() - ultimaRetoma > 1800) { ultimaRetoma = Date.now(); initAudio(); }
      return;
    }
    if (voz && voz.ctx !== audio) parar();
    if (!som) { carregar(faixa); return; }
    if (!voz) { if (!tocar(som, ponto)) return; }
    const restante = som.duration - posicao(voz);
    // Só mantém duas faixas na memória, e prepara a seguinte antes do fim.
    if (!proximo && restante < 40) carregar((faixa + 1) % FAIXAS.length);
    if (proximo && restante < .65) {
      const anterior = voz, novo = proximo;
      // Arranca a próxima antes de desligar a anterior; se falhar, o loop continua.
      if (tocar(novo, 0, .35)) {
        const atual = voz; voz = anterior; parar(false, .35); voz = atual;
        faixa = (faixa + 1) % FAIXAS.length; som = novo; proximo = null; ponto = 0;
      }
    }
  }

  function tick() { try { atualizar(); } catch (_) { /* O jogo continua e o leitor volta a tentar. */ } }
  function acordar() { if (getJogo() && !document.hidden) { try { initAudio(); } catch (_) {} tick(); } }
  setInterval(tick, 100);
  for (const ev of ['pointerdown', 'touchend', 'keydown', 'focus', 'pageshow', 'online']) addEventListener(ev, acordar, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) parar(); else acordar(); });
  addEventListener('pagehide', () => parar(), true);
})();
