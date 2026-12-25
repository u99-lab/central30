// ═══════════ pontes, pista, estádio, porto e aeroportos ═══════════
(function(X){
"use strict";
var CYL=new THREE.CylinderGeometry(1,1,1,16);
function cil(x,y,z,r,h,col,o){X.G(CYL,X.M(x,y,z,0,0,0,r,h,r),col,o);}
function barra(a,b,t,col,o){var d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),m=new THREE.Matrix4().compose(new THREE.Vector3((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()),new THREE.Vector3(t,L,t));X.G(new THREE.BoxGeometry(1,1,1),m,col,o||{m:1,r:.45});}
X.barra=barra;
X.bridges=function(){X.decks();var i,s,k,c;
  // ponte suspensa (cidade A → B), vermelha
  var V=0xa8321f;[122,198].forEach(function(z){[-1,1].forEach(function(s){X.B(s*10.2,13.5,z,1.5,33,2.2,V,{r:.5});X.B(s*10.2,-1.2,z,4,3.4,5.5,0xb7b0a2);});[9.6,18.5,28.8].forEach(function(y){X.B(0,y,z,19,1.3,1.5,V,{r:.5});});[-1,1].forEach(function(s){barra([s*9.6,10.4,z],[-s*9.6,18,z],.5,V,{r:.5});});});
  function cy(z){if(z<122)return 3.6+(29.6-3.6)*Math.pow((z-84)/38,1.25);if(z>198)return 3.6+26*Math.pow((236-z)/38,1.25);var t=(z-160)/38;return 6.4+23.2*t*t;}
  for(var z=84;z<236;z+=4)[-1,1].forEach(function(s){barra([s*10.2,cy(z),z],[s*10.2,cy(z+4),z+4],.34,V,{r:.5});if(z>96&&z<224&&cy(z)-X.by(0,z)>1.5)barra([s*10.2,X.by(0,z)+.2,z],[s*10.2,cy(z),z],.09,0xd8d4cc);});
  // ponte de arco (x=60)
  for(i=0;i<20;i++){var a=i/20,b=(i+1)/20,f=function(t){return [104+t*112,3+15*Math.sin(t*Math.PI)];},p=f(a),q=f(b);[-1,1].forEach(function(s){barra([60+s*7.9,p[1],p[0]],[60+s*7.9,q[1],q[0]],.75,0xe6e3da,{r:.6});if(i%1===0&&i>1&&i<19)barra([60+s*7.9,3.2,p[0]],[60+s*7.9,p[1],p[0]],.10,0xc8ccd0);});if(i>5&&i<15&&i%2===0)X.B(60,p[1],p[0],15.6,.4,.4,0xe6e3da);}
  [104,216].forEach(function(z){[-1,1].forEach(function(s){X.B(60+s*7,.4,z,3,3.4,4,0xb7b0a2);});});
  // viaduto B → F por cima do lago
  for(z=712;z<=1028;z+=39.5){[-1,1].forEach(function(s){X.B(s*5.4,3.1,z,2.1,7.4,2.1,0xc4bdae);X.B(s*5.4,-.9,z,4.2,1.6,4.2,0xa9a294);});X.B(0,6.55,z,15.4,.9,2.3,0xc4bdae);}
  for(z=800;z<940;z+=2){} [805,945].forEach(function(z){[-1,1].forEach(function(s){X.B(s*9.7,17,z,1.2,34,1.8,0xeceae4);for(k=1;k<=9;k++){[-1,1].forEach(function(d){barra([s*9.4,33-k*.8,z],[s*9.1,8.3,z+d*k*7.2],.10,0xf4f4f0);});}});X.B(0,27,z,18.6,1,1.2,0xeceae4);});};
// pista de corridas
X.track=function(cx,cz,rx,rz,w){var A={aR:4,color:3},n=128,h=w/2,i;function P(t,o){var c=Math.cos(t),s=Math.sin(t),nx=c*rz,nz=s*rx,l=Math.hypot(nx,nz);return [cx+c*rx+nx/l*o,cz+s*rz+nz/l*o];}X.tp=P;
  var u=0;for(i=0;i<n;i++){var a=i/n*6.28318,b=(i+1)/n*6.28318,m=P((a+b)/2,0),B=X.bk('rdt',X.ground('asph',2,undefined,'rd'),A,m[0],m[1]),p=P(a,0),q=P(b,0),L=Math.hypot(q[0]-p[0],q[1]-p[1]),i0=P(a,-h),o0=P(a,h),i1=P(b,-h),o1=P(b,h);
    X.quadB(B,[i0[0],.02,i0[1]],[i1[0],.02,i1[1]],[o1[0],.02,o1[1]],[o0[0],.02,o0[1]],[0,1,0],{aR:[-h,u,h,3,-h,u+L,h,3,h,u+L,h,3,h,u,h,3],color:[999,1,1,999,1,1,999,1,1,999,1,1]});u+=L;
    // rails e pneus
    [[h+3.2,1],[-h-3.2,-1]].forEach(function(e,k){var g=P(a,e[0]),f=P(b,e[0]);var an=Math.atan2(f[0]-g[0],f[1]-g[1]);if(k===1&&i>=94&&i<=98||k===0&&i>=30&&i<=33)return;X.B((g[0]+f[0])/2,.62,(g[1]+f[1])/2,.08,.34,L*1.12,0xc3c8cc,{m:1,r:.4,ry:an});X.B(g[0],.4,g[1],.12,.8,.12,0x7d8387,{ry:an});});
    if(i%8<3&&(i<30||i>33))for(var t=0;t<3;t++){var g=P(a+(b-a)*t/3,h+2.4);X.G(CYL,X.M(g[0],.42,g[1],0,0,0,.42,.84,.42),t%2?0xd8d4cc:0x1c1d1f);}}
  (function(){var x0=cx-4.5,x1=cx+4.5,z0=cz+rz+h-.6,z1=cz+rz+22-6,B=X.bk('rdt',X.ground('asph',2,undefined,'rd'),A,cx,z1);X.quadB(B,[x0,.018,z0],[x0,.018,z1],[x1,.018,z1],[x1,.018,z0],[0,1,0],{aR:[-4.5,0,4.5,3,-4.5,z1-z0,4.5,3,4.5,z1-z0,4.5,3,4.5,0,4.5,3],color:[999,1,1,999,1,1,999,1,1,999,1,1]});X.sign('AUTÓDROMO',cx+8,2.6,z1-1.5,5.5,1.1,0,'#b3121c','#ffffff',.8);X.B(cx+8,1.2,z1-1.6,.14,2.4,.14,0x7d8387);})();
  // meta em xadrez + pórtico
  var fx=cx+rx;for(i=0;i<14;i++)for(var j=0;j<3;j++)X.B(fx-h+.5+i,.032,cz-1+j,1,.012,1,(i+j)%2?0x101214:0xf2f2ee,{off:8});
  [-1,1].forEach(function(s){X.B(fx+s*(h+1.4),3.6,cz,.5,7.2,.5,0x2a2f36,{m:1,r:.4});});X.B(fx,7,cz,w+3.4,1.5,.6,0x16191e);X.sign('CITY RACER GP',fx,7,cz-.32,12.5,1.25,Math.PI,'#b3121c','#ffffff',.9);X.sign('META',fx,7,cz+.32,12.5,1.25,0,'#b3121c','#ffffff',.9);
  // bancada coberta dentro do circuito
  var gx=cx+rx-h-13;for(i=0;i<7;i++){X.B(gx-i*1.25,.35+i*.55,cz,1.25,.7+i*1.1,62,i%2?0xa9adb1:0x9a9ea3);for(j=0;j<60;j++){var r=(i*61+j*17)%9;X.B(gx-i*1.25,.95+i*1.1,cz-30+j*1.01,.42,.42,.46,[0xb3121c,0xe8e6e0,0x17539b][Math.floor(j/20)%3],{r:.5});if(r<5)X.B(gx-i*1.25-.02,1.42+i*1.1,cz-30+j*1.01,.34,.62,.40,[0xd8503a,0x3a6ea5,0xe9e5da,0x2c2f36,0xd6a23a][r],{});if(r<5)X.B(gx-i*1.25,1.86+i*1.1,cz-30+j*1.01,.22,.26,.22,0xd8a988,{});}}
  for(i=0;i<6;i++)X.B(gx-9,5.5,cz-30+i*12,.4,11,.4,0xd8dadc,{m:1,r:.4});X.G(new THREE.BoxGeometry(12,.25,64),X.M(gx-4,11.2,cz,0,0,.08),0xe8eaec,{r:.4});
  // boxes
  for(i=0;i<6;i++){var bz=cz-52+i*8.2-0,bxx=cx+rx-h-46;X.B(bxx,2.5,bz,9,5,7.8,0xd8dadc);X.B(bxx+4.55,2.1,bz,.1,4.0,6.6,0x22262c,{r:.3});X.B(bxx+4.6,4.55,bz,.12,.6,7.8,[0xb3121c,0x17539b,0x1f7a4a,0xd6a23a,0x5a2c70,0x2c2f36][i]);}
  X.B(cx+rx-h-46,5.2,cz-31.5,9.8,.35,50,0x9aa0a6);};
// estádio
X.stadium=function(sx,sz){var i,j,k,T=[[0,-1],[0,1],[1,0],[-1,0]],CRd=[0xc01818,0xa81212,0xd8d4cc];
  X.B(sx,.012,sz,176,.02,134,0x6a6660,{off:1});
  T.forEach(function(d,ti){var ns=d[1]!==0,L0=ns?138:92,o0=ns?51:69.5;for(i=0;i<8;i++){var L=L0+i*(ns?1.6:1.6),o=o0+i*1.9,h=1.1+i*1.15,x=sx+d[0]*o,z=sz+d[1]*o;if(!ns&&0)continue;X.B(x,h/2,z,ns?L:1.95,h,ns?1.95:L,0xa39e96);
      var n=Math.floor(L/1.05);for(j=0;j<n;j++){var u=(j-(n-1)/2)*1.05;if(Math.abs(Math.abs(u)-L*.25)<.8)continue;var r=(j*7+i*13+ti*5)%11,c=CRd[(j>>3)%5===2?2:i%2];var px=ns?sx+u:x+d[0]*.35,pz=ns?z+d[1]*.35:sz+u;X.B(px,h+.25,pz,ns?.8:.4,.5,ns?.4:.8,c,{r:.55,sem:'b'});
        if(r<6&&i>0){X.B(px-d[0]*.1,h+.72,pz-d[1]*.1,.42,.6,.42,[0xc01818,0xd02020,0xe9e5da,0xb01010,0x22252b,0xc01818][r],{sem:'b'});X.B(px-d[0]*.1,h+1.16,pz-d[1]*.1,.25,.28,.25,[0xe0ac82,0xc68a5e,0xf1c9a5][r%3],{sem:'b'});}}}
    // parede exterior e cobertura
    var oo=o0+16.4,W=ns?166:112;for(j=0;j<Math.round(W/8);j++){var u2=(j+.5)*8-Math.round(W/8)*4,ex=ns?sx+u2:sx+d[0]*oo,ez=ns?sz+d[1]*oo:sz+u2;if(Math.abs(u2)<9)continue;X.B(ex,6.5,ez,ns?6.8:.7,13,ns?.7:6.8,j%2?0xe9e4da:0xb81a1a);X.B(ns?ex+4:ex,7.5,ns?ez:ez+4,1,15,1,0xd8d4cc);}
    X.G(new THREE.BoxGeometry(ns?W+4:17,.35,ns?17:W+4),X.M(sx+d[0]*(oo-7),15.6,sz+d[1]*(oo-7),ns?d[1]*-.10:0,0,ns?0:d[0]*.10),0xe4e6e8,{r:.4});
    for(j=-2;j<=2;j++){var u3=j*W*.22;X.barra([ns?sx+u3:sx+d[0]*oo,13,ns?sz+d[1]*oo:sz+u3],[ns?sx+u3:sx+d[0]*(oo-14.5),16.4,ns?sz+d[1]*(oo-14.5):sz+u3],.4,0xb81a1a);}
    X.B(ns?sx:sx+d[0]*(oo+.2),14,ns?sz+d[1]*(oo+.2):sz,ns?W:.6,1.6,ns?.6:W,0xb81a1a);X.sign('ESTÁDIO DA LUZ',sx+d[0]*(oo+.62),14,sz+d[1]*(oo+.62),26,2.6,Math.atan2(d[0],d[1]),'#8f0d0d','#ffffff',.9);
  });
  [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(e){var x=sx+e[0]*91,z=sz+e[1]*71;X.B(x,19,z,1.1,38,1.1,0xb9bec4,{m:1,r:.5});X.B(x-e[0]*.6,38,z-e[1]*.6,6,4.2,.6,0x3a3f45,{ry:Math.atan2(-e[0],-e[1])});for(i=0;i<8;i++)X.G(new THREE.BoxGeometry(1.1,1.5,.2),X.M(x-e[0]*1.1+(i%4-1.5)*1.35*(-e[1])*-.7,37.1+(i>>2)*1.9,z-e[1]*1.1+(i%4-1.5)*1.35*e[0]*-.7,0,Math.atan2(-e[0],-e[1]),0),0xffffff,{e:4});});
  // placar e publicidade
  X.sign('CITY RACER TV',sx,13.2,sz+58,18,4,Math.PI,'#0c0e12','#ffcf3a',1.1);var ad=['CAFÉ CENTRAL','ENERGIA+','CITY RACER','SUPER CIDADE','CR GP','PORTO DE MAR'];for(i=0;i<10;i++){X.sign(ad[i%6],sx-58+i*12.9,.55,sz-47,12.4,.95,0,['#17539b','#b3121c','#1f7a4a'][i%3],'#ffffff',.6);X.sign(ad[(i+2)%6],sx-58+i*12.9,.55,sz+47,12.4,.95,Math.PI,['#1f7a4a','#17539b','#b3121c'][i%3],'#ffffff',.6);}};
X.pitch=function(x,z){var i,a,W=65,H=44,w=.2,L=function(px,pz,lx,lz){X.B(x+px,.052,z+pz,lx,.016,lz,0xe6eae2,{off:2,r:.8});};
  X.B(x,.03,z,2*W+7,.02,2*H+3,0x3f6d2b,{off:1,r:.95});for(i=0;i<11;i++)X.B(x,.042,z-H+(i+.5)*8,2*W,.012,8,i%2?0x33601f:0x3f7029,{off:1,r:.95});
  L(0,-H,2*W,w);L(0,H,2*W,w);L(-W,0,w,2*H);L(W,0,w,2*H);L(0,0,2*W,w);
  function arc(cx,cz,r,a0,a1,n){for(var k=0;k<n;k++){var t=a0+(k+.5)/n*(a1-a0);X.B(x+cx+Math.cos(t)*r,.052,z+cz+Math.sin(t)*r,w,.016,r*(a1-a0)/n*1.06,0xe6eae2,{off:2,r:.8,ry:-t});}}
  arc(0,0,9.15,0,Math.PI*2,48);X.B(x,.052,z,.5,.016,.5,0xe6eae2,{off:2});
  [-1,1].forEach(function(s){L(0,s*(H-16.5),40.3,w);L(-20.15,s*(H-8.25),w,16.5);L(20.15,s*(H-8.25),w,16.5);L(0,s*(H-5.5),18.3,w);L(-9.15,s*(H-2.75),w,5.5);L(9.15,s*(H-2.75),w,5.5);X.B(x,.052,z+s*(H-11),.4,.016,.4,0xe6eae2,{off:2});var q=Math.acos(5.5/9.15);arc(0,s*(H-11),9.15,-s*Math.PI/2-q,-s*Math.PI/2+q,14);
    [-1,1].forEach(function(t){var a0=Math.atan2(-s,-t);arc(t*W,s*H,1,a0-Math.PI/4,a0+Math.PI/4,5);X.B(x+t*W,.75,z+s*H,.05,1.5,.05,0xe9e5da);X.B(x+t*W+.25,1.35,z+s*H,.5,.3,.02,0xf0c419);});});};
// porto
X.port=function(x,z){var b=function(a,y,c,w,h,d,q,o){X.B(x+a,y,z+c,w,h,d,q,o);},i,k;
  b(0,4.5,0,40,9,20,0xe9ecee);b(0,.5,0,40.2,1,20.2,0x5a6670);b(0,9.3,0,42,.5,23,0xf6f7f8);[1,-1].forEach(function(s){for(i=0;i<10;i++){b(-18+i*4,5,s*10.05,3.4,5.6,.12,0x10191f,{r:0});b(-18+i*4,7.2,s*10.1,3.2,.08,.04,0xffe2b0,{e:2});b(-20+i*4,4.8,s*10.2,.35,8.4,.5,0xf6f7f8);}});
[1,-1].forEach(function(s){for(i=0;i<5;i++){b(s*20.05,5,-8+i*4,.12,5.6,3.2,0x10191f,{r:0});b(s*20.12,4.8,-10+i*4,.4,8.4,.35,0xf6f7f8);}});
  X.sign('ESTAÇÃO MARÍTIMA',x-6,8.6,z+10.55,18,1.5,0,'#0c3a63','#ffffff',.7);b(12,16,-10,5,24,5,0xf0f1f2);b(12,28.6,-10,8.4,3.2,8.4,0x10191f,{r:0});b(12,30.5,-10,9.2,.5,9.2,0xf6f7f8);b(12,27,-10,9,.4,9,0xc23a1e);b(12,33.5,-10,.14,6,.14,0xc8ccd0,{m:1});
  // contentores e gruas
  var C=[0xb3361e,0x1d5f8a,0x2f7a4a,0xd08a1c,0x7a8086,0x7b2430],R=X.rnd(64);for(i=0;i<5;i++)for(k=0;k<7;k++){var n=R()*4|0;for(var q=0;q<n;q++){b(-20+k*6.7,1.3+q*2.6,-34-i*3.2,6.1,2.55,2.45,C[R()*6|0],{r:.6});}}
  [[52,-34],[52,-62]].forEach(function(p){var g=0xd2571a;[[-4,-6],[4,-6],[-4,6],[4,6]].forEach(function(l){b(p[0]+l[0],11,p[1]+l[1],1,22,1,g);});b(p[0],22.4,p[1]-6,9,1.2,1.2,g);b(p[0],22.4,p[1]+6,9,1.2,1.2,g);b(p[0]+12,24,p[1],48,1.4,2,g);b(p[0],31,p[1],1.2,15,1.2,g);X.barra([x+p[0],38,z+p[1]],[x+p[0]+34,24.6,z+p[1]],.3,g);X.barra([x+p[0],38,z+p[1]],[x+p[0]-11,24.6,z+p[1]],.3,g);b(p[0]+20,22.6,p[1],3,1.8,3,0x2a2f36);b(p[0]+20,16,p[1],.12,12,.12,0x222222);b(p[0]+20,9.4,p[1],2.45,2.5,6.1,C[(p[1]&3)]);});
  // cais de madeira com postes
  for(i=0;i<40;i++)b(50,.32,-58+i*3,20,.12,2.9,i%2?0x8a6a44:0x7d5f3c);b(50,-.4,0,20,1.2,120,0x5c4630);for(i=0;i<12;i++)[40.4,59.6].forEach(function(a){X.G(CYL,X.M(x+a,.2,z-55+i*10,0,0,0,.28,3,.28),0x4a3a2a);});};
X.airport=function(cx,cz,n){var b=function(a,y,c,w,h,d,q,o){X.B(cx+a,y,cz+c,w,h,d,q,o);},i;
  b(0,7,55,110,14,28,0xe6e9ec);b(0,.6,55,110.3,1.2,28.3,0x5a6670);[1,-1].forEach(function(s){b(0,7.4,55+s*14.05,106,9.6,.12,0x0f181e,{r:0});b(0,9.6,55+s*14.1,104,.09,.04,0xffe2b0,{e:2});b(0,4.8,55+s*14.1,104,.09,.04,0xffe2b0,{e:2});for(i=0;i<=26;i++)b(-53+i*4.08,7.4,55+s*14.16,.16,9.6,.14,0xd8dce0,{m:1,r:.35});b(0,7.4,55+s*14.16,106,.14,.14,0xd8dce0,{m:1,r:.35});});
  for(i=0;i<11;i++){X.G(new THREE.CylinderGeometry(15,15,10.4,10,1,false,-.62,1.24),X.M(cx-50+i*10,3.2,cz+55,Math.PI/2,0,Math.PI/2,1,1,1),0xf4f6f8,{r:.4,ds:1});}
  X.sign(n,cx,13.0,cz+69.6,34,2.6,0,'#0c3a63','#ffffff',.9);X.sign(n,cx,13.0,cz+40.4,34,2.6,Math.PI,'#0c3a63','#ffffff',.9);
  X.G(new THREE.CylinderGeometry(2.4,3.2,30,14),X.M(cx+45,15,cz+32),0xeceef0);X.G(new THREE.CylinderGeometry(6,4.2,4.4,12),X.M(cx+45,32,cz+32),0x0f181e,{r:0});X.G(new THREE.CylinderGeometry(6.4,6.4,.6,12),X.M(cx+45,34.5,cz+32),0xf4f6f8);b(45,38,32,.16,7,.16,0xc8ccd0,{m:1});b(45,41.6,32,.4,.4,.4,0xff2200,{e:3});
  [-34,-12,34].forEach(function(a){b(a,4.4,36,3,2.8,12,0xd8dce0);b(a,2.2,31,.6,4.4,.6,0x8a9096);});
  for(i=0;i<5;i++){b(-30+i*4,.7,26,2.2,1.1,1.5,[0xf4f4f0,0xd6a21c][i%2]);b(-30+i*4+1.7,.55,26,1.1,.7,1.3,0xd6a21c);}};
})(CRX);
