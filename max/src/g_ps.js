// TITLE: Pesca na Ria
// Ria de Aveiro ao pôr do sol: procura as sombras dos peixes, lança, espera que pique e recolhe sem partir a linha. Vende o peixe, melhora a cana e completa a caderneta.
(()=>{'use strict';
const S=K.store('ps',{best:0,book:{},money:0,rod:0,bait:0,line:0,days:0,clean:0});
document.documentElement.style.setProperty('--kc','#3de0c8');
K.init({sky:0xf7c98b,fog:[90,380],fov:55,far:800,shadow:30,hemi:.75,sunI:1,sunPos:[-70,38,-90],skyLight:0xffe2b8,groundLight:0x2b5a6a});
const scene=K.scene,cam=K.camera,hemi=K.hemi,sun=K.sun;
// [nome, kg min, kg max, força, cor, raridade 1-4, € por kg, forma]
const FISH=[['Faneca',.15,.6,1,0xc9a36a,1,6,'f'],['Carapau',.12,.5,1.2,0x7fa8c9,1,5,'f'],['Tainha',.4,2,1.6,0x9aa8b0,1,4,'f'],['Sargo',.3,1.4,1.8,0xbfc7cf,2,12,'f'],['Choco',.3,1.6,1.4,0xb89a86,2,14,'c'],['Linguado',.3,1.5,1.6,0xa08060,2,18,'l'],
 ['Dourada',.4,2.2,2,0xe5c76b,3,16,'f'],['Enguia',.2,1.2,2.3,0x5a6a3a,3,20,'e'],['Robalo',.6,3.2,2.6,0x9fb3bf,3,22,'f'],['Polvo',.8,3.5,2.4,0xc0604a,3,15,'c'],['Robalo-rei',3,6,3.4,0xd8e4ec,4,40,'f']];
const JUNK=[['Bota velha',0x5a4030,'b'],['Lata',0xc23030,'t'],['Pneu',0x1e1e22,'p']];
const SHOP={rod:{n:'Cana',lv:['Cana de cana','Fibra','Carbono','Profissional'],cost:[0,60,180,420],txt:'Zona verde maior'},bait:{n:'Isco',lv:['Pão','Minhoca','Camarão','Sardinha'],cost:[0,40,140,320],txt:'Picam mais depressa e peixes maiores'},line:{n:'Linha',lv:['Fio fino','Nylon','Trançada','Aço fino'],cost:[0,50,150,360],txt:'A linha aguenta mais'}};
// ---------- água
const wg=new THREE.PlaneGeometry(800,800,80,80);const water=new THREE.Mesh(wg,new THREE.MeshLambertMaterial({color:0x3a8a9c,map:K.tex(256,256,(c,w,h)=>{c.fillStyle='#b8c8cc';c.fillRect(0,0,w,h);for(let i=0;i<420;i++){const v=Math.random();c.fillStyle=v<.5?'rgba(255,255,255,'+(.15+Math.random()*.25)+')':'rgba(20,60,70,'+(.1+Math.random()*.2)+')';c.beginPath();c.ellipse(Math.random()*w,Math.random()*h,4+Math.random()*14,1+Math.random()*2,0,0,7);c.fill();}},[60,60])}));water.rotation.x=-Math.PI/2;water.receiveShadow=false;scene.add(water);const wp=wg.attributes.position;
// ---------- Costa Nova: palheiros às riscas na margem
const stripeT={};const stripes=c=>stripeT[c]||(stripeT[c]=K.tex(64,64,(g,w,h)=>{g.fillStyle='#fbf7ef';g.fillRect(0,0,w,h);g.fillStyle='#'+c.toString(16).padStart(6,'0');for(let x=0;x<w;x+=16)g.fillRect(x,0,8,h);g.fillStyle='rgba(0,0,0,.08)';for(let y=0;y<h;y+=6)g.fillRect(0,y,w,1);}));
const sand=K.mat(0xe8d6a8),dune=K.mat(0xd9c48e);
K.box(800,1.2,60,sand,0,.2,-175);for(let i=0;i<14;i++){const m=K.sph(K.rand(14,24),0xd9c48e,-300+i*46,-8,-205,null,10);m.scale.y=.5;}
const prism=G=>{const g=new THREE.CylinderGeometry(1,1,1,3);return g;};const prG=prism();
for(let i=0;i<22;i++){const x=-170+i*15.5+K.rand(-2,2),c=K.pick([0xd83a34,0x2f8a4a,0x2a5db0,0xe0a020,0xd83a34,0x2a5db0]),w=K.rand(6,8.5),h=K.rand(4.5,7),d=K.rand(6,8),z=-160+K.rand(-3,3);
 const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({map:stripes(c)}));m.position.set(x,.8+h/2,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);
 const r=new THREE.Mesh(prG,new THREE.MeshLambertMaterial({map:stripes(c)}));r.rotation.set(-Math.PI/2,0,Math.PI/2);r.scale.set(d*.58,w+.4,d*.58);r.position.set(x,.8+h+d*.29,z);scene.add(r);
 K.box(1.2,2,.1,0x5a3a22,x,1.8,z+d/2+.06);for(const s of [-1,1])K.box(1,1,.1,0x9fd8ff,x+s*w*.28,.8+h*.62,z+d/2+.06);}
// Farol da Barra
{const g=new THREE.Group();g.position.set(-190,0,-95);scene.add(g);K.box(30,2,30,0xbab2a0,0,0,0,g);const ft=K.tex(64,256,(c,w,h)=>{c.fillStyle='#f4f0e6';c.fillRect(0,0,w,h);c.fillStyle='#c8342c';for(let y=0;y<h;y+=64)c.fillRect(0,y,w,22);});
 const t=new THREE.Mesh(new THREE.CylinderGeometry(3,4.2,46,16),new THREE.MeshLambertMaterial({map:ft}));t.position.y=24;t.castShadow=true;g.add(t);K.cyl(3.8,3.8,.6,0x333333,0,47.3,0,g,16);const lamp=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,3,12),new THREE.MeshBasicMaterial({color:0xfff2b0}));lamp.position.y=49;g.add(lamp);K.cyl(.1,2.6,2.6,0xc8342c,0,51.8,0,g,12);
 K.box(4,3,90,0xa49c8a,6,0,40,g);}
// salinas com montes de sal
for(let i=0;i<5;i++)for(let j=0;j<3;j++){const x=150+i*20,z=-60+j*28;K.box(18,.4,25,[0xb59a86,0xc4a896,0xa88f7f][(i+j)%3],x,.15,z);K.box(19,.8,1,0x8a7360,x,.3,z+13);}
for(let k=0;k<9;k++){const m=new THREE.Mesh(new THREE.ConeGeometry(K.rand(2,3.2),K.rand(2.5,4),10),K.mat(0xffffff));m.position.set(K.rand(140,230),1.8,K.rand(-70,10));m.castShadow=true;scene.add(m);}
{const g=new THREE.Group();g.position.set(165,0,25);scene.add(g);K.box(8,5,6,0xf3ede0,0,2.5,0,g);const r=new THREE.Mesh(prG,K.mat(0xb5532f));r.rotation.set(-Math.PI/2,0,Math.PI/2);r.scale.set(3.6,8.4,3.6);r.position.y=6.6;g.add(r);}
// caniçal e terra a sul e oeste
for(let i=0;i<60;i++){const a=Math.PI*.35+Math.random()*Math.PI*.8,R=K.rand(150,190),x=Math.cos(a)*R,z=Math.sin(a)*R;const m=new THREE.Mesh(new THREE.ConeGeometry(K.rand(1.5,3),K.rand(3,6),5),K.mat(K.pick([0x8a9a4a,0x7a8a3a,0xa0a050])));m.position.set(x,1.5,z);scene.add(m);}
K.box(800,1,80,0x6c8a45,0,.1,215);for(let i=0;i<16;i++){K.box(K.rand(6,10),K.rand(5,9),6,[0xffffff,0xf3e3c6,0xf2c14e][i%3],-150+i*20,3.5,232);}
// moliceiros
const moli=[];const proaT=i=>K.tex(128,64,(c,w,h)=>{c.fillStyle=['#ffd23f','#3d9aa8','#e8452c','#2a8bff'][i%4];c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(4,4,w-8,h-8);c.fillStyle=['#e8452c','#2a8bff','#35a050','#b46bff'][i%4];c.beginPath();c.arc(40,32,18,0,7);c.fill();c.fillStyle='#111';c.font='900 16px system-ui';c.fillText(['AVEIRO','RIA','SAL','MAR'][i%4],62,38);c.fillStyle=['#35a050','#ffd23f','#2a5db0','#e8452c'][i%4];for(let k=0;k<6;k++)c.fillRect(64+k*10,48,6,8);});
function moliceiro(i){const g=new THREE.Group(),b=new THREE.Group();g.add(b);scene.add(g);const hullC=[0x1b2a40,0x203a28,0x3a2018,0x1b2a40][i%4];
 K.box(2.4,.9,14,hullC,0,.45,0,b);for(const s of [-1,1]){const tip=K.box(2.2,.8,3.5,hullC,0,1.2,s*7.8,b);tip.rotation.x=s*-.55;const pan=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.6),new THREE.MeshLambertMaterial({map:proaT(i+(s>0?0:2)),side:THREE.DoubleSide}));pan.position.set(1.22,1.4,s*7.6);pan.rotation.y=Math.PI/2;pan.rotation.z=s*.5;b.add(pan);const pan2=pan.clone();pan2.position.x=-1.22;b.add(pan2);}
 K.box(.18,8,.18,0x5a3a22,0,4.6,1.5,b);const sail=new THREE.Mesh(new THREE.PlaneGeometry(4.6,5.6),new THREE.MeshLambertMaterial({color:0xf3ead6,side:THREE.DoubleSide}));sail.position.set(0,5.6,2.6);sail.rotation.y=Math.PI/2;b.add(sail);
 const p=K.person({shirt:0x2a2a2a,parent:b});p.position.set(0,.9,-5);
 moli.push({g,b,R:K.rand(55,110),a:K.rand(6.28),sp:K.rand(.015,.03)*(Math.random()<.5?1:-1),ph:Math.random()*6});}
for(let i=0;i<4;i++)moliceiro(i);
// gaivotas
const gulls=[];for(let i=0;i<8;i++){const g=new THREE.Group();K.box(.35,.25,.9,0xf4f4f0,0,0,0,g);const wl=new THREE.Group(),wr=new THREE.Group();g.add(wl,wr);K.box(1.2,.05,.35,0xf4f4f0,-.6,0,0,wl);K.box(1.2,.05,.35,0xf4f4f0,.6,0,0,wr);K.box(.36,.06,.3,0x2a2a2a,-1.3,0,0,wl);K.box(.36,.06,.3,0x2a2a2a,1.3,0,0,wr);scene.add(g);gulls.push({g,wl,wr,r:K.rand(20,50),h:K.rand(9,20),sp:K.rand(.2,.4)*(Math.random()<.5?-1:1),a:K.rand(6.28)});}
// ---------- o teu barco (bateira)
const boat=new THREE.Group();scene.add(boat);
{K.box(2.2,.55,5.6,0x2a5db0,0,.3,.2,boat);K.box(1.7,.4,5.4,0x1f4a90,0,.05,.2,boat);
 K.box(2.5,.22,6,0xf2f2f2,0,.62,0,boat);K.box(2.2,.12,5.6,0x8a6a4a,0,.66,0,boat);for(const s of [-1,1])K.box(.12,.3,6,0xffd23f,s*1.25,.8,0,boat);const bow=K.box(1.6,.5,1.3,0x2a5db0,0,.75,-3.2,boat);bow.rotation.x=.3;K.box(1.6,.2,1,0x8a6a4a,0,.78,1.6,boat);
 for(let i=0;i<2;i++)K.box(.5,.4,.6,0x2a6a8a,-.6+i*1.2,.9,2.2,boat);}
const me=K.person({shirt:0xe8452c,parent:boat});me.position.set(0,.72,1.4);me.rotation.y=Math.PI;
// cana: 3 segmentos para dobrar
const rodBase=new THREE.Group();rodBase.position.set(.32,1.55,1.05);boat.add(rodBase);const seg=[];let parent=rodBase;
for(let i=0;i<3;i++){const s=new THREE.Group();if(i)s.position.y=1.25;parent.add(s);K.cyl(.028-i*.007,.045-i*.008,1.25,i===0?0x3a2a1a:0x222222,0,.62,0,s,6);seg.push(s);parent=s;}
K.cyl(.08,.08,.12,0x888888,.06,.3,0,seg[0],10).rotation.z=1.57;
const tip=new THREE.Object3D();tip.position.y=1.25;seg[2].add(tip);
const bob=new THREE.Group();K.sph(.26,0xff3030,0,0,0,bob,12);K.sph(.27,0xffffff,0,-.12,0,bob,12).scale.y=.5;K.cyl(.03,.03,.5,0xffffff,0,.35,0,bob,6);bob.visible=false;scene.add(bob);
const lineG=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]);const line=new THREE.Line(lineG,new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.8}));line.frustumCulled=false;scene.add(line);line.visible=false;
// alvo do lançamento
const aim=new THREE.Mesh(new THREE.RingGeometry(.8,1.1,32),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,depthWrite:false}));aim.rotation.x=-Math.PI/2;aim.visible=false;scene.add(aim);
// sombras de peixes
const shT=K.tex(64,64,(c,w,h)=>{const g=c.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,'rgba(5,25,30,.75)');g.addColorStop(1,'rgba(5,25,30,0)');c.fillStyle=g;c.beginPath();c.ellipse(32,32,30,14,0,0,7);c.fill();c.beginPath();c.moveTo(54,32);c.lineTo(64,22);c.lineTo(64,42);c.fill();});
const shadows=[];function pickFish(boost){const r=Math.pow(Math.random(),1.4-boost*.18);let i=Math.floor(r*FISH.length);if(i>=FISH.length-1&&Math.random()>.18+boost*.1)i=FISH.length-2;return Math.min(FISH.length-1,i);}
function placeShadow(s){const a=boat.rotation.y+K.rand(-1.1,1.1),d=K.rand(12,36);s.x=boat.position.x-Math.sin(a)*d;s.z=boat.position.z-Math.cos(a)*d;s.f=pickFish(S.data.bait);const kg=FISH[s.f][2];s.m.scale.set(1.6+kg*.9,1,1.6+kg*.9);s.h=K.rand(6.28);s.t=K.rand(20,40);}
for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(2,1),new THREE.MeshBasicMaterial({map:shT,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.26;m.renderOrder=2;scene.add(m);const s={m};placeShadow(s);shadows.push(s);}
// peixes 3D (para saltar e mostrar)
function fishModel(i,junk){const g=new THREE.Group();if(junk){const J=JUNK[i];if(J[2]==='b'){K.box(.35,.6,.3,J[1],0,.3,0,g);K.box(.35,.25,.7,J[1],0,.05,.2,g);}else if(J[2]==='t'){K.cyl(.18,.18,.5,J[1],0,0,0,g,12);}else{const t=new THREE.Mesh(new THREE.TorusGeometry(.45,.18,8,18),K.mat(J[1]));g.add(t);}return g;}
 const F=FISH[i],c=F[4],sh=F[7];
 if(sh==='f'||sh==='l'){const b=K.sph(.5,c,0,0,0,g,14);b.scale.set(sh==='l'?.9:.42,sh==='l'?.18:.55,1);const belly=K.sph(.48,0xf4f0e6,0,-.08,0,g,12);belly.scale.set(sh==='l'?.85:.38,sh==='l'?.12:.4,.92);
  const tail=new THREE.Mesh(new THREE.ConeGeometry(.32,.5,4),K.mat(c));tail.rotation.x=Math.PI/2;tail.scale.set(sh==='l'?1.4:.25,1,1);tail.position.z=-.62;g.add(tail);const fin=new THREE.Mesh(new THREE.ConeGeometry(.18,.4,3),K.mat(c));fin.position.set(0,.3,0);fin.scale.z=1.6;if(sh!=='l')g.add(fin);
  for(const s of [-1,1]){K.sph(.07,0xffffff,s*.18,.12,.36,g,8);K.sph(.04,0x111111,s*.21,.12,.39,g,8);}}
 else if(sh==='e'){for(let k=0;k<7;k++){const s=K.sph(.14,c,0,0,-.5+k*.17,g,8);s.scale.set(1,1,1.6);s.position.x=Math.sin(k)*.08;}}
 else{const b=K.sph(.4,c,0,.1,0,g,12);b.scale.set(1,1.2,1);for(let k=0;k<8;k++){const a=k/8*6.28;const l=K.cyl(.05,.08,.7,c,Math.cos(a)*.25,-.3,Math.sin(a)*.25,g,6);l.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);}for(const s of [-1,1])K.sph(.08,0xffffff,s*.16,.2,.34,g,8);}
 return g;}
let jumpFish=null,jumpT=0,showFish=null,showT=0;
// ---------- estado
let state='menu',phase='idle',power=0,pdir=1,bobP=new THREE.Vector3(),wait=0,bite=0,fish=null,reel=0,dist=0,timeLeft=180,catchList=[],kg=0,euros=0,fishPos=0,fishV=0,zone=.5,held=false,nearShadow=null,nextJump=2;
const zoneW=()=>.28+S.data.rod*.05;
function start(){state='play';phase='idle';timeLeft=180;catchList=[];kg=0;euros=0;boat.rotation.y=0;shadows.forEach(placeShadow);K.screen(null);K.play(true);hud();K.flash('17:00 · Ria de Aveiro','Procura as sombras dos peixes',1500,'#3de0c8');}
function clock(){const m=Math.round((180-timeLeft)/180*180);const hh=17+Math.floor(m/60),mm=m%60;return hh+':'+String(mm).padStart(2,'0');}
function hud(){let mid='';
 if(phase==='idle')mid=(K.touch?'Mantém o dedo para carregar e larga para lançar':'Mantém ESPAÇO para carregar e larga para lançar')+' · '+(K.touch?'◀ ▶':'A D')+' rodar o barco';
 else if(phase==='power')mid=`<div style="width:240px;height:14px;border-radius:7px;background:#0006;overflow:hidden"><div style="height:100%;width:${power*100}%;background:linear-gradient(90deg,#3de0c8,#ffd23f,#ff6b6b)"></div></div><small>Distância ${(8+power*30).toFixed(0)} m</small>`;
 else if(phase==='wait')mid=nearShadow?'Lançaste em cima de um peixe… atenção!':'À espera que pique… (ESPAÇO para recolher)';
 else if(phase==='bite')mid='<b style="color:#ffd23f;font-size:1.4em">PICOU! Carrega já!</b>';
 else if(phase==='fight'){const zw=zoneW();mid=`<div style="width:280px"><div style="position:relative;height:22px;border-radius:11px;background:#0008;overflow:hidden;border:2px solid #ffffff55"><div style="position:absolute;left:${(zone-zw/2)*100}%;width:${zw*100}%;height:100%;background:linear-gradient(90deg,#3dffa266,#3dffa2aa,#3dffa266)"></div><div style="position:absolute;left:calc(${fishPos*100}% - 9px);top:1px;font-size:16px">🐟</div></div><div style="height:8px;margin-top:5px;border-radius:4px;background:#0006"><div style="height:100%;width:${reel*100}%;background:${reel<.25?'#ff6b6b':'#3de0c8'}"></div></div><small>${K.touch?'Mantém e larga o dedo':'Mantém e larga ESPAÇO'} para manter o peixe na zona verde</small></div>`;}
 K.hud(`<div class="k-tl"><div class="k-pill"><small>Hora</small><b>${clock()}</b></div><div class="k-pill"><small>Carteira</small><b>${(S.data.money+euros).toFixed(0)} €</b></div></div><div class="k-tr"><div class="k-pill"><small>${K.name()} · pescado</small><b>${kg.toFixed(2)} kg</b></div><div class="k-pill"><small>Peixes</small><b>${catchList.length}</b></div></div><div class="k-bc"><div class="k-hint" style="display:flex;flex-direction:column;align-items:center;gap:4px">${mid}</div></div>`);}
function press(){if(state!=='play')return;held=true;K.audio();
 if(phase==='idle'){phase='power';power=0;pdir=1;}
 else if(phase==='wait'){phase='idle';bob.visible=false;line.visible=false;K.noise(.1,.1,900);}
 else if(phase==='bite'){phase='fight';let f;const junk=!nearShadow&&Math.random()<.14;
  if(junk){const j=Math.floor(Math.random()*JUNK.length);f={n:JUNK[j][0],kg:K.rand(.3,1.5),str:.8,junk:j};}
  else{const i=nearShadow?nearShadow.f:pickFish(S.data.bait*.6);const F=FISH[i];const kgMax=F[2]*(1+S.data.bait*.08);f={n:F[0],kg:K.rand(F[1],kgMax),str:F[3],i,rar:F[5],val:F[6]};}
  fish=f;fishPos=.5;fishV=0;zone=.5;reel=.35;nextJump=K.rand(1.5,3);K.tone(300,.1,'square',.2);K.shake=.05;}}
function release(){held=false;if(phase==='power'){phase='wait';dist=8+power*30;const a=boat.rotation.y;bobP.set(boat.position.x-Math.sin(a)*dist,0,boat.position.z-Math.cos(a)*dist);bob.visible=true;line.visible=true;aim.visible=false;
 nearShadow=null;for(const s of shadows)if(Math.hypot(s.x-bobP.x,s.z-bobP.z)<4.5)nearShadow=s;wait=nearShadow?K.rand(1,2.6):K.rand(4,10)*(1-S.data.bait*.15);
 K.noise(.15,.2,1500);setTimeout(()=>{if(phase==='wait'){K.noise(.2,.15,600);K.burst(bobP.clone(),[0xffffff,0xcff6ff],10,2,3,.6);}},350);}}
addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat){e.preventDefault();press();}});addEventListener('keyup',e=>{if(e.code==='Space')release();});
K.renderer.domElement.addEventListener('pointerdown',press);K.pad([['KeyA','◀ Rodar'],['KeyD','Rodar ▶']]);addEventListener('pointerup',release);
function landed(){const f=fish;phase='idle';bob.visible=false;line.visible=false;fish=null;
 if(showFish)scene.remove(showFish);showFish=fishModel(f.junk!=null?f.junk:f.i,f.junk!=null);showFish.scale.setScalar(f.junk!=null?1:.6+f.kg*.25);scene.add(showFish);showT=2.2;
 if(f.junk!=null){S.data.clean++;S.save();euros+=2;K.flash(f.n+'…','Limpaste a ria · +2 €',1500,'#9fd8ff');K.sfx.good();if(S.data.clean>=10)K.unlock('ps-limpa','Pesca · Limpaste a ria 10 vezes');return;}
 const v=f.kg*f.val;catchList.push(f);kg+=f.kg;euros+=v;const isNew=!S.data.book[f.n];S.data.book[f.n]=Math.max(S.data.book[f.n]||0,f.kg);S.save();
 K.flash((isNew?'NOVO! ':'')+f.n+' '+'★'.repeat(f.rar),f.kg.toFixed(2)+' kg · +'+v.toFixed(0)+' €',1700,f.rar>=3?'#ffd23f':'#3dffa2');K.sfx.good();if(f.rar>=3)K.confetti(boat.position.clone().add(new THREE.Vector3(0,2.5,0)));
 K.burst(bob.position.clone(),[0x9fe8ff,0xffffff],16,2,4,.8);
 if(nearShadow){placeShadow(nearShadow);nearShadow=null;}
 if(f.n==='Robalo'&&f.kg>2.5)K.unlock('ps-robalo','Pesca · Robalo de mais de 2,5 kg');if(f.n==='Robalo-rei')K.unlock('ps-rei','Pesca · Robalo-rei!');}
function lost(why){K.flash(why,'',1200,'#ff6b6b');K.sfx.bad();phase='idle';bob.visible=false;line.visible=false;fish=null;if(nearShadow){placeShadow(nearShadow);nearShadow=null;}}
function end(){state='end';K.play(false);S.data.money+=euros;S.data.days++;if(kg>S.data.best)S.data.best=kg;S.save();if(catchList.length>=8)K.unlock('ps-8','Pesca · 8 peixes num dia');K.sfx.win();
 const list=catchList.map(f=>`<tr><td>${f.n} ${'★'.repeat(f.rar)}</td><td>${f.kg.toFixed(2)} kg · ${(f.kg*f.val).toFixed(0)} €</td></tr>`).join('')||'<tr><td>Nada hoje…</td><td></td></tr>';
 K.screen(`<div class="k-title">Fim do <em>dia</em></div><div class="k-lead">${K.name()}: ${catchList.length} peixes · ${kg.toFixed(2)} kg · vendidos por <b>${euros.toFixed(0)} €</b><br>Carteira: ${S.data.money.toFixed(0)} €</div><table class="k-tab">${list}</table><button class="k-go" data-a="r">Outro dia</button><button class="k-alt" data-a="shop">Loja</button><button class="k-alt" data-a="m">Menu</button>`,{r:start,shop:shop,m:menu});}
function shop(){const rows=Object.entries(SHOP).map(([k,o])=>{const lv=S.data[k],nx=lv+1,can=nx<o.lv.length&&S.data.money>=o.cost[nx];return `<tr><td><b>${o.n}: ${o.lv[lv]}</b><br><small>${o.txt}</small></td><td>${nx<o.lv.length?`<button class="k-chip" data-a="buy" data-v="${k}" ${can?'':'disabled'}>${o.lv[nx]}<small>${o.cost[nx]} €</small></button>`:'<small>Máximo</small>'}</td></tr>`;}).join('');
 K.screen(`<div class="k-title">Loja do <em>Pescador</em></div><div class="k-lead">Carteira: <b>${S.data.money.toFixed(0)} €</b></div><table class="k-tab">${rows}</table><button class="k-go" data-a="s">Ir pescar</button><button class="k-alt" data-a="m">Voltar</button>`,{buy:k=>{const nx=S.data[k]+1;if(S.data.money>=SHOP[k].cost[nx]){S.data.money-=SHOP[k].cost[nx];S.data[k]=nx;S.save();K.sfx.win();}shop();},s:start,m:menu});}
function book(){const rows=FISH.map(F=>{const k=S.data.book[F[0]];return `<tr><td>${k?F[0]:'???'} ${'★'.repeat(F[5])}</td><td>${k?k.toFixed(2)+' kg':'—'}</td></tr>`;}).join('');
 K.screen(`<div class="k-title">Caderneta</div><div class="k-lead">${Object.keys(S.data.book).filter(n=>FISH.some(F=>F[0]===n)).length} / ${FISH.length} espécies · lixo apanhado: ${S.data.clean}</div><table class="k-tab">${rows}</table><button class="k-alt" data-a="m">Voltar</button>`,{m:menu});}
function menu(){state='menu';K.play(false);phase='idle';bob.visible=false;line.visible=false;aim.visible=false;
 K.screen(`<div class="k-title">Pesca na <em>Ria</em></div><div class="k-lead">Fim de tarde na Costa Nova. Lança para cima das sombras dos peixes, espera que o flutuador afunde e recolhe sem partir a linha. Vende o peixe e melhora o material.</div><button class="k-go" data-a="s">Ir pescar</button><div class="k-row"><button class="k-chip" data-a="shop">Loja<small>${S.data.money.toFixed(0)} €</small></button><button class="k-chip" data-a="book">Caderneta<small>${Object.keys(S.data.book).filter(n=>FISH.some(F=>F[0]===n)).length}/${FISH.length}</small></button></div><table class="k-tab"><tr><td>Maior dia</td><td>${S.data.best.toFixed(2)} kg</td></tr><tr><td>Dias de pesca</td><td>${S.data.days}</td></tr></table>${K.keysHelp([['ESPAÇO','carregar / lançar / recolher'],['A D','rodar o barco'],['P','pausa']])}`,{s:start,shop:shop,book:book});}
K.onQuit=menu;
// céu: do fim da tarde ao anoitecer
const C=h=>new THREE.Color(h),SK=[[0,C(0xf7c98b),C(0xffe2b8),1,.75],[.6,C(0xf09a6a),C(0xffc090),.85,.68],[1,C(0x6a4a7a),C(0xa080b0),.4,.5]],tA=new THREE.Color();
function sky(k){let i=k<SK[1][0]?0:1;const a=SK[i],b=SK[i+1],t=K.clamp((k-a[0])/(b[0]-a[0]),0,1);scene.background.copy(a[1]).lerp(b[1],t);scene.fog.color.copy(scene.background);hemi.color.copy(a[2]).lerp(b[2],t);sun.intensity=K.lerp(a[3],b[3],t);hemi.intensity=K.lerp(a[4],b[4],t);}
let hudT=0;const tipW=new THREE.Vector3(),tmpV=new THREE.Vector3();
function update(dt){const t=K.time;
 for(let i=0;i<wp.count;i++){const x=wp.getX(i),y=wp.getY(i);wp.setZ(i,Math.sin(x*.08+t*1.2)*.12+Math.cos(y*.07+t)*.1);}wp.needsUpdate=true;
 boat.position.y=Math.sin(t*1.3)*.08;boat.rotation.z=Math.sin(t*1.1)*.03;boat.rotation.x=Math.sin(t*.9)*.02;
 for(const m of moli){m.a+=m.sp*dt;m.g.position.set(Math.cos(m.a)*m.R,Math.sin(t+m.ph)*.1,Math.sin(m.a)*m.R-20);m.g.rotation.y=-m.a+(m.sp>0?Math.PI:0);m.b.rotation.z=Math.sin(t*.8+m.ph)*.03;}
 for(const g of gulls){g.a+=g.sp*dt;g.g.position.set(Math.cos(g.a)*g.r,g.h+Math.sin(t+g.a)*1.5,Math.sin(g.a)*g.r-20);g.g.rotation.y=-g.a+(g.sp>0?0:Math.PI);const f=Math.sin(t*8+g.a*5)*.5;g.wl.rotation.z=f;g.wr.rotation.z=-f;}
 for(const s of shadows){s.h+=Math.sin(t*.5+s.x)*dt*.6;s.x+=Math.cos(s.h)*dt*1.2;s.z+=Math.sin(s.h)*dt*1.2;s.m.position.set(s.x,.26+Math.sin(t*2+s.x)*.02,s.z);s.m.rotation.z=-s.h;s.t-=dt;const d=Math.hypot(s.x-boat.position.x,s.z-boat.position.z);if((s.t<=0||d>44||d<6)&&s!==nearShadow)placeShadow(s);}
 sky(state==='play'?K.clamp(1-timeLeft/180,0,1):.15);
 if(showFish){showT-=dt;const p=tmpV.set(.9,2.3+Math.sin(t*6)*.05,.6);boat.localToWorld(p);showFish.position.copy(p);showFish.rotation.y+=dt*2;showFish.rotation.z=Math.sin(t*12)*.25;if(showT<=0){scene.remove(showFish);showFish=null;}}
 if(jumpFish){jumpT+=dt;const k=jumpT/0.9;jumpFish.position.set(bob.position.x,Math.sin(Math.min(1,k)*Math.PI)*1.8,bob.position.z+(k-.5)*1.2);jumpFish.rotation.x=-1+k*2;if(k>=1){K.burst(jumpFish.position.clone(),[0xffffff,0xcff6ff],10,2,3,.6);K.noise(.2,.15,700);scene.remove(jumpFish);jumpFish=null;}}
 let bend=0;
 if(state==='play'){timeLeft-=dt;const ax=K.axis();if(phase==='idle'||phase==='power')boat.rotation.y-=ax.x*dt*.8;
  if(phase==='power'){power+=pdir*dt*1.1;if(power>1){power=1;pdir=-1;}if(power<0){power=0;pdir=1;}rodBase.rotation.x=-.6+power*.9;const a=boat.rotation.y,d=8+power*30;aim.visible=true;aim.position.set(boat.position.x-Math.sin(a)*d,.3,boat.position.z-Math.cos(a)*d);const near=shadows.some(s=>Math.hypot(s.x-aim.position.x,s.z-aim.position.z)<4.5);aim.material.color.setHex(near?0x3dffa2:0xffffff);}
  else rodBase.rotation.x+=(-.6-rodBase.rotation.x)*dt*4;
  if(phase==='wait'){wait-=dt;bob.position.set(bobP.x,Math.sin(t*2)*.05,bobP.z);if(nearShadow){nearShadow.x+=(bobP.x-nearShadow.x)*dt*.8;nearShadow.z+=(bobP.z-nearShadow.z)*dt*.8;}if(wait<=0){phase='bite';bite=K.rand(.9,1.6);K.tone(880,.08,'sine',.3);K.tone(990,.08,'sine',.3,0,.1);K.burst(bobP.clone(),[0xffffff],8,1.5,2,.5);}}
  if(phase==='bite'){bite-=dt;bob.position.set(bobP.x,-.25+Math.sin(t*20)*.1,bobP.z);bend=.15;if(bite<=0){phase='wait';wait=K.rand(3,8);K.toast('Fugiu o isco… espera outra vez');}}
  if(phase==='fight'){const zw=zoneW();fishV+=(Math.sin(t*fish.str*1.7)+Math.sin(t*3.1+fish.kg))*dt*fish.str*.9;fishV*=.96;fishPos=K.clamp(fishPos+fishV*dt,0,1);if(fishPos<=0||fishPos>=1)fishV*=-.5;
   zone=K.clamp(zone+(held?1:-1)*dt*.9,zw/2,1-zw/2);const inZ=Math.abs(fishPos-zone)<zw/2;reel=K.clamp(reel+(inZ?.17:-.09*(1-S.data.line*.18))*dt/Math.max(.6,fish.kg*.35),0,1);
   bend=inZ?.35:.6+Math.sin(t*14)*.08;rodBase.rotation.x=-.2+Math.sin(t*12)*.04*(inZ?1:3);const k=1-reel;bob.position.set(boat.position.x+(bobP.x-boat.position.x)*k,-.1,boat.position.z+(bobP.z-boat.position.z)*k);
   if(Math.random()<dt*6)K.burst(bob.position.clone(),0xd8f6ff,2);
   nextJump-=dt;if(nextJump<=0&&!jumpFish&&fish.junk==null){nextJump=K.rand(2,4);jumpFish=fishModel(fish.i,false);jumpFish.scale.setScalar(.5+fish.kg*.2);scene.add(jumpFish);jumpT=0;K.noise(.2,.18,800);K.burst(bob.position.clone(),[0xffffff,0xcff6ff],12,2,4,.6);}
   if(reel>=1)landed();else if(reel<=0)lost('Partiu a linha!');}
  if(timeLeft<=0&&phase!=='fight'){end();return;}
  hudT-=dt;if(hudT<=0){hudT=.1;hud();}}
 seg[1].rotation.x=bend*.45;seg[2].rotation.x=bend*.7;
 rodBase.updateMatrixWorld(true);tip.getWorldPosition(tipW);if(line.visible){const p=lineG.attributes.position;p.setXYZ(0,tipW.x,tipW.y,tipW.z);p.setXYZ(1,bob.position.x,bob.position.y+.2,bob.position.z);p.needsUpdate=true;}
 const a=boat.rotation.y,cd=state==='menu'?17:10;const ang=state==='menu'?t*.08:a;cam.position.set(boat.position.x+Math.sin(ang)*cd,state==='menu'?6.5:4.8,boat.position.z+Math.cos(ang)*cd);cam.lookAt(boat.position.x-Math.sin(ang)*14,0,boat.position.z-Math.cos(ang)*14);}
K._dbg=()=>({state,phase,n:catchList.length,kg:+kg.toFixed(2),reel:+reel.toFixed(2),t:Math.round(timeLeft),money:S.data.money,near:!!nearShadow});
K._fast=()=>{wait=0;};K._win=()=>{reel=1;};K._time=v=>{timeLeft=v;};
K.me=()=>state==='play'?boat:null;K.loop(update);menu();
})();
