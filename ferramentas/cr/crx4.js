// ═══════════ trânsito, peões, estacionados, colisões e bonecos ═══════════
(function(X){
"use strict";
var TAU=Math.PI*2;function wrap(a){return Math.atan2(Math.sin(a),Math.cos(a));}
function ss(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);}
// altura das pontes e rampas
X.by=function(x,z){if(x>-11&&x<11){if(z>60&&z<260){if(z<100)return 3*ss((z-60)/40);if(z<=220)return 3;return 3*ss((260-z)/40);}if(z>632&&z<1108){if(z<712)return 8*ss((z-632)/80);if(z<=1028)return 8;return 8*ss((1108-z)/80);}}
  else if(x>50&&x<70&&z>52&&z<264){if(z<96)return 3*ss((z-52)/44);if(z<=220)return 3;return 3*ss((264-z)/44);}return 0;};
X.gh=function(x,z){return X.by(x,z)||X.hy(x,z);};
// ── grafo ──
var segs=null,A=[];X.cars=A;
function graph(){segs=X.SEG;segs.forEach(function(s,i){s.i=i;s.e=[null,null];s.m=s.r.ax==='z'?[s.r.c,(s.a+s.b)/2]:[(s.a+s.b)/2,s.r.c];});
  X.NODES.forEach(function(n){n.q=[];n.arm=[];segs.forEach(function(s){var c=s.r.ax==='z'?n.x:n.z,o=s.r.ax==='z'?n.z:n.x,q=s.r.ax==='z'?n.e:n.n;if((s.r.ax==='z'?n.n:n.e)!==s.r)return;[s.a,s.b].forEach(function(u,k){if(Math.abs(Math.abs(u-o)-q.w/2)<1.2&&(k?u<o:u>o)){s.e[k]=n;n.arm.push([s,k]);}});});});
  segs.forEach(function(s){[0,1].forEach(function(k){if(s.e[k])return;var u=k?s.b:s.a;segs.forEach(function(t){if(t!==s&&t.r.ax===s.r.ax&&Math.abs(t.r.c-s.r.c)<1&&Math.abs((k?t.a:t.b)-u)<6)s['j'+k]=t;});});});}
function lane(s){return s.r.t===2?3.1:2.05;}
function pos(s,d,u,o){var L=lane(s);return s.r.ax==='z'?{x:s.r.c-d*L,z:u,a:d>0?0:Math.PI}:{x:u,z:s.r.c+d*L,a:d>0?Math.PI/2:-Math.PI/2};}
var KIND=[0,1,5,'suv','van','hatchw',2,6,'taxi','suv',5,0,1,'taxi',10,0],COL=[0xf2f2f0,0x16181b,0x8b9095,0xb9bdc1,0x23406e,0x7d1417,0x2d4a3a,0xc2a878,0x5a6470,0x3a6f9c,0xa8341f,0xe0dccf,0x1c2a44,0x6a6f45,0xd49a2a];
X.anchors=function(){var r=[X.me()];if(window.splitMode>0&&window.p2CarGroup)r.push(window.p2OnFoot?{x:p2WkX,z:p2WkZ}:{x:p2X,z:p2Z});return r;};
X.nCars=30;
function mk(i){var k=KIND[i%KIND.length];if(k==='hatchw')k=0;var c=COL[(i*7+3)%COL.length];if(k==='van')c=[0xf2f2f0,0xe8e4da,0x3a5a7a][i%3];if(k===10)c=0xf0b80c;var R=X.car(c,k,{far:26,dt:.4+(i%4)*.15,c2:k===2?0x111111:k===10?0xf4f4f0:undefined});
  var a={g:R.g,R:R,speed:.52+((i*37)%11)*.03,hasBoat:false,s:null,d:1,u:0,v:0,ox:0,oz:0,oa:0,vx:0,vz:0,hit:0,sp:0,wait:0};if(k===10)a.speed=.45;
  if(i%13===6&&window.buildBoatTrailer){var t=buildBoatTrailer();t.position.set(0,0,-5);R.g.add(t);a.hasBoat=true;}a.g.visible=false;X.scene.add(a.g);return a;}
X.initTraffic=function(n){graph();for(var i=0;i<n;i++)A.push(mk(i));};
function gapOk(s,d,u,me){for(var i=0;i<A.length;i++){var b=A[i];if(b!==me&&b.s===s&&b.d===d&&Math.abs(b.u-u)<13)return false;}return true;}
function spawn(a,min,max,first){var an=X.anchors(),p=an[Math.random()*an.length|0];for(var t=0;t<40;t++){var s=segs[Math.random()*segs.length|0],L=s.b-s.a;if(L<20)continue;var dx=s.m[0]-p.x,dz=s.m[1]-p.z;if(dx*dx+dz*dz>Math.pow(max+L/2,2))continue;var u=s.a+7+Math.random()*(L-14);if(s.r.t===2){var pc=s.r.ax==='z'?p.z:p.x;u=pc+(Math.random()<.5?-1:1)*(min+Math.random()*(max-min));if(u<s.a+8||u>s.b-8)continue;}
    var d=Math.random()<.5?1:-1,q=pos(s,d,u),ex=q.x-p.x,ez=q.z-p.z,D=Math.sqrt(ex*ex+ez*ez);if(D<min||D>max||!gapOk(s,d,u,a))continue;
    a.s=s;a.d=d;a.u=u;a.c=null;a.nx=null;a.v=a.speed*14;a.ox=a.oz=a.oa=a.vx=a.vz=a.hit=0;a.wait=0;a.g.visible=true;place(a,q);return true;}a.g.visible=false;return false;}
function place(a,q){a.px=q.x;a.pz=q.z;a.pa=q.a;a.g.position.set(q.x+a.ox,X.by(q.x,q.z),q.z+a.oz);a.g.rotation.y=q.a+a.oa;}
function plan(a){ // escolhe a próxima rua
  var k=a.d>0?1:0,n=a.s.e[k];if(!n){var j=a.s['j'+k];if(j)return {n:null,s:j,d:a.d,t:0};return {n:null,s:a.s,d:-a.d,t:3};}
  var o=n.arm.filter(function(q){return !(q[0]===a.s&&q[1]===k)&&q[0].b-q[0].a>5;});if(!o.length)return {n:n,s:a.s,d:-a.d,t:3};
  var h=a.s.r.ax==='z'?(a.d>0?0:Math.PI):(a.d>0?Math.PI/2:-Math.PI/2),w=o.map(function(q){var d=q[1]===0?1:-1,h2=q[0].r.ax==='z'?(d>0?0:Math.PI):(d>0?Math.PI/2:-Math.PI/2),t=wrap(h2-h);return Math.abs(t)<.3?3:t<0?1.3:.9;}),T=w.reduce(function(x,y){return x+y;},0),r=Math.random()*T,i=0;while(r>w[i]){r-=w[i];i++;}
  var q=o[i],d=q[1]===0?1:-1,h2=q[0].r.ax==='z'?(d>0?0:Math.PI):(d>0?Math.PI/2:-Math.PI/2),t=wrap(h2-h);return {n:n,s:q[0],d:d,t:Math.abs(t)<.3?0:t<0?1:2};} // 1 direita 2 esquerda 3 inversão
function curve(a){var P=pos(a.s,a.d,a.d>0?a.s.b:a.s.a),q=a.nx,Q=pos(q.s,q.d,q.d>0?q.s.a:q.s.b),c={P:P,Q:Q,t:0};
  if(q.t===3){var k=7;c.A=[P.x+Math.sin(P.a)*k,P.z+Math.cos(P.a)*k];c.B=[Q.x-Math.sin(Q.a)*k,Q.z-Math.cos(Q.a)*k];c.L=16;}
  else{var D=Math.hypot(Q.x-P.x,Q.z-P.z),m=q.t?.55:.33;if(q.t){var ax=Math.abs(Math.sin(P.a))>.5,cx=ax?Q.x:P.x,cz=ax?P.z:Q.z;c.A=[P.x+(cx-P.x)*.6,P.z+(cz-P.z)*.6];c.B=[Q.x+(cx-Q.x)*.6,Q.z+(cz-Q.z)*.6];}else{c.A=[P.x+(Q.x-P.x)*m,P.z+(Q.z-P.z)*m];c.B=[P.x+(Q.x-P.x)*(1-m),P.z+(Q.z-P.z)*(1-m)];}c.L=Math.max(.5,D*(q.t?1.1:1));}
  return c;}
function bez(c,t){var u=1-t,a=u*u*u,b=3*u*u*t,d=3*u*t*t,e=t*t*t,x=a*c.P.x+b*c.A[0]+d*c.B[0]+e*c.Q.x,z=a*c.P.z+b*c.A[1]+d*c.B[1]+e*c.Q.z,p=3*u*u,q=6*u*t,r=3*t*t,dx=p*(c.A[0]-c.P.x)+q*(c.B[0]-c.A[0])+r*(c.Q.x-c.B[0]),dz=p*(c.A[1]-c.P.z)+q*(c.B[1]-c.A[1])+r*(c.Q.z-c.B[1]);return {x:x,z:z,a:Math.atan2(dx,dz)};}
function conflict(n,a,q){for(var i=0;i<n.q.length;i++){var o=n.q[i];if(o===a)continue;if(o.fax!==a.s.r.ax)return true;if(o.fd!==a.d&&(q.t===2&&o.ft!==2))return true;}return false;}
X.obst=[]; // outros obstáculos móveis {x,z,v}
var fr=0;
X.traffic=function(dt,quick){
  if(!segs)return;fr++;var me=X.me(),an=X.anchors(),T=X.tl.value,N=Math.min(X.nCars,A.length),i,j,a,b;
  for(i=0;i<A.length;i++){a=A[i];if(i>=N){a.g.visible=false;a.s=null;continue;}
    var far=1e9;if(a.s)an.forEach(function(p){var dx=a.px-p.x,dz=a.pz-p.z;far=Math.min(far,dx*dx+dz*dz);});
    if(!a.s||(far>108900&&!a._arrested)){if(a.c&&a.nx&&a.nx.n)rmq(a);if(quick||(fr+i)%12===0)spawn(a,quick?22:120,310);if(!a.s||!a.g.visible)continue;}
    a.far=far;
    // batido: desliza e recupera
    if(a.hit>0){a.hit-=dt;a.ox+=a.vx*dt;a.oz+=a.vz*dt;a.oa+=a.sp*dt;a.vx*=Math.pow(.08,dt);a.vz*=Math.pow(.08,dt);a.sp*=Math.pow(.05,dt);a.v*=Math.pow(.02,dt);}
    else if(a.ox||a.oz||a.oa){var r=Math.min(1,dt*Math.max(.25,a.v*.16));a.ox-=a.ox*r;a.oz-=a.oz*r;a.oa=wrap(a.oa)*(1-r);if(Math.abs(a.ox)+Math.abs(a.oz)<.01&&Math.abs(a.oa)<.005)a.ox=a.oz=a.oa=0;}
    if(!a.nx)a.nx=plan(a);
    var vm=a.speed*(a.s.r.t===2?34:18)*(X.rain.value>0?.85:1),gap=1e9,lv=0,len=a.R.len/2,end=a.d>0?a.s.b:a.s.a,left=(end-a.u)*a.d;
    if(!a.c){
      for(j=0;j<N;j++){b=A[j];if(b===a||b.s!==a.s||b.d!==a.d||b.c)continue;var g=(b.u-a.u)*a.d-len-b.R.len/2;if(g>-len&&g<gap&&(b.u-a.u)*a.d>0){gap=g;lv=b.v;}}
      if(left<45){if(a.nx.t)vm=Math.min(vm,Math.sqrt(Math.max(0,left-3))*2.2+5.2);
        var stop=left-5.3-len,n=a.nx.n,go=true;
        if(n&&stop>-1.2){if(n.sem){var st=X.tlState(a.s.r.ax,T);go=st===0||(st===1&&stop<a.v*a.v/8);}
          if(go&&stop<3){go=!conflict(n,a,a.nx);if(go&&!n.sem&&n.q.length>1)go=false;if(go){for(j=0;j<N;j++){b=A[j];if(b!==a&&b.s===a.nx.s&&b.d===a.nx.d&&!b.c&&Math.abs(b.u-(b.d>0?b.s.a:b.s.b))<len*2+4&&b.v<2)go=false;}}}
          if(!go&&stop<gap){gap=Math.max(.0,stop);lv=0;}}
        else if(!n){}
      }}
    else{vm=Math.min(vm,a.nx.t===0?vm:a.nx.t===3?3:6.5);for(j=0;j<N;j++){b=A[j];if(b!==a&&b.s===a.nx.s&&b.d===a.nx.d&&!b.c){var g2=Math.abs(b.u-(b.d>0?b.s.a:b.s.b))+a.c.L*(1-a.c.t)-len-b.R.len/2;if(g2<gap){gap=g2;lv=b.v;}}else if(b!==a&&b.c&&b.nx&&b.nx.s===a.nx.s&&b.nx.d===a.nx.d&&b.c.t>a.c.t){var g3=(b.c.t-a.c.t)*a.c.L-len-b.R.len/2;if(g3<gap){gap=Math.max(0,g3);lv=b.v;}}}}
    // jogador, polícia, peões à frente
    var sn=Math.sin(a.pa),cs=Math.cos(a.pa),gx=a.px+a.ox,gz=a.pz+a.oz,blk=false;
    for(j=0;j<X.obst.length;j++){var o=X.obst[j],ox=o.x-gx,oz=o.z-gz,f=ox*sn+oz*cs,l=Math.abs(ox*cs-oz*sn);if(f>0&&f<34&&l<(o.r||1.7)+f*.02){var gg=f-len-(o.l||2.1);if(gg<gap){gap=Math.max(0,gg);lv=Math.max(0,o.v*(Math.cos(o.a-a.pa)));blk=o.me;}}}
    if(far<9000)for(j=0;j<W.length;j++){var w=W[j];if(!w.on)continue;ox=w.x-gx;oz=w.z-gz;f=ox*sn+oz*cs;if(f>0&&f<16){l=Math.abs(ox*cs-oz*sn);if(l<1.55){gg=f-len-.8;if(gg<gap){gap=Math.max(0,gg);lv=0;}}}}
    // seguir (modelo IDM)
    var v=a.v,s0=1.9,sst=s0+Math.max(0,v*1.15+v*(v-lv)/(2*Math.sqrt(2.2*3.4))),ac=vm<.1?-4:2.2*(1-Math.pow(v/Math.max(vm,.5),4)-(gap<1e8?Math.pow(sst/Math.max(gap,.35),2):0));ac=Math.max(-9,Math.min(2.4,ac));if(a.hit>0)ac=0;
    a.v=Math.max(0,v+ac*dt);if(gap<.6&&lv<.2)a.v=0;a.br=a.v<.3||ac<-1.1;
    if(blk&&a.v<.4){a.wait+=dt;if(a.wait>3.2){a.wait=-4-Math.random()*5;if(X.horn)X.horn(gx,gz);}}else if(a.wait>0)a.wait=0;else if(a.wait<0)a.wait=Math.min(0,a.wait+dt);
    var mv=a.v*dt,q;
    if(a.c){a.c.t+=mv/a.c.L;if(a.c.t>=1){var ov=(a.c.t-1)*a.c.L;rmq(a);a.s=a.nx.s;a.d=a.nx.d;a.u=(a.d>0?a.s.a:a.s.b)+a.d*ov;a.c=null;a.nx=null;q=pos(a.s,a.d,a.u);}else q=bez(a.c,a.c.t);}
    else{a.u+=a.d*mv;if((end-a.u)*a.d<=0){if(a.nx.t===0&&!a.nx.n&&Math.abs(lane(a.s)-lane(a.nx.s))<.1){a.s=a.nx.s;a.d=a.nx.d;a.nx=null;q=pos(a.s,a.d,a.u);}else{a.c=curve(a);if(a.nx.n){a.fax=a.s.r.ax;a.fd=a.d;a.ft=a.nx.t;a.nx.n.q.push(a);}q=bez(a.c,0);}}else q=pos(a.s,a.d,a.u);}
    var pa0=a.pa;place(a,q);
    // aspeto
    if((fr+i)%8===0){var cs1=far<4900;if(a.cs!==cs1){a.cs=cs1;a.g.traverse(function(o){if(o.isMesh){if(o.userData.cs===undefined)o.userData.cs=o.castShadow;o.castShadow=cs1&&o.userData.cs;}});}}
    if(far<40000){a.st=(a.st||0)+((a.c&&mv>0?Math.max(-.5,Math.min(.5,wrap(q.a-pa0)/Math.max(mv,.02)*2.6)):0)-(a.st||0))*.2;a.sw=(a.sw||0)+mv/a.R.wheels.r;for(j=0;j<a.R.wheels.length;j++){var wh=a.R.wheels[j];wh.rotation.order='YXZ';wh.rotation.x=a.sw;if(j<2)wh.rotation.y=a.st;}
      if((fr+i)%3===0){var hd=X.night.value>.25||X.rain.value>0||X.S.w==='foggy'?1:0,bl=(T*1.6%1)<.5,tn=a.nx?a.nx.t:0,hz=a.hit>0||a._stopTimer>0||a._arrested,il=(hz||(tn>=2&&(left<34||a.c)))&&bl,ir=(hz||(tn===1&&(left<34||a.c)))&&bl;X.setLights(a.R,hd,hd,a.br?1:0,0,il?1:0,ir?1:0);}}
  }};
function rmq(a){if(a.nx&&a.nx.n){var i=a.nx.n.q.indexOf(a);if(i>=0)a.nx.n.q.splice(i,1);}}
X.farGeo=function(g){ // versão muito leve: junta vértices próximos
    var P=g.attributes.position,N=g.attributes.normal,M=g.attributes.aM,c=.2,mp={},id=new Int32Array(P.count),p=[],n=[],m=[],q=[],i,I=[];
    for(i=0;i<P.count;i++){var nx=N.getX(i),ny=N.getY(i),nz=N.getZ(i),ax=Math.abs(nx),ay=Math.abs(ny),az=Math.abs(nz),o=ay>ax&&ay>az?(ny>0?0:1):ax>az?(nx>0?2:3):(nz>0?4:5),k=Math.round(P.getX(i)/c)+'_'+Math.round(P.getY(i)/c)+'_'+Math.round(P.getZ(i)/(c*1.3))+'_'+M.getX(i)+'_'+o,e=mp[k];if(e===undefined){e=mp[k]=q.length;q.push(0);p.push(0,0,0);n.push(0,0,0);m.push(M.getX(i),0);}id[i]=e;q[e]++;p[e*3]+=P.getX(i);p[e*3+1]+=P.getY(i);p[e*3+2]+=P.getZ(i);n[e*3]+=nx;n[e*3+1]+=ny;n[e*3+2]+=nz;m[e*2+1]+=M.getY(i);}
    q.forEach(function(w,e){for(var a=0;a<3;a++)p[e*3+a]/=w;m[e*2+1]/=w;var l=Math.hypot(n[e*3],n[e*3+1],n[e*3+2])||1;for(a=0;a<3;a++)n[e*3+a]/=l;});
    var sn={};for(i=0;i<g.index.count;i+=3){var a=id[g.index.getX(i)],b=id[g.index.getX(i+1)],d=id[g.index.getX(i+2)];if(a===b||b===d||a===d)continue;var kk=[a,b,d].sort().join('_');if(sn[kk])continue;sn[kk]=1;I.push(a,b,d);}
    var r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.Float32BufferAttribute(p,3));r.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));r.setAttribute('aM',new THREE.Float32BufferAttribute(m,2));r.setIndex(I);return r;};
// ═══ cópia leve do carro (fantasmas e amigos em rede) ═══
X.ghost=function(R){var D=R.D,b=X.farGeo(X.carGeo(D.b,1)),n=b.attributes.position.count,C=[],P=[],N=[],I=[],i,c1=R.u.uC1.value,c2=R.u.uC2.value,rd=function(v){return Math.round(v*100)/100;};
  function add(g,f,mx,my,mz,s,k){var o=P.length/3,p=g.attributes.position,q=g.attributes.normal,m=g.attributes.aM;for(i=0;i<p.count;i++){var c=f(m.getX(i),p.getY(i));P.push(rd(mx+k*p.getX(i)*s*.95),rd(my+p.getY(i)*s),rd(mz+k*p.getZ(i)*s));N.push(rd(k*q.getX(i)),rd(q.getY(i)),rd(k*q.getZ(i)));C.push(rd(c[0]),rd(c[1]),rd(c[2]));}for(i=0;i<g.index.count;i++)I.push(o+g.index.getX(i));}
  var A=[c1.r,c1.g,c1.b],B=[c2.r,c2.g,c2.b];add(b,function(m){m=Math.round(m);return m===0?A:m===1?[.02,.03,.035]:m===3?[.5,.5,.5]:m===4||m===11||m===12?[.95,.9,.8]:m===5?[.5,.01,.01]:m===9?[.7,.7,.7]:[.03,.03,.03];},0,0,0,1/.95,1);
  for(i=0;i<P.length;i+=3)P[i]=rd(P[i]);var w=X.farGeo(X.wheelGeo(D.w,1));R.wheels.forEach(function(q){add(w,function(m){m=Math.round(m);return m===2||m===7?[.03,.03,.03]:[.45,.46,.48];},q.position.x,q.position.y,q.position.z,R.wheels.r,q.position.x>0?1:-1);});
  var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);
  var o=new THREE.Group(),m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.4,metalness:.2}));m.castShadow=true;o.add(m);o.position.copy(R.g.position);o.rotation.copy(R.g.rotation);o.scale.copy(R.g.scale);return o;};
// ═══ carros estacionados ═══
X.buildParked=function(){var P=X.PARK,G={},R=X.rnd(515),TY=[['hatch',1],['sedan',1],['suv',1],['gt',0],['hatch',1],['van',3],['pickup',2]];
  P.forEach(function(p){var t=R()*TY.length|0,k=t+'_'+Math.floor(p[0]/130)+'_'+Math.floor(p[1]/130);(G[k]=G[k]||{t:TY[t],l:[]}).l.push(p);});
  var geo={},mat=X.carMat({inst:1,dt:.6});mat.userData.u.uMet.value=.4;
  function pg(t){if(geo[t[0]])return geo[t[0]];var b=X.carGeo(t[0],1),w=X.wheelGeo(t[1],1),mi=b.boundingBox,x=X.car(0,{hatch:0,sedan:5,suv:'suv',gt:1,van:'van',pickup:6}[t[0]],{lod:'lo'}),ws=x.wheels,np=b.attributes.position.count,nw=w.attributes.position.count,Ps=new Float32Array((np+4*nw)*3),Ns=new Float32Array((np+4*nw)*3),Ms=new Float32Array((np+4*nw)*2),I=[],i,k,r=ws.r;
    Ps.set(b.attributes.position.array);Ns.set(b.attributes.normal.array);Ms.set(b.attributes.aM.array);for(i=0;i<b.index.count;i++)I.push(b.index.getX(i));
    ws.forEach(function(g,q){var o=np+q*nw,s=g.position.x>0?1:-1;for(i=0;i<nw;i++){var wx=w.attributes.position.getX(i),wy=w.attributes.position.getY(i),wz=w.attributes.position.getZ(i),j=(o+i)*3,m=w.attributes.aM.getX(i);Ps[j]=g.position.x+s*wx*r*.95;Ps[j+1]=g.position.y+wy*r;Ps[j+2]=g.position.z+s*wz*r;Ns[j]=s*w.attributes.normal.getX(i);Ns[j+1]=w.attributes.normal.getY(i);Ns[j+2]=s*w.attributes.normal.getZ(i);Ms[(o+i)*2]=m===2||m===7?2:3;Ms[(o+i)*2+1]=w.attributes.aM.getY(i);}for(k=0;k<w.index.count;k++)I.push(o+w.index.getX(k));});
    var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(Ps,3));g.setAttribute('normal',new THREE.BufferAttribute(Ns,3));g.setAttribute('aM',new THREE.BufferAttribute(Ms,2));g.setIndex(I);g.computeBoundingSphere();return geo[t[0]]=g;}
  function far(g){return X.farGeo(g);}
  var by={};for(var k in G){var g=G[k],e=by[g.t[0]]=by[g.t[0]]||{t:g.t,l:[]};e.l=e.l.concat(g.l);}
  var o=new THREE.Object3D(),c=new THREE.Color();
  P.forEach(function(p){var ns=Math.abs(Math.cos(p[2]))>.7;X.col.push({x:p[0],z:p[1],hw:ns?.92:2.2,hd:ns?2.2:.92,park:1});o.position.set(p[0],.01,p[1]);o.rotation.set(0,p[2],0);o.updateMatrix();p.m=o.matrix.clone();c.set(COL[R()*COL.length|0]).convertSRGBToLinear();p.c=[c.r,c.g,c.b];});
  X.PK=Object.keys(by).map(function(k){var e=by[k],L=pg(e.t);e.I=[[L,14,.0,34],[far(L),90,34,300]].map(function(a){var n=Math.min(a[1],e.l.length),q=a[0].clone(),m=new THREE.InstancedMesh(q,mat,n);q.setAttribute('iC',new THREE.InstancedBufferAttribute(new Float32Array(n*3),3));m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;m.count=0;m.visible=false;X.scene.add(m);return m;});return e;});};
var pkT=0,_f=new THREE.Frustum(),_m=new THREE.Matrix4(),_s=new THREE.Sphere();
X.parkStep=function(cams){if(!X.PK)return;var fm=cams.map(function(c){_m.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);return new THREE.Frustum().setFromProjectionMatrix(_m);}),lim=X.S.q>2?300:X.S.q>1?210:130;
  X.PK.forEach(function(e){var n=[0,0];e.l.forEach(function(p){var d=1e9,v=false;for(var k=0;k<cams.length;k++){var dx=p[0]-cams[k].position.x,dz=p[1]-cams[k].position.z,q=Math.sqrt(dx*dx+dz*dz);if(q<d)d=q;if(q<lim){_s.center.set(p[0],1,p[1]);_s.radius=q<45?9:3;if(fm[k].intersectsSphere(_s))v=true;}}if(!v)return;var w=d<(X.S.q>1?30:14)&&n[0]<e.I[0].instanceMatrix.count?0:1,I=e.I[w];if(n[w]>=I.instanceMatrix.count)return;I.setMatrixAt(n[w],p.m);I.geometry.attributes.iC.setXYZ(n[w],p.c[0],p.c[1],p.c[2]);n[w]++;});
    e.I.forEach(function(I,w){I.count=n[w];I.visible=n[w]>0;I.instanceMatrix.needsUpdate=true;I.geometry.attributes.iC.needsUpdate=true;});});};
// ═══ colisões do carro: três círculos ao longo do carro ═══
X.resCar=function(x,z,ang,bus,sp,who){
  var s=Math.sin(ang),c=Math.cos(ang),L=bus?3.7:1.32,r=bus?1.2:.96,off=[L,0,-L],hx=0,hz=0,it,k,i,b;
  if(bus)off=[L,1.3,-1.3,-L];
  for(it=0;it<2;it++)for(k=0;k<off.length;k++){var px=x+s*off[k],pz=z+c*off[k],N=X.near(px,pz);for(i=0;i<N.length;i++){b=N[i];var hw=b.hw-(b.park?0:.45),hd=b.hd-(b.park?0:.45),dx=px-b.x,dz=pz-b.z,qx=Math.max(-hw,Math.min(hw,dx)),qz=Math.max(-hd,Math.min(hd,dz)),ex=dx-qx,ez=dz-qz,d2=ex*ex+ez*ez;if(d2>=r*r)continue;
        if(d2>1e-6){var d=Math.sqrt(d2),p=(r-d)/d;x+=ex*p;z+=ez*p;px+=ex*p;pz+=ez*p;}else{var ax=hw+r-Math.abs(dx),az=hd+r-Math.abs(dz);if(ax<az){var mx=dx>=0?ax:-ax;x+=mx;px+=mx;}else{var mz=dz>=0?az:-az;z+=mz;pz+=mz;}}}}
  // árvores e objetos
  var v=Math.abs(sp||0);for(k=0;k<off.length;k++){px=x+s*off[k];pz=z+c*off[k];for(var a=-1;a<=1;a++)for(var q=-1;q<=1;q++){var H=(Math.floor(px/8)+a)+'_'+(Math.floor(pz/8)+q),l=X.PH[H];if(l)for(i=0;i<l.length;i++){var o=l[i];if(o.s)continue;dx=px-o.x;dz=pz-o.z;d2=dx*dx+dz*dz;var R=r+o.r;if(d2<R*R){if(o.t==='kio'||((o.t==='lamp'||o.t==='sem')&&v<9)){d=Math.sqrt(d2)||.01;x+=dx/d*(R-d);z+=dz/d*(R-d);}else if(v>1.5)X.knock(o,s*(sp>0?1:-1),c*(sp>0?1:-1),v);}}
        l=X.TH[H];if(l)for(i=0;i<l.length;i++){o=l[i];dx=px-o[0];dz=pz-o[1];d2=dx*dx+dz*dz;R=r+.2;if(d2<R*R){d=Math.sqrt(d2)||.01;x+=dx/d*(R-d);z+=dz/d*(R-d);}}}}
  // outros carros
  for(i=0;i<A.length;i++){b=A[i];if(!b.s||!b.g.visible)continue;var bxx=b.g.position.x,bzz=b.g.position.z;dx=x-bxx;dz=z-bzz;var RR=L+r+b.R.len/2;if(dx*dx+dz*dz>RR*RR)continue;var ba=b.g.rotation.y,bs=Math.sin(ba),bc=Math.cos(ba),bl=b.R.len/2-.95;for(k=0;k<off.length;k++)for(var kk=-1;kk<=1;kk++){px=x+s*off[k];pz=z+c*off[k];var cx=bxx+bs*bl*kk,cz=bzz+bc*bl*kk;dx=px-cx;dz=pz-cz;d2=dx*dx+dz*dz;R=r+.95;if(d2<R*R&&d2>1e-6){d=Math.sqrt(d2);p=(R-d)/d;x+=dx*p*.75;z+=dz*p*.75;var im=Math.max(0,-(dx/d*s+dz/d*c)*(sp||0));if(im>1){b.vx=-dx/d*im*.55;b.vz=-dz/d*im*.55;b.sp=((cx-bxx)*b.vz-(cz-bzz)*b.vx)*-.10;if(b.hit<=0&&im>4&&X.onCrash)X.onCrash(b,im,who);b.hit=2.2;}else{b.ox-=dx*p*.25;b.oz-=dz*p*.25;if(b.hit<.3)b.hit=.3;}}}}
  // polícia
  if(who!==9&&who!==3)for(i=0;i<policeCars.length;i++){b=policeCars[i];if(!b.active)continue;dx=x-b.x;dz=z-b.z;if(dx*dx+dz*dz>49)continue;bs=Math.sin(b.ang);bc=Math.cos(b.ang);for(k=0;k<off.length;k++)for(kk=-1;kk<=1;kk++){dx=x+s*off[k]-b.x-bs*1.4*kk;dz=z+c*off[k]-b.z-bc*1.4*kk;d2=dx*dx+dz*dz;R=r+.95;if(d2<R*R&&d2>1e-6){d=Math.sqrt(d2);p=(R-d)/d;x+=dx*p*.4;z+=dz*p*.4;b.x-=dx*p*.6;b.z-=dz*p*.6;if(v>5)b.v=(b.v||0)*.9;}}}
  var rh=X.raceHit&&who===1?X.raceHit(x,z,ang,sp,who):null;return rh||{x:x,z:z};};
// ── objetos derrubados ──
var FLY=[];X.knock=function(o,dx,dz,v){if(o.s)return;o.s=1;FLY.push({o:o,x:o.x,y:o.y,z:o.z,vx:dx*v*(.7+Math.random()*.4)+(Math.random()-.5)*2,vz:dz*v*(.7+Math.random()*.4)+(Math.random()-.5)*2,vy:Math.min(7,1.5+v*.25),rx:0,rz:0,wx:dz*(2+v*.25),wz:-dx*(2+v*.25),t:0});if(X.onKnock)X.onKnock(o,v);};
var _o=new THREE.Object3D();
X.fly=function(dt){var me=X.me();for(var i=FLY.length-1;i>=0;i--){var f=FLY[i],o=f.o;f.t+=dt;if(f.t<4){f.vy-=16*dt;f.x+=f.vx*dt;f.z+=f.vz*dt;f.y+=f.vy*dt;f.rx+=f.wx*dt;f.rz+=f.wz*dt;var g=X.gh(f.x,f.z)+.18;if(f.y<g){f.y=g;f.vy=Math.abs(f.vy)>2?-f.vy*.35:0;f.vx*=.72;f.vz*=.72;f.wx*=.5;f.wz*=.5;if(Math.abs(f.vy)<.1){f.rx=f.wx||f.rx;var lim=Math.PI/2;if(o.t!=='cone'&&o.t!=='cx'){f.rx+=(Math.sign(f.rx||1)*lim-f.rx)*.2;}}}
      _o.position.set(f.x,f.y,f.z);_o.rotation.set(f.rx,o.ry,f.rz);_o.updateMatrix();o.m.setMatrixAt(o.i,_o.matrix);o.m.instanceMatrix.needsUpdate=true;}
    else{var dx=o.x-me.x,dz=o.z-me.z;if(dx*dx+dz*dz>19000){_o.position.set(o.x,o.y,o.z);_o.rotation.set(0,o.ry,0);_o.updateMatrix();o.m.setMatrixAt(o.i,_o.matrix);o.m.instanceMatrix.needsUpdate=true;o.s=0;FLY.splice(i,1);}}}};
// ═══ peões ═══
var W=[],IM=[],NW=96;X.walkers=W;var SKN=[0xf1c9a5,0xe0ac82,0xc68a5e,0x8d5a3a,0x5b3a26,0xf6d6bd],HAI=[0x17100b,0x3a2415,0x6b4526,0xb98b4a,0x8c8c88,0x24160e],SHI=[0xb5382a,0x2d5a8c,0xe9e5da,0x20242b,0x4d7a4a,0xd6a23a,0x7a4a82,0x5b6b78,0xd8d2c4,0x9c5a3a,0x1f7a7a],PAN=[0x23304a,0x1b1c20,0x5a5348,0x3b3f46,0x7a6a52,0x2f3b2f];
X.initCrowd=function(n){NW=n;var c=new THREE.Color();for(var k=0;k<3;k++){var m=X.personMatI(),cnt=Math.ceil(n/3),im=[0,1].map(function(lo){var g=X.personGeo(k,!!lo).clone(),I=new THREE.InstancedMesh(g,m,cnt);g.setAttribute('iAn',new THREE.InstancedBufferAttribute(new Float32Array(cnt*4),4));['iSh','iPa','iSk','iHa'].forEach(function(q){g.setAttribute(q,new THREE.InstancedBufferAttribute(new Float32Array(cnt*3),3));});I.frustumCulled=false;I.castShadow=!lo;I.receiveShadow=true;I.count=0;X.scene.add(I);return I;});IM.push(im);}
  for(var i=0;i<n;i++){var w={k:i%3,on:false,x:0,z:0,a:0,ph:Math.random()*9,sp:1.05+Math.random()*.6,am:0,run:0,pose:0,fall:0,col:[pick(SHI),pick(PAN),pick(SKN),pick(HAI)],ragdoll:false};
    w.g={position:{get x(){return this.w.x;},get z(){return this.w.z;},y:0,w:w},visible:true,rotation:{}};W.push(w);}
  function pick(L){c.set(L[Math.random()*L.length|0]).convertSRGBToLinear();return [c.r,c.g,c.b];}};
function wspawn(w,min){var an=X.anchors(),p=an[Math.random()*an.length|0],S=X.STR;for(var t=0;t<30;t++){var s=S[Math.random()*S.length|0],u=s.a+Math.random()*(s.b-s.a),x=s.ax==='z'?s.c:u,z=s.ax==='z'?u:s.c,dx=x-p.x,dz=z-p.z,d=dx*dx+dz*dz;if(d<min*min||d>14400||s.b-s.a<6)continue;w.s=s;w.u=u;w.d=Math.random()<.5?1:-1;w.of=(Math.random()-.5)*1.5-s.sd*.1;w.x=x;w.z=z;w.on=true;w.fall=0;w.ragdoll=false;w.cross=null;w.pan=0;w.idle=Math.random()<.12?4+Math.random()*10:0;w.pose=Math.random()<.14?1:0;w.sx=w.sz=0;return;}w.on=false;}
X.crowdN=96;
X.crowd=function(dt,cam){
  if(!IM.length||!X.STR.length)return;var an=X.anchors(),T=X.tl.value,i,w,cn=[[0,0],[0,0],[0,0]],O=X.obst;
  for(i=0;i<W.length;i++){w=W[i];if(i>=X.crowdN){w.on=false;continue;}var far=1e9;if(w.on)an.forEach(function(p){var dx=w.x-p.x,dz=w.z-p.z;far=Math.min(far,dx*dx+dz*dz);});if(!w.on||far>17000){if(!w.on||!w.ragdoll||far>17000)wspawn(w,X._cf?55:4);if(!w.on)continue;far=9999;}
    if(w.ragdoll&&!w.fall){w.fall=.01;w.fx=Math.sin(w.fallDir||0)*-2;w.fz=Math.cos(w.fallDir||0)*-2;}
    if(w.fall>0){w.fall+=dt;w.x+=(w.fx||0)*dt;w.z+=(w.fz||0)*dt;w.fx*=Math.pow(.03,dt);w.fz*=Math.pow(.03,dt);w.am*=.9;if(w.fall>5.5){w.fall=0;w.ragdoll=false;w.pan=2.5;var st=w.s;w.u=st.ax==='z'?w.z:w.x;w.sx=0;}}
    else{
      // fugir de carros rápidos
      if(far<1600)for(var j=0;j<O.length;j++){var o=O[j];if(o.foot)continue;var dx=w.x-o.x,dz=w.z-o.z,d2=dx*dx+dz*dz,v=o.v;if(d2<2.2&&v>2.5){w.fall=.01;w.fx=Math.sin(o.a)*v*.55;w.fz=Math.cos(o.a)*v*.55;w.fallDir=o.a;if(o.me&&X.onPed)X.onPed(w,v);break;}
        if(v>4&&d2<Math.min(260,v*v*.9)){var f=dx*Math.sin(o.a)+dz*Math.cos(o.a),l=dx*Math.cos(o.a)-dz*Math.sin(o.a);if(f>0&&Math.abs(l)<3.2){w.pan=Math.max(w.pan||0,1.2);var sd=l>=0?1:-1;w.dx=Math.cos(o.a)*sd;w.dz=-Math.sin(o.a)*sd;}}}
      var tgt,ta;
      if(w.pan>0){w.pan-=dt;if(w.pan>.2||!w.s){w.x+=(w.dx||0)*4.2*dt;w.z+=(w.dz||0)*4.2*dt;ta=Math.atan2(w.dx||0,w.dz||1);w.am+=(1.15-w.am)*.2;w.run+=(1-w.run)*.2;w.ph+=dt*11;w.off=1;}if(w.pan<=0){w.dx=w.dz=0;}}
      else{w.run*=.92;var s=w.s,go=!w.idle;if(w.idle>0){w.idle-=dt;if(w.idle<=0)w.idle=0;}
        if(w.cross){tgt=w.cross;if(!w.cgo){var ps=X.tlState(tgt.ax,T);var free=true;for(j=0;j<A.length&&free;j++){var b=A[j];if(!b.s||b.v<1)continue;if(Math.abs(b.px-w.x)<11&&Math.abs(b.pz-w.z)<11)free=false;}w.cgo=(tgt.sem?ps===2:true)&&free;go=w.cgo;}
          if(go){w.u+=w.d*w.sp*1.15*dt;if((w.u-tgt.u)*w.d>0){w.s=tgt.s;w.cross=null;w.cgo=false;}}}
        else if(go){w.u+=w.d*w.sp*dt;var e=w.d>0?s.b:s.a;if((e-w.u)*w.d<.4){var nx=null;if(Math.random()<.75)for(j=0;j<X.STR.length;j++){var q=X.STR[j];if(q!==s&&q.ax===s.ax&&Math.abs(q.c-s.c)<.2){var gp=((w.d>0?q.a:q.b)-e)*w.d;if(gp>=0&&gp<22){nx=q;break;}}}
            if(nx){w.cross={s:nx,u:w.d>0?nx.a+.3:nx.b-.3,ax:s.ax==='z'?'x':'z',sem:true};w.cgo=false;}else{w.d=-w.d;}}}
        var gxx=s.ax==='z'?s.c+w.of:w.u,gzz=s.ax==='z'?w.u:s.c+w.of,mx=gxx-w.x,mz=gzz-w.z,md=Math.sqrt(mx*mx+mz*mz),ms=Math.min(md,(md>1.2?2.6:w.sp*1.4)*dt);if(md>.001){w.x+=mx/md*ms;w.z+=mz/md*ms;}
        var mov=md>.004&&go;ta=mov?Math.atan2(mx,mz):w.a;w.am+=((mov?.85:0)-w.am)*.15;w.ph+=dt*(4.1+w.sp*2.1)*(mov?1:.0);}
      w.a+=wrap(ta-w.a)*Math.min(1,dt*8);}
    if(far>13500)continue;
    // desenhar
    var lo=far>700?1:0,I=IM[w.k][lo],n=cn[w.k][lo]++,y=X.gy(w.x,w.z)+X.by(w.x,w.z);if(n>=I.instanceMatrix.count){cn[w.k][lo]--;continue;}
    _o.position.set(w.x,y,w.z);_o.rotation.set(0,w.a,0);if(w.fall>0){var t=Math.min(1,w.fall*2.6),u=Math.max(0,Math.min(1,(w.fall-4.4)/1.1));t=ss(t)*(1-ss(u));_o.rotation.order='YXZ';_o.rotation.set(-1.5*t,w.fallDir+Math.PI,0);_o.position.y=y+.12*t+Math.max(0,.5*Math.sin(Math.min(1,w.fall*2)*Math.PI));}
    _o.updateMatrix();I.setMatrixAt(n,_o.matrix);var G=I.geometry.attributes;G.iAn.setXYZW(n,w.ph,w.am,w.run,w.pan>0?2:w.pose);G.iSh.setXYZ(n,w.col[0][0],w.col[0][1],w.col[0][2]);G.iPa.setXYZ(n,w.col[1][0],w.col[1][1],w.col[1][2]);G.iSk.setXYZ(n,w.col[2][0],w.col[2][1],w.col[2][2]);G.iHa.setXYZ(n,w.col[3][0],w.col[3][1],w.col[3][2]);}
  X._cf=1;for(i=0;i<3;i++)for(j=0;j<2;j++){I=IM[i][j];I.count=cn[i][j];I.visible=I.count>0;I.instanceMatrix.needsUpdate=true;G=I.geometry.attributes;['iAn','iSh','iPa','iSk','iHa'].forEach(function(q){G[q].needsUpdate=true;});}};
// ═══ bonecos do jogador ═══
X.dress=function(group,keep){group.children.slice().forEach(function(c){if(keep.indexOf(c)<0)c.visible=false;});var P={g:group,m:null};
  P.set=function(lk){var k=lk.isWoman?1:lk.cap?2:0;if(P.m)group.remove(P.m);P.m=X.person(k,{cSh:lk.shirt,cPa:lk.pants,cSk:lk.skin,cHa:lk.hair,cSo:lk.shoe||0x222222});group.add(P.m);return P;};
  P.walk=function(sp,dt,gun){if(!P.m)return;var am=Math.min(1.1,sp*2.6);P.ph=(P.ph||0)+dt*(am>.04?5+sp*12:0);P.am=(P.am||0)+(am-(P.am||0))*.2;P.m.walk(P.ph,P.am,Math.max(0,Math.min(1,(sp-.28)*5)));if(gun){P.m.userData.u.uA.value.y=-1.45;P.m.userData.u.uA.value.w=-.12;}};return P;};
X.TH={};
})(CRX);
