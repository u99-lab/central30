// TITLE: Motocross das Dunas
// Mota de motocross em pistas de saltos: acelera, equilibra no ar, faz mortais e superman, bate o fantasma do teu recorde e ganha medalhas.
(()=>{'use strict';
const S=K.store('mo',{best:{},flips:0,ghost:{},medal:{}});
if(!S.data.ghost)S.data.ghost={};if(!S.data.medal)S.data.medal={};
document.documentElement.style.setProperty('--kc','#ff8a3d');
K.init({sky:0xffc98a,fog:[100,320],fov:55,far:700,shadow:40,sunPos:[-20,40,30],sunColor:0xffe0b0});
const scene=K.scene,cam=K.camera,G=24;
// pistas: perfis de altura ao longo de x (a mota anda em 2D, o mundo é 3D)
const TRACKS=[['Dunas de Mira',12,[[0,0],[40,0],[52,4],[58,0],[90,0],[104,7],[112,0],[150,0],[160,3],[168,3],[176,0],[210,0],[226,9],[234,0],[270,0],[282,5],[290,5],[296,0],[330,0]]],
 ['Pedreira',16,[[0,0],[30,0],[44,6],[50,6],[54,0],[80,0],[90,10],[96,10],[100,0],[130,0],[146,12],[152,0],[180,4],[190,4],[198,0],[230,0],[240,8],[250,0],[262,6],[270,0],[310,0],[326,14],[334,0],[370,0]]],
 ['Monte Real',20,[[0,0],[24,0],[40,10],[46,0],[70,0],[84,13],[90,13],[94,0],[120,0],[140,16],[146,0],[170,2],[176,9],[182,0],[214,0],[230,18],[236,0],[262,0],[274,7],[280,0],[288,7],[294,0],[330,0],[352,20],[358,0],[400,0]]]];
// temas: areia e mar em Mira, pedra na pedreira, pinhal em Monte Real; tempos das medalhas (ouro, prata, bronze)
const TH=[{sand:'#d9a866',dark:'#b8834a',ground:0xe8cf98,sky:0xffc98a,fog:0xffd8a8,sun:0xffe0b0,med:[15.5,18,23]},
 {sand:'#a89c8e',dark:'#7a6e62',ground:0x9a9088,sky:0xc9d8e8,fog:0xd8e0e8,sun:0xffffff,med:[15,17.5,22]},
 {sand:'#b88a5a',dark:'#8a6238',ground:0x6e8a45,sky:0x9fd0f5,fog:0xbfe0f5,sun:0xfff4e0,med:[16.5,19,24]}];
let H=[],track=0,world=null,LEN=0;
function hAt(x){if(x<=H[0][0])return H[0][1];for(let i=0;i<H.length-1;i++){const a=H[i],b=H[i+1];if(x<=b[0]){const t=(x-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*t;}}return H[H.length-1][1];}
function slope(x){return (hAt(x+.3)-hAt(x-.3))/.6;}
const sponsor=['C30','MAX','DUNAS','MIRA','30','MOTO','RIA'];
const banT=sponsor.map((t,i)=>K.tex(256,64,(c,w,h)=>{c.fillStyle=['#1b2340','#ff8a3d','#ffd23f','#2a8bff','#e8452c','#111','#35d07f'][i];c.fillRect(0,0,w,h);c.fillStyle=i===2?'#1b2340':'#fff';c.font='900 40px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,34);}));
function pine(x,z,s,par){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);par.add(g);const tr=K.cyl(.25,.35,7,0x6b4a2f,0,3.5,0,g,7);tr.rotation.z=K.rand(-.12,.12);const c=K.sph(3,0x2f5a2a,0,7.4,0,g,10);c.scale.set(1.3,.42,1.3);const c2=K.sph(2,0x3a6a32,.8,7.9,.4,g,8);c2.scale.set(1.2,.4,1.2);return g;}
function build(i){track=i;H=TRACKS[i][2];LEN=H[H.length-1][0];if(world)scene.remove(world);world=new THREE.Group();scene.add(world);const th=TH[i];
 scene.background.setHex(th.sky);scene.fog.color.setHex(th.fog);K.sun.color.setHex(th.sun);
 // pista com textura de terra e marcas de pneus
 const tt=K.tex(256,256,(c,w,h)=>{c.fillStyle=th.sand;c.fillRect(0,0,w,h);for(let k=0;k<5000;k++){c.fillStyle=Math.random()<.5?'rgba(255,255,255,.08)':'rgba(0,0,0,.1)';c.fillRect(Math.random()*w,Math.random()*h,2,2);}
  c.fillStyle=th.dark;for(const y of [96,112,150,166]){for(let x=0;x<w;x+=6){c.globalAlpha=.35+Math.random()*.25;c.fillRect(x,y+Math.sin(x*.05)*3,4,7);}}c.globalAlpha=1;
  for(let k=0;k<30;k++){c.fillStyle='rgba(0,0,0,.12)';c.beginPath();c.ellipse(Math.random()*w,Math.random()*h,3+Math.random()*6,2+Math.random()*3,0,0,7);c.fill();}});
 tt.wrapS=tt.wrapT=THREE.RepeatWrapping;
 const pts=[];for(let x=-20;x<=LEN+20;x+=1)pts.push(x);const pos=[],uv=[],idx=[];pts.forEach((x,k)=>{const y=hAt(x);pos.push(x,y,-5,x,y,5,x,-3,-5,x,-3,5);uv.push(x/8,0,x/8,1,x/8,-.4-y*.1,x/8,1.4+y*.1);if(k){const a=(k-1)*4,b=k*4;idx.push(a,a+1,b,a+1,b+1,b,a,b,a+2,b,b+2,a+2,a+1,a+3,b+1,b+1,a+3,b+3);}});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:tt,side:THREE.DoubleSide}));m.receiveShadow=true;world.add(m);
 K.plane(1400,500,th.ground,LEN/2,-3,0,world);
 // marcos da pista, fardos de palha, pneus e faixas de patrocinadores
 for(let x=0;x<LEN;x+=6)for(const z of [-5.5,5.5])K.box(.45,.45,.45,x%12?0xff3d5a:0xffffff,x,hAt(x)+.22,z,world);
 for(let x=10,k=0;x<LEN-10;x+=18,k++){const y=Math.max(hAt(x-3),hAt(x+3));for(const dx of [-1.4,1.4])K.box(.12,2.4,.12,0x888888,x+dx,y+1.2,-7.2,world);const b=new THREE.Mesh(new THREE.PlaneGeometry(3,.75),new THREE.MeshBasicMaterial({map:banT[k%banT.length]}));b.position.set(x,y+1.9,-7.15);world.add(b);}
 for(let k=0;k<H.length-1;k++){const a=H[k],b=H[k+1];if(b[1]<a[1]&&a[1]>2){const x=b[0]+3;for(const dz of [-6.4,-7.2])for(let j=0;j<2;j++){const hb=K.cyl(.55,.55,1.2,0xe0c060,x+j*1.3,hAt(x)+.55,dz,world,10);hb.rotation.x=Math.PI/2;}}
  if(b[1]>a[1]){const x=a[0]-4;for(let j=0;j<3;j++){const ti=new THREE.Mesh(new THREE.TorusGeometry(.42,.18,6,14),K.mat(0x1d1d22));ti.rotation.x=Math.PI/2;ti.position.set(x,hAt(x)+.18+j*.36,-6.6);world.add(ti);}}}
 if(i===0){// dunas com estorno e o mar de Mira ao fundo
  for(let k=0;k<70;k++){const x=K.rand(-60,LEN+60),z=-K.rand(14,110),d=K.sph(K.rand(6,16),0xe8cf98,x,-4,z,world,9);d.scale.y=.42;if(Math.random()<.6)for(let j=0;j<4;j++){const tuft=new THREE.Mesh(new THREE.ConeGeometry(.35,1,4),K.mat(0x8a9a4a));tuft.position.set(x+K.rand(-4,4),-4+d.scale.y*12*.5+K.rand(0,.6),z+K.rand(-3,3));world.add(tuft);}}
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(1600,500),new THREE.MeshLambertMaterial({color:0x3a8aa8}));sea.rotation.x=-Math.PI/2;sea.position.set(LEN/2,-2.6,-380);world.add(sea);
  for(let k=0;k<6;k++){const f=new THREE.Mesh(new THREE.PlaneGeometry(1600,1.2),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6}));f.rotation.x=-Math.PI/2;f.position.set(LEN/2,-2.5,-135-k*9);world.add(f);}
  for(let k=0;k<6;k++){const g2=new THREE.Group();g2.position.set(-30+k*70,-3,-128);world.add(g2);const c=[0xd83a34,0x2a5db0,0x2f8a4a][k%3];K.box(5,4,4,c,0,2,0,g2);K.box(5.4,.4,4.4,0xf3ede0,0,4.2,0,g2);}
  for(let k=0;k<30;k++){const x=K.rand(0,LEN),z=-K.rand(9,40);K.palm(x,z,K.rand(.7,1.1),world);}}
 else if(i===1){// paredes de pedra da pedreira
  for(let k=0;k<40;k++){const r=new THREE.Mesh(new THREE.DodecahedronGeometry(K.rand(3,9),0),K.mat(K.pick([0x8a8278,0x9a9288,0x7a7268,0xa8a094])));r.position.set(K.rand(-60,LEN+60),-3+K.rand(0,4),-K.rand(16,60));r.rotation.set(Math.random()*3,Math.random()*3,0);r.castShadow=true;world.add(r);}
  for(let k=0;k<4;k++){const w=K.box(LEN+200,18+k*6,10,[0x8f877c,0x847c72,0x9a9286,0x7c746a][k],LEN/2,-3+(18+k*6)/2,-70-k*16,world);w.castShadow=false;}
  for(let k=0;k<3;k++){const g2=new THREE.Group();g2.position.set(60+k*120,-3,-34);world.add(g2);K.box(3,2.4,6,0xffc21a,0,1.6,0,g2);K.box(2.6,1.6,2,0xffc21a,0,3.4,-1.6,g2);K.box(2.4,1,2.4,0x9fd8ff,0,3.4,-1.6,g2).scale.set(1.02,.6,.8);for(const dz of [-2,2])for(const s of [-1,1]){const w=K.cyl(.9,.9,.6,0x1d1d22,s*1.5,.9,dz,g2,12);w.rotation.z=Math.PI/2;}}}
 else{// pinhal de Monte Real
  for(let k=0;k<60;k++)pine(K.rand(-60,LEN+60),-K.rand(12,90),K.rand(.8,1.3),world);for(let k=0;k<20;k++)pine(K.rand(-60,LEN+60),K.rand(26,90),K.rand(.8,1.2),world);}
 for(const [x,t] of [[0,'PARTIDA'],[LEN-6,'META']]){for(const z of [-6,6])K.cyl(.3,.3,7,0xffffff,x,hAt(x)+3.5,z,world,8);const b=new THREE.Mesh(new THREE.BoxGeometry(.3,1.5,12),new THREE.MeshBasicMaterial({map:K.tex(512,64,(c,w,h)=>{c.fillStyle='#1b2340';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='900 44px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,34);})}));b.position.set(x,hAt(x)+6.6,0);b.rotation.y=Math.PI/2;world.add(b);}
 for(let k=0;k<6;k++){const c=K.cloud(K.rand(0,LEN),K.rand(40,70),K.rand(-140,-60),K.rand(3,5));scene.remove(c);world.add(c);}
 fans.length=0;for(let k=0;k<40;k++){const x=K.rand(10,LEN-10),p=K.person({shirt:K.pick([0xff3d5a,0xffd23f,0x2a8bff,0x35d07f,0xffffff,0xff8a3d]),parent:world});p.position.set(x,hAt(x)-.05,-K.rand(8.2,12));fans.push({p,ph:Math.random()*6});}}
const fans=[];
// mota: rodas com raios, garfo, depósito, banco, guarda-lamas, escape e número
const ghostM=new THREE.MeshBasicMaterial({color:0xbfe8ff,transparent:true,opacity:.3,depthWrite:false});
const numT=K.tex(64,64,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#111';c.font='900 40px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('30',32,35);});
function mkBike(col,par,ghost){const g=new THREE.Group();par.add(g);const M=c=>ghost?ghostM:K.mat(c),bx=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));m.position.set(x,y,z);m.castShadow=!ghost;g.add(m);return m;};
 const wheels=[];for(const x of [-.78,.86]){const w=new THREE.Group();w.position.set(x,.44,0);g.add(w);w.add(new THREE.Mesh(new THREE.TorusGeometry(.35,.1,8,22),M(0x1a1a1e)));const hub=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.16,10),M(0xaaaaaa));hub.rotation.x=Math.PI/2;w.add(hub);
  for(let k=0;k<6;k++){const sp=new THREE.Mesh(new THREE.BoxGeometry(.02,.62,.02),M(0xd0d0d0));sp.rotation.z=k*Math.PI/6;w.add(sp);}wheels.push(w);}
 bx(.85,.08,.08,0x333333,-.38,.52,0).rotation.z=.12;bx(.45,.36,.26,0x3a3a3e,.02,.6,0);bx(.5,.07,.07,0xaaaaaa,-.35,.62,.16).rotation.z=-.25;
 bx(.55,.26,.34,col,.18,.96,0);bx(.78,.1,.26,0x111111,-.28,1.02,0);bx(.6,.05,.22,col,-.8,1.02,0).rotation.z=.32;
 for(const z of [-.09,.09])bx(.06,.86,.06,0xcfcfcf,.73,.82,z).rotation.z=-.38;bx(.46,.04,.2,col,.92,.86,0).rotation.z=-.12;
 const pl=new THREE.Mesh(new THREE.BoxGeometry(.04,.3,.3),ghost?ghostM:new THREE.MeshLambertMaterial({map:numT}));pl.position.set(.62,1.06,0);g.add(pl);bx(.06,.06,.78,0x222222,.58,1.24,0);
 return {g,wheels};}
const bike=new THREE.Group(),bb=new THREE.Group();bike.add(bb);scene.add(bike);const B=mkBike(0xff8a3d,bb,false);
const rider=K.person({shirt:0xff8a3d,shorts:0x1b2340,parent:bb,s:.8});rider.position.set(-.15,.75,0);rider.rotation.y=Math.PI/2;
const P0={legL:[-1,0,0],legR:[-1,0,0],armL:[-1.3],armR:[-1.3]};K.pose(rider,P0);
{const hd=rider.userData.P.head;const hm=K.box(.46,.44,.46,0xffd23f,0,.04,0,hd);const vz=K.box(.3,.14,.06,0x1b2340,0,.04,.24,hd);K.box(.36,.12,.12,0xffd23f,0,-.14,.26,hd);K.box(.5,.06,.2,0xff8a3d,0,.2,.26,hd);}
// fantasma do melhor tempo
const ghost=new THREE.Group(),gb=new THREE.Group();ghost.add(gb);scene.add(ghost);const GB=mkBike(0,gb,true);const gr=new THREE.Mesh(new THREE.BoxGeometry(.3,.8,.3),ghostM);gr.position.set(-.15,1.55,0);gb.add(gr);const gh=new THREE.Mesh(new THREE.BoxGeometry(.38,.38,.38),ghostM);gh.position.set(-.1,2.1,0);gb.add(gh);ghost.visible=false;
const st={x:0,y:0,vx:0,vy:0,a:0,va:0,air:false,airT:0,rot:0,crash:0,t:0,el:0,flips:0,fin:0,lastFlip:0,trick:0,tricks:0};
let state='menu',eng=null,engG=null,rec=[],recT=0,gData=null;
function engine(on){const ac=K.audio();if(!ac)return;if(on&&!eng){eng=ac.createOscillator();eng.type='sawtooth';const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=1200;engG=ac.createGain();engG.gain.value=0;eng.connect(f);f.connect(engG);engG.connect(ac.destination);eng.start();}if(!on&&eng){try{eng.stop();}catch{}eng=null;engG=null;}}
const tfmt=t=>t.toFixed(2)+' s';
const medal=(i,t)=>t<=TH[i].med[0]?3:t<=TH[i].med[1]?2:t<=TH[i].med[2]?1:0;const MED=['—','🥉 Bronze','🥈 Prata','🥇 Ouro'];
function start(i){build(i);Object.assign(st,{x:2,y:hAt(2),vx:0,vy:0,a:0,va:0,air:false,rot:0,crash:0,t:0,el:0,flips:0,fin:0,lastFlip:0,trick:0,tricks:0});rec=[];recT=0;gData=S.data.ghost[i]||null;ghost.visible=!!gData;
 state='count';cd=3.5;K.screen(null);K.play(true);K.pad([['KeyW','Acelerar'],['KeyA','◀ Inclinar'],['KeyD','Inclinar ▶'],['KeyS','Travar · Superman']]);engine(true);K.pose(rider,P0);
 K.hud(`<div class="k-tl"><div class="k-pill"><small>${TRACKS[i][0]}</small><b id="ht">0.00 s</b></div><div class="k-pill"><small>Ouro</small><b>${TH[i].med[0]} s</b></div></div><div class="k-tr"><div class="k-pill"><small>Mortais</small><b id="hf">0</b></div><div class="k-pill"><small>Superman</small><b id="hs">0</b></div>${gData?'<div class="k-pill"><small>Fantasma</small><b id="hg">—</b></div>':''}</div><div class="k-tc"><div class="k-meter" style="width:min(300px,50vw);height:12px"><i id="hp" style="width:0;background:#ff8a3d"></i></div></div><div class="k-bc"><div class="k-hint">${K.touch?'Acelerar · no ar: Inclinar ◀ ▶ dá mortais, Travar faz superman (larga antes de aterrar!)':'W acelera · no ar: A/D mortais, S superman (larga antes de aterrar!)'}</div></div>`);}
let cd=0;
function crash(){st.crash=1.6;st.trick=0;K.pose(rider,P0);K.sfx.hit();K.shake=.6;K.burst(new THREE.Vector3(st.x,st.y+.8,0),[0xc98a4f,0xffd23f],24,4,6,.8);K.flash('QUEDA!','+2 s',900,'#ff6b6b');st.t+=2;}
function finish(){state='done';engine(false);K.play(false);const b=S.data.best[track],rec2=!b||st.t<b;if(rec2){S.data.best[track]=+st.t.toFixed(2);S.data.ghost[track]=rec;}const md=medal(track,st.t),old=S.data.medal[track]||0;if(md>old)S.data.medal[track]=md;S.data.flips+=st.flips;S.save();K.sfx.win();K.confetti(new THREE.Vector3(st.x,st.y+2,0));if(st.flips>=3)K.unlock('mo-3','Motocross · 3 mortais numa corrida');if(md===3)K.unlock('mo-ouro-'+track,'Motocross · Ouro em '+TRACKS[track][0]);
 K.screen(`<div class="k-title"><em>${tfmt(st.t)}</em></div><div class="k-lead">${MED[md]}${md<3?' · ouro abaixo de '+TH[track].med[0]+' s':''}<br>${rec2?'Novo recorde! O fantasma passa a ser esta volta.':'Recorde: '+tfmt(b)} · ${st.flips} mortais (−${st.flips} s) · ${st.tricks} superman (−${(st.tricks*.5).toFixed(1)} s)</div><button class="k-go" data-a="r">Repetir</button>${track<2?'<button class="k-alt" data-a="n">Próxima pista</button>':''}<button class="k-alt" data-a="m">Menu</button>`,{r:()=>start(track),n:()=>start(track+1),m:menu});}
function menu(){state='menu';engine(false);K.play(false);ghost.visible=false;if(!world)build(0);
 K.screen(`<div class="k-title">Motocross das <em>Dunas</em></div><div class="k-lead">Salta, dá mortais (−1 s cada) e superman (−0,5 s), aterra direito e bate o fantasma do teu recorde.</div><div class="k-row">${TRACKS.map((t,i)=>`<button class="k-chip" data-a="go" data-v="${i}">${t[0]}<small>${S.data.best[i]?tfmt(S.data.best[i])+' · '+MED[S.data.medal[i]||0]:'sem recorde'}</small></button>`).join('')}</div><table class="k-tab"><tr><td>Mortais no total</td><td>${S.data.flips}</td></tr></table>${K.keysHelp([['W','acelerar'],['S','travar (no ar: superman)'],['A D','inclinar (no ar: mortais)'],['P','pausa']])}`,{go:v=>start(+v)});}
K.onQuit=menu;K.me=()=>state==='race'?bike:null;
const dustC=[0xd9a866,0xe8cf98,0xc98a4f];
function update(dt){
 for(const f of fans){f.ph+=dt;const P=f.p.userData.P;const ex=Math.abs(f.p.position.x-st.x)<14&&state==='race';P.armL.rotation.x=ex?-2.6+Math.sin(f.ph*8)*.3:-.1;P.armR.rotation.x=ex?-2.6+Math.cos(f.ph*8)*.3:-.1;}
 if(state==='menu'||state==='done'){const t=K.time*.1;cam.position.set(((t*40)%LEN),hAt((t*40)%LEN)+8,22);cam.lookAt((t*40)%LEN+10,hAt((t*40)%LEN),0);return;}
 if(state==='count'){const pp=Math.ceil(cd-.5);cd-=dt;const n=Math.ceil(cd-.5);if(n!==pp){if(n>0){K.flash(String(n),'',700,'#ffd23f');K.tone(440,.18,'square',.1);}else{K.flash('VAI!','',700,'#3dffa2');K.tone(880,.4,'square',.12);state='race';}}}
 const gas=K.down('KeyW','ArrowUp','Space'),brk=K.down('KeyS','ArrowDown'),lean=(K.down('KeyA','ArrowLeft')?1:0)-(K.down('KeyD','ArrowRight')?1:0),ax=K.axis();const ln=lean||(-ax.x);
 if(state==='race'){st.t+=dt;st.el+=dt;
  if(st.crash>0){st.crash-=dt;st.vx*=Math.pow(.2,dt);if(st.crash<=0){st.y=hAt(st.x);st.a=Math.atan(slope(st.x));st.va=0;st.air=false;st.vx=2;}}
  else if(!st.air){const sl=Math.atan(slope(st.x));st.a=K.damp(st.a,sl,14,dt);const acc=(gas||ax.y>.3?18:0)-(brk?22:0)-Math.sin(sl)*G*.9;st.vx+=acc*dt;st.vx*=Math.pow(.92,dt);st.vx=K.clamp(st.vx,-4,TRACKS[track][1]+8);
   if((gas||ax.y>.3)&&st.vx>2&&Math.random()<dt*14)K.burst(new THREE.Vector3(st.x-.9,st.y+.15,K.rand(-.2,.2)),dustC,2,1.2,1.4,.45);
   const nx=st.x+st.vx*dt*Math.cos(sl),ny=hAt(nx);const nsl=Math.atan(slope(nx));if(nsl<sl-.25&&st.vx>6){st.air=true;st.vy=st.vx*Math.sin(sl);st.va=0;st.rot=0;st.airT=0;st.lastFlip=0;st.trick=0;}st.x=nx;st.y=st.air?st.y+st.vy*dt:ny;}
  else{st.airT+=dt;st.vy-=G*dt;st.x+=st.vx*dt*.98;st.y+=st.vy*dt;st.va=K.damp(st.va,ln*4.2,5,dt);st.a+=st.va*dt;st.rot+=st.va*dt;
   // superman: no ar, segura Travar para esticar o piloto; larga antes de aterrar para contar
   if(brk){st.trick+=dt;K.pose(rider,{legL:[.9,0,0],legR:[.7,0,0],armL:[-2.4],armR:[-2.4]});}else{if(st.trick>=.5){st.tricks++;st.t-=.5;K.flash('SUPERMAN!','−0,5 s',800,'#4fd0ff');K.sfx.good();}if(st.trick>0)K.pose(rider,P0);st.trick=0;}
   const fl=Math.floor(Math.abs(st.rot)/(Math.PI*2));if(fl>st.lastFlip){st.lastFlip=fl;st.flips++;st.t-=1;K.flash('MORTAL!','−1 s',800,'#ff8a3d');K.sfx.good();}
   const gy=hAt(st.x);if(st.y<=gy){const sl=Math.atan(slope(st.x)),d=Math.abs(K.angDiff(st.a,sl));st.y=gy;st.air=false;K.burst(new THREE.Vector3(st.x,gy+.2,0),dustC,10,2.5,2,.6);
    if(d>.7||st.trick>.15){st.lastFlip=0;crash();st.a=sl;}else{const tot=Math.round(Math.abs(st.rot)/(Math.PI*2));if(tot>st.lastFlip){const n=tot-st.lastFlip;st.flips+=n;st.t-=n;K.flash('MORTAL!','−'+n+' s',800,'#ff8a3d');K.sfx.good();}st.lastFlip=0;st.a=sl;st.vx*=1-d*.4;K.sfx.bounce(.8);if(st.airT>1)K.toast(d<.15?'Aterragem perfeita!':'Boa aterragem!');}}}
  recT+=dt;if(recT>=.05){recT-=.05;rec.push([+st.x.toFixed(2),+st.y.toFixed(2),+st.a.toFixed(2)]);}
  if(st.x>=LEN-6&&!st.fin){st.fin=1;K.flash('META!','',1500,'#ffd23f');setTimeout(finish,1600);state='fin';}}
 else if(state==='fin'){st.vx*=Math.pow(.3,dt);st.x+=st.vx*dt;st.y=hAt(st.x);}
 st.x=Math.max(0,st.x);bike.position.set(st.x,st.y,0);bb.rotation.z=st.a;if(st.crash>0)bb.rotation.z+=Math.sin(st.crash*20)*.3;
 for(const w of B.wheels)w.rotation.z-=st.vx*dt/.44;
 // fantasma
 if(gData&&ghost.visible){const k=Math.min(gData.length-1,Math.floor(st.el/.05)),q=gData[k];if(q){ghost.position.set(q[0],q[1],-1.6);gb.rotation.z=q[2];for(const w of GB.wheels)w.rotation.z-=dt*8;const hg=K.$('hg');if(hg){const d=st.x-q[0];hg.textContent=(d>=0?'+':'')+d.toFixed(0)+' m';hg.style.color=d>=0?'#3dffa2':'#ff6b6b';}}}
 cam.position.x=K.damp(cam.position.x,st.x+3,5,dt);cam.position.y=K.damp(cam.position.y,st.y+3.5,4,dt);cam.position.z=K.damp(cam.position.z,15,3,dt);cam.lookAt(st.x+4,st.y+1,0);K.sunFollow(st.x,0);
 if(engG){engG.gain.value=state==='race'?.04:0;eng.frequency.value=70+Math.abs(st.vx)*9+(st.air?60:0)+(gas?40:0);}
 const ht=K.$('ht');if(ht){ht.textContent=tfmt(Math.max(0,st.t));K.$('hf').textContent=st.flips;const hs=K.$('hs');if(hs)hs.textContent=st.tricks;K.$('hp').style.width=Math.min(100,st.x/LEN*100)+'%';}}
const _sp=K.setPause;K.setPause=v=>{_sp(v);if(engG)engG.gain.value=0;};window.C30pause=f=>K.setPause(f===undefined?!K.paused:f);
K._dbg=()=>({state,x:+st.x.toFixed(1),y:+st.y.toFixed(1),vx:+st.vx.toFixed(1),air:st.air,flips:st.flips,tricks:st.tricks,t:+st.t.toFixed(1),el:+st.el.toFixed(1)});
K.loop(update);menu();
})();
