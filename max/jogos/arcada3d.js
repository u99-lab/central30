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
  const unitSphere = new T.SphereGeometry(1, 12, 9);
  const unitRing = new T.TorusGeometry(1, .075, 6, 24);
  const crystalGeometry = new T.OctahedronGeometry(.52);
  const bankGeometry = new T.ConeGeometry(1, 1, 5);
  const unitCylinder = new T.CylinderGeometry(1, 1, 1, 16);
  const unitTire = new T.TorusGeometry(.74,.26,8,18);
  const unitTree = new T.ConeGeometry(1,1,10);
  const roundedGeometry=new T.SphereGeometry(1,20,12);
  const difficulty = document.createElement('select');difficulty.id='difficulty';difficulty.setAttribute('aria-label','Dificuldade');difficulty.innerHTML='<option value="0">Fácil</option><option value="1" selected>Normal</option><option value="2">Difícil</option>';start.parentNode.insertBefore(difficulty,start);const level=()=>Number(difficulty.value);
  const instructions=status.textContent;
  const title=document.querySelector('h1').textContent;
  const guide=document.createElement('div');guide.className='arcade-intro';
  const pictures={driving:'viaduto-turbo',football:'penaltis-da-avenida',flight:'drone-do-vale',maze:'labirinto-do-cristal'};
  const pic=document.createElement('img');pic.alt='Imagem original de '+title;pic.src=new URL('../img/'+pictures[mode]+'.jpg',document.baseURI).href;guide.append(pic);
  const panel=document.createElement('div');panel.className='arcade-intro-panel';const heading=document.createElement('h2');heading.textContent=title;panel.append(heading);const sub=document.createElement('p');sub.textContent='NOVA EDIÇÃO 3D · Escolhe a dificuldade';panel.append(sub);const go=document.createElement('button');go.type='button';go.textContent='Começar partida ▶';go.onclick=()=>start.click();panel.append(go);guide.append(panel);host.append(guide);
  const version=document.createElement('small');version.className='arcade-version';version.textContent='Edição 3 · 3D';document.querySelector('header').append(version);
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
  const sphere = (...args) => mesh(unitSphere, ...args);
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const pick = n => Math.floor(Math.random() * n);
  const directions = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };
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

  function driving() {
    atmosphere(0x344c79, 45, 170);
    const highway = new T.Group();
    world.add(highway);
    const segments = [];
    const laneX = [-3.5, 0, 3.5];
    const vehicles = [];
    const pickups = [];const traffic=[];
    box(0x172b47, 0, -4.4, -40, 240, .35, 260);
    for (let i = 0; i < 13; i++) {
      const section = new T.Group();
      highway.add(section);
      box(0x29344c, 0, -.09, 0, 11, .16, 8.04, section);
      for (const x of [-5.55, 5.55]) {
        box(0xd0ad65, x, .03, 0, .13, .06, 8, section);
        box(0x3d5379, x * 1.21, .36, 0, .22, .72, 7.8, section);
        box(0x91ddfa, x * 1.21, .77, -.1, .46, .12, .55, section);
      }
      for (const x of [-1.75, 1.75]) box(0x9daecd, x, .004, 0, .065, .02, 3.55, section);
      for (const side of [-1, 1]) {
        const h = 2 + (i * (side + 4) % 11);
        box(side === 1 ? 0x34476b : 0x384366, side * (12 + i % 3 * 4), h / 2, 0, 4, h, 5.6, section);
        box(0x7acceb, side * (12 + i % 3 * 4), h * .69, 2.82, 2.6, .12, .04, section);
      }
      section.position.z = 12 - i * 8;
      segments.push(section);
    }
    const model = car();
    model.position.z = 2;
    const turboGlow=mesh(unitSphere,0x50caff,0,.48,1.78,.6,.16,.75,model);turboGlow.visible=false;
    camera.position.set(0, 4.5, 10);
    camera.lookAt(0, .2, -13);
    const target=[540,720,1000][level()];let lane = 1, metres = 0, shields = 3, energy = 30, wave = 0, hurt = 0, crystals=0, streak=0,checkpoint=0;
    for(let i=0;i<13;i++){const section=segments[i];for(const side of [-1,1]){box(0x273b57,side*6.4,-1.2,0,.75,2.4,.75,section);box(0x91a7c7,side*6.55,1.8,0,.11,2.2,.11,section);box(0xffe6aa,side*6.4,2.85,0,.65,.13,.3,section);for(let n=0;n<3;n++)box(0x789bd2,side*(12+i%3*4),1.25+n*1.05,2.84,2.5,.22,.05,section);}}

    function obstacle(z) {
      const blockLane = pick(3);
      const tokenLane = (blockLane + 1 + pick(2)) % 3;
      const barrier = new T.Group();
      world.add(barrier);
      box(0xf27354, 0, .48, 0, 2.55, .86, .8, barrier);
      for (let i = -1; i <= 1; i++) {
        const mark = box(0xffeaad, i * .68, .49, .415, .18, .72, .035, barrier);
        mark.rotation.z = -.42;
      }
      barrier.position.set(laneX[blockLane], .04, z);
      vehicles.push(barrier);
      const crystal = mesh(crystalGeometry, 0x77ecff, laneX[tokenLane], 1.08, z, 1, 1.35, 1);
      pickups.push(crystal);
    }
    obstacle(-22);
    obstacle(-39);
    obstacle(-59);
    function trafficCar(z){const v=car();v.position.set(laneX[pick(3)],0,z);v.scale.setScalar(.85);traffic.push(v);}
    for(let i=0;i<2;i++)trafficCar(-33-i*26);

    return {
      act(key) {
        if (key === 'left') lane = Math.max(0, lane - 1);
        if (key === 'right') lane = Math.min(2, lane + 1);
      },
      tick(dt) {
        hurt = Math.max(0, hurt - dt);
        const turbo = held.has('action') && energy > 0;
        if (turbo) energy = Math.max(0, energy - 30 * dt);
        const speed = turbo ? 34+level()*3 : 16+level()*3 + metres / 115;
        const travel = speed * dt;turboGlow.visible=turbo;camera.fov+=((turbo?62:54)-camera.fov)*Math.min(1,dt*5);camera.updateProjectionMatrix();showMeter(energy,'TURBO '+Math.floor(energy)+'%');
        metres += travel;
        wave += travel;
        if (wave >= 19) {
          obstacle(-66);
          wave -= 19;if(Math.random()<.30+level()*.1)trafficCar(-75);
        }
        model.position.x += (laneX[lane] - model.position.x) * Math.min(1, dt * 10);
        model.rotation.z = (model.position.x - laneX[lane]) * .09;
        model.visible = hurt <= 0 || Math.floor(hurt * 14) % 2 === 0;
        if(Math.floor(metres/120)>checkpoint){checkpoint=Math.floor(metres/120);energy=Math.min(100,energy+12);status.textContent='Checkpoint '+checkpoint+' · +12% turbo';}
        for(let i=traffic.length-1;i>=0;i--){const v=traffic[i];v.position.z+=travel*.7;if(Math.abs(v.position.z-2)<2.7&&Math.abs(v.position.x-model.position.x)<1.25&&hurt===0){hurt=.8;streak=0;shields--;status.textContent='Colisão com trânsito.';world.remove(v);traffic.splice(i,1);if(shields<=0){end('Fim da corrida. '+Math.floor(metres)+' m.');return}}else if(v.position.z>18){world.remove(v);traffic.splice(i,1)}}
        for (const section of segments) {
          section.position.z += travel;
          if (section.position.z > 20) section.position.z -= 104;
        }
        for (const list of [vehicles, pickups]) {
          for (let i = list.length - 1; i >= 0; i--) {
            const object = list[i];
            object.position.z += travel;
            if (list === pickups) object.rotation.y += dt * 2.5;
            const hit = Math.abs(object.position.z - 2) < 1.65 && Math.abs(object.position.x - model.position.x) < 1.18;
            if (hit && list === pickups) {energy = Math.min(100, energy + 37);crystals++;streak++;status.textContent='Cristal recolhido · sequência '+streak;}
            if (hit && list === vehicles && hurt === 0) {
              hurt = .8;streak=0;status.textContent='Perdeste uma vida.';
              if (--shields === 0) end('Ficou por aqui. Percorreste ' + Math.floor(metres) + ' m.');
            }
            if (hit || object.position.z > 16) {
              world.remove(object);
              list.splice(i, 1);
            }
          }
        }
        if (playing && metres >= target) end('Meta alcançada! '+crystals+' cristais recolhidos.');
      },
      stats: () => Math.min(target, Math.floor(metres)) + '/'+target+' m · Vidas ' + shields + ' · Turbo ' + Math.floor(energy) + '% · Cristais '+crystals
    };
  }

  function football() {
    atmosphere(0x314e84, 36, 110);
    for (let i = 0; i < 14; i++) box(i % 2 ? 0x278358 : 0x2e9562, 0, -.09, 12 - i * 3, 29, .16, 3.02);
    for (const x of [-9, 9]) box(0xe9f5ed, x, .015, -6, .06, .03, 26);
    box(0xe9f5ed, 0, .015, -12, 18, .03, .08);
    for(const x of [-7,7])box(0xffffff,x,.023,-8.5,.08,.035,7);box(0xffffff,0,.023,-5,14,.035,.08);sphere(0xffffff,0,.02,3.5,.09,.015,.09);
    for(const side of [-1,1])for(let row=0;row<5;row++)for(let n=0;n<14;n++){const z=-17+n*2.15;box([0xaed0ff,0xffcf78,0xe9edf6,0x354c81][(n+row*3)%4],side*(16+row),1+row*.59,z,.36,.33,.32);}
    for (const side of [-1, 1]) {
      for (let row = 0; row < 5; row++) {
        const color = row % 2 ? 0x3e4e83 : 0x33416f;
        box(color, side * (16 + row), .45 + row * .59, -4, 1, .88, 37);
        box(color, 0, .45 + row * .59, -20 - row, 32, .88, 1);
      }
      box(0xdbeaff, side * 11, 4.4, -13, .2, 8.8, .2);
      box(0xfff4c1, side * 11, 8.8, -13, 2.7, .47, .36);
    }
    for (const x of [-4, 4]) box(0xffffff, x, 1.63, -12, .14, 3.26, .14);
    box(0xffffff, 0, 3.24, -12, 8.1, .14, .14);
    for (let x = -4; x <= 4; x += .4) box(0x839fb1, x, 1.6, -13.3, .024, 3.2, .024);
    for (let y = .1; y < 3.3; y += .27) box(0x839fb1, 0, y, -13.3, 8, .023, .023);

    const keeper = new T.Group();
    world.add(keeper);
    keeper.position.z = -11.45;
    sphere(0xc9946e, 0, 2.24, 0, .25, .3, .25, keeper);
    box(0x70d8ff, 0, 1.54, 0, .76, .78, .4, keeper);
    for (const side of [-1, 1]) {
      const arm = box(0x70d8ff, side * .63, 1.6, 0, .61, .22, .25, keeper);
      arm.rotation.z = side * .22;
      box(0x1f305c, side * .21, .61, 0, .28, .88, .3, keeper);
      box(0xfff5a7, side * .98, 1.68, 0, .24, .25, .26, keeper);
    }
    const ball = sphere(0xffffff, 0, .29, 3.5, .28, .28, .28);
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5;
      sphere(0x23324d, Math.cos(a) * .84, Math.sin(a) * .84, .4, .26, .26, .17, ball);
    }
    const aim = mesh(unitRing, 0xffd659, 0, 1.5, -11.68, .39, .39, .39);
    camera.position.set(0, 4.4, 10.5);
    camera.lookAt(0, 1.15, -9);
    let column = 1, row = 0, attempts = 0, goals = 0, elapsed = 0, shot = null, streak=0,best=0;const shots=[6,8,10][level()];
    const columns = [-3.05, 0, 3.05];let power=0,charging=false;
    aim.position.set(0, .97, -11.6);

    return {
      act(key) {
        if (shot) return;
        if (key === 'left') column = Math.max(0, column - 1);
        if (key === 'right') column = Math.min(2, column + 1);
        if (key === 'up') row = 1;
        if (key === 'down') row = 0;
        aim.position.set(columns[column], row ? 2.64 : .97, -11.6);
        if (key === 'action') {
          charging=true;power=.12;
        }
      },
      tick(dt) {
        elapsed += dt;
        if(charging){if(held.has('action')){power=Math.min(1,power+dt*1.1);showMeter(power*100,'FORÇA '+Math.round(power*100)+'%');}else{charging=false;shot={x:aim.position.x,y:aim.position.y,time:0,checked:false,power};attempts++;hideMeter();}}
        keeper.position.x = Math.sin(elapsed * (1.45+level()*.48+ attempts * .09)) * 3;keeper.rotation.z=-Math.cos(elapsed*2)*.08;
        if (!shot) return;
        shot.time += dt;
        const f = Math.min(1, shot.time / (.92-.45*shot.power));
        if (f < 1 || !shot.checked) {
          ball.position.set(shot.x * f + .38 * Math.sin(f * Math.PI), .29 + (shot.y - .29) * f + .3 * Math.sin(f * Math.PI), 3.5 - 15.1 * f);
          ball.rotation.x -= 13 * dt;
        }
        if (f >= 1 && !shot.checked) {
          shot.checked = true;
          const reach = (shot.y>2 ? .72 : 1.23)+level()*.14+(1-shot.power)*.35;
          if (Math.abs(shot.x - keeper.position.x) > reach) {
            goals++;streak++;best=Math.max(best,streak);
            status.textContent = 'Golo! Sequência: '+streak;
          } else {
            streak=0;status.textContent = 'Defesa do guarda-redes!';
            ball.position.z += .7;
          }
        }
        if (shot.time < 1.05) return;
        if (attempts === shots) {
          end('Fim da série. Marcaste ' + goals + ' de '+shots+' · Melhor sequência: '+best+'.');
          return;
        }
        ball.position.set(0, .29, 3.5);
        shot = null;
      },
      stats: () => 'Golos ' + goals + ' · Remates ' + attempts + '/'+shots+' · Série '+streak
    };
  }

  function flight() {
    atmosphere(0x8cb8db, 36, 180);
    box(0x2b728d, 0, -1.3, -42, 180, .7, 225);
    for (let i = 0; i < 28; i++) {
      const x = (i % 2 ? 1 : -1) * (14 + (i * 7 % 19));
      const z = -i * 5;
      const h = 7 + (i * 11 % 13);
      mesh(bankGeometry, i % 3 ? 0x648b72 : 0x809581, x, h / 2 - 1.6, z, 7 + i % 5, h, 7);
    }
    const drone = new T.Group();
    world.add(drone);
    box(0x1d2f49, 0, 0, 0, 1.1, .38, 1.2, drone);
    box(0xffa045, 0, .23, -.04, .91, .28, .94, drone);
    sphere(0x62e5ff, 0, .008, -.61, .23, .15, .19, drone);
    const rotors = [];
    for (const x of [-.97, .97]) {
      for (const z of [-.72, .72]) {
        const arm = box(0x4d6784, x / 2, .04, z / 2, 1.19, .14, .18, drone);
        arm.rotation.y = -Math.atan2(z, x);
        const hub = new T.Group();
        hub.position.set(x, .2, z);
        drone.add(hub);
        box(0xffdf95, 0, 0, 0, .98, .05, .13, hub);
        box(0x9bb2c6, 0, 0, 0, .12, .05, .8, hub);
        rotors.push(hub);
      }
    }
    for(let i=0;i<48;i++){const side=i%2?1:-1,z=-i*2.8,x=side*(11+i%6*1.8);mesh(unitCylinder,0x6d5140,x,.1,z,.16,2.2,.16);mesh(unitTree,0x346d59,x,2.3,z,.95,3.5,.95);mesh(unitTree,0x518b63,x,3.3,z,.65,2.2,.65);if(i%3===0)box(0x73aec0,0,-.92,z,3.5,.015,.08);}
    const trail = [[0, 4], [2, 5], [3, 7], [1, 8], [-2, 6], [-4, 4], [-2, 3], [1, 4], [4, 6], [1, 7], [0, 5], [-3, 4]];if(level()===0)trail.length=8;if(level()===2)trail.push([-4,6],[-1,8],[3,6],[0,4]);
    const rings = trail.map(([x, y], i) => {
      const z = -18 - i * 8;
      const ring = mesh(unitRing, i % 2 ? 0xffb741 : 0xffdc6a, x, y, z, 1.88, 1.88, 1.88);
      box(0x658998, x, (y - 1.9) / 2 - .4, z, .1, y - 1.1, .1);
      return ring;
    });
    let x = 0, y = 4, z = 2, next = 0, hits = 0;
    function position() {
      drone.position.set(x, y, z);
      camera.position.set(x * .52, y + 2.25, z + 7.1);
      camera.lookAt(x * .72, y - .3, z - 11);
    }
    position();
    return {
      tick(dt) {
        const horiz = Number(held.has('right')) - Number(held.has('left'));
        const vert = Number(held.has('up')) - Number(held.has('down'));
        const speed = held.has('action') ? 3.8 : 6.7+level()*1.6;showMeter(next/rings.length*100,'PERCURSO '+next+'/'+rings.length);
        x = clamp(x + horiz * 5.2 * dt, -8, 8);
        y = clamp(y + vert * 4.5 * dt, 1.4, 11);
        z -= speed * dt;
        drone.rotation.z+=(-horiz*.32-drone.rotation.z)*Math.min(1,dt*8);
        drone.rotation.x+=(vert*.18-drone.rotation.x)*Math.min(1,dt*8);
        rotors.forEach(rotor => { rotor.rotation.y += 29 * dt; });
        position();
        const ring = rings[next];
        if (ring && z <= ring.position.z) {
          const success = Math.hypot(x - ring.position.x, y - ring.position.y) <= 1.69;
          const color = success ? 0x4ce89d : 0xfa6358;
          if (!mats.has(color)) mats.set(color, new T.MeshStandardMaterial({ color }));
          ring.material = mats.get(color);
          if (success) hits++;
          next++;
          status.textContent = success ? 'Aro atravessado!' : 'Aro falhado. Alinha o drone com o próximo.';
          if (next === rings.length) end('Percurso concluído. Atravessaste ' + hits + ' de ' + rings.length + ' aros.');
        }
      },
      stats: () => 'Aros ' + hits + '/' + trail.length + ' · Altitude ' + y.toFixed(1) + ' m'
    };
  }

  function maze() {
    atmosphere(0x303f59, 20, 95);
    const size = [5,7,9][level()];
    const cells = Array.from({ length: size * size }, () => new Set());
    const visited = new Set([0]);
    const stack = [0];
    const loc = id => [id % size, Math.floor(id / size)];
    const idAt = (x, y) => x + y * size;
    while (stack.length) {
      const current = stack[stack.length - 1];
      const [x, y] = loc(current);
      const next = Object.values(directions).map(([dx, dy]) => [x + dx, y + dy])
        .filter(([a, b]) => a >= 0 && b >= 0 && a < size && b < size && !visited.has(idAt(a, b)));
      if (!next.length) {
        stack.pop();
        continue;
      }
      const nextId = idAt(...next[pick(next.length)]);
      cells[current].add(nextId);
      cells[nextId].add(current);
      visited.add(nextId);
      stack.push(nextId);
    }
    const step = 2.35;
    const at = n => (n - (size - 1) / 2) * step;
    const wall = 0x517997;
    for (let id = 0; id < cells.length; id++) {
      const [x, y] = loc(id);
      const wx = at(x), wz = at(y);
      box((x + y) % 2 ? 0x222b49 : 0x29354f, wx, -.1, wz, step, .17, step);
      if (!x) box(wall, wx - step / 2, .43, wz, .13, .86, step + .11);
      if (!y) box(wall, wx, .43, wz - step / 2, step + .11, .86, .13);
      if (x === size - 1 || !cells[id].has(idAt(x + 1, y))) box(wall, wx + step / 2, .43, wz, .13, .86, step + .11);
      if (y === size - 1 || !cells[id].has(idAt(x, y + 1))) box(wall, wx, .43, wz + step / 2, step + .11, .86, .13);
    }
    const exit = cells.length - 1;
    const exitRing=mesh(unitRing,0x79f7ab,at(size-1),.08,at(size-1),.83,.83,.83);exitRing.rotation.x=-Math.PI/2;
    const crystal=mesh(crystalGeometry,0x79f7ab,at(size-1),.95,at(size-1),.9,1.5,.9);
    const robot = new T.Group();
    world.add(robot);
    box(0xfdc964, 0, .39, 0, .76, .68, .7, robot);
    box(0x213957, 0, .67, .02, .45, .09, .42, robot);
    box(0x65f1ff, 0, .73, .02, .3, .023, .28, robot);
    for(const x of [-.4,.4])box(0x182b41,x,.19,0,.19,.3,.64,robot);box(0x73e2ff,0,.44,.36,.37,.12,.035,robot);
    const visitedTiles=new Set([0]);const markTile=id=>{const [x,y]=loc(id);box(0x426e89,at(x),.008,at(y),.5,.025,.5)};markTile(0);
    let tile = 0, from = 0, to = 0, progress = 1, seconds = 0, moves = 0;const gems=new Map();const candidates=[...Array(cells.length).keys()].filter(n=>n!==0&&n!==exit);for(let n=0;n<3+level();n++){const index=candidates.splice(pick(candidates.length),1)[0];const [x,y]=loc(index);gems.set(index,mesh(crystalGeometry,0xffc664,at(x),.65,at(y),.5,.75,.5));}let collected=0;
    robot.position.set(at(0), 0, at(0));
    camera.position.set(0, 18.5*size/7, 13*size/7);
    camera.lookAt(0, 0, 0);
    function move(key) {
      if (progress < 1 || !directions[key]) return;
      const [x, y] = loc(tile);
      const [dx, dy] = directions[key];
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= size || ny >= size || !cells[tile].has(idAt(nx, ny))) return;
      from = tile;
      to = idAt(nx, ny);
      progress = 0;
      moves++;
      robot.rotation.y = Math.atan2(dx, dy);
    }
    return {
      act: move,
      tick(dt) {
        seconds += dt;for(const gem of gems.values()){gem.rotation.y+=dt*2;gem.position.y=.65+Math.sin(seconds*3)*.10;}showMeter(collected/(3+level())*100,'CRISTAIS '+collected+'/'+(3+level()));
        crystal.position.y = .92 + Math.sin(seconds * 3) * .18;crystal.rotation.y+=dt*1.8;
        if (progress < 1) {
          progress = Math.min(1, progress + dt * 5.1);
          const [ax, ay] = loc(from);
          const [bx, by] = loc(to);
          robot.position.set(at(ax + (bx - ax) * progress), 0, at(ay + (by - ay) * progress));
          if (progress === 1) {
            tile = to;if(gems.has(tile)){world.remove(gems.get(tile));gems.delete(tile);collected++;status.textContent='Cristal dourado '+collected+'/'+(3+level());}if(!visitedTiles.has(tile)){visitedTiles.add(tile);markTile(tile)}
            if(tile===exit){if(gems.size===0)end('Chegaste à saída em '+Math.round(seconds)+' s e '+moves+' passos.');else status.textContent='Faltam '+gems.size+' cristais dourados para abrir a saída.';}
          }
        } else {
          for (const key of held) {
            move(key);
            if (progress < 1) break;
          }
        }
      },
      stats: () => 'Passos ' + moves + ' · ' + Math.floor(seconds) + ' s · Explorado '+visitedTiles.size+'/'+cells.length
    };
  }

  const create = { driving, football, flight, maze }[mode];

  function resize() {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    camera.aspect = width / height;
    camera.fov = mode === 'maze' ? Math.min(101, 53 * Math.max(1, 1.15 / camera.aspect)) :
      mode === 'football' ? Math.min(96, 54 * Math.max(1, 1 / camera.aspect)) : 54;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    dirty = true;
  }
  if (window.ResizeObserver) new ResizeObserver(resize).observe(host);
  else addEventListener('resize', resize);

  function setup() {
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
