(() => {
  'use strict';
  const T = window.THREE;
  const host = document.querySelector('#scene');
  const hud = document.querySelector('#hud');
  const status = document.querySelector('#status');
  const start = document.querySelector('#start');
  const pause = document.querySelector('#pause');
  const mode = document.body.dataset.game;
  const buttons = Array.from(document.querySelectorAll('[data-action]'));
  const held = new Set();
  const pointers = new Map();
  const keys = new Map();
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  } catch {
    status.textContent = 'O browser não conseguiu iniciar o 3D (WebGL).';
    start.disabled = pause.disabled = true;
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputEncoding = T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
  host.append(renderer.domElement);
  const scene = new T.Scene();
  const world = new T.Group();
  scene.add(world);
  const camera = new T.PerspectiveCamera(54, 1, .1, 400);
  scene.add(new T.HemisphereLight(0xdcefff, 0x55537d, 1.15));
  const sun = new T.DirectionalLight(0xffe4be, 1.15);
  sun.position.set(-12, 23, 13);
  scene.add(sun);const rimLight=new T.DirectionalLight(0x75b9ff,.6);rimLight.position.set(12,6,-18);scene.add(rimLight);
  const mats = new Map();
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const crystalGeometry = new T.OctahedronGeometry(.52);
  const bankGeometry = new T.ConeGeometry(1, 1, 5);
  const unitCylinder = new T.CylinderGeometry(1, 1, 1, 16);
  const roundedGeometry=new T.SphereGeometry(1,20,12);
  const difficulty = document.createElement('select');difficulty.id='difficulty';difficulty.setAttribute('aria-label','Dificuldade');difficulty.innerHTML='<option value="0">Fácil</option><option value="1" selected>Normal</option><option value="2">Difícil</option>';start.parentNode.insertBefore(difficulty,start);const level=()=>Number(difficulty.value);
  const instructions=status.textContent;
  const title=document.querySelector('h1').textContent;
  const guide=document.createElement('div');guide.className='arcade-intro';
  const pictures={rally:'grande-premio-da-serra',platforms:'ilhas-do-ceu'};
  const pic=document.createElement('img');pic.alt='Imagem original de '+title;pic.src=new URL('../img/'+pictures[mode]+'.jpg',document.baseURI).href;guide.append(pic);
  const panel=document.createElement('div');panel.className='arcade-intro-panel';const heading=document.createElement('h2');heading.textContent=title;panel.append(heading);const sub=document.createElement('p');sub.textContent='Escolhe a dificuldade';panel.append(sub);const go=document.createElement('button');go.type='button';go.textContent='Começar partida ▶';go.onclick=()=>start.click();panel.append(go);guide.append(panel);host.append(guide);
  const extra=document.createElement('div');extra.className='arcade-extra';extra.hidden=true;host.append(extra);
  const meter=document.createElement('div');meter.className='arcade-meter';const fill=document.createElement('i');meter.append(fill);extra.append(meter);const info=document.createElement('b');extra.append(info);
  function showMeter(value,label){extra.hidden=false;fill.style.width=clamp(value,0,100)+'%';info.textContent=label;}
  function hideMeter(){extra.hidden=true;}


  function mesh(geometry, color, x, y, z, sx, sy, sz, parent = world) {
    if (!mats.has(color)) mats.set(color, new T.MeshStandardMaterial({ color, roughness: .71 }));
    const object = new T.Mesh(geometry, mats.get(color));
    object.position.set(x, y, z);
    object.scale.set(sx, sy, sz);
    parent.add(object);
    return object;
  }

  const box = (...args) => mesh(unitBox, ...args);
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  let game, playing = false, paused = false, dirty = true, previous = performance.now();

  function atmosphere(color, near, far) {
    scene.background = new T.Color(color);
    scene.fog = new T.Fog(color, near, far);
  }

  function end(text) {
    playing = false;
    release();
    status.textContent = text;
    start.textContent = 'Jogar outra vez';hideMeter();guide.hidden=false;sub.textContent=text;go.textContent='Jogar novamente ▶';
    difficulty.disabled=false;paused=false;
    pause.disabled = true;
  }

  function car() {
    const model = new T.Group();
    world.add(model);
    box(0x1f2b46, 0, .34, 0, 1.75, .43, 3.1, model);
    mesh(roundedGeometry,0xff674c,0,.61,0,.96,.29,1.56,model);box(0xff674c,0,.49,0,1.66,.25,2.7,model);
    mesh(roundedGeometry,0x203f5a,0,.88,.13,.69,.38,.84,model);
    mesh(roundedGeometry,0xff674c,0,1.1,.22,.61,.09,.63,model);
    box(0xe63c31,0,.79,-.98,1.58,.16,.88,model);box(0xff8961,0,.72,1.13,1.6,.18,.64,model);box(0x1c2436,0,.38,1.56,1.52,.14,.12,model);box(0x1d3149,0,1.01,-.33,1.17,.23,.09,model);
    for(const x of [-.79,.79]){box(0x242a35,x,.88,.13,.14,.12,.27,model);box(0x101c29,x,.69,.65,.045,.11,.34,model);}
    for (const x of [-.9, .9]) {
      for (const z of [-.93, .93]) {
        const wheel = mesh(unitCylinder, 0x12151d, x, .3, z, .39, .28, .39, model);
        wheel.rotation.z = Math.PI / 2;
        const rim=mesh(unitCylinder,0xb7c9d4,x*1.14,.3,z,.23,.08,.23,model);rim.rotation.z=Math.PI/2;
      }
      box(0xffedbd, x * .64, .58, -1.49, .32, .12, .07, model);
      box(0xff342a, x * .64, .56, 1.49, .32, .12, .07, model);
    }
    return model;
  }

  function rally() {
    atmosphere(0xa3c9e2, 95, 220);
    box(0x6e8b57, 0, -.3, 0, 220, .5, 190);
    const tau = Math.PI * 2;
    const laneWidth = 3;
    const sectors = 128;
    const tree = new T.ConeGeometry(1, 1, 7);
    const vertices = [];
    const indices = [];
    function point(turn, lane = 0) {
      const a = tau * turn;
      return new T.Vector3((33 + lane) * Math.sin(a), 0, (24 + lane) * Math.cos(a));
    }
    function ribbon(inner, outer, y, color) {
      vertices.length = indices.length = 0;
      for (let i = 0; i <= sectors; i++) {
        const a = point(i / sectors, inner);
        const b = point(i / sectors, outer);
        vertices.push(a.x, y, a.z, b.x, y, b.z);
        if (i < sectors) {
          const k = i * 2;
          indices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
        }
      }
      const surface = new T.BufferGeometry();
      surface.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
      surface.setIndex(indices);
      surface.computeVertexNormals();
      const road = mesh(surface, color, 0, 0, 0, 1, 1, 1);
      road.material.side = T.DoubleSide;
      road.userData.disposeGeometry = true;
    }
    ribbon(-5.05, 5.05, .02, 0x404448);
    ribbon(-5.05, -4.85, .034, 0xfbe1bd);
    ribbon(4.85, 5.05, .034, 0xfbe1bd);
    ribbon(5.25, 5.48, .42, 0xc1d0ce);
    for (let i = 0; i < 64; i++) {
      const at = i / 64;
      const a = point(at, 1.5), b = point(at, -1.5), next = point(at + .004);
      const angle = Math.atan2(next.x - a.x, next.z - a.z);
      for (const p of [a, b]) box(0xc1c7c6, p.x, .042, p.z, .085, .024, 1.47).rotation.y = angle;
      if (i % 2 === 0) {
        const post = point(at, 5.35);
        box(0xadbfc0, post.x, .2, post.z, .14, .55, .16);
      }
    }
    for (let ix = 0; ix < 9; ix++) {
      for (let iz = 0; iz < 2; iz++) {
        box((ix + iz) % 2 ? 0x222839 : 0xffffff, (iz - .5) * .48, .051, 24 + (ix - 4) * 1.03, .48, .023, 1.03);
      }
    }
    for (let i = 0; i < 33; i++) {
      const p = point(i / 33, 9 + (i * 7 % 12));
      const h = 2.5 + (i * 6 % 11) * .44;
      box(0x73523b, p.x, h * .27, p.z, .45, h * .54, .45);
      const crown = mesh(tree, i % 2 ? 0x346b56 : 0x417853, p.x, h * .78, p.z, h * .34, h, h * .34);
      crown.userData.disposeGeometry = true;
    }
    for (const x of [-5.8, 5.8]) {
      box(0x2f6371, 0, 2.25, 24 + x, .43, 4.5, .43);
      box(0x9bdcdd, 0, 4.57, 24 + x, .75, .25, .75);
    }
    box(0x2f6371, 0, 4.42, 24, .52, .62, 12);
    for (let i = -4; i <= 4; i++) box(i % 2 === 0 ? 0xffdd81 : 0x4e8792, -.29, 4.43, 24 + i, .1, .23, .65);

    const player = car();
    const rivals = [0x56acf3, 0xf9cf58, 0x58d99f].map((color, i) => {
      const model = car();
      model.traverse(part => {
        if (part.material?.color.getHex() === 0xff674c) {
          if (!mats.has(color)) mats.set(color, new T.MeshStandardMaterial({ color }));
          part.material = mats.get(color);
        }
      });
      return { model, turn: -.012 + i * .017, lane: (i - 1) * laneWidth, speed: 0, top: 24.3 + i * 1.45 + level() * 2.25, finish: null };
    });
    let turn = -.047, lane = 0, targetLane = 0, speed = 0, boost = 100, time = 0, bump = 0;
    function place(model, pos, offset) {
      const a = point(pos, offset);
      const b = point(pos + .002, offset);
      model.position.copy(a);
      model.rotation.y = Math.atan2(a.x - b.x, a.z - b.z);
    }
    function follow() {
      place(player, turn, lane);
      const behind = point(turn - .034, lane * .77);
      const ahead = point(turn + .045, lane * .32);
      camera.position.set(behind.x, 5.3, behind.z);
      camera.lookAt(ahead.x, .35, ahead.z);
    }
    function position() { return 1 + rivals.filter(rival => rival.turn > turn).length; }
    rivals.forEach(rival => place(rival.model, rival.turn, rival.lane));
    follow();
    return {
      act(key) {
        if (key === 'left') targetLane = Math.max(-laneWidth, targetLane - laneWidth);
        if (key === 'right') targetLane = Math.min(laneWidth, targetLane + laneWidth);
      },
      tick(dt) {
        time += dt;
        bump = Math.max(0, bump - dt);
        const turbo = held.has('action') && speed > 8 && boost > 3;
        const braking = held.has('down');
        const throttle = held.has('up');
        if (turbo) boost = Math.max(0, boost - dt * 28);
        else boost = Math.min(100, boost + dt * 5);
        const acceleration = braking ? -24 : throttle ? (turbo ? 23 : 13) : -7;
        speed = clamp(speed + acceleration * dt, 0, turbo && !braking ? 42 : 34);
        lane += (targetLane - lane) * Math.min(1, dt * 6.4);
        const distancePerTurn = 181 + lane * tau;
        turn += speed * dt / distancePerTurn;
        for (const rival of rivals) {
          rival.speed = Math.min(rival.top + Math.sin(time * 1.2 + rival.lane) * 1.8, rival.speed + dt * 9);
          rival.turn += rival.speed * dt / (181 + rival.lane * tau);
          if (rival.turn >= 3 && rival.finish === null) rival.finish = time;
          const ahead = rival.turn - turn;
          if (bump === 0 && ahead > -.007 && ahead < .017 && Math.abs(lane - rival.lane) < 1.28 && speed > rival.speed) {
            speed = Math.max(0, rival.speed - 5);
            bump = .45;
            status.textContent = 'Toque num rival! Muda de faixa para ultrapassar.';
          }
          place(rival.model, rival.turn, rival.lane);
        }
        follow();
        showMeter(boost, 'Turbo ' + Math.floor(boost) + '%');
        if (turn >= 3) {
          const rank = 1 + rivals.filter(rival => rival.finish !== null && rival.finish <= time).length;
          end(rank + '.º lugar · Três voltas em ' + time.toFixed(1) + ' s.');
        }
      },
      stats: () => Math.min(3, Math.max(1, Math.floor(turn) + 1)) + '/3 voltas · ' + position() + '.º · ' + Math.round(speed * 3.6) + ' km/h'
    };
  }

  function platforms() {
    atmosphere(0x9ac7e2, 34, 116);
    box(0x4c91aa, 0, -4.2, -31, 136, .42, 152);
    for (let i = 0; i < 21; i++) {
      const x = (i % 2 ? 1 : -1) * (12 + i * 7 % 22);
      const z = -i * 4.6;
      const h = 4 + i * 3 % 12;
      mesh(bankGeometry, i % 3 ? 0x668575 : 0x8c9b84, x, h * .5 - 4.2, z, 3.5 + i % 4, h, 4.8);
    }
    const course = [
      [0, 0, 5, 5], [0,-6.3,4.7,4.9], [2.1,-12.8,4.5,4.8,1.3],
      [-.9,-19.3,4.8,4.8], [-2.1,-25.9,4.5,5.2,1.6], [0,-32.4,5.6,5.2],
      [2.2,-39.4,4.55,4.9,1.8], [0,-46.1,4.55,5], [-2.4,-53.1,4.75,5.1,1.45],
      [0,-60.2,4.9,5.2], [0,-67.5,5.5,5.5]
    ];
    const pads = course.map(([x, z, w, d, shift = 0], i) => {
      const model = new T.Group();
      world.add(model);
      model.position.set(x, 0, z);
      const checkpoint = i === 5 || i === 9;
      const color = checkpoint ? 0x55bd8f : shift ? 0xeaa760 : 0x6687b2;
      box(0x465e78, 0, -.65, 0, w - .22, 1.25, d - .22, model);
      box(color, 0, -.058, 0, w, .17, d, model);
      for (const side of [-1, 1]) box(checkpoint ? 0xabffbc : 0xd8effb, side * (w / 2 - .12), .013, 0, .11, .04, d - .21, model);
      if (shift) {
        for (let k = -1; k <= 1; k++) box(0xf6ce90, k * .72, .02, 0, .32, .04, .61, model);
      }
      const crystal = i > 0 && i < course.length - 1
        ? mesh(crystalGeometry, 0xffe185, 0, .78, 0, .65, .76, .65, model)
        : null;
      return { model, x, z, w, d, shift, checkpoint, crystal };
    });
    const finishZ = pads[pads.length - 1].z;
    for (const x of [-1.5, 1.5]) box(0x27755c, x, 1.36, finishZ, .21, 2.72, .23);
    box(0x76fbd0, 0, 2.67, finishZ, 3.3, .38, .24);
    const robot = new T.Group();
    world.add(robot);
    box(0xe9b459, 0, .59, 0, .74, .74, .63, robot);
    box(0x354a68, 0, .97, -.02, .66, .32, .53, robot);
    box(0x8ef1ff, 0, .97, -.292, .41, .12, .03, robot);
    for (const x of [-.24, .24]) box(0x344761, x, .18, 0, .25, .32, .55, robot);

    let x = 0, y = 0, z = 1.4, vy = 0, elapsed = 0, falls = 0, gems = 0;
    let floor = pads[0], saved = floor;
    function follow(dt) {
      robot.position.set(x, y, z);
      const destination = new T.Vector3(x * .63 + 3.3, 6.65 + Math.max(0, y) * .48, z + 8.8);
      camera.position.lerp(destination, Math.min(1, 8 * dt));
      camera.lookAt(x * .42, .2, z - 4);
    }
    const within = (pad, px = x, pz = z) => Math.abs(px - pad.model.position.x) <= pad.w / 2 + .19 &&
      Math.abs(pz - pad.z) <= pad.d / 2 + .19;
    follow(1);

    return {
      act(key) {
        if (key === 'action' && floor && within(floor)) {
          vy = 7.2;
          floor = null;
        }
      },
      tick(dt) {
        elapsed += dt;
        for (const pad of pads) {
          const previous = pad.model.position.x;
          pad.model.position.x = pad.x + Math.sin(elapsed * (.78 + level() * .46) + pad.z) * pad.shift;
          if (floor === pad) x += pad.model.position.x - previous;
          if (pad.crystal) {
            pad.crystal.rotation.y += 2.7 * dt;
            pad.crystal.position.y = .84 + .14 * Math.sin(elapsed * 3.4 + pad.z);
          }
        }
        const dx = Number(held.has('right')) - Number(held.has('left'));
        const dz = Number(held.has('down')) - Number(held.has('up'));
        const length = Math.max(1, Math.hypot(dx, dz));
        x += dx * 6.6 * dt / length;
        z += dz * 6.6 * dt / length;
        if (dx || dz) robot.rotation.y = Math.atan2(-dx, -dz);
        if (floor && !within(floor)) floor = null;
        if (!floor) {
          const oldY = y;
          vy -= 15.5 * dt;
          y += vy * dt;
          if (oldY >= 0 && y <= 0 && vy <= 0) {
            floor = pads.find(pad => within(pad)) || null;
            if (floor) {
              y = vy = 0;
              if (floor.checkpoint && floor !== saved) {
                saved = floor;
                status.textContent = 'Ponto de controlo ativado!';
              }
            }
          }
        }
        if (y < -3.7) {
          x = saved.model.position.x; z = saved.z; y = vy = 0; floor = saved;
          falls++;
          status.textContent = 'Voltaste ao último ponto de controlo.';
        }
        for (const pad of pads) {
          if (pad.crystal?.visible && Math.hypot(x - pad.model.position.x, z - pad.z) < .71 && y < 1.35 && y > -.4) {
            pad.crystal.visible = false;
            gems++;
          }
        }
        follow(dt);
        if (floor === pads[pads.length - 1] && Math.abs(z - finishZ) < .9) {
          end('Chegaste à meta em ' + elapsed.toFixed(1) + ' s · ' + gems + '/9 cristais · ' + falls + ' quedas.');
        }
      },
      stats: () => Math.floor(elapsed) + ' s · ' + gems + '/9 cristais · ' + falls + ' quedas'
    };
  }

  const create = { rally, platforms }[mode];

  function resize() {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    camera.aspect = width / height;
    camera.fov = Math.min(95, 54 * Math.max(1, .94 / camera.aspect));
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    dirty = true;
  }
  if (window.ResizeObserver) new ResizeObserver(resize).observe(host);
  else addEventListener('resize', resize);

  function setup() {
    const disposable = new Set();
    world.traverse(object => { if (object.userData.disposeGeometry) disposable.add(object.geometry); });
    disposable.forEach(geometry => geometry.dispose());
    world.clear();
    game = create();
    hud.textContent = game.stats();
    resize();
  }

  function setPause(force) {
    if (!playing) return;
    paused = force ?? !paused;
    release();
    pause.textContent = paused ? 'Continuar' : 'Pausa';
    if (paused) status.textContent = 'Em pausa.';
    else status.textContent = 'A jogar.';
  }

  function updateHeld() {
    held.clear();
    for (const key of [...keys.values(), ...pointers.values()]) held.add(key);
    for (const button of buttons) button.setAttribute('aria-pressed', String(held.has(button.dataset.action)));
  }

  function down(key) {
    if (playing && !paused) game.act?.(key);
  }

  function release() {
    pointers.clear();
    keys.clear();
    updateHeld();
  }

  const map = {
    ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
    ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Space: 'action'
  };
  for (const button of buttons) {
    button.addEventListener('pointerdown', event => {
      event.preventDefault();
      if (event.button !== 0 || !playing || paused) return;
      try{button.setPointerCapture(event.pointerId)}catch(_){}
      pointers.set(event.pointerId, button.dataset.action);
      updateHeld();
      down(button.dataset.action);
    });
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      button.addEventListener(event, e => {
        if (pointers.delete(e.pointerId)) updateHeld();
      });
    }
    button.addEventListener('click', event => {
      if (event.detail === 0) down(button.dataset.action);
    });
  }
  addEventListener('keydown', event => {
    if (event.code === 'KeyP' || event.code === 'Escape') {
      if (!event.repeat) setPause();
      return;
    }
    const key = map[event.code];
    if (!key || !playing || paused || !buttons.some(button => button.dataset.action === key)) return;
    if (event.code === 'Space' && event.target.tagName === 'BUTTON') return;
    event.preventDefault();
    if (event.repeat) return;
    keys.set(event.code, key);
    updateHeld();
    down(key);
  });
  addEventListener('keyup', event => {
    if (keys.delete(event.code)) updateHeld();
  });
  for(const name of ['pointerup','pointercancel'])addEventListener(name,e=>{if(pointers.delete(e.pointerId))updateHeld()});
  addEventListener('blur', release);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) setPause(true);
  });
  renderer.domElement.addEventListener('webglcontextlost', e => {e.preventDefault();setPause(true)});
  renderer.domElement.addEventListener('webglcontextrestored', () => { dirty = true; });
  start.onclick = () => {
    release();
    setup();
    playing = true;
    paused = false;
    difficulty.disabled=true;guide.hidden=true;hideMeter();
    start.textContent = 'Recomeçar';
    pause.textContent = 'Pausa';
    pause.disabled = false;
    status.textContent = 'A jogar.';
    host.focus();
  };
  pause.onclick = () => {
    setPause();
    if (!paused) host.focus();
  };
  difficulty.onchange=()=>{if(!playing){setup();status.textContent=instructions;}};
  window.C30pause = setPause;
  window.C30isPaused = () => paused;
  window.C30releaseInput = release;
  setup();

  function frame(now) {
    const dt = Math.min(.05, (now - previous) / 1000);
    previous = now;
    if (playing && !paused) {
      game.tick(dt);
      dirty = true;
      const text = game.stats();
      if (hud.textContent !== text) hud.textContent = text;
    }
    if (dirty) {
      renderer.render(scene, camera);
      dirty = false;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
