import {concourse} from './concourse.js?v=431';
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
 scene.background=new T.Color(0x98c9ed);scene.fog=new T.Fog(0xc8e6ff,32,115);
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
 const hall=concourse({scene,mesh,box,round,sign,blocks,doors,airport,cfg,world:app.world,arrival});
 const sync=renderer.isWebGLRenderer?hall.batch():()=>{};
 let time=0,heading=arrival?Math.PI:0,motion=0,orbit=0,drag=null;
 const {el,row}=panel(),pad=stick(row),title=h('strong'),keys=new Set();
 const top=row('top','left'),controls=row('bottom','right');
 top.append(title);controls.append(bt('Menu',()=>end(false)));
 const abort=new AbortController(),on=(n,f)=>window.addEventListener(n,f,{signal:abort.signal});
 function clear(){keys.clear();pad.clear();drag=null}
 const listen=(name,fn)=>app.cv.addEventListener?.(name,fn,{signal:abort.signal});
 listen('pointerdown',e=>{if(!drag)drag={id:e.pointerId,x:e.clientX}});
 listen('pointermove',e=>{if(drag?.id===e.pointerId){
   orbit=clamp(orbit-(e.clientX-drag.x)*.006,-Math.PI,Math.PI);drag.x=e.clientX
 }});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])listen(type,e=>{if(drag?.id===e.pointerId)drag=null});
 on('keydown',e=>keys.add(e.code));on('keyup',e=>keys.delete(e.code));on('blur',clear);on('pagehide',clear);
 const dir=arrival?-1:1;
 let x=0,z=arrival?-16:24,step=0,stopped=false;
 function end(ok){
  if(stopped)return;stopped=true;abort.abort();el.remove();
  const resources=new Set();
  scene.traverse(m=>{if(m.isMesh){if(m.isInstancedMesh)m.dispose();resources.add(m.geometry);resources.add(m.material);if(m.material.map)resources.add(m.material.map)}});
  resources.forEach(r=>r.dispose());app.walk=null;done(ok);
 }
 function allowed(a,b){
  if(hall.collision(a,b))return false;
  if(b>26||b< -17||Math.abs(a)>(b<.35?1.18:11.5))return false;
  if(b< -13.5&&Math.abs(a)>.59)return false;
  if(doors.some(d=>Math.abs(b-d.z)<.44&&Math.abs(a)+.32>1.6*d.open))return false;
  return !blocks.some(([u,v,w,h])=>Math.abs(a-u)<w+.32&&Math.abs(b-v)<h+.32);
 }
 const key=(a,b)=>Number(keys.has(a)||keys.has(b));
 return {clear,frame(dt){
  dt=Math.min(.08,dt);time+=dt;
  for(const d of doors){
   const near=Math.abs(z-d.z)<3.3&&Math.abs(x)<3;
   d.open=clamp(d.open+dt*(near?3:-2),0,1);d.leaf.position.x=d.s*(.8+1.6*d.open);
  }
  const dx=dir*(pad.x+key('KeyD','ArrowRight')-key('KeyA','ArrowLeft')),dz=dir*(pad.y+key('KeyS','ArrowDown')-key('KeyW','ArrowUp'));
  const k=dt*3.25/Math.max(1,Math.hypot(dx,dz)),a=x+k*dx,b=z+k*dz;
  const oldX=x,oldZ=z;
  if(allowed(a,z))x=a;if(allowed(x,b))z=b;
  const dist=Math.hypot(x-oldX,z-oldZ);step+=dist*4.35;
  motion+=((dist>.0001?1:0)-motion)*Math.min(1,dt*13);
  if(dist>.0001){
   const turn=Math.atan2(oldX-x,oldZ-z)-heading;
   heading+=Math.atan2(Math.sin(turn),Math.cos(turn))*Math.min(1,dt*15);
   if(!drag)orbit*=Math.exp(-dt*5);
  }
  hall.animate(dt,time,x,z,heading,step,motion);sync();
  title.textContent=airport+'   ·   '+(arrival?(z<0?'Segue até ao terminal':'Sai pelas portas de vidro'):z>18?'Entra no terminal  ·  Joystick ou WASD':z>0?'Porta A1   ↑   '+cfg.arr:'Entra no avião   ↑');
  if(arrival?z>21:z< -15.75)return end(true);
  camera.aspect=app.cv.clientWidth/app.cv.clientHeight;camera.updateProjectionMatrix();
  const narrow=clamp((1.9-z)/3.9,0,1);
  const reach=arrival?Math.min(3.55,z+17.61):3.55;
  const yaw=orbit*(1-narrow),height=2.21-.29*narrow;
  const cx=clamp(x+dir*Math.sin(yaw)*reach,-11.72,11.72);
  camera.position.set(cx,height,z+dir*Math.cos(yaw)*reach);
  camera.lookAt(x,1.26,z-dir*.49);
  app.world.stage.resize?.();renderer.info?.reset();
  const space=renderer.outputColorSpace;
  try{renderer.outputColorSpace=T.SRGBColorSpace;renderer.setRenderTarget(null);renderer.clear();renderer.render(scene,camera)}
  finally{renderer.outputColorSpace=space}
 }};
}
