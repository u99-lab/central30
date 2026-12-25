import re,sys
SRC='/home/user/central30/jogos/cr.html'
import subprocess
s=subprocess.check_output(['git','-C','/home/user/central30','show','origin/main:jogos/cr.html']).decode()
def R(a,b,n=1,why=''):
    global s
    c=s.count(a)
    if c<1 or (n and c!=n): raise SystemExit('PATCH falhou (%d!=%d): %s'%(c,n,a[:90]))
    s=s.replace(a,b)
def span(start,frm=0):
    i=s.index(start,frm);j=s.index('{',i);d=0;k=j;q=None
    while True:
        ch=s[k]
        if q:
            if ch=='\\':k+=1
            elif ch==q:q=None
        elif ch in '\'"`':q=ch
        elif ch=='/' and s[k+1]=='/':k=s.index('\n',k)
        elif ch=='/' and s[k+1]=='*':k=s.index('*/',k)+1
        elif ch=='{':d+=1
        elif ch=='}':
            d-=1
            if d==0:return i,k+1
        k+=1
def F(start,new,tail='',frm=0): # troca um bloco { } inteiro
    global s
    i,j=span(start,frm)
    if tail:
        assert s[j:j+len(tail)]==tail,(start,s[j:j+20]);j+=len(tail)
    s=s[:i]+new+s[j:]
def CUT(a,b,new=''): # apaga de a (incl.) até b (excl.)
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
# ── cena ──
R("renderer.shadowMap.type=THREE.PCFSoftShadowMap;","renderer.shadowMap.type=THREE.PCFSoftShadowMap;CRX.aniso=Math.min(8,renderer.capabilities.getMaxAnisotropy());CRX.R=renderer;")
R("var camera=new THREE.PerspectiveCamera(65,W/H,0.1,2200);","CRX.scene=scene;scene.userData.crx=1;CRX.initSky(scene);\nvar camera=new THREE.PerspectiveCamera(65,W/H,0.3,3200);")
R("sun.shadow.mapSize.set(1536,1536);","sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.05;sun.shadow.radius=1.6;")
R("{near:1,far:900,left:-220,right:220,top:220,bottom:-220}","{near:1,far:620,left:-95,right:95,top:95,bottom:-95}")
R("sun.shadow.bias=-0.0005;","sun.shadow.bias=-0.0004;")
# partículas, chuva
F("function spawnParticle(","function spawnParticle(x,y,z,vx,vy,vz,c,size,life,type){CRX.spawn(x,y,z,vx||0,vy||0,vz||0,c,size,life,type);}")
F("function updateParticles(){","function updateParticles(){}\nCRX.initParts(scene);CRX.initRain(scene);")
F("function createRainSystem(){","")
R("createRainSystem();\n","\n");
F("function updateRainSystem(","function updateRainSystem(){}")
i=s.index("var _asphaltSheen=null;");j=s.index("// ── EFEITO DE MOTION BLUR");s=s[:i]+"function updateAsphaltSheen(){}\n"+s[j:]
F("function updateScreenEffects(","function updateScreenEffects(kmh,nitroOn){}")
R("background:radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,0.35) 100%)","background:none",1)
i=s.index("var _headlightLeft=null");j=s.index("// ── HUD MELHORADO");s=s[:i]+"function updateHeadlights(){}\n"+s[j:]
# nuvens
i=s.index("function makeCloud(");j=s.index("function updateClouds(){");s=s[:i]+s[j:]
# materiais
R("var mDash =new","CRX.mats.road=mRoad;\nvar mDash =new")
R("var mCable=new","CRX.mats.sw=mSW;CRX.mats.water=mWater;CRX.mats.stone=mStone;\nvar mCable=new")
R("var mApt  =new","CRX.mats.tar=mTarmac;\nvar mApt  =new")
F("function mkP(","function mkP(x,y,z,w,l,mat){\n  if(!CRX.done){if(CRX.mkP(x,y,z,w,l,mat))return null;}\n  var m=new THREE.Mesh(new THREE.PlaneGeometry(w,l),mat);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;scene.add(m);return m;\n}")
F("function mkB(","function mkB(x,y,z,w,h,d,mat){\n  if(!CRX.done){if(CRX.mkB(x,y,z,w,h,d,mat))return null;}\n  var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m;\n}")
i=s.index("function grassMat(");j=s.index("mkP(0,0,-200,900,800");s=s[:i]+s[j:]
CUT("mkP(0,0,-200,900,800","\n// ═══════════════════════════════════════════════════════\n// ROADS")
F("function roadNS(","function roadNS(x,zc,len,w,t){ CRX.road('z',x,zc,len,w||12,t); }")
F("function roadEW(","function roadEW(z,xc,len,w,t){ CRX.road('x',z,xc,len,w||12,t); }")
F("function inter(","function inter(){}")
CUT("var _zebra=[];","// City A grid")
R("buildZebras();","")
# malha da cidade
R("roadNS(0,60,80);","roadNS(0,-60,320);")
R("roadNS(0,252,60);","roadNS(0,400,720); // liga as cidades A, B e F pelas pontes")
R("nsBX.forEach(function(x){ roadNS(x,445,400); });","nsBX.forEach(function(x){ x===50?roadNS(x,454.5,381):x===0?0:roadNS(x,445,400); });")
R("ewBZ.forEach(function(z){ roadEW(z,0,340); });","ewBZ.forEach(function(z){ z===420?roadEW(z,-6.5,327):roadEW(z,0,340); });")
CUT("// Bridge (z=100-220, bY=3)","// ═══════════════════════════════════════════════════════\n// BUILDINGS","var bY=3;\nroadNS(0,-2535,4230,14,2); // via rápida para a Cidade C\nroadNS(0,850,560);\nCRX.bridges();\n\n")
CUT("// ── PRÉDIOS A SÉRIO","// City A — 6 columns","var _bldgMats=[];\nfunction _srand(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};}\nfunction building(x,z,w,d,h,ci){CRX.building(x,z,w,d,h,ci);addCol(x,z,w/2,d/2);}\n\n")
F("function cafe(x,z,ry){","function cafe(x,z,ry){CRX.cafe(x,z,ry);addCol(x,z,4.5,3.5);}")
F("function supermarket(x,z,ry){","function supermarket(x,z,ry){var q=Math.abs(Math.sin(ry||0))>.5;CRX.supermarket(x,z,ry);addCol(x,z,q?7:9,q?9:7);}")
F("function gasStation(x,z,ry){","function gasStation(x,z,ry){ry=ry||0;CRX.gas(x,z,ry);var s=Math.sin(ry),c=Math.cos(ry);[[-4,-5.4],[0,-5.4],[4,-5.4]].forEach(function(p){addCol(x+p[0]*c+p[1]*s,z-p[0]*s+p[1]*c,1.8,1.6);});[-5.5,5.5].forEach(function(a){addCol(x+a*c+1.5*s,z-a*s+1.5*c,.3,.3);});}")
F("(function buildPlayerHouse(){","(function(){CRX.house(houseX,houseZ);var pl=new THREE.PointLight(0xffcc88,0.9,14);pl.position.set(houseX,3.5,houseZ+4.8);CRX.houseL=pl;scene.add(pl);addCol(houseX,houseZ-1,7,5);}",)
# árvores
CUT("var _trkM=new","// City A — trees only","function tree(x,z,h){CRX.tree(x,z,h||5);}\n")
F("function speedSignPost(","function speedSignPost(x,z,ry){var s=Math.abs(x)>195&&Math.abs(x)<1400&&Math.abs(z)<1?10.5:0;z+=s;CRX.B(x,1.4,z,.09,2.8,.09,0x9aa0a4,{m:1});CRX.speedSign(x,2.95,z,ry||0);}")
F("function streetLamp(","function streetLamp(x,z){if(!CRX.inHole(x,z))CRX.prop('lamp',x,z,0,0);}")
# pista
R("tRX=110,tRZ=130","tRX=110,tRZ=118")
CUT("mkP(tCX,0.01,tCZ,tRX*2-18","speedSignPost(tCX-130,tCZ-145,0);","CRX.track(tCX,tCZ,tRX,tRZ,tW);\naddCol(tCX+tRX-tW/2-17,tCZ,6,32);addCol(tCX+tRX-tW/2-46,tCZ-31.5,5,25);\n")
CUT("speedSignPost(tCX-130,tCZ-145,0);","\n// ═══════════════════════════════════════════════════════\n// AIRPORTS")
# aeroportos
R("apCZ=-4900;","apCZ=-5000;")
F("function buildAirport(cx,cz){","var _apN=0;\nfunction buildAirport(cx,cz){\n  mkP(cx,0.01,cz,240,160,mTarmac);CRX.airport(cx,cz,['AEROPORTO CIDADE A','AEROPORTO CIDADE C','AEROPORTO CIDADE D','AEROPORTO CIDADE E'][_apN++]);\n  addCol(cx,cz+55,55,14); addCol(cx+45,cz+32,3,3);\n}")
R("roadNS(apAX+120,-215,100);","roadNS(apAX+120,-215,110);roadEW(-220,-203,46);")
R("roadNS(0,-4915,60); // airport C approach","roadNS(0,-4905,60);")
R("var apDX=1710, apDZ=-60;","var apDX=1840, apDZ=-60;");R("var apEX=-1710, apEZ=-60;","var apEX=-1840, apEZ=-60;")
R("roadNS(apDX-120,0,130);","roadNS(apDX-120,0,130);roadEW(0,1699,54);");R("roadNS(apEX+120,0,130);","roadNS(apEX+120,0,130);roadEW(0,-1699,54);")
R("C:{x:-60,z:-4920,len:780},D:{x:1780,z:-80,len:900},E:{x:-1780,z:-80,len:900}","C:{x:-60,z:-5030,len:740},D:{x:1910,z:-80,len:900},E:{x:-1910,z:-80,len:900}")
R("[-24,24].forEach(function(ex){ var l=new THREE.Mesh(lg,mLg); l.position.set(r.x+ex,0.18,e); scene.add(l); });","[-24,24].forEach(function(ex){ mkB(r.x+ex,0.18,e,.5,.35,.5,mLg); });")
R("var a=new THREE.Mesh(lg,mLgr); a.position.set(r.x+t,0.18,r.z+31); scene.add(a);","mkB(r.x+t,0.18,r.z+31,.5,.35,.5,mLgr);")
R("var z2=new THREE.Mesh(lg,mLr); z2.position.set(r.x+t,0.18,r.z-r.len-29); scene.add(z2);","mkB(r.x+t,0.18,r.z-r.len-29,.5,.35,.5,mLr);")
# aviões, comboio, estação, barco, futebol
F("function mkPlane(","function mkPlane(x,y,z,ry){var g=CRX.airliner([0x0c3a63,0xb3121c,0x1f7a4a,0xd6801c][CRX.nPl=((CRX.nPl||0)+1)%4],true);g.position.set(x,y,z);g.rotation.y=ry||0;scene.add(g);return g;}")
F("function buildAmbientPlane(","function buildAmbientPlane(col){var g=CRX.airliner([0x0c3a63,0xb3121c,0x1f7a4a,0xd6801c][CRX.nPl=((CRX.nPl||0)+1)%4],false);return g;}")
R("var ambientPlanes=[];","var ambientPlanes=[];var apAX=-340,apAZ=-280;")
_i=s.index("// ── EDIFÍCIO DA ESTAÇÃO ──");F("(function(){","(function(){CRX.station(TRX,TRZ);addCol(TRX,TRZ,23,11);addCol(TRX,TRZ+22,30,7);})();",")();",_i)
_i=s.index("// ── COMBOIO 3D ──");F("(function(){","(function(){var g=CRX.train();g.position.set(trainX,0,trainZ);scene.add(g);trainGroup=g;})();",")();",_i)
_i=s.index("var boatGroup=new THREE.Group();");F("(function(){","boatGroup.add(CRX.boat());",")();",_i)
F("function makeFutbolPlayer(","function makeFutbolPlayer(x,z,a,b,h,r){return CRX.footballer(x,z,a,b,h,r);}")
F("stadiumPlayers[pi].g.traverse(function(child){","stadiumPlayers[pi].m.col({cSh:col,cPa:sCol});",");")
# painel, mapa, câmaras, rádio
F("function drawSmGauge(","")
F("function drawGauge(","function drawGauge(id,val,max){CRX.gauge&&CRX.gauge(id,val,max);}")
F("function drawMinimap(","function drawMinimap(){CRX.map&&CRX.map();}")
R("if(_frameCount%6===0) drawMinimap();","if(_frameCount%4===0) drawMinimap(); if(_frameCount%2===0) CRX.dash(); CRX.eventStep(PASSO); if(_frameCount%4===0) CRX.soundStep();")
R("      camera.position.set(cX-Math.sin(camAng)*camDist,carGroup.position.y+camH,cZ-Math.cos(camAng)*camDist);\n      camera.lookAt(cX+Math.sin(camAng)*4,carGroup.position.y+1.5,cZ+Math.cos(camAng)*4);","      CRX.cam(camera,cX,carGroup.position.y,cZ,ang,camAng,spd,cd&&cd.isBus);")
R("      camera.position.set(wkX-Math.sin(wkAng)*8,5,wkZ-Math.cos(wkAng)*8);\n      camera.lookAt(wkX+Math.sin(wkAng)*3,1.5,wkZ+Math.cos(wkAng)*3);","      CRX.camFix();var _wy=wkG.position.y;if(camAng===null)camAng=wkAng;camAng+=Math.atan2(Math.sin(wkAng-camAng),Math.cos(wkAng-camAng))*0.09;\n      var _st=Math.abs(wkX-stadiumSX)<72&&Math.abs(wkZ-stadiumSZ)<56,_wd=_st?8:4.6;while(_wd>1.6&&!CRX.free(wkX-Math.sin(camAng)*_wd,wkZ-Math.cos(camAng)*_wd))_wd-=.4;camera.position.set(wkX-Math.sin(camAng)*_wd,_wy+2.05,wkZ-Math.cos(camAng)*_wd);\n      camera.lookAt(wkX+Math.sin(camAng)*2.5,_wy+1.35,wkZ+Math.cos(camAng)*2.5);")
R("    init: init,\n    resume: resume,","    init: init,\n    nodes:function(){return ctx&&!muted?{c:ctx,g:masterGain}:null;},\n    resume: resume,")
F("function radioChange(","function radioChange(dir){var n=CRX.radioST.length;radioIdx=(radioIdx+dir+n)%n;CRX.radio(radioIdx);}")
F("function radioToggle(","function radioToggle(){CRX.radio(radioPlaying?-1:radioIdx%CRX.radioST.length);}")
# cristais, relvado, cais, linha férrea
_i=s.index("// Travessas de madeira a cada 3 unidades");s=s[:_i]+s[_i:].replace("tz+=3){\n    mkB(TRX,0.09,tz,3.2,0.18,0.9,sleepMat);","tz+=1.1){\n    mkB(TRX,0.09,tz,2.6,0.16,0.3,sleepMat);",1)
s=s.replace("boatGroup.position.set(530,0.3,-60);\nboatGroup.rotation.y=Math.PI/2;","boatGroup.position.set(543.2,-0.2,-60);\nboatGroup.rotation.y=0;")
# letras legíveis: nada de cores quase pretas nem de letra de máquina
def _cor(m):
    h=m.group(2)
    if len(h)==3:h=''.join(c*2 for c in h)
    if len(h)!=6:return m.group(0)
    import colorsys
    r,g,b=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    if .2126*r**2.2+.7152*g**2.2+.0722*b**2.2>.17:return m.group(0)
    if h in('000000','111111'):return m.group(0)
    H,L,S_=colorsys.rgb_to_hls(r,g,b);r,g,b=colorsys.hls_to_rgb(H,.76,min(S_,.55));return m.group(1)+'#%02x%02x%02x'%tuple(int(v*255) for v in (r,g,b))
_a=s.index('</style>');_b=s.index('THREE.Object3D.prototype.add') if 'THREE.Object3D.prototype.add' in s else s.index('<body>')
s=s[:_a]+re.sub(r'((?<![-\w])color:)#([0-9a-fA-F]{3,6})\b',_cor,s[_a:])
s=s.replace("'Courier New',monospace","'Segoe UI','Helvetica Neue',Arial,sans-serif").replace("Courier New,monospace","Segoe UI,Helvetica Neue,Arial,sans-serif").replace("Courier New","Segoe UI,Helvetica Neue,Arial")
def _px(m):
    v=float(m.group(1));return 'font-size:%gpx'%(11 if v<9 else v+2 if v<11 else v)
s=s[:_a]+re.sub(r'font-size:([0-9.]+)px',_px,s[_a:])
s=re.sub(r'letter-spacing:[2-9]px','letter-spacing:.5px',s)
# polícia pelas ruas
_i=s.index("function updatePolice(){");_j=s.index("    if(d<3){",_i);s=s[:_j]+"    if(CRX.caught(p,d)){"+s[_j+len("    if(d<3){"):]
_i=s.index("    var ta=Math.atan2(dx,dz);\n    var da=ta-p.ang; while(da>Math.PI)da-=Math.PI*2; while(da<-Math.PI)da+=Math.PI*2;\n    p.ang+=da*0.06;");_j=s.index("    p.g.position.set(p.x,0,p.z); p.g.rotation.y=p.ang;\n",_i)
s=s[:_i]+"    var stunned=(taserTimer>0)||(sprayTimer>0&&d<15)||(p._flatTire);\n    CRX.police(p,tx,tz,d,stunned);\n"+s[_j+len("    p.g.position.set(p.x,0,p.z); p.g.rotation.y=p.ang;\n"):]
R("    var sa=ang+Math.PI+(i-1)*0.5;\n    p.x=cX+Math.sin(sa)*22; p.z=cZ+Math.cos(sa)*22; p.ang=ang;","    CRX.policeSpawn(p,i);")
s=s.replace("u.g.position.set(u.x,0,u.z)","u.g.position.set(u.x,CRX.gh(u.x,u.z),u.z)")
R("if(!onFoot) checkWanted(kmh);","if(!onFoot&&!CRX.racing()) checkWanted(kmh);")
# ecrã inteiro
R("function C30DH(){return window.innerHeight<=500?0:150;}","function C30DH(){return 0;}")
R("camera2=new THREE.PerspectiveCamera(65,1,0.1,2200);","camera2=new THREE.PerspectiveCamera(65,1,0.3,3200);CRX.aniso=4;")
# dois jogadores
R("function setSplitMode(mode){\n  splitMode=mode;","function setSplitMode(mode){\n  splitMode=mode;CRX.split&&CRX.split(mode);")
R("      camera2.position.set(p2X-Math.sin(p2Ang)*12,p2CarGroup.position.y+6,p2Z-Math.cos(p2Ang)*12);\n      camera2.lookAt(p2X+Math.sin(p2Ang)*4,p2CarGroup.position.y+1.5,p2Z+Math.cos(p2Ang)*4);","      window._c2a=window._c2a===undefined?p2Ang:_c2a+Math.atan2(Math.sin(p2Ang-_c2a),Math.cos(p2Ang-_c2a))*0.11;CRX.cam(camera2,p2X,p2CarGroup.position.y,p2Z,p2Ang,_c2a,fisP2.spd,false,CRX.prog.cam===3?0:CRX.prog.cam,window._c2s=window._c2s||{f:65});")
R("      camera2.position.set(p2WkX-Math.sin(p2WkAng)*8,5,p2WkZ-Math.cos(p2WkAng)*8);\n      camera2.lookAt(p2WkX+Math.sin(p2WkAng)*3,1.5,p2WkZ+Math.cos(p2WkAng)*3);","      camera2.position.set(p2WkX-Math.sin(p2WkAng)*4.8,p2WkG.position.y+2.05,p2WkZ-Math.cos(p2WkAng)*4.8);\n      camera2.lookAt(p2WkX+Math.sin(p2WkAng)*2.5,p2WkG.position.y+1.35,p2WkZ+Math.cos(p2WkAng)*2.5);")
# corrida na pista: volta contada de verdade, ultrapassagens e choques
F("function updateRace(","function updateRace(){CRX.raceStep(PASSO);}")
F("function getRacePosition(","function getRacePosition(){return CRX.racePos();}")
R("  showMsg('🏁 CORRIDA INICIADA!\\n6 ADVERSÁRIOS • 3 VOLTAS\\nPrémios: 1º=EUR 3000  2º=EUR 1500  3º=EUR 800',4000);","  CRX.raceInit();")
R("      ra.g.position.x=tCX+Math.cos(ra.angle)*tRX;\n      ra.g.position.z=tCZ+Math.sin(ra.angle)*tRZ;","      ra.g.position.x=tCX+Math.cos(ra.angle)*tRX;\n      ra.g.position.z=tCZ+Math.sin(ra.angle)*tRZ;if(_frameCount%2===0)ra.C.wheels.forEach(function(w){w.rotation.x=(w.rotation.x+.9)%6.2832;});")
# casa e supermercado por dentro
F("function buildHomeScene(","function buildHomeScene(){var h=CRX.home(document.getElementById('home-canvas'));if(h){homeScene=h.scene;homeCamera=h.cam;homeRenderer=h.r;homeColliders=h.col;}}")
R("  // Câmera primeira pessoa\n  homeCamera.position.set(homePX,1.7,homePZ);\n  homeCamera.rotation.set(0,homePAng,0,'YXZ');\n\n  homeRenderer.render(homeScene,homeCamera);","  CRX.homeStep(homePX,homePZ,homePAng);")
R("  var dx=(e.clientX/window.innerWidth-0.5)*0.014;\n  homePAng-=dx;","  homePAng-=(e.movementX||0)*0.0032;")
R("  if(lt) homePAng+=0.05;\n  if(rt) homePAng-=0.05;","  if(lt) homePAng+=0.036;\n  if(rt) homePAng-=0.036;")
R("  document.getElementById('super-overlay').classList.add('active');","  document.getElementById('super-overlay').classList.add('active');var _sb=CRX.shopBg();if(_sb)document.getElementById('super-scene').style.backgroundImage='url('+_sb+')';")
R("(function(){var el=document.getElementById('ctrl');if(!el)return;el.style.transition=","(function(){return;var el=document.getElementById('ctrl');if(!el)return;el.style.transition=")
R("/* A lista de teclas desaparece depois de 25 s a jogar; volta quando se carrega numa tecla que não é de conduzir (ex.: M, P) e some outra vez. */","")
# mercado de carros
CUT("mkB(mX,7,mZ,46,14,36","addCol(mX,mZ,23,18);","CRX.market(mX,mZ);\n")
R("roadEW(mZ+10,mX,80);","mkP(mX+8,0.012,mZ+34,64,32,mTarmac);")
# carros
R("function _carProfile(){","function _carProfileX(){")
i,j=span("function buildCar(col){");s=s[:i]+"function buildCar(col){return CRX.car(col,CRX.typeOf(col),{});}"+s[j:]
i,j=span("function buildBus(col){");s=s[:i]+"function buildBus(col){return CRX.car(col,10,{});}"+s[j:]
CUT("function _carProfileX(){","function buildCar(col)")
i=s.index("var _carEnv=null;");i2,j=span("function carEnvMap(){");s=s[:i]+s[j:]
# cidades D..G
R("mkP(1550,0,0,500,500,new THREE.MeshLambertMaterial({color:0x4a6e3a}));","");R("mkP(-1550,0,0,500,500,new THREE.MeshLambertMaterial({color:0x3a6e5a}));","")
R("mkP(780,0.01,0,1260,14,mRoad);\nfor(var hx=200;hx<1400;hx+=11) mkP(hx,0.015,0,5,0.25,mDash);","roadEW(0,792.5,1225,14,2);")
R("mkP(-780,0.01,0,1260,14,mRoad);\nfor(var hx=-200;hx>-1400;hx-=11) mkP(hx,0.015,0,5,0.25,mDash);","roadEW(0,-792.5,1225,14,2);")
R("mkP(0,0,1300,700,500,new THREE.MeshLambertMaterial({color:0x4a7a3a})); // City F ground","")
CUT("// ═══ ARCH BRIDGE 2","// ═══════════════════════════════════════════════════════\n// CITY G","roadNS(60,155,230); // segunda ponte\n\n")
R("mkP(750,0,750,500,400,new THREE.MeshLambertMaterial({color:0x3a7a5a}));","")
R("nsGX.forEach(function(x){ roadNS(x,760,240); });","nsGX.forEach(function(x){ x===650?roadNS(x,746.5,267):roadNS(x,760,240); });")
R("roadEW(630,400,500); // rough EW at z=630\nroadNS(650,550,80);  // NS drop-in","roadEW(620,413,486,14,2);")
# esquadra
CUT("// Passeio / relva à volta da esquadra","// Add collision for station","CRX.police(stationX,stationZ);\n")
# estádio
CUT("  // ── BASE ESCURA sob todo o estádio","  // ── RELVADO com riscas","  CRX.stadium(sx,sz);\n")
CUT("  // ── BANCADAS — escalonadas","  // Estrada de acesso ao estadio")
CUT("  // ── RELVADO com riscas","  // Balizas — postes","  CRX.pitch(sx,sz);\n")
R("roadNS(sx,-68,100);","roadNS(sx,-59,118);")
# lojas históricas, porto
F("function historicShop(","function historicShop(x,z,col){CRX.hist(x,z,col);addCol(x,z,5,4);}")
R("mkP(720,-0.5,0,500,800,new THREE.MeshStandardMaterial({color:0x0a5a8a,roughness:0.04,metalness:0.2,transparent:true,opacity:0.88}));","")
i=s.index("(function(){\n  var waveMats=[");i2,j=span("(function(){\n  var waveMats=[");s=s[:i]+s[j+4:]
CUT("var portM=new THREE.MeshLambertMaterial","// ── BARREIRA DO MAR","CRX.port(480,-60);\n")
CUT("addCol(545,0,2,400);","// Colisões da estação","addCol(545,-204,2,195);addCol(545,204,2,195);addCol(757,-9.6,212,.3);addCol(757,9.6,212,.3);addCol(972,-204,1,195);addCol(972,204,1,195);addCol(757,-401,214,1);addCol(757,401,214,1);\nCRX.B(737,-1.1,0,466,2,19,0xb7b0a2);for(var _pz=520;_pz<970;_pz+=30)CRX.B(_pz,-1.4,0,4,1.6,22,0xa9a294);\n// margens do rio\naddCol(-94,94.5,80,.4);addCol(31,94.5,20,.4);addCol(285,94.5,215,.4);addCol(-94,222.5,80,.4);addCol(31,222.5,20,.4);addCol(285,222.5,215,.4);addCol(-175.5,158,.4,64);addCol(505.5,158,.4,64);\n// lago\naddCol(-131,799.5,120,.4);addCol(131,799.5,120,.4);addCol(-131,950.5,120,.4);addCol(131,950.5,120,.4);addCol(-250.5,875,.4,76);addCol(250.5,875,.4,76);\n// guardas das pontes\n[[0,60,260,9.2],[0,632,1108,9.2],[60,52,264,7.6]].forEach(function(g){[-1,1].forEach(function(q){addCol(g[0]+q*(g[3]+.2),(g[1]+g[2])/2,.05,(g[2]-g[1])/2);});});\n")
R("addCol(530,60,10,80);","addCol(530,80,10,66);")
# comboio
R("var sl=new THREE.Mesh(new THREE.BoxGeometry(3.2,0.18,0.9),sleepMat);\n    sl.position.set(TRX,0.09,tz); scene.add(sl);","mkB(TRX,0.09,tz,3.2,0.18,0.9,sleepMat);")
R("var ballast=new","if(1){mkB(TRX,-.55,158.5,9,1.05,128,mStone);[[-1],[1]].forEach(function(q){mkB(TRX+q[0]*4.3,.6,158.5,.14,1.1,128,sleepMat);});}\n  var ballast=new")
# trânsito
i=s.index("var aiCols=[");j=s.index("var aiCars=[];",i);s=s[:i]+"var aiCars=CRX.cars;"+s[j+len("var aiCars=[];"):]
F("function makeAiCar(","")
CUT("// Spawn 2-3 cars per route","// ═══════════════════════════════════════════════════════\n// FOOT POLICE")
# agentes a pé
F("function makeFootOfficer(ox,oz){","function makeFootOfficer(ox,oz){\n  ox+=8.6;oz+=8.6;var g=new THREE.Group(),p=CRX.person(2,{cSh:0x16305e,cPa:0x12182a,cSk:0xe0ac82,cHa:0x0d1a38,cSo:0x0c0c0e});g.add(p);p.position.y=.1;\n  g.position.set(ox,0,oz);g.rotation.y=Math.random()*6.28;scene.add(g);\n  footOfficers.push({g:g,p:p,x:ox,z:oz,ang:g.rotation.y,alertTimer:0,alerted:false});\n}")
R("fo.g.rotation.y=fo.ang+Math.sin(wt*0.3+fo.x)*0.4;","fo.g.visible=Math.abs(fo.x-px2)+Math.abs(fo.z-pz2)<190;if(!fo.g.visible)return;fo.g.rotation.y=fo.ang+Math.sin(wt*0.3+fo.x)*0.4;fo.p.userData.u.uE.value.y=Math.sin(wt*.7+fo.z)*.1;")
# peões
i=s.index("var npcColors=[");j=s.index("function updateNpcWalkers(){");s=s[:i]+"var npcWalkers=CRX.walkers;\n"+s[j:]
F("function updateNpcWalkers(){","function updateNpcWalkers(){}")
R("showMsg('💀 NPC ATINGIDO!',1500);","showMsg('😵 ACERTASTE NUM PEÃO!\\nA polícia vai saber...',1500);try{addWanted(1);}catch(e){}")
# polícia
i=s.index("var policeCars=[];\n(function(){");k=s.index("(function(){",i);i2,j=span("(function(){",k);s=s[:k]+"(function(){for(var pi=0;pi<3;pi++){var c=CRX.car(0xffffff,'pol',{far:30});c.g.visible=false;scene.add(c.g);policeCars.push({g:c.g,C:c,x:0,z:0,ang:0,active:false,lR:c.lR,lB:c.lB});}})();"+s[j+4:]
i=s.index("var _crashPoliceUnits=[];\n(function(){");k=s.index("(function(){",i);i2,j=span("(function(){",k);s=s[:k]+"(function(){for(var ci=0;ci<2;ci++){var c=CRX.car(0xffffff,8,{far:30});c.g.visible=false;scene.add(c.g);_crashPoliceUnits.push({g:c.g,C:c,active:false,x:0,z:0,ang:0,tx:0,tz:0,state:'approach',timer:0,lR:c.lR,lB:c.lB});}})();"+s[j+4:]
CUT("  var rc=new THREE.Group();\n  var rcol=raceAIColors[rai];","  // Stagger AIs on track","  var rC=CRX.car(raceAIColors[rai],['race','race2','race3'][rai%3],{far:30,dt:.3}),rc=rC.g;rC.u.uPl.value=(rai+1)/10;\n")
R("raceAIs.push({g:rc,","raceAIs.push({g:rc,C:rC,")
# boneco do jogador
R("// Aplicar personagem inicial ao arranque\napplyCharAppearance(0);","var wkP=CRX.dress(wkG,[wkArmRG]);wkArmRG.children.forEach(function(c){if(c!==gunGroup)c.visible=false;});wkArmRG.position.set(-.19,1.42,0);gunGroup.position.set(0,-.60,.05);\napplyCharAppearance(0);")
R("  // Proporções (escala do grupo)\n","  wkP.set(lk);\n  // Proporções (escala do grupo)\n")
R("  // Cabelo comprido\n  wkHairLong.visible=!!lk.hairLong;","  return;\n  // Cabelo comprido\n  wkHairLong.visible=!!lk.hairLong;")
R("function animateWalker(s,t){\n","function animateWalker(s,t){\n  wkP.walk(s,PASSO,hasPistola&&onFoot);wkArmRG.rotation.x=hasPistola&&onFoot?-1.5:0;gunGroup.visible=!!(hasPistola&&onFoot);wkG.position.y+=CRX.gy(wkX,wkZ)+CRX.gh(wkX,wkZ);return;\n")
R("p2WkG.visible=false; scene.add(p2WkG);\n","p2WkG.visible=false; scene.add(p2WkG);\nvar p2WkP=CRX.dress(p2WkG,[]).set({shirt:0x009933,pants:0x1c2a44,skin:0xe0ac82,hair:0x17100b,shoe:0x111111,cap:1});\n")
R("function animateP2Walker(s,t){\n","function animateP2Walker(s,t){\n  p2WkP.walk(s,PASSO);p2WkG.position.y=CRX.gy(p2WkX,p2WkZ)+CRX.gh(p2WkX,p2WkZ);return;\n")
# colisões
R("  for(var i=0;i<colBoxes.length;i++){\n    var b=colBoxes[i];\n    var dx=nx-b.x","  var _N=CRX.near(nx,nz);\n  for(var i=0;i<_N.length;i++){\n    var b=_N[i];\n    var dx=nx-b.x")
R("var cr=resolveCol(ncX,ncZ,busColR);","var cr=CRX.resCar(ncX,ncZ,ang,cd&&cd.isBus,spd*U2MS,1);")
R("var p2r=resolveCol(np2X,np2Z,2.2);","var p2r=CRX.resCar(np2X,np2Z,p2Ang,false,fisP2.spd*U2MS,2);")
R("var rr=resolveCol(nx,nz,2.2);","var rr=CRX.resCar(nx,nz,e.ang,false,e.spd*U2MS,3);")
s=s.replace("Math.max(-1800,Math.min(1000,","Math.max(-2060,Math.min(2060,").replace("Math.max(-1800,Math.min(1800,","Math.max(-2060,Math.min(2060,")
# alturas
CUT("      var onBridge1=cX>-11&&cX<11","      if(Math.abs(carGroup.position.y-tY)<0.05)","      var tY=CRX.gh(cX,cZ)+CRX.gy(cX,cZ)*.9;\n")
R("else carGroup.position.y+=(tY-carGroup.position.y)*0.3;","else carGroup.position.y+=(tY-carGroup.position.y)*0.5;",1)
CUT("    var p2tY=0;\n","    if(Math.abs(p2CarGroup.position.y-p2tY)","    var p2tY=CRX.gh(p2X,p2Z);\n")
CUT("    var tY=0;\n    if(e.x>-12","    e.g.position.y+=","    var tY=CRX.gh(e.x,e.z);\n")
# ciclo de trânsito antigo
CUT("  // AI traffic — só processar carros","  // raceAIs are updated inside","  var _px=onFoot?wkX:cX, _pz=onFoot?wkZ:cZ;\n  CRX.step(PASSO);\n\n")
i=s.index("    waveGroups.forEach(function(grp){");i2,j=span("waveGroups.forEach(function(grp){",i);s=s[:i]+s[j+2:]
# dia e noite
CUT("  // Aplicar fog (neblina) — FogExp2 usa density","  // Atualizar indicador de clima","")
CUT("  // Sky color\n","  // Expor a variável de chuva","  var _sp=(typeof inPlane!=='undefined'&&inPlane)?{x:plX,z:plZ}:(inBoat?{x:bpX,z:bpZ}:pp()); if(window._trailerFocus) _sp=window._trailerFocus;\n  CRX.light({hours:hours,weather:currentWeather,sun:sun,amb:ambLight,hemi:hemiLight,fill:fillLight,rim:rimLight,scene:scene,pos:_sp,quick:!window._crxLit});window._crxLit=1;\n")
R("var weatherTypes=['sunny','cloudy','rainy','foggy','stormy'];\n    currentWeather = weatherTypes[Math.floor(Math.random()*weatherTypes.length)];\n  }\n  \n  // Verificar","currentWeather='sunny';\n  }\n  \n  // Verificar")
R("var weatherTypes=['sunny','cloudy','rainy','foggy','stormy'];\n    currentWeather = weatherTypes[Math.floor(Math.random()*weatherTypes.length)];","var weatherTypes=['sunny','sunny','sunny','cloudy','cloudy','rainy','foggy','stormy'];\n    currentWeather = weatherTypes[Math.floor(Math.random()*weatherTypes.length)];")
R("if(gameHours >= weatherChangeTime + weatherChangeInterval){","if((gameHours-weatherChangeTime+24)%24 >= weatherChangeInterval){")
# desenhar
R("    renderer.render(scene,camera);\n    if(splitMode>0&&renderer2&&camera2) renderer2.render(scene,camera2);","    CRX.frame(d);")
R("    renderer.render(scene,tCam);","    CRX.frame(0,tCam);")
R("    sun.intensity=1.45; ambLight.intensity=0.62; hemiLight.intensity=0.45;","    ")
i=s.index("if(scene.fog&&scene.fog.color){ scene.fog.color.setHex(0xa9d0e4)");j=s.index("var fc=r.focus",i);s=s[:i]+s[j:]
i=s.index("sun.position.set(fc.x+120,190,fc.z+70);");j=s.index("CRX.frame(0,tCam);",i);s=s[:i]+"CRX.t.value+=dt/1000;CRX.tl.value+=dt/1000;CRX.traffic(dt/1000);CRX.light({hours:shot.h||10.5,weather:'sunny',sun:sun,amb:ambLight,hemi:hemiLight,fill:fillLight,rim:rimLight,scene:scene,pos:fc,quick:shot!==_ls});_ls=shot;\n    "+s[j:]
R("  var raceA=0;\n","  var raceA=0,_ls=null;\n")
R("tCam=new THREE.PerspectiveCamera(52,tW/tH,0.1,2400)","tCam=new THREE.PerspectiveCamera(52,tW/tH,0.3,3200)")
R("wSpin+=_mx/0.4;","wSpin+=_mx/(wheels.r||.33);")
R("wheels.length=0;\n  b.wheels.forEach(function(w){wheels.push(w);});","wheels.length=0;wheels.r=b.wheels.r;\n  b.wheels.forEach(function(w){wheels.push(w);});")
# qualidade
F("function setGraphicsQuality(q){","""function setGraphicsQuality(q){
  graphicsQuality=q;var X=CRX;
  X.S.q=q;X.S.scale=1;X.S.dn=0;X.nCars=[10,16,24,32,40][q];X.crowdN=[24,45,72,96,96][q];
  renderer.shadowMap.enabled=(q>=1);var sm=[512,1024,2048,2048,4096][q];X.shR=[60,70,95,110,130][q];
  var sc=sun.shadow.camera;sc.left=sc.bottom=-X.shR;sc.right=sc.top=X.shR;sc.updateProjectionMatrix();
  sun.shadow.mapSize.set(sm,sm);if(sun.shadow.map){ sun.shadow.map.dispose(); sun.shadow.map=null; }
  renderer.setPixelRatio([.75,1,Math.min(devicePixelRatio,1.5),Math.min(devicePixelRatio,2),Math.min(devicePixelRatio,2)][q]);
  camera.far=[700,1300,3200,3200,3200][q];X.S.fogK=[3,1.8,1,1,1][q];X.iFar=[190,300,520,800,1100][q];
  camera.updateProjectionMatrix();
  if(X.ready)showMsg('GRÁFICOS: '+['MUITO BAIXO','BAIXO','MÉDIO','ALTO','ULTRA'][q],1600);
  closeModal();
}""")
# fecho do mundo
R("(function(){\n  var tov=document.getElementById('trailer-overlay');","""CRX.col=colBoxes;CRX.me=function(){return window._trailerFocus||(inPlane?{x:plX,z:plZ}:inBoat?{x:bpX,z:bpZ}:pp());};
CRX.finish({scene:scene,col:colBoxes,addCol:addCol,grids:[{ns:nsAX,ew:ewAZ},{ns:nsBX,ew:ewBZ},{ns:nsCX,ew:ewCZ},{ns:nsDX,ew:ewDZ},{ns:nsEX,ew:ewEZ},{ns:nsFX,ew:ewFZ},{ns:nsGX,ew:ewGZ}],
 resv:[[70,-20,11,9],[130,-250,14,36],[185,420,32,24],[185,170,6,360],[-300,100,104,84],[300,-200,128,136],[-220,-345,34,46],[-340,-280,122,82],[0,-5000,122,82],[1840,-60,122,82],[-1840,-60,122,82],[RWY.A.x,-750,32,490],[RWY.C.x,-5400,32,400],[RWY.D.x,-530,32,490],[RWY.E.x,-530,32,490],[490,-70,60,70],[515,0,30,400]].concat(gasolineiraList.map(function(g){return [g.x,g.z,14,14];}))});
CRX.go();
/*CRX7*/
CRX.initEvents();
(function(){
  var tov=document.getElementById('trailer-overlay');""")
exec(open('patch2.py').read()) if __import__('os').path.exists('patch2.py') else None
if __name__=='__main__': open('out.html','w').write(s);print(len(s))
