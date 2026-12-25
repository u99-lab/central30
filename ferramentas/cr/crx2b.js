// ═══════════ terreno, rio, edifícios especiais e fecho do mundo ═══════════
(function(X){
"use strict";
var FL=[[-480,505,-660,760],[505,1010,-430,430],[-275,275,745,1540],[430,960,470,960],[1280,2070,-430,270],[-2070,-1280,-430,270],[-280,280,-5110,-4520],[-460,-364,-1290,-250],[-112,0,-5790,-4850],[1860,1965,-1060,0],[-1965,-1860,-1060,0],[960,1300,-34,34],[-1300,-470,-34,34],[-34,34,-4560,-640],[-1640,-1560,-400,-300],[60,140,1460,1540]];
var NOI=[];(function(){var R=X.rnd(777);for(var i=0;i<4096;i++)NOI.push(R());})();
function vn(x,z){var i=Math.floor(x),j=Math.floor(z),f=x-i,g=z-j;f=f*f*(3-2*f);g=g*g*(3-2*g);function n(a,b){return NOI[((a&63)*64+(b&63))];}return (n(i,j)*(1-f)+n(i+1,j)*f)*(1-g)+(n(i,j+1)*(1-f)+n(i+1,j+1)*f)*g;}
function raw(x,z){var d=1e9;for(var i=0;i<FL.length;i++){var r=FL[i],dx=Math.max(r[0]-x,0,x-r[1]),dz=Math.max(r[2]-z,0,z-r[3]),q=Math.sqrt(dx*dx+dz*dz);if(q<d)d=q;}if(d<12)return 0;
  var m=Math.min(1,(d-12)/420);m=m*m*(3-2*m);var far=Math.max(0,Math.max(Math.abs(x)-2100,z-1650,-5950-z))/1500;var h=vn(x/260,z/260)*.62+vn(x/110+9,z/110+4)*.24+vn(x/47+3,z/47)*.09;h=h*h*1.25;return m*h*(64+Math.min(1,far)*330);}
// linhas da grelha (com os cortes do rio e do mar lá dentro)
function lines(a,b,st,cuts){var L=[];for(var v=a;v<=b;v+=st)L.push(v);cuts.forEach(function(c){var k=0;L.forEach(function(q,i){if(Math.abs(q-c)<Math.abs(L[k]-c))k=i;});L[k]=c;});return L;}
var GX=lines(-4200,4200,50,[-250,-175,250,505,970]),GZ=lines(-7800,3400,50,[95,222,-400,400,800,950]),HH=null;
function hole(cx,cz){return (cx>-175&&cx<505&&cz>95&&cz<222)||(cx>505&&cx<970&&cz>-400&&cz<400)||(cx>-250&&cx<250&&cz>800&&cz<950);}
X.buildTerrain=function(scene){var nx=GX.length,nz=GZ.length;HH=new Float32Array(nx*nz);for(var i=0;i<nx;i++)for(var j=0;j<nz;j++)HH[i*nz+j]=raw(GX[i],GZ[j]);
  var S=14;for(var a=0;a<nx-1;a+=S)for(var b=0;b<nz-1;b+=S){var P=[],N=[],I=[],id={};
    var v=function(i,j){var k=i*1000+j;if(id[k]!==undefined)return id[k];var h=HH[i*nz+j];P.push(GX[i],h-.03,GZ[j]);var hx=(HH[Math.min(nx-1,i+1)*nz+j]-HH[Math.max(0,i-1)*nz+j])/100,hz=(HH[i*nz+Math.min(nz-1,j+1)]-HH[i*nz+Math.max(0,j-1)])/100,l=Math.sqrt(hx*hx+hz*hz+1);N.push(-hx/l,1/l,-hz/l);return id[k]=P.length/3-1;};
    for(i=a;i<Math.min(nx-1,a+S);i++)for(j=b;j<Math.min(nz-1,b+S);j++){if(hole((GX[i]+GX[i+1])/2,(GZ[j]+GZ[j+1])/2))continue;var p=v(i,j),q=v(i+1,j),r=v(i+1,j+1),s=v(i,j+1);I.push(p,s,q,q,s,r);}
    if(!I.length)continue;var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);g.computeBoundingSphere();var m=new THREE.Mesh(g,X.ground('grass',-1));m.receiveShadow=true;m.renderOrder=-5;m.matrixAutoUpdate=false;m.name='crx:terreno';scene.add(m);}
  // água
  [[165,158.5,680,127],[737.5,0,465,800],[0,875,500,150]].forEach(function(q){var w=new THREE.Mesh(new THREE.PlaneGeometry(q[2]+2,q[3]+2),X.water());w.rotation.x=-Math.PI/2;w.position.set(q[0],-.55,q[1]);w.receiveShadow=true;w.renderOrder=-4;scene.add(w);});
  // muros do cais do rio
  var st=0xb9b2a4;[[165,94.6,682,1],[165,222.4,682,1],[-175.4,158.5,1,128],[0,799.6,502,1],[0,950.4,502,1],[-250.4,875,1,150],[250.4,875,1,150]].forEach(function(q){var L=Math.max(q[2],q[3]),n=Math.ceil(L/80);for(var i=0;i<n;i++){var o=(i+.5)/n*L-L/2;X.B(q[0]+(q[2]>q[3]?o:0),-.75,q[1]+(q[2]>q[3]?0:o),q[2]>q[3]?L/n:1,2.2,q[2]>q[3]?1:L/n,st,{r:.9});}});
  };
X.hy=function(x,z){if(!HH)return 0;for(var i=0;i<FL.length;i++){var r=FL[i];if(x>r[0]-10&&x<r[1]+10&&z>r[2]-10&&z<r[3]+10)return 0;}
  var a=0,b=GX.length-1,m;while(b-a>1){m=a+b>>1;if(GX[m]<=x)a=m;else b=m;}var i0=a;a=0;b=GZ.length-1;while(b-a>1){m=a+b>>1;if(GZ[m]<=z)a=m;else b=m;}var j0=a,nz=GZ.length,u=(x-GX[i0])/(GX[i0+1]-GX[i0]),w=(z-GZ[j0])/(GZ[j0+1]-GZ[j0]);u=Math.max(0,Math.min(1,u));w=Math.max(0,Math.min(1,w));
  var p=HH[i0*nz+j0],q=HH[(i0+1)*nz+j0],r2=HH[(i0+1)*nz+j0+1],s=HH[i0*nz+j0+1];return Math.max(0,(u+w<=1?p+(q-p)*u+(s-p)*w:r2+(s-r2)*(1-u)+(q-r2)*(1-w))-.03);};
X.inHole=hole;
// ── letreiros de texto ──
var SG={};
X.sign=function(txt,x,y,z,w,h,ry,bg,fg,em){var c=document.createElement('canvas'),k=Math.max(2,Math.round(w/h*2)/2);c.height=128;c.width=Math.min(1024,Math.round(128*k));var g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,128);g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=5;g.strokeRect(5,5,c.width-10,118);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';var fs=84;do{g.font='800 '+fs+'px "Segoe UI","Helvetica Neue",Arial,sans-serif';fs-=4;}while(g.measureText(txt).width>c.width-44&&fs>16);g.fillText(txt,c.width/2,69);
  var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=X.aniso||4;var m=new THREE.MeshStandardMaterial({map:t,roughness:.4,emissive:0xffffff,emissiveMap:t,emissiveIntensity:em===undefined?.35:em});X.SIGNS.push(m);
  var q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);q.position.set(x+Math.sin(ry)*.04,y,z+Math.cos(ry)*.04);q.rotation.y=ry;q.matrixAutoUpdate=false;q.updateMatrix();X.scene.add(q);X.B(x-Math.sin(ry)*.09,y,z-Math.cos(ry)*.09,w+.16,h+.16,.2,0x1a1c20,{r:.4,m:1,ry:ry});return q;};
X.SIGNS=[];
function T(x,z,ry){var s=Math.sin(ry),c=Math.cos(ry);return function(a,b){return [x+a*c+b*s,z-a*s+b*c];};}
function bx(t,ry,a,y,b,w,h,d,col,o){var p=t(a,b);o=Object.assign({ry:ry},o||{});X.B(p[0],y,p[1],w,h,d,col,o);}
var GLS={r:0,m:0};
function glass(t,ry,a,y,b,w,h,lit){ // montra: caixa escura com interior iluminado
  bx(t,ry,a,y,b,w,h,.08,0x10171c,{r:0});if(lit){bx(t,ry,a,y+h*.36,b+.05,w*.96,.07,.02,0xffe2b0,{e:2.2});}}
function mesa(t,ry,a,b,u){bx(t,ry,a,.74,b,.8,.05,.8,0xe8e4da);bx(t,ry,a,.37,b,.07,.7,.07,0x3a3d40,{m:1,r:.4});[[-.75,0],[.75,0]].forEach(function(q){bx(t,ry,a+q[0],.45,b,.42,.05,.42,0xb5753a);bx(t,ry,a+q[0]*1.27,.72,b,.05,.5,.42,0xb5753a);bx(t,ry,a+q[0],.22,b,.3,.44,.3,0x2a2d30);});
  if(u){var p=t(a,b);X.G(new THREE.ConeGeometry(1.35,.5,8),X.M(p[0],2.45,p[1],0,ry,0),u);bx(t,ry,a,1.4,b,.06,2,.06,0xe8e4da);}}
var CF=['CAFÉ CENTRAL','PASTELARIA LUA','CAFÉ DO RIO','O CANTINHO','BICA QUENTE','CAFÉ JARDIM','PÃO & CIA','ESPLANADA SOL','CAFÉ DA PRAÇA'],nc=0;
X.cafe=function(x,z,ry){ry=ry||0;var t=T(x,z,ry),k=nc++,R=X.rnd(k*31+7),wl=[0xe9d9bd,0xd8a28a,0xbfd0c4,0xe7c987][k%4],aw=[0x8f241d,0x1f5c46,0x24477a,0x5a2c50][k%4];
  bx(t,ry,0,2.6,-.4,9,5.2,6.2,wl);bx(t,ry,0,5.35,-.4,9.5,.3,6.7,0xf1ebdd);bx(t,ry,0,5.75,-.4,9.1,.5,6.3,0xd8ccb4);bx(t,ry,0,.25,-.36,9.08,.5,6.28,0x5b4a3c);
  [-2.9,2.9].forEach(function(a){bx(t,ry,a,1.95,2.71,2.75,2.55,.10,0x4a3325);glass(t,ry,a,1.95,2.76,2.5,2.3,1);bx(t,ry,a,1.95,2.82,.07,2.3,.05,0x4a3325);});
  bx(t,ry,0,1.5,2.71,1.7,3.0,.12,0x4a3325);glass(t,ry,0,1.6,2.77,1.3,2.5,1);bx(t,ry,.45,1.35,2.86,.06,.7,.06,0xd6b25a,{m:1,r:.25});
  for(var i=0;i<14;i++){var a=-4.2+i*8.4/13;var p=t(a,3.45);X.G(BX,X.M(p[0],3.42,p[1],.42,ry,0,.646,.06,1.75),i%2?0xf3eee2:aw,{ds:1});}
  var s=t(0,2.9);X.sign(CF[k%CF.length],s[0],4.45,s[1],6.2,.85,ry,['#3a1512','#12382b','#14294a','#351a30'][k%4],'#ffe9c4',.5);
  [-3.2,0,3.2].forEach(function(a,i){mesa(t,ry,a,5.6,i%2?0:aw);});[-4.5,4.5].forEach(function(a){bx(t,ry,a,.35,4.4,.6,.7,.6,0x6d4a34);var p=t(a,4.4);X.G(SPH,X.M(p[0],1.05,p[1],0,0,0,.55),0x39692d);});};
var BX=new THREE.BoxGeometry(1,1,1),SPH=new THREE.IcosahedronGeometry(1,1),CY=new THREE.CylinderGeometry(1,1,1,14),ns=0;
X.supermarket=function(x,z,ry){ry=ry||0;var t=T(x,z,ry),k=ns++,c=[0x0f6a3c,0xb3231b,0x17539b][k%3];
  bx(t,ry,0,3.6,0,18,7.2,14,0xe6e4de);bx(t,ry,0,.4,0,18.1,.8,14.1,0x6a6d70);bx(t,ry,0,7.35,0,18.6,.35,14.6,0xcfcdc6);bx(t,ry,0,6.0,7.06,18.2,1.9,.35,c);
  glass(t,ry,0,2.4,7.06,16.4,3.6,1);for(var i=0;i<=8;i++)bx(t,ry,-8.2+i*2.05,2.4,7.12,.09,3.7,.08,0xd2d6d8,{m:1,r:.35});bx(t,ry,0,2.6,7.14,4.3,.08,.08,0xd2d6d8,{m:1,r:.35});
  bx(t,ry,0,4.55,8.3,18.4,.22,2.7,0xf2f0ea);[-8.6,8.6].forEach(function(a){bx(t,ry,a,2.2,9.4,.18,4.5,.18,0x8a8e92,{m:1,r:.4});});
  var s=t(0,7.3);X.sign(['MERCADO VERDE','SUPER CIDADE','MERCADO AZUL'][k%3],s[0],6.0,s[1],11,1.5,ry,['#0f5a34','#9d1d16','#134a8a'][k%3],'#ffffff',.6);
  for(i=0;i<4;i++){bx(t,ry,-7+i*.62,.62,8.2,.5,.42,.85,0xb8bcc0,{m:1,r:.3});bx(t,ry,-7+i*.62,1.0,7.8,.5,.05,.05,c);}
  [[-5,0],[2,-3],[5,2]].forEach(function(q){bx(t,ry,q[0],8.1,q[1],2.2,1.2,1.8,0xb4b8ba);});
  // sacos e fruta à porta
  [3.6,5.2,6.8].forEach(function(a,i){bx(t,ry,a,.45,8.1,1.35,.9,.9,0x9a6a3a);for(var q=0;q<10;q++){var p=t(a-.5+(q%5)*.25,7.9+(q/5|0)*.32);X.G(SPH,X.M(p[0],.98,p[1],0,0,0,.13),[0xc8321e,0xe08a1c,0x6ea32a][i]);}});};
X.gas=function(x,z,ry){ry=ry||0;var t=T(x,z,ry);bx(t,ry,0,.08,0,20,.16,15,0x8c8a86);
  bx(t,ry,0,5.3,1.5,17,.9,9,0xf2f1ec);bx(t,ry,0,5.3,1.5,17.15,.42,9.15,0xe0641a);bx(t,ry,0,4.83,1.5,16,.05,8,0xffffff,{e:1.6});[[-5.5,1.5],[5.5,1.5]].forEach(function(q){bx(t,ry,q[0],2.5,q[1],.5,4.8,.5,0xd8dadc);bx(t,ry,q[0],.25,q[1],1.4,.3,3.6,0xb9b6ae);
    [-1.1,1.1].forEach(function(o){bx(t,ry,q[0],1.15,q[1]+o,.75,1.7,.55,0xf0f0ee);bx(t,ry,q[0],1.75,q[1]+o,.78,.42,.58,0x13283c,{e:.6});bx(t,ry,q[0],.55,q[1]+o,.78,.35,.58,0xe0641a);bx(t,ry,q[0]+.42,1.2,q[1]+o,.08,.55,.12,0x15171a);});});
  bx(t,ry,0,1.9,-5.4,12,3.8,3.6,0xe9e6de);bx(t,ry,0,3.95,-5.4,12.4,.3,4,0xe0641a);glass(t,ry,0,1.7,-3.58,10.5,2.4,1);for(var i=0;i<=5;i++)bx(t,ry,-5.2+i*2.08,1.7,-3.5,.08,2.5,.06,0xc8ccd0,{m:1});
  var s=t(0,-3.35);X.sign('LOJA · CAFÉ',s[0],3.45,s[1],4.4,.6,ry,'#c9540f','#ffffff',.6);var p=t(8.8,6.3);X.B(p[0],3,p[1],.3,6,.3,0xc8ccd0,{m:1,r:.4});X.sign('⛽ 1.72',p[0]+Math.sin(ry)*.2,5.4,p[1]+Math.cos(ry)*.2,2.6,1.7,ry,'#c9540f','#ffffff',.9);X.sign('ENERGIA+',p[0]+Math.sin(ry)*.2,3.9,p[1]+Math.cos(ry)*.2,2.6,.9,ry,'#1c1f24','#ffcf8a',.7);};
X.house=function(x,z){var t=T(x,z,0),b=function(a,y,c,w,h,d,col,o){bx(t,0,a,y,c,w,h,d,col,o);};
  b(0,3.2,-1,14,6.4,10,0xf0e8d8);b(0,.35,-1,14.12,.7,10.12,0x8a8478);b(0,6.5,-1,14.9,.25,10.9,0xf7f3ea);X.hip(x,z-1,15.4,11.4,6.62,3.1);
  b(3.4,8.6,-2.4,1,3,1,0xe2d6c0);b(3.4,10.2,-2.4,1.25,.2,1.25,0x9a4a2c);
  [-4.4,4.4].forEach(function(a){[1.9,4.9].forEach(function(y){b(a,y,4.02,2.5,1.75,.12,0xf9f6ef);glass(t,0,a,y,4.06,2.1,1.4,1);b(a,y,4.13,.07,1.4,.05,0xf9f6ef);b(a,y-1,4.18,2.8,.14,.4,0xd9d0be);[-1.6,1.6].forEach(function(o){b(a+o,y,4.06,.62,1.7,.1,0x2f5d4a);});});b(a,1.05,4.35,2.4,.35,.42,0x8a4a2a);for(var i=0;i<7;i++)X.G(SPH,X.M(x+a-1+i*.33,1.34,z+4.35,0,0,0,.17),[0xd6304a,0xf0b429,0xf4f0ea][i%3]);});
  b(0,1.45,4.04,1.5,2.9,.16,0x5c3010);b(.5,1.35,4.16,.1,.1,.1,0xd6b25a,{m:1,r:.2});b(0,3.35,4.7,3,.18,1.6,0x8a4a2c);[-1.3,1.3].forEach(function(a){b(a,1.65,5.3,.16,3.3,.16,0xf7f3ea);});b(0,3.0,4.3,.25,.25,.25,0xffd9a0,{e:3});b(0,4.9,4.02,1.9,1.6,.12,0xf9f6ef);glass(t,0,0,4.9,4.06,1.6,1.35,1);
  b(0,.12,6.2,2.2,.05,4.6,0xc9b89a);for(var q=-8.8;q<=8.8;q+=.55){if(Math.abs(q)>1.3)b(q,.55,7.6,.10,.95,.05,0xf7f4ec);b(q,.55,-7,.10,.95,.05,0xf7f4ec);}b(-5,.75,7.58,7.5,.07,.04,0xf7f4ec);b(5,.75,7.58,7.5,.07,.04,0xf7f4ec);b(-9,.5,.3,.12,.9,14.6,0xf7f4ec);b(9,.5,.3,.12,.9,14.6,0xf7f4ec);
  [[-6.5,6.3],[-4,6.5],[4,6.5],[6.5,6.3],[7.9,3],[-7.9,3]].forEach(function(p,i){X.G(SPH,X.M(x+p[0],.6,z+p[1],0,i,0,.75,.65,.75),i%2?0x3d7030:0x4d8038);});b(1.9,.6,7.9,.1,1.1,.1,0x5c3010);b(1.9,1.2,7.9,.35,.3,.5,0xb3231b);};
X.hip=function(x,z,w,d,y,rh){var tl=X.bk('tile',X.tile(),{},x,z),X0=x-w/2,X1=x+w/2,Z0=z-d/2,Z1=z+d/2,mn=Math.min(w,d)/2,a,b,ny=.88,nh=.47;if(w>d){a=[X0+mn,y+rh,z];b=[X1-mn,y+rh,z];X.quadB(tl,[X0,y,Z1],[X1,y,Z1],b,a,[0,ny,nh],{});X.quadB(tl,[X1,y,Z0],[X0,y,Z0],a,b,[0,ny,-nh],{});X.quadB(tl,[X1,y,Z1],[X1,y,Z0],b,b,[nh,ny,0],{});X.quadB(tl,[X0,y,Z0],[X0,y,Z1],a,a,[-nh,ny,0],{});}
  else{a=[x,y+rh,Z1-mn];b=[x,y+rh,Z0+mn];X.quadB(tl,[X1,y,Z1],[X1,y,Z0],b,a,[nh,ny,0],{});X.quadB(tl,[X0,y,Z0],[X0,y,Z1],a,b,[-nh,ny,0],{});X.quadB(tl,[X0,y,Z1],[X1,y,Z1],a,a,[0,ny,nh],{});X.quadB(tl,[X1,y,Z0],[X0,y,Z0],b,b,[0,ny,-nh],{});}};
X.police=function(x,z){var t=T(x,z,0),b=function(a,y,c,w,h,d,col,o){bx(t,0,a,y,c,w,h,d,col,o);};
  b(0,5.5,0,20,11,20,0xdfe2e4);b(0,.5,0,20.15,1,20.15,0x5a6068);b(0,11.2,0,20.6,.4,20.6,0xb9bec4);b(0,8.95,0,20.2,.7,20.2,0x12408f);
  [10.03,-10.03].forEach(function(f){[2.6,6.6].forEach(function(y){[-7.5,-4.5,4.5,7.5].forEach(function(a){b(a,y,f,2.3,1.9,.1,0xf4f5f6);glass(t,0,a,y,f+(f>0?.05:-.05),2,1.6,1);});});});
  [10.03,-10.03].forEach(function(f){[2.6,6.6].forEach(function(y){[-6.5,-2.2,2.2,6.5].forEach(function(c){b(f,y,c,.1,1.9,2.3,0xf4f5f6);b(f+(f>0?.05:-.05),y,c,.08,1.6,2,0x10171c,{r:0});});});});
  b(0,3.4,11.6,6,.35,3.4,0x12408f);[-2.7,2.7].forEach(function(a){b(a,1.65,13,.35,3.3,.35,0xe8eaec);});glass(t,0,0,1.6,10.12,3.6,3,1);b(0,1.6,10.2,.08,3,.05,0xc8ccd0,{m:1});X.sign('POLÍCIA',x,9.0,z+10.25,7,1.5,0,'#0c2f73','#ffffff',.8);b(0,.1,11.6,6.4,.2,3.6,0xb9b6ae);
  b(0,4.4,-18,18,8.8,16,0xb8b4aa);b(0,8.95,-18,18.5,.35,16.5,0x8d8a82);for(var i=-7;i<=7;i+=3.5){[-26.06].forEach(function(f){b(i,5.6,f,1.4,1.1,.08,0x14181c,{r:.1});for(var q=-2;q<=2;q++)b(i+q*.26,5.6,f-.06,.06,1.2,.05,0x6a6f74,{m:1,r:.5});});}
  b(-8.6,7,13.2,.12,14,.12,0xd8dadc,{m:1,r:.3});b(-7.4,13,13.2,2.3,1.4,.05,0x0c5a2a,{ds:1});b(-6.9,13,13.2,1.3,1.4,.06,0xb01818);[[-3,-3],[4,3]].forEach(function(q){b(q[0],12.1,q[1],2.2,1.4,2,0xa8adb2);});b(6,14,-5,.12,6,.12,0xd8dadc,{m:1});};
var HS={'-148,-260':'COSME DAMIÃO','148,-200':'EUSÉBIO','-148,-140':'SALAZAR','-148,-320':'F. PESSOA','148,-140':'VASCO DA GAMA'};
X.hist=function(x,z,col){var t=T(x,z,0),b=function(a,y,c,w,h,d,q,o){bx(t,0,a,y,c,w,h,d,q,o);};b(0,3.4,0,10,6.8,8,0xeee6d4);b(0,.4,0,10.1,.8,8.1,0x7c766a);b(0,6.95,0,10.6,.4,8.6,0xf8f4ea);X.hip(x,z,10.9,8.9,7.15,2.2);
  b(0,2.1,4.03,9.2,3.9,.12,col);[-3,3].forEach(function(a){glass(t,0,a,2.0,4.1,2.5,2.9,1);});glass(t,0,0,1.75,4.1,1.6,3.3,1);[-4.7,-1.3,1.3,4.7].forEach(function(a){b(a,2.1,4.16,.28,4,.2,0xf8f4ea);});b(0,4.3,4.25,9.8,.3,.5,0xf8f4ea);X.sign(HS[x+','+z]||'MUSEU',x,5.5,z+4.12,7.6,1.1,0,'#'+new THREE.Color(col).multiplyScalar(.7).getHexString(),'#ffe6b0',.5);};
// ── fecho: chamado no fim da construção ──
X.finish=function(E){var scene=E.scene,col=E.col;
  X.buildTerrain(scene);
  var grids=E.grids,res=[];
  X.fill(col,E.addCol,grids,function(cx,cz){return (Math.abs(cx-70)<16&&Math.abs(cz+20)<14)||(Math.abs(cx-130)<20&&Math.abs(cz+250)<22);});
  X.buildRoads();
  var rs=E.resv||[];function resv(x,z,m){for(var i=0;i<rs.length;i++){var r=rs[i];if(Math.abs(x-r[0])<r[2]+m&&Math.abs(z-r[1])<(r[3]||r[2])+m)return true;}return false;}
  X.street(resv);
  // estradas grandes: candeeiros, rails, árvores
  X.RD.forEach(function(r){if(r.t!==2)return;for(var u=r.a+30;u<r.b-20;u+=46){[1,-1].forEach(function(s,k){var v=r.c+s*(r.w/2+1.6),uu=u+k*23,x=r.ax==='z'?v:uu,z=r.ax==='z'?uu:v;if(X.onRoad(x,z,1))return;X.prop('lamp',x,z,r.ax==='z'?(s>0?-Math.PI/2:Math.PI/2):(s>0?Math.PI:0),0);});}
    [1,-1].forEach(function(s){for(var u=r.a;u<r.b-4;u+=8){var v=r.c+s*(r.w/2+.9),x=r.ax==='z'?v:u+4,z=r.ax==='z'?u+4:v;if(X.onRoad(x,z,5.5))continue;X.B(x,.62,z,r.ax==='z'?.06:7.96,.30,r.ax==='z'?7.96:.06,0xb9bec2,{m:1,r:.4});X.B(x,.4,z,.10,.8,.14,0x8d9297,{m:1,r:.6});}});});
  // floresta e arvoredo
  var R=X.rnd(9001),i,x,z,n=0;function free(x,z,m){return !X.onRoad(x,z,m+3.5)&&!X.hit(x,z,m,m,.6)&&!resv(x,z,m)&&!hole(x,z);}
  for(i=0;i<5200&&n<2300;i++){var q=i%5;if(q<2){x=-34-R()*70;if(R()<.5)x=-x;z=-640-R()*3880;}else if(q<4){x=(R()<.5?-1:1)*(230+R()*1050);z=(R()<.5?-1:1)*(24+R()*62);}else{x=-460+R()*920;z=-650+R()*1350;}
    if(Math.abs(x)<172&&z>-425&&z<660)continue;if(!free(x,z,2))continue;var hy=X.hy(x,z);if(hy>.05)continue;X.tree(x,z,5.5+R()*3.5);n++;}
  X.CITY.forEach(function(c){for(var i=0;i<130;i++){var s=R()*4|0,x=s<2?(s?c.x1+14+R()*26:c.x0-14-R()*26):c.x0+R()*(c.x1-c.x0),z=s<2?c.z0+R()*(c.z1-c.z0):(s===2?c.z0-14-R()*30:c.z1+14+R()*30);if(free(x,z,2))X.tree(x,z,5+R()*3);}});
  X.plantTrees(scene,function(x,z){return !hole(x,z)&&!X.onRoad(x,z,.4);});
  X.buildProps(scene);X.buildDecals(scene);X.flush(scene);X.done=true;
  // grelha de colisões
  var G=X.CG={};col.forEach(function(b){for(var i=Math.floor((b.x-b.hw-4)/32);i<=Math.floor((b.x+b.hw+4)/32);i++)for(var j=Math.floor((b.z-b.hd-4)/32);j<=Math.floor((b.z+b.hd+4)/32);j++){var k=i*100003+j;(G[k]=G[k]||[]).push(b);}});};
X.near=function(x,z){return X.CG&&X.CG[Math.floor(x/32)*100003+Math.floor(z/32)]||[];};
})(CRX);
