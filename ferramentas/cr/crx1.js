// ═══════════ CITY RACER — motor gráfico novo (recursos, materiais, carros, pessoas) ═══════════
var CRX=(function(){
"use strict";
var X={t:{value:0},wet:{value:0},night:{value:0},rain:{value:0},lampOn:{value:0},tl:{value:0},fogH:{value:0}};
var $=function(i){return document.getElementById(i);};
function b64(s){var b=atob(s),n=b.length,a=new Uint8Array(n);for(var i=0;i<n;i++)a[i]=b.charCodeAt(i);return a;}
// ── inflate pequeno (não depende do browser) ──
function inflate(src,size){
  var out=new Uint8Array(size),ip=0,op=0,bb=0,bc=0;
  function bits(n){while(bc<n){bb|=src[ip++]<<bc;bc+=8;}var r=bb&((1<<n)-1);bb>>>=n;bc-=n;return r;}
  function tree(L,n){var c=new Uint16Array(16),o=new Uint16Array(16),s=new Uint16Array(n),i;for(i=0;i<n;i++)c[L[i]]++;c[0]=0;for(i=1;i<16;i++)o[i]=o[i-1]+c[i-1];for(i=0;i<n;i++)if(L[i])s[o[L[i]]++]=i;
    // tabela rápida de 9 bits
    var T=new Int32Array(512).fill(-1),code=0,k=0;for(var l=1;l<=9;l++){for(i=0;i<c[l];i++,k++,code++){var r=0,q=code;for(var j=0;j<l;j++){r=(r<<1)|(q&1);q>>=1;}for(;r<512;r+=1<<l)T[r]=(s[k]<<4)|l;}code<<=1;}
    return {c:c,s:s,T:T};}
  function sym(t){while(bc<15&&ip<src.length){bb|=src[ip++]<<bc;bc+=8;}var e=t.T[bb&511];if(e>=0){var l=e&15;bb>>>=l;bc-=l;return e>>4;}
    var code=0,first=0,idx=0;for(var i=1;i<16;i++){code|=bb&1;bb>>>=1;bc--;var n=t.c[i];if(code-n<first)return t.s[idx+(code-first)];idx+=n;first+=n;first<<=1;code<<=1;}return 0;}
  var LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LE=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DE=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
  var end=0;while(!end){end=bits(1);var ty=bits(2),i;
    if(ty===0){bb=0;ip-=bc>>3;bc=0;var len=src[ip]|(src[ip+1]<<8);ip+=4;for(i=0;i<len;i++)out[op++]=src[ip++];continue;}
    var lt,dt;if(ty===1){var L=new Uint8Array(288);for(i=0;i<288;i++)L[i]=i<144?8:i<256?9:i<280?7:8;lt=tree(L,288);dt=tree(new Uint8Array(30).fill(5),30);}
    else{var hl=bits(5)+257,hd=bits(5)+1,hc=bits(4)+4,cl=new Uint8Array(19),or=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];for(i=0;i<hc;i++)cl[or[i]]=bits(3);var ct=tree(cl,19),A=new Uint8Array(hl+hd);
      for(i=0;i<hl+hd;){var s=sym(ct);if(s<16)A[i++]=s;else{var p=0,r;if(s===16){p=A[i-1];r=3+bits(2);}else if(s===17)r=3+bits(3);else r=11+bits(7);while(r--)A[i++]=p;}}
      lt=tree(A.subarray(0,hl),hl);dt=tree(A.subarray(hl),hd);}
    for(;;){var y=sym(lt);if(y===256)break;if(y<256){out[op++]=y;continue;}y-=257;var ln=LB[y]+bits(LE[y]),d=sym(dt),ds=DB[d]+bits(DE[d]);while(ln--){out[op]=out[op-ds];op++;}}
  }return out;}
var MI=JSON.parse($('crx-idx').textContent),MB=null;
(function(){var e=$('crx-mesh');MB=inflate(b64(e.textContent.trim()),MI._size);e.remove();})();
function rawMesh(name){
  var m=MI[name],o=m[0],nv=m[1],nt=m[2],b=MB,P=new Float32Array(nv*3),N=new Float32Array(nv*3),A=new Float32Array(nv*2),B=null,k,i,v;
  for(k=0;k<3;k++){v=0;for(i=0;i<nv;i++){v=(v+((b[o+i]<<8)|b[o+nv+i]))&65535;P[i*3+k]=m[4+k]+v/4095*m[7+k];}o+=nv*2;}
  var a=0,c=0;for(i=0;i<nv;i++){a=(a+b[o+i])&255;c=(c+b[o+nv+i])&255;var x=(a>127?a-256:a)/100,y=(c>127?c-256:c)/100,z=1-Math.abs(x)-Math.abs(y);if(z<0){var q=(1-Math.abs(y))*(x>=0?1:-1);y=(1-Math.abs(x))*(y>=0?1:-1);x=q;}var l=Math.hypot(x,y,z)||1;N[i*3]=x/l;N[i*3+1]=y/l;N[i*3+2]=z/l;}o+=nv*2;
  a=0;for(i=0;i<nv;i++){a=(a+b[o+i])&255;A[i*2+1]=a/63;A[i*2]=b[o+nv+i];}o+=nv*2;
  if(m[3]){B=new Float32Array(nv*2);for(i=0;i<nv;i++){B[i*2]=b[o+i];B[i*2+1]=b[o+nv+i]/255;}o+=nv*2;}
  var n=nt*3,I=new Uint16Array(n),h=0;for(i=0;i<n;i++){v=(b[o+i]<<8)|b[o+n+i];if(v>32767)v-=65536;v=h-v;I[i]=v;if(v>=h)h=v+1;}
  return {P:P,N:N,A:A,B:B,I:I,nv:nv,nt:nt,x:m[10]};}
// ── texturas ──
var TX={},_wait=0;
function ph(r,g,b,a){return new Uint8Array([r,g,b,a===undefined?255:a]);}
function tex(n,o){
  if(TX[n])return TX[n]; o=o||{};
  var t=new THREE.DataTexture(o.c||ph(128,128,128),1,1,THREE.RGBAFormat);t.wrapS=t.wrapT=o.clamp?THREE.ClampToEdgeWrapping:THREE.RepeatWrapping;t.needsUpdate=true;TX[n]=t;
  var e=$('crx-'+n);if(!e)return t; var im=new Image();_wait++;
  im.onload=function(){_wait--;t.isDataTexture=false;t.image=im;t.unpackAlignment=4;t.flipY=true;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=X.aniso||4;t.premultiplyAlpha=false;t.needsUpdate=true;};
  im.onerror=function(){_wait--;}; im.src='data:image/webp;base64,'+e.textContent.trim();e.remove();return t;}
X.tex=tex;X.waiting=function(){return _wait;};
var NZ=tex('noise');
// ── remendos de shader ──
var VH='varying vec3 vWP;varying vec3 vWN;\n';
var VB='\nvec4 _wp=vec4(transformed,1.);vec3 _wn=objectNormal;\n#ifdef USE_INSTANCING\n_wp=instanceMatrix*_wp;_wn=mat3(instanceMatrix)*_wn;\n#endif\nvWP=(modelMatrix*_wp).xyz;vWN=normalize(mat3(modelMatrix)*_wn);\n';
function patch(m,key,fn){
  m.onBeforeCompile=function(s){s.uniforms.uT=X.t;s.uniforms.uWet=X.wet;s.uniforms.uNight=X.night;s.uniforms.uRain=X.rain;s.uniforms.tNz={value:NZ};
    s.vertexShader='\n'+s.vertexShader.replace('#include <project_vertex>',VB+'#include <project_vertex>');s.fragmentShader='\n'+s.fragmentShader; fn(s);
    s.vertexShader=VH+s.vertexShader;s.fragmentShader='uniform float uT,uWet,uNight,uRain;uniform sampler2D tNz;\n'+VH+s.fragmentShader;};
  m.customProgramCacheKey=function(){return 'crx'+key;};return m;}
function rep(s,k,a,b){if(s[k].indexOf(a)<0){console.warn('CRX: sem '+a);return;}s[k]=s[k].replace(a,b);}
X.patch=patch;X.rep=rep;
var SRGB='vec3 toL(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}\n';
var HASH='float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n';
X.SRGB=SRGB;X.HASH=HASH;
var WETN='vec3 rip(vec2 p){vec2 a=texture2D(tNz,p*.9+uT*.13).rg-texture2D(tNz,p*1.1-uT*.11).gr;return vec3(a.x,0.,a.y);}\n';
// ── chão: asfalto / calçada / betão / relva, em coordenadas do mundo ──
var gc={};
X.ground=function(kind,off,tint,extra){
  var key='g'+kind+'_'+(extra||0),id=key+off+'_'+(tint||0); if(gc[id])return gc[id];
  var K={asph:['asph',6,.9,.62,[.62,.62,.64]],calc:['calc',3,.75,.9,[1,1,1]],calcw:['calcw',3,.75,.9,[1,1,1]],conc:['conc',4,.85,.8,[1,1,1]],grass:['grass',4,.95,.9,[1,1,1]]}[kind];
  var m=new THREE.MeshStandardMaterial({color:tint===undefined?0xffffff:tint,roughness:1,metalness:0,polygonOffset:true,polygonOffsetFactor:-(off||0),polygonOffsetUnits:-(off||0)*4,vertexColors:!!extra});
  patch(m,key,function(s){
    s.uniforms.tG={value:tex(K[0],{c:ph(128,128,120)})};
    if(extra==='rd'){rep(s,'vertexShader','#include <uv_pars_vertex>','attribute vec4 aR;varying vec4 vR;');rep(s,'vertexShader','#include <uv_vertex>','vR=aR;');}
    s.fragmentShader='uniform sampler2D tG;'+(extra==='rd'?'varying vec4 vR;':'')+SRGB+HASH+WETN+s.fragmentShader;
    var A='vec2 gp=vWP.xz;vec3 g1=texture2D(tG,gp/'+K[1].toFixed(1)+').rgb;vec3 mz=texture2D(tNz,gp/173.).rgb;float mz2=texture2D(tNz,gp/37.).g;\nfloat dst=length(vWP-cameraPosition);float gn=1.-smoothstep(60.,220.,dst);\n';
    if(kind==='grass')A+='vec3 g2=texture2D(tG,mat2(.8,.6,-.6,.8)*gp/11.3).rgb;g1=mix(g1,g2,.45);float L=pow(g1.b,1.5);vec3 al=mix(vec3(.050,.095,.022),vec3(.13,.19,.045),clamp(mz.r*1.5-.35,0.,1.))*(.35+1.5*L);al=mix(al,vec3(.17,.145,.07)*(.4+1.2*L),smoothstep(.56,.75,mz2)*.55);\n';
    else if(kind==='asph')A+='float L=g1.b;vec3 al=vec3(.115,.115,.12)*(.42+1.15*L)*(.80+.42*mz.g)*(.86+.28*mz2);\n';
    else A+='vec3 al=toL(vec3(g1.b))*(.74+.42*mz2)*vec3(1.,.975,.93);\n';
    A+='float rgh='+K[2].toFixed(2)+';float line=0.;\n';
    if(extra==='rd')A+=[
      // vR: x=metros ao centro, y=metros ao longo, z=meia largura, w=tipo (1 rua, 2 estrada, 3 pista) ; vColor: r=dist. ao cruzamento atrás/à frente
      'float ax=abs(vR.x),fw=max(fwidth(vR.x),.004),fl=max(fwidth(vR.y),.004);float dE=vColor.r;',
      'float trk=exp(-pow((ax-1.25)/.42,2.))+exp(-pow((ax-2.95)/.42,2.));al*=1.-.16*trk;al*=1.+.10*exp(-pow((ax-2.1)/.35,2.));al*=1.-.35*smoothstep(vR.z-.55,vR.z,ax);',
      'float oil=smoothstep(.55,.8,texture2D(tNz,vec2(vR.x*.11,vR.y*.013)).b)*exp(-pow((ax-2.1)/.6,2.));al*=1.-.3*oil;rgh-=.15*oil;',
      'float wear=.55+.45*smoothstep(.25,.5,texture2D(tNz,gp*.31).r+.25*texture2D(tNz,gp*1.7).g);',
      'if(vR.w<1.5){float dsh=smoothstep(-fl,fl,.5*4.-abs(mod(vR.y,9.)-4.5));float sol=1.-smoothstep(16.,16.3,dE);line=max(dsh,sol)*(1.-smoothstep(.065,.065+fw,ax));line*=step(4.6,dE);',
      'float pk=smoothstep(3.58-fw,3.6,ax)*(1.-smoothstep(3.68,3.68+fw,ax))*step(12.,dE)*step(.5,mod(vR.y,1.6)-.2);line=max(line,pk*.8);',
      // passadeira e linha de paragem
      'float zb=smoothstep(.9,.93,dE)*(1.-smoothstep(3.7,3.73,dE))*smoothstep(-fw,fw,.25-abs(mod(vR.x+.5,1.)-.5))*(1.-step(vR.z-.45,ax));line=max(line,zb);',
      'line=max(line,smoothstep(4.55,4.58,dE)*(1.-smoothstep(4.95,4.98,dE))*step(vColor.g,.5)*step(.15,vR.x*vColor.b)*step(ax,3.6));}',
      'else if(vR.w<2.5){float dsh=step(abs(mod(vR.y,12.)-6.),2.5);line=dsh*(1.-smoothstep(.07,.07+fw,ax));line=max(line,smoothstep(vR.z-.62-fw,vR.z-.6,ax)*(1.-smoothstep(vR.z-.46,vR.z-.46+fw,ax)));}',
      'else{float kb=smoothstep(vR.z-1.1-fw,vR.z-1.1,ax);vec3 kc=mix(vec3(.55,.02,.02),vec3(.75),step(.5,fract(vR.y/3.)));al=mix(al*.8,kc*(.6+.5*L),kb);line=smoothstep(vR.z-1.32-fw,vR.z-1.3,ax)*(1.-smoothstep(vR.z-1.15,vR.z-1.13,ax));}',
      'al=mix(al,vec3(.62,.62,.59)*(.75+.35*L),line*wear);rgh=mix(rgh,.6,line);'].join('\n');
    A+='float up=clamp(vWN.y,0.,1.);float pud='+(kind==='grass'?'0.':'smoothstep(.60-.13*uWet,.66-.10*uWet,mz2*.7+mz.b*.3)*uWet')+'*up;\n'+
       'al*=mix(1.,'+(kind==='grass'?'.8':'.58')+',uWet*up);al*=1.-.35*pud;rgh=mix(rgh,rgh*'+(kind==='grass'?'.8':'.42')+',uWet*up);rgh=mix(rgh,.04,pud);\n'+
       'diffuseColor.rgb*=al;\n';
    rep(s,'fragmentShader','#include <color_fragment>',A);
    rep(s,'fragmentShader','#include <roughnessmap_fragment>','float roughnessFactor=rgh;');
    rep(s,'fragmentShader','#include <normal_fragment_maps>','if(up>.5){vec2 tn=(g1.rg*2.-1.)*'+K[3].toFixed(2)+'*gn*(1.-pud);vec3 wn=vec3(tn.x,1.,-tn.y);wn+=rip(gp)*(uRain*.35*pud+uRain*.05)*gn;normal=normalize((viewMatrix*vec4(normalize(wn),0.)).xyz);}');
  });
  gc[id]=m;return m;};
// ── fachadas com interiores ──
var FT=[[.9,.55],[.05,0],[.05,0],[.05,0],[.05,0],[.05,0],[.05,0],[.08,0]];
X.facade=function(st){
  var id='f'+st; if(gc[id])return gc[id]; var shop=st===8;
  var m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,metalness:1,vertexColors:true});
  patch(m,'fac'+(shop?8:st===0?0:1),function(s){
    s.uniforms.tC={value:tex(shop?'shc':'f'+st+'c',{c:ph(150,145,135)})};s.uniforms.tN={value:tex(shop?'shn':'f'+st+'n',{c:ph(128,128,0)})};
    rep(s,'vertexShader','#include <uv_pars_vertex>','attribute vec4 aB;varying vec4 vB;varying vec2 vF;attribute vec2 uv0;');rep(s,'vertexShader','#include <uv_vertex>','vB=aB;vF=uv0;');
    s.fragmentShader='uniform sampler2D tC,tN;varying vec4 vB;varying vec2 vF;'+SRGB+HASH+s.fragmentShader;
    rep(s,'fragmentShader','#include <color_fragment>',[
     'vec3 fc=toL(texture2D(tC,vF).rgb);vec3 fn=texture2D(tN,vF).rgb;float gl=smoothstep(.8,.92,fn.b),cu=smoothstep(.45,.55,fn.b)*(1.-gl),me=smoothstep(.15,.22,fn.b)*(1.-smoothstep(.3,.4,fn.b));',
     'vec3 N0=normalize(vWN),T0=normalize(cross(vec3(0.,1.,0.),N0)+1e-5);vec3 V=normalize(vWP-cameraPosition);float dst=length(vWP-cameraPosition);',
     shop?'vec2 cu2=vF*vec2(4.,3.);':'vec2 cu2=vF*4.;',
     'vec2 cel=floor(cu2)+floor(vB.xy*97.);vec2 lc=fract(cu2);float hs=h1(cel+.5),hc=h1(cel*1.7+3.1);',
     'float br=.80+.42*texture2D(tNz,vWP.xz*.013+vWP.y*.021).g;float mu=smoothstep(3.,0.,vWP.y)*.25;',
     'vec3 wall=fc*mix(vColor,vec3(1.),max(gl,max(cu,me)))*br*(1.-mu);wall*=mix(1.,.8,uWet*(1.-gl));',
     'float lit=step(1.-vB.z*uNight,hs);vec3 lc3=mix(vec3(1.,.62,.27),vec3(.85,.92,1.),step(.78,hc))*(.55+.9*hc);vec3 em=vec3(0.);',
     shop?'float sh=gl;em+=fc*sh*(.12+1.5*uNight*step(.12,vB.w));em+=fc*step(.72,lc.y)*step(lc.y,.95)*uNight*.9*step(.12,vB.w);wall=mix(wall,fc*.55,sh);':
     ['if(gl>.02&&dst<170.){vec3 d=vec3(dot(V,T0)/3.,V.y/3.5,-dot(V,N0)/4.2);vec3 p=vec3(lc,0.);vec3 q=(step(0.,d)-p)/(d+1e-5);q.z=1./max(d.z,1e-3);float t=min(min(max(q.x,0.),max(q.y,0.)),q.z);vec3 h=p+d*t;',
      'vec3 rc=mix(vec3(.62,.56,.48),vec3(.42,.5,.56),hc)*(.7+.3*hs);float fz=1.-.62*h.z;vec3 ic=rc;if(t==q.z){ic*=.92;float fr=step(.28,h.x)*step(h.x,.62)*step(.45,h.y)*step(h.y,.75);ic=mix(ic,vec3(hs,hc,.4)*.7,fr*step(.4,hc));ic=mix(ic,vec3(.20,.12,.07),step(h.y,.30)*step(.15,h.x)*step(h.x,.85));}else if(h.y<.02)ic=vec3(.28,.18,.11);else if(h.y>.98)ic=vec3(.8);',
      'float lamp=lit*(1.1+1.2*exp(-8.*length(h-vec3(.5,.95,.45))));vec3 inn=ic*fz*(.10*(1.-uNight)+lamp*lc3*1.5);em+=inn*gl;wall=mix(wall,vec3(.012,.016,.02),gl);}else{em+=gl*lit*lc3*.55;wall=mix(wall,vec3(.02,.028,.036),gl);}',
      'em+=cu*fc*lit*lc3*.9;'].join('\n'),
     'diffuseColor.rgb*=wall;'].join('\n'));
    rep(s,'fragmentShader','#include <roughnessmap_fragment>','float roughnessFactor=mix(mix(.86,.45,me),.045,gl);roughnessFactor=mix(roughnessFactor,.35,cu*.6);');
    rep(s,'fragmentShader','#include <metalnessmap_fragment>','float metalnessFactor='+(st===0?'gl*.0+me*.6':'me*.3')+';');
    rep(s,'fragmentShader','#include <normal_fragment_maps>','{vec2 tn=(fn.rg*2.-1.)*(1.-smoothstep(80.,260.,dst));vec3 wn=normalize(N0+T0*tn.x*.9+vec3(0.,1.,0.)*tn.y*.9);if(gl>.5)wn=normalize(N0+T0*(h1(cel+7.)-.5)*.03+vec3(0.,1.,0.)*(h1(cel+9.)-.5)*.03);normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}');
    rep(s,'fragmentShader','#include <emissivemap_fragment>','totalEmissiveRadiance=em;');
    rep(s,'fragmentShader','#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor=mix(material.specularColor,vec3('+(st===0?'.42,.48,.52':'.16,.18,.20')+'),gl);');
  });
  gc[id]=m;return m;};
// ── água ──
X.water=function(){if(gc.w)return gc.w;var m=new THREE.MeshStandardMaterial({color:0x0b2c38,roughness:.07,metalness:.05});
  patch(m,'water',function(s){s.uniforms.tG={value:tex('water',{c:ph(128,128,128)})};s.fragmentShader='uniform sampler2D tG;'+s.fragmentShader;
    rep(s,'fragmentShader','#include <normal_fragment_maps>','{vec2 p=vWP.xz;float d=length(vWP-cameraPosition);vec2 n=(texture2D(tG,p/17.+uT*vec2(.021,.013)).rg+texture2D(tG,p/7.3-uT*vec2(.017,.029)).gr+texture2D(tG,p/61.+uT*.004).rg*1.4-1.7);n*=.55*mix(1.,.25,smoothstep(40.,600.,d))*(1.+uRain);normal=normalize((viewMatrix*vec4(normalize(vec3(n.x,1.,n.y)),0.)).xyz);float cr=smoothstep(.75,1.,texture2D(tG,p/17.+uT*vec2(.021,.013)).b*texture2D(tG,p/9.-uT*.02).b*1.9);diffuseColor.rgb+=cr*.05;}');
  });gc.w=m;return m;};
// ── cor por vértice (peças soltas juntas num só desenho) ──
X.vcol=function(tr,ds){var id='v_'+tr+'_'+(ds?1:0);if(gc[id])return gc[id];
  var m=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:1,metalness:1,side:ds?THREE.DoubleSide:THREE.FrontSide});if(tr<1){m.transparent=true;m.opacity=tr;m.depthWrite=false;}
  patch(m,'vc',function(s){ // aP: rugosidade, metal, brilho próprio, avanço (peças coladas ao chão)
    s.vertexShader='attribute vec4 aP;varying vec3 vP;'+s.vertexShader;rep(s,'vertexShader','#include <project_vertex>','#include <project_vertex>\nvP=aP.xyz;gl_Position.z-=aP.w*2.5e-6*gl_Position.w;');s.fragmentShader='varying vec3 vP;'+s.fragmentShader;
    rep(s,'fragmentShader','#include <emissivemap_fragment>','totalEmissiveRadiance=vColor*vP.z*(.35+uNight);');
    rep(s,'fragmentShader','#include <metalnessmap_fragment>','');
    rep(s,'fragmentShader','#include <roughnessmap_fragment>','float metalnessFactor=vP.y;float roughnessFactor=vP.x;float _n=texture2D(tNz,vWP.xz*.21+vWP.y*.17).g;diffuseColor.rgb*=.86+.28*_n;roughnessFactor=mix(clamp(roughnessFactor+(_n-.5)*.2,.03,1.),roughnessFactor*.5,uWet*clamp(vWN.y,0.,1.));if(vP.x<.06){roughnessFactor=.05+.03*_n;diffuseColor.rgb=mix(vec3(.10,.13,.155),vColor,.15);metalnessFactor=.85;}');});
  gc[id]=m;return m;};
// ═══ CARROS ═══
var CG={},WG={};
function mirror(r){ // junta as duas metades
  var n=r.nv,P=new Float32Array(n*6),N=new Float32Array(n*6),A=new Float32Array(n*4),I=new Uint16Array(r.nt*6),i,g=[],h=[];
  P.set(r.P);N.set(r.N);A.set(r.A);A.set(r.A,n*2);for(i=0;i<n;i++){P[(n+i)*3]=-r.P[i*3];P[(n+i)*3+1]=r.P[i*3+1];P[(n+i)*3+2]=r.P[i*3+2];N[(n+i)*3]=-r.N[i*3];N[(n+i)*3+1]=r.N[i*3+1];N[(n+i)*3+2]=r.N[i*3+2];}
  for(i=0;i<r.nt;i++){var a=r.I[i*3],b=r.I[i*3+1],c=r.I[i*3+2],o=r.A[a*2]===1?h:g;o.push(a,b,c,a+n,c+n,b+n);}
  I.set(g);I.set(h,g.length);var q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.BufferAttribute(P,3));q.setAttribute('normal',new THREE.BufferAttribute(N,3));q.setAttribute('aM',new THREE.BufferAttribute(A,2));q.setIndex(new THREE.BufferAttribute(I,1));q.addGroup(0,g.length,0);q.addGroup(g.length,h.length,1);q.computeBoundingSphere();q.computeBoundingBox();return q;}
function simple(r){var q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.BufferAttribute(r.P,3));q.setAttribute('normal',new THREE.BufferAttribute(r.N,3));q.setAttribute('aM',new THREE.BufferAttribute(r.A,2));if(r.B)q.setAttribute('aW',new THREE.BufferAttribute(r.B,2));q.setIndex(new THREE.BufferAttribute(r.I,1));q.computeBoundingSphere();return q;}
X.carGeo=function(n,lo){var k=n+(lo?'_':'');if(!CG[k])CG[k]=mirror(rawMesh(k));return CG[k];};
X.wheelGeo=function(i,lo){var k='w'+i+(lo?'_':'');if(!WG[k])WG[k]=simple(rawMesh(k));return WG[k];};
var CARF=[
 'float isP=step(vM.x,.5);vec3 cb=uC1;float rg=.36,mt=uMet,cc=1.;float lv=uLv;vec3 op=vOP;float topp=step(.35,vON.y);',
 'if(lv>.5&&lv<1.5)cb=mix(cb,uC2,step(abs(abs(op.x)-.21),.115)*topp*isP);',
 'else if(lv<2.5&&lv>1.5){float s=op.z*.5+op.y*.9;cb=mix(cb,uC2,step(.12,s)*step(s,.52)*(1.-topp));cb=mix(cb,vec3(.02),step(.56,s)*step(s,.64)*(1.-topp));float d=length(vec2(op.z+.08,op.y-.64));cb=mix(cb,vec3(.85),step(d,.235)*(1.-topp));cb=mix(cb,vec3(.02),step(abs(d-.235),.014)*(1.-topp));vec2 q=vec2((op.z+.08)*sign(op.x),op.y-.64);float dg=step(abs(q.x),.09)*step(abs(q.y),.14)*(1.-step(abs(q.x),.045)*step(.028,abs(q.y))*step(abs(q.y),.10));cb=mix(cb,vec3(.02),dg*(1.-topp));cb=mix(cb,uC2,topp*step(abs(op.x),.30)*step(.028,abs(abs(op.x)-.24)));}',
 'else if(lv<3.5&&lv>2.5){float b=step(.56,op.y)*step(op.y,.80)*(1.-topp);cb=mix(cb,uC2,b);float ck=step(.80,op.y)*step(op.y,.90)*(1.-topp);cb=mix(cb,mix(uC2,vec3(.8),step(.5,fract(op.z*2.4+floor((op.y-.80)*20.)*.5))),ck);cb=mix(cb,uC2,topp*step(abs(op.x),.62)*step(1.,op.z)*step(op.z,1.9));}',
 'else if(lv<4.5&&lv>3.5)cb=mix(cb,uC2,step(1.0,op.y));',
 'else if(lv<5.5&&lv>4.5){float s=op.z*.6-op.y*1.1;float b=smoothstep(.02,.0,abs(abs(s+.35)-.12)-.022)*(1.-topp);cb=mix(cb,mix(uC1,uC2,clamp(op.z*.35+.5,0.,1.)),.85);em+=uC2*b*(1.2+2.5*uNight)*isP;}',
 'else if(lv<6.5&&lv>5.5){mt=1.;rg=.20;cb=mix(cb,vec3(.02),step(abs(op.x),.30)*topp*step(.02,abs(abs(op.x)-.27)));}',
 'else if(lv>6.5){cb=mix(cb,uC2,step(op.y,1.18)*step(.30,op.y));cb=mix(cb,vec3(.9),step(abs(op.y-1.20),.03));}',
 'float m=floor(vM.x+.5);vec3 al=cb;',
 'if(m==1.){al=vec3(.018,.022,.026);rg=.03;mt=0.;cc=0.;}else if(m==2.){al=vec3(.022);rg=.55;mt=0.;cc=0.;}else if(m==3.){al=vec3(.62);rg=.14;mt=1.;cc=0.;}',
 'else if(m==4.){al=vec3(.75);rg=.08;mt=.4;cc=1.;em+=vec3(1.,.94,.82)*(uL.x*7.+.10);em=mix(em,vec3(3.,1.1,.05),op.x>0.?uI.x*step(.68,abs(op.x)):uI.y*step(.68,abs(op.x)));}',
 'else if(m==5.){al=vec3(.30,.006,.006);rg=.12;mt=.1;cc=1.;float ou=smoothstep(.52,.56,abs(op.x));em+=vec3(1.,.02,.015)*(uL.y*1.1+uL.z*4.5+.03);em=mix(em,vec3(3.2,1.,.03),ou*(op.x>0.?uI.x:uI.y));}',
 'else if(m==7.){al=vec3(.012);rg=.42;mt=0.;cc=0.;vec2 q=op.xy*26.;q.x+=.5*floor(mod(q.y,2.));vec2 f=abs(fract(q)-.5);al=mix(al,vec3(.10),step(.36,max(f.x,f.y)));}',
 'else if(m==8.){al=vec3(.035,.030,.028);rg=.85;mt=0.;cc=0.;}',
 'else if(m==9.){al=vec3(.72);rg=.4;mt=0.;cc=0.;float py=fract(op.x*17.+.5);al=mix(al,vec3(.03),step(.2,py)*step(py,.8)*step(abs(op.x),.20)*step(.045,.09-abs(fract(op.y*1.)-fract(uPl))));al=mix(al,vec3(.02,.05,.45),step(.225,abs(op.x)));em+=vec3(.25)*uL.y*step(op.z,0.);}',
 'else if(m==11.){al=vec3(.85);rg=.1;mt=0.;cc=0.;em+=op.z>0.?vec3(1.3,1.35,1.5)*(.6+uL.x*2.):vec3(1.)*uL.w*4.;}else if(m==12.){al=vec3(.7);rg=.1;mt=.5;cc=0.;em+=vec3(1.,.9,.6)*uL.x*1.5;}',
 'float dirt=smoothstep(.55,.15,op.y)*.35+.12*smoothstep(.5,.9,texture2D(tNz,op.zy*.7).g);dirt*=uDt;al=mix(al,vec3(.16,.13,.10),dirt*(m==4.||m==5.||m==11.?.2:.7));rg=mix(rg,.8,dirt);cc*=1.-dirt;',
 'float ao=vM.y;ao=.08+.92*ao;'].join('\n');
X.carMat=function(o){
  o=o||{};var hi=o.hi,m=new (hi?THREE.MeshPhysicalMaterial:THREE.MeshStandardMaterial)({color:0xffffff,roughness:.4,metalness:.3,envMapIntensity:1});if(hi){m.clearcoat=1;m.clearcoatRoughness=.03;}
  var u=o.u||{uC1:{value:new THREE.Color(o.c1===undefined?0xaa1111:o.c1).convertSRGBToLinear()},uC2:{value:new THREE.Color(o.c2===undefined?0xffffff:o.c2).convertSRGBToLinear()},uL:{value:new THREE.Vector4(0,0,0,0)},uI:{value:new THREE.Vector2(0,0)},uLv:{value:o.lv||0},uMet:{value:o.met===undefined?.35:o.met},uDt:{value:o.dt===undefined?.5:o.dt},uPl:{value:.5}};
  m.userData.u=u;
  patch(m,'car'+(hi?1:0)+(o.glass?1:0)+(o.inst?1:0),function(s){for(var k in u)s.uniforms[k]=u[k];
    rep(s,'vertexShader','#include <uv_pars_vertex>','attribute vec2 aM;varying vec2 vM;varying vec3 vOP;varying vec3 vON;'+(o.inst?'attribute vec3 iC;varying vec3 vIC;':''));rep(s,'vertexShader','#include <uv_vertex>','vM=aM;vOP=position;vON=normal;'+(o.inst?'vIC=iC;':''));
    s.fragmentShader='uniform vec3 uC1,uC2;uniform vec4 uL;uniform vec2 uI;uniform float uLv,uMet,uDt,uPl;varying vec2 vM;varying vec3 vOP;varying vec3 vON;'+(o.inst?'varying vec3 vIC;':'')+s.fragmentShader;
    var F=CARF;if(o.inst)F=F.replace('vec3 cb=uC1','vec3 cb=vIC');
    rep(s,'fragmentShader','#include <color_fragment>','vec3 em=vec3(0.);'+F+'diffuseColor.rgb=al*mix(.55,1.,ao);');
    rep(s,'fragmentShader','#include <roughnessmap_fragment>','float roughnessFactor=mix(rg,rg*.6,uWet*.5);');rep(s,'fragmentShader','#include <metalnessmap_fragment>','float metalnessFactor=mt;');
    rep(s,'fragmentShader','#include <emissivemap_fragment>','totalEmissiveRadiance=em;');
    rep(s,'fragmentShader','#include <lights_physical_fragment>','#include <lights_physical_fragment>\n'+(hi?'material.clearcoat*=cc;':'')+'if(m==1.)material.specularColor=vec3(.10,.115,.12);');
    rep(s,'fragmentShader','#include <aomap_fragment>','reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;'+(hi?'clearcoatSpecular*=ao;':''));
    if(hi&&s.fragmentShader.indexOf('clearcoatSpecular*=ao')>=0&&!/vec3 clearcoatSpecular/.test(s.fragmentShader))s.fragmentShader=s.fragmentShader.replace('clearcoatSpecular*=ao;','reflectedLight.directSpecular*=mix(.4,1.,ao);');
  });
  if(o.glass){m.transparent=true;m.opacity=.72;}
  return m;};
var wmat={};
X.wheelMat=function(c){c=c===undefined?0xb8bcc4:c;if(wmat[c])return wmat[c];var m=new THREE.MeshStandardMaterial({color:0xffffff});var u={uC1:{value:new THREE.Color(c).convertSRGBToLinear()}};
  patch(m,'wheel',function(s){s.uniforms.uC1=u.uC1;rep(s,'vertexShader','#include <uv_pars_vertex>','attribute vec2 aM;varying vec2 vM;varying vec3 vOP;');rep(s,'vertexShader','#include <uv_vertex>','vM=aM;vOP=position;');
    s.fragmentShader='uniform vec3 uC1;varying vec2 vM;varying vec3 vOP;'+s.fragmentShader;
    rep(s,'fragmentShader','#include <color_fragment>','float m=floor(vM.x+.5),rg=.24,mt=.95;vec3 al=uC1;float r=length(vOP.yz);if(m==2.){al=vec3(.017);rg=.88;mt=0.;float a=atan(vOP.y,vOP.z);if(r>.97)al*=.6+.6*step(.4,fract(a*22.+vOP.x*3.));if(r>.80&&r<.88)al+=.02*step(.55,fract(a*9.));}else if(m==7.){al=vec3(.03);rg=.6;mt=.5;}else if(m==8.){al=vec3(.38,.36,.34);rg=.32;mt=1.;}diffuseColor.rgb=al*(.35+.65*vM.y);');
    rep(s,'fragmentShader','#include <roughnessmap_fragment>','float roughnessFactor=rg;');rep(s,'fragmentShader','#include <metalnessmap_fragment>','float metalnessFactor=mt;');
    rep(s,'fragmentShader','#include <aomap_fragment>','reflectedLight.indirectDiffuse*=vM.y;reflectedLight.indirectSpecular*=vM.y;');});
  wmat[c]=m;return m;};
var CARS={ // modelo, jante, cor da jante, pintura2, livrete, extras
 0:{b:'hatch',w:1,rc:0xaab0b8},1:{b:'gt',w:0,rc:0x9aa2ac},2:{b:'muscle',w:2,rc:0x888c92,c2:0x0c0c0e,lv:1},3:{b:'super',w:0,rc:0x2a2c30,wing:1},4:{b:'hatch',w:1,rc:0xe8e6e0,c2:0xf2f2ee,lv:2,wing:2,dt:.9},
 5:{b:'sedan',w:1,rc:0xb8bcc4,met:.5},6:{b:'pickup',w:2,rc:0x8a8e94,dt:.9},7:{b:'gt',w:2,rc:0x1a1a1e,c2:0x18e0ff,lv:5,wing:1,neon:1},8:{b:'sedan',w:1,rc:0x3a3d42,c1:0xf0f2f4,c2:0x0b2f8a,lv:3,bar:1},9:{b:'super',w:0,rc:0xd8a72c,lv:6,wing:1},10:{b:'bus',w:3,rc:0xb0b4b8,c2:0xf4f4f0,lv:7},
 suv:{b:'suv',w:1,rc:0x9aa0a8},van:{b:'van',w:3,rc:0x9a9ea4,met:.05},taxi:{b:'sedan',w:3,rc:0x9a9ea4,c1:0x0e0f10,c2:0x2f8f62,lv:4,taxi:1},pol:{b:'suv',w:1,rc:0x3a3d42,c1:0xf0f2f4,c2:0x0b2f8a,lv:3,bar:1},race:{b:'gt',w:0,rc:0x202226,c2:0xffffff,lv:2,wing:1},race2:{b:'muscle',w:2,rc:0x202226,c2:0xffffff,lv:2,wing:1},race3:{b:'super',w:0,rc:0x202226,c2:0xffffff,lv:2,wing:1}};
X.CARS=CARS;
var dkM=new THREE.MeshStandardMaterial({color:0x111214,roughness:.45,metalness:.2});
function box(w,h,d,m,x,y,z){var q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.castShadow=true;return q;}
var glowT=null;function glowTex(){if(glowT)return glowT;var c=document.createElement('canvas');c.width=c.height=64;var x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.42)');g.addColorStop(.6,'rgba(255,255,255,.09)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);glowT=new THREE.CanvasTexture(c);return glowT;}
X.glowTex=glowTex;
var shT=null;function shadowTex(){if(shT)return shT;var c=document.createElement('canvas');c.width=64;c.height=128;var x=c.getContext('2d');x.filter='blur(7px)';x.fillStyle='rgba(0,0,0,.95)';x.fillRect(14,14,36,100);if(x.filter===undefined||x.filter==='none'){var g=x.createRadialGradient(32,64,4,32,64,60);g.addColorStop(0,'rgba(0,0,0,.8)');g.addColorStop(1,'rgba(0,0,0,0)');x.clearRect(0,0,64,128);x.fillStyle=g;x.fillRect(0,0,64,128);}shT=new THREE.CanvasTexture(c);return shT;}
var shM=null,qG=new THREE.PlaneGeometry(1,1);qG.rotateX(-Math.PI/2);X.quad=qG;
// devolve {g,wheels,signals,u}
X.car=function(col,type,o){
  o=o||{};var D=CARS[type]||CARS[1],mi=MI[D.b][10]||[.33,1.3,-1.3,.9],g=new THREE.Group(),hi=o.lod!=='lo';
  var c1=D.c1!==undefined?D.c1:col,mo={c1:c1,c2:o.c2!==undefined?o.c2:D.c2,lv:D.lv,met:D.met,dt:o.dt!==undefined?o.dt:D.dt};
  var ml=X.carMat(mo),u=ml.userData.u;u.uPl.value=.5;
  var L=new THREE.LOD();
  if(hi){var mh=X.carMat({hi:1,u:u}),mg=X.carMat({hi:0,u:u,glass:1});var h=new THREE.Mesh(X.carGeo(D.b),[mh,mg]);h.castShadow=true;h.receiveShadow=true;L.addLevel(h,0);}
  var l=new THREE.Mesh(X.carGeo(D.b,1),ml);l.castShadow=true;l.receiveShadow=true;L.addLevel(l,hi?(o.far||38):0);g.add(L);
  var W=[],r=mi[0],wm=mi[3],wM=X.wheelMat(o.rim!==undefined?o.rim:D.rc),ax=D.b==='bus'?[mi[1],mi[2]]:[mi[1],mi[2]];
  ax.forEach(function(z){[1,-1].forEach(function(sx){var wg=new THREE.Group(),wl=new THREE.LOD();
    [0,1].forEach(function(k){if(!hi&&!k)return;var w=new THREE.Mesh(X.wheelGeo(o.rimS!==undefined?o.rimS:D.w,k===1),wM);w.scale.set(r*(D.b==='bus'?.8:.95),r,r);w.castShadow=k===0;if(sx<0)w.rotation.y=Math.PI;wl.addLevel(w,k&&hi?(o.far||38):0);});
    wg.add(wl);wg.position.set(sx*(wm-.135),r,z);g.add(wg);W.push(wg);});});
  W.r=r;
  if(!shM)shM=new THREE.MeshBasicMaterial({map:shadowTex(),transparent:true,depthWrite:false,opacity:.8,polygonOffset:true,polygonOffsetFactor:-14,polygonOffsetUnits:-40});
  var bb=X.carGeo(D.b,1).boundingBox,sh=new THREE.Mesh(qG,shM);sh.scale.set((bb.max.x-bb.min.x)*1.55,1,(bb.max.z-bb.min.z)*1.25);sh.position.y=.03;sh.renderOrder=2;g.add(sh);
  if(D.wing){var y={gt:1.18,hatch:1.60,'super':1.20,muscle:1.24}[D.b]||1.2,z=bb.min.z+(D.b==='hatch'?.42:.22),wy=bb.min.y,pm=ml;var wm2=new THREE.MeshStandardMaterial({color:D.lv===6?0x141414:0x16171a,roughness:.35,metalness:.3});
    var wi=box(1.56,.035,.30,wm2,0,y,z);wi.rotation.x=.14;g.add(wi);[-.76,.76].forEach(function(x){g.add(box(.02,.16,.34,wm2,x,y-.01,z));});[-.42,.42].forEach(function(x){var p=box(.03,.26,.12,wm2,x,y-.13,z+.03);p.rotation.x=-.2;g.add(p);});}
  var R={g:g,wheels:W,signals:[],u:u,type:type,D:D,len:bb.max.z-bb.min.z,wid:wm*2};
  if(D.bar){var ty=D.b==='suv'?1.80:1.53,bz=D.b==='suv'?-.2:-.25;g.add(box(1.16,.05,.30,dkM,0,ty-.02,bz));
    var lr=new THREE.MeshStandardMaterial({color:0x3a0508,emissive:0xff0000,emissiveIntensity:3.2,roughness:.2}),lb=new THREE.MeshStandardMaterial({color:0x05083a,emissive:0x0000ff,emissiveIntensity:4.5,roughness:.2});
    R.lR=box(.52,.10,.26,lr,.31,ty+.05,bz);R.lB=box(.52,.10,.26,lb,-.31,ty+.05,bz);g.add(R.lR,R.lB);}
  if(D.taxi){var tm=new THREE.MeshStandardMaterial({color:0xfff6d8,emissive:0xffe9a0,emissiveIntensity:.8,roughness:.4});g.add(box(.42,.13,.16,tm,0,1.56,-.1));}
  if(D.neon){var nm=new THREE.MeshBasicMaterial({map:glowTex(),color:0xd020ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.95});var n=new THREE.Mesh(qG,nm);n.scale.set(3.6,1,6.2);n.position.y=.06;n.renderOrder=3;g.add(n);R.neon=n;}
  Object.defineProperty(g.userData,'car',{value:R,enumerable:false,writable:true,configurable:true});Object.defineProperty(g,'clone',{value:function(){return X.ghost(R);},enumerable:false});return R;};
X.setLights=function(R,head,tail,brake,rev,il,ir){var u=R.u;u.uL.value.set(head,tail,brake,rev);u.uI.value.set(il||0,ir||0);};
// ═══ PESSOAS ═══ (animadas na placa gráfica)
var PV=['mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}',
 'void pose(inout vec3 p,inout vec3 n,float b,float w,vec4 a,vec4 l,vec3 e){', // a: braçoE,braçoD,antE,antD ; l: coxaE,coxaD,canelaE,canelaD ; e: tronco, cabeça, abrir braços
 'vec3 J;mat3 R;float L=step(p.x,0.);',
 'if(b>8.5){J=vec3(0.,1.5,0.);R=rx(e.y*w);p=R*(p-J)+J;n=R*n;}',
 'else if(b>6.5||(b>4.5)){float hp=(b<5.5||(b>6.5&&b<7.5))?l.x:l.y;float kn=(b>7.5)?l.w:l.z;if(b>6.5){J=vec3(p.x,.50,.0);R=rx(kn*w);p=R*(p-J)+J;n=R*n;w=1.;}J=vec3(p.x,.93,0.);R=rx(hp*w);p=R*(p-J)+J;n=R*n;}',
 'else if(b>.5){float sh=(b<1.5||(b>2.5&&b<3.5))?a.x:a.y;float el=b>3.5?a.w:a.z;float sx=b<1.5||(b>2.5&&b<3.5)?1.:-1.;if(b>2.5){J=vec3(p.x,1.15,-.015);R=rx(el*w);p=R*(p-J)+J;n=R*n;w=1.;}J=vec3(sx*.19,1.42,-.01);float an=(-.13+e.z)*sx*w;float c=cos(an),s=sin(an);p-=J;p.xy=vec2(c*p.x-s*p.y,s*p.x+c*p.y);n.xy=vec2(c*n.x-s*n.y,s*n.x+c*n.y);R=rx(sh*w);p=R*p+J;n=R*n;}',
 'if(b<4.5||b>8.5){J=vec3(0.,.95,0.);R=rx(e.x*smoothstep(.95,1.2,p.y+.3));p=R*(p-J)+J;n=R*n;}}'].join('\n');
var PF='float m=floor(vM.x+.5);vec3 al=cSh;float rg=.85;if(m==1.)al=cPa;else if(m==2.){al=cSk;rg=.55;}else if(m==3.){al=cHa;rg=.6;}else if(m==4.){al=cSo;rg=.5;}else if(m==5.){al=vec3(.72);rg=.15;}else if(m==6.){al=vec3(.015,.01,.008);rg=.08;}else if(m==7.){al=cSk*vec3(.75,.42,.40);rg=.4;}diffuseColor.rgb=al*(.45+.55*vM.y);';
function pmat(inst){var m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.8,metalness:0});
  var u={uA:{value:new THREE.Vector4()},uG:{value:new THREE.Vector4()},uE:{value:new THREE.Vector3()},cSh:{value:new THREE.Color()},cPa:{value:new THREE.Color()},cSk:{value:new THREE.Color()},cHa:{value:new THREE.Color()},cSo:{value:new THREE.Color()}};m.userData.u=u;
  patch(m,'per'+(inst?1:0),function(s){if(!inst)for(var k in u)s.uniforms[k]=u[k];
    var dec='attribute vec2 aM,aW;varying vec2 vM;'+PV+(inst?'attribute vec3 iSh,iPa,iSk,iHa;attribute vec4 iAn;varying vec3 cSh,cPa,cSk,cHa,cSo;':'uniform vec4 uA,uG;uniform vec3 uE;');
    rep(s,'vertexShader','#include <uv_pars_vertex>',dec);
    // iAn: fase, amplitude, corrida, pose(0 andar,1 telefone,2 acenar/pânico)
    rep(s,'vertexShader','#include <beginnormal_vertex>',(inst?'cSh=iSh;cPa=iPa;cSk=iSk;cHa=iHa;cSo=iPa*.4;float ph=iAn.x,am=iAn.y;float s1=sin(ph),s2=-s1;vec4 uG=vec4(-s1*am*.62,-s2*am*.62,max(0.,cos(ph))*am*1.05+.04,max(0.,-cos(ph))*am*1.05+.04);vec4 uA=vec4(s1*am*.55,s2*am*.55,-.15-am*.3-iAn.z*.9,-.15-am*.3-iAn.z*.9);if(iAn.w>1.5){uA=vec4(-2.7+.3*sin(ph*2.),-2.7-.3*sin(ph*2.),-.4,-.4);}else if(iAn.w>.5){uA.y=-.75;uA.w=-1.9;}vec3 uE=vec3(iAn.z*.22+.02,iAn.w>.5&&iAn.w<1.5?.25:0.,0.);':'')+
      'vM=aM;vec3 pp=position,objectNormal=normal;pose(pp,objectNormal,aW.x,aW.y,uA,uG,uE);'+(inst?'pp.y-=am*.028*(1.-cos(ph*2.))*.5;':''));
    rep(s,'vertexShader','#include <begin_vertex>','vec3 transformed=pp;');
    s.fragmentShader='varying vec2 vM;'+(inst?'varying vec3 cSh,cPa,cSk,cHa,cSo;':'uniform vec3 cSh,cPa,cSk,cHa,cSo;')+s.fragmentShader;
    rep(s,'fragmentShader','#include <color_fragment>',PF);rep(s,'fragmentShader','#include <roughnessmap_fragment>','float roughnessFactor=rg;');
    rep(s,'fragmentShader','#include <aomap_fragment>','reflectedLight.indirectDiffuse*=vM.y;reflectedLight.indirectSpecular*=vM.y*.6;');});
  return m;}
var PG={};X.personGeo=function(k,lo){var n='p'+k+(lo?'_':'');if(!PG[n])PG[n]=simple(rawMesh(n));return PG[n];};
X.personMatI=function(){return pmat(1);};
// profundidade (sombra) com a mesma pose
X.person=function(k,c){var m=pmat(0),u=m.userData.u;var me=new THREE.Mesh(X.personGeo(k||0),m);me.castShadow=true;me.receiveShadow=true;me.frustumCulled=false;
  var dm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});dm.onBeforeCompile=function(s){s.uniforms.uA=u.uA;s.uniforms.uG=u.uG;s.uniforms.uE=u.uE;s.vertexShader='attribute vec2 aW;uniform vec4 uA,uG;uniform vec3 uE;'+PV+'\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position,_n=normal;pose(transformed,_n,aW.x,aW.y,uA,uG,uE);');};dm.customProgramCacheKey=function(){return 'crxpd';};me.customDepthMaterial=dm;
  me.userData.u=u;me.col=function(o){for(var q in o)u[q].value.set(o[q]).convertSRGBToLinear();};if(c)me.col(c);
  me.walk=function(ph,am,run){var s=Math.sin(ph),co=Math.cos(ph);u.uG.value.set(-s*am*.62,s*am*.62,Math.max(0,co)*am*1.05+.04,Math.max(0,-co)*am*1.05+.04);u.uA.value.set(s*am*.55,-s*am*.55,-.15-am*.3-(run||0)*.9,-.15-am*.3-(run||0)*.9);u.uE.value.set((run||0)*.2+.02,0,0);};me.walk(0,0,0);
  return me;};
return X;})();
