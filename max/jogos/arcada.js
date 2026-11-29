(() => {
  const mode = document.body.dataset.mode;
  const canvas = document.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const hud = document.querySelector('#hud');
  const state = document.querySelector('#state');
  const start = document.querySelector('#start');
  const pause = document.querySelector('#pause');
  const lanes = [180, 360, 540];
  const colors = ['#64e5ff', '#ffc95c', '#e68bff', '#9afb9b'];
  const shapes = ['●', '◆', '▲', '■'];
  const random = n => Math.floor(Math.random() * n);
  let phase = 'intro', paused = false, score = 0, elapsed = 0;
  let tick = 0, target = 0, keeper = 360, shot = null;
  let sequence = [], slot = 0;
  let last = performance.now();

  function reset() {
    phase = mode === 'sequence' ? 'show' : 'play';
    paused = false;
    score = elapsed = tick = slot = 0;
    target = random(3);
    keeper = 360;
    shot = null;
    sequence = Array.from({ length: 3 }, () => random(4));
    state.textContent = mode === 'sequence' ? 'Memoriza a sequência.' : 'Partida a decorrer.';
    start.textContent = 'Recomeçar';
    pause.textContent = 'Pausa';
  }

  function finish(message) {
    phase = 'end';
    state.textContent = message + ' Pontuação: ' + score + '.';
    start.textContent = 'Jogar outra vez';
  }

  function setPause(force) {
    if (phase === 'intro' || phase === 'end') return;
    paused = force ?? !paused;
    pause.textContent = paused ? 'Continuar' : 'Pausa';
  }

  function action(index) {
    if (paused || phase !== 'play' || index >= (mode === 'sequence' ? 4 : 3)) return;
    if (mode === 'goal' && !shot && elapsed < 35) {
      const good = index === target && Math.abs(keeper - lanes[index]) > 63;
      shot = { index, good, time: 0 };
    } else if (mode === 'sequence') {
      if (index !== sequence[slot]) {
        finish('A luz certa era ' + shapes[sequence[slot]] + '.');
        return;
      }
      slot++;
      state.textContent = slot + ' de ' + sequence.length + ' certos.';
      if (slot === sequence.length) {
        score++;
        if (score === 10) {
          finish('Completaste as dez rondas!');
          return;
        }
        sequence.push(random(4));
        slot = tick = 0;
        phase = 'show';
        state.textContent = 'Nova sequência. Memoriza as luzes.';
      }
    }
  }

  function update(dt) {
    tick += dt;
    if (mode === 'sequence') {
      if (phase === 'show' && tick >= sequence.length * 0.7) {
        phase = 'play';
        state.textContent = 'Repete a sequência pela mesma ordem.';
      }
      return;
    }
    elapsed += dt;
    if (elapsed >= 35 && !shot) {
      finish('Fim do tempo!');
      return;
    }
    if (!shot) keeper = 360 + Math.sin(elapsed * 2.7) * 210;
    else {
      shot.time += dt;
      if (shot.time >= .42) {
        if (shot.good) score++;
        state.textContent = shot.good ? 'Golo!' : 'Falhaste! Mira no alvo quando o guarda-redes sair da frente.';
        target = (target + 1 + random(2)) % 3;
        shot = null;
      }
    }
  }

  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }

  function circle(x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  function label(value, x, y, color = '#fff', size = 24) {
    ctx.fillStyle = color;
    ctx.font = 'bold ' + size + 'px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText(value, x, y);
  }

  function draw() {
    if (mode === 'goal') {
      rect(0, 0, 720, 400, '#145746');
      for (let x = 0; x < 720; x += 144) rect(x, 0, 72, 400, '#1d6a53');
      rect(102, 65, 516, 142, '#e1eee6');
      rect(110, 73, 500, 126, '#184538');
      for (let x = 125; x < 610; x += 24) rect(x, 73, 1, 126, '#54937f');
      for (let y = 82; y < 199; y += 18) rect(110, y, 500, 1, '#54937f');
      circle(lanes[target], 127, 35, '#ffd951');
      circle(lanes[target], 127, 23, '#8e4e13');
      circle(lanes[target], 127, 10, '#ffd951');
      rect(keeper - 40, 148, 80, 19, '#60d3ff');
      circle(keeper, 135, 12, '#e5b584');
      rect(keeper - 15, 144, 30, 44, '#60d3ff');
      const progress = shot ? shot.time / .42 : 0;
      const x = shot ? 360 + (lanes[shot.index] - 360) * progress : 360;
      circle(x, 322 - 195 * progress, 15 - 7 * progress, '#fff');
      circle(x, 322 - 195 * progress, 5, '#182032');
    } else {
      rect(0, 0, 720, 400, '#171430');
      const lit = phase === 'show' && tick % .7 < .49 ? sequence[Math.floor(tick / .7)] : -1;
      colors.forEach((color, i) => {
        const x = 175 + 240 * (i % 2);
        const y = 48 + 165 * Math.floor(i / 2);
        rect(x, y, 130, 130, color);
        if (lit !== i && phase !== 'intro') rect(x + 4, y + 4, 122, 122, '#292246');
        label(shapes[i], x + 65, y + 81, lit === i || phase === 'intro' ? '#211638' : color, 48);
      });
    }
    if (paused) {
      rect(0, 0, 720, 400, '#101022dd');
      label('Em pausa', 360, 210, '#fff', 38);
    }
    const time = Math.max(0, Math.ceil(35 - elapsed));
    const status = mode === 'sequence' ? 'Rondas: ' + score + '/10' :
      'Pontos: ' + score + '  ·  ' + time + ' s';
    if (hud.textContent !== status) hud.textContent = status;
  }

  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    if (!paused && (phase === 'show' || phase === 'play')) update(dt);
    draw();
    requestAnimationFrame(frame);
  }

  start.onclick = reset;
  pause.onclick = () => setPause();
  document.querySelectorAll('[data-action]').forEach(button => {
    button.onclick = () => action(Number(button.dataset.action));
  });
  addEventListener('keydown', event => {
    if (event.repeat) return;
    const index = ['1', '2', '3', '4'].indexOf(event.key);
    if (index >= 0) action(index);
    if (event.key.toLowerCase() === 'p' || event.key === 'Escape') setPause();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) setPause(true);
  });
  window.C30pause = setPause;
  window.C30isPaused = () => paused;
  requestAnimationFrame(frame);
})();
