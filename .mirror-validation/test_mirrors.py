from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
 browser=p.chromium.launch(headless=True,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 page=browser.new_page(viewport={'width':1280,'height':800},device_scale_factor=1)
 errors=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.goto('http://127.0.0.1:8765/camiao/mirror-test.html',wait_until='load')
 page.wait_for_function('window.testAPI',timeout=30000)
 print('Loaded',page.evaluate('Object.keys(testAPI.K1)'),flush=True)
 result=page.evaluate("""() => {
 const {K1,Rr,ha,y4,Qo,P0,THREE:T}=testAPI;
 const assert=(condition,message)=>{if(!condition)throw Error(message)};
 const engine=new Qo(document.querySelector('#game'),P0('muito_baixo',1));
 const rend=engine.renderer;
 engine.scene.background=new T.Color(0x35698d);
 const box=new T.Mesh(new T.BoxGeometry(1.4,1.4,1.4),new T.MeshBasicMaterial({color:0xffcc00}));
 box.position.set(3,2,-12); engine.scene.add(box);
 const ground=new T.Mesh(new T.PlaneGeometry(200,200),new T.MeshBasicMaterial({color:0x667744}));
 ground.rotation.x=-Math.PI/2;ground.position.y=-1;engine.scene.add(ground);
 const models=[],counts={allocations:0,draws:0,reads:0};
 for(const [id,spec] of Object.entries(K1)){
   const truck=new Rr(spec), mesh=new ha(truck,{paint:'#3377aa'});
   engine.scene.add(mesh.group);
   const session=Object.create(y4.prototype);
   Object.assign(session,{engine,tmesh:mesh,rig:{mode:1},settings:{mirrors:true},onFoot:null});
   session.setupMirrors();counts.allocations+=4;
   assert(session.mirrors.length===4,id+' missing mirrors');
   for(const m of session.mirrors){
      const params=m.mesh.geometry.parameters;
      assert(Math.abs(m.cam.aspect-params.width/params.height)<1e-10,id+' camera/mesh aspect');
      assert(Math.abs(m.rt.width/m.rt.height-m.cam.aspect)<1e-10,id+' texture aspect');
      assert(m.rt.texture.repeat.x===-1&&m.rt.texture.offset.x===1&&m.rt.texture.repeat.y===1&&m.rt.texture.offset.y===0,id+' reflection orientation');
      assert(m.cam.fov===(m.wide?76:42),id+' FOV');
   }
   session.updateMirrors(.016,true);counts.draws+=4;
   assert(session.mirrors.every(m=>m.ready&&m.mesh.visible),id+' first frame black');
   assert(rend.getRenderTarget()===null,id+' restore target');
   for(const m of session.mirrors){
      let data=new Uint8Array(4);rend.readRenderTargetPixels(m.rt,Math.floor(m.rt.width/2),Math.floor(m.rt.height/2),1,1,data);
      assert(data[0]+data[1]+data[2]>3,id+' center black '+m.side+' '+m.wide);
      counts.reads++;
   }
   session.updateMirrors(.016,false);counts.draws+=2;
   session.drawMirrorOverlay();
   for(const m of session.mirrors.filter(m=>m.quad)){
      assert(m.quad.visible,id+' HUD visible');
      assert(Math.abs(m.quad.scale.x/m.quad.scale.y-m.aspect)<1e-10,id+' HUD distortion');
   }
   const m=session.mirrors[0],before=m.cam.position.clone();
   mesh.group.position.set(4,1,7);mesh.group.rotation.set(.05,1.1,.07);
   session.updateMirrors(.016,true);counts.draws+=4;
   assert(m.cam.position.distanceTo(before)>2,id+' motion follow');
   const expected=mesh.body.localToWorld(new T.Vector3(m.mesh.position.x+m.side*.055,m.mesh.position.y,m.mesh.position.z-.10));
   assert(m.cam.position.distanceTo(expected)<1e-6,id+' truck local transform');
   session.onFoot={};session.updateMirrors(.016,false);assert(session.mirrorMode==='off'&&session.mirrors.every(m=>!m.mesh.visible),id+' no foot mirror');
   session.settings.mirrors=false;session.setupMirrors();assert(!session.mirrors.length,id+' toggle off');
   assert(mesh.mirrorScreens.every(m=>m.material===m.userData.fallbackMaterial),id+' fallback restored');
   session.settings.mirrors=true;session.setupMirrors();assert(session.mirrors.every(m=>!m.ready),id+' toggle fresh');
   session.disposeMirrors();engine.scene.remove(mesh.group);
   models.push(id);
 }
 // Test aspect and target at every preset and desktop/tablet sizes.
 const mesh=new ha(new Rr(Object.values(K1)[0]),{});
 engine.scene.add(mesh.group);
 const session=Object.create(y4.prototype);
 Object.assign(session,{engine,tmesh:mesh,rig:{mode:1},settings:{mirrors:true},onFoot:null});
 let quality=[];
 for(const q of ['muito_baixo','baixo','medio','alto','ultra','cinematografico']){
   engine.Q=P0(q,2);session.setupMirrors();
   assert(session.mirrors.every(m=>Math.abs(m.rt.width/m.rt.height-m.aspect)<1e-10),q+' ratio');
   quality.push([q,session.mirrors[0].rt.width,session.mirrors[0].rt.height]);
 }
 engine.Q=P0('baixo',2);session.setupMirrors();session.updateMirrors(.016,false);
 window.lastSession=session;
 return {models,counts,quality,webgl:rend.capabilities.isWebGL2,glError:rend.getContext().getError()};
 }""")
 print(json.dumps(result),flush=True)
 for w,h in [(1024,768),(768,1024),(1366,768),(390,844)]:
   page.set_viewport_size({'width':w,'height':h})
   print('viewport',w,h,page.evaluate("""() => {let s=lastSession;s.engine.resize();s.drawMirrorOverlay();return s.mirrors.filter(m=>m.quad).map(m=>({ratio:m.quad.scale.x/m.quad.scale.y,expected:m.aspect,w:m.quad.scale.x,h:m.quad.scale.y,visible:m.quad.visible}))}"""),flush=True)
 page.screenshot(path='mirror-harness.png')
 print('Page errors:',errors,flush=True)
 browser.close()
 assert not errors,errors
