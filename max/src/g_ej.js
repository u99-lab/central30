// TITLE: Estaciona Já
// 15 níveis de estacionamento: entra no lugar verde, bem direito, sem tocar em nada.
(()=>{'use strict';
const S=K.store('ej',{stars:[],best:0,prec:[]});if(!S.data.prec)S.data.prec=[];
document.documentElement.style.setProperty('--kc','#3dffa2');
K.init({sky:0xa8d8ff,fog:[90,260],fov:50,far:600,shadow:34,sunPos:[18,40,12]});
const scene=K.scene,cam=K.camera;
// parque do centro comercial: alcatrão gasto, passeios, candeeiros, canteiros e prédios à volta
const lotT=K.tex(1024,1024,(c,w,h)=>{c.fillStyle='#50555f';c.fillRect(0,0,w,h);for(let i=0;i<14000;i++){const v=66+Math.random()*30|0;c.fillStyle=`rgb(${v},${v+4},${v+12})`;c.fillRect(Math.random()*w,Math.random()*h,2,2);}
 for(let i=0;i<10;i++){c.fillStyle='rgba(95,100,112,.32)';c.fillRect(Math.random()*w,Math.random()*h,50+Math.random()*120,40+Math.random()*80);}
 for(let i=0;i<34;i++){c.fillStyle='rgba(18,20,26,'+(.08+Math.random()*.14)+')';c.beginPath();c.ellipse(Math.random()*w,Math.random()*h,6+Math.random()*26,4+Math.random()*14,Math.random()*3,0,7);c.fill();}
 c.strokeStyle='rgba(28,30,36,.55)';c.lineWidth=1.6;for(let i=0;i<40;i++){let x=Math.random()*w,y=Math.random()*h;c.beginPath();c.moveTo(x,y);for(let k=0;k<7;k++){x+=(Math.random()-.5)*34;y+=(Math.random()-.5)*34;c.lineTo(x,y);}c.stroke();}
 c.strokeStyle='rgba(240,240,240,.75)';c.lineWidth=7;c.strokeRect(14,14,w-28,h-28);
 c.fillStyle='rgba(240,240,240,.7)';for(const [x,y,r] of [[w*.5,40,Math.PI/2],[w*.5,h-40,-Math.PI/2],[40,h*.5,0],[w-40,h*.5,Math.PI]]){c.save();c.translate(x,y);c.rotate(r);c.beginPath();c.moveTo(18,0);c.lineTo(-6,-12);c.lineTo(-6,-5);c.lineTo(-22,-5);c.lineTo(-22,5);c.lineTo(-6,5);c.lineTo(-6,12);c.closePath();c.fill();c.restore();}});
const lot=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.MeshLambertMaterial({map:lotT}));lot.rotation.x=-Math.PI/2;lot.receiveShadow=true;scene.add(lot);
K.plane(400,400,0x6cc070,0,-.05,0);
// lancis e passeio
const pave=K.tex(128,128,(c,w,h)=>{c.fillStyle='#c9c6be';c.fillRect(0,0,w,h);c.strokeStyle='rgba(0,0,0,.14)';c.lineWidth=2;for(let i=0;i<=w;i+=32){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(w,i);c.stroke();}},[30,2]);
for(const [x,z,w,d,ry] of [[0,-42.2,88,4,0],[0,42.2,88,4,0],[-42.2,0,4,80.4,0],[42.2,0,4,80.4,0]]){const m=new THREE.Mesh(new THREE.BoxGeometry(w,.18,d),new THREE.MeshLambertMaterial({map:pave}));m.position.set(x,.09,z);m.receiveShadow=true;scene.add(m);}
for(const [x,z,w,d] of [[0,-40.15,80.6,.3],[0,40.15,80.6,.3],[-40.15,0,.3,80.6],[40.15,0,.3,80.6]])K.box(w,.22,d,0xe8e6e0,x,.11,z);
// fachadas
const facT=(base,win,rows,cols,o={})=>K.tex(256,256,(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);const cw=w/cols,rh=h/rows;for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const x=k*cw+cw*.14,y=r*rh+rh*.18,ww=cw*.72,hh=rh*.6;c.fillStyle=win;c.fillRect(x,y,ww,hh);c.fillStyle='rgba(255,255,255,.18)';c.fillRect(x,y,ww*.4,hh);if(o.balc){c.fillStyle='rgba(40,40,40,.55)';c.fillRect(x-cw*.06,y+hh,ww+cw*.12,rh*.08);}}});
function bld(x,z,w,h,d,tex,rep,roof){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({map:tex}));tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(rep[0],rep[1]);m.position.set(x,h/2,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);K.box(w+.4,.5,d+.4,roof||0x8a8f98,x,h+.25,z);return m;}
// centro comercial a norte
bld(0,-52,96,13,14,facT('#e9edf2','#5d86b0',2,8),[4,1],0xd0d4da);
{const sg=K.tex(1024,160,(c,w,h)=>{c.fillStyle='#0f2a4a';c.fillRect(0,0,w,h);c.font='900 110px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#3dffa2';c.fillText('C30',w*.22,h/2+6);c.fillStyle='#fff';c.fillText('SHOPPING',w*.62,h/2+6);});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(20,3.1),new THREE.MeshBasicMaterial({map:sg}));m.position.set(0,10.6,-44.9);scene.add(m);
 K.box(22,.5,5,0xf2f2f2,0,4.4,-43.4);for(const x of [-10,10])K.box(.4,4.4,.4,0x9aa0a8,x,2.2,-41.2);const door=new THREE.Mesh(new THREE.PlaneGeometry(10,3.8),new THREE.MeshPhongMaterial({color:0x2a4a66,shininess:90}));door.position.set(0,1.9,-44.95);scene.add(door);}
bld(-50,4,12,22,82,facT('#f2e4d0','#4a6a8a',8,4,{balc:1}),[6,2],0xb5532f);
bld(50,0,12,15,82,facT('#d8dde4','#3a5a7a',5,6),[6,1.5]);
bld(0,52,96,10,12,facT('#f4c2a8','#46607e',3,6,{balc:1}),[6,1],0xb5532f);
for(let i=0;i<10;i++)K.tree(K.rand(-70,70),K.pick([-66,66]),K.rand(1.1,1.6));
// candeeiros e canteiros
const lampM=new THREE.MeshBasicMaterial({color:0xfff3c4});
for(const [x,z,ry] of [[-30,-41.5,0],[-10,-41.5,0],[10,-41.5,0],[30,-41.5,0],[-30,41.5,Math.PI],[-10,41.5,Math.PI],[10,41.5,Math.PI],[30,41.5,Math.PI],[-41.5,-20,Math.PI/2],[-41.5,20,Math.PI/2],[41.5,-20,-Math.PI/2],[41.5,20,-Math.PI/2]]){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);K.cyl(.09,.13,6.5,0x5a6270,0,3.25,0,g,8);K.box(.12,.12,1.6,0x5a6270,0,6.4,.75,g);K.box(.5,.16,.8,0x3a3f48,0,6.33,1.5,g);const l=new THREE.Mesh(new THREE.BoxGeometry(.4,.04,.6),lampM);l.position.set(0,6.24,1.5);g.add(l);}
for(const [x,z] of [[-41.6,-41.6],[41.6,-41.6],[-41.6,41.6],[41.6,41.6]]){K.box(3.2,.6,3.2,0xb8b2a6,x,.3,z);K.box(2.8,.1,2.8,0x5a3e2a,x,.62,z);K.tree(x,z,.9,0x4f9a4a);}
// carrinhos de compras
for(let i=0;i<5;i++){const g=new THREE.Group();g.position.set(20+i*.55,0,-43);scene.add(g);K.box(.5,.45,.8,0xb8c0c8,0,.7,0,g);K.box(.04,.3,.04,0x777777,0,.35,.3,g);K.box(.5,.04,.06,0xe8452c,0,.95,-.42,g);}
// peões a passear no passeio
const peds=[];for(let i=0;i<6;i++){const p=K.person({shirt:K.pick([0x2a8bff,0xe8452c,0x35d07f,0xffd23f,0xffffff,0x8a5ab4]),hair:K.pick([0x3a2a1c,0x111111,0xd8b060,0x8a5a2a]),shorts:K.pick([0x22305a,0x2a2a2a,0x6a5a4a])});peds.push({p,t:Math.random(),sp:K.rand(.006,.01)*(Math.random()<.5?1:-1)});}
const loopPos=t=>{t=((t%1)+1)%1;const L=42.4*8,d=t*L,s=84.8;let x,z,a;if(d<s){x=-42.4+d;z=-42.4;a=Math.PI/2;}else if(d<2*s){x=42.4;z=-42.4+(d-s);a=0;}else if(d<3*s){x=42.4-(d-2*s);z=42.4;a=-Math.PI/2;}else{x=-42.4;z=42.4-(d-3*s);a=Math.PI;}return [x,z,a];};
const ink=[];const line=(x,z,w,d,col=0xf4f4f4)=>{const m=K.plane(w,d,col,x,.02,z);m.material=new THREE.MeshBasicMaterial({color:col});ink.push(m);return m;};
// carros: carroçaria, vidros, espelhos, matrícula, luzes de travão e de marcha-atrás
const glassM=new THREE.MeshPhongMaterial({color:0x1c3448,shininess:110,specular:0x9ab0c4,transparent:true,opacity:.5});
const plateT=K.tex(128,32,(c,w,h)=>{c.fillStyle='#f4f4f4';c.fillRect(0,0,w,h);c.fillStyle='#1d4fa0';c.fillRect(0,0,16,h);c.fillStyle='#111';c.font='900 20px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('C3-0-EJ',w/2+8,h/2+1);});
function mkCar(col,mine){const g=new THREE.Group(),b=new THREE.Group();g.add(b);
 K.box(1.84,.46,4.1,col,0,.56,0,b);K.box(1.88,.18,4.18,0x1d1f24,0,.36,0,b);const hood=K.box(1.74,.14,1.25,col,0,.82,1.32,b);hood.rotation.x=.07;K.box(1.74,.16,.7,col,0,.84,-1.68,b);
 K.box(1.58,.12,1.8,col,0,1.37,-.32,b);for(const s of [-1,1])for(const z of [.52,-1.16])K.box(.1,.46,.1,col,s*.8,1.1,z,b);
 const ws=new THREE.Mesh(new THREE.BoxGeometry(1.56,.04,.72),glassM);ws.position.set(0,1.13,.72);ws.rotation.x=-.92;b.add(ws);const rw=new THREE.Mesh(new THREE.BoxGeometry(1.56,.04,.62),glassM);rw.position.set(0,1.13,-1.36);rw.rotation.x=.92;b.add(rw);
 for(const s of [-1,1]){const sw=new THREE.Mesh(new THREE.BoxGeometry(.04,.42,1.66),glassM);sw.position.set(s*.8,1.1,-.32);b.add(sw);K.box(.22,.12,.1,col,s*1.0,.98,.5,b);K.box(.04,.1,.08,0x9fd8ff,s*1.11,.98,.5,b);}
 K.box(1.5,.42,1.7,0x2a2a30,0,.78,-.32,b);K.box(1.5,.03,1.72,0x45454c,0,1.3,-.32,b);K.box(1.5,.12,.3,0x1c1c22,0,.95,.42,b);
 const tail=new THREE.MeshBasicMaterial({color:0x6a0a10}),rev=new THREE.MeshBasicMaterial({color:0x6a6a6a});
 for(const s of [-1,1]){const h=new THREE.Mesh(new THREE.BoxGeometry(.42,.14,.05),new THREE.MeshBasicMaterial({color:0xfff6c0}));h.position.set(s*.62,.68,2.06);b.add(h);const t=new THREE.Mesh(new THREE.BoxGeometry(.42,.14,.05),tail);t.position.set(s*.62,.7,-2.06);b.add(t);const r=new THREE.Mesh(new THREE.BoxGeometry(.14,.1,.05),rev);r.position.set(s*.3,.7,-2.07);b.add(r);}
 for(const z of [2.1,-2.1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(.6,.15),new THREE.MeshBasicMaterial({map:plateT}));p.position.set(0,.46,z);if(z<0)p.rotation.y=Math.PI;b.add(p);}
 const w=[];for(const [x,z] of [[-.92,1.3],[.92,1.3],[-.92,-1.3],[.92,-1.3]]){const p=new THREE.Group();p.position.set(x,.36,z);const m=K.cyl(.36,.36,.28,0x15171d,0,0,0,p,14);m.rotation.z=1.57;K.rim(m,.36,.28);g.add(p);w.push(p);}
 let drv=null;if(mine){drv=K.person({shirt:0xe8452c,parent:b,s:.62});drv.position.set(.38,.34,-.18);K.pose(drv,{armL:[-1.2,0,0],armR:[-1.2,0,0],legL:[-1.5,0,0],legR:[-1.5,0,0]});}
 g.userData={b,w,tail,rev,drv};scene.add(g);return g;}
const me={g:mkCar(0xe8452c,true),x:0,z:0,a:0,sp:0,steer:0};
// níveis: [nome, partida, lugar alvo {x,z,a}, obstáculos (carros parados e cones), tempo para 3 estrelas]
const C=(x,z,a)=>({t:'car',x,z,a}),N=(x,z)=>({t:'cone',x,z});
const row=(z,a,from,to,skip,step=3.2)=>{const o=[];for(let x=from;x<=to+.01;x+=step)if(Math.abs(x-skip)>.1)o.push(C(x,z,a));return o;};
const LEVELS=[
 ['Primeiro lugar',[0,-20,0],{x:0,z:8,a:0},[],12],
 ['Entre dois',[0,-20,0],{x:0,z:10,a:0},[C(-3.2,10,0),C(3.2,10,0)],14],
 ['Fila de carros',[-12,-18,0],{x:3.2,z:10,a:0},row(10,0,-9.6,12.8,3.2),16],
 ['De marcha-atrás',[0,-4,0],{x:0,z:-16,a:0},[C(-3.2,-16,0),C(3.2,-16,0)],16],
 ['Em espinha',[-14,-14,0],{x:4,z:9,a:.6},[C(0,9,.6),C(8,9,.6),C(-4,9,.6)],16],
 ['Lugar de lado',[-18,4,Math.PI/2],{x:2,z:12,a:Math.PI/2},[C(-4.6,12,Math.PI/2),C(8.6,12,Math.PI/2)],18],
 ['Cones apertados',[0,-22,0],{x:0,z:14,a:0},[N(-2,0),N(2,0),N(-2,4),N(2,4),N(-1.6,8),N(1.6,8),C(-3.2,14,0),C(3.2,14,0)],18],
 ['Ziguezague',[-16,-20,0],{x:14,z:16,a:0},[N(-8,-10),N(-8,-6),N(-4,-2),N(0,2),N(4,6),N(8,10),C(10.8,16,0),C(17.2,16,0)],22],
 ['Paralelo',[-16,0,Math.PI/2],{x:2,z:6,a:Math.PI/2},[C(-3.6,6,Math.PI/2),C(7.6,6,Math.PI/2)],20],
 ['Parque cheio',[0,-22,0],{x:-6.4,z:10,a:Math.PI},row(10,Math.PI,-16,16,-6.4).concat(row(-2,0,-16,16,99)),24],
 ['Garagem',[0,-20,0],{x:0,z:16,a:Math.PI},[N(-2.2,10),N(2.2,10),N(-2.2,13),N(2.2,13),N(-2.2,16),N(2.2,16),N(-2.2,19),N(2.2,19),N(0,20.5)],24],
 ['Rotunda',[0,-22,0],{x:-14,z:0,a:Math.PI/2},[N(0,0),N(3,0),N(-3,0),N(0,3),N(0,-3),N(2,2),N(-2,2),N(2,-2),N(-2,-2),C(-14,-3.4,Math.PI/2),C(-14,3.4,Math.PI/2)],24],
 ['Paralelo difícil',[-18,-2,Math.PI/2],{x:3,z:6,a:Math.PI/2},[C(-2.4,6,Math.PI/2),C(8.4,6,Math.PI/2),N(3,8.4),N(0,8.4),N(6,8.4)],24],
 ['Corredor estreito',[0,-24,0],{x:0,z:20,a:0},[...[-16,-12,-8,-4,0,4,8,12].flatMap(z=>[N(-1.9,z),N(1.9,z)]),C(-3.2,20,0),C(3.2,20,0)],26],
 ['Mestre do parque',[18,-20,-Math.PI/2],{x:-12,z:14,a:-Math.PI/2},[...row(-6,0,-16,16,99,4),C(-12,10.6,-Math.PI/2),C(-12,17.4,-Math.PI/2),N(-4,14),N(-4,10),N(-4,18)],30]];
let lv=0,state='menu',objs=[],spot=null,T=0,hits=0,okT=0,camMode=0;
const conesG=new THREE.ConeGeometry(.28,.7,10);
function clear(){for(const o of objs)scene.remove(o.m);objs=[];for(const m of ink)scene.remove(m);ink.length=0;if(spot)scene.remove(spot);}
function load(i){clear();lv=i;const L=LEVELS[i];me.x=L[1][0];me.z=L[1][1];me.a=L[1][2];me.sp=0;me.steer=0;T=0;hits=0;okT=0;
 for(const o of L[3]){if(o.t==='car'){const g=mkCar(K.pick([0x2a8bff,0xffffff,0x35d07f,0xffd23f,0x8a93ad,0x1b2340]));g.position.set(o.x,0,o.z);g.rotation.y=o.a;objs.push({m:g,t:'car',x:o.x,z:o.z,a:o.a,hw:.95,hd:2.05});}
  else{const m=new THREE.Mesh(conesG,K.mat(0xff7a2f));m.position.set(o.x,.35,o.z);m.castShadow=true;scene.add(m);objs.push({m,t:'cone',x:o.x,z:o.z,r:.35});}}
 // linhas dos lugares (só dos carros parados e do alvo)
 const t=L[2];spot=new THREE.Group();spot.position.set(t.x,.03,t.z);spot.rotation.y=t.a;const fill=new THREE.Mesh(new THREE.PlaneGeometry(2.6,5),new THREE.MeshBasicMaterial({color:0x3dffa2,transparent:true,opacity:.28}));fill.rotation.x=-Math.PI/2;spot.add(fill);
 for(const [x,z,w,d] of [[-1.3,0,.12,5],[1.3,0,.12,5],[0,2.5,2.72,.12],[0,-2.5,2.72,.12]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:0x3dffa2}));m.rotation.x=-Math.PI/2;m.position.set(x,.01,z);spot.add(m);}
 const ar=new THREE.Mesh(new THREE.ConeGeometry(.5,1,3),new THREE.MeshBasicMaterial({color:0x3dffa2}));ar.rotation.x=-Math.PI/2;ar.position.set(0,.02,1.5);spot.add(ar);scene.add(spot);
 for(const o of objs)if(o.t==='car'){const g=new THREE.Group();g.position.set(o.x,.025,o.z);g.rotation.y=o.a;for(const sx of [-1.3,1.3]){const m=new THREE.Mesh(new THREE.PlaneGeometry(.12,5),new THREE.MeshBasicMaterial({color:0xf4f4f4}));m.rotation.x=-Math.PI/2;m.position.x=sx;g.add(m);}scene.add(g);ink.push(g);}
 state='play';K.screen(null);K.play(true);K.useStick=true;K.pad([['Space','Travão'],['KeyC','Câmara']]);
 K.hud(`<div class="k-tl"><div class="k-pill"><small>Nível ${i+1}/${LEVELS.length}</small><b>${L[0]}</b></div></div><div class="k-tr"><div class="k-pill"><small>Tempo</small><b id="ht">0.0</b></div><div class="k-pill"><small>Toques</small><b id="hh">0</b></div></div><div class="k-bc" style="flex-direction:column"><div class="k-meter" style="width:220px;height:14px"><i id="hp" style="width:0;background:#3dffa2"></i></div><div id="hs" class="k-hint" style="display:flex;gap:14px"></div><div class="k-hint" id="hi">Entra no lugar verde, bem direito, e pára</div></div>`);sensKey='';
 K.flash('NÍVEL '+(i+1),L[0],1300,'#3dffa2');}
function menu(){state='menu';K.play(false);if(!objs.length)load(0),state='menu',K.play(false);
 const done=S.data.stars;K.screen(`<div class="k-title">Estaciona <em>Já</em></div><div class="k-lead">15 lugares cada vez mais apertados. Entra no verde, bem direito, sem bater.</div>
 <div class="k-row">${LEVELS.map((L,i)=>{const open=i===0||done[i-1]>0;return `<button class="k-chip" data-a="go" data-v="${i}" ${open?'':'disabled'}>${i+1}<small>${open?'★'.repeat(done[i]||0)+'☆'.repeat(3-(done[i]||0)):'🔒'}</small></button>`;}).join('')}</div>
 <table class="k-tab"><tr><td>Estrelas</td><td>${done.reduce((a,b)=>a+(b||0),0)} / ${LEVELS.length*3}</td></tr></table>${K.keysHelp([['W S','acelerar · marcha-atrás'],['A D','virar'],['ESPAÇO','travão'],['C','câmara: atrás · de cima · condutor'],['P','pausa']])}`,{go:v=>load(+v)});}
K.onQuit=menu;K.me=()=>state==='play'?me.g:null;
function win(){state='done';K.play(false);const L=LEVELS[lv],st=hits>0?1:T<L[4]?3:T<L[4]*1.6?2:1;if(st>(S.data.stars[lv]||0))S.data.stars[lv]=st;const prec=Math.round(K.clamp(100-lastAcc.off/.75*35-lastAcc.ang/.12*25,0,100));const pb=prec>(S.data.prec[lv]||0);if(pb)S.data.prec[lv]=prec;S.save();u0().tail.color.setHex(0x6a0a10);u0().rev.color.setHex(0x6a6a6a);K.sfx.win();K.confetti(new THREE.Vector3(me.x,1.5,me.z));
 if(lv===LEVELS.length-1)K.unlock('ej-mestre','Estaciona Já · Mestre do parque');if(S.data.stars.filter(s=>s===3).length===LEVELS.length)K.unlock('ej-45','Estaciona Já · 45 estrelas');
 K.screen(`<div class="k-title"><em>${'★'.repeat(st)}${'☆'.repeat(3-st)}</em></div><div class="k-lead">Estacionado em ${T.toFixed(1)} s${hits?' · '+hits+' toque'+(hits>1?'s':''):' · sem tocar em nada'}<br>Precisão: <b>${prec}%</b>${pb?' · melhor marca!':' · melhor '+(S.data.prec[lv]||0)+'%'}</div>${lv<LEVELS.length-1?'<button class="k-go" data-a="n">Próximo nível</button>':''}<button class="k-alt" data-a="r">Repetir</button><button class="k-alt" data-a="m">Níveis</button>`,{n:()=>load(lv+1),r:()=>load(lv),m:menu});}
function corners(x,z,a,hw,hd){const c=Math.cos(a),s=Math.sin(a);return [[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]].map(([u,v])=>[x+u*c+v*s,z-u*s+v*c]);}
function obbHit(A,B){const axes=[];for(const P of [A,B])for(let i=0;i<2;i++){const p=P[i],q=P[i+1];axes.push([q[1]-p[1],p[0]-q[0]]);}
 for(const [ax,az] of axes){let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const p of A){const d=p[0]*ax+p[1]*az;a0=Math.min(a0,d);a1=Math.max(a1,d);}for(const p of B){const d=p[0]*ax+p[1]*az;b0=Math.min(b0,d);b1=Math.max(b1,d);}if(a1<b0||b1<a0)return false;}return true;}
let hitCd=0,beepT=0,sensKey='',lastAcc={off:9,ang:1};const u0=()=>me.g.userData;
// sensores de estacionamento: distância à frente e atrás (só o que está à frente/atrás do carro, como os sensores a sério)
function sensors(){let f=9,r=9;const c=Math.cos(me.a),s=Math.sin(me.a),hw=.92,hd=2.05;
 const pt=(x,z,rad)=>{const dx=x-me.x,dz=z-me.z,lx=dx*c-dz*s,lz=dx*s+dz*c;if(Math.abs(lx)>hw+1)return;const d=Math.hypot(Math.max(0,Math.abs(lx)-hw),Math.max(0,Math.abs(lz)-hd))-rad;if(lz>hd-.25)f=Math.min(f,d);else if(lz<-(hd-.25))r=Math.min(r,d);};
 for(const o of objs){if(o.t==='cone'){if(!o.down)pt(o.x,o.z,o.r);continue;}if(Math.hypot(o.x-me.x,o.z-me.z)>9)continue;const C=corners(o.x,o.z,o.a,o.hw,o.hd);for(let i=0;i<4;i++){const A=C[i],B=C[(i+1)%4],n=Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1])/.45);for(let k=0;k<=n;k++)pt(A[0]+(B[0]-A[0])*k/n,A[1]+(B[1]-A[1])*k/n,0);}}
 return [Math.max(0,f),Math.max(0,r)];}
const bars=d=>[1.6,1,.5].map((th,i)=>`<i style="display:inline-block;width:15px;height:8px;margin:0 1px;border-radius:2px;background:${d<th?['#3dffa2','#ffd23f','#ff4040'][i]:'#ffffff30'}"></i>`).join('');
function update(dt){for(const q of peds){q.t+=q.sp*dt;const [x,z,a]=loopPos(q.t);q.p.position.set(x,.18,z);q.p.rotation.y=a+(q.sp<0?Math.PI:0);K.walk(q.p,K.time*7+q.t*50,.6);}
 if(state==='menu'||state==='done'){const t=K.time*.15;cam.position.set(Math.sin(t)*30,22,Math.cos(t)*30);cam.lookAt(0,0,0);return;}
 if(K.hit('KeyC')){camMode=(camMode+1)%3;K.toast(['Câmara de trás','Câmara de cima','Vista do condutor'][camMode]);}
 const ax=K.axis(),brake=K.down('Space'),thr=ax.y;const tgt=thr>0?9:thr<0?-5:0;
 if(brake)me.sp=K.damp(me.sp,0,8,dt);else if(thr)me.sp=K.damp(me.sp,tgt,1.6,dt);else me.sp=K.damp(me.sp,0,2.2,dt);
 me.steer=K.damp(me.steer,ax.x,6,dt);const ox=me.x,oz=me.z,oa=me.a;me.a-=me.steer*me.sp*.18*dt;me.x+=Math.sin(me.a)*me.sp*dt;me.z+=Math.cos(me.a)*me.sp*dt;
 me.x=K.clamp(me.x,-40,40);me.z=K.clamp(me.z,-40,40);
 // choques
 hitCd-=dt;const mine=corners(me.x,me.z,me.a,.9,2);let bump=false;
 for(const o of objs){if(o.t==='car'){if(obbHit(mine,corners(o.x,o.z,o.a,o.hw,o.hd)))bump=true;}else if(!o.down){const lx=(o.x-me.x)*Math.cos(me.a)-(o.z-me.z)*Math.sin(me.a),lz=(o.x-me.x)*Math.sin(me.a)+(o.z-me.z)*Math.cos(me.a);if(Math.abs(lx)<.9+o.r&&Math.abs(lz)<2+o.r){o.down=true;o.m.rotation.z=1.4;o.m.position.y=.2;o.m.position.x+=Math.sin(me.a)*.6;hits++;K.sfx.bounce();K.toast('Derrubaste um cone!');}}}
 if(bump){me.x=ox;me.z=oz;me.a=oa;if(Math.abs(me.sp)>.6&&hitCd<=0){hits++;hitCd=.8;K.sfx.hit();K.shake=.2;K.toast('Bateste!');}me.sp*=-.2;}
 const u=me.g.userData;me.g.position.set(me.x,0,me.z);me.g.rotation.y=me.a;{const braking=brake||(thr<0&&me.sp>.3)||(thr>0&&me.sp<-.3);u.tail.color.setHex(braking?0xff2030:0x6a0a10);u.rev.color.setHex(me.sp<-.05||(thr<0&&me.sp<.3)?0xffffff:0x6a6a6a);if(u.drv)u.drv.visible=camMode!==2;}
 {const [sf,sr]=sensors(),k=bars(sf)+'|'+bars(sr);if(k!==sensKey){sensKey=k;K.$('hs').innerHTML=`<span>Frente ${bars(sf)}</span><span>Trás ${bars(sr)}</span>`;}const sd=me.sp<-.05?sr:me.sp>.05?sf:Math.min(sf,sr);beepT-=dt;if(sd<1.6&&beepT<=0){K.tone(sd<.3?1500:1700,sd<.3?.09:.06,'sine',.1);beepT=sd<.3?.08:.07+sd*.32;}}for(let i=0;i<4;i++){const w=u.w[i],lx=w.position.x,lz=w.position.z,oldX=ox+Math.cos(oa)*lx+Math.sin(oa)*lz,oldZ=oz-Math.sin(oa)*lx+Math.cos(oa)*lz,newX=me.x+Math.cos(me.a)*lx+Math.sin(me.a)*lz,newZ=me.z-Math.sin(me.a)*lx+Math.cos(me.a)*lz;const steer=i<2?-me.steer*.5:0;w.rotation.y=steer;const heading=me.a+steer,travel=(newX-oldX)*Math.sin(heading)+(newZ-oldZ)*Math.cos(heading);K.roll(w.children[0],travel/.36);}
 // dentro do lugar?
 const t=LEVELS[lv][2],dx=me.x-t.x,dz=me.z-t.z,lx=dx*Math.cos(t.a)-dz*Math.sin(t.a),lz=dx*Math.sin(t.a)+dz*Math.cos(t.a),da=Math.abs(K.angDiff(me.a,t.a)),da2=Math.min(da,Math.PI-da);
 const inside=Math.abs(lx)<.45&&Math.abs(lz)<.6&&da2<.12;T+=dt;lastAcc={off:Math.hypot(lx,lz),ang:da2};
 if(inside&&Math.abs(me.sp)<.4){okT+=dt;if(okT>1){win();return;}}else okT=Math.max(0,okT-dt*2);
 const q=Math.max(0,1-Math.hypot(lx,lz)/6)*(1-Math.min(1,da2/.6));K.$('ht').textContent=T.toFixed(1);K.$('hh').textContent=hits;K.$('hp').style.width=(inside?100*Math.min(1,okT):q*80)+'%';K.$('hi').textContent=inside?(Math.abs(me.sp)<.4?'Perfeito… aguenta!':'Pára o carro'):Math.hypot(lx,lz)<3?(da2>.12?'Endireita o carro':'Quase lá'):'Entra no lugar verde, bem direito, e pára';
 // câmara
 if(camMode===0){cam.position.x=K.damp(cam.position.x,me.x-Math.sin(me.a)*10,4,dt);cam.position.z=K.damp(cam.position.z,me.z-Math.cos(me.a)*10,4,dt);cam.position.y=K.damp(cam.position.y,7.5,4,dt);cam.lookAt(me.x+Math.sin(me.a)*7,0,me.z+Math.cos(me.a)*7);}
 else if(camMode===1){cam.position.x=K.damp(cam.position.x,me.x,5,dt);cam.position.z=K.damp(cam.position.z,me.z-1,5,dt);cam.position.y=K.damp(cam.position.y,20,5,dt);cam.lookAt(me.x,0,me.z);}
 else{const c=Math.cos(me.a),s=Math.sin(me.a),W=(lx,ly,lz)=>[me.x+lx*c+lz*s,ly,me.z-lx*s+lz*c],back=me.sp<-.3||(thr<0&&me.sp<.2);const P=W(.34,1.24,-.32),Q=W(back?.15:.34,back?1.0:.85,back?-8:8);cam.position.set(P[0],P[1],P[2]);cam.lookAt(Q[0],Q[1],Q[2]);}}
K._dbg=()=>({state,lv,T:+T.toFixed(1),hits,x:+me.x.toFixed(1),z:+me.z.toFixed(1)});K._put=(o)=>Object.assign(me,o);
load(0);K.loop(update);menu();
})();
