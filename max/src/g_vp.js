// TITLE: Vólei de Praia
// 1 contra 1 em quatro praias portuguesas: serviço com força (e em salto), manchete, levantar para ti, corte-bala, bloco e mergulho. Primeiro a 11 (com 2 de vantagem).
(()=>{'use strict';
const S=K.store('vp',{wins:[0,0,0,0],aces:0,best:0});
while(S.data.wins.length<4)S.data.wins.push(0);
document.documentElement.style.setProperty('--kc','#ffd23f');
K.init({sky:0x8fd3ff,fog:[90,300],fov:50,shadow:22,hemi:.75,sunI:1.1,sunPos:[20,40,25]});
const scene=K.scene,cam=K.camera,CW=4,CL=8,NH=2.43,G=9.81,BR=.11,DIVE=.5,REC=.55;
// rivais: nome, perícia, velocidade, praia, hora, artigo, camisola, cabelo
const RIV=[['Marta',.5,4.6,'Espinho','manhã','a',0x2a8bff,0x6b3a1c],['Tiago',.75,6,'Nazaré','tarde','o',0x35d07f,0x1a1a1a],['Inês',.92,6.8,'Praia da Rocha','pôr do sol','a',0x9b59d0,0xe0b050],['Zé Muralha',.97,7.2,'Costa da Caparica','noite','o',0x30343c,0x2a1a10]];
const TH=[{sky:0x8fd3ff,fog:0xcfe9f7,sun:0xffffff,si:1.1,hm:.75,sp:[20,40,25],sand:0xdcc58e,sea:0x2a86a8},
 {sky:0xa9cfe6,fog:0xdbe8ef,sun:0xfff0d8,si:1.05,hm:.7,sp:[-30,32,20],sand:0xe4cc96,sea:0x2c7894},
 {sky:0xf2a06a,fog:0xf6c79a,sun:0xffb070,si:1.05,hm:.66,sp:[-40,13,-25],sand:0xecc48e,sea:0x41708c},
 {sky:0x0d1730,fog:0x16233f,sun:0xfff4e0,si:.62,hm:.2,sp:[6,40,12],sand:0xb8a882,sea:0x163550,glow:[0,1,0]}];
// ---------- praia (comum a todas)
const sandT=K.tex(256,256,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);for(let i=0;i<9000;i++){c.fillStyle=Math.random()<.6?`rgba(110,85,50,${Math.random()*.16})`:`rgba(255,255,255,${Math.random()*.3})`;c.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2);}
 for(let i=0;i<16;i++){c.strokeStyle='rgba(130,100,60,.1)';c.lineWidth=2;c.beginPath();const y=Math.random()*h;c.moveTo(0,y);c.bezierCurveTo(w*.3,y+10,w*.6,y-10,w,y+Math.random()*6);c.stroke();}},[70,70]);
const sandM=new THREE.MeshLambertMaterial({map:sandT,color:TH[0].sand});const sand=new THREE.Mesh(new THREE.PlaneGeometry(400,400),sandM);sand.rotation.x=-Math.PI/2;sand.receiveShadow=true;scene.add(sand);
const rakeT=K.tex(128,128,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=6){c.fillStyle='rgba(120,90,50,.13)';c.fillRect(0,y,w,2);}for(let i=0;i<1500;i++){c.fillStyle=`rgba(110,85,50,${Math.random()*.12})`;c.fillRect(Math.random()*w,Math.random()*h,2,2);}},[3,6]);
const court=new THREE.Mesh(new THREE.PlaneGeometry(CW*2+.6,CL*2+.6),new THREE.MeshLambertMaterial({map:rakeT,color:0xfff4dc}));court.rotation.x=-Math.PI/2;court.position.y=.008;court.receiveShadow=true;scene.add(court);
const seaT=K.tex(128,128,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);for(let i=0;i<40;i++){c.fillStyle=`rgba(0,30,60,${.05+Math.random()*.12})`;c.fillRect(0,Math.random()*h,w,1+Math.random()*3);}for(let i=0;i<70;i++){c.fillStyle='rgba(255,255,255,.55)';c.fillRect(Math.random()*w,Math.random()*h,4+Math.random()*10,1);}},[30,14]);
const seaM=new THREE.MeshLambertMaterial({map:seaT,color:TH[0].sea});const sea=new THREE.Mesh(new THREE.PlaneGeometry(1200,260),seaM);sea.rotation.x=-Math.PI/2;sea.position.set(0,.03,-160);scene.add(sea);
const wet=new THREE.Mesh(new THREE.PlaneGeometry(1200,7),new THREE.MeshLambertMaterial({color:0x8a7650,transparent:true,opacity:.35}));wet.rotation.x=-Math.PI/2;wet.position.set(0,.02,-27.5);scene.add(wet);
const foam=[];for(let k=0;k<4;k++){const f=new THREE.Mesh(new THREE.PlaneGeometry(1200,1.1),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,depthWrite:false}));f.rotation.x=-Math.PI/2;f.position.set(0,.05,-31-k*7);scene.add(f);foam.push(f);}
// guarda-sóis, toalhas, nadador-salvador e bar
for(let i=0;i<10;i++){const u=new THREE.Group(),c=[0xe8452c,0x2a8bff,0xffd23f,0x35d07f,0xff7ab8][i%5];K.cyl(.05,.05,2.4,0xffffff,0,1.2,0,u,6);const top=K.cyl(.02,1.5,.55,c,0,2.5,0,u,12);top.castShadow=true;const x=(i<5?-1:1)*K.rand(13,30),z=K.rand(-24,-12);u.position.set(x,0,z);u.rotation.z=K.rand(-.08,.08);scene.add(u);
 const tw=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.8),new THREE.MeshLambertMaterial({map:K.tex(32,64,(cc,w,h)=>{cc.fillStyle='#fff';cc.fillRect(0,0,w,h);cc.fillStyle=['#e8452c','#2a8bff','#ffd23f','#35d07f','#ff7ab8'][(i+2)%5];for(let y=0;y<h;y+=12)cc.fillRect(0,y,w,6);})}));tw.rotation.x=-Math.PI/2;tw.rotation.z=K.rand(-.5,.5);tw.position.set(x+1.2,.03,z+.6);scene.add(tw);}
{const lg=new THREE.Group();lg.position.set(-22,0,-21);scene.add(lg);for(const [a,c] of [[-1,-1],[1,-1],[-1,1],[1,1]])K.box(.14,2.6,.14,0xb88a5a,a*.9,1.3,c*.9,lg);K.box(2.4,.15,2.4,0xb88a5a,0,2.65,0,lg);K.box(2,1.3,2,0xe8452c,0,3.35,0,lg);K.box(2.3,.15,2.3,0xffffff,0,4.05,0,lg);K.box(.9,.5,.05,0x9fd8ff,0,3.5,1.01,lg);
 for(let k=0;k<6;k++)K.box(.8,.08,.12,0xb88a5a,0,.3+k*.42,1.4+k*.08,lg).rotation.x=-.2;K.cyl(.04,.04,5,0xdddddd,1.6,2.5,0,lg,6);const fl=K.box(.9,.6,.03,0x35d07f,2.07,4.6,0,lg);fl.castShadow=false;}
{const bar=new THREE.Group();bar.position.set(22,0,-17);scene.add(bar);K.box(5,2.4,3,0xd9b27a,0,1.2,0,bar);const roof=new THREE.Mesh(new THREE.ConeGeometry(4.4,1.8,4),K.mat(0xc8a060));roof.position.y=3.3;roof.rotation.y=Math.PI/4;roof.castShadow=true;bar.add(roof);K.box(5.2,.15,.8,0x8a6a4a,0,1.1,1.8,bar);
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.6),new THREE.MeshBasicMaterial({map:K.tex(256,64,(c,w,h)=>{c.fillStyle='#1b2340';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='900 38px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('BAR DA PRAIA',w/2,34);})}));sg.position.set(0,2.15,1.52);bar.add(sg);
 for(let k=0;k<3;k++)K.cyl(.25,.25,.7,0xffffff,-1.6+k*1.6,.35,2.6,bar,10);}
// ---------- campo: linhas, postes, rede, antenas, árbitro, placard e bancadas
for(const [w,d,x,z] of [[CW*2,.06,0,CL],[CW*2,.06,0,-CL],[.06,CL*2,CW,0],[.06,CL*2,-CW,0]])K.box(w,.02,d,0x2a6bd7,x,.02,z);
for(const s of [-1,1]){K.cyl(.06,.06,NH+.2,0xdddddd,s*(CW+.4),(NH+.2)/2,0,null,8);K.cyl(.16,.16,1.8,0x2a6bd7,s*(CW+.4),.9,0,null,12);}
const netT=K.tex(256,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='rgba(15,15,20,.9)';c.lineWidth=2;for(let x=0;x<=w;x+=8){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}for(let y=0;y<=h;y+=8){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}},null);netT.wrapS=THREE.RepeatWrapping;netT.repeat.set(3,1);
const net=new THREE.Mesh(new THREE.PlaneGeometry(CW*2+.8,.95),new THREE.MeshBasicMaterial({map:netT,transparent:true,alphaTest:.25,side:THREE.DoubleSide}));net.position.set(0,NH-.5,0);scene.add(net);
{const band=new THREE.Mesh(new THREE.BoxGeometry(CW*2+.8,.08,.05),new THREE.MeshLambertMaterial({map:K.tex(256,16,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#1b2340';c.font='900 13px system-ui';c.textAlign='center';for(let x=32;x<w;x+=64)c.fillText('C30',x,13);})}));band.position.set(0,NH-.04,0);scene.add(band);K.box(CW*2+.8,.05,.04,0xffffff,0,NH-.97,0);
 const stT=K.tex(16,64,(c,w,h)=>{for(let y=0;y<h;y+=8){c.fillStyle=(y/8)%2?'#ffffff':'#e02020';c.fillRect(0,y,w,8);}});for(const s of [-1,1]){const a=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,1.8,6),new THREE.MeshLambertMaterial({map:stT}));a.position.set(s*CW,NH-.1+.9,0);scene.add(a);}}
let refArm=0;const ref=K.person({shirt:0xffd23f,shorts:0x1b2340});{const rx=CW+1.5;for(const [a,c] of [[-1,-1],[1,-1],[-1,1],[1,1]])K.box(.08,1.9,.08,0xcccccc,rx+a*.35,.95,c*.35);K.box(.9,.08,.9,0xdddddd,rx,1.92,0);K.box(.9,.6,.05,0xdddddd,rx,2.2,.45);for(let k=0;k<4;k++)K.box(.5,.05,.12,0xcccccc,rx+.55,.35+k*.42,0);ref.position.set(rx,1.96,0);ref.rotation.y=-Math.PI/2;}
const sbC=document.createElement('canvas');sbC.width=256;sbC.height=128;const sbT=new THREE.CanvasTexture(sbC);
{const g=new THREE.Group();g.position.set(-CW-4.2,0,-CL-1.5);g.rotation.y=.45;scene.add(g);for(const s of [-1,1])K.box(.12,3.4,.12,0x555555,s*1.4,1.7,0,g);K.box(3.4,1.8,.18,0x111111,0,4.1,0,g);const sc_=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.6),new THREE.MeshBasicMaterial({map:sbT}));sc_.position.set(0,4.1,.1);g.add(sc_);}
const crowd=[];
for(const s of [-1,1])for(let r=0;r<3;r++){const x=s*(CW+5.4+r*1.1),h=.5+r*.5;K.box(1.1,h,17,r%2?0xd8dde3:0xbfc6cf,x,h/2,0);K.box(1.12,.06,17,0x2a6bd7,x,h+.03,0);
 for(let i=0;i<7;i++){if(Math.random()<.12)continue;const p=K.person({shirt:K.pick([0xe8452c,0xff6b6b,0xffffff,0xffd23f,0x2a8bff,0x35d07f,0xff8a3d]),hair:K.pick([0x3a2a1c,0x1a1a1a,0xe0b050,0x8a4a2a]),shorts:K.pick([0x22305a,0x1b2340,0xd9d9d9,0x2a6bd7])});
  p.position.set(x,h-.6,-7+i*2.3+K.rand(-.4,.4));p.rotation.y=s>0?-Math.PI/2:Math.PI/2;K.pose(p,{legL:[-1.5,0,0],legR:[-1.5,0,0]});crowd.push({p,base:h-.6,ph:Math.random()*6,fan:Math.random()<.8?0:1});}}
// gaivotas
const birds=[];for(let i=0;i<5;i++){const g=new THREE.Group();for(const s of [-1,1]){const w=K.box(.7,.04,.2,0xffffff,s*.33,0,0,g);w.castShadow=false;w.rotation.z=s*.3;}scene.add(g);birds.push({g,a:Math.random()*6,r:K.rand(18,40),y:K.rand(10,16),cz:K.rand(-60,-35),sp:K.rand(.15,.3)});}
// ---------- cenário de cada praia
let themeG=null,wave=null,surfer=null,fire=null;
const facT=K.tex(64,128,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);for(let y=8;y<h-6;y+=14)for(let x=6;x<w-6;x+=14){c.fillStyle=Math.random()<.2?'#ffe9a8':'#3a4a5c';c.fillRect(x,y,8,8);c.fillStyle='rgba(0,0,0,.15)';c.fillRect(x-1,y+9,10,2);}},[2,3]);
function rock(x,y,z,r,c,par,sy=1){const m=new THREE.Mesh(new THREE.DodecahedronGeometry(r,0),K.mat(c));m.position.set(x,y,z);m.scale.y=sy;m.rotation.set(Math.random()*3,Math.random()*3,0);m.castShadow=true;par.add(m);return m;}
function boat(x,z,col,par,ry=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;par.add(g);K.box(1.8,.9,6,col,0,.55,0,g);for(const s of [-1,1]){const e=K.box(1.6,.8,1.6,col,0,1.0,s*3.3,g);e.rotation.x=s*.5;}K.box(1.86,.18,6.1,0xffffff,0,.95,0,g);K.box(1.86,.12,6.1,0x1b2340,0,.3,0,g);return g;}
function buildTheme(i){if(themeG)scene.remove(themeG);themeG=new THREE.Group();scene.add(themeG);wave=surfer=fire=null;const g=themeG;
 if(i===0){// Espinho: prédios à beira-mar, molhe de pedra e barcos da arte xávega
  for(let k=0;k<16;k++){const w=K.rand(8,14),h=K.rand(10,30),d=K.rand(8,12),x=-46-k*9.5,z=K.rand(-22,8);const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({map:facT,color:K.pick([0xffffff,0xf2e6d0,0xe8eef5,0xf5dcc8,0xdfe8d8])}));b.position.set(x,h/2,z);b.castShadow=true;g.add(b);}
  for(let k=0;k<22;k++)rock(-36+K.rand(-1.5,1.5),K.rand(-.3,.6),-27-k*2.6,K.rand(1.4,2.4),K.pick([0x7a7a7a,0x8a8a88,0x6a6a6a]),g);
  boat(26,-23,0xe8452c,g,.2);boat(33,-24,0x2a8bff,g,-.15);boat(40,-22.5,0x35d07f,g,.1);
  for(let k=0;k<5;k++){const p=K.person({shirt:K.pick([0x8a8a8a,0x1b2340,0xffd23f]),parent:g});p.position.set(28+k*3,0,-19.5);p.rotation.y=Math.PI;}}
 else if(i===1){// Nazaré: a falésia do Sítio com o forte e o farol vermelho, e a onda gigante com um surfista
  const cl=K.box(90,34,110,0x9a8a70,100,17,-110,g);cl.castShadow=false;K.box(90,1.2,110,0x6a8a45,100,34.6,-110,g);
  for(let k=0;k<14;k++)rock(56+K.rand(-3,3),K.rand(0,6),-56-k*7,K.rand(3,6),K.pick([0x8a7a62,0x9a8a70,0x7a6a54]),g);
  K.box(12,4,12,0xf2f2ee,62,37,-66,g);for(const [dx,dz] of [[-6,0],[6,0],[0,-6],[0,6]])K.box(dx?1:12,1,dz?1:12,0xe8e8e0,62+dx,39.5,-66+dz,g);
  K.box(2.6,6,2.6,0xd02a2a,62,42,-66,g);K.box(2,1.4,2,0xfff6d0,62,45.7,-66,g);K.box(2.4,.4,2.4,0xd02a2a,62,46.6,-66,g);
  for(let k=0;k<10;k++){const b=new THREE.Mesh(new THREE.BoxGeometry(5,K.rand(4,8),5),new THREE.MeshLambertMaterial({map:facT,color:0xffffff}));b.position.set(70+k*6,37,-90-K.rand(0,30));g.add(b);}
  wave=new THREE.Group();wave.position.set(-45,0,-112);g.add(wave);
  const wT=K.tex(64,128,(c,w,h)=>{const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#f2fdff');gr.addColorStop(.1,'#8fdcec');gr.addColorStop(.5,'#2f8fb0');gr.addColorStop(1,'#1d5f80');c.fillStyle=gr;c.fillRect(0,0,w,h);for(let k=0;k<50;k++){c.fillStyle='rgba(255,255,255,.22)';c.fillRect(Math.random()*w,Math.random()*h*.7,1,8+Math.random()*30);}},[8,1]);
  const face=new THREE.Mesh(new THREE.PlaneGeometry(190,22),new THREE.MeshBasicMaterial({map:wT,side:THREE.DoubleSide}));face.position.y=9.5;face.rotation.x=-.42;wave.add(face);
  const lip=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,190,12,1,true,0,Math.PI*1.2),new THREE.MeshBasicMaterial({color:0xeefcff,side:THREE.DoubleSide}));lip.rotation.z=Math.PI/2;lip.position.set(0,19.6,-4.4);wave.add(lip);
  const spray=new THREE.Mesh(new THREE.PlaneGeometry(190,7),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false}));spray.position.set(0,23,-5);wave.add(spray);
  const wf=new THREE.Mesh(new THREE.PlaneGeometry(190,9),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.65,depthWrite:false}));wf.rotation.x=-Math.PI/2;wf.position.set(0,.06,5);wave.add(wf);
  surfer=new THREE.Group();g.add(surfer);K.box(.6,.1,2.2,0xffd23f,0,0,0,surfer);const sp=K.person({shirt:0x111111,shorts:0x111111,parent:surfer});sp.position.y=.05;sp.rotation.y=Math.PI/2;K.pose(sp,{legL:[.4,0,0],legR:[-.4,0,0],armL:[0,0,1.2],armR:[0,0,-1.2]});surfer.scale.setScalar(1.8);
  boat(30,-22,0x2a8bff,g,.3);boat(36,-24,0xffd23f,g,-.2);}
 else if(i===2){// Praia da Rocha: rochedos cor de ocre no mar, falésias e luzes penduradas
  for(let k=0;k<9;k++){const x=K.rand(-70,70),z=K.rand(-45,-110);rock(x,0,z,K.rand(3,7),K.pick([0xc8854a,0xd0965a,0xb87440]),g,K.rand(1.4,2.4));}
  for(const s of [-1,1])for(let k=0;k<6;k++){const h=K.rand(16,28),x=s*K.rand(65,95),z=-25-k*20;K.box(30,h,22,K.pick([0xc8854a,0xd0965a,0xb87440]),x,h/2,z,g).castShadow=false;K.box(30,.8,22,0x7a8a45,x,h+.4,z,g);}
  for(let k=0;k<12;k++)K.palm(K.rand(-34,34)+(k%2?0:0),K.rand(-26,-20),K.rand(.8,1.2),g);
  for(const s of [-1,1]){for(let k=0;k<4;k++)K.cyl(.06,.06,4,0x6a4a2a,s*(CW+3.6),2,-9+k*6,g,6);for(let k=0;k<3;k++)for(let j=1;j<8;j++){const t=j/8,y=3.9-Math.sin(t*Math.PI)*.7;const l=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),new THREE.MeshBasicMaterial({color:[0xffd890,0xff9a6a,0xfff1c0][j%3]}));l.position.set(s*(CW+3.6),y,-9+k*6+t*6);g.add(l);}}}
 else{// Costa da Caparica à noite: holofotes, bar iluminado, fogueira e lua
  for(const [sx,sz] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const x=sx*(CW+7.5),z=sz*(CL+2.5);K.cyl(.18,.25,11,0x8a9096,x,5.5,z,g,8);const hd=new THREE.Mesh(new THREE.BoxGeometry(2.4,1.2,.4),new THREE.MeshBasicMaterial({color:0xfffbe8}));hd.position.set(x,11.2,z);hd.lookAt(0,0,0);g.add(hd);
   const cone=new THREE.Mesh(new THREE.ConeGeometry(4.5,11,20,1,true),new THREE.MeshBasicMaterial({color:0xfff4d0,transparent:true,opacity:.03,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));cone.position.set(x*.6,5.6,z*.6);cone.lookAt(x,11.2,z);cone.rotateX(Math.PI/2);g.add(cone);}
  for(let k=0;k<5;k++){const b=new THREE.Group();b.position.set(-40+k*20,0,-34+K.rand(-2,2));g.add(b);K.box(6,2.6,3,0x3a3020,0,1.3,0,b);const w=new THREE.Mesh(new THREE.PlaneGeometry(4.6,1),new THREE.MeshBasicMaterial({color:K.pick([0xffc870,0xff7ab8,0x6ad0ff])}));w.position.set(0,1.5,1.52);b.add(w);}
  fire=new THREE.Group();fire.position.set(-16,0,-14);g.add(fire);for(let k=0;k<5;k++){const lg=K.box(.15,.15,1.4,0x5a3a1a,0,.1,0,fire);lg.rotation.y=k*1.25;}for(let k=0;k<3;k++){const f=new THREE.Mesh(new THREE.ConeGeometry(.35-k*.08,1.1-k*.2,7),new THREE.MeshBasicMaterial({color:[0xff6a1a,0xffa020,0xffe070][k]}));f.position.y=.55;fire.add(f);}
  for(let k=0;k<4;k++){const p=K.person({shirt:K.pick([0xffffff,0xe8452c,0x2a8bff]),parent:fire});const a=k*1.57+.4;p.position.set(Math.cos(a)*1.6,-.6,Math.sin(a)*1.6);p.rotation.y=-a-Math.PI/2;K.pose(p,{legL:[-1.5,0,0],legR:[-1.5,0,0]});}
  const moon=new THREE.Sprite(new THREE.SpriteMaterial({map:K.tex(64,64,(c,w,h)=>{const gr=c.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'#fffdf0');gr.addColorStop(.42,'#fff6d8');gr.addColorStop(.5,'rgba(255,246,216,.25)');gr.addColorStop(1,'rgba(255,246,216,0)');c.fillStyle=gr;c.fillRect(0,0,w,h);}),fog:false,depthWrite:false}));moon.position.set(-90,95,-260);moon.scale.setScalar(40);g.add(moon);}}
function theme(i){const t=TH[i];scene.background.setHex(t.sky);scene.fog.color.setHex(t.fog);K.sun.color.setHex(t.sun);K.sun.intensity=t.si;K.hemi.intensity=t.hm;K.sun.position.set(...t.sp);K.sun.userData.off=null;
 if(K.skyGlow){const L=K.skyGlow.position.length();K.skyGlow.position.copy(new THREE.Vector3(...(t.glow||t.sp)).normalize()).multiplyScalar(L);K.skyGlow.visible=!t.glow;}
 sandM.color.setHex(t.sand);court.material.color.setHex(t.sand).lerp(new THREE.Color(0xffffff),.12);seaM.color.setHex(t.sea);buildTheme(i);}
// ---------- jogadores e bola
function mkP(c,hair,cap,sc=1.25){const p=K.person({shirt:c,hair,shorts:0x1b2340,legs:0xf0c8a0,socks:0xf0c8a0,shoes:0xe8b890});p.scale.setScalar(sc);p.rotation.order='YXZ';const hd=p.userData.P.head;K.box(.32,.07,.05,0x111111,0,.03,.19,hd);if(cap){K.box(.42,.12,.42,cap,0,.22,0,hd);K.box(.38,.04,.22,cap,0,.17,.28,hd);}return p;}
const meM=mkP(0xe8452c,0x3a2a1c,0xffffff);let opM=null;
const ballT=K.tex(128,64,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);const cols=['#ffd23f','#2a6bd7','#ffffff'];for(let k=0;k<6;k++){c.fillStyle=cols[k%3];c.beginPath();c.moveTo(0,k*h/6);for(let x=0;x<=w;x+=8)c.lineTo(x,k*h/6+Math.sin(x/w*Math.PI*2)*5);c.lineTo(w,(k+1)*h/6+6);c.lineTo(0,(k+1)*h/6+6);c.fill();}c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=1;for(let k=1;k<6;k++){c.beginPath();for(let x=0;x<=w;x+=8)c.lineTo(x,k*h/6+Math.sin(x/w*Math.PI*2)*5);c.stroke();}});
const ballM=new THREE.Mesh(new THREE.SphereGeometry(BR,20,14),new THREE.MeshLambertMaterial({map:ballT}));ballM.castShadow=true;scene.add(ballM);
const shadow=new THREE.Mesh(new THREE.CircleGeometry(BR*1.3,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.25,depthWrite:false}));shadow.rotation.x=-Math.PI/2;scene.add(shadow);
const mark=new THREE.Mesh(new THREE.RingGeometry(.35,.5,24),new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.7,depthWrite:false}));mark.rotation.x=-Math.PI/2;mark.visible=false;scene.add(mark);
const P0=()=>({x:0,z:5,y:0,vy:0,swing:0,act:'',actT:0,dive:0,rec:0,dvx:0,dvz:0,ddx:0,ddz:-1,mv:0,wantSet:false,plan:'',tried:false});
const me=P0(),op=P0(),b={x:0,y:3,z:5,vx:0,vy:0,vz:0};
let state='menu',lvl=0,sc=[0,0],server=0,serveT=0,last=-1,touches=0,cool=[0,0],pointT=0,nextSrv=0,overT=0,winner=0,chg=-1,fast=0,rallyN=0,lastType='',crowdEx=0,crowdSide=0;
let st={aces:0,spikes:0,blocks:0,digs:0,best:0};
const pp=t=>{const q=(t/1.05)%2;return q<1?q:2-q;};
function serve(who){server=who;last=-1;touches=0;rallyN=0;chg=-1;pointT=0;op.plan='';op.tried=false;me.dive=op.dive=me.rec=op.rec=0;me.y=op.y=0;me.vy=op.vy=0;
 if(who===0){me.z=CL+.7;me.x=K.clamp(me.x,-2.5,2.5);op.z=-5.5;op.x=0;serveT=99;}else{op.z=-CL-.7;op.x=K.rand(-2,2);me.z=5.5;me.x=0;serveT=1.3;}
 b.vx=b.vy=b.vz=0;holdBall();sbDraw();}
function holdBall(){const p=server===0?me:op,d=server===0?-1:1;b.x=p.x+.15;b.z=p.z+d*.55;b.y=1.45+(server===0&&chg>=0?pp(chg)*1.3:0)+(server===1&&serveT<.6?(.6-serveT)*2:0);}
function start(l){lvl=l;sc=[0,0];st={aces:0,spikes:0,blocks:0,digs:0,best:0};theme(l);if(opM)scene.remove(opM);const R=RIV[l];opM=mkP(R[6],R[7],l===1?0xff8a3d:l===3?0x111111:0,l===3?1.36:1.25);
 me.x=0;serve(0);state='play';K.screen(null);K.play(true);K.pad([['Space','Bater'],['KeyE','Levantar'],['ShiftLeft','Mergulho']]);hud();K.sfx.whistle(true);}
const nm=()=>RIV[lvl][0],de=()=>'d'+RIV[lvl][5]+' '+nm();
function hint(){if(serveT>50)return K.touch?'Mantém <b>Bater</b> e larga: amarelo = serviço em salto':'Mantém <b>ESPAÇO</b> para carregar e larga: zona amarela = serviço em salto · A / D escolhe o lado';
 return K.touch?'Levantar = bola no ar para ti · Bater junto à rede = corte':'ESPAÇO bater · E levantar para ti · perto da rede ESPAÇO salta e corta · SHIFT mergulho';}
function hud(){K.hud(`<div class="k-tc"><div class="k-pill" style="text-align:center"><small>${RIV[lvl][3]} · ${RIV[lvl][4]} · primeiro a 11</small><b>${K.name()} ${sc[0]} – ${sc[1]} ${nm()}</b></div></div><div class="k-tr"><div class="k-pill" id="hr" style="visibility:hidden"><small>Rally</small><b id="hrn">0</b></div></div>
 <div class="k-bc" style="flex-direction:column;align-items:center;gap:6px"><div id="pwb" style="display:${serveT>50?'block':'none'};position:relative;width:min(280px,64vw);height:16px;border-radius:9px;background:rgba(10,14,28,.7);border:2px solid rgba(255,255,255,.35);overflow:hidden"><i id="pw" style="position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#3dffa2,#7dff6a 60%,#ffd23f 85%,#ff8a3d)"></i><span style="position:absolute;left:85%;top:0;bottom:0;width:2px;background:#fff"></span><span style="position:absolute;left:96%;top:0;bottom:0;width:2px;background:#ff3d5a"></span><span style="position:absolute;left:12%;top:0;bottom:0;width:2px;background:rgba(255,255,255,.5)"></span></div><div class="k-hint">${hint()}</div></div>`);sbDraw();}
function sbDraw(){const c=sbC.getContext('2d');c.fillStyle='#10131c';c.fillRect(0,0,256,128);c.strokeStyle='#ffd23f';c.lineWidth=4;c.strokeRect(2,2,252,124);c.font='700 22px system-ui';c.fillStyle='#fff';c.textAlign='left';c.textBaseline='middle';c.fillText(K.name().slice(0,11),16,38);c.fillText(RIV[lvl][0].slice(0,11),16,92);
 c.font='900 44px system-ui';c.textAlign='right';c.fillStyle='#ff6b6b';c.fillText(sc[0],240,40);c.fillStyle='#4fb0ff';c.fillText(sc[1],240,94);c.fillStyle='#ffd23f';c.beginPath();c.arc(172,server===0?38:92,7,0,7);c.fill();sbT.needsUpdate=true;}
// trajectória: parábola até ao alvo em T segundos; se fosse bater na fita, levanta-a um pouco
function hitTo(from,tx,tz,T,bullet,noFix){for(let k=0;k<10;k++){const dx=tx-b.x,dz=tz-b.z;b.vx=dx/T;b.vz=dz/T;b.vy=(.5*G*T*T-(b.y-.3))/T;if(noFix||Math.sign(b.z)===Math.sign(tz)||!b.vz)break;const tc=-b.z/b.vz;if(tc<=0||tc>T)break;const yc=b.y+b.vy*tc-.5*G*tc*tc;if(yc>NH+.22)break;T*=1.15;}
 fast=bullet?T+.15:0;last=from;}
function predict(hy=1.3){let x=b.x,y=b.y,z=b.z,vx=b.vx,vy=b.vy,vz=b.vz;for(let i=0;i<300;i++){vy-=G*.016;x+=vx*.016;y+=vy*.016;z+=vz*.016;if(y<hy&&vy<0)return {x,z};}return {x,z};}
function doServe(p){const ax=K.axis();let tx=K.clamp(ax.x*(CW-1)+K.rand(-.8,.8),-CW+.6,CW-.6);serveT=0;chg=-1;const pw=K.$('pwb');if(pw)pw.style.display='none';me.act='serve';me.actT=.45;
 if(p<.12){hitTo(0,tx,-.9,.5,false,true);K.toast('Serviço fraco… foi à rede');}
 else if(p<.85){const tz=-(2.6+p*4.6);hitTo(0,tx,tz,K.clamp(Math.abs(tz-b.z)/9,.95,1.6));}
 else{const perf=p>.955;me.vy=4.2;b.y=3.05;let tz=-K.rand(5.2,7.3);if(!perf&&Math.random()<.18)tz=-(CL+1);if(perf){tx=Math.sign(tx||K.rand(-1,1))*(CW-.7);tz=-(CL-.7);}hitTo(0,tx,tz,K.clamp(Math.abs(tz-b.z)/(perf?20:16),.5,.95),true);K.flash(perf?'SERVIÇO PERFEITO!':'Serviço em salto!','',650,'#ffd23f');}
 K.tone(260,.1,'triangle',.35,120);K.noise(.05,.2,900);hud();}
function aiServe(){const L=RIV[lvl][1],r=Math.random();op.act='serve';op.actT=.45;let tx=K.rand(-CW+.8,CW-.8);
 if(r<(1-L)*.12)hitTo(1,tx,.9,.5,false,true);
 else if(r<(1-L)*.12+L*.35){op.vy=4.2;b.y=3.05;let tz=K.rand(5.2,7.3);if(Math.random()<.12)tz=CL+1;hitTo(1,tx,tz,K.clamp(Math.abs(tz-b.z)/16,.5,.95),true);}
 else{const tz=K.rand(3,7);hitTo(1,tx,tz,K.clamp(Math.abs(tz-b.z)/9,.95,1.6));}K.tone(260,.1,'triangle',.35,120);K.noise(.05,.2,900);}
function startDive(P,dx,dz){const l=Math.hypot(dx,dz)||1;P.ddx=dx/l;P.ddz=dz/l;P.dive=DIVE;const sp=K.clamp(l/DIVE,3,8);P.dvx=P.ddx*sp;P.dvz=P.ddz*sp;K.noise(.25,.12,500);}
function contact(who){const P=who?op:me;if(cool[who]>0)return;const diving=P.dive>0;if(who===0&&!(me.swing>0)&&!diving)return;
 const cx=P.x+(diving?P.ddx*.9:0),cz=P.z+(diving?P.ddz*.9:0),reach=diving?1.6:(who===0?1.6:1.1),top=P.y+2.1;
 if(Math.hypot(b.x-cx,b.z-cz)>=reach||b.y>=top+.7||b.y<=(diving?.1:.35))return;if(who===0&&b.z<-.6||who===1&&b.z>.6)return;
 cool[who]=.35;if(who===0)me.swing=0;else me.tried=false;if(who===0)op.tried=false;
 const blockable=last===1-who&&P.y>.5&&Math.abs(P.z)<1.8&&lastType==='spike';
 if(last===who&&!blockable){touches++;if(touches>3){K.toast('Quatro toques: falta!');point(1-who,false);return;}}else touches=1;
 rallyN++;const dir=who===0?-1:1,L=who?RIV[lvl][1]:1,ax=K.axis();let type;
 if(diving)type='dig';else if(blockable)type='block';else if(P.y>.6&&Math.abs(P.z)<2.6)type='spike';else if(who===0?me.wantSet:(touches===1&&Math.abs(op.z)>1.4&&Math.random()<L*.6))type='set';else type='bump';
 if(touches>=3&&(type==='set'||type==='dig'))type='bump';
 const away=who===0?(op.x>0?-1:1):(me.x>0?-1:1),aim=(spread)=>who===0?K.clamp(b.x+ax.x*3.2+K.rand(-spread,spread),-CW+.5,CW-.5):K.clamp(away*K.rand(1,CW-.6)*L+K.rand(-1.5,1.5)*(1-L),-CW+.5,CW-.5);
 if(type==='dig'){hitTo(who,K.clamp(b.x*.5,-CW+1,CW-1),-dir*2.2,1.35);if(who===0)st.digs++;K.burst(new THREE.Vector3(b.x,.15,b.z),0xead7a0,14,3,2.5,.7);K.toast(who===0?'Mergulho! Bola no ar':'Que defesa '+de()+'!');if(who)op.plan=Math.random()<L?'spike':'';}
 else if(type==='set'){hitTo(who,K.clamp((who?op.x:me.x)*.8+K.rand(-.3,.3),-CW+.8,CW-.8),-dir*1.5,1.5);if(who)op.plan='spike';}
 else if(type==='block'){const tx=K.clamp(b.x+K.rand(-1.5,1.5),-CW+.5,CW-.5),tz=dir*K.rand(1.2,3.4);hitTo(who,tx,tz,K.clamp(Math.hypot(tx-b.x,tz-b.z)/16,.25,.5),true);touches=1;if(who===0){st.blocks++;K.flash('BLOCO!','',600,'#4fd0ff');}else K.flash('Bloco '+de(),'',600,'#ff6b6b');K.tone(150,.12,'square',.3,70);K.shake=.25;}
 else if(type==='spike'){const bul=who===0||Math.random()<.3+L*.45;const tx=aim(.8),tz=dir*K.rand(3.5,6.6),d=Math.hypot(tx-b.x,tz-b.z);hitTo(who,tx,tz,bul?K.clamp(d/30,.16,.42):K.clamp(d/11,.6,1.9),bul);
  if(who===0){st.spikes++;K.flash('CORTE-BALA!','',500,'#ffd23f');K.shake=.18;if(Math.abs(op.z)<2.2&&op.y<=0&&Math.random()<RIV[lvl][1]*.55)op.vy=4.4;}else if(Math.abs(me.z)<2&&bul)K.shake=.12;K.tone(1400,.12,'sawtooth',.25,180);}
 else{const tx=aim(1),tz=dir*K.rand(3,6.8+(1-L)*2.4),d=Math.hypot(tx-b.x,tz-b.z);hitTo(who,tx,tz,K.clamp(d/6,.6,1.9));}
 P.act=type==='dig'?'':type;P.actT=.4;if(who===0)me.wantSet=false;else if(type!=='set'&&type!=='dig')op.plan='';lastType=type;
 K.tone(type==='spike'||type==='block'?200:340,.09,'triangle',.35,120);
 const hr=K.$('hr');if(hr){hr.style.visibility=rallyN>=3?'visible':'hidden';K.$('hrn').textContent=rallyN;}if(rallyN>0&&rallyN%10===0)K.toast('Rally de '+rallyN+' toques!');}
function point(w,inBall){if(pointT>0||state!=='play')return;sc[w]++;const ace=w===server&&rallyN===0&&inBall;if(ace&&w===0)st.aces++;st.best=Math.max(st.best,rallyN);
 K.flash(ace?(w===0?'ÁS!':'Ás '+de()):(w===0?'Ponto!':'Ponto '+de()),sc[0]+' – '+sc[1],1000,w===0?'#3dffa2':'#ff6b6b');w===0?K.sfx.good():K.sfx.bad();K.sfx.whistle();K.sfx.cheer(w===0?1:.4);crowdEx=2.2;crowdSide=w;refArm=1.2*(w===0?1:-1);
 if(sc[w]>=11&&sc[w]-sc[1-w]>=2){state='over';winner=w;overT=1.6;hud();return;}
 pointT=1.4;nextSrv=w;hud();}
function end(win){state='end';K.play(false);if(win){S.data.wins[lvl]++;K.sfx.win();K.confetti(new THREE.Vector3(me.x,2,me.z));if(lvl===2)K.unlock('vp-ines','Vólei · Ganhaste à Inês');if(lvl===3)K.unlock('vp-ze','Vólei · Derrubaste o Zé Muralha');}S.data.aces+=st.aces;S.data.best=Math.max(S.data.best||0,st.best);S.save();
 K.screen(`<div class="k-title">${win?'<em>Ganhaste!</em>':'Perdeste'}</div><div class="k-lead">${K.name()} ${sc[0]} – ${sc[1]} ${nm()} · ${RIV[lvl][3]}</div><table class="k-tab"><tr><td>Ases</td><td>${st.aces}</td></tr><tr><td>Cortes-bala</td><td>${st.spikes}</td></tr><tr><td>Blocos</td><td>${st.blocks}</td></tr><tr><td>Mergulhos com bola</td><td>${st.digs}</td></tr><tr><td>Maior rally</td><td>${st.best} toques</td></tr></table>
 <button class="k-go" data-a="r">Desforra</button>${win&&lvl<3?'<button class="k-alt" data-a="n">Próxima praia</button>':''}<button class="k-alt" data-a="m">Menu</button>`,{r:()=>start(lvl),n:()=>start(lvl+1),m:menu});}
function menu(){state='menu';K.play(false);if(!themeG)theme(lvl);const lock=i=>i===3&&!S.data.wins[2];
 K.screen(`<div class="k-title">Vólei de <em>Praia</em></div><div class="k-lead">Um contra um em quatro praias, com rede e campo de medida oficial. Serve com força, levanta a bola para ti, salta junto à rede para o corte-bala, bloqueia e mergulha para salvar as bolas difíceis.</div><div class="k-row">${RIV.map((r,i)=>`<button class="k-chip" data-a="go" data-v="${i}" ${lock(i)?'disabled style="opacity:.5"':''}>vs ${r[0]}<small>${r[3]} · ${'★'.repeat(i+1)} · ${lock(i)?'🔒 ganha à Inês':S.data.wins[i]+' vitórias'}</small></button>`).join('')}</div><table class="k-tab"><tr><td>Ases no total</td><td>${S.data.aces||0}</td></tr><tr><td>Maior rally</td><td>${S.data.best||0} toques</td></tr></table>${K.keysHelp([['W A S D','correr'],['ESPAÇO','servir (mantém) / bater / saltar e cortar'],['E','levantar para ti'],['SHIFT','mergulho'],['P','pausa']])}`,{go:v=>start(+v)});}
K.onQuit=menu;K.useStick=true;
function moveP(P,dt,minZ,maxZ){if(P.dive>0){P.x+=P.dvx*dt;P.z+=P.dvz*dt;P.dvx*=Math.pow(.25,dt);P.dvz*=Math.pow(.25,dt);P.dive-=dt;if(P.dive<=0){P.rec=REC;K.burst(new THREE.Vector3(P.x+P.ddx*1.2,.1,P.z+P.ddz*1.2),0xead7a0,10,2.5,1.8,.6);}}else if(P.rec>0)P.rec-=dt;
 P.x=K.clamp(P.x,-CW-1.8,CW+1.8);P.z=K.clamp(P.z,minZ,maxZ);P.vy-=G*1.1*dt;P.y=Math.max(0,P.y+P.vy*dt);if(P.y<=0)P.vy=Math.max(0,P.vy);P.actT-=dt;}
function update(dt){
 // mar, espuma, gaivotas, público e cenário
 seaT.offset.y=(seaT.offset.y+dt*.015)%1;foam.forEach((f,k)=>{const ph=K.time*.5+k*1.3;f.position.z=-30-k*7+Math.sin(ph)*2.2;f.material.opacity=.25+.45*(.5+.5*Math.cos(ph));});
 for(const q of birds){q.a+=dt*q.sp;q.g.position.set(Math.cos(q.a)*q.r,q.y+Math.sin(q.a*3)*.6,q.cz+Math.sin(q.a)*q.r*.4);q.g.rotation.y=-q.a;q.g.children.forEach((w,i)=>w.rotation.z=(i?1:-1)*(.2+Math.sin(K.time*8+q.a)*.35));}
 crowdEx-=dt;for(const c of crowd){const P=c.p.userData.P,on=crowdEx>0&&c.fan===crowdSide;c.p.position.y=c.base+(on?Math.abs(Math.sin(K.time*9+c.ph))*.3:0);const a=on?-2.8+Math.sin(K.time*12+c.ph)*.35:-.25+Math.sin(K.time*1.3+c.ph)*.06;P.armL.rotation.x=a;P.armR.rotation.x=on?-2.8+Math.cos(K.time*12+c.ph)*.35:-.25;}
 if(refArm){const s=Math.sign(refArm);refArm=s*Math.max(0,Math.abs(refArm)-dt);const P=ref.userData.P;P.armL.rotation.set(0,0,0);P.armR.rotation.set(0,0,0);if(Math.abs(refArm)>0){(s>0?P.armL:P.armR).rotation.x=-1.6;}}
 if(wave){const ph=K.time*.35;wave.scale.y=.35+.65*(.5+.5*Math.sin(ph));wave.position.z=-112+Math.sin(ph)*6;if(surfer){surfer.position.set(-45+Math.sin(K.time*.3)*70,1+wave.scale.y*7,wave.position.z+1.5-wave.scale.y*2);surfer.rotation.set(-.35,Math.cos(K.time*.3)>0?-1.3:1.3,Math.sin(K.time*1.2)*.15);}}
 if(fire)fire.children.forEach((f,i)=>{if(i>=5&&i<8)f.scale.set(1,.8+Math.random()*.5,1);});
 if(state==='menu'||state==='end'){const t=K.time*.15;cam.position.set(Math.sin(t)*16,7,Math.cos(t)*16);cam.lookAt(0,1,0);place(0);return;}
 {const asp=innerWidth/innerHeight,back=asp<1.6?(1.6-asp)*10:0;cam.position.x=K.damp(cam.position.x,me.x*.4,4,dt);cam.position.y=K.damp(cam.position.y,6.2+back*.35,3,dt);cam.position.z=K.damp(cam.position.z,CL+7.5+back,3,dt);cam.lookAt(me.x*.25,1.2,-1.5);}
 if(state==='over'){overT-=dt;ballFly(dt);place(dt);if(overT<=0)end(winner===0);return;}
 if(state!=='play'){place(dt);return;}
 cool[0]-=dt;cool[1]-=dt;me.swing-=dt;if(fast>0){fast-=dt;K.burst(new THREE.Vector3(b.x,b.y,b.z),0xffd23f,2,.4,.3,.25);}
 if(pointT>0){pointT-=dt;if(pointT<=0){serve(nextSrv);hud();}}
 const ax=K.axis(),R=RIV[lvl];
 // o meu serviço: mantém para carregar, larga para servir
 if(serveT>50){if(K.down('Space')){if(chg<0)chg=0;chg+=dt;const pw=K.$('pw');if(pw)pw.style.width=(pp(chg)*100)+'%';}else if(chg>=0){doServe(pp(chg));}
  if(serveT>50){me.x=K.clamp(me.x+ax.x*4*dt,-CW+.4,CW-.4);holdBall();moveP(me,dt,.6,CL+2);moveP(op,dt,-CL-2,-.6);place(dt);return;}}
 // comandos do jogo
 if(pointT<=0){if(K.hit('Space')){me.swing=.45;me.wantSet=false;if(me.y<=0&&me.dive<=0&&me.rec<=0){me.vy=Math.abs(me.z)<2.6?4.6:2.2;}me.act=Math.abs(me.z)<2.6?'spike':'bump';me.actT=.3;}
  if(K.hit('KeyE')){me.swing=.45;me.wantSet=true;me.act='set';me.actT=.3;}
  if(K.hit('ShiftLeft','ShiftRight','KeyQ')&&me.dive<=0&&me.rec<=0&&me.y<=0){let dx=ax.x,dz=-ax.y;if(Math.hypot(dx,dz)<.2){const q=predict(.3);dx=q.x-me.x;dz=q.z-me.z;}startDive(me,dx,dz);me.swing=0;}}
 // eu: correr (com uma ajuda a chegar à bola)
 if(me.dive<=0&&me.rec<=0){const sp=6.2;let mx=ax.x*sp*dt,mz=-ax.y*sp*dt;if(serveT<=0&&(b.vz>0||last===0&&b.z>0)&&pointT<=0){const q=predict(),ddx=q.x-me.x,ddz=q.z+.2-me.z,dd=Math.hypot(ddx,ddz);if(dd<3.2&&dd>.05){mx+=ddx/dd*Math.min(dd,4.5*dt);mz+=ddz/dd*Math.min(dd,4.5*dt);}}me.x+=mx;me.z+=mz;me.mv=Math.hypot(mx,mz)/dt/6.2;}else me.mv=0;
 moveP(me,dt,.6,CL+2);
 // adversário
 let tx=0,tz=-4.5;if(b.vz<0||(b.z<0&&serveT<=0)){const pr=predict();tx=pr.x;tz=Math.min(-.7,pr.z-.3);}else if(last===0&&lastType==='set'&&R[1]>.7&&b.z>0){tx=K.clamp(b.x,-CW+.5,CW-.5);tz=-1.3;}
 if(serveT>0&&serveT<50){tx=op.x;tz=op.z;}
 if(op.dive<=0&&op.rec<=0){const dx=tx-op.x,dz=tz-op.z,d=Math.hypot(dx,dz),s=Math.min(d,R[2]*dt);if(d>.01){op.x+=dx/d*s;op.z+=dz/d*s;}op.mv=s/dt/R[2];}else op.mv=0;
 if(pointT<=0&&serveT<=0){
  if(op.y<=0&&b.z<0&&b.vy<0&&Math.abs(op.z)<2.8&&b.y>2.4&&b.y<3.8&&Math.hypot(b.x-op.x,b.z-op.z)<1.6&&(op.plan==='spike'||last===0&&Math.random()<R[1]*.08)){op.vy=4.6;op.plan='';}
  if(op.dive<=0&&op.rec<=0&&op.y<=0&&!op.tried&&b.z<0&&b.vy<0&&b.y<1.8&&last!==1){const q=predict(.3),d=Math.hypot(q.x-op.x,q.z-op.z);if(d>1.05&&d<3.3){op.tried=true;if(Math.random()<R[1]*.75)startDive(op,q.x-op.x,q.z-op.z);}}}
 moveP(op,dt,-CL-2,-.6);
 if(serveT>0&&serveT<50){serveT-=dt;holdBall();if(serveT<=0)aiServe();place(dt);return;}
 ballFly(dt);place(dt);}
function ballFly(dt){if(pointT>0||state==='over'){b.vy-=G*dt;b.x+=b.vx*dt;b.z+=b.vz*dt;b.y=Math.max(BR,b.y+b.vy*dt);if(b.y<=BR){b.vy=Math.abs(b.vy)>1.5?-b.vy*.3:0;b.vx*=.85;b.vz*=.85;}return;}
 const steps=3,h=dt/steps;for(let i=0;i<steps;i++){b.vy-=G*h;const pz=b.z;b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;
  if(Math.sign(pz)!==Math.sign(b.z)&&b.y<NH+BR&&b.y>NH-1.05&&Math.abs(b.x)<CW+.4){b.z=pz;b.vz=-Math.sign(b.vz||1)*1.2;b.vx*=.5;b.vy=Math.min(b.vy,0);cool[0]=cool[1]=.8;K.noise(.06,.15,600);}
  contact(0);contact(1);if(state!=='play'||pointT>0)return;
  if(b.y<=BR){b.y=BR;const inX=Math.abs(b.x)<=CW+.05,inZ=Math.abs(b.z)<=CL+.05;let w;if(inX&&inZ)w=b.z>0?1:0;else w=last===0?1:last===1?0:(b.z>0?1:0);K.burst(new THREE.Vector3(b.x,.1,b.z),0xead7a0,12,2,2,.7);if(!(inX&&inZ))K.toast('Fora!');point(w,inX&&inZ);b.vy=2;break;}}}
function anim(M,P,yaw,dt){M.position.set(P.x,P.y,P.z);M.rotation.y=yaw;const Q=M.userData.P;
 let tip=0;if(P.dive>0)tip=1.3*Math.min(1,(DIVE-P.dive)/.15);else if(P.rec>0)tip=1.3*(P.rec/REC);
 if(tip){const lx=P.ddx*Math.cos(yaw)-P.ddz*Math.sin(yaw),lz=P.ddx*Math.sin(yaw)+P.ddz*Math.cos(yaw);M.rotation.x=tip*lz;M.rotation.z=-tip*lx;}else{M.rotation.x=0;M.rotation.z=0;}
 if(state==='play'&&P.mv>.05&&P.y<=0&&!tip)K.walk(M,K.time*11,Math.min(1,P.mv));else K.pose(M,{});
 if(P.y>.05){Q.legL.rotation.x=-.6;Q.legR.rotation.x=.25;}
 if(P.actT>0){const a=P.act,k=P.actT;if(a==='bump'){Q.armL.rotation.set(-1.15,0,.3);Q.armR.rotation.set(-1.15,0,-.3);}else if(a==='set'){Q.armL.rotation.set(-2.8,0,.3);Q.armR.rotation.set(-2.8,0,-.3);}
  else if(a==='spike'||a==='serve'){const f=1-k/.45;Q.armR.rotation.set(-3.1+f*2.4,0,0);Q.armL.rotation.set(-2.2+f*1.2,0,0);}else if(a==='block'){Q.armL.rotation.set(-3.05,0,.15);Q.armR.rotation.set(-3.05,0,-.15);}}
 else if(P.y>.3){Q.armR.rotation.set(-3.0,0,0);Q.armL.rotation.set(-2.5,0,0);}
 if(tip){Q.armL.rotation.set(-2.9,0,.2);Q.armR.rotation.set(-2.9,0,-.2);Q.legL.rotation.x=.25;Q.legR.rotation.x=-.2;}}
function place(dt){anim(meM,me,Math.PI,dt);if(opM)anim(opM,op,0,dt);
 if(state==='play'&&serveT>50){meM.userData.P.armL.rotation.set(-1.3,0,0);}
 {const inc=state==='play'&&serveT<=0&&pointT<=0&&(b.vz>0||last===0&&b.z>0);let q=null;if(inc){q=predict();if(q.z<0)q=null;}mark.visible=!!q;if(q){mark.position.set(q.x,.05,q.z);mark.scale.setScalar(1+Math.sin(K.time*10)*.08);}}
 ballM.position.set(b.x,b.y,b.z);ballM.rotation.x+=(b.vz||0)*.02;ballM.rotation.z-=(b.vx||0)*.02;shadow.position.set(b.x,.04,b.z);shadow.scale.setScalar(1+b.y*.12);shadow.material.opacity=Math.max(.08,.3-b.y*.03);}
K._dbg=()=>({state,sc:[...sc],serveT:+serveT.toFixed(1),chg:+chg.toFixed(2),last,touches,rallyN,lastType,vy:+b.vy.toFixed(1),b:[+b.x.toFixed(1),+b.y.toFixed(1),+b.z.toFixed(1)],me:[+me.x.toFixed(1),+me.z.toFixed(1),+me.y.toFixed(1)],op:[+op.x.toFixed(1),+op.z.toFixed(1)],st:{...st}});
K._pt=w=>point(w,true);K._serve=p=>{if(state==='play'&&serveT>50)doServe(p);};K._sc=(a,c)=>{sc=[a,c];hud();};K._lvl=l=>{S.data.wins[2]=Math.max(1,S.data.wins[2]);start(l);};
// online: o teu boneco aparece aos amigos da sala
K.me=()=>state==='play'?meM:null;theme(0);K.loop(update);menu();
})();
