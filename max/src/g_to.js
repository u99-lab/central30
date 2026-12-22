// TITLE: Torre do Porto
// Empilhar contentores no cais da Ribeira: a grua leva o contentor, larga no momento certo; o que sobra cai ao Douro. Quanto mais alto, mais tarde fica.
(()=>{'use strict';
const S=K.store('to',{best:0,perfect:0,top:[],games:0});
document.documentElement.style.setProperty('--kc','#ffb23f');
K.init({sky:0x8fc4ee,fog:[110,420],fov:50,far:800,shadow:26,hemi:.72,sunI:1,sunPos:[50,45,-70],skyLight:0xfff0dc,groundLight:0x3a5a6a});
const scene=K.scene,cam=K.camera,H=1.1,WY=-3.2;
const hemi=K.hemi,sun=K.sun;
// ---------- rio Douro
const wg=new THREE.PlaneGeometry(900,420,90,42);
const water=new THREE.Mesh(wg,new THREE.MeshPhongMaterial({color:0x2f6f86,specular:0x9fd8ff,shininess:60,transparent:true,opacity:.96}));water.rotation.x=-Math.PI/2;water.position.set(0,WY,-30);water.receiveShadow=true;scene.add(water);const wp=wg.attributes.position;
// ---------- cais e base da torre
const conc=K.tex(256,256,(c,w,h)=>{c.fillStyle='#9a9790';c.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=140+Math.random()*30|0;c.fillStyle=`rgb(${v},${v-2},${v-6})`;c.fillRect(Math.random()*w,Math.random()*h,2,2);}c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=2;for(let i=0;i<=w;i+=64){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(w,i);c.stroke();}},[3,3]);
const pier=new THREE.Mesh(new THREE.BoxGeometry(16,8,16),new THREE.MeshLambertMaterial({map:conc}));pier.position.set(0,-4,0);pier.receiveShadow=true;pier.castShadow=true;scene.add(pier);
K.box(16.4,.35,16.4,0xd9d4c8,0,.0,0);
for(const [x,z] of [[-7.6,-7.6],[7.6,-7.6],[-7.6,7.6],[7.6,7.6],[0,-7.6],[0,7.6],[-7.6,0],[7.6,0]]){K.cyl(.28,.34,.6,0x2b2f36,x,.45,z,null,10);K.cyl(.36,.36,.1,0x2b2f36,x,.78,z,null,10);}
// pneus de defesa
for(let i=0;i<8;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.55,.22,8,16),K.mat(0x1d1d22));const s=i%4,k=(i<4?-1:1);t.position.set(s<2?k*8.25:(s-2.5)*6,-1.6,s<2?(s-.5)*6:k*8.25);t.rotation.y=s<2?Math.PI/2:0;scene.add(t);}
// cais do lado de cá (atrás da câmara) e muralha da outra margem
K.box(900,6,60,0x8d8a83,0,WY-2.8+3.5,75);
// ---------- Ribeira: casas coloridas na encosta
const FAC=[0xd94f3d,0xf2c14e,0x4f86c6,0xf3ede0,0x6fae75,0xe58f5a,0xc9a2d8,0x3d9aa8,0xf7e2b5,0xb84a4a];
const facT={};const facade=c=>facT[c]||(facT[c]=K.tex(64,128,(g,w,h)=>{g.fillStyle='#'+c.toString(16).padStart(6,'0');g.fillRect(0,0,w,h);if(c===0xf3ede0||c===0xf7e2b5){g.fillStyle='rgba(60,110,190,.35)';for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8)if((x+y)%16===0)g.fillRect(x,y,8,8);}
 for(let y=10;y<h-8;y+=26)for(let x=8;x<w-8;x+=20){g.fillStyle='#ffffff';g.fillRect(x-2,y-2,14,20);g.fillStyle='#2a3440';g.fillRect(x,y,10,16);g.fillStyle='rgba(30,30,30,.8)';g.fillRect(x-3,y+16,16,3);}}));
const roofM=K.mat(0xb5532f);const lit=[];
const hillMat=new THREE.MeshLambertMaterial({color:0x5c7a45});
const hill=new THREE.Mesh(new THREE.BoxGeometry(900,60,140),hillMat);hill.position.set(0,-9,-205);hill.rotation.x=.32;scene.add(hill);
K.box(900,5,8,0x8a8274,0,WY+1.2,-128);// muralha do cais da Ribeira
for(let row=0;row<6;row++)for(let i=0;i<46;i++){const x=-260+i*11.5+(row%2)*5+K.rand(-1.5,1.5),z=-136-row*12,yb=WY+3+row*4.2,w=K.rand(5.5,9),h=K.rand(9,16),d=8;
 if(x>-175&&x<-125&&row<2)continue;// espaço para o pilar da ponte
 const c=K.pick(FAC);const m=new THREE.Mesh(G4(w,h,d),new THREE.MeshLambertMaterial({map:facade(c)}));m.position.set(x,yb+h/2,z);m.castShadow=false;m.receiveShadow=true;scene.add(m);
 const r=new THREE.Mesh(new THREE.ConeGeometry(Math.max(w,d)*.72,2.6,4),roofM);r.position.set(x,yb+h+1.3,z);r.rotation.y=Math.PI/4;r.scale.z=d/w;scene.add(r);
 for(let k=0;k<3;k++)lit.push([x+K.rand(-w/2+1,w/2-1),yb+K.rand(2,h-1),z+d/2+.06]);}
function G4(w,h,d){return new THREE.BoxGeometry(w,h,d);}
// janelas acesas à noite
const litM=new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:0,fog:false});
const litI=new THREE.InstancedMesh(new THREE.PlaneGeometry(1.1,1.5),litM,lit.length);const m4=new THREE.Matrix4();lit.forEach((p,i)=>{m4.makeTranslation(p[0],p[1],p[2]);litI.setMatrixAt(i,m4);});scene.add(litI);
// Sé e torre dos Clérigos ao fundo
{const g=new THREE.Group();g.position.set(30,WY+24,-205);K.box(8,30,8,0xe7dcc4,0,15,0,g);K.box(6,6,6,0xe7dcc4,0,33,0,g);K.cyl(2.2,3,6,0xe7dcc4,0,39,0,g,8);const sp=new THREE.Mesh(new THREE.ConeGeometry(1.4,5,8),K.mat(0xd8cdb4));sp.position.y=44;g.add(sp);scene.add(g);}
{const g=new THREE.Group();g.position.set(-60,WY+19,-190);K.box(26,14,12,0xe7dcc4,0,7,0,g);for(const s of [-1,1])K.box(6,22,6,0xe7dcc4,s*11,11,0,g);scene.add(g);}
// ---------- Ponte Luís I (arco de ferro)
{const g=new THREE.Group(),ir=K.mat(0x3a3f47),X=-150;g.position.set(X,0,0);scene.add(g);
 const pts=[];for(let i=0;i<=40;i++){const t=i/40,z=-125+t*200;pts.push(new THREE.Vector3(0,WY+Math.sin(t*Math.PI)*46,z));}
 const arch=new THREE.CatmullRomCurve3(pts);for(const dx of [-3.2,3.2]){const tube=new THREE.Mesh(new THREE.TubeGeometry(arch,60,.9,6,false),ir);tube.position.x=dx;tube.castShadow=true;g.add(tube);}
 for(let i=2;i<=38;i+=2){const t=i/40,z=-125+t*200,y=WY+Math.sin(t*Math.PI)*46;K.box(6.4,.35,.35,0x3a3f47,0,y,z,g);if(i%4===0)for(const dx of [-3.2,3.2]){const l=Math.max(.5,WY+47-y);K.box(.3,l,.3,0x3a3f47,dx,y+l/2,z,g);}
  }
 K.box(9,1.4,220,0x343941,0,WY+47.6,-25,g);K.box(9.4,.5,220,0x24282e,0,WY+48.4,-25,g);K.box(9,1.2,200,0x343941,0,WY+9,-25,g);
 for(const z of [-128,78]){K.box(10,52,10,0xb9ae98,0,WY+22,z,g);}
}
// ---------- barcos rabelos
const boats=[];
function rabelo(x,z,s){const g=new THREE.Group();g.position.set(x,WY,z);g.rotation.y=s;scene.add(g);const wood=0x6e4a2c;
 const hull=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.1,10,8,1,false,0,Math.PI),K.mat(wood));hull.rotation.z=Math.PI/2;hull.rotation.y=Math.PI/2;hull.scale.set(1,1,.7);hull.position.y=.6;g.add(hull);
 K.box(3,.2,9,0x8a6040,0,.7,0,g);for(const k of [-1,1])K.box(.4,1.6,.4,wood,0,1.2,k*5,g);
 K.box(.18,7,.18,0x4a3420,0,4,1.2,g);const sail=K.box(4.4,3.8,.06,0xefe6d2,0,4.6,1.3,g);sail.material=new THREE.MeshLambertMaterial({color:0xefe6d2,side:THREE.DoubleSide});
 for(let i=0;i<5;i++)K.box(.5,.5,.6,K.pick([0x7a1f2b,0x5a1420,0x8e2a35]),K.rand(-.9,.9),1.05,K.rand(-3.5,3.5),g);
 boats.push({g,ph:Math.random()*6});}
rabelo(-20,-118,.2);rabelo(-40,-112,-.1);rabelo(10,-120,.05);rabelo(-120,-115,.3);rabelo(55,-117,-.2);
// gaivotas
const gulls=[];for(let i=0;i<9;i++){const g=new THREE.Group();const wm=K.mat(0xf4f4f0);K.box(.35,.25,.9,0xf4f4f0,0,0,0,g);const wl=new THREE.Group(),wr=new THREE.Group();g.add(wl,wr);K.box(1.2,.05,.35,0xf4f4f0,-.6,0,0,wl);K.box(1.2,.05,.35,0xf4f4f0,.6,0,0,wr);K.box(.36,.06,.3,0x2a2a2a,-1.3,0,0,wl);K.box(.36,.06,.3,0x2a2a2a,1.3,0,0,wr);scene.add(g);gulls.push({g,wl,wr,r:K.rand(18,40),h:K.rand(10,24),sp:K.rand(.2,.45)*(Math.random()<.5?-1:1),a:K.rand(6.28),cx:K.rand(-20,10),cz:K.rand(-40,-10)});}
// ---------- contentores
const COLS=[0x2a8bff,0xe8452c,0x35d07f,0xffd23f,0xb46bff,0xff8a3d,0x3de0c8,0xf2f2f2];
const NAMES=['C30 LINES','DOURO','RIBEIRA','LEIXÕES','GAIA','INVICTA','TRIPEIRO','FOZ'];
const ctT={},ctM={};
function ctTex(c,i){i%=NAMES.length;const k=c+'_'+i;return ctT[k]||(ctT[k]=K.tex(256,64,(g,w,h)=>{const hex='#'+c.toString(16).padStart(6,'0');g.fillStyle=hex;g.fillRect(0,0,w,h);for(let x=0;x<w;x+=8){g.fillStyle='rgba(0,0,0,.16)';g.fillRect(x,0,3,h);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x+4,0,1,h);}
 g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,0,w,4);g.fillRect(0,h-4,w,4);for(let k=0;k<14;k++){g.fillStyle='rgba(120,60,20,'+(Math.random()*.18)+')';g.fillRect(Math.random()*w,Math.random()*h,Math.random()*10+2,Math.random()*6+1);}
 g.font='900 22px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c===0xf2f2f2||c===0xffd23f?'rgba(20,30,60,.8)':'rgba(255,255,255,.88)';g.fillText(NAMES[i%NAMES.length],w/2,h/2+1);}));}
function ctMat(c,i){i%=NAMES.length;const k=c+'_'+i;return ctM[k]||(ctM[k]=new THREE.MeshLambertMaterial({map:ctTex(c,i)}));}
const box=(w,d,c,x,y,z,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,H,d),ctMat(c,i||0));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);m.userData.c=c;m.userData.i=i||0;return m;};
// grua: carro e cabos que seguram o contentor
const spreader=new THREE.Group();scene.add(spreader);K.box(1,.3,1,0xffc21a,0,0,0,spreader);const spBar=K.box(5.2,.18,.3,0xffc21a,0,.05,0,spreader);const spBar2=K.box(.3,.18,5.2,0xffc21a,0,.05,0,spreader);
const cables=[];for(let i=0;i<4;i++){const c=K.cyl(.035,.035,40,0x222222,0,20,0,spreader,5);cables.push(c);}
// anel de "perfeito"
const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1,48),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;scene.add(ring);let ringT=9;
const splashes=[];const splG=new THREE.RingGeometry(.6,.9,32);
function splash(x,z,s){const m=new THREE.Mesh(splG,new THREE.MeshBasicMaterial({color:0xe8fbff,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,WY+.1,z);scene.add(m);splashes.push({m,t:0,s});K.burst(new THREE.Vector3(x,WY+.2,z),[0xffffff,0xbfeeff,0x8fd3ff],16,3*s,7*s,1);K.noise(.4,.18,700,0,.6);}
// ---------- estado
let stack=[],cur=null,dir=1,axis='x',speed=6,state='menu',score=0,combo=0,falling=[],camY=4,wind=0,windT=0,best5=false,lastMile=0,shakeT=0;
function newLayer(){const top=stack[stack.length-1];axis=axis==='x'?'z':'x';const y=top.y+H;const n=stack.length;const c=COLS[n%COLS.length];const o={w:top.w,d:top.d,x:top.x,z:top.z,y,ci:n};o[axis]=-9.5;o.m=box(o.w,o.d,c,o.x,y,o.z,n);dir=1;cur=o;speed=Math.min(13.5,5.6+n*.17);
 spBar.scale.x=o.w/5;spBar2.scale.z=o.d/5;}
function start(){[...stack,...falling].forEach(o=>scene.remove(o.m));if(cur)scene.remove(cur.m);stack=[];falling=[];score=0;combo=0;lastMile=0;const b={w:5,d:5,x:0,z:0,y:.18+H/2};b.m=box(5,5,0x6b7280,0,b.y,0,0);stack.push(b);axis='z';newLayer();state='play';K.screen(null);K.play(true);hud();S.data.games++;}
function windLbl(){return score<12?'calmo':score<25?'brisa':score<40?'vento':'vendaval';}
function hud(){K.hud(`<div class="k-tc"><div class="k-pill" style="text-align:center"><small>${K.name()} · contentores</small><b>${score}</b></div></div><div class="k-tl"><div class="k-pill"><small>Altura</small><b>${(score*H*2.6).toFixed(0)} m</b></div><div class="k-pill"><small>Vento</small><b>${windLbl()}</b></div></div><div class="k-tr"><div class="k-pill"><small>Recorde</small><b>${S.data.best}</b></div>${combo>1?`<div class="k-pill" style="background:#3dffa233"><small>Perfeitos</small><b>x${combo}</b></div>`:''}</div><div class="k-bc"><div class="k-hint">${K.touch?'Toca para largar o contentor':'ESPAÇO ou clique para largar'}</div></div>`);}
function drop(){if(state!=='play'||!cur)return;const top=stack[stack.length-1],sz=axis==='x'?'w':'d';const delta=cur[axis]-top[axis],ov=cur[sz]-Math.abs(delta);
 K.shake=.06;
 if(ov<=0){falling.push({m:cur.m,v:0,r:K.rand(-1,1)*2,vx:dir*speed*.4*(axis==='x'),vz:dir*speed*.4*(axis==='z')});cur=null;over();return;}
 const c=cur.m.userData.c,ci=cur.m.userData.i;
 if(Math.abs(delta)<.13){cur[axis]=top[axis];combo++;K.tone(440*Math.pow(2,Math.min(combo,14)/12),.16,'sine',.3);K.tone(660*Math.pow(2,Math.min(combo,14)/12),.12,'triangle',.12,0,.05);
  if(combo>=3){cur.w=Math.min(5,cur.w+.18);cur.d=Math.min(5,cur.d+.18);}K.flash(combo>=3?'Perfeito! +base':'Perfeito!',combo>1?'x'+combo:'',600,'#3dffa2');S.data.perfect++;ringT=0;ring.position.set(cur.x,cur.y-H/2+.02,cur.z);
  K.burst(new THREE.Vector3(cur.x,cur.y,cur.z),[0xffffff,0xfff3a0,0x3dffa2],18,4,4,.8);}
 else{combo=0;const cutW=cur[sz]-ov,sign=Math.sign(delta);const f={w:cur.w,d:cur.d,x:cur.x,z:cur.z,y:cur.y};f[sz]=cutW;cur[sz]=ov;cur[axis]=top[axis]+delta/2;f[axis]=cur[axis]+sign*(ov/2+cutW/2);f.m=box(f.w,f.d,c,f.x,f.y,f.z,ci);
  falling.push({m:f.m,v:0,r:K.rand(.6,1.4)*sign*(axis==='x'?-1:1),ax:axis,vx:axis==='x'?sign*2:0,vz:axis==='z'?sign*2:0});K.tone(190,.12,'square',.16,120);K.noise(.12,.12,400);}
 scene.remove(cur.m);cur.m=box(cur.w,cur.d,c,cur.x,cur.y,cur.z,ci);stack.push(cur);score++;
 if(score>=lastMile+10){lastMile=score-score%10;K.flash(score+' contentores!',(score*H*2.6).toFixed(0)+' m acima do Douro',1500,'#ffd23f');K.sfx.good();K.confetti(new THREE.Vector3(cur.x,cur.y+1,cur.z));}
 hud();newLayer();}
function over(){state='over';K.sfx.bad();const rec=score>S.data.best;if(rec){S.data.best=score;}S.data.top=[...S.data.top,score].sort((a,b)=>b-a).slice(0,5);S.save();if(score>=25)K.unlock('to-25','Torre do Porto · 25 contentores');if(score>=50)K.unlock('to-50','Torre do Porto · 50 contentores');K.play(false);
 setTimeout(()=>K.screen(`<div class="k-title">${rec?'<em>Novo recorde!</em>':'Caiu ao Douro!'}</div><div class="k-lead">${K.name()}: ${score} contentores · ${(score*H*2.6).toFixed(0)} m · recorde ${S.data.best}</div><table class="k-tab">${S.data.top.map((v,i)=>`<tr><td>${i+1}.º</td><td>${v} contentores</td></tr>`).join('')}</table><button class="k-go" data-a="r">Outra vez</button><button class="k-alt" data-a="m">Menu</button>`,{r:start,m:menu}),1100);}
function menu(){state='menu';K.play(false);K.screen(`<div class="k-title">Torre do <em>Porto</em></div><div class="k-lead">No cais da Ribeira, a grua traz cada contentor. Larga-o em cima do anterior: o que fica de fora cai ao Douro. Três perfeitos seguidos fazem crescer a base. Quanto mais alto, mais vento… e mais tarde fica.</div><button class="k-go" data-a="s">Começar</button><table class="k-tab"><tr><td>Recorde</td><td>${S.data.best} contentores</td></tr><tr><td>Perfeitos (total)</td><td>${S.data.perfect}</td></tr></table>${K.keysHelp([['ESPAÇO','largar'],['CLIQUE','largar'],['P','pausa']])}`,{s:start});}
K.onQuit=menu;
addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='Enter'){e.preventDefault();if(!e.repeat)drop();}});
K.renderer.domElement.addEventListener('pointerdown',()=>{K.audio();drop();});
// ---------- hora do dia conforme a altura
const C=(h)=>new THREE.Color(h);
const SKY=[[0,C(0x8fc4ee),C(0xfff0dc),1,.72,C(0xfff1d0)],[18,C(0xf4b27a),C(0xffd0a0),.95,.68,C(0xffc48a)],[34,C(0xb0687a),C(0xd890a0),.55,.55,C(0xff9a70)],[50,C(0x1c2448),C(0x5a6aa8),.25,.42,C(0x8fa0ff)]];
const tmpA=new THREE.Color(),tmpB=new THREE.Color();let todV=0;
function tod(dt){const target=state==='menu'?0:score;todV+=(target-todV)*Math.min(1,dt*1.2);let i=0;while(i<SKY.length-2&&todV>SKY[i+1][0])i++;const a=SKY[i],b=SKY[i+1],t=K.clamp((todV-a[0])/(b[0]-a[0]),0,1);
 scene.background.copy(a[1]).lerp(b[1],t);scene.fog.color.copy(scene.background);hemi.color.copy(a[2]).lerp(b[2],t);sun.intensity=K.lerp(a[3],b[3],t);hemi.intensity=K.lerp(a[4],b[4],t);sun.color.copy(a[5]).lerp(b[5],t);
 const night=K.clamp((todV-28)/20,0,1);litM.opacity=night*.95;water.material.color.setHex(0x2f6f86).lerp(tmpA.setHex(0x14243a),night);}
function update(dt){const t=K.time;
 for(let i=0;i<wp.count;i++){const x=wp.getX(i),y=wp.getY(i);wp.setZ(i,Math.sin(x*.09+t*1.3)*.16+Math.cos(y*.11+t*.9)*.12);}wp.needsUpdate=true;
 for(const b of boats){b.g.position.y=WY+Math.sin(t*1.1+b.ph)*.12;b.g.rotation.z=Math.sin(t*.9+b.ph)*.03;}
 for(const g of gulls){g.a+=g.sp*dt;g.g.position.set(g.cx+Math.cos(g.a)*g.r,camY+g.h-6+Math.sin(t+g.a)*1.5,g.cz+Math.sin(g.a)*g.r);g.g.rotation.y=-g.a+(g.sp>0?0:Math.PI);const f=Math.sin(t*9+g.a*5)*.5;g.wl.rotation.z=f;g.wr.rotation.z=-f;}
 tod(dt);
 if(cur&&state==='play'){wind=score<12?0:Math.min(.45,(score-12)*.016);const gust=1+Math.sin(t*1.7)*wind*.7+Math.sin(t*3.3)*wind*.3;cur[axis]+=dir*speed*gust*dt;if(Math.abs(cur[axis])>9.5){cur[axis]=9.5*Math.sign(cur[axis]);dir*=-1;}
  const sway=wind*Math.sin(t*2.3)*.12;cur.m.position.set(cur.x,cur.y+Math.sin(t*4)*.02,cur.z);cur.m.rotation.y=sway*.2;spreader.visible=true;spreader.position.set(cur.x,cur.y+H/2+.2,cur.z);}
 else{spreader.position.y+=dt*12;}
 for(const f of falling){f.v+=22*dt;f.m.position.y-=f.v*dt;f.m.position.x+=(f.vx||0)*dt;f.m.position.z+=(f.vz||0)*dt;if(f.ax==='z')f.m.rotation.x+=f.r*dt;else f.m.rotation.z+=f.r*dt;
  const onPier=Math.abs(f.m.position.x)<8&&Math.abs(f.m.position.z)<8;
  if(!f.land&&onPier&&f.m.position.y<.18+H/2){f.land=true;f.m.position.y=.18+H/2;f.m.rotation.x=Math.round(f.m.rotation.x/1.5708)*1.5708;f.m.rotation.z=Math.round(f.m.rotation.z/1.5708)*1.5708;f.v=f.vx=f.vz=f.r=0;f.lt=0;K.sfx.hit();K.burst(f.m.position.clone(),[0xc8c2b4,0x9a9790],8,2,2,.6);}
  if(!f.sp&&!onPier&&f.m.position.y<WY+.3){f.sp=true;splash(f.m.position.x,f.m.position.z,1);f.v*=.12;f.vx*=.3;f.vz*=.3;}}
 falling=falling.filter(f=>{if(f.land){f.lt+=dt;if(f.lt>2){const k=Math.max(0,1-(f.lt-2)*2);f.m.scale.setScalar(k);if(k<=0){scene.remove(f.m);return false;}}return true;}if(f.m.position.y<WY-12){scene.remove(f.m);return false;}return true;});
 for(const s of splashes){s.t+=dt;const k=1+s.t*5*s.s;s.m.scale.set(k,k,k);s.m.material.opacity=Math.max(0,.9-s.t*.9);}
 for(let i=splashes.length-1;i>=0;i--)if(splashes[i].t>1.1){scene.remove(splashes[i].m);splashes.splice(i,1);}
 if(ringT<1){ringT+=dt*1.6;const k=1+ringT*6;ring.scale.set(k,k,k);ring.material.opacity=Math.max(0,1-ringT);}else ring.material.opacity=0;
 const ty=(stack.length?stack[stack.length-1].y:0)+4;camY+=(ty-camY)*Math.min(1,dt*2.5);
 const a=state==='menu'?.9+Math.sin(t*.15)*.5:.82+Math.sin(t*.12)*.06,R=state==='menu'?26:18+Math.min(6,score*.08);cam.position.set(Math.cos(a)*R,camY+6.5,Math.sin(a)*R);cam.lookAt(-2,camY-3,-2);
 {const o=sun.userData.off||(sun.userData.off=sun.position.clone());sun.position.set(o.x,o.y+camY,o.z);sun.target.position.set(0,camY-4,0);sun.target.updateMatrixWorld();}}
K._dbg=()=>({state,score,n:stack.length,w:cur?+cur.w.toFixed(2):0,off:cur&&stack.length?+(cur[axis]-stack[stack.length-1][axis]).toFixed(2):0});
K._perfect=(off=0)=>{if(cur){const top=stack[stack.length-1];cur[axis]=top[axis]+off;drop();}};
K.loop(update);menu();
})();
