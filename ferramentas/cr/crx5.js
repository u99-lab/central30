// ═══════════ ligação ao jogo: passo, imagem, tipos ═══════════
(function(X){
"use strict";
var TC={0xcc1100:0,0x2244ff:1,0xffaa00:2,0x00eeff:3,0x22cc44:4,0xdddddd:5,0x884400:6,0xff00ff:7,0x1133aa:8,0xffcc00:9};
X.typeOf=function(c){return TC[c]!==undefined?TC[c]:[1,5,0,2][c%4|0];};
var sgT={};X.speedSign=function(x,y,z,ry){var n=Math.abs(x)>195||Math.abs(x)===170?'90':'50';if(Math.abs(x)>195&&Math.abs(x)<1400)n='110';else n='70';if(!sgT[n]){var c=document.createElement('canvas');c.width=c.height=128;var g=c.getContext('2d');g.fillStyle='#fff';g.beginPath();g.arc(64,64,62,0,7);g.fill();g.lineWidth=15;g.strokeStyle='#c8141c';g.beginPath();g.arc(64,64,54,0,7);g.stroke();g.fillStyle='#111';g.font='800 '+(n.length>2?46:60)+'px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(n,64,68);var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;sgT[n]=new THREE.MeshStandardMaterial({map:t,alphaTest:.5,side:2,roughness:.4});}
  [1,-1].forEach(function(s){var m=new THREE.Mesh(new THREE.CircleGeometry(.46,24),sgT[n]);m.position.set(x+Math.sin(ry)*.07*s,y,z+Math.cos(ry)*.07*s);m.rotation.y=ry+(s<0?Math.PI:0);X.scene.add(m);});};
X.market=function(x,z){var b=function(a,y,c,w,h,d,q,o){X.B(x+a,y,z+c,w,h,d,q,o);},i;b(0,4.6,-1,46,9.2,34,0xe9ebee);b(0,9.5,0,48,.7,38,0x1a1d22);b(0,.12,17,46,.24,2.4,0x9a9ea4);b(0,4.4,16.1,43,7.6,.12,0x0f181e,{r:0});for(i=0;i<=10;i++)b(-21.5+i*4.3,4.4,16.24,.16,7.7,.16,0xd8dce0,{m:1,r:.35});b(0,6.2,16.2,43,.10,.06,0xfff0d8,{e:2.4});b(0,1.0,16.2,43,.06,.06,0xfff0d8,{e:1.4});
  X.sign('STAND CITY RACER',x,10.9,z+18.3,24,2.4,0,'#0e1116','#ffcf3a',.9);[[-16,0xff2200,3],[-8,0x2244ff,1],[0,0xffcc00,9],[8,0x22cc44,4],[16,0xff00ff,7]].forEach(function(q,k){var p=[x+q[0],z+25];X.G(X.CYL,X.M(p[0],.16,p[1],0,0,0,3.1,.14,3.1),0x2a2d33,{r:.3});X.G(X.CYL,X.M(p[0],.14,p[1],0,0,0,3.2,.08,3.2),0xfff0d8,{e:1.6});var c=X.car(q[1],q[2],{far:34,dt:0});c.g.position.set(p[0],.32,p[1]);c.g.userData.rot=.25+k*.1;X.scene.add(c.g);X.SHOW.push(c.g);});};
X.near=X.near;X.SHOW=[];
X.go=function(){X.buildParked();X.grid();X.initTraffic(40);X.initCrowd(96);X.initNight(X.scene);X.cullInst([camera],1e9);
  // peças soltas que nunca mexem: não recalcular
  X.ready=true;};
X.grid=function(){var G=X.CG={};X.col.forEach(function(b){for(var i=Math.floor((b.x-b.hw-4)/32);i<=Math.floor((b.x+b.hw+4)/32);i++)for(var j=Math.floor((b.z-b.hd-4)/32);j<=Math.floor((b.z+b.hd+4)/32);j++){var k=i*100003+j;(G[k]=G[k]||[]).push(b);}});};
var brk=0;
X.step=function(dt){X.t.value+=dt;X.tl.value+=dt;
  var O=X.obst;O.length=0;if(!inPlane&&!inBoat){if(onFoot)O.push({x:wkX,z:wkZ,v:0,a:wkAng,r:1.4,l:.8,foot:1});if(carGroup.visible)O.push({x:cX,z:cZ,v:onFoot?0:Math.abs(spd)*U2MS,a:ang,me:!onFoot});}
  if(splitMode>0)O.push({x:p2X,z:p2Z,v:Math.abs(p2Spd)*U2MS,a:p2Ang});policeCars.forEach(function(p){if(p.active)O.push({x:p.x,z:p.z,v:10,a:p.ang});});
  X.traffic(dt);X.crowd(dt);X.fly(dt);X.ftStep(dt);
  // luzes do carro do jogador
  var R=carGroup.userData.car,ow=window.C30ow,n=X.night.value>.2||X.rain.value>0||currentWeather==='foggy'||ow&&ow.lights?1:0,b=!onFoot&&(keys.KeyS||(splitMode===0&&keys.ArrowDown));if(R){var bl=(wt*2.4%1)<.55;X.setLights(R,n,n,b&&spd>-.02?1:0,b&&spd<-.02?1:0,bl&&(turnSignal===1||turnSignal===3)?1:0,bl&&(turnSignal===2||turnSignal===3)?1:0);}
  if(p2CarGroup&&p2CarGroup.userData.car&&splitMode>0)X.setLights(p2CarGroup.userData.car,n,n,keys.ArrowDown?1:0,0,0,0);
  if(ow&&ow.rig&&ow.rig.beam){ow.rig.beam.visible=false;ow.rig.heads.forEach(function(h){h.scale.setScalar(.7);});}
  if((_frameCount&3)===0){X.SHOW.forEach(function(g){g.rotation.y+=dt*4*g.userData.rot;});policeCars.concat(_crashPoliceUnits).forEach(function(p){if(p.active)X.setLights(p.C,1,1,0,0,0,0);});raceAIs.forEach(function(r){if(r.C)X.setLights(r.C,1,n,0,0,0,0);});}
  n=X.night.value>.2||X.rain.value>0||currentWeather==='foggy'?1:0;if(n!==X._sn){X._sn=n;X.SIGNS.forEach(function(m){if(m.userData.b===undefined)m.userData.b=m.emissiveIntensity;m.emissiveIntensity=m.userData.b*(n?1.5:.7);});if(X.houseL)X.houseL.intensity=n?.9:0;}
  if(!onFoot)X.nightStep(cX,carGroup.position.y,cZ,ang,(n||ow&&ow.lights)&&!inPlane?Math.max(.35,X.night.value):0);else X.nightStep(wkX,0,wkZ,wkAng,0);};
X.frame=function(d,cam2){var c=cam2||camera,k=cam2?0:Math.max(0,Math.min(1,(Math.abs(spd)*65-70)/190));if(onFoot||inPlane)k=0;X.S.spd+=(k-X.S.spd)*.08;var nt=!onFoot&&keys.Space&&nitro>0&&Math.abs(spd)>.2?1:0;X.S.nit+=((cam2?0:nt)-X.S.nit)*.12;
  c.updateMatrixWorld();var cs=[c];if(splitMode>0&&camera2&&!cam2){camera2.updateMatrixWorld();cs.push(camera2);}X.cullInst(cs,X.iFar||520);X.parkStep(cs);
  X.parts(renderer.domElement.height*.9);X.rainStep(c,Math.sin(ang)*spd*U2MS,Math.cos(ang)*spd*U2MS);
  if(!cam2&&d>0)X.auto(d);X.S.lens=onFoot||inPlane?.5:1;
  X.render(renderer,scene,c,splitMode===0||splitMode===3);if(splitMode>0&&renderer2&&camera2&&!cam2)X.render(renderer2,scene,camera2,false);};
X.onSlow=function(){if(graphicsQuality>1)setGraphicsQuality(graphicsQuality-1);};
})(CRX);
