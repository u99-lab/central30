// ═══════════ modelos numa só malha: avião, comboio, estação, barco, jogadores ═══════════
(function(X){
"use strict";
var B=function(){return X.B.apply(X,arguments);},CYL=new THREE.CylinderGeometry(1,1,1,16),BOX=new THREE.BoxGeometry(1,1,1),b=X.barra;X.CYL=CYL;
// corre fn e devolve um grupo com tudo o que ela desenhar (em vez de ir para o mundo)
X.cap=function(fn){var g=new THREE.Group(),sc=X.scene,bk=X.swapBK({});X.scene=g;fn(g);X.flush(g);X.swapBK(bk);X.scene=sc;return g;};
// sólido de 8 cantos: 4 em baixo + 4 em cima (mesma ordem, contra-relógio visto de cima)
function hexa(p,col,o){var F=[[3,2,1,0],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]],P=[],i;F.forEach(function(f){[0,1,2,0,2,3].forEach(function(k){var v=p[f[k]];P.push(v[0],v[1],v[2]);});});var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();X.G(g,new THREE.Matrix4(),col,o);}
X.hexa=hexa;
function asa(s,rx,ry,z0,z1,tx,ty,t0,t1,h,col,o){var a=[rx*s,ry,z0],q=[rx*s,ry,z1],c=[tx*s,ty,t1],d=[tx*s,ty,t0],l=s>0?[a,q,c,d]:[d,c,q,a];hexa(l.map(function(v,i){return [v[0],v[1]-(Math.abs(v[0])>rx+.1?h*.25:h*.5),v[2]];}).concat(l.map(function(v){return [v[0],v[1]+(Math.abs(v[0])>rx+.1?h*.25:h*.5),v[2]];})),col,o);}
// ── avião de passageiros (nariz em +z, chão em y=0 com trem) ──
X.airliner=function(cor,trem){return X.cap(function(){var W=0xf1f3f5,y=3.2,G={r:.35};
  var pr=[[0,15.4],[.42,15.1],[.85,14.4],[1.22,13.2],[1.5,11.4],[1.6,9.5],[1.6,-5],[1.45,-8],[1.05,-11],[.5,-13.4],[.12,-14.4],[0,-14.5]].map(function(q){return new THREE.Vector2(q[0],q[1]);}).reverse();
  var lg=new THREE.LatheGeometry(pr,20);X.G(lg,X.M(0,y,0,Math.PI/2,0,0,1,1,1),W,G);
  [1,-1].forEach(function(s){asa(s,1.2,y-.75,4.6,-1.9,15.6,y+.35,-2.7,-4.4,.62,0xdfe3e7,G);asa(s,15.5,y+.35,-2.8,-4.4,16.1,y+2.1,-4.2,-5.2,.24,cor,G);asa(s,.4,y+.9,-10.3,-13.2,5.6,y+1.25,-12.6,-14,.3,0xdfe3e7,G);
    X.G(new THREE.CylinderGeometry(.98,.78,3.6,16),X.M(s*5.6,y-1.65,3.1,Math.PI/2,0,0,1,1,1),cor,G);X.G(new THREE.CylinderGeometry(.84,.84,.1,16),X.M(s*5.6,y-1.65,4.92,Math.PI/2,0,0,1,1,1),0x15181c,{r:.4,m:1});X.G(new THREE.CylinderGeometry(.16,.3,.34,10),X.M(s*5.6,y-1.65,5.0,Math.PI/2,0,0,1,1,1),0xb8bdc2,{r:.3,m:1});X.G(new THREE.CylinderGeometry(.5,.28,1.2,12),X.M(s*5.6,y-1.65,.8,Math.PI/2,0,0,1,1,1),0x6b7075,{r:.4,m:1});B(s*5.6,y-.75,2.1,.2,.9,2.4,0xdfe3e7,G);
    for(var i=0;i<26;i++)X.G(BOX,X.M(s*1.545,y+.46,9.6-i*.62,0,0,s*.28,.07,.36,.24),0x10161c,{r:.05});
    B(s*1.585,y+.02,2.2,.05,.2,15,cor,G);[9.9,-5.4].forEach(function(z){B(s*1.52,y+.1,z,.09,1.45,.74,0xe4e7ea,{r:.5});});
    X.G(new THREE.BoxGeometry(.6,.42,.1),X.M(s*.42,y+.72,13.72,-.75,s*.35,0,1,1,1),0x10161c,{r:.03});X.G(new THREE.BoxGeometry(.5,.36,.1),X.M(s*.93,y+.66,13.3,-.6,s*.95,0,1,1,1),0x10161c,{r:.03});
    B(s*16.1,y+.4,-3.6,.2,.2,.3,s>0?0x18ff4a:0xff2418,{e:3});
    if(trem){B(s*2.1,1.5,-.4,.26,2.2,.26,0xaab0b5,{m:1,r:.4});[-.75,.15].forEach(function(z){X.G(CYL,X.M(s*2.1,.55,z,0,0,Math.PI/2,.55,.7,.55),0x17181a);X.G(CYL,X.M(s*2.1,.55,z,0,0,Math.PI/2,.26,.74,.26),0xb0b5ba,{m:1,r:.4});});}});
  // leme
  hexa([[-.18,y+1.1,-9.6],[-.12,y+.9,-13.6],[.12,y+.9,-13.6],[.18,y+1.1,-9.6],[-.07,y+6.2,-13],[-.05,y+6.2,-14.9],[.05,y+6.2,-14.9],[.07,y+6.2,-13]],cor,G);
  B(0,y+1.68,2,.14,.3,.4,0xff2418,{e:2.4});if(trem){B(0,1.4,10.4,.2,1.9,.2,0xaab0b5,{m:1,r:.4});[-.24,.24].forEach(function(x){X.G(CYL,X.M(x,.42,10.4,0,0,Math.PI/2,.42,.24,.42),0x17181a);});}});};
// ── comboio (frente em +z), mesmo comprimento do antigo ──
X.train=function(){return X.cap(function(){var V=0xb51d26,C=0xe9ecee,D=0x15181c,G={r:.35};
  function rodas(z,n){for(var i=0;i<n;i++)[-1,1].forEach(function(s){X.G(CYL,X.M(s*.86,.5,z+(i-(n-1)/2)*2.2,0,0,Math.PI/2,.5,.2,.5),0x77706a,{m:1,r:.45});});B(0,.72,z,2.1,.55,n*2.1,0x2b2e32);}
  function caixa(z,L,frente){hexa([[-1.5,.9,z+L/2],[-1.5,.9,z-L/2],[1.5,.9,z-L/2],[1.5,.9,z+L/2],[-1.62,3.1,z+L/2],[-1.62,3.1,z-L/2],[1.62,3.1,z-L/2],[1.62,3.1,z+L/2]].map(function(v){return v;}).reverse().slice(4).reverse().concat([[-1.62,3.1,z+L/2],[-1.62,3.1,z-L/2],[1.62,3.1,z-L/2],[1.62,3.1,z+L/2]]),C,G);
    hexa([[-1.62,3.1,z+L/2],[-1.62,3.1,z-L/2],[1.62,3.1,z-L/2],[1.62,3.1,z+L/2],[-1.0,4.35,z+L/2],[-1.0,4.35,z-L/2],[1.0,4.35,z-L/2],[1.0,4.35,z+L/2]],0xc9ced2,G);
    [-1,1].forEach(function(s){X.G(BOX,X.M(s*1.6,2.75,z,0,0,-s*.05,.06,1.05,L-1.6),D,{r:.05});X.G(BOX,X.M(s*1.565,1.72,z,0,0,-s*.05,.07,.42,L-.2),V,G);X.G(BOX,X.M(s*1.53,1.18,z,0,0,-s*.05,.07,.16,L-.2),0x2e8a4a,G);for(var i=-1;i<=1;i+=2){X.G(BOX,X.M(s*1.6,2.3,z+i*L*.3,0,0,-s*.05,.1,2.3,1.35),0xd7dbde,G);X.G(BOX,X.M(s*1.625,2.75,z+i*L*.3,0,0,-s*.05,.1,.9,.9),D,{r:.05});}
      for(i=0;i<Math.floor(L/2);i++)X.G(BOX,X.M(s*1.62,2.75,z-L/2+1.4+i*2,0,0,-s*.05,.05,1.05,.12),C,G);});B(0,2.75,z,2.7,.5,L-2,0xffe6bd,{e:.7});
    [-L*.28,L*.12].forEach(function(q){B(0,4.5,z+q,1.5,.34,2.6,0x9aa1a7);});}
  // cabina aerodinâmica
  caixa(-1.4,7.4);hexa([[-1.5,.7,2.3],[1.5,.7,2.3],[.95,.7,9.6],[-.95,.7,9.6]].reverse().concat([[-1.62,3.1,2.3],[1.62,3.1,2.3],[1.1,1.9,10],[-1.1,1.9,10]].reverse()),C,G);
  hexa([[-1.62,3.1,2.3],[1.62,3.1,2.3],[1.1,1.9,10],[-1.1,1.9,10]].reverse().concat([[-1,4.35,2.3],[1,4.35,2.3],[.72,2.45,9.3],[-.72,2.45,9.3]].reverse()),V,G);
  X.G(BOX,X.M(0,3.62,5.9,.266,0,0,1.5,.12,3.1),D,{r:.03});[-1,1].forEach(function(s){B(s*.72,1.72,9.95,.5,.2,.22,0xfffbe8,{e:3});});B(0,1.0,9.7,2,.5,.9,0x24272b);
  rodas(-3.4,2);rodas(4.4,2);b([0,4.4,-3.4],[0,5.5,-2.3],.09,0x8a9096);b([0,5.5,-2.3],[0,6.2,-3.3],.07,0x8a9096);B(0,6.22,-3.3,1.7,.06,.2,0x55595e);
  [-14.2,-30.2,-46.2].forEach(function(z,i){caixa(z,15.3);rodas(z+5,2);rodas(z-5,2);B(0,2.4,z+8,2.3,2.8,.8,0x1c1e21);if(i===2)[-1,1].forEach(function(s){B(s*1.1,1.7,z-7.68,.3,.2,.08,0xff1c10,{e:2.6});});});});};
// ── estação com azulejos, relógio e cais ──
X.station=function(x,z){var a=function(p,y,q,w,h,d,c,o){X.B(x+p,y,z+q,w,h,d,c,o);},i,s,p,W=0xf1ece0,A=0x2a5a94,P=0xcfc6b2;
  a(0,.5,0,46.4,1,22.4,0xa9a192);a(0,5.6,0,45.4,9.4,21.4,W);a(0,10.6,0,47,.6,23,P);a(0,7,0,18,14,23.6,W);a(0,14.3,0,19.4,.7,25,P);
  hexa([[x-23,10.9,z+11],[x+23,10.9,z+11],[x+23,10.9,z-11],[x-23,10.9,z-11],[x-17,14,z+.6],[x+17,14,z+.6],[x+17,14,z-.6],[x-17,14,z-.6]],0xb5563a,{});
  hexa([[x-9.4,14.6,z+12.2],[x+9.4,14.6,z+12.2],[x+9.4,14.6,z-12.2],[x-9.4,14.6,z-12.2],[x-5,17.6,z+3],[x+5,17.6,z+3],[x+5,17.6,z-3],[x-5,17.6,z-3]],0xb5563a,{});
  [1,-1].forEach(function(s){
    for(i=0;i<8;i++){var p=(i<4?-20.6+i*3.6:9.8+(i-4)*3.6);a(p,4.1,s*10.75,2.1,5.8,.12,0x18242c,{r:0});a(p,7.4,s*10.8,2.6,.4,.3,P);a(p,4.1,s*10.82,.12,5.8,.08,W);a(p,5.2,s*10.82,2.1,.12,.08,W);if(i%4<3)a(p+1.8,2.6,s*10.76,1.0,3.0,.1,A,{r:.25});a(p,8.8,s*10.76,3.2,1.1,.1,A,{r:.25});}
    for(i=0;i<3;i++){p=-5.4+i*5.4;a(p,4,s*11.86,3.4,6.2,.14,0x18242c,{r:0});a(p,7.4,s*11.9,4,.5,.4,P);X.G(new THREE.CylinderGeometry(1.7,1.7,.14,20,1,false,-Math.PI/2,Math.PI),X.M(x+p,7.6,z+s*11.87,Math.PI/2,0,s>0?Math.PI:0,1,1,1),0x18242c,{r:0});a(p-1.1,3.4,s*11.95,.1,5,.1,0xcaa24a,{m:1});a(p+1.1,3.4,s*11.95,.1,5,.1,0xcaa24a,{m:1});}
    [-8.2,-2.7,2.7,8.2].forEach(function(p){a(p,6.6,s*12,.9,13,.5,P);});[-6.6,6.6].forEach(function(p){a(p,11.6,s*11.86,2.6,3.2,.1,A,{r:.25});});
    X.G(CYL,X.M(x,11.9,z+s*11.95,Math.PI/2,0,0,1.5,.3,1.5),0x3a3d42);X.G(CYL,X.M(x,11.9,z+s*12.08,Math.PI/2,0,0,1.32,.12,1.32),0xfffdf2,{e:.55});for(i=0;i<12;i++)a(Math.sin(i*.5236)*1.1,11.9+Math.cos(i*.5236)*1.1,s*12.16,.08,.08,.04,0x111111);X.G(BOX,X.M(x+s*.25,12.15,z+s*12.18,0,0,-s*.8,.09,.75,.04),0x111111);X.G(BOX,X.M(x-s*.1,12.35,z+s*12.18,0,0,s*.2,.07,1,.04),0x111111);});
  X.sign('CENTRAL',x,9.35,z+12.25,9,1.15,0,'#173f6d','#ffffff',.6);X.sign('ESTAÇÃO CENTRAL',x,9.35,z-12.25,12,1.15,Math.PI,'#173f6d','#ffffff',.6);
  // cais coberto
  a(0,.4,22,60,.8,14,0xb3aca0);a(0,.83,16,60,.05,.5,0xf0c62a);a(0,.83,28.3,60,.05,.5,0xf0c62a);for(i=-3;i<=3;i++){a(i*8.6,3.4,22,.34,5.4,.34,0x23483a,{m:1,r:.5});b([x+i*8.6,4.6,z+22],[x+i*8.6,6.1,z+17],.14,0x23483a);b([x+i*8.6,4.6,z+22],[x+i*8.6,6.1,z+27],.14,0x23483a);a(i*8.6,5.7,22,.12,.12,3,0xfff2d2,{e:1.6});}
  hexa([[x-29,6.1,z+28.4],[x+29,6.1,z+28.4],[x+29,6.1,z+22],[x-29,6.1,z+22],[x-29,6.3,z+28.4],[x+29,6.3,z+28.4],[x+29,6.9,z+22],[x-29,6.9,z+22]],0x33584a,{r:.5});hexa([[x-29,6.1,z+22],[x+29,6.1,z+22],[x+29,6.1,z+15.6],[x-29,6.1,z+15.6],[x-29,6.9,z+22],[x+29,6.9,z+22],[x+29,6.3,z+15.6],[x-29,6.3,z+15.6]],0x33584a,{r:.5});
  for(i=0;i<6;i++){p=-23+i*9;if(Math.abs(p)<3)continue;a(p,1.25,22,2.2,.1,.6,0x8a5c34);a(p,1.6,22.28,2.2,.5,.08,0x8a5c34);a(p,1,22,.1,.5,.5,0x2a2d31);}X.sign('CIDADE B',x-13,4.9,z+22,4.6,.8,0,'#173f6d','#ffffff',.7);X.sign('CIDADE A',x+13,4.9,z+22,4.6,.8,Math.PI,'#173f6d','#ffffff',.7);};
// ── iate de recreio (proa em +z) ──
X.boat=function(){return X.cap(function(){var W=0xf4f5f3,N=0x16304f,G={r:.25};
  hexa([[-1.5,-.7,-4.8],[-1.2,-.7,2.6],[1.2,-.7,2.6],[1.5,-.7,-4.8]].concat([[-1.95,.75,-4.9],[-1.75,.95,2.8],[1.75,.95,2.8],[1.95,.75,-4.9]]).reverse().reverse(),N,G);
  hexa([[-1.2,-.7,2.6],[-.05,-.4,5.4],[.05,-.4,5.4],[1.2,-.7,2.6],[-1.75,.95,2.8],[-.1,1.25,6.4],[.1,1.25,6.4],[1.75,.95,2.8]],N,G);
  B(0,.8,-1,3.7,.12,7.8,0xa97a48);hexa([[-1.75,.95,2.8],[-.1,1.25,6.4],[.1,1.25,6.4],[1.75,.95,2.8],[-1.7,1.05,2.8],[-.1,1.35,6.3],[.1,1.35,6.3],[1.7,1.05,2.8]],W,G);
  [-1,1].forEach(function(s){B(s*1.85,.92,-1,.16,.34,7.8,W,G);B(s*1.83,1.5,-1.2,.05,.05,6.6,0xc8ccd0,{m:1,r:.25});for(var i=0;i<5;i++)B(s*1.83,1.25,-4.4+i*1.6,.05,.5,.05,0xc8ccd0,{m:1,r:.25});});
  hexa([[-1.35,.86,-1.2],[-1.35,.86,2.6],[1.35,.86,2.6],[1.35,.86,-1.2],[-1.2,1.75,-1.2],[-1.15,1.75,1.9],[1.15,1.75,1.9],[1.2,1.75,-1.2]],W,G);
  hexa([[-1.2,1.75,-1.2],[-1.15,1.75,1.9],[1.15,1.75,1.9],[1.2,1.75,-1.2],[-1.05,2.45,-1.1],[-1,2.45,1.1],[1,2.45,1.1],[1.05,2.45,-1.1]],0x10181e,{r:.04});B(0,2.52,-.1,2.5,.12,2.9,W,G);b([0,2.6,-.6],[0,3.9,-.9],.07,0xc8ccd0);B(0,3.9,-.9,.12,.12,.12,0xfffbe0,{e:2.5});
  B(0,1.15,-3.6,2.6,.5,.8,0xd9d3c4);B(0,1.55,-3.95,2.6,.5,.16,0xd9d3c4);B(0,.7,-5.2,.6,1.1,.55,0x1c1f23,{r:.3});B(0,.0,-5.3,.2,.9,.3,0x55595e,{m:1});});};
// ── jogadores de futebol ──
X.footballer=function(x,z,sh,so,home,role){var g=new THREE.Group(),SK=[0xe0ac82,0xc68a5e,0x8d5a3a,0xf1c9a5],m=X.person(0,{cSh:sh,cPa:so,cSk:SK[Math.random()*4|0],cHa:[0x17100b,0x3a2415,0x6b4526][Math.random()*3|0],cSo:0x111111});m.geometry=X.personGeo(0,1);m.castShadow=false;g.add(m);g.position.set(x,.02,z);X.scene.add(g);var J=function(){return new THREE.Object3D();};
  var p={g:g,m:m,x:x,z:z,ang:0,phase:Math.random()*6.28,isHome:home,role:role||'field',aLG:J(),aRG:J(),lLG:J(),lRG:J(),sLG:J(),sRG:J(),kickTimer:0,celebrating:false,celebTimer:0,baseX:x,baseZ:z,px:x,pz:z,ph:0,am:0};X.FT.push(p);return p;};X.FT=[];
X.ftStep=function(dt){var me=X.me(),n=Math.abs(me.x+300)<190&&Math.abs(me.z-100)<190;X.FT.forEach(function(p){p.g.visible=n;if(!n)return;var v=Math.hypot(p.x-p.px,p.z-p.pz)/Math.max(dt,.001);p.px=p.x;p.pz=p.z;p.am+=(Math.min(1,v/4)-p.am)*.15;p.ph+=dt*(p.am>.05?5+Math.min(v,8)*1.1:0);p.m.walk(p.ph,p.am,Math.max(0,Math.min(1,(v-2.5)/3)));});};
})(CRX);
