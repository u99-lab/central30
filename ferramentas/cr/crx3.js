// ═══════════ céu, luz, pós-processamento, partículas, chuva ═══════════
(function(X){
"use strict";
var V3=THREE.Vector3;
// os materiais Lambert antigos passam a físicos (recebem reflexos e luz do céu)
THREE.MeshLambertMaterial=function(p){p=Object.assign({roughness:.82,metalness:0},p||{});return new THREE.MeshStandardMaterial(p);};
var S=X.S={sunDir:new V3(.4,.8,.3),day:1,hours:12,w:'sunny',cov:.3,flash:0,q:2,spd:0,nit:0,scale:1,post:true,exp:1};
var SU=X.SU={uSun:{value:S.sunDir},uDay:{value:1},uCov:{value:.3},uTm:X.t,uStorm:{value:0},uGl:{value:0},uFl:{value:0},tNz:{value:X.tex('noise')},uHor:{value:new THREE.Color()},uZen:{value:new THREE.Color()},uSC:{value:new THREE.Color()}};
var SKYF=['uniform vec3 uSun,uHor,uZen,uSC;uniform float uDay,uCov,uTm,uStorm,uFl;uniform sampler2D tNz;varying vec3 vD;',
'float h2(vec3 p){p=fract(p*vec3(443.897,441.423,437.195));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}',
'float cl(vec2 p){float a=texture2D(tNz,p*.055+uTm*.0004).r*.55+texture2D(tNz,p*.13+uTm*.0007).g*.28+texture2D(tNz,p*.31-uTm*.0005).b*.13+texture2D(tNz,p*.83).r*.07;return a;}',
'void main(){vec3 d=normalize(vD);float y=max(d.y,0.);float mu=max(dot(d,uSun),0.);',
'vec3 c=mix(uHor,uZen,1.-exp(-y*4.2));c=mix(c,uHor*1.04,exp(-y*14.));',
'float low=smoothstep(.45,.0,abs(uSun.y));c+=uSC*(pow(mu,6.)*.16*(.3+low)+pow(mu,48.)*.35+low*.22*exp(-y*7.)*pow(mu*.5+.5,3.))*(1.-uStorm);',
'float cld=1.;if(d.y>.015){vec2 p=d.xz/(d.y+.11)*2.1;float n=cl(p);float th=mix(.66,.34,uCov);float dn=smoothstep(th,th+.20,n);float n2=cl(p+uSun.xz*.22+vec2(.02));float sh=clamp((n-n2)*3.2+.62,.0,1.);float dens=smoothstep(th,th+.42,n);',
'vec3 cc=mix(uHor*.62+uZen*.22,uSC*.62+uHor*.55,sh*(1.-dens*.45));cc+=uSC*pow(mu,10.)*.5*(1.-dens);cc=mix(cc,uHor*(.55-.25*dens),uStorm);cc+=uFl*vec3(.7,.75,1.)*(.4+dens);float f=dn*smoothstep(.015,.13,d.y)*(.96);c=mix(c,cc,f);cld=1.-f;}',
'float disc=smoothstep(.99955,.9998,dot(d,uSun));c+=uSC*disc*26.*cld*step(-.02,uSun.y)*(1.-uStorm);',
'if(uDay<.45){float ng=1.-uDay/.45;vec3 q=floor(d*210.);float s=h2(q);float tw=.6+.4*sin(uTm*2.+s*400.);c+=vec3(.8,.88,1.)*step(.9965,s)*tw*ng*ng*cld*smoothstep(.02,.25,d.y)*(.4+3.*fract(s*91.));vec3 md=normalize(vec3(-uSun.x,max(.35,-uSun.y),-uSun.z+.2));float m=dot(d,md);float mm=smoothstep(.99935,.99955,m);c+=ng*cld*(vec3(.95,.93,.85)*mm*(1.4+.8*texture2D(tNz,d.xy*9.).r)+vec3(.35,.42,.6)*pow(max(m,0.),260.)*.35);}',
'if(d.y<0.)c=mix(c,uHor*.55,smoothstep(0.,-.12,d.y));',
'gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}'].join('\n');
function skyMat(){return new THREE.ShaderMaterial({uniforms:SU,vertexShader:'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);gl_Position=p.xyww;}',fragmentShader:SKYF,side:THREE.BackSide,depthWrite:false,depthTest:true,fog:false});}
var sky=null,envS=null;
X.initSky=function(scene){sky=new THREE.Mesh(new THREE.SphereGeometry(900,32,20),skyMat());sky.frustumCulled=false;sky.renderOrder=-20;sky.name='crxsky';scene.add(sky);X.sky=sky;
  envS=new THREE.Scene();var m=skyMat();m.vertexShader='varying vec3 vD;void main(){vD=(modelMatrix*vec4(position,0.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';envS.add(new THREE.Mesh(new THREE.SphereGeometry(50,24,16),m));
  X.envG=new THREE.MeshBasicMaterial({color:0x333333});X.envB=new THREE.MeshBasicMaterial({color:0x444444});var g=new THREE.Mesh(new THREE.CircleGeometry(48,24),X.envG);g.rotation.x=-Math.PI/2;g.position.y=-1.2;envS.add(g);
  var R=X.rnd(5);for(var i=0;i<26;i++){var a=i/26*6.283,h=3+R()*9,b=new THREE.Mesh(new THREE.BoxGeometry(5.5,h,3),X.envB);b.position.set(Math.cos(a)*32,h/2-1.2,Math.sin(a)*32);b.rotation.y=-a+Math.PI/2;if(i%5!==2)envS.add(b);}};
// ambiente (um por renderer)
var ENV=new Map(),envV=0;
function mkEnv(r){var e=ENV.get(r);if(!e){e={pm:new THREE.PMREMGenerator(r),v:-1,rt:null};ENV.set(r,e);}if(e.v!==envV){var tm=r.toneMapping,rt=r.getRenderTarget(),sh=r.shadowMap.enabled;r.shadowMap.enabled=false;var n=null;try{n=e.pm.fromScene(envS,.015,.5,100);}catch(x){X._envErr=x.message;}r.shadowMap.enabled=sh;r.toneMapping=tm;r.setRenderTarget(rt);if(n){if(e.rt)e.rt.dispose();e.rt=n;}e.v=envV;}return e.rt?e.rt.texture:null;}
X.hookR=function(r){if(!r||r._crx)return;r._crx=1;var o=r.render;r.render=function(s,c){if(!s.isScene||!s.userData.crx)return o.apply(this,arguments);var pe=s.environment;s.environment=mkEnv(r);o.apply(this,arguments);s.environment=pe;};};
// cores do céu por hora
function mixc(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
var KH=[[-.35,[.0028,.0045,.011],[.0010,.0018,.0055],[.10,.14,.24]],[-.10,[.020,.022,.045],[.004,.008,.024],[.20,.18,.25]],[-.01,[.34,.17,.12],[.030,.055,.13],[1.1,.42,.16]],[.10,[.78,.50,.33],[.085,.17,.36],[2.2,1.15,.52]],[.28,[.72,.76,.80],[.10,.235,.52],[2.6,2.05,1.45]],[.7,[.62,.80,1.0],[.085,.22,.56],[2.8,2.5,2.1]],[1.1,[.60,.79,1.0],[.08,.21,.56],[2.8,2.55,2.2]]];
var lastEnv=-9,lastKey='',cur={cov:.3,st:0,fog:.0008,wet:0};
X.light=function(L){ // L:{hours,weather,sun,amb,hemi,fill,rim,scene,pos,quick}
  var h=L.hours,w=L.weather,el=Math.sin((h-6)/12*Math.PI)*.86,az=(h-12)/12*Math.PI;S.hours=h;S.w=w;
  if(h<6||h>18)el*=.9;var ce=Math.sqrt(Math.max(0,1-el*el));S.sunDir.set(-Math.sin(az)*ce,el,.42+Math.cos(az)*ce*.35).normalize();
  var y=S.sunDir.y,i=0;while(i<KH.length-2&&y>KH[i+1][0])i++;var t=Math.max(0,Math.min(1,(y-KH[i][0])/(KH[i+1][0]-KH[i][0]))),H=mixc(KH[i][1],KH[i+1][1],t),Z=mixc(KH[i][2],KH[i+1][2],t),C=mixc(KH[i][3],KH[i+1][3],t);
  var T={sunny:[.26,0,.00055,0],cloudy:[.72,.18,.0010,0],rainy:[.95,.62,.0019,1],foggy:[.85,.5,.0062,.25],stormy:[1,.9,.0024,1]}[w]||[.3,0,.0007,0],k=L.quick?1:.012;
  cur.cov+=(T[0]-cur.cov)*k;cur.st+=(T[1]-cur.st)*k;cur.fog+=(T[2]-cur.fog)*k;cur.wet+=(T[3]-cur.wet)*k*(T[3]>cur.wet?.8:.3);
  var st=cur.st,lum=H[0]*.3+H[1]*.5+H[2]*.2,gr=[lum*.62,lum*.66,lum*.70];H=mixc(H,gr,st);Z=mixc(Z,[lum*.42,lum*.46,lum*.50],st);
  SU.uHor.value.setRGB(H[0],H[1],H[2]);SU.uZen.value.setRGB(Z[0],Z[1],Z[2]);SU.uSC.value.setRGB(C[0],C[1],C[2]);
  var day=Math.max(0,Math.min(1,(y+.06)/.26));S.day=day;SU.uDay.value=day;SU.uCov.value=cur.cov;SU.uStorm.value=st;
  X.night.value=Math.max(0,Math.min(1,1-(y+.02)/.16))||0;X.wet.value=cur.wet;X.rain.value=w==='rainy'?.7:w==='stormy'?1:0;
  if(S.flash>0)S.flash*=.86;if(w==='stormy'&&Math.random()<.0022){S.flash=1;if(X.onThunder)setTimeout(X.onThunder,300+Math.random()*1500);}SU.uFl.value=S.flash*(Math.random()<.5?1:.4);
  var up=y>-.02,si=up?Math.min(1,(y+.02)/.14)*3.1*(1-st*.93):.30*(1-st*.6);
  L.sun.color.setRGB(up?C[0]/2.8:.45,up?C[1]/2.8:.58,up?C[2]/2.8:.95);L.sun.intensity=si;
  var D=X._ld||(X._ld=new V3());D.copy(S.sunDir);if(!up)D.set(-S.sunDir.x,Math.max(.45,-S.sunDir.y),-S.sunDir.z).normalize();if(D.y<.13){D.y=.13;D.normalize();}
  // sombra colada à grelha de texels: não treme
  var R=X.shR||95,ts=2*R/(L.sun.shadow.mapSize.x||2048),px=L.pos.x,pz=L.pos.z;
  if(!X._b1){X._b1=new V3();X._b2=new V3();X._c=new V3();}var c1=X._b1.set(0,1,0).cross(D).normalize(),c2=X._b2.copy(D).cross(c1),P=X._c.set(px,0,pz),a=Math.round(P.dot(c1)/ts)*ts,b=Math.round(P.dot(c2)/ts)*ts,c=P.dot(D);P.set(0,0,0).addScaledVector(c1,a).addScaledVector(c2,b).addScaledVector(D,c);
  L.sun.target.position.copy(P);L.sun.position.copy(P).addScaledVector(D,260);L.sun.target.updateMatrixWorld();
  L.amb.intensity=S.flash*1.2+X.night.value*.075;L.amb.color.setRGB(.62,.76,1);L.hemi.intensity=.10+.10*(1-day);L.hemi.color.setRGB(H[0],H[1],H[2]);L.hemi.groundColor.setRGB(.12,.11,.09);L.fill.intensity=0;L.rim.intensity=0;
  L.scene.fog.color.setRGB(H[0]*.92,H[1]*.94,H[2]*.97);L.scene.fog.density=cur.fog*(S.fogK||1);
  S.exp=1.0+X.night.value*.95+st*.35*day;
  // reflexos novos quando a luz muda
  var now=performance.now(),key=[Math.round(y*45),Math.round(st*8),Math.round(cur.cov*8)].join();if(key!==lastKey&&now-lastEnv>2200||L.quick||envV===0){lastKey=key;lastEnv=now;envV++;var gl=lum*.20+si*.045*Math.max(0,y);X.envG.color.setRGB(gl*.95,gl*.93,gl*.88);var n=X.night.value;X.envB.color.setRGB(lum*.30+si*.05+n*.10,lum*.31+si*.045+n*.07,lum*.33+si*.04+n*.035);}};
// ═══ pós-processamento ═══
var RT=null,BL=[],fsS=null,fsC=null,fsQ=null,M={},okHF=null,szw=0,szh=0,samp=-1;
var FV='varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}';
function fm(f,u){return new THREE.ShaderMaterial({uniforms:u,vertexShader:FV,fragmentShader:f,depthTest:false,depthWrite:false,toneMapped:false});}
function initPost(r){
  fsS=new THREE.Scene();fsC=new THREE.OrthographicCamera(-1,1,1,-1,0,1);var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,2,0,0,2],2));fsQ=new THREE.Mesh(g);fsQ.frustumCulled=false;fsS.add(fsQ);
  var DN='varying vec2 vU;uniform sampler2D t;uniform vec2 px;uniform float th;vec3 s(vec2 o){return min(texture2D(t,vU+o*px).rgb,vec3(40.));}void main(){vec3 a=s(vec2(0.))*.125+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,-2.))+s(vec2(0.,2.)))*.0625+(s(vec2(-2.,-2.))+s(vec2(2.,-2.))+s(vec2(-2.,2.))+s(vec2(2.,2.)))*.03125;if(th>0.){float l=max(a.r,max(a.g,a.b));a*=max(0.,l-th)/max(l,1e-4);}gl_FragColor=vec4(a,1.);}';
  M.dn=fm(DN,{t:{value:null},px:{value:new THREE.Vector2()},th:{value:0}});
  M.up=fm('varying vec2 vU;uniform sampler2D t;uniform vec2 px;uniform float k;vec3 s(float x,float y){return texture2D(t,vU+vec2(x,y)*px).rgb;}void main(){vec3 a=s(0.,0.)*4.+(s(-1.,0.)+s(1.,0.)+s(0.,-1.)+s(0.,1.))*2.+s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.);gl_FragColor=vec4(a/16.*k,1.);}',{t:{value:null},px:{value:new THREE.Vector2()},k:{value:1}});M.up.blending=THREE.AdditiveBlending;M.up.transparent=true;
  M.fin=fm(['varying vec2 vU;uniform sampler2D t,b,tNz;uniform float ex,sp,ni,tm,bk,wt,asp;uniform vec2 px;',
   'vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,c=v*(.983729*v+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/c),0.,1.);}',
   'void main(){vec2 u=vU,c=u-vec2(.5,.52);float r=length(c*vec2(asp,1.));vec2 o=vec2(0.);',
   'if(wt>.01){vec2 g=vec2(asp,1.)*7.;vec2 q=u*g;q.y+=tm*.10;vec2 id=floor(q),f=fract(q)-.5;vec4 n=texture2D(tNz,id*.0371+.1);vec2 p=(n.xy-.5)*.7;float d=length((f-p)*vec2(1.,.85));float life=fract(n.z*7.+tm*.13);float rad=.11*n.x*(1.-smoothstep(.6,1.,life))*step(.52,n.y);float m=rad<.004?0.:1.-smoothstep(rad*.3,rad,d);o=(f-p)*m*-.22*wt;}',
   'vec3 a;float bl=sp*smoothstep(.22,.95,r);if(bl>.002){a=vec3(0.);float ds=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);for(int i=0;i<9;i++){float k=(float(i)+ds)/9.;a+=min(texture2D(t,u+o-c*bl*.085*k).rgb,vec3(30.));}a/=9.;}else a=texture2D(t,u+o).rgb;',
   'float ca=.0011+.004*ni;a.r=mix(a.r,texture2D(t,u+o-c*ca*r*2.).r,.7);a.b=mix(a.b,texture2D(t,u+o+c*ca*r*2.).b,.7);',
   'vec3 B=texture2D(b,u+o).rgb;a+=B*bk;a+=vec3(.0,.10,.16)*ni*smoothstep(.45,1.,r);a*=ex;a=aces(a*1.12);',
   'float l=dot(a,vec3(.2126,.7152,.0722));a=mix(vec3(l),a,1.13);a=mix(a,a*a*(3.-2.*a),.20);a*=mix(vec3(.985,.995,1.03),vec3(1.025,1.0,.965),smoothstep(.1,.8,l));',
   'a*=1.-smoothstep(.45,1.25,r)*.42;a=mix(a*12.92,1.055*pow(max(a,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,a));a+=(fract(sin(dot(gl_FragCoord.xy+fract(tm)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014;gl_FragColor=vec4(a,1.);}'].join('\n'),
   {t:{value:null},b:{value:null},tNz:{value:X.tex('noise')},ex:{value:1},sp:{value:0},ni:{value:0},tm:X.t,bk:{value:.06},wt:{value:0},asp:{value:1.7},px:{value:new THREE.Vector2()}});
}
function size(r,w,h){
  var ms=S.q>=2&&r.capabilities.isWebGL2;if(w===szw&&h===szh&&samp===ms)return;szw=w;szh=h;samp=ms;
  if(RT)RT.dispose();BL.forEach(function(b){b.dispose();});BL=[];var o={type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false,stencilBuffer:false};
  RT=ms?new THREE.WebGLMultisampleRenderTarget(w,h,o):new THREE.WebGLRenderTarget(w,h,o);if(ms)RT.samples=S.q>=4?4:(S.q>=3?4:2);
  var a=w,b=h;for(var i=0;i<5;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);BL.push(new THREE.WebGLRenderTarget(a,b,Object.assign({},o,{depthBuffer:false})));}}
function pass(r,m,rt){fsQ.material=m;r.setRenderTarget(rt);r.render(fsS,fsC);}
var _sz=new THREE.Vector2();
X.canPost=function(r){if(okHF===null){var g=r.getContext();okHF=!!(r.capabilities.isWebGL2&&(g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float')))&&!/[?&]semefeitos/.test(location.search);if(okHF)g.getExtension('OES_texture_float_linear');}return okHF&&S.q>=1;};
X.render=function(r,scene,cam,solo){
  X.hookR(r);scene.userData.crx=1;if(sky){sky.position.copy(cam.position);}
  if(!solo||!X.canPost(r)){r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.35*S.exp;r.outputEncoding=THREE.sRGBEncoding;r.setRenderTarget(null);r.render(scene,cam);return;}
  if(!fsS)initPost(r);r.getDrawingBufferSize(_sz);size(r,Math.max(2,Math.round(_sz.x*S.scale)),Math.max(2,Math.round(_sz.y*S.scale)));
  r.toneMapping=THREE.NoToneMapping;r.outputEncoding=THREE.LinearEncoding;
  r.setRenderTarget(RT);r.clear();r.render(scene,cam);var ac=r.autoClear,sa=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;
  var src=RT,i;for(i=0;i<5;i++){M.dn.uniforms.t.value=src.texture;M.dn.uniforms.px.value.set(1/src.width,1/src.height);M.dn.uniforms.th.value=i?0:.95/S.exp;pass(r,M.dn,BL[i]);src=BL[i];}
  r.autoClear=false;for(i=4;i>0;i--){M.up.uniforms.t.value=BL[i].texture;M.up.uniforms.px.value.set(1/BL[i].width,1/BL[i].height);M.up.uniforms.k.value=.9;pass(r,M.up,BL[i-1]);}
  r.autoClear=ac;var u=M.fin.uniforms;u.t.value=RT.texture;u.b.value=BL[0].texture;u.ex.value=1.28*S.exp;u.sp.value=S.spd;u.ni.value=S.nit;u.bk.value=.05+.045*X.night.value;u.wt.value=X.rain.value*(S.lens===undefined?1:S.lens);u.asp.value=szw/szh;
  pass(r,M.fin,null);r.shadowMap.autoUpdate=sa;};
// resolução automática
var ft=[],ld=0;X.auto=function(dt){if(dt>.25||document.hidden)return;ft.push(dt);if(ft.length<70)return;ft.sort(function(a,b){return a-b;});var m=ft[35],b=ft[60];ft=[];if(performance.now()-ld<2500)return;
  if(m>.0215&&S.scale>.5){S.scale=Math.max(.5,S.scale-(m>.03?.15:.08));ld=performance.now();S.dn=(S.dn||0)+1;}else if(b<.0175&&S.scale<1&&(S.dn||0)<6){S.scale=Math.min(1,S.scale+.05);ld=performance.now();}
  if(m>.034&&S.scale<=.5&&S.q>1&&X.onSlow){ld=performance.now()+4000;X.onSlow();}};
// ═══ partículas num só desenho ═══
var NP=700,pa=[],pg=null,pmesh=null;
X.initParts=function(scene){pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(NP*3),3));pg.setAttribute('aP',new THREE.BufferAttribute(new Float32Array(NP*4),4));pg.setAttribute('aS',new THREE.BufferAttribute(new Float32Array(NP*2),2));pg.attributes.position.usage=pg.attributes.aP.usage=pg.attributes.aS.usage=THREE.DynamicDrawUsage;
  var m=new THREE.ShaderMaterial({uniforms:{tNz:{value:X.tex('noise')},uH:{value:800},uLt:{value:1}},transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,
   vertexShader:'attribute vec4 aP;attribute vec2 aS;uniform float uH;varying vec4 vP;varying vec2 vS;void main(){vP=aP;vS=aS;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(aS.x*uH/-p.z,1.,420.);}',
   fragmentShader:'uniform sampler2D tNz;uniform float uLt;varying vec4 vP;varying vec2 vS;void main(){vec2 q=gl_PointCoord-.5;float r=length(q)*2.;if(r>1.)discard;float add=step(10.,vS.y);float n=texture2D(tNz,gl_PointCoord*.35+fract(vS.y*.37)).r;float a=add>.5?pow(1.-r,1.6):smoothstep(1.,.15,r+(n-.5)*1.1);a*=vP.a;vec3 c=vP.rgb*(add>.5?4.:uLt*(.7+.6*n));gl_FragColor=vec4(c*a,add>.5?0.:a);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}'});
  pmesh=new THREE.Points(pg,m);pmesh.frustumCulled=false;pmesh.renderOrder=20;scene.add(pmesh);X.pm=m;};
var pc=new THREE.Color();
X.spawn=function(x,y,z,vx,vy,vz,col,size,life,type){if(pa.length>=NP)pa.shift();pc.set(col||0xffffff);pc.convertSRGBToLinear();pa.push({x:x,y:y,z:z,vx:vx,vy:vy,vz:vz,r:pc.r,g:pc.g,b:pc.b,s:size||.12,l:life||1,m:life||1,t:type||'smoke',k:Math.random()*9});};
X.parts=function(H){if(!pg)return;var P=pg.attributes.position.array,A=pg.attributes.aP.array,Q=pg.attributes.aS.array,n=0;
  for(var i=pa.length-1;i>=0;i--){var p=pa[i];p.l-=.032;if(p.l<=0){pa.splice(i,1);continue;}p.x+=p.vx*2;p.y+=p.vy*2;p.z+=p.vz*2;var t=p.l/p.m;
    if(p.t==='spark'){p.vy-=.022;if(p.y<.05){p.y=.05;p.vy*=-.4;}}else if(p.t==='water'){p.vy-=.012;}else{p.vx*=.94;p.vz*=.94;p.vy*=.95;}
    var k=n*3,j=n*4,s=p.t==='spark'?p.s*(.6+t):p.t==='nitro'?p.s*(2.6*t+.8):p.t==='water'?p.s*(1+2*(1-t)):p.s*(2.2+(1-t)*8),al=p.t==='spark'?t:p.t==='nitro'?t*.8:p.t==='water'?t*.5:t*t*(p.t==='dust'?.34:.22);
    P[k]=p.x;P[k+1]=p.y;P[k+2]=p.z;A[j]=p.r;A[j+1]=p.g;A[j+2]=p.b;A[j+3]=al;Q[n*2]=s;Q[n*2+1]=p.k+(p.t==='spark'||p.t==='nitro'?10:0);n++;}
  pg.setDrawRange(0,n);pmesh.visible=n>0;pg.attributes.position.needsUpdate=pg.attributes.aP.needsUpdate=pg.attributes.aS.needsUpdate=true;X.pm.uniforms.uH.value=H;X.pm.uniforms.uLt.value=.12+.9*S.day;};
// ═══ chuva em riscos ═══
var rainM=null;
X.initRain=function(scene){var n=2600,P=new Float32Array(n*6),E=new Float32Array(n*2);for(var i=0;i<n;i++){var x=Math.random(),y=Math.random(),z=Math.random();for(var k=0;k<2;k++){P[i*6+k*3]=x;P[i*6+k*3+1]=y;P[i*6+k*3+2]=z;E[i*2+k]=k;}}
  var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aE',new THREE.BufferAttribute(E,1));
  var m=new THREE.ShaderMaterial({uniforms:{uT:X.t,uC:{value:new V3()},uR:X.rain,uV:{value:new V3()},uL:{value:1}},transparent:true,depthWrite:false,vertexShader:'attribute float aE;uniform float uT,uR;uniform vec3 uC,uV;varying float vA;void main(){vec3 b=vec3(44.,26.,44.);vec3 v=vec3(1.6,-23.,.8);vec3 p=position*b+v*uT;p=mod(p-uC+b*.5,b)-b*.5+uC;vec3 q=p-(v-uV)*.030*aE;vA=(1.-aE)*uR*smoothstep(22.,8.,length(p-uC));gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}',
   fragmentShader:'varying float vA;uniform float uL;void main(){gl_FragColor=vec4(vec3(.62,.68,.76)*uL,vA*.42);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}'});
  rainM=new THREE.LineSegments(g,m);rainM.frustumCulled=false;rainM.visible=false;rainM.renderOrder=15;scene.add(rainM);};
X.rainStep=function(cam,vx,vz){if(!rainM)return;rainM.visible=X.rain.value>0;if(!rainM.visible)return;var u=rainM.material.uniforms;u.uC.value.copy(cam.position);u.uV.value.set(vx,0,vz);u.uL.value=.10+.6*S.day;};
// ═══ luzes da noite perto do jogador ═══
var NL=null;
X.initNight=function(scene){NL={sp:new THREE.SpotLight(0xfff0d8,0,85,.52,.75,1.4),pt:[]};scene.add(NL.sp,NL.sp.target);for(var i=0;i<3;i++){var p=new THREE.PointLight(0xffb066,0,24,1.6);p.position.y=6.6;scene.add(p);NL.pt.push(p);}
  var L=X.LAMPS||[],m=new THREE.MeshBasicMaterial({map:X.glowTex(),color:0xffa552,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-12,polygonOffsetUnits:-40,opacity:0}),G={};X.poolM=m;
  L.forEach(function(l){var k=Math.floor(l[0]/170)+'_'+Math.floor(l[1]/170);(G[k]=G[k]||[]).push(l);});for(var k in G){var g=G[k],q=new THREE.InstancedMesh(X.quad,m,g.length),o=new THREE.Object3D(),cx=0,cz=0;g.forEach(function(l,i){o.position.set(l[0],.125,l[1]);o.scale.set(17,1,17);o.updateMatrix();q.setMatrixAt(i,o.matrix);cx+=l[0]/g.length;cz+=l[1]/g.length;});q.userData.ctr=[cx,cz,130];q.userData.far=520;q.userData.pool=1;q.renderOrder=2;scene.add(q);X.INST.push(q);}};
var nlT=0,near=[];
X.nightStep=function(x,y,z,ang,head){var n=X.night.value;X.poolM.opacity=n*.27;X.poolM.visible=n>.02;NL.sp.intensity=head*2.6;if(head>0){NL.sp.position.set(x+Math.sin(ang)*1.7,y+.85,z+Math.cos(ang)*1.7);NL.sp.target.position.set(x+Math.sin(ang)*22,y-.6,z+Math.cos(ang)*22);NL.sp.target.updateMatrixWorld();}
  if(n<.02){NL.pt.forEach(function(p){p.intensity=0;});return;}if(--nlT<0){nlT=12;var L=X.LAMPS;near=[];for(var i=0;i<L.length;i++){var dx=L[i][0]-x,dz=L[i][1]-z,d=dx*dx+dz*dz;if(d<1600){near.push([d,L[i]]);}}near.sort(function(a,b){return a[0]-b[0];});}
  NL.pt.forEach(function(p,i){var q=near[i];if(q){if(p.userData.l!==q[1]){p.userData.l=q[1];p.position.x=q[1][0];p.position.z=q[1][1];p.userData.k=0;}p.userData.k=Math.min(1,(p.userData.k||0)+.08);p.intensity=n*1.7*p.userData.k;}else p.intensity=0;});};
})(CRX);
