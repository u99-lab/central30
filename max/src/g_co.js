// TITLE: Comboio do Oeste
// Conduz o regional: acelera, respeita os limites de velocidade e pára com a porta certa no cais.
(()=>{'use strict';
const S=K.store('co',{best:[0,0,0]});
document.documentElement.style.setProperty('--kc','#35d07f');
K.init({sky:0x9fd0f5,fog:[120,520],fov:62,shadow:60,hemi:.7,sunI:1.05,sunPos:[40,80,20]});
const scene=K.scene,cam=K.camera;
const LINES=[{n:'Linha do Oeste',st:['Caldas da Rainha','Óbidos','Bombarral','Torres Vedras'],gap:900},{n:'Linha do Norte',st:['Coimbra-B','Souselas','Pampilhosa','Mealhada','Aveiro'],gap:1100},{n:'Linha do Algarve',st:['Lagos','Portimão','Tunes','Loulé','Faro','Olhão'],gap:1300}];
// via: x(z) com curvas suaves
const curveX=z=>Math.sin(z*.0021)*38+Math.sin(z*.0007)*70;
let L=0,total=0,stations=[],limits=[],built=[];
// céu de cada linha: manhã no Oeste, fim de tarde no Norte, meio-dia no Algarve
const SKIES=[{bg:0xbfe0f5,sun:0xfff1d0,si:1,hm:.72},{bg:0xf4b889,sun:0xffc48a,si:.95,hm:.62},{bg:0x8fd0ff,sun:0xffffff,si:1.15,hm:.76}];
// campos cultivados (mosaico que se repete sem costuras)
const fieldT=K.tex(512,512,(c,w,h)=>{const cols=['#5e8a3e','#6f9445','#b4a865','#8f8250','#4f7a36','#7d9c4f','#a39a62','#66883e','#58803a'];const n=4,cw=w/n;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const sub=Math.random()<.5?1:2;for(let k=0;k<sub;k++){const x=i*cw+(sub===2&&k?cw/2:0),y=j*cw,fw=sub===2?cw/2:cw,col=cols[Math.random()*cols.length|0];c.fillStyle=col;c.fillRect(x,y,fw,cw);
  c.strokeStyle='rgba(0,0,0,.08)';c.lineWidth=1;const hor=Math.random()<.5;for(let t=3;t<(hor?cw:fw);t+=4){c.beginPath();if(hor){c.moveTo(x,y+t);c.lineTo(x+fw,y+t);}else{c.moveTo(x+t,y);c.lineTo(x+t,y+cw);}c.stroke();}
  c.strokeStyle='#2f5222';c.lineWidth=4;c.strokeRect(x+1,y+1,fw-2,cw-2);}}},[10,10]);
const stripeT=K.tex(64,16,(c,w,h)=>{for(let i=0;i<4;i++){c.fillStyle=i%2?'#ffffff':'#d62828';c.fillRect(i*16,0,16,h);}});
const apiteT=K.tex(128,128,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.strokeStyle='#111';c.lineWidth=8;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#111';c.font='900 34px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('APITE',64,66);});
let crossings=[],signals=[],comfort=100,pen=0,lastV=0,bellT=0;
function buildExtras(g){const k=SKIES[L];scene.background.setHex(k.bg);scene.fog.color.setHex(k.bg);K.sun.color.setHex(k.sun);K.sun.intensity=k.si;K.hemi.intensity=k.hm;
 // colinas ao longe
 for(let i=0;i<16;i++){const zz=K.rand(-100,total+200),s=Math.random()<.5?-1:1,R=K.rand(60,140);const m=K.sph(R,[0x5a7a3a,0x6a8a45,0x4f6e32][i%3],curveX(zz)+s*K.rand(260,520),-R*.62,zz,g,14);m.scale.y=.4;m.castShadow=false;}
 // vinhas no Oeste
 if(L===0)for(let v=0;v<14;v++){const zz=K.rand(150,total-150),s=Math.random()<.5?-1:1,x0=curveX(zz)+s*K.rand(14,40);for(let r=0;r<7;r++)K.box(14,.9,.5,0x3f6a2a,x0+s*r*2,.45,zz+K.rand(-.5,.5),g);}
 crossings=[];signals=[];
 for(let i=0;i<stations.length-1;i++){const a=stations[i].z,b=stations[i+1].z;
  // passagem de nível
  const zc=a+(b-a)*.32,xc=curveX(zc);K.box(400,.06,7,0x6a6d74,xc,.05,zc,g);for(const dz of [-3.4,3.4])K.box(400,.07,.15,0xf0f0f0,xc,.06,zc+dz,g);K.box(400,.07,.12,0xffd23f,xc,.065,zc,g);
  const arms=[],lamps=[];for(const s of [-1,1]){const px=xc+s*4.6,pz=zc+s*3.8;K.box(.18,2.6,.18,0xeeeeee,px,1.3,pz,g);const cr=new THREE.Group();cr.position.set(px,2.9,pz);g.add(cr);for(const r of [.7,-.7]){const bx=new THREE.Mesh(new THREE.BoxGeometry(1.1,.16,.04),new THREE.MeshLambertMaterial({map:stripeT}));bx.rotation.z=r;cr.add(bx);}
   for(const dz of [-.25,.25]){const l=new THREE.Mesh(new THREE.CircleGeometry(.14,14),new THREE.MeshBasicMaterial({color:0x401010}));l.position.set(px-s*.1,2.1,pz+dz);l.rotation.y=s>0?-Math.PI/2:Math.PI/2;g.add(l);lamps.push(l);}
   const pv=new THREE.Group();pv.position.set(px,1.05,pz);g.add(pv);const arm=new THREE.Mesh(new THREE.BoxGeometry(.22,.22,3.8),new THREE.MeshLambertMaterial({map:stripeT}));arm.position.z=-s*1.8;pv.add(arm);pv.rotation.x=s*Math.PI/2*.95;arms.push({pv,s});}
  for(const s of [-1,1])for(let k=0;k<2;k++){const cx=xc+s*(9+k*6),car=new THREE.Group();car.position.set(cx,0,zc+s*1.7);car.rotation.y=s>0?-Math.PI/2:Math.PI/2;g.add(car);const col=K.pick([0xe8452c,0x2a8bff,0xf2f2f2,0x35d07f,0xffd23f,0x8a93ad]);K.box(1.7,.6,3.8,col,0,.55,0,car);K.box(1.5,.5,1.9,col,0,1.1,-.2,car);K.box(1.52,.36,1.7,0x2a3a4a,0,1.12,-.2,car);for(const [wx,wz] of [[-.8,1.2],[.8,1.2],[-.8,-1.2],[.8,-1.2]]){const w=K.cyl(.32,.32,.25,0x15171d,wx,.32,wz,car,10);w.rotation.z=1.57;}}
  const ap=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:apiteT}));const za=zc-300;ap.position.set(curveX(za)+2.4,2.6,za);ap.rotation.y=Math.PI;g.add(ap);K.box(.1,2.2,.1,0x555555,curveX(za)+2.4,1.1,za+.05,g);
  crossings.push({z:zc,arms,lamps,honked:false,done:false,ang:0});
  // sinal luminoso
  const zs=a+(b-a)*.62,xs=curveX(zs)-2.6;K.box(.22,5,.22,0x333333,xs,2.5,zs,g);K.box(.7,1.5,.4,0x111111,xs,5.4,zs,g);
  const rl=new THREE.Mesh(new THREE.CircleGeometry(.2,16),new THREE.MeshBasicMaterial({color:0x401010}));rl.position.set(xs,5.8,zs-.21);rl.rotation.y=Math.PI;g.add(rl);
  const gl=new THREE.Mesh(new THREE.CircleGeometry(.2,16),new THREE.MeshBasicMaterial({color:0x0a3a1a}));gl.position.set(xs,5.1,zs-.21);gl.rotation.y=Math.PI;g.add(gl);
  signals.push({z:zs,red:Math.random()<.65,near:0,stop:0,rl,gl,warned:false});}
 for(const s of signals){s.rl.material.color.setHex(s.red?0xff2020:0x401010);s.gl.material.color.setHex(s.red?0x0a3a1a:0x20ff70);}}
function horn(){K.tone(311,.75,'sawtooth',.11);K.tone(370,.75,'sawtooth',.09);if(state!=='play')return;for(const c of crossings){const d=c.z-z;if(!c.honked&&d>40&&d<330){c.honked=true;score+=20;K.toast('Apito antes da passagem de nível · +20');}}}
function clear(){built.forEach(o=>scene.remove(o));built=[];}
const add=o=>{built.push(o);return o;};
function buildLine(){clear();const ln=LINES[L];stations=ln.st.map((n,i)=>({n,z:i*ln.gap+120}));total=stations[stations.length-1].z+200;
 limits=[];for(let i=0;i<stations.length-1;i++){const a=stations[i].z,b=stations[i+1].z;limits.push({z:a+60,v:[90,140,100][L]});limits.push({z:a+(b-a)*.5,v:[70,120,80][L]});limits.push({z:b-260,v:60});}
 const g=add(new THREE.Group());scene.add(g);buildExtras(g);
 fieldT.repeat.set(16,(total+600)/125);const tg=new THREE.PlaneGeometry(2000,total+600);const grass=new THREE.Mesh(tg,new THREE.MeshLambertMaterial({map:fieldT}));grass.rotation.x=-Math.PI/2;grass.position.set(0,-.05,total/2);grass.receiveShadow=true;g.add(grass);
 const sl=new THREE.InstancedMesh(new THREE.BoxGeometry(2.6,.15,.3),new THREE.MeshLambertMaterial({color:0x5a4632}),Math.ceil(total/1.2));let i=0;const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),v=new THREE.Vector3(),sc=new THREE.Vector3(1,1,1);
 for(let z=-100;z<total+100&&i<sl.count;z+=1.2){const a=Math.atan(curveX(z+1)-curveX(z));q.setFromAxisAngle(new THREE.Vector3(0,1,0),a);v.set(curveX(z),.08,z);m4.compose(v,q,sc);sl.setMatrixAt(i++,m4);}sl.count=i;g.add(sl);
 for(const off of [-.72,.72]){const pts=[];for(let z=-100;z<total+100;z+=6)pts.push(new THREE.Vector3(curveX(z)+off,.22,z));const c=new THREE.CatmullRomCurve3(pts);g.add(new THREE.Mesh(new THREE.TubeGeometry(c,pts.length*2,.07,4,false),new THREE.MeshPhongMaterial({color:0x9aa0a8,shininess:80})));}
 const bal=[];for(let z=-100;z<total+100;z+=6)bal.push(new THREE.Vector3(curveX(z),0,z));
 for(let z=-100;z<total+100;z+=40){const x=curveX(z);K.box(4,.12,40,0x8b8478,x,.02,z,g);}
 // postes de catenária e árvores
 for(let z=0;z<total;z+=55){const x=curveX(z);K.box(.25,6.5,.25,0x777777,x+2.6,3.25,z,g);K.box(2.8,.15,.15,0x777777,x+1.3,6.3,z,g);}
 for(let k=0;k<total/14;k++){const z=K.rand(-50,total+50),s=Math.random()<.5?-1:1,x=curveX(z)+s*K.rand(9,140);const t=K.tree(Math.random()<.3?0x4f8a3a:0x3f7a2a);t.position.set(x,0,z);t.scale.setScalar(K.rand(.8,1.6));g.add(t);}
 for(let k=0;k<total/180;k++){const z=K.rand(0,total),s=Math.random()<.5?-1:1,x=curveX(z)+s*K.rand(25,90);K.box(K.rand(6,10),K.rand(4,7),K.rand(6,9),[0xf1ebe0,0xe9d8b8,0xffffff][k%3],x,2.5,z,g);}
 // estações
 for(const st of stations){const x=curveX(st.z);K.box(4,1,90,0xc9c2b6,x-4.2,.5,st.z,g);K.box(4.2,.15,90,0xeeeeee,x-4.1,1.05,st.z,g);K.box(.15,.02,90,0xffd23f,x-2.5,1.13,st.z,g);
  K.box(6,4,12,0xf3e3c6,x-9,2,st.z,g);K.box(6.6,.5,12.6,0xb5452c,x-9,4.25,st.z,g);
  const sg=K.tex(512,96,(c,w,h)=>{c.fillStyle='#163b78';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='700 46px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(st.n,w/2,h/2+2);});
  for(const dz of [-30,30]){const p=new THREE.Mesh(new THREE.PlaneGeometry(4,.75),new THREE.MeshBasicMaterial({map:sg,side:THREE.DoubleSide}));p.position.set(x-4.2,3,st.z+dz);p.rotation.y=Math.PI/2;g.add(p);K.box(.1,2.2,.1,0x333333,x-4.2,2,st.z+dz-1.6,g);K.box(.1,2.2,.1,0x333333,x-4.2,2,st.z+dz+1.6,g);}
  // marca de paragem
  K.box(.8,.02,.3,0xff3030,x-2.4,1.14,st.z,g);const mk=K.box(.2,1.6,.2,0xffffff,x-2.4,1.9,st.z,g);
  st.people=[];for(let k=0;k<8;k++){const p=K.person({shirt:[0xe8452c,0x2a8bff,0xffd23f,0x35d07f][k%4]});p.position.set(x-4.4+K.rand(-1,1),1.12,st.z+K.rand(-30,30));p.rotation.y=-Math.PI/2;g.add(p);st.people.push(p);}}
 // placas de velocidade
 for(const l of limits){const x=curveX(l.z);const tx=K.tex(128,128,(c,w,h)=>{c.fillStyle='#fff';c.beginPath();c.arc(64,64,60,0,7);c.fill();c.lineWidth=12;c.strokeStyle='#d62828';c.stroke();c.fillStyle='#111';c.font='900 52px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(l.v,64,68);});
  const p=new THREE.Mesh(new THREE.CircleGeometry(.6,24),new THREE.MeshBasicMaterial({map:tx}));p.position.set(x+2.3,3,l.z);p.rotation.y=Math.PI;g.add(p);K.box(.1,3,.1,0x555555,x+2.3,1.5,l.z+.05,g);}}
// comboio
const train=new THREE.Group();scene.add(train);
// carruagem: lateral com janelas, portas e faixa verde; frente com para-brisas, faróis e nariz amarelo
const sideT=K.tex(512,128,(c,w,h)=>{c.fillStyle='#f4f4f2';c.fillRect(0,0,w,h);c.fillStyle='#35a050';c.fillRect(0,86,w,14);c.fillStyle='#1f6a34';c.fillRect(0,100,w,4);c.fillStyle='#35a050';c.fillRect(0,14,w,6);
 for(let x=10;x<w-10;x+=36){if(Math.abs(x-120)<26||Math.abs(x-380)<26)continue;c.fillStyle='#1b2a3a';c.fillRect(x,30,28,40);c.fillStyle='rgba(255,255,255,.18)';c.fillRect(x+2,32,10,36);}
 for(const dx of [104,364]){c.fillStyle='#d8dcdf';c.fillRect(dx,24,34,94);c.fillStyle='#1b2a3a';c.fillRect(dx+4,30,11,44);c.fillRect(dx+19,30,11,44);c.strokeStyle='#8a9096';c.lineWidth=2;c.strokeRect(dx,24,34,94);c.fillStyle='#ffd23f';c.fillRect(dx+15,80,4,10);}
 c.fillStyle='#111';c.font='900 12px system-ui';c.fillText('REGIONAL',20,80);});
const bodyMat=[new THREE.MeshLambertMaterial({map:sideT}),new THREE.MeshLambertMaterial({map:sideT}),K.mat(0x9aa0a8),K.mat(0x333333),K.mat(0xf2f2f2),K.mat(0xf2f2f2)];
const carM=c=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(2.9,3.1,16),bodyMat);b.position.y=2.3;b.castShadow=true;b.receiveShadow=true;g.add(b);K.box(2.6,.3,15.6,0x8a9096,0,3.95,0,g);K.box(2.95,.35,15.9,0x2a2d33,0,.72,0,g);
 for(const z of [-5,5]){K.box(2.4,.7,2.8,0x222222,0,.55,z,g);for(const s of [-1,1])for(const dz of [-.8,.8]){const w=K.cyl(.42,.42,.18,0x3a3d44,s*.75,.45,z+dz,g,12);w.rotation.z=1.57;}}
 for(let i=0;i<3;i++)K.box(.8,.3,1.2,0x7a8088,0,4.2,-5+i*5,g);return g;};
const cabin=carM(0x35a050);train.add(cabin);
{K.box(2.9,1.5,1.2,0xffd23f,0,1.55,8.5,cabin);const ws=new THREE.Mesh(new THREE.BoxGeometry(2.7,1.3,.1),new THREE.MeshPhongMaterial({color:0x1b2a3a,shininess:100,specular:0x9ab0c4,transparent:true,opacity:.3,depthWrite:false}));ws.position.set(0,3.0,8.62);ws.rotation.x=-.25;cabin.add(ws);K.box(2.9,.5,.9,0xf4f4f2,0,3.9,8.35,cabin);for(const s of [-1,1])K.box(.12,1.4,.9,0xf4f4f2,s*1.39,3.0,8.35,cabin);
 for(const s of [-1,1]){const h=new THREE.Mesh(new THREE.CircleGeometry(.16,14),new THREE.MeshBasicMaterial({color:0xfffbe0}));h.position.set(s*.95,1.35,9.12);cabin.add(h);}
 const pg=new THREE.Group();pg.position.set(0,4.15,3);cabin.add(pg);const a1=K.box(.08,1.3,.08,0x333333,0,.55,0,pg);a1.rotation.x=.6;const a2=K.box(.08,1.2,.08,0x333333,0,1.25,.45,pg);a2.rotation.x=-.7;K.box(1.6,.06,.12,0x444444,0,1.7,0,pg);}
const c2=carM(0x35a050);c2.position.z=-16.6;train.add(c2);
let state='menu',z=0,v=0,thr=0,stIdx=0,score=0,fines=0,dwell=0,timer=0,doors=false,view=0,stopped=false,msg='';
const lim=zz=>{let c=[80,100,120][L];for(const l of limits)if(l.z<=zz)c=l.v;return c;};
function start(l){L=l;buildLine();z=stations[0].z;v=0;thr=0;stIdx=1;score=0;fines=0;comfort=100;pen=0;lastV=0;timer=0;dwell=0;doors=false;state='play';K.screen(null);K.play(true);hud();K.toast('Partida de '+stations[0].n+' para '+stations[stations.length-1].n);}
function hud(){const nx=stations[stIdx],dist=nx?Math.max(0,nx.z-z):0,kmh=v*3.6,lm=lim(z+10);
 K.hud(`<div class="k-tl"><div class="k-pill"><small>Velocidade</small><b style="color:${kmh>lm+2?'#ff6b6b':'#fff'}">${kmh.toFixed(0)} km/h</b></div><div class="k-pill"><small>Limite</small><b>${lm}</b></div></div><div class="k-tc"><div class="k-pill" style="text-align:center"><small>Próxima: ${nx?nx.n:'—'}</small><b>${dist>999?(dist/1000).toFixed(1)+' km':dist.toFixed(0)+' m'}</b></div></div><div class="k-tr"><div class="k-pill"><small>${K.name()} · pontos</small><b>${Math.round(score)}</b></div><div class="k-pill"><small>Conforto</small><b style="color:${comfort<60?'#ff6b6b':comfort<85?'#ffd23f':'#3dffa2'}">${Math.round(comfort)}%</b></div><div class="k-pill"><small>Manete</small><b>${thr>0?'Tração '+Math.round(thr*100)+'%':thr<0?'Travão '+Math.round(-thr*100)+'%':'Neutro'}</b></div></div><div class="k-bc" style="flex-direction:column">${sigTxt()}<div class="k-hint">${msg||(K.touch?'▲ acelerar · ▼ travar · Apito nas passagens de nível · pára na marca vermelha':'W / ↑ tração · S / ↓ travão · H apito · C câmara · pára na marca vermelha')}</div></div>`);}
function sigTxt(){const s=signals.find(q=>q.z>z-5&&q.z-z<900);const c=crossings.find(q=>q.z>z&&q.z-z<450);let o='';if(s)o+=`<div class="k-pill" style="display:inline-block;margin:2px"><small>Sinal a ${Math.max(0,s.z-z).toFixed(0)} m</small><b style="color:${s.red?'#ff4040':'#3dffa2'}">${s.red?'VERMELHO · pára antes':'VERDE · via livre'}</b></div>`;if(c)o+=`<div class="k-pill" style="display:inline-block;margin:2px"><small>Passagem de nível a ${(c.z-z).toFixed(0)} m</small><b style="color:${c.honked?'#3dffa2':'#ffd23f'}">${c.honked?'Apitaste ✓':'Apita!'}</b></div>`;return o?'<div>'+o+'</div>':'';}
function arrive(){const st=stations[stIdx],err=Math.abs(z-st.z);let pts=0,txt;
 if(err<=2){pts=300;txt='Paragem perfeita!';}else if(err<=8){pts=200;txt='Boa paragem';}else if(err<=20){pts=90;txt='Parou um pouco fora';}else{pts=20;txt='Parou longe da marca';}
 score+=pts;K.flash(txt,st.n+' · '+err.toFixed(1)+' m · +'+pts,1600,err<=8?'#3dffa2':'#ffd23f');K.sfx.good();doors=true;dwell=4;
 st.people.forEach((p,i)=>{p.userData.board=K.rand(.2,3);});}
function finish(){state='end';K.play(false);const cb=Math.round(comfort*3);const tot=Math.max(0,Math.round(score+cb-fines-pen));if(tot>S.data.best[L]){S.data.best[L]=tot;S.save();}if(fines===0&&tot>=(stations.length-1)*250)K.unlock('co-pro','Comboio · Linha perfeita');K.sfx.win();
 K.screen(`<div class="k-title"><em>Fim da linha</em></div><div class="k-lead">${LINES[L].n} · ${stations[stations.length-1].n}<br>Paragens e apitos: ${Math.round(score)} · conforto dos passageiros ${Math.round(comfort)}%: +${cb}<br>Excesso de velocidade: −${Math.round(fines)} · sinais e apitos em falta: −${Math.round(pen)}<br><b>Total ${tot}</b> (recorde ${S.data.best[L]})</div><button class="k-go" data-a="r">Repetir</button>${L<2?'<button class="k-alt" data-a="n">Próxima linha</button>':''}<button class="k-alt" data-a="m">Menu</button>`,{r:()=>start(L),n:()=>start(L+1),m:menu});}
function menu(){state='menu';K.play(false);if(!stations.length){L=0;buildLine();z=stations[0].z;}
 K.screen(`<div class="k-title">Comboio do <em>Oeste</em></div><div class="k-lead">És maquinista: respeita os limites e pára o comboio com a marca vermelha no cais.</div><div class="k-row">${LINES.map((l,i)=>`<button class="k-chip" data-a="go" data-v="${i}">${l.n}<small>${l.st.length} estações · recorde ${S.data.best[i]}</small></button>`).join('')}</div>${K.keysHelp([['W ↑','tração'],['S ↓','travão'],['H','apito'],['C','câmara'],['P','pausa']])}`,{go:v=>start(+v)});}
K.onQuit=menu;
K.pad([['KeyW','Tração ▲'],['KeyS','Travão ▼'],['KeyH','Apito'],['KeyC','Câmara']]);
let hudT=0;
function update(dt){
 if(state==='menu'){const t=K.time*.15;const zz=stations[0].z+Math.sin(t)*60;cam.position.set(curveX(zz)+18,9,zz-20);cam.lookAt(curveX(zz),2,zz+10);train.position.set(curveX(stations[0].z),0,stations[0].z);return;}
 if(K.hit('KeyC'))view=(view+1)%2;if(K.hit('KeyH'))horn();
 if(state==='play'){const ax=K.axis();timer+=dt;
  if(dwell>0){dwell-=dt;thr=Math.min(thr,0);v=0;const st=stations[stIdx];st.people.forEach(p=>{if(p.userData.board!=null){p.userData.board-=dt;if(p.userData.board<0){p.position.x+=dt*2.5;if(p.position.x>curveX(st.z)-1.5)p.visible=false;}else K.walk(p,K.time*8,.6);}});
   msg='Portas abertas · '+Math.ceil(dwell)+' s';if(dwell<=0){doors=false;msg='';stIdx++;if(stIdx>=stations.length){finish();return;}K.toast('Próxima estação: '+stations[stIdx].n);K.tone(660,.15,'sine',.2);setTimeout(()=>K.tone(520,.2,'sine',.2),180);}}
  else{thr=K.clamp(thr+(ax.y>0?1:ax.y<0?-1:0)*dt*.9,-1,1);if(!ax.y&&Math.abs(thr)<.04)thr=0;
   const acc=thr>0?thr*1.1*(1-v/45):thr*1.6;v=Math.max(0,v+(acc-.04-v*v*.00025)*dt);if(v===0&&thr<0)thr=Math.max(thr,-.3);
   {const ac=(v-lastV)/Math.max(dt,1e-3);if(ac<-1.05)comfort=Math.max(0,comfort-dt*30*(-ac-.75));lastV=v;}
   for(const s of signals){if(!s.red)continue;const d=s.z-z;if(d>0&&d<700){s.near+=dt;if(!s.warned){s.warned=true;K.toast('Sinal vermelho à frente: abranda e pára antes dele');K.tone(440,.15,'square',.08);}}if(d>0&&d<160&&v<.3){s.stop+=dt;}
    if(s.near>28||s.stop>2.5){s.red=false;s.rl.material.color.setHex(0x401010);s.gl.material.color.setHex(0x20ff70);K.toast('Sinal aberto: via livre');K.tone(880,.12,'sine',.12);}
    else if(z>s.z){s.red=false;pen+=250;K.flash('Passaste um sinal vermelho!','−250',1600,'#ff4040');K.sfx.bad();s.rl.material.color.setHex(0x401010);s.gl.material.color.setHex(0x20ff70);}}
   for(const c of crossings){if(!c.done&&z>c.z){c.done=true;if(!c.honked){pen+=30;K.toast('Esqueceste-te de apitar na passagem de nível · −30');}}}
   z+=v*dt;const kmh=v*3.6,lm=lim(z+10);if(kmh>lm+3){fines+=dt*(kmh-lm)*.6;msg='Acima do limite! Trava';}else if(msg.startsWith('Acima'))msg='';
   const st=stations[stIdx];if(st){if(v<.05&&Math.abs(z-st.z)<60&&thr<=0){v=0;arrive();}if(z>st.z+60){K.flash('Passaste a estação',st.n,1400,'#ff6b6b');K.sfx.bad();score-=100;stIdx++;if(stIdx>=stations.length){finish();return;}}}
   if(z>total-150){finish();return;}}
  if(v>1&&Math.random()<dt*v*.05)K.noise(.03,.04,300);}
 bellT-=dt;for(const c of crossings){const d=c.z-z,on=d<280&&d>-45;c.ang=K.damp(c.ang,on?1:0,2.2,dt);for(const A of c.arms)A.pv.rotation.x=A.s*Math.PI/2*.95*(1-c.ang);const bl=on&&Math.floor(K.time*3)%2;c.lamps.forEach((l,i)=>l.material.color.setHex(on&&((i%2)===bl)?0xff2a2a:0x401010));if(on&&Math.abs(d)<180&&bellT<=0){K.tone(1250,.07,'triangle',.05*(1-Math.abs(d)/180));bellT=.45;}}
 const x=curveX(z),a=Math.atan2(curveX(z+1)-x,1);train.position.set(x,.3,z);train.rotation.y=a;
 const x2=curveX(z-16.6);c2.position.set(((x2-x)+Math.sin(a)*16.6)*Math.cos(a),0,-16.6);c2.rotation.y=Math.atan2(curveX(z-15.6)-x2,1)-a;
 if(view===0){const bz=z-30;cam.position.set(curveX(bz)+7,6.5,bz);cam.lookAt(curveX(z+30),2,z+30);}
 else{cam.position.set(x+Math.sin(a)*8.2,3.4,z+Math.cos(a)*8.2);cam.lookAt(curveX(z+60),2.6,z+60);}
 hudT-=dt;if(hudT<=0&&state==='play'){hudT=.15;hud();}}
K._dbg=()=>({state,z:+z.toFixed(1),v:+(v*3.6).toFixed(1),stIdx,score:Math.round(score),fines:Math.round(fines),next:stations[stIdx]?+(stations[stIdx].z-z).toFixed(1):0});
// online: o teu boneco aparece aos amigos da sala
K.me=()=>state==='play'?train:null;K._z=(nz,nv)=>{z=nz;lastV=v=nv!=null?nv/3.6:v;};K._info=()=>({cross:crossings.map(c=>Math.round(c.z)),sig:signals.map(q=>[Math.round(q.z),q.red]),comfort:Math.round(comfort),pen});
K.loop(update);menu();
})();
