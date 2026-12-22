// TITLE: Hóquei de Mesa
// Air hockey 3D no salão de jogos: mesa com luzes, rasto do disco, poderes na mesa e uma liga de 5 adversários. Primeiro a 7 ganha.
(()=>{'use strict';
const S=K.store('ah',{wins:[0,0,0,0,0],best:0,fast:0,goals:0});
if(S.data.wins.length<5){while(S.data.wins.length<5)S.data.wins.push(0);}
document.documentElement.style.setProperty('--kc','#4fd0ff');
K.init({sky:0x0c0820,fog:[14,40],fov:46,shadow:6,hemi:.5,sunI:.75,sunPos:[1.5,12,3],skyLight:0xb8c8ff,groundLight:0x1a1030,far:120});
const scene=K.scene,cam=K.camera,TW=2.2,TL=4,PR=.13,MR=.2,GW=.62,TY=.9;
const RIV=[{n:'Rui',L:.35,st:'calmo',shirt:0x35d07f,hair:0x3a2a1c,txt:'Joga devagar. Bom para aquecer.'},
 {n:'Bia',L:.55,st:'def',shirt:0xffd23f,hair:0x6a3a1c,txt:'Defende muito bem a baliza.'},
 {n:'Tó Zé',L:.66,st:'atk',shirt:0xff8a3d,hair:0x111111,txt:'Ataca sem parar. Cuidado com o contra-ataque.'},
 {n:'Stôr Paulo',L:.8,st:'bal',shirt:0x2a4d8f,hair:0x9a9a9a,txt:'Rápido e certeiro.'},
 {n:'Marta, a campeã',L:.95,st:'atk',shirt:0xb46bff,hair:0x2a1a10,txt:'Campeã do salão. Quase não falha.'}];
// ---------- salão
const carpet=K.tex(256,256,(c,w,h)=>{c.fillStyle='#120c2a';c.fillRect(0,0,w,h);const cols=['#ff3d8b','#4fd0ff','#ffd23f','#3dffa2','#b46bff'];c.lineWidth=4;
 for(let i=0;i<26;i++){c.strokeStyle=cols[i%5];c.fillStyle=cols[(i+2)%5];const x=Math.random()*w,y=Math.random()*h,r=6+Math.random()*12,t=i%4;c.globalAlpha=.85;
  if(t===0){c.beginPath();c.arc(x,y,r,0,7);c.stroke();}else if(t===1){c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r,y+r);c.lineTo(x-r,y+r);c.closePath();c.stroke();}
  else if(t===2){c.beginPath();c.moveTo(x-r*1.5,y);for(let k=0;k<4;k++)c.quadraticCurveTo(x-r*1.5+k*r*.75+r*.37,y+(k%2?r:-r)*.6,x-r*1.5+(k+1)*r*.75,y);c.stroke();}else{c.fillRect(x-3,y-3,6,6);}}},[6,6]);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshLambertMaterial({map:carpet}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
const wallM=new THREE.MeshLambertMaterial({color:0x221636});
for(const [x,z,ry,w] of [[0,-7,0,18],[-8,0,Math.PI/2,16],[8,0,-Math.PI/2,16],[0,7.5,Math.PI,18]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,6),wallM);m.position.set(x,3,z);m.rotation.y=ry;scene.add(m);}
const ceil=new THREE.Mesh(new THREE.PlaneGeometry(18,16),new THREE.MeshLambertMaterial({color:0x140e24}));ceil.rotation.x=Math.PI/2;ceil.position.y=4.8;scene.add(ceil);
const neonM=c=>new THREE.MeshBasicMaterial({color:c});
const tube=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),neonM(c));m.position.set(x,y,z);scene.add(m);return m;};
tube(17.6,.06,.06,0xff3d8b,0,2.9,-6.95);tube(17.6,.06,.06,0x4fd0ff,0,.5,-6.95);tube(.06,.06,15.6,0x4fd0ff,-7.95,2.9,0);tube(.06,.06,15.6,0xff3d8b,7.95,2.9,0);
const sign=K.tex(1024,160,(c,w,h)=>{c.clearRect(0,0,w,h);c.font='900 104px system-ui';c.textAlign='center';c.textBaseline='middle';for(const [b,col] of [[40,'#ff3d8b'],[14,'#ff7ab0'],[0,'#ffe3f0']]){c.shadowColor='#ff3d8b';c.shadowBlur=b;c.fillStyle=col;c.fillText('SALÃO DE JOGOS',w/2,h/2+6);}});
const sg=new THREE.Mesh(new THREE.PlaneGeometry(7,1.1),new THREE.MeshBasicMaterial({map:sign,transparent:true}));sg.position.set(0,3.7,-6.9);scene.add(sg);
// máquinas de arcada
const scr=i=>K.tex(64,64,(c,w,h)=>{c.fillStyle=['#0a1a40','#200a30','#0a2a1a','#2a1a0a'][i%4];c.fillRect(0,0,w,h);for(let k=0;k<40;k++){c.fillStyle=['#ff3d8b','#4fd0ff','#ffd23f','#3dffa2','#ffffff'][k%5];c.fillRect((Math.random()*16|0)*4,(Math.random()*16|0)*4,4,4);}c.fillStyle='#fff';c.font='900 12px monospace';c.fillText(['C30','1UP','GO!','HI'][i%4],4,14);});
const screens=[];
function cabinet(x,z,ry,i){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);const col=[0x2a3a8f,0x8f2a5a,0x1f6f5a,0x6a2a8f,0x8f5a1a][i%5];
 K.box(1,1.1,.8,col,0,.55,0,g);K.box(1,.9,.55,col,0,1.55,-.12,g);K.box(1,.3,.8,col,0,2.15,0,g);K.box(1.02,.35,.5,0x111122,0,1.02,.32,g).rotation.x=-.3;
 const s=new THREE.Mesh(new THREE.PlaneGeometry(.78,.6),new THREE.MeshBasicMaterial({map:scr(i)}));s.position.set(0,1.6,.17);s.rotation.x=-.12;g.add(s);screens.push(s);
 const mq=new THREE.Mesh(new THREE.PlaneGeometry(.9,.22),neonM([0xff3d8b,0x4fd0ff,0xffd23f,0x3dffa2][i%4]));mq.position.set(0,2.15,.41);g.add(mq);
 for(const dx of [-.22,.1,.26])K.cyl(.035,.035,.05,[0xff3030,0x3080ff,0xffd23f][(i+Math.round(dx*10))%3],dx,1.17,.42,g,8);}
[-5.4,-4.2,-3,3,4.2,5.4].forEach((x,i)=>cabinet(x,-6.4,0,i));[-4.5,-3.2,-1.9].forEach((z,i)=>cabinet(-7.4,z,Math.PI/2,i+2));[-4.5,-3.2,-1.9].forEach((z,i)=>cabinet(7.4,z,-Math.PI/2,i+4));
// máquina das garras e bancos
{const g=new THREE.Group();g.position.set(-5.5,0,2.5);g.rotation.y=Math.PI/2;scene.add(g);K.box(1.3,1,1.3,0xff3d8b,0,.5,0,g);const gl=new THREE.Mesh(new THREE.BoxGeometry(1.2,1.2,1.2),new THREE.MeshPhongMaterial({color:0xbfe8ff,transparent:true,opacity:.25,shininess:100}));gl.position.y=1.6;g.add(gl);K.box(1.3,.25,1.3,0xff3d8b,0,2.3,0,g);for(let i=0;i<10;i++)K.sph(.12,[0xffd23f,0x4fd0ff,0x3dffa2,0xff8a3d][i%4],K.rand(-.4,.4),1.1+Math.random()*.15,K.rand(-.4,.4),g,8);}
for(const x of [-3,3])for(const z of [3.6]){K.cyl(.22,.22,.08,0xd23f5a,x,.72,z,null,14);K.cyl(.04,.04,.7,0x888888,x,.36,z,null,6);}
for(const [x,c] of [[-2.2,0xff3d8b],[2.2,0x4fd0ff]]){const l=new THREE.PointLight(c,.9,9,1.6);l.position.set(x,2.6,-1.2);scene.add(l);}
const tl=new THREE.PointLight(0xffffff,.55,6,1.5);tl.position.set(0,3,0);scene.add(tl);
// ---------- mesa
const tT=K.tex(256,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#e9f0ff');g.addColorStop(.5,'#f7fbff');g.addColorStop(1,'#e9f8ff');c.fillStyle=g;c.fillRect(0,0,w,h);
 c.fillStyle='rgba(30,40,90,.16)';for(let y=6;y<h;y+=12)for(let x=6;x<w;x+=12){c.beginPath();c.arc(x,y,1.3,0,7);c.fill();}
 c.lineWidth=5;c.strokeStyle='#ff3d8b';c.beginPath();c.moveTo(0,h/2);c.lineTo(w,h/2);c.stroke();c.beginPath();c.arc(w/2,h/2,42,0,7);c.stroke();c.beginPath();c.arc(w/2,h/2,8,0,7);c.fillStyle='#ff3d8b';c.fill();
 c.strokeStyle='#ff3d8b';c.beginPath();c.arc(w/2,0,72,0,7);c.stroke();c.strokeStyle='#2a8bff';c.beginPath();c.arc(w/2,h,72,0,7);c.stroke();
 c.lineWidth=3;c.strokeStyle='rgba(255,61,139,.5)';c.beginPath();c.moveTo(0,h*.25);c.lineTo(w,h*.25);c.stroke();c.strokeStyle='rgba(42,139,255,.5)';c.beginPath();c.moveTo(0,h*.75);c.lineTo(w,h*.75);c.stroke();
 c.save();c.translate(w/2,h*.62);c.font='900 30px system-ui';c.textAlign='center';c.fillStyle='rgba(42,90,200,.18)';c.fillText('CENTRAL 30',0,0);c.restore();});
const top=new THREE.Mesh(new THREE.PlaneGeometry(TW,TL),new THREE.MeshPhongMaterial({map:tT,shininess:140,specular:0x666677}));top.rotation.x=-Math.PI/2;top.position.y=TY;top.receiveShadow=true;scene.add(top);
const railM=K.mat(0x1b1f33);
for(const s of [-1,1]){K.box(.12,.14,TL+.24,railM,s*(TW/2+.06),TY+.07,0);for(const e of [-1,1])K.box((TW-GW)/2,.14,.12,railM,e*(GW/2+(TW-GW)/4),TY+.07,s*(TL/2+.06));}
// tiras de luz LED nos rebordos: azul do teu lado, rosa do lado dele
const ledMe=neonM(0x4fd0ff),ledOp=neonM(0xff3d8b),leds=[];
for(const s of [-1,1]){for(const h of [-1,1]){const m=new THREE.Mesh(new THREE.BoxGeometry(.03,.025,TL/2),h>0?ledMe:ledOp);m.position.set(s*(TW/2+.06),TY+.15,h*TL/4);scene.add(m);}
 for(const e of [-1,1]){const m=new THREE.Mesh(new THREE.BoxGeometry((TW-GW)/2,.025,.03),s>0?ledMe:ledOp);m.position.set(e*(GW/2+(TW-GW)/4),TY+.15,s*(TL/2+.06));scene.add(m);}}
// boca das balizas (acende no golo)
const goalM=[new THREE.MeshBasicMaterial({color:0x4fd0ff,transparent:true,opacity:.35}),new THREE.MeshBasicMaterial({color:0xff3d8b,transparent:true,opacity:.35})];
for(const [i,s] of [[0,1],[1,-1]]){const m=new THREE.Mesh(new THREE.BoxGeometry(GW,.12,.1),goalM[i]);m.position.set(0,TY+.0,s*(TL/2+.08));scene.add(m);}
K.box(TW+.3,.62,TL+.3,0x101426,0,TY-.38,0);K.box(TW+.34,.06,TL+.34,0x2a3050,0,TY-.06,0);
for(const [x,z] of [[-1,-1.8],[1,-1.8],[-1,1.8],[1,1.8]])K.box(.14,.5,.14,0x0c0c14,x,.2,z);
// brilho por baixo da mesa
const glowT=K.tex(128,128,(c,w,h)=>{const g=c.createRadialGradient(64,64,10,64,64,64);g.addColorStop(0,'rgba(120,80,255,.9)');g.addColorStop(.6,'rgba(80,160,255,.35)');g.addColorStop(1,'rgba(80,160,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});
const under=new THREE.Mesh(new THREE.PlaneGeometry(TW+2.4,TL+2.4),new THREE.MeshBasicMaterial({map:glowT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));under.rotation.x=-Math.PI/2;under.position.y=.02;scene.add(under);
// muro (poder): barra que tapa a baliza
const walls=[0,1].map(i=>{const m=new THREE.Mesh(new THREE.BoxGeometry(GW+.1,.1,.05),neonM(i?0xff3d8b:0x4fd0ff));m.position.set(0,TY+.06,(i?-1:1)*(TL/2-.02));m.visible=false;scene.add(m);return m;});
// ---------- batedores e discos
const mallet=c=>{const g=new THREE.Group();K.cyl(MR,MR*1.02,.06,c,0,.03,0,g,28);K.cyl(MR*.82,MR*.82,.012,0xffffff,0,.066,0,g,28);K.cyl(.07,.085,.15,c,0,.13,0,g,16);K.sph(.085,c,0,.22,0,g,14);g.position.y=TY;scene.add(g);return g;};
const meM=mallet(0x2a8bff),opM=mallet(0xe8352c);
const trailG=new THREE.CircleGeometry(PR*.9,18);
function mkPuck(){const g=new THREE.Group();K.cyl(PR,PR,.04,0x15151a,0,0,0,g,28);const r=new THREE.Mesh(new THREE.RingGeometry(PR*.5,PR*.86,28),new THREE.MeshBasicMaterial({color:0xffd23f}));r.rotation.x=-Math.PI/2;r.position.y=.022;g.add(r);g.position.y=TY+.02;scene.add(g);
 const tr=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(trailG,new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=TY+.005;scene.add(m);tr.push(m);}
 return {g,tr,hist:[],x:0,z:0,vx:0,vz:0,last:-1};}
let pucks=[mkPuck()];
const me={x:0,z:1.4,vx:0,vz:0,r:MR},op={x:0,z:-1.4,vx:0,vz:0,r:MR};
// adversário de carne e osso e público
let rival=null;function mkRival(i){if(rival)scene.remove(rival);const R=RIV[i];rival=K.person({shirt:R.shirt,hair:R.hair,shorts:0x222233,s:.86});rival.position.set(0,0,-TL/2-.62);K.pose(rival,{armR:[-1.05,0,.1],armL:[-.2,0,0]});}
const fans=[];for(const [x,z,c] of [[-2.9,-2.1,0xe8452c],[3,-1.7,0x35d07f],[-3.3,.1,0xffd23f],[3.4,.3,0x4fd0ff],[-1.7,-4,0xff8a3d],[1.9,-4.1,0xffffff],[3.7,-3.1,0xb46bff]]){const p=K.person({shirt:c,hair:K.pick([0x3a2a1c,0x111111,0x8a5a2a,0xd8b060]),s:.82});p.position.set(x,0,z);p.lookAt(0,0,0);fans.push({p,ph:Math.random()*6,j:0});}
// ---------- poderes
const PW={multi:{t:'2×',n:'Multidisco',c:'#ffd23f',d:0},big:{t:'XL',n:'Batedor gigante',c:'#3dffa2',d:10},wall:{t:'▮',n:'Muro na baliza',c:'#4fd0ff',d:7},slow:{t:'≈',n:'Adversário lento',c:'#b46bff',d:7}};
const pwTex={};for(const k in PW)pwTex[k]=K.tex(128,128,(c,w,h)=>{c.fillStyle=PW[k].c;c.beginPath();c.arc(64,64,58,0,7);c.fill();c.fillStyle='#120c26';c.beginPath();c.arc(64,64,46,0,7);c.fill();c.fillStyle=PW[k].c;c.font='900 '+(k==='wall'?70:52)+'px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(PW[k].t,64,68);});
const item=new THREE.Sprite(new THREE.SpriteMaterial({map:pwTex.multi,transparent:true}));item.scale.set(.3,.3,.3);item.visible=false;scene.add(item);
let itemK=null,itemT=0,itemX=0,itemZ=0,nextItem=8;
const eff={big:[0,0],wall:[0,0],slow:[0,0]};// tempo restante por jogador (0 = tu, 1 = ele)
let state='menu',score=[0,0],lvl=0,serveT=0,ptr=null,ptrOn=false,stillT=0,goalFx=[0,0],flashT=0,rallyHits=0;
function resetPucks(towards){for(let i=1;i<pucks.length;i++){scene.remove(pucks[i].g);pucks[i].tr.forEach(m=>scene.remove(m));}pucks=[pucks[0]];const pk=pucks[0];pk.x=0;pk.z=towards>0?.6:-.6;pk.vx=pk.vz=0;pk.last=-1;pk.hist.length=0;serveT=.8;rallyHits=0;}
function clearEff(){for(const k in eff)eff[k]=[0,0];item.visible=false;itemK=null;nextItem=7;}
function start(l){lvl=l;score=[0,0];me.x=0;me.z=1.4;op.x=0;op.z=-1.4;clearEff();resetPucks(1);mkRival(l);state='play';K.screen(null);K.play(true);hud();K.sfx.whistle();K.flash('VS '+RIV[l].n.toUpperCase(),'Primeiro a 7',1300,'#4fd0ff');}
function effTxt(i){return Object.keys(eff).filter(k=>eff[k][i]>0).map(k=>`<div class="k-pill" style="border:1px solid ${PW[k].c}"><small>${i?RIV[lvl].n:'Tu'}</small><b style="color:${PW[k].c}">${PW[k].n} ${Math.ceil(eff[k][i])}s</b></div>`).join('');}
let hudKey='';
function hud(force){const k=score+'|'+Object.values(eff).map(a=>a.map(Math.ceil).join(',')).join(';');if(!force&&k===hudKey)return;hudKey=k;
 K.hud(`<div class="k-tc"><div class="k-pill" style="text-align:center;min-width:220px"><small>Primeiro a 7 · ${RIV[lvl].n}</small><b><span style="color:#7fdcff">${K.name()} ${score[0]}</span> – <span style="color:#ff7ab0">${score[1]} ${RIV[lvl].n.split(',')[0]}</span></b></div></div><div class="k-tl">${effTxt(0)}</div><div class="k-tr">${effTxt(1)}</div><div class="k-bc"><div class="k-hint">${K.touch?'Arrasta o dedo para mexer o batedor':'Rato ou W A S D para mexer o batedor'} · apanha os poderes com o disco</div></div>`);}
function goal(who,pk){score[who]++;const sp=Math.hypot(pk.vx,pk.vz)*3.6;goalFx[who]=1.2;flashT=.6;K.shake=.12;
 if(who===0){S.data.goals++;if(sp>S.data.fast){S.data.fast=sp;}S.save();}
 K.flash(who===0?'GOLO!':'GOLO DELE',score[0]+' – '+score[1]+' · '+sp.toFixed(0)+' km/h',1200,who===0?'#3dffa2':'#ff6b6b');
 const gp=new THREE.Vector3(pk.x,TY+.2,who===0?-TL/2:TL/2);K.burst(gp,who===0?[0x4fd0ff,0xffffff,0x3dffa2]:[0xff3d8b,0xffffff,0xff8a3d],30,3,3,1);
 if(who===0){K.sfx.good();K.tone(392,.18,'square',.12);K.tone(523,.18,'square',.12,0,.15);K.tone(659,.3,'square',.12,0,.3);fans.forEach(f=>f.j=1.4);}else{K.sfx.bad();K.tone(160,.4,'sawtooth',.12,90);}
 if(score[who]>=7){setTimeout(()=>end(who===0),1300);state='over';hud(true);return;}resetPucks(who===0?-1:1);hud(true);}
function end(win){state='end';K.play(false);if(win){S.data.wins[lvl]++;S.save();K.sfx.win();K.confetti(new THREE.Vector3(0,1.6,0));if(lvl>=3)K.unlock('ah-stor','Hóquei · Ganhaste ao Stôr Paulo');if(score[1]===0)K.unlock('ah-7-0','Hóquei · 7–0!');}
 K.screen(`<div class="k-title">${win?'<em>Ganhaste!</em>':'Perdeste'}</div><div class="k-lead">${K.name()} ${score[0]} – ${score[1]} ${RIV[lvl].n}${win&&lvl===4?'<br><b>És o novo campeão do salão!</b>':''}</div><button class="k-go" data-a="r">${win?'Jogar outra vez':'Desforra'}</button>${win&&lvl<4?'<button class="k-alt" data-a="n">Próximo: '+RIV[lvl+1].n+'</button>':''}<button class="k-alt" data-a="m">Menu</button>`,{r:()=>start(lvl),n:()=>start(lvl+1),m:menu});}
function menu(){state='menu';K.play(false);clearEff();
 K.screen(`<div class="k-title">Hóquei de <em>Mesa</em></div><div class="k-lead">No Salão de Jogos. Mexe o batedor, manda o disco para a baliza dele e apanha os poderes: <b style="color:#ffd23f">2×</b> multidisco, <b style="color:#3dffa2">XL</b> batedor gigante, <b style="color:#4fd0ff">▮</b> muro, <b style="color:#b46bff">≈</b> adversário lento.</div>
 <div class="k-row">${RIV.map((r,i)=>{const open=i===0||S.data.wins[i-1]>0;return `<button class="k-chip" data-a="go" data-v="${i}" ${open?'':'disabled'}>${open?'':'🔒 '}${r.n}<small>${'★'.repeat(i+1)} · ${r.txt} · ${S.data.wins[i]} vitórias</small></button>`;}).join('')}</div>
 <table class="k-tab"><tr><td>Golos marcados</td><td>${S.data.goals}</td></tr><tr><td>Golo mais rápido</td><td>${S.data.fast.toFixed(0)} km/h</td></tr></table>${K.keysHelp([['RATO','mexer o batedor'],['W A S D','mexer com o teclado'],['P','pausa']])}`,{go:v=>start(+v)});}
K.onQuit=menu;
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),pl=new THREE.Plane(new THREE.Vector3(0,1,0),-TY),hp=new THREE.Vector3(),cv=K.renderer.domElement;
const toTable=e=>{ndc.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(ndc,cam);if(ray.ray.intersectPlane(pl,hp))ptr={x:hp.x,z:hp.z};};
cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||ptrOn)toTable(e);});cv.addEventListener('pointerdown',e=>{K.audio();ptrOn=true;toTable(e);});addEventListener('pointerup',()=>{ptrOn=false;});
function moveMallet(m,tx,tz,maxV,dt,zmin,zmax){tx=K.clamp(tx,-TW/2+m.r,TW/2-m.r);tz=K.clamp(tz,zmin,zmax);const dx=tx-m.x,dz=tz-m.z,d=Math.hypot(dx,dz),st=Math.min(d,maxV*dt);const nx=d?m.x+dx/d*st:m.x,nz=d?m.z+dz/d*st:m.z;m.vx=(nx-m.x)/dt;m.vz=(nz-m.z)/dt;m.x=nx;m.z=nz;}
function hit(m,pk,who){const R=PR+m.r,dx=pk.x-m.x,dz=pk.z-m.z,d=Math.hypot(dx,dz);if(d<R&&d>1e-4){const nx=dx/d,nz=dz/d;pk.x=m.x+nx*R;pk.z=m.z+nz*R;const lx=TW/2-PR,lz=TL/2-PR;
  if(Math.abs(pk.x)>lx||(Math.abs(pk.z)>lz&&Math.abs(pk.x)>=GW/2)){pk.x=K.clamp(pk.x,-lx,lx);if(Math.abs(pk.x)>=GW/2)pk.z=K.clamp(pk.z,-lz,lz);const ex=pk.x-m.x,ez=pk.z-m.z,ed=Math.hypot(ex,ez)||1;m.x=pk.x-ex/ed*(R+.002);m.z=pk.z-ez/ed*(R+.002);}
  const rv=(pk.vx-m.vx)*nx+(pk.vz-m.vz)*nz;if(rv<0){pk.vx-=1.9*rv*nx;pk.vz-=1.9*rv*nz;pk.last=who;rallyHits++;K.tone(480+Math.min(700,-rv*60),.05,'triangle',.25,240);if(-rv>6)K.burst(new THREE.Vector3(pk.x,TY+.05,pk.z),[0xffffff,0xffd23f],5,1.5,1,.35);}}}
function giveItem(k,who){const o=1-who;if(k==='multi'){if(pucks.length<3){const src=pucks[0],np=mkPuck();np.x=itemX;np.z=itemZ;np.vx=-src.vx*.6+K.rand(-1,1);np.vz=(who===0?-1:1)*K.rand(2.5,4);np.last=who;pucks.push(np);}}
 else if(k==='slow')eff.slow[o]=PW.slow.d;else eff[k][who]=PW[k].d;
 K.flash(PW[k].n+'!',who===0?'para ti':'para '+RIV[lvl].n,1100,PW[k].c);K.tone(880,.08,'sine',.25);K.tone(1320,.12,'sine',.2,0,.08);K.burst(new THREE.Vector3(itemX,TY+.15,itemZ),[0xffffff,parseInt(PW[k].c.slice(1),16)],18,2,2,.7);hud(true);}
let areaT=0;
function camSet(){const asp=innerWidth/innerHeight,k=Math.max(0,1.3-asp)*2.4;cam.position.set(0,3.35+k*1.15,3.45+k);cam.lookAt(0,.5,-.5);}
function update(dt){const t=K.time;
 for(const f of fans){f.ph+=dt;f.j=Math.max(0,f.j-dt);const jump=f.j>0?Math.abs(Math.sin(f.j*9))*.25:0;f.p.position.y=jump;const P=f.p.userData.P;const up=f.j>0?-2.8:-.1+Math.sin(f.ph*1.3)*.08;P.armL.rotation.x=up;P.armR.rotation.x=up;f.p.rotation.z=Math.sin(f.ph)*.02;}
 for(let i=0;i<2;i++){goalFx[i]=Math.max(0,goalFx[i]-dt);goalM[i].opacity=goalFx[i]>0?.5+.5*Math.abs(Math.sin(goalFx[i]*14)):.35;}
 flashT=Math.max(0,flashT-dt);const fl=flashT>0&&Math.sin(flashT*30)>0;ledMe.color.setHex(fl?0xffffff:0x4fd0ff);ledOp.color.setHex(fl?0xffffff:0xff3d8b);

 if(state==='menu'||state==='end'){const a=t*.18;cam.position.set(Math.sin(a)*4.4,2.9,Math.cos(a)*4.4);cam.lookAt(0,1,0);for(const pk of pucks){pk.g.position.set(pk.x,TY+.02,pk.z);pk.tr.forEach(m=>m.material.opacity=0);}return;}
 camSet();
 if(state!=='play'){for(const pk of pucks)pk.g.position.set(pk.x,TY+.02,pk.z);return;}
 for(const k in eff)for(let i=0;i<2;i++)if(eff[k][i]>0)eff[k][i]=Math.max(0,eff[k][i]-dt);
 me.r=eff.big[0]>0?MR*1.6:MR;op.r=eff.big[1]>0?MR*1.6:MR;meM.scale.setScalar(me.r/MR);opM.scale.setScalar(op.r/MR);walls[0].visible=eff.wall[0]>0;walls[1].visible=eff.wall[1]>0;
 // tu
 let tx=me.x,tz=me.z;if(ptr){tx=ptr.x;tz=ptr.z;}const ax=K.axis();if(ax.x||ax.y){tx=me.x+ax.x*.6;tz=me.z-ax.y*.6;ptr=null;}
 moveMallet(me,tx,tz,eff.slow[0]>0?4.2:9,dt,.12,TL/2-me.r);
 {const inA=me.z>TL/2-.55&&Math.abs(me.x)<GW*.75;areaT=inA?areaT+dt:Math.max(0,areaT-dt*2);if(areaT>2.5&&eff.wall[0]<=0){areaT=0;me.z=TL/2-.8;ptr=null;K.toast('Não podes ficar sempre na área! Sai da frente da baliza.');K.tone(220,.12,'square',.1);}}
 // adversário: escolhe o disco mais perigoso
 const R=RIV[lvl],L=R.L;let pk=pucks[0],th=-1e9;for(const p of pucks){const v=-p.z*2-p.vz*.6;if(v>th){th=v;pk=p;}}
 const back=-TL/2+(R.st==='def'?.42:.62);let ox=K.clamp(pk.x*(.45+L*.5),-GW,GW),oz=back;
 const atkLine=R.st==='atk'?.25:R.st==='def'?-.75:-.1;
 if(pk.z<atkLine&&pk.vz<3.5){if(pk.z<-TL/2+op.r+PR){ox=pk.x+(pk.x>0?-.5:.5);oz=-TL/2+.5;}else{ox=pk.x+(pk.vx*.05);oz=pk.z-(pk.z<-TL/2+.6?-.15:.13);}}
 moveMallet(op,ox+Math.sin(t*3)*.05*(1-L),oz,(3+L*5.6)*(eff.slow[1]>0?.45:1),dt,-TL/2+op.r,-.12);
 if(rival){rival.position.x+=(op.x*.9-rival.position.x)*Math.min(1,dt*8);rival.position.z=-TL/2-.62+Math.max(0,op.z+TL/2-.6)*.25;rival.userData.P.armR.rotation.x=-1.05-Math.max(0,op.z+TL/2-.6)*.25;rival.rotation.y=Math.atan2(op.x-rival.position.x,2)*.6;}
 if(serveT>0)serveT-=dt;
 // poderes na mesa
 if(!itemK){nextItem-=dt;if(nextItem<=0){itemK=K.pick(['multi','big','wall','slow','multi']);itemX=K.rand(-.7,.7);itemZ=K.rand(-1.2,1.2);item.material.map=pwTex[itemK];item.visible=true;itemT=10;K.tone(1046,.08,'sine',.15);}}
 else{itemT-=dt;item.position.set(itemX,TY+.2+Math.sin(t*4)*.03,itemZ);const s=.3+Math.sin(t*6)*.03;item.scale.set(s,s,s);if(itemT<=0){itemK=null;item.visible=false;nextItem=K.rand(5,9);}}
 const steps=6,h=dt/steps;
 outer:for(let i=0;i<steps;i++){for(const p of pucks){if(serveT<=0){p.x+=p.vx*h;p.z+=p.vz*h;}const f=Math.pow(.72,h);p.vx*=f;p.vz*=f;const sp=Math.hypot(p.vx,p.vz);if(sp>14){p.vx*=14/sp;p.vz*=14/sp;}
   if(Math.abs(p.x)>TW/2-PR){p.x=Math.sign(p.x)*(TW/2-PR);p.vx*=-.9;K.tone(300,.04,'square',.08);}
   if(Math.abs(p.z)>TL/2-PR){const side=p.z<0?1:0;if(Math.abs(p.x)<GW/2&&eff.wall[side]<=0){goal(p.z<0?0:1,p);break outer;}p.z=Math.sign(p.z)*(TL/2-PR);p.vz*=-.9;K.tone(300,.04,'square',.08);}
   hit(me,p,0);hit(op,p,1);
   if(itemK&&Math.hypot(p.x-itemX,p.z-itemZ)<PR+.12){const who=p.last>=0?p.last:(p.z>0?0:1);const k=itemK;itemK=null;item.visible=false;nextItem=K.rand(7,11);giveItem(k,who);}}
  // discos chocam entre si
  for(let a=0;a<pucks.length;a++)for(let b=a+1;b<pucks.length;b++){const A=pucks[a],B=pucks[b],dx=B.x-A.x,dz=B.z-A.z,d=Math.hypot(dx,dz);if(d<PR*2&&d>1e-4){const nx=dx/d,nz=dz/d,o=(PR*2-d)/2;A.x-=nx*o;A.z-=nz*o;B.x+=nx*o;B.z+=nz*o;const rv=(B.vx-A.vx)*nx+(B.vz-A.vz)*nz;if(rv<0){A.vx+=rv*nx;A.vz+=rv*nz;B.vx-=rv*nx;B.vz-=rv*nz;}}}}
 if(state==='play'&&serveT<=0){const p=pucks[0],sp=Math.hypot(p.vx,p.vz);stillT=sp<.35?stillT+dt:0;const lim=p.z<0?2.5:5;if(stillT>lim){stillT=0;const mine=p.z>0;p.x=K.clamp(p.x*.4,-.5,.5);p.z=mine?.6:-.6;p.vx=p.vz=0;serveT=.6;K.toast(mine?'O disco estava parado: volta para ti':'Disco parado: o adversário recolhe-o');}}
 meM.position.set(me.x,TY,me.z);opM.position.set(op.x,TY,op.z);
 for(const p of pucks){p.g.position.set(p.x,TY+.02,p.z);p.hist.unshift(p.x,p.z);if(p.hist.length>28)p.hist.length=28;const sp=Math.hypot(p.vx,p.vz),k=Math.min(1,sp/9);
  p.tr.forEach((m,i)=>{const j=i*2;if(p.hist.length>j+1){m.position.set(p.hist[j],TY+.005,p.hist[j+1]);m.material.opacity=(1-i/p.tr.length)*.55*k;const s=1-i/p.tr.length*.6;m.scale.set(s,s,s);}else m.material.opacity=0;});}
 hud();}
K._dbg=()=>({state,score,pk:[+pucks[0].x.toFixed(2),+pucks[0].z.toFixed(2)],n:pucks.length,still:+stillT.toFixed(1),item:itemK,eff:JSON.stringify(eff)});
K._test=(x,z,vx=0,vz=0)=>{const p=pucks[0];p.x=x;p.z=z;p.vx=vx;p.vz=vz;serveT=0;};K._item=(k)=>{nextItem=0;itemK=null;};
K.me=()=>state==='play'?meM:null;K.loop(update);menu();
})();
