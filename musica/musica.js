// Música de fundo dos jogos: começa sozinha quando o jogo abre, para na pausa e ao sair. Não há leitor nem botões.
// Passa pelo som da Central, por isso obedece ao «Volume geral» das Definições.
(() => {
  'use strict';
  const FAIXAS = ['nitro-drift', 'corre-o-sinal', 'drift-da-noite', 'treme-a-cidade'];
  const VOLUME = .4; // baixa o suficiente para se ouvirem os sons do jogo
  // estes já têm música ou rádio própria
  const TEM_MUSICA = new Set(['pn', 'sr', 'rs', 'be', 'cr']);
  // por onde começa cada jogo; os que não estão aqui começam pela «corre-o-sinal»
  const COMECA = {};
  for (const [i, ids] of [[0, 'mr sl kt dr mo tx la pr'], [2, 'cl bf aa pl ns'], [3, 'ab bb bq sk pe f5 bw ah mt']]) for (const id of ids.split(' ')) COMECA[id] = i;

  let jogo = null, faixa = 0, som = null, somDe = -1, fonte = null, ganho = null, inicio = 0, ponto = 0, aCarregar = false, esperar = 0;
  const aTocar = () => { try { return !!active && !returning && !paused && !modalOpen && !document.hidden && document.getElementById('loader').hidden; } catch (_) { return false; } };

  function parar() {
    if (!fonte) return;
    const f = fonte, g = ganho, t = audio.currentTime;
    ponto += t - inicio; fonte = null; f.onended = null;
    g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, .05); f.stop(t + .3);
  }
  function tocar() {
    fonte = audio.createBufferSource(); ganho = audio.createGain();
    fonte.buffer = som; fonte.connect(ganho); ganho.connect(master);
    const t = audio.currentTime;
    ganho.gain.setValueAtTime(0, t); ganho.gain.linearRampToValueAtTime(VOLUME, t + .8);
    fonte.onended = () => { fonte = null; ponto = 0; faixa = (faixa + 1) % FAIXAS.length; };
    inicio = t; fonte.start(0, ponto);
  }
  async function carregar() {
    const n = faixa; aCarregar = true;
    try {
      const r = await fetch(`musica/${FAIXAS[n]}.mp3`);
      if (!r.ok) throw new Error(r.status);
      const b = await r.arrayBuffer();
      // em telemóvel e iPad guarda-se o som a 24 kHz, para ocupar metade da memória
      let ctx = audio; if (matchMedia('(pointer:coarse)').matches) try { ctx = new OfflineAudioContext(2, 1, 24000); } catch (_) {}
      som = await new Promise((ok, erro) => { const p = ctx.decodeAudioData(b, ok, erro); if (p) p.catch(erro); }); // o Safari antigo só aceita as funções
      somDe = n;
    } catch (_) { esperar = Date.now() + 15000; } // sem internet: o jogo segue sem música e tenta-se outra vez mais tarde
    aCarregar = false;
  }
  setInterval(() => {
    let id = null; try { id = active && !returning ? active.id : null; } catch (_) {}
    if (id !== jogo) {
      parar(); jogo = id; ponto = 0; esperar = 0;
      if (id) faixa = COMECA[id] ?? 1; else { som = null; somDe = -1; } // liberta a memória
    }
    if (!id || TEM_MUSICA.has(id)) return;
    if (!aTocar()) return parar();
    if (fonte || aCarregar || Date.now() < esperar || !audio || !master || audio.state !== 'running') return;
    if (somDe === faixa) tocar(); else carregar();
  }, 200);
})();
