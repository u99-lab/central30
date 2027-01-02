import * as T from 'three';
import {h,bt} from './dom.js';

const clamp=T.MathUtils.clamp;
function panel(){
 const el=h('div',{style:{position:'fixed',inset:'0',pointerEvents:'none',zIndex:'60',touchAction:'none',color:'white'}});
 document.body.append(el);
 function row(side,edge){
  const r=h('div',{style:{position:'absolute',[side]:'max(14px, env(safe-area-inset-'+side+'))',[edge]:'16px',display:'flex',gap:'6px',alignItems:'center',pointerEvents:'auto',flexWrap:'wrap',maxWidth:'94vw',background:'#0a2132ed',padding:'8px',borderRadius:'16px'}});
  el.append(r);return r;
 }
 return {el,row};
}
function stick(row){
 const pad=row('bottom','left'),dot=h('div',{style:{width:'46px',height:'46px',borderRadius:'50%',background:'#ffcf56'}});
 Object.assign(pad.style,{width:'118px',height:'118px',borderRadius:'50%',justifyContent:'center',border:'2px solid #ffffff99',touchAction:'none'});
 pad.append(dot);
 let id=null;
 const v={x:0,y:0,clear(){id=null;v.x=v.y=0;dot.style.transform=''}};
 function move(e){
  if(e.pointerId!==id)return;
  const r=pad.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,d=Math.max(36,Math.hypot(x,y));
  v.x=x/d;v.y=y/d;dot.style.transform='translate('+36*v.x+'px,'+36*v.y+'px)';
 }
 pad.onpointerdown=e=>{if(id===null){id=e.pointerId;pad.setPointerCapture(id);move(e)}};
 pad.onpointermove=move;
 pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{if(id===e.pointerId)v.clear()};
 return v;
}

export function passengerHUD(app){
 const {el,row}=panel(),bar=row('bottom','right'),top=row('top','right'),label=h('strong'),pad=stick(row);
 const sub=app.ui.sb,home=sub.parentNode;
 sub.style.position='absolute';el.append(sub);
 const cam=id=>{pad.clear();app.cam(id)};
 top.append(label,bt('−',()=>app.action('slower')),bt('+',()=>app.action('faster')),bt('Pausa',()=>app.pause(),'y'));
 bar.style.maxWidth='calc(100vw - 168px)';
 const shades=bt('Fechar persianas',()=>{
   const cab=app.flight.cab;
   if(cab)cab.setAllShades(!cab.shades.some(v=>v.open));
 });
 bar.append(shades,bt('Janela',()=>cam('janela')),bt('Corredor',()=>cam('cabina')),bt('Asa',()=>cam('asaE')),bt('Exterior',()=>cam('persegue')));
 function reset(){pad.clear()}
 window.addEventListener('blur',reset);
 return {pad,update(){
  const s=app.flight.s;
  const cab=app.flight.cab;
  shades.hidden=!cab;
  if(cab){
    const t=cab.shades.some(v=>v.open)?'Fechar persianas':'Abrir persianas';
    if(shades.textContent!==t)shades.textContent=t;
  }
  el.hidden=s.paused||s.replay.on||s.state==='fim';
  el.firstChild.hidden=app.cams.id!=='cabina';
  if(el.hidden||el.firstChild.hidden)reset();
  label.textContent=app.cfg0.arr+' · '+s.eff+'×';
 },dispose(){sub.style.position='';home.append(sub);window.removeEventListener('blur',reset);el.remove()}};
}

// A zona pedonal usa o mesmo contexto WebGL do simulador.
export function terminal(app,cfg,arrival,done){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.04,140),renderer=app.world.stage.r;
 scene.background=new T.Color(0x9bd5f7);scene.fog=new T.Fog(0xc8e6ff,30,100);
 scene.add(new T.HemisphereLight(0xfffaff,0xb7c5d3,1.9));
 const sun=new T.DirectionalLight(0xffefcf,2);sun.position.set(-5,12,7);scene.add(sun);
 const navy=0x143050,teal=0x008987,gold=0xffb523,white=0xf5f9ff,steel=0x7d94a2;
 const cube=new T.BoxGeometry(),round=new T.SphereGeometry(.5,16,12),materials=new Map(),blocks=[],doors=[];
 function mesh(parent,x,y,z,w,b,d,color,shape=cube){
  if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color}));
  const m=new T.Mesh(shape,materials.get(color));m.scale.set(w,b,d);m.position.set(x,y,z);parent.add(m);return m;
 }
 const box=(...a)=>mesh(scene,...a);
 function sign(str,x,y,z,width,height,back=false){
  const canvas=document.createElement('canvas');canvas.width=768;canvas.height=144;
  const c=canvas.getContext('2d');c.fillStyle='#102842';c.fillRect(0,0,768,144);
  c.fillStyle='#ffcb46';c.fillRect(0,0,18,144);c.fillStyle='white';c.font='bold 69px sans-serif';c.textAlign='center';c.fillText(str,391,97,714);
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
  const m=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map:texture}));
  m.position.set(x,y,z);if(back)m.rotation.y=Math.PI;scene.add(m);
 }
 const airport=arrival?cfg.arr:cfg.dep;
 box(0,-.16,4,125,.3,110,0x82919b);
 box(0,-.06,9,24,.12,18,0xc3d1db);
 box(0,5.25,9,25,.4,20,navy);
 for(let i=-11;i<=11;i+=2)box(i,.006,9,.022,.008,18,steel);
 for(let z=1;z<18;z+=2){
  box(0,.006,z,24,.008,.024,steel);
  box(0,5,z,24,.12,.17,white);
  box(0,.022,z,.15,.014,1.25,gold);
 }
 const glass=new T.MeshStandardMaterial({color:0x58abcf,transparent:true,opacity:.32,depthWrite:false});
 for(const z of [0,18]){
  sign(z?airport+'   ↑   PARTIDAS':'A1   ↑   '+cfg.arr,0,3.8,z+.17,5.6,1);
  sign(z?'↑    SAÍDA':'↑    CHEGADAS',0,3.8,z-.17,5.6,1,true);
  for(const s of [-1,1]){
   box(s*6.8,2.5,z,10.4,5,.08,white).material=glass;
   for(let i=1.6;i<=12;i+=2)box(s*i,2.5,z,.12,5,.2,navy);
   const leaf=new T.Group();scene.add(leaf);leaf.position.set(.8*s,0,z);
   mesh(leaf,0,1.55,0,1.6,3.1,.07,white).material=glass;
   mesh(leaf,-s*.76,1.55,0,.08,3.1,.1,navy);mesh(leaf,0,1.2,0,1.6,.15,.1,gold);
   doors.push({leaf,s,z,open:0});
  }
  box(0,3.16,z,3.4,.15,.32,navy);
 }
 for(const s of [-1,1]){
  box(s*12,2.5,9,.2,5,18,white);
  for(const z of [4,8]){
   blocks.push([s*6,z,3.2,.62]);
   box(s*6,.26,z,6,.22,.46,steel);
   for(let i=-2.5;i<3;i++){
    box(s*6+i,.52,z,.94,.18,.9,navy);
    box(s*6+i,.98,z-.4,.94,.95,.16,teal);
   }
  }
  blocks.push([s*6,14,3.2,.8]);
  box(s*6,.62,14,6,1.24,1.35,teal);box(s*6,1.27,14,6.2,.1,1.5,white);
  for(const x of [-2,0,2])box(s*6+x,1.59,14,.72,.49,.09,navy);
  sign(s<0?'01   CHECK-IN':'02   BAGAGEM',s*6,2.9,14,4,.78);
  box(s*1.6,.6,-6.8,.12,1.2,13.6,steel);box(s*1.6,1.22,-6.8,.16,.09,13.6,gold);
 }
 box(0,-.09,-7,3.25,.18,14,0xb2c0c8);
 // Fuselagem com abertura real para atravessar a soleira.
 const wide=cfg.ac==='a330',length=wide?42:cfg.ac==='atr72'?18:28;
 for(const [x,w] of [[-2.5,3],[1+length/2,length]]){
  box(x,1.3,-14,w,3,.18,white);box(x,.36,-13.88,w,.24,.1,teal);
  for(let i=0;i<w-1;i+=1.2)box(x-w/2+.6+i,1.48,-13.87,.46,.66,.08,navy,round);
 }
 box(-4,1,-16.2,6,3.7,4.6,white,round);box(-5,1.63,-14.5,2,.52,.62,navy,round);
 box(length/2,1.24,-18.3,length+8,3.4,.22,white);
 box(length/2,2.88,-16.1,length+8,.25,4.5,white);
 box(length/2,-.11,-16,length+8,.22,4.4,navy);
 box(10,.14,-7,4,.22,14,white).rotation.y=-.32;
 box(8,.32,-8,2,2,4,teal,round);
 box(8,.32,-5.95,1.6,1.6,.16,navy,round);
 sign(cfg.ac.toUpperCase()+'    '+airport,4,2.31,-13.84,4,.67);
 sign('↑   '+cfg.arr,0,1.68,-18.15,3,.63);
 for(const side of [-1,1])for(let i=0;i<2;i++){
  box(side*1.55,.5,-15-i*1.2,.88,.25,.95,teal);
  box(side*1.95,1,-15-i*1.2,.18,1.46,.95,navy);
 }
 const person=new T.Group();scene.add(person);
 const skin=0xd99665,hair=0x352535,coat=0x1468bd;
 const part=(...a)=>mesh(person,...a);
 part(0,1.07,0,.56,.63,.36,coat);
 part(0,1.4,0,.6,.18,.43,0x104986,round);
 part(0,1.63,0,.48,.5,.46,skin,round);
 part(0,1.79,.02,.52,.3,.51,hair,round);
 part(0,1.69,.13,.48,.29,.26,hair,round);
 part(0,1.13,.23,.47,.54,.24,navy);
 part(0,1.04,.36,.38,.25,.08,gold);
 const limbs=[];
 for(const s of [-1,1]){
  part(.1*s,1.64,-.208,.043,.064,.03,navy,round);
  part(.2*s,1.16,-.18,.065,.46,.055,navy);
  const arm=new T.Group(),leg=new T.Group();person.add(arm,leg);
  arm.position.set(.36*s,1.32,0);leg.position.set(.15*s,.82,0);
  mesh(arm,0,-.26,0,.18,.58,.27,coat);mesh(arm,0,-.61,0,.17,.19,.19,skin,round);
  mesh(leg,0,-.35,0,.24,.7,.29,navy);mesh(leg,0,-.73,-.05,.26,.18,.42,white);
  limbs.push({arm,leg,s});
 }
 const shadow=box(0,.04,0,1,.02,.66,0x506075,round);
 const {el,row}=panel(),pad=stick(row),title=h('strong'),keys=new Set();
 const top=row('top','left'),controls=row('bottom','right');
 top.append(title);controls.append(bt('Menu',()=>end(false)));
 const abort=new AbortController(),on=(n,f)=>window.addEventListener(n,f,{signal:abort.signal});
 function clear(){keys.clear();pad.clear()}
 on('keydown',e=>keys.add(e.code));on('keyup',e=>keys.delete(e.code));on('blur',clear);on('pagehide',clear);
 const dir=arrival?-1:1;
 let x=0,z=arrival?-16:24,step=0,stopped=false;
 function end(ok){
  if(stopped)return;stopped=true;abort.abort();el.remove();
  const resources=new Set();
  scene.traverse(m=>{if(m.isMesh){resources.add(m.geometry);resources.add(m.material);if(m.material.map)resources.add(m.material.map)}});
  resources.forEach(r=>r.dispose());app.walk=null;done(ok);
 }
 function allowed(a,b){
  if(b>26||b< -17||Math.abs(a)>(b<.35?1.18:11.5))return false;
  if(b< -13.5&&Math.abs(a)>.68)return false;
  if(doors.some(d=>Math.abs(b-d.z)<.44&&Math.abs(a)+.32>1.6*d.open))return false;
  return !blocks.some(([u,v,w,h])=>Math.abs(a-u)<w+.32&&Math.abs(b-v)<h+.32);
 }
 const key=(a,b)=>Number(keys.has(a)||keys.has(b));
 return {clear,frame(dt){
  dt=Math.min(.08,dt);
  for(const d of doors){
   const near=Math.abs(z-d.z)<3.3&&Math.abs(x)<3;
   d.open=clamp(d.open+dt*(near?3:-2),0,1);d.leaf.position.x=d.s*(.8+1.6*d.open);
  }
  const dx=dir*(pad.x+key('KeyD','ArrowRight')-key('KeyA','ArrowLeft')),dz=dir*(pad.y+key('KeyS','ArrowDown')-key('KeyW','ArrowUp'));
  const k=dt*4.4/Math.max(1,Math.hypot(dx,dz)),a=x+k*dx,b=z+k*dz;
  const oldX=x,oldZ=z;
  if(allowed(a,z))x=a;if(allowed(x,b))z=b;
  const dist=Math.hypot(x-oldX,z-oldZ);step+=dist*3.1;
  if(dist>.001)person.rotation.y=Math.atan2(-dx,-dz);
  else if(!step)person.rotation.y=arrival?Math.PI:0;
  const swing=dist>.001?Math.sin(step)*.62:0;
  for(const {arm,leg,s} of limbs){arm.rotation.x=s*swing;leg.rotation.x=-s*swing}
  person.position.set(x,.04+Math.abs(swing)*.11,z);shadow.position.set(x,.04,z);
  title.textContent=airport+'   ·   '+(arrival?(z<0?'Segue até ao terminal':'Sai pelas portas de vidro'):z>18?'Entra no terminal  ·  Joystick ou WASD':z>0?'Porta A1   ↑   '+cfg.arr:'Entra no avião   ↑');
  if(arrival?z>21:z< -15.75)return end(true);
  camera.aspect=app.cv.clientWidth/app.cv.clientHeight;camera.updateProjectionMatrix();
  camera.position.set(x,arrival&&z< -8?2.12:2.9,z+dir*(arrival?Math.min(4.2,z+17.9):4.2));
  camera.lookAt(x,1.03,z-dir*1.2);
  app.world.stage.resize?.();renderer.info?.reset();
  const space=renderer.outputColorSpace;
  try{renderer.outputColorSpace=T.SRGBColorSpace;renderer.setRenderTarget(null);renderer.clear();renderer.render(scene,camera)}
  finally{renderer.outputColorSpace=space}
 }};
}
