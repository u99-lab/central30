// ═══════════ mundo: junção de malhas, estradas, prédios, árvores, mobiliário ═══════════
(function(X){
"use strict";
var CH=170,BK={},nB=0,V3=THREE.Vector3,_c=new THREE.Color();
function lin(h){_c.set(h).convertSRGBToLinear();return [_c.r,_c.g,_c.b];}
function rnd(s){s=Math.imul((s|0)^0x5bd1e995,0x2545f491);s=(s^(s>>>15))&0x7fffffff;s=s%2147483647;if(s<=0)s+=2147483646;return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};}
X.rnd=rnd;X.lin=lin;
function bk(key,mat,at,x,z){var k=key+'|'+Math.floor(x/CH)+'|'+Math.floor(z/CH),b=BK[k];if(!b){b=BK[k]={m:mat,at:at,p:[],n:[],i:[],a:{},c:0,key:key};for(var q in at)b.a[q]=[];}return b;}
// quad: 4 pontos (a,b,c,d) no sentido contra-relógio visto de fora
function quad(b,a,q,c,d,n,at){var o=b.p.length/3;b.p.push(a[0],a[1],a[2],q[0],q[1],q[2],c[0],c[1],c[2],d[0],d[1],d[2]);for(var k=0;k<4;k++)b.n.push(n[0],n[1],n[2]);b.i.push(o,o+1,o+2,o,o+2,o+3);
  for(var s in b.at){var v=s==='aP'?b.pp:at[s],m=b.a[s],z=b.at[s];if(v.length===z*4)for(var j=0;j<v.length;j++)m.push(v[j]);else for(var r=0;r<4;r++)for(var h=0;h<z;h++)m.push(v[h]);}}
X.bk=bk;X.swapBK=function(n){var o=BK;BK=n;return o;};X.quadB=quad;
function rot(x,z,cx,cz,s,c){return [cx+x*c+z*s,cz-x*s+z*c];}
function boxB(b,x,y,z,w,h,d,ry,at,opt){ // opt.sem: 'b' sem fundo, 't' sem topo
  var s=Math.sin(ry||0),c=Math.cos(ry||0),hw=w/2,hd=d/2,y0=y-h/2,y1=y+h/2,A=rot(-hw,hd,x,z,s,c),B=rot(hw,hd,x,z,s,c),C=rot(hw,-hd,x,z,s,c),D=rot(-hw,-hd,x,z,s,c);
  function P(q,y){return [q[0],y,q[1]];}
  quad(b,P(A,y0),P(B,y0),P(B,y1),P(A,y1),[s,0,c],at);quad(b,P(B,y0),P(C,y0),P(C,y1),P(B,y1),[c,0,-s],at);quad(b,P(C,y0),P(D,y0),P(D,y1),P(C,y1),[-s,0,-c],at);quad(b,P(D,y0),P(A,y0),P(A,y1),P(D,y1),[-c,0,s],at);
  if(!opt||opt.indexOf('t')<0)quad(b,P(A,y1),P(B,y1),P(C,y1),P(D,y1),[0,1,0],at);
  if(y0>.3&&(!opt||opt.indexOf('b')<0))quad(b,P(D,y0),P(C,y0),P(B,y0),P(A,y0),[0,-1,0],at);}
X.boxB=boxB;
function vc(r,m,em,off,tr,ds){tr=tr===undefined?1:tr;return {k:'v'+tr+(ds?'d':''),m:X.vcol(tr,ds),p:[r,m,em||0,off||0]};}
function vb(v,x,z){var b=bk(v.k,v.m,{color:3,aP:4},x,z);return {m:b.m,at:b.at,p:b.p,n:b.n,i:b.i,a:b.a,key:b.key,pp:v.p};}
// peça de cor simples
X.B=function(x,y,z,w,h,d,col,o){o=o||{};var v=vc(o.r===undefined?.8:o.r,o.m||0,o.e||0,o.off||0,1,o.ds),b=vb(v,x,z);boxB(b,x,y,z,w,h,d,o.ry||0,{color:lin(col)},o.sem);};
// geometria qualquer
X.G=function(g,M,col,o){o=o||{};if(g.index)g=g.toNonIndexed();var v=vc(o.r===undefined?.8:o.r,o.m||0,o.e||0,0,1,o.ds),p=g.attributes.position,n=g.attributes.normal,t=new V3(),N=new THREE.Matrix3().getNormalMatrix(M),e=M.elements,b=vb(v,e[12],e[14]),c=lin(col),o0=b.p.length/3;
  for(var i=0;i<p.count;i++){t.fromBufferAttribute(p,i).applyMatrix4(M);b.p.push(t.x,t.y,t.z);t.fromBufferAttribute(n,i).applyMatrix3(N).normalize();b.n.push(t.x,t.y,t.z);b.a.color.push(c[0],c[1],c[2]);b.a.aP.push(v.p[0],v.p[1],v.p[2],v.p[3]);b.i.push(o0+i);}};
var _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_s=new V3(),_p=new V3();
X.M=function(x,y,z,rx,ry,rz,sx,sy,sz){_e.set(rx||0,ry||0,rz||0,'YXZ');_q.setFromEuler(_e);return new THREE.Matrix4().compose(_p.set(x,y,z),_q,_s.set(sx||1,sy||sx||1,sz||sx||1));};
// ── substitutos de mkP/mkB: qualquer material do jogo antigo vai parar ao balde certo ──
X.flat=[];
function matBk(mat,x,y,z,flat){
  if(mat===X.mats.road)return bk('road'+(flat?Math.round(y*100)%50:0),X.ground('asph',flat?3:0),{},x,z);
  if(mat===X.mats.stone)return bk('stone',X.ground('conc',flat?2:0),{},x,z);
  if(mat===X.mats.sw)return bk('sw',X.ground('calc',2),{},x,z);
  if(mat===X.mats.tar)return bk('tar',X.ground('asph',1,0xc8c8cc),{},x,z);
  if(mat.userData.gk)return bk('gr',X.ground('grass',0),{},x,z);
  if(mat===X.mats.water)return bk('wat',X.water(),{},x,z);
  if(mat.map)return null;
  var em=mat.emissive&&mat.emissive.r+mat.emissive.g+mat.emissive.b>.12?1.4:0; if(mat.isMeshBasicMaterial)em=1;
  var tr=mat.transparent?mat.opacity:1,v=vc(mat.roughness===undefined?.75:Math.round(mat.roughness*5)/5,mat.metalness>.4?1:0,em,flat?Math.min(12,2+Math.round(y*150)):0,tr,mat.side===2);var b=vb(v,x,z);b._c=[_c.copy(mat.color).convertSRGBToLinear().r,_c.g,_c.b];return b;}
X.mats={};
X.mkP=function(x,y,z,w,l,mat){
  if(y<.5)X.flat.push([x,z,w/2,l/2]);
  // planos grandes às fatias, para o recorte por zona funcionar
  var nx=Math.max(1,Math.ceil(w/CH)),nz=Math.max(1,Math.ceil(l/CH));if(mat.userData.gk||mat===X.mats.water){}
  for(var i=0;i<nx;i++)for(var j=0;j<nz;j++){var ww=w/nx,ll=l/nz,cx=x-w/2+ww*(i+.5),cz=z-l/2+ll*(j+.5),b=matBk(mat,cx,y,cz,true);if(!b)return false;
    quad(b,[cx-ww/2,y,cz+ll/2],[cx+ww/2,y,cz+ll/2],[cx+ww/2,y,cz-ll/2],[cx-ww/2,y,cz-ll/2],[0,1,0],{color:b._c||[1,1,1]});}
  return true;};
X.mkB=function(x,y,z,w,h,d,mat){var b=matBk(mat,x,y,z,false);if(!b)return false;boxB(b,x,y,z,w,h,d,0,{color:b._c||[1,1,1]});return true;};
X.flush=function(scene){
  for(var k in BK){var b=BK[k];b.c=b.p.length/3;if(!b.c)continue;var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(b.p),3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(b.n.map(function(v){return Math.round(v*127);})),3,true));
    for(var s in b.at)g.setAttribute(s,new THREE.BufferAttribute(new Float32Array(b.a[s]),b.at[s]));
    g.setIndex(new THREE.BufferAttribute(b.c>65535?new Uint32Array(b.i):new Uint16Array(b.i),1));g.computeBoundingSphere();var m=new THREE.Mesh(g,b.m);m.matrixAutoUpdate=false;m.receiveShadow=true;
    m.castShadow=!/^(gr|wat|sw|tar|road[1-9]|rd|blk)/.test(b.key)&&!b.m.transparent&&!b.m.polygonOffset;m.name='crx:'+b.key;m.renderOrder=/^gr/.test(b.key)?-3:/^(blk)/.test(b.key)?-2:/^(sw|rd|road|tar)/.test(b.key)?-1:0;scene.add(m);nB++;}
  BK={};};
X.nBatches=function(){return nB;};
// ═══ ESTRADAS ═══
var RD=[];X.RD=RD; // {ax:'z'|'x', c, a, b, w, t, sw}
X.road=function(ax,c,mid,len,w,t,sw){t=t||1;var a=mid-len/2,b=mid+len/2;for(var i=RD.length-1;i>=0;i--){var r=RD[i];if(r.ax===ax&&r.c===c&&r.w===w&&r.t===t&&a<=r.b+.5&&b>=r.a-.5){a=Math.min(a,r.a);b=Math.max(b,r.b);RD.splice(i,1);}}RD.push({ax:ax,c:c,a:a,b:b,w:w,t:t,sw:sw===undefined?3:sw});};
function sub(iv,a,b){var o=[];iv.forEach(function(q){if(b<=q[0]||a>=q[1]){o.push(q);return;}if(a>q[0])o.push([q[0],a]);if(b<q[1])o.push([b,q[1]]);});return o;}
X.STR=[];X.NODES=[];X.SEG=[];X.VS=[];X.GAPS=[['z',0,60,260],['z',0,632,1108],['z',60,52,264]];
X.buildRoads=function(){
  var A={aR:4,color:3};
  RD.forEach(function(r,ri){
    var P=RD.filter(function(q){return q.ax!==r.ax&&q.a<=r.c+r.w/2-.1&&q.b>=r.c-r.w/2+.1&&q.c>=r.a-q.w/2&&q.c<=r.b+q.w/2;}),iv=[[r.a,r.b]];
    r.X=P;P.forEach(function(q){iv=sub(iv,q.c-q.w/2,q.c+q.w/2);});
    iv.forEach(function(s){if(s[1]-s[0]<5)return;X.SEG.push({r:r,a:s[0],b:s[1]});});
    X.GAPS.forEach(function(g){if(g[0]===r.ax&&g[1]===r.c)iv=sub(iv,g[2],g[3]);});
    iv.forEach(function(s){if(s[1]-s[0]<.3)return;var A0=P.some(function(q){return Math.abs(q.c+q.w/2-s[0])<.1;}),B0=P.some(function(q){return Math.abs(q.c-q.w/2-s[1])<.1;});if(s[1]-s[0]>14)X.VS.push({r:r,a:s[0],b:s[1],A:A0,B:B0});
      var n=Math.max(1,Math.ceil((s[1]-s[0])/60));
      for(var i=0;i<n;i++){var a=s[0]+(s[1]-s[0])*i/n,b=s[0]+(s[1]-s[0])*(i+1)/n,m=(s[0]+s[1])/2;
        // partir a meio para a distância ao cruzamento ser linear
        var cuts=a<m-.1&&b>m+.1?[[a,m],[m,b]]:[[a,b]];cuts.forEach(function(q){var dA=function(v){return Math.min(A0?v-s[0]:999,B0?s[1]-v:999);},nearA=(q[0]+q[1])/2<m,u0=q[0],u1=q[1],h=r.w/2,o=r.t===2?h:h,d0=dA(u0),d1=dA(u1),
          // sinal para o lado da linha de paragem: trânsito pela direita
          sg=nearA?1:-1,fl=.2;
          if(r.ax==='z'){var bb=bk('rd',X.ground('asph',2,undefined,'rd'),A,r.c,(u0+u1)/2);quad(bb,[r.c-h,.02,u1],[r.c+h,.02,u1],[r.c+h,.02,u0],[r.c-h,.02,u0],[0,1,0],{aR:[-h,u1,h,r.t,h,u1,h,r.t,h,u0,h,r.t,-h,u0,h,r.t],color:[d1,fl,sg,d1,fl,sg,d0,fl,sg,d0,fl,sg]});}
          else{var b2=bk('rd',X.ground('asph',2,undefined,'rd'),A,(u0+u1)/2,r.c);quad(b2,[u0,.02,r.c+h],[u1,.02,r.c+h],[u1,.02,r.c-h],[u0,.02,r.c-h],[0,1,0],{aR:[h,u0,h,r.t,h,u1,h,r.t,-h,u1,h,r.t,-h,u0,h,r.t],color:[d0,fl,-sg,d1,fl,-sg,d1,fl,-sg,d0,fl,-sg]});}
        });}
    });
    // cruzamentos
    if(r.ax==='z')P.forEach(function(q){var b=bk('rdx',X.ground('asph',2),{},r.c,q.c);var h=r.w/2,k=q.w/2;quad(b,[r.c-h,.02,q.c+k],[r.c+h,.02,q.c+k],[r.c+h,.02,q.c-k],[r.c-h,.02,q.c-k],[0,1,0],{});
      X.NODES.push({x:r.c,z:q.c,n:r,e:q,id:X.NODES.length});});
    // passeios
    if(r.sw)[1,-1].forEach(function(sd){var c0=r.c+sd*(r.w/2+r.sw/2),iv=[[r.a,r.b]];
      RD.forEach(function(q){if(q===r)return;if(q.ax!==r.ax){if(q.a<c0+r.sw/2&&q.b>c0-r.sw/2){var e=r.ax==='x'?(q.sw||0):0;iv=sub(iv,q.c-q.w/2-e,q.c+q.w/2+e);}}else if(Math.abs(q.c-c0)<q.w/2+r.sw/2-.1)iv=sub(iv,q.a,q.b);});
      X.GAPS.forEach(function(g){if(g[0]===r.ax&&g[1]===r.c)iv=sub(iv,g[2],g[3]);});iv.forEach(function(s){if(s[1]-s[0]<.5)return;X.STR.push({ax:r.ax,c:c0,a:s[0],b:s[1],sd:sd,r:r,w:r.sw});
        var L=s[1]-s[0],m=(s[0]+s[1])/2,n=Math.max(1,Math.ceil(L/CH)),i;
        for(i=0;i<n;i++){var mm=s[0]+L/n*(i+.5),l=L/n,x=r.ax==='z'?c0:mm,z=r.ax==='z'?mm:c0;var b=bk('sw',X.ground('calc',0),{},x,z);boxB(b,x,.05,z,r.ax==='z'?r.sw:l,.10,r.ax==='z'?l:r.sw,0,{});
          // lancil
          var kc=c0-sd*(r.sw/2-.09),kb=bk('kerb',X.ground('conc',0,0xd8d4cc),{},x,z);boxB(kb,r.ax==='z'?kc:mm,.062,r.ax==='z'?mm:kc,r.ax==='z'?.18:l,.124,r.ax==='z'?l:.18,0,{});}
      });});
  });};
X.decks=function(){X.GAPS.forEach(function(g){var c=g[1],h=c===60?7:8.6,A={aR:4,color:3},n=Math.ceil((g[3]-g[2])/4);for(var i=0;i<n;i++){var a=g[2]+(g[3]-g[2])*i/n,b=g[2]+(g[3]-g[2])*(i+1)/n,y0=X.by(c,Math.min(g[3]-.01,Math.max(g[2]+.01,a)))+.03,y1=X.by(c,Math.min(g[3]-.01,Math.max(g[2]+.01,b)))+.03,b0=bk('rdd',X.ground('asph',1,undefined,'rd'),A,c,a),ny=[0,1,(y0-y1)/(b-a)],l=Math.sqrt(1+ny[2]*ny[2]);ny=[0,1/l,ny[2]/l];
    quad(b0,[c-h,y1,b],[c+h,y1,b],[c+h,y0,a],[c-h,y0,a],ny,{aR:[-h,b,h,2,h,b,h,2,h,a,h,2,-h,a,h,2],color:[999,1,1,999,1,1,999,1,1,999,1,1]});
    var ym=(y0+y1)/2,st=lin(0xc9c3b6),v=vc(.85,0,0,0),bb=vb(v,c,a);
    [-1,1].forEach(function(s){var x=c+s*(h+.25),x2=c+s*(h+.5);
      // muro lateral até ao chão nas rampas, viga no tabuleiro
      var lo0=y0>2.9?y0-1.3:-.3,lo1=y1>2.9?y1-1.3:-.3;quad(bb,s>0?[x2,lo1,b]:[x2,lo0,a],s>0?[x2,lo0,a]:[x2,lo1,b],s>0?[x2,y0+.16,a]:[x2,y1+.16,b],s>0?[x2,y1+.16,b]:[x2,y0+.16,a],[s,0,0],{color:st});
      quad(bb,s>0?[c+h-.0,y1+.16,b]:[x2,y1+.16,b],s>0?[x2,y1+.16,b]:[c-h,y1+.16,b],s>0?[x2,y0+.16,a]:[c-h,y0+.16,a],s>0?[c+h,y0+.16,a]:[x2,y0+.16,a],ny,{color:st});
      quad(bb,s>0?[c+h,y0,a]:[c-h,y1,b],s>0?[c+h,y1,b]:[c-h,y0,a],s>0?[c+h,y1+.16,b]:[c-h,y0+.16,a],s>0?[c+h,y0+.16,a]:[c-h,y1+.16,b],[-s,0,0],{color:st});
      if(i%1===0)X.B(x,ym+.62,(a+b)/2,.10,.95,.10,0x5a6268,{m:1,r:.5});});
    if(y0>2.9)quad(bb,[c-h-.5,y0-1.3,a],[c+h+.5,y0-1.3,a],[c+h+.5,y1-1.3,b],[c-h-.5,y1-1.3,b],[0,-1,0],{color:st});
    [-1,1].forEach(function(s){[.62,1.08].forEach(function(q){var x=c+s*(h+.25),v2=vc(.5,1,0,0),b3=vb(v2,c,a),cl=lin(0x8b949a),w=.05;[[1,0,0],[-1,0,0],[0,1,0]].forEach(function(nn){if(nn[1])quad(b3,[x-w,y1+q+w,b],[x+w,y1+q+w,b],[x+w,y0+q+w,a],[x-w,y0+q+w,a],nn,{color:cl});else{var k=nn[0],xx=x+k*w;quad(b3,k>0?[xx,y1+q-w,b]:[xx,y0+q-w,a],k>0?[xx,y0+q-w,a]:[xx,y1+q-w,b],k>0?[xx,y0+q+w,a]:[xx,y1+q+w,b],k>0?[xx,y1+q+w,b]:[xx,y0+q+w,a],nn,{color:cl});}});});});}});};
// altura do passeio
X.gy=function(x,z){for(var i=0;i<X.STR.length;i++){var s=X.STR[i],u=s.ax==='z'?z:x,v=s.ax==='z'?x:z;if(u>s.a&&u<s.b&&Math.abs(v-s.c)<s.w/2)return .10;}
  for(i=0;i<X.BLK.length;i++){var b=X.BLK[i];if(b.up&&x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1)return .095;}return 0;};
X.onRoad=function(x,z,m){for(var i=0;i<RD.length;i++){var r=RD[i],u=r.ax==='z'?z:x,v=r.ax==='z'?x:z;if(u>r.a-m&&u<r.b+m&&Math.abs(v-r.c)<r.w/2+m)return r;}return null;};
// ═══ PRÉDIOS ═══
var FA={uv0:2,color:3,aB:4},PAST=[0xf0d49a,0xe6ab92,0xb7d0e0,0xefe3c2,0xd3e0b6,0xeebcb4,0xf6ecd2,0xc4d2ea,0xe8c46a,0xd98f78,0xf4f1ea],BR=[0xffffff,0xe6d6c8,0xd8c4b4];
var CELLS=[0,1,2,3,4,5,6,7,8,10],nBl=0;
X.tile=function(){if(X._tile)return X._tile;var m=X._tile=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9});X.patch(m,'tile',function(s){X.rep(s,'fragmentShader','#include <color_fragment>','float u_=abs(vWN.x)>abs(vWN.z)?vWP.z:vWP.x;float a=fract(u_*4.2),r=fract(vWP.y*7.5);float d=length(vWP-cameraPosition);float k=1.-smoothstep(30.,110.,d);float n=texture2D(tNz,floor(vec2(u_*4.2,vWP.y*7.5))*.137).r;float n2=texture2D(tNz,vWP.xz*.07).g;diffuseColor.rgb=mix(vec3(.36,.115,.055),vec3(.50,.20,.10),n)*(.7+.5*n2)*mix(1.,(.55+.6*sin(a*3.1416))*(.6+.4*smoothstep(0.,.22,r)),k)*(1.-.35*uWet);');});return m;};
function wall(b,p0,p1,y0,y1,n,u0,u1,v0,v1,col,aB){quad(b,[p0[0],y0,p0[1]],[p1[0],y0,p1[1]],[p1[0],y1,p1[1]],[p0[0],y1,p0[1]],[n[0],0,n[1]],{uv0:[u0,v0,u1,v0,u1,v1,u0,v1],color:col,aB:aB});}
// face: máscara das paredes com loja (1=+z 2=+x 4=-z 8=-x)
X.building=function(x,z,w,d,h,ci,o){
  o=o||{};nBl++;var R=rnd(Math.abs((Math.round(x*73856)^Math.round(z*193496))|0)%2147483646+1),i;
  var st=o.st!==undefined?o.st:h>=50?[0,0,5,7][R()*4|0]:h>=36?[0,1,5,6,2,7][R()*6|0]:h>=22?[3,4,6,2,1,5][R()*6|0]:[3,4,3,4,6,2][R()*6|0];
  var fl=Math.max(1,Math.round((h-4.5)/3.5)),H=4.5+fl*3.5,face=o.face===undefined?15:o.face;
  var tint=lin(st===4||st===6?PAST[(ci+(R()*4|0))%PAST.length]:st===5?[0xffffff,0xf1ece2,0xd9dde0][R()*3|0]:st===2?BR[R()*3|0]:st===1?[0xffffff,0xe8e0d2,0xcfd6da][R()*3|0]:st===3?[0xffffff,0xe6f2e2,0xfff0d4][R()*3|0]:0xffffff);
  var aB=[R(),R(),.25+R()*.3,R()],fm=bk('fac'+st,X.facade(st),FA,x,z),sm=bk('fac8',X.facade(8),FA,x,z),hw=w/2,hd=d/2,vo=R()*4|0;
  var C=[[x-hw,z+hd],[x+hw,z+hd],[x+hw,z-hd],[x-hw,z-hd]],N=[[0,1],[1,0],[0,-1],[-1,0]],base=lin(st===0?0x50565c:st===7?0xcfc4a8:0xc9c0b0),tw=st===0&&R()<.6;
  for(i=0;i<4;i++){var p=C[i],q=C[(i+1)%4],L=i%2?d:w,nb=Math.max(1,Math.round(L/3)),uo=R()*4|0;wall(fm,p,q,4.5,H,N[i],uo/4,(uo+nb)/4,vo/4,(vo+fl)/4,tint,aB);
    var ns=Math.max(1,Math.round(L/6)),dt=R()*ns|0;for(var s=0;s<ns;s++){var c=(face>>i&1)?(s===dt&&ns>1?(R()<.5?9:11):CELLS[R()*CELLS.length|0]):(R()<.5?9:11),u0=(c%4)/4,v0=1-((c/4|0)+1)/3,a=s/ns,b2=(s+1)/ns;
      wall(sm,[p[0]+(q[0]-p[0])*a,p[1]+(q[1]-p[1])*a],[p[0]+(q[0]-p[0])*b2,p[1]+(q[1]-p[1])*b2],0,4.5,N[i],u0+.002,u0+.248,v0+.003,v0+.330,[1,1,1],[R(),R(),1,R()]);
      if((face>>i&1)&&c<9&&R()<.42&&L/ns>4){var mx=p[0]+(q[0]-p[0])*(a+b2)/2+N[i][0]*.62,mz=p[1]+(q[1]-p[1])*(a+b2)/2+N[i][1]*.62,ac=[0xa3231c,0x1f5c3c,0x1c3f73,0xc98a1e,0x6b2340,0xe8e2d2][R()*6|0],lw=L/ns*.84,sl=v(lw);
        function v(l){return l;}var nx=N[i][0],nz=N[i][1],tx=nz,tz=-nx,aw=vc(.9,0,0,0,1,true),ab=vb(aw,x,z),cl=lin(ac),wh=lin(0xf2ede0),ST=8;
        for(var k=0;k<ST;k++){var e0=(k/ST-.5)*lw,e1=((k+1)/ST-.5)*lw,cc=k%2?wh:cl,bx=mx-nx*.6,bz=mz-nz*.6;quad(ab,[bx+tx*e0+nx*1.25,2.75,bz+tz*e0+nz*1.25],[bx+tx*e1+nx*1.25,2.75,bz+tz*e1+nz*1.25],[bx+tx*e1,3.4,bz+tz*e1],[bx+tx*e0,3.4,bz+tz*e0],[nx*.45,.89,nz*.45],{color:cc});quad(ab,[bx+tx*e0+nx*1.25,2.5,bz+tz*e0+nz*1.25],[bx+tx*e1+nx*1.25,2.5,bz+tz*e1+nz*1.25],[bx+tx*e1+nx*1.25,2.75,bz+tz*e1+nz*1.25],[bx+tx*e0+nx*1.25,2.75,bz+tz*e0+nz*1.25],[nx,0,nz],{color:cc});}}
    }}
  var tb=vc(.85,0,0,0),T=vb(tb,x,z),bc={color:base};
  boxB(T,x,4.55,z,w+.34,.32,d+.34,0,bc);
  if((st===3||st===4||(st===2&&fl<7))&&fl<9&&R()<.72){ // telhado de telha
    boxB(T,x,H+.12,z,w+.7,.3,d+.7,0,bc);var tl=bk('tile',X.tile(),{},x,z),ov=.45,X0=x-hw-ov,X1=x+hw+ov,Z0=z-hd-ov,Z1=z+hd+ov,y=H+.27,rh=Math.min(w,d)*.27,mn=Math.min(w,d)/2+ov,lg=w>d,ny=.88,nh=.47,a1,b1;
    if(lg){a1=[X0+mn,y+rh,z];b1=[X1-mn,y+rh,z];quad(tl,[X0,y,Z1],[X1,y,Z1],b1,a1,[0,ny,nh],{});quad(tl,[X1,y,Z0],[X0,y,Z0],a1,b1,[0,ny,-nh],{});quad(tl,[X1,y,Z1],[X1,y,Z0],b1,b1,[nh,ny,0],{});quad(tl,[X0,y,Z0],[X0,y,Z1],a1,a1,[-nh,ny,0],{});}
    else{a1=[x,y+rh,Z1-mn];b1=[x,y+rh,Z0+mn];quad(tl,[X1,y,Z1],[X1,y,Z0],b1,a1,[nh,ny,0],{});quad(tl,[X0,y,Z0],[X0,y,Z1],a1,b1,[-nh,ny,0],{});quad(tl,[X0,y,Z1],[X1,y,Z1],a1,a1,[0,ny,nh],{});quad(tl,[X1,y,Z0],[X0,y,Z0],b1,b1,[0,ny,-nh],{});}
    for(i=0;i<1+(R()*2|0);i++){var px=x+(R()-.5)*w*.5,pz=z+(R()-.5)*d*.5;boxB(T,px,H+rh*.8+.6,pz,.7,2.2,.9,0,{color:lin(0xd8c8b0)});boxB(T,px,H+rh*.8+1.75,pz,.85,.14,1.05,0,{color:lin(0x9a4a2c)});}
  }else{
    var rf=bk('roof',X.ground('conc',0,0x8e8a84),{},x,z);quad(rf,[x-hw,H,z+hd],[x+hw,H,z+hd],[x+hw,H,z-hd],[x-hw,H,z-hd],[0,1,0],{});
    [[0,hd,w+.24,.3],[0,-hd,w+.24,.3],[hw,0,.3,d],[-hw,0,.3,d]].forEach(function(e){boxB(T,x+e[0],H+.45,z+e[1],e[2],1.0,e[3],0,bc);});
    if(o.lite&&R()<.4)return H;
    var ac2={color:lin(0xb4b8ba)};for(i=0;i<1+(R()*3|0);i++){var ux=x+(R()-.5)*(w-3.5),uz=z+(R()-.5)*(d-3.5),uw=1.4+R()*1.2;boxB(T,ux,H+.75,uz,uw,1.1,1.3,0,ac2);boxB(T,ux,H+1.34,uz,uw*.5,.1,.8,0,{color:lin(0x33363a)});}
    if(R()<.55)boxB(T,x+(R()-.5)*(w-5),H+1.5,z+(R()-.5)*(d-5),3.2,3,2.8,0,bc);
    if(R()<.3){var tx2=x+(R()-.5)*(w-4),tz2=z+(R()-.5)*(d-4);X.G(CYL,X.M(tx2,H+2.4,tz2,0,0,0,1.1,1.1,1.1),0x7d6a52);boxB(T,tx2,H+.7,tz2,1.4,1.2,1.4,0,{color:lin(0x44474a)});}
    if(h>45){var an=x+w*.18;X.B(an,H+5,z,.14,9,.14,0xc8ccd0,{r:.4,m:1});X.B(an,H+7,z,1.6,.06,.06,0xc8ccd0,{r:.4,m:1});X.B(an,H+9.6,z,.3,.3,.3,0xff2200,{e:3});}
  }
  return H;};
var CYL=new THREE.CylinderGeometry(1,1,2.2,14);X.CYL=CYL;
// ═══ ÁRVORES ═══
var TREES=[],TG={},LFM=null;
function leafMat(){if(LFM)return LFM;var m=LFM=new THREE.MeshStandardMaterial({color:0xffffff,map:X.tex('leaf',{c:new Uint8Array([70,110,40,0]),clamp:1}),alphaTest:.42,side:THREE.DoubleSide,roughness:.75,vertexColors:true});
  X.patch(m,'leaf',function(s){X.rep(s,'vertexShader','#include <begin_vertex>','vec3 transformed=position;\n#ifdef USE_INSTANCING\nfloat _f=instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.4;float _k=color.g*.10*(1.+uRain);transformed.x+=sin(uT*1.4+_f+position.y*.7)*_k;transformed.z+=cos(uT*1.1+_f+position.x*.8)*_k;\n#endif\n');s.vertexShader='uniform float uT,uRain;\n'+s.vertexShader;
    X.rep(s,'fragmentShader','#include <map_fragment>','vec4 tl=texture2D(map,vUv);if(tl.a<.42)discard;vec3 tc=X2L(tl.rgb);diffuseColor=vec4(tc*vColor.r*1.25,1.);'.replace('X2L','toL'));s.fragmentShader=X.SRGB+s.fragmentShader;X.rep(s,'fragmentShader','#include <color_fragment>','');X.rep(s,'fragmentShader','#include <alphatest_fragment>','');
    X.rep(s,'fragmentShader','#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 geometryNormal=normal;');
    X.rep(s,'fragmentShader','#include <aomap_fragment>','reflectedLight.indirectDiffuse*=vColor.b;reflectedLight.indirectSpecular*=.15;reflectedLight.directSpecular*=.3;\n#if NUM_DIR_LIGHTS>0\nfloat bk_=max(0.,dot(-normal,directionalLights[0].direction));reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*bk_*.16*vColor.b;\n#endif\n');});
  LFM.dm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.map,alphaTest:.42,side:THREE.DoubleSide});return m;}
function treeGeo(kind,v){var k=kind+'_'+v;if(TG[k])return TG[k];var R=rnd(kind*97+v*31+5),P=[],N=[],U=[],C=[],I=[],TP=[],TN=[],TC=[],TI=[];
  function tube(a,b,r0,r1,n){n=n||6;var A=new V3().fromArray(a),B=new V3().fromArray(b),d=B.clone().sub(A).normalize(),u=Math.abs(d.y)<.9?new V3(0,1,0).cross(d).normalize():new V3(1,0,0).cross(d).normalize(),w=d.clone().cross(u),o=TP.length/3;
    for(var i=0;i<=n;i++){var t=i/n*6.2832,q=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(w,Math.sin(t));TP.push(A.x+q.x*r0,A.y+q.y*r0,A.z+q.z*r0,B.x+q.x*r1,B.y+q.y*r1,B.z+q.z*r1);TN.push(q.x,q.y,q.z,q.x,q.y,q.z);}
    for(i=0;i<n;i++){var j=o+i*2;TI.push(j,j+2,j+1,j+1,j+2,j+3);}}
  function card(c,sz,cell,ctr,dn,ax){ // cartão virado ao acaso, normais esféricas
    var t=R()*6.283,f=(R()-.5)*1.5,q=new THREE.Quaternion().setFromEuler(new THREE.Euler(f,t,R()*6.28,'YXZ')),cu=cell%2*.5,cv=cell<2?.5:0,o=P.length/3,E=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];if(ax)q=ax;var sh=.62+.5*R();
    for(var i=0;i<4;i++){var p=new V3(E[i][0]*sz,(E[i][1]+(ax?.5:0))*sz*(ax?1.55:1),0).applyQuaternion(q).add(c),n=p.clone().sub(ctr);n.y*=.8;n.y+=dn||0;var l=n.length();n.normalize();P.push(p.x,p.y,p.z);N.push(n.x,n.y,n.z);U.push(cu+.004+(E[i][0]+.5)*.492,cv+.004+(E[i][1]+.5)*.492);C.push(sh,Math.min(1.2,.3+p.y*.09),ax?.9:Math.min(1,.35+.65*Math.pow(l/(X_r||1),1.3)));}
    I.push(o,o+1,o+2,o,o+2,o+3);}
  var X_r=1,i,a,r;
  if(kind<2){var H=5.6,cr=2.35+v*.25;X_r=cr;tube([0,0,0],[.05,2.4,0],.20,.14,8);for(i=0;i<5;i++){a=i*1.257+R();r=cr*.62;tube([.05,2.2+R()*.5,0],[Math.cos(a)*r,3.7+R()*1.4,Math.sin(a)*r],.10,.035,5);}tube([.05,2.4,0],[0,5,0],.13,.04,6);var ct=new V3(0,H-.9,0);
    for(i=0;i<34;i++){a=i*2.39996;var y=1-2*(i+.5)/34;r=Math.sqrt(1-y*y)*cr*(.62+.38*R());card(new V3(Math.cos(a)*r,ct.y+y*cr*.86,Math.sin(a)*r),2.1+R()*.6,kind===0?0:(R()<.8?1:0),ct,.15);}}
  else if(kind===2){X_r=3.2;tube([0,0,0],[.25,3.4,.1],.22,.16,8);tube([.25,3.4,.1],[.1,6.2,0],.16,.09,7);for(i=0;i<7;i++){a=i*.9+R()*.4;tube([.2,4.6+R()*.9,.05],[Math.cos(a)*2.2,6.5+R()*.3,Math.sin(a)*2.2],.075,.03,5);}var c2=new V3(0,5.6,0);for(i=0;i<36;i++){a=i*2.39996;r=3.0*Math.sqrt((i+.5)/36);card(new V3(Math.cos(a)*r,6.7+(1-r*r/10)*.9*R()+.2*(1-r/3),Math.sin(a)*r),1.9+R()*.5,2,c2,.7);}}
  else if(kind===3){var th=7.2+v*1.2,px=0;for(i=0;i<6;i++){var n0=px,n1=px+.07*(i-1);tube([n0,th*i/6,0],[n1,th*(i+1)/6,0],.19-.008*i,.182-.008*i,8);px=n1;}var tp=new V3(px,th,0);for(i=0;i<20;i++){a=i*2.39996;var pt=1.25-i*.105,q=new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2-pt,a,0,'YXZ'));card(tp.clone(),2.0,3,tp.clone().add(new V3(0,-1.6,0)),.4,q);}
    // dobrar as folhas
    for(i=0;i<P.length;i+=3){var dx=P[i]-tp.x,dz=P[i+2]-tp.z;P[i+1]-=(dx*dx+dz*dz)*.13;}}
  else{X_r=1;var c4=new V3(0,3,0);tube([0,0,0],[0,1,0],.14,.12,6);for(i=0;i<30;i++){var yy=.6+i/30*6,rr=.62*Math.sin(Math.PI*Math.min(1,.18+i/30*.80));a=i*2.4;card(new V3(Math.cos(a)*rr,yy,Math.sin(a)*rr),1.35,2,new V3(0,yy-.2,0),.1);card(new V3(Math.cos(a+3)*rr,yy,Math.sin(a+3)*rr),1.25,0,new V3(0,yy-.2,0),.1);}for(i=0;i<C.length;i+=3)C[i]*=.55;}
  function mk(p,n,x){var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));for(var s in x)g.setAttribute(s,new THREE.Float32BufferAttribute(x[s][0],x[s][1]));return g;}
  var L=mk(P,N,{uv:[U,2],color:[C,3]});L.setIndex(I);var T=mk(TP,TN,{});T.setIndex(TI);TG[k]={L:L,T:T};return TG[k];}
X.tree=function(x,z,h,kind){TREES.push([x,z,h||5.5,kind]);};
var CITY=[ // zonas: caixa, árvore
 {x0:-175,x1:175,z0:-430,z1:75,t:0},{x0:-180,x1:180,z0:245,z1:650,t:1},{x0:-150,x1:150,z0:-4900,z1:-4640,t:2},{x0:1390,x1:1700,z0:-210,z1:210,t:3},{x0:-1700,x1:-1390,z0:-210,z1:210,t:0},{x0:-130,x1:130,z0:1080,z1:1460,t:1},{x0:630,x1:880,z0:630,z1:890,t:3}];
X.CITY=CITY;
X.kindAt=function(x,z){for(var i=0;i<CITY.length;i++){var c=CITY[i];if(x>c.x0-20&&x<c.x1+20&&z>c.z0-20&&z<c.z1+20)return c.t;}return ((x*13+z*7)&3)===0?4:2;};
var barkM=null;
X.plantTrees=function(scene,ok){
  var G={};TREES.forEach(function(t){if(!ok(t[0],t[1]))return;var hk=Math.floor(t[0]/8)+'_'+Math.floor(t[1]/8);(X.TH[hk]=X.TH[hk]||[]).push(t);var k=t[3]===undefined?X.kindAt(t[0],t[1]):t[3],v=(Math.abs(Math.round(t[0]*3+t[1]*7))&1),q=k+'_'+v+'_'+Math.floor(t[0]/CH)+'_'+Math.floor(t[1]/CH);(G[q]=G[q]||{k:k,v:v,l:[]}).l.push(t);});
  if(!barkM){barkM=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.95});X.patch(barkM,'bark',function(s){X.rep(s,'fragmentShader','#include <color_fragment>','float b=texture2D(tNz,vec2((vWP.x+vWP.z)*1.9,vWP.y*.33)).r;float b2=texture2D(tNz,vWP.xy*.5).g;diffuseColor.rgb=mix(vec3(.085,.062,.045),vec3(.24,.20,.155),b*.7+b2*.35)*(1.-.4*uWet);');});}
  var lm=leafMat(),m4,o=new THREE.Object3D();
  for(var q in G){var g=G[q],T=treeGeo(g.k,g.v),n=g.l.length,a=new THREE.InstancedMesh(T.L,lm,n),b=new THREE.InstancedMesh(T.T,barkM,n),cx=0,cz=0;a.customDepthMaterial=lm.dm;
    g.l.forEach(function(t,i){var r=rnd(Math.round(t[0]*11+t[1]*17)+9);var s=t[2]/6*(.88+r()*.26);o.position.set(t[0],0,t[1]);o.rotation.set(0,r()*6.28,0);o.scale.set(s,s*(.92+r()*.2),s);o.updateMatrix();a.setMatrixAt(i,o.matrix);b.setMatrixAt(i,o.matrix);cx+=t[0]/n;cz+=t[1]/n;});
    [a,b].forEach(function(m){m.castShadow=true;m.receiveShadow=true;m.userData.ctr=[cx,cz,CH*.75];scene.add(m);X.INST.push(m);});}
  TREES=[];};
X.INST=[];
// recorte manual por distância/ângulo das instâncias (o three r128 não o faz bem)
var _fr=new THREE.Frustum(),_pm=new THREE.Matrix4(),_sp=new THREE.Sphere();
X.cullInst=function(cams,far){for(var i=0;i<X.INST.length;i++){var m=X.INST[i],c=m.userData.ctr;if(m.userData.off){m.visible=false;continue;}var vis=false;for(var k=0;k<cams.length&&!vis;k++){var cm=cams[k],dx=cm.position.x-c[0],dz=cm.position.z-c[1],d=Math.sqrt(dx*dx+dz*dz)-c[2];if(d>(m.userData.far||far))continue;if(d<30){vis=true;break;}_pm.multiplyMatrices(cm.projectionMatrix,cm.matrixWorldInverse);_fr.setFromProjectionMatrix(_pm);_sp.center.set(c[0],5,c[1]);_sp.radius=c[2]+45;vis=_fr.intersectsSphere(_sp);}m.visible=vis;if(m.userData.cs===undefined)m.userData.cs=m.castShadow;if(m.userData.cs){var f=X.me&&X.ready?X.me():cams[0].position;dx=f.x-c[0];dz=f.z-c[1];m.castShadow=Math.sqrt(dx*dx+dz*dz)<c[2]+(X.shR||95)*1.25;}}};
// ═══ OBJETOS DE RUA (derrubáveis) ═══
var PR={},PH={};X.PROPS=PR;X.PH=PH;
function gMerge(L){var p=[],n=[],c=[];L.forEach(function(q){var g=q[0].index?q[0].toNonIndexed():q[0],t=new V3(),N=new THREE.Matrix3().getNormalMatrix(q[1]),k=lin(q[2]),e=q[3]||0;for(var i=0;i<g.attributes.position.count;i++){t.fromBufferAttribute(g.attributes.position,i).applyMatrix4(q[1]);p.push(t.x,t.y,t.z);t.fromBufferAttribute(g.attributes.normal,i).applyMatrix3(N).normalize();n.push(t.x,t.y,t.z);c.push(k[0],k[1],k[2],e);}});var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('aC',new THREE.Float32BufferAttribute(c,4));g.computeBoundingSphere();return g;}
X.gMerge=gMerge;
var bx=new THREE.BoxGeometry(1,1,1),cy=new THREE.CylinderGeometry(.5,.5,1,12),cn=new THREE.CylinderGeometry(.35,.5,1,12),sp=new THREE.SphereGeometry(.5,12,8),M=X.M;
var pM=null;
X.propMat=function(){if(pM)return pM;pM=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.5,metalness:.1});X.patch(pM,'prop',function(s){s.uniforms.uTL=X.tl;s.vertexShader='attribute vec4 aC;varying vec4 vC;'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvC=aC;');s.fragmentShader='uniform float uTL;varying vec4 vC;'+s.fragmentShader;
  X.rep(s,'fragmentShader','#include <color_fragment>','diffuseColor.rgb=vC.rgb*(.85+.3*texture2D(tNz,vWP.xy*.4+vWP.z*.3).g);');
  // aC.a: 1 = acende à noite ; 2..4 semáforo (vermelho, amarelo, verde) ; 5 sempre aceso
  X.rep(s,'fragmentShader','#include <emissivemap_fragment>','float e=floor(vC.a+.5);if(e==1.)totalEmissiveRadiance=vC.rgb*9.*uNight;else if(e==5.)totalEmissiveRadiance=vC.rgb*1.6;else if(e>=2.){float ph=mod(uTL+(abs(vWN.x)>.5?10.:0.),20.);float on=e==4.?step(ph,8.):e==3.?step(8.,ph)*step(ph,9.6):step(9.6,ph);totalEmissiveRadiance=vC.rgb*on*7.;diffuseColor.rgb*=.12+on;}');
  X.rep(s,'fragmentShader','#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,.25,uWet*.6);');});return pM;};
function tl(a){var L=[[bx,M(a?.35:0,0,0),0]];return L;}
var PG={
 lamp:function(){return gMerge([[cn,M(0,.35,0,0,0,0,.34,.7,.34),0x23282c],[cy,M(0,3.6,0,0,0,0,.13,6.6,.13),0x2a3035],[bx,M(0,6.95,.75,-.12,0,0,.09,.09,1.7),0x2a3035],[bx,M(0,7.03,1.65,0,0,0,.30,.12,.72),0x2a3035],[bx,M(0,6.955,1.66,0,0,0,.24,.03,.6),0xffd9a0,1]]);},
 bench:function(){var L=[];[-.55,.55].forEach(function(x){L.push([bx,M(x,.22,0,0,0,0,.07,.44,.42),0x22272a],[bx,M(x,.62,-.20,-.18,0,0,.06,.5,.06),0x22272a]);});[-.14,0,.14].forEach(function(z){L.push([bx,M(0,.46,z,0,0,0,1.6,.05,.11),0x8a5a32]);});[.6,.76].forEach(function(y,i){L.push([bx,M(0,y,-.2-i*.03,-.18,0,0,1.6,.11,.045),0x8a5a32]);});return gMerge(L);},
 bin:function(){return gMerge([[cy,M(0,.48,0,0,0,0,.5,.9,.5),0x2d5a43],[cy,M(0,.96,0,0,0,0,.56,.08,.56),0x1d2422],[cy,M(0,.12,0,0,0,0,.54,.06,.54),0x1d2422]]);},
 hyd:function(){return gMerge([[cy,M(0,.3,0,0,0,0,.26,.6,.26),0xb3231b],[sp,M(0,.62,0,0,0,0,.28,.24,.28),0xb3231b],[cy,M(0,.4,0,0,0,Math.PI/2,.14,.48,.14),0xd8d3c4],[cy,M(0,.04,0,0,0,0,.36,.08,.36),0x7d1914]]);},
 boll:function(){return gMerge([[cy,M(0,.42,0,0,0,0,.13,.84,.13),0x2b3034],[sp,M(0,.86,0,0,0,0,.17,.17,.17),0x2b3034],[cy,M(0,.7,0,0,0,0,.14,.07,.14),0xe8e4d8]]);},
 cone:function(){return gMerge([[bx,M(0,.03,0,0,0,0,.42,.06,.42),0xd8480f],[new THREE.CylinderGeometry(.03,.16,.62,12),M(0,.36,0),0xe8541a],[new THREE.CylinderGeometry(.075,.115,.14,12),M(0,.4,0),0xf4f4f0]]);},
 sem:function(){var L=[[cy,M(0,1.75,0,0,0,0,.13,3.5,.13),0x23282c],[bx,M(0,3.35,.16,0,0,0,.36,1.02,.24),0x15181a]];[[.32,2,0xff1a0a],[0,3,0xffa50a],[-.32,4,0x18ff5a]].forEach(function(q){L.push([cy,M(0,3.35+q[0],.285,Math.PI/2,0,0,.22,.03,.22),q[2],q[1]],[bx,M(0,3.35+q[0]+.14,.36,0,0,0,.26,.03,.18),0x15181a]);});return gMerge(L);},
 kio:function(){var L=[[bx,M(0,1.2,0,0,0,0,2.4,2.4,2.0),0x1f5c46],[bx,M(0,2.5,0,0,0,0,3.4,.16,3.0),0x174434],[new THREE.ConeGeometry(2.1,.9,4),M(0,3.0,0,0,Math.PI/4,0),0x1f5c46],[bx,M(0,1.55,1.02,0,0,0,1.9,.95,.04),0xffe0a8,1],[bx,M(0,1.02,1.2,0,0,0,2.1,.07,.45),0xc9b48a],[bx,M(0,2.25,1.52,0,0,0,2.2,.34,.06),0xf2e6c4,5]];return gMerge(L);},
 ped:function(){return gMerge([[cy,M(0,1.3,0,0,0,0,.09,2.6,.09),0x9aa0a4],[cy,M(0,2.75,.04,Math.PI/2,0,0,.62,.04,.62),0x1550b8],[new THREE.CylinderGeometry(.2,.2,.01,3),M(0,2.72,.068,Math.PI/2,0,0),0xf4f4f0]]);},
 cx:function(){return gMerge([[bx,M(0,.24,0,0,0,0,.6,.48,.5),0xa47842],[bx,M(0,.485,0,0,0,0,.12,.01,.5),0xc9a469]]);}
};
var PL={};
// ry: direção para onde aponta (+z local)
X.prop=function(t,x,z,ry,y){(PL[t]=PL[t]||[]).push([x,z,ry||0,y||0]);};
X.buildProps=function(scene){for(var t in PL){var G={};PL[t].forEach(function(p){var k=Math.floor(p[0]/CH)+'_'+Math.floor(p[1]/CH);(G[k]=G[k]||[]).push(p);});var g=PG[t]();
  for(var k in G){var l=G[k],m=new THREE.InstancedMesh(g,X.propMat(),l.length),o=new THREE.Object3D(),cx=0,cz=0;l.forEach(function(p,i){o.position.set(p[0],p[3],p[1]);o.rotation.set(0,p[2],0);o.updateMatrix();m.setMatrixAt(i,o.matrix);cx+=p[0]/l.length;cz+=p[1]/l.length;
      var h=Math.floor(p[0]/8)+'_'+Math.floor(p[1]/8),r={lamp:.2,bench:.7,bin:.3,hyd:.25,boll:.15,cone:.25,sem:.2,kio:1.6,ped:.15,cx:.4}[t];(PH[h]=PH[h]||[]).push({t:t,x:p[0],z:p[1],ry:p[2],y:p[3],r:r,m:m,i:i,s:0});});
    m.castShadow=t!=='ped';m.receiveShadow=true;m.userData.ctr=[cx,cz,CH*.75];m.userData.far=t==='lamp'||t==='sem'||t==='kio'?420:170;scene.add(m);X.INST.push(m);}}
  X.LAMPS=(PL.lamp||[]).map(function(p){return [p[0]+Math.sin(p[2])*1.65,p[1]+Math.cos(p[2])*1.65];});PL={};};
// decalques no chão
var DC={};
X.decal=function(c,x,z,sx,sz,ry,y){var k=Math.floor(x/CH)+'_'+Math.floor(z/CH);(DC[k]=DC[k]||[]).push([c,x,z,sx,sz,ry||0,y||.03]);};
X.buildDecals=function(scene){var m=new THREE.MeshStandardMaterial({map:X.tex('decal',{c:new Uint8Array([0,0,0,0]),clamp:1}),transparent:true,depthWrite:false,roughness:.7,polygonOffset:true,polygonOffsetFactor:-9,polygonOffsetUnits:-30});X.patch(m,'dec',function(s){s.fragmentShader=X.SRGB+s.fragmentShader;X.rep(s,'fragmentShader','#include <map_fragment>','vec4 dt=texture2D(map,vUv);diffuseColor=vec4(toL(dt.rgb)*(1.-.35*uWet),dt.a*(1.-smoothstep(120.,200.,length(vWP-cameraPosition))));');});
  for(var k in DC){var P=[],N=[],U=[],I=[],cx=0,cz=0;DC[k].forEach(function(d,i){var s=Math.sin(d[5]),c=Math.cos(d[5]),u=d[0]%4/4,v=1-((d[0]/4|0)+1)/4;[[-1,1,0,0],[1,1,1,0],[1,-1,1,1],[-1,-1,0,1]].forEach(function(e){var a=e[0]*d[3]/2,b=e[1]*d[4]/2;P.push(d[1]+a*c+b*s,d[6],d[2]-a*s+b*c);N.push(0,1,0);U.push(u+.003+e[2]*.244,v+.003+e[3]*.244);});I.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3);});
    var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeBoundingSphere();var q=new THREE.Mesh(g,m);q.receiveShadow=true;q.renderOrder=1;q.matrixAutoUpdate=false;scene.add(q);}
  DC={};};
// ═══ ENCHER OS QUARTEIRÕES ═══
X.BLK=[];
X.fill=function(col,addCol,grids,keep){
  var N0=col.length;
  function hit(x,z,hw,hd,m){for(var i=0;i<col.length;i++){var b=col[i];if(Math.abs(x-b.x)<hw+b.hw-.5+m&&Math.abs(z-b.z)<hd+b.hd-.5+m)return true;}return false;}
  X.hit=hit;
  grids.forEach(function(g,gi){for(var i=0;i<g.ns.length-1;i++)for(var j=0;j<g.ew.length-1;j++){
    var x0=g.ns[i]+9,x1=g.ns[i+1]-9,z0=g.ew[j]+9,z1=g.ew[j+1]-9,cx=(x0+x1)/2,cz=(z0+z1)/2,R=rnd(gi*7919+i*131+j*37+11),W=x1-x0,D=z1-z0;if(W<6||D<6)continue;
    var kp=keep(cx,cz,W/2,D/2),fl=X.flat.some(function(f){return f[2]<60&&f[3]<60&&Math.abs(f[0]-cx)<W/2+f[2]-1&&Math.abs(f[1]-cz)<D/2+f[3]-1;}),B={x0:x0,x1:x1,z0:z0,z1:z1,up:!fl};X.BLK.push(B);
    var park=!kp&&!fl&&W>20&&R()<.13;
    if(!fl){var k=park?'grass':(R()<.5?'calc':'conc'),b=bk('blk'+k,X.ground(k,1),{},cx,cz);quad(b,[x0,.095,z1],[x1,.095,z1],[x1,.095,z0],[x0,.095,z0],[0,1,0],{});}
    if(kp){for(var t=0;t<14;t++){var a=R()*6.28,px=cx+Math.cos(a)*(W/2-2),pz=cz+Math.sin(a)*(D/2-2);if(!hit(px,pz,1.6,1.6,.5))X.tree(px,pz,5+R()*2);}continue;}
    if(park){ // jardim: caminhos em cruz, estátua, árvores, bancos
      var bw=bk('sw2',X.ground('calcw',3),{},cx,cz);[[cx,cz,W,3.2],[cx,cz,3.2,D]].forEach(function(q){quad(bw,[q[0]-q[2]/2,.105,q[1]+q[3]/2],[q[0]+q[2]/2,.105,q[1]+q[3]/2],[q[0]+q[2]/2,.105,q[1]-q[3]/2],[q[0]-q[2]/2,.105,q[1]-q[3]/2],[0,1,0],{});});
      for(var q=0;q<26;q++){var tx=x0+2+R()*(W-4),tz=z0+2+R()*(D-4);if(Math.abs(tx-cx)>2.4&&Math.abs(tz-cz)>2.4&&!hit(tx,tz,1.4,1.4,.4))X.tree(tx,tz,5+R()*3,R()<.25?4:undefined);}
      [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(e){X.prop('bench',cx+e[0]*W*.32,cz+e[1]*2.2,e[1]>0?Math.PI:0,.1);X.prop('lamp',cx+e[0]*2.3,cz+e[1]*D*.3,e[0]>0?-Math.PI/2:Math.PI/2,.1);});X.prop('kio',x1-3,cz+4,Math.PI/2,.1);continue;}
    // lotes à volta do quarteirão
    var lite=true,ps=[];
    [[0,1],[1,0],[0,-1],[-1,0]].forEach(function(n,s){var L=n[0]?D:W,off=0,s0=R()*2;
      off=s0;while(off<L-6){var w=8+R()*7;if(off+w>L-3)w=L-off;if(w<6)break;var ok=false,dp=[12.5,10.5,8.5,7];for(var q=0;q<dp.length&&!ok;q++){var d=Math.min(dp[q],(n[0]?W:D)-1),u=off+w/2-L/2,bx_=n[0]?(n[0]>0?x1-d/2:x0+d/2):cx+u,bz_=n[0]?cz+u:(n[1]>0?z1-d/2:z0+d/2),hw=(n[0]?d:w)/2,hd=(n[0]?w:d)/2;
          if(!hit(bx_,bz_,hw,hd,.02)){ok=true;var fh=gi===2?9+R()*9:gi===0||gi===3?12+R()*20:12+R()*15,face=n[1]>0?1:n[0]>0?2:n[1]<0?4:8;
            // esquinas também têm montras
            if(off<.6||off+w>L-.6)face=15;X.building(bx_,bz_,hw*2,hd*2,fh,(R()*10)|0,{lite:1,face:face});col.push({x:bx_,z:bz_,hw:hw+.5,hd:hd+.5});}}
        off+=w+(ok?.02:.5)+(R()<.10?3:0);if(!ok)off-=w-2.5;}});
    // pátio
    for(var y=0;y<6;y++){var tx2=x0+4+R()*(W-8),tz2=z0+4+R()*(D-8);if(!hit(tx2,tz2,1,1,.3))X.tree(tx2,tz2,4.5+R()*2);}
  }});
  return col.length-N0;};
// passeios: árvores, candeeiros, bancos, sinais, carros estacionados
X.PARK=[];
X.street=function(resv){
  var R=rnd(4242);
  X.STR.forEach(function(s,si){if(s.r.t!==1)return;var L=s.b-s.a;if(L<14)return;var out=s.sd,c=s.c-out*.85,ry=s.ax==='z'?(out>0?-Math.PI/2:Math.PI/2):(out>0?Math.PI:0),n=Math.max(1,Math.floor(L/12.5)),off=(L-(n-1)*12.5)/2;
    for(var i=0;i<n;i++){var u=s.a+off+i*12.5,x=s.ax==='z'?c:u,z=s.ax==='z'?u:c;if(resv(x,z,2.2))continue;if((i+si)%3===1)X.prop('lamp',x,z,ry,.1);else{X.tree(x,z,4.6+R()*1.2);X.B(x,.115,z,1.3,.05,1.3,0x3b2c1e,{r:1});}
      var v=u+5+R()*2.5,x2=s.ax==='z'?c:v,z2=s.ax==='z'?v:c,k=R();if(v<s.b-3&&!resv(x2,z2,1.5)){if(k<.16)X.prop('bench',x2,z2,ry+Math.PI,.1);else if(k<.33)X.prop('bin',x2,z2,0,.1);else if(k<.40)X.prop('hyd',x2,z2,0,.1);else if(k<.48)X.prop('cx',x2,z2,R()*3,.1);}}
    [s.a+1,s.b-1].forEach(function(u){for(var q=0;q<3;q++){var uu=u+(u<(s.a+s.b)/2?1:-1)*q*1.4;X.prop('boll',s.ax==='z'?s.c-out*1.2:uu,s.ax==='z'?uu:s.c-out*1.2,0,.1);}});
  });
  X.VS.forEach(function(s){if(s.r.t!==1)return;var r=s.r,L=s.b-s.a;
    [1,-1].forEach(function(sd){for(var u=s.a+15;u<s.b-14;u+=6.2){if(R()<.42)continue;var x=r.ax==='z'?r.c+sd*4.85:u,z=r.ax==='z'?u:r.c+sd*4.85;if(resv(x,z,4,true))continue;var h=r.ax==='z'?(sd>0?Math.PI:0):(sd>0?Math.PI/2:-Math.PI/2);if(R()<.12)h+=Math.PI;X.PARK.push([x,z,h+(R()-.5)*.05]);}
      if(s.A||s.B){} });
    // decalques
    for(var q=0;q<L/26;q++){var c=[3,5,6,7,8,9,9,14,7][R()*9|0],a=(R()-.5)*7,uu=s.a+6+R()*(L-12);var sz=c===3?.8:c===14?3.4:2+R()*2.4;X.decal(c,r.ax==='z'?r.c+a:uu,r.ax==='z'?uu:r.c+a,sz,sz,R()*6.28);}
    for(q=0;q<2;q++){var e=q?5.6:-5.6,u2=s.a+8+R()*(L-16);X.decal(4,r.ax==='z'?r.c+e:u2,r.ax==='z'?u2:r.c+e,.9,.9,r.ax==='z'?Math.PI/2:0);}
    // setas antes dos cruzamentos
    [[s.A,s.a+9,-1],[s.B,s.b-9,1]].forEach(function(e){if(!e[0]||L<34)return;var d=e[2],lane=-d*2.05,ar=[0,2,0,1][R()*4|0];if(r.ax==='z')X.decal(ar,r.c+lane,e[1],1.5,3.2,d>0?Math.PI:0);else X.decal(ar,e[1],r.c-lane,1.5,3.2,d>0?-Math.PI/2:Math.PI/2);});
  });
  // semáforos e sinais nos cruzamentos
  X.NODES.forEach(function(n){if(n.n.t!==1||n.e.t!==1)return;var h=n.n.w/2,k=n.e.w/2;n.sem=((n.x*3+n.z)/10&1)===0||Math.abs(n.x)<1;
    if(n.sem){if(n.e.b>n.x+9&&n.e.a<n.x-9||1){[[-h-.7,-k-.7,Math.PI,'z'],[h+.7,k+.7,0,'z'],[h+.7,-k-.7,Math.PI/2,'x'],[-h-.7,k+.7,-Math.PI/2,'x']].forEach(function(p){X.prop('sem',n.x+p[0],n.z+p[1],p[2],.1);});}}
    else X.prop('ped',n.x+h+.6,n.z+k+3,0,.1);});};
X.tlState=function(ax,t){var ph=((t%20)+20)%20;if(ax==='x')ph=(ph+10)%20;return ph<8?0:ph<9.6?1:2;};
})(CRX);
