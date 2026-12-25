// ═══════════ painel, mapa, câmaras, eventos, rádio e sons ═══════════
(function(X){
"use strict";
var D=document,$=function(i){return D.getElementById(i);},touch=matchMedia('(pointer:coarse)').matches;
var F='"Segoe UI","Helvetica Neue",Roboto,Arial,sans-serif',ACC='#ffb629',LS='crx_prog',P={ev:{},rad:{},est:[],cam:0};
try{var q=JSON.parse(localStorage.getItem(LS)||'null');if(q)for(var k in q)P[k]=q[k];}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(P));}catch(e){}}X.prog=P;
// ── estilo ──
var css=D.createElement('style');css.textContent=[
'body,#hud,#modal,.btn,.close-btn{font-family:'+F+'!important}',
'#dash{height:190px!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important}#dash::before{display:none}#dash>*{display:none!important}#dash>#crxsp{display:block!important;position:absolute;right:14px;bottom:10px;width:250px;height:190px}',
'#nitro-wrap,#fuel-wrap{display:none!important}',
'#map{width:178px!important;height:178px!important;border-radius:50%!important;border:3px solid rgba(12,15,19,.85)!important;box-shadow:0 4px 18px rgba(0,0,0,.45)!important;background:#23272b}',
'#money-hud{left:16px!important;right:auto!important;top:14px!important;transform:none!important;background:rgba(14,17,21,.72)!important;border:0!important;box-shadow:none!important;border-radius:10px!important;padding:8px 14px!important;text-align:left!important}',
'#money-val{font-size:22px!important;font-weight:800!important;text-shadow:none!important;font-variant-numeric:tabular-nums}#money-label{display:none}',
'#city-ind{top:62px!important;left:16px!important;transform:none!important;color:#fff!important;font-size:13px!important;letter-spacing:.04em!important;font-weight:700;text-shadow:0 1px 4px rgba(0,0,0,.8)}',
'#ctrl,#pilot-ctrl{top:96px!important;left:16px!important;color:#e9edf0!important;font-size:12.5px!important;line-height:1.75!important;letter-spacing:0!important;background:rgba(14,17,21,.72)!important;border:0!important;border-radius:10px!important;padding:10px 14px!important}#ctrl span,#pilot-ctrl span{color:'+ACC+'!important;font-weight:800;display:inline-block;min-width:58px}',
'#weather-ind{top:198px!important;right:14px!important;width:178px;text-align:center!important;background:none!important;color:#fff!important;font:700 13px '+F+'!important;letter-spacing:0!important;text-shadow:0 1px 4px rgba(0,0,0,.85)}',
'#msg{top:23%!important;width:auto;max-width:min(560px,82vw);color:#fff!important;font-size:19px!important;font-weight:700!important;letter-spacing:.01em!important;line-height:1.4!important;text-shadow:none!important;background:rgba(14,17,21,.8);padding:12px 22px;border-radius:12px}',
'#inv-hud{top:232px!important;right:14px!important;gap:6px!important}.inv-slot{display:none;font-size:12px!important;letter-spacing:0!important;border:0!important;border-radius:8px!important;padding:6px 12px!important;background:rgba(14,17,21,.72)!important}.inv-slot.has-item,.inv-slot.active-item{display:block;color:#fff!important;box-shadow:none!important}.inv-slot.active-item{background:'+ACC+'!important;color:#15181c!important}',
'#speed-sign{bottom:214px!important;left:auto!important;right:262px!important;width:50px!important;height:50px!important;border-width:6px!important;bottom:134px!important}#speed-sign .sv{font:800 17px '+F+'}#speed-sign .sl{display:none}',
'#walk-ind{bottom:22px!important;right:22px!important;color:#fff!important;font-size:14px!important;font-weight:700;letter-spacing:0!important;background:rgba(14,17,21,.72);padding:8px 14px;border-radius:10px}',
'#race-hud,#police-hud,#stadium-score-hud{background:rgba(14,17,21,.82)!important;border:0!important;border-radius:12px!important;box-shadow:none!important;font-family:'+F+'!important}#race-hud{top:14px!important}#police-hud{top:14px!important;right:210px!important;border-left:5px solid #ff4a35!important}#police-hud .pl{color:#ff8d7d!important;font-size:12px!important;letter-spacing:0!important;font-weight:800}#police-hud .pv{color:#ff5a45!important;text-shadow:none!important}.rt{font-size:26px!important;color:#fff!important;letter-spacing:0!important;font-variant-numeric:tabular-nums}.rl,#race-pos,#race-prizes{font-size:12px!important;letter-spacing:0!important;color:#ffd58a!important}#stadium-score-hud{right:210px!important}#stadium-score-text{letter-spacing:.02em!important}',
'#modal{background:#15191e!important;border:0!important;border-radius:14px!important;width:auto!important;min-width:330px;max-width:380px;zoom:1.3;box-shadow:0 18px 60px rgba(0,0,0,.6)!important;padding:18px!important;max-height:64vh!important}#modal h2{color:#fff!important;font-size:15px!important;letter-spacing:.02em!important;font-weight:800;text-align:left!important}.card{background:#1f252c!important;border:0!important;border-radius:9px!important}.card:hover{background:#28303a!important}.card.owned{box-shadow:inset 4px 0 0 '+ACC+'!important}.card-name{letter-spacing:.01em!important;font-size:12.5px!important;color:#fff!important}.card-sub{color:#a9b4bf!important;font-size:10.5px!important;letter-spacing:0!important;line-height:1.45}.card-price{color:#7fe08a!important;text-shadow:none!important}.btn{font-size:10.5px!important;letter-spacing:0!important;font-weight:700;border-radius:7px!important;padding:6px 12px!important;border:0!important;background:#2e3945!important;color:#fff!important}.btn-green{background:#2b7a44!important}.btn-blue{background:#2c5f9e!important}.btn-amber{background:#a86a12!important}.btn:hover{filter:brightness(1.2)}.close-btn{color:#c6d0d9!important;font-size:11px!important;letter-spacing:0!important;border:0!important;background:#232a32;border-radius:8px!important}',
'#phone-overlay{zoom:1.2}',
'#crxev{position:absolute;top:14px;left:50%;transform:translateX(-50%);display:none;background:rgba(14,17,21,.82);color:#fff;border-radius:12px;padding:9px 20px;text-align:center;font-family:'+F+';min-width:240px}#crxev b{display:block;font-size:13px;color:#ffd58a;font-weight:700}#crxev i{font-style:normal;font-size:28px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1.15;display:block}#crxev s{text-decoration:none;font-size:13px;color:#d3dbe2}',
'#crxst{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);color:#fff;text-align:center;font-family:'+F+';opacity:0;transition:opacity .35s;text-shadow:0 2px 8px rgba(0,0,0,.8)}#crxst b{display:block;font-size:30px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1}#crxst span{font-size:14px;font-weight:700;color:'+ACC+'}',
'#crxbig{position:fixed;inset:0;z-index:400;display:none;background:#12161a;pointer-events:all;font-family:'+F+';color:#fff}#crxbig canvas{width:100%;height:100%;display:block;touch-action:none;cursor:crosshair}#crxbig .leg{position:absolute;left:18px;bottom:18px;background:rgba(14,17,21,.86);border-radius:12px;padding:12px 16px;font-size:13px;line-height:1.8}#crxbig .leg i{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:8px}#crxbig .tit{position:absolute;left:18px;top:14px;font-size:22px;font-weight:800;text-shadow:0 2px 8px #000}#crxbig .tit small{display:block;font-size:13px;font-weight:600;color:#c6d0d9}#crxbig button,#crxbt button{font:700 14px '+F+';color:#fff;background:#2e3945;border:0;border-radius:9px;padding:10px 16px;cursor:pointer}#crxbig button{position:absolute;right:18px;top:16px}#crxbig button.z{top:auto;bottom:18px;width:46px;height:46px;font-size:22px;padding:0}',
'body.crxbg #c30ow,body.crxbg #c30owT{display:none!important}','#crxbt{position:absolute;top:208px;right:14px;display:none;gap:6px;pointer-events:all}#crxbt button{padding:9px 11px;background:rgba(14,17,21,.72);font-size:15px}',
'@media (pointer:coarse){#crxbt{display:flex;top:120px;right:auto;left:16px}#map{width:128px!important;height:128px!important}#weather-ind{top:146px!important;width:128px}#dash>#crxsp{right:auto;left:50%;transform:translateX(-50%) scale(.72);transform-origin:50% 100%;bottom:4px}#inv-hud{top:176px!important;right:72px!important}#police-hud,#stadium-score-hud{right:156px!important}#speed-sign{right:150px!important;bottom:auto!important;top:84px!important;width:42px!important;height:42px!important;border-width:5px!important}#speed-sign .sv{font-size:14px}#crxst{bottom:150px}#modal,#phone-overlay{zoom:1.05}#walk-ind{bottom:auto!important;top:150px!important;right:auto!important;left:50%;transform:translateX(-50%);font-size:12px!important}}',
'@media (max-height:500px){#dash>#crxsp{transform:translateX(-50%) scale(.52)}#map{width:104px!important;height:104px!important}#weather-ind{display:none!important}#crxbt{top:92px}#modal,#phone-overlay{zoom:.8}html body #speed-sign{left:auto!important;right:126px!important;top:12px!important}}'
].join('\n');D.head.appendChild(css);
function el(t,id,h,par){var e=D.createElement(t);e.id=id;if(h)e.innerHTML=h;(par||$('hud')).appendChild(e);return e;}
var sp=el('canvas','crxsp','',$('dash'));sp.width=500;sp.height=380;var ev=el('div','crxev','<b></b><i></i><s></s>'),sty=el('div','crxst','<b></b><span></span>');
var mp=$('map');mp.width=mp.height=356;
var bt=el('div','crxbt','<button data-k="cam">📷</button><button data-k="map">🗺️</button><button data-k="rad">📻</button>');
bt.addEventListener('pointerdown',function(e){var b=e.target.closest('button');if(!b)return;e.preventDefault();e.stopPropagation();({cam:nextCam,map:toggleBig,rad:nextRadio})[b.dataset.k]();});
var cc=$('ctrl');if(cc)cc.innerHTML='<span>W S</span>Acelerar e travar<br><span>A D</span>Virar<br><span>Espaço</span>Nitro<br><span>F</span>Sair ou entrar no carro<br><span>E</span>Interagir<br><span>V</span>Mudar de câmara<br><span>O</span>Mapa grande e GPS<br><span>R</span>Rádio<br><span>Z X C</span>Piscas<br><span>N</span>Buzina<br><span>M P</span>Menu e telemóvel<br><span>G T H</span>Spray, taser e pistola<br><span>B</span>Reboque';
// ── velocímetro ──
var g=sp.getContext('2d'),H={sp:0,rpm:0,max:200};X.hud=H;
X.gauge=function(id,v,m){if(id==='gaugeSpd'){H.sp=v;H.max=m;}else H.rpm=v/m;};
var hs=0,hr=0;
X.dash=function(){if(onFoot&&!inTrain){if(sp.style.visibility!=='hidden')sp.style.visibility='hidden';return;}if(sp.style.visibility==='hidden')sp.style.visibility='';
  var v=parseFloat($('kmhNum').textContent)||0;hs+=(v-hs)*.35;hr+=(H.rpm-hr)*.4;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,500,380);g.translate(300,196);var a0=Math.PI*.75,sw=Math.PI*1.5,R=168,i,a;
  var bg=g.createRadialGradient(0,0,30,0,0,180);bg.addColorStop(0,'rgba(12,15,19,.86)');bg.addColorStop(.86,'rgba(12,15,19,.72)');bg.addColorStop(1,'rgba(12,15,19,0)');g.fillStyle=bg;g.beginPath();g.arc(0,0,180,0,7);g.fill();
  g.lineCap='butt';g.lineWidth=12;g.strokeStyle='rgba(255,255,255,.13)';g.beginPath();g.arc(0,0,R-8,a0,a0+sw);g.stroke();var t=Math.min(1,hs/H.max);g.strokeStyle=ACC;g.beginPath();g.arc(0,0,R-8,a0,a0+sw*t);g.stroke();
  var st=H.max>420?50:H.max>240?40:20,n=Math.floor(H.max/st);g.textAlign='center';g.textBaseline='middle';g.font='700 19px '+F;for(i=0;i<=n*2;i++){a=a0+sw*(i*st/2/H.max);if(a>a0+sw+.01)break;var c=Math.cos(a),s=Math.sin(a),big=i%2===0;g.strokeStyle=big?'#fff':'rgba(255,255,255,.45)';g.lineWidth=big?4:2;g.beginPath();g.moveTo(c*(R-18),s*(R-18));g.lineTo(c*(R-(big?34:27)),s*(R-(big?34:27)));g.stroke();if(big){g.fillStyle='rgba(255,255,255,.86)';g.fillText(i*st/2,c*(R-54),s*(R-54));}}
  // rotações: arco interior fino
  g.lineWidth=5;g.strokeStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(0,0,84,a0,a0+sw);g.stroke();g.strokeStyle=hr>.88?'#ff4a35':'#e8edf1';g.beginPath();g.arc(0,0,84,a0,a0+sw*Math.min(1,hr));g.stroke();
  a=a0+sw*t;g.save();g.rotate(a);g.fillStyle='#ff4a35';g.beginPath();g.moveTo(90,-4);g.lineTo(R-6,-1.5);g.lineTo(R-6,1.5);g.lineTo(90,4);g.fill();g.restore();
  g.fillStyle='#fff';g.font='800 68px '+F;g.fillText(Math.round(v),0,-8);g.font='600 18px '+F;g.fillStyle='rgba(255,255,255,.7)';g.fillText('km/h',0,36);g.font='800 34px '+F;g.fillStyle=ACC;g.fillText($('gear-display').textContent,0,74);
  // combustível e nitro à esquerda
  [[fuel,fuel<20?'#ff4a35':'#f0f3f5','⛽',-262],[nitro,'#39c3ff','N₂O',-218]].forEach(function(b){var h=214,y=-104;g.fillStyle='rgba(12,15,19,.72)';rr(b[3]-13,y-10,26,h+58,13);g.fillStyle='rgba(255,255,255,.14)';rr(b[3]-5,y,10,h,5);var f=Math.max(0,Math.min(1,b[0]/100))*h;g.fillStyle=b[1];if(f>3)rr(b[3]-5,y+h-f,10,f,5);g.font=b[2].length>2?'800 11px '+F:'17px '+F;g.fillStyle='#fff';g.fillText(b[2],b[3],y+h+24);});};
function rr(x,y,w,h,r){r=Math.min(r,h/2,w/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.fill();}
// ── navegação pelas ruas (GPS) ──
var GPS=null,rt=[],rtT=0;
function near(x,z){var b=null,bd=1e9;X.SEG.forEach(function(s){var c=s.r.c,o=s.r.ax==='z'?z:x,p=s.r.ax==='z'?x:z,u=Math.max(s.a,Math.min(s.b,o)),d=Math.hypot(p-c,o-u);if(d<bd){bd=d;b={s:s,u:u,x:s.r.ax==='z'?c:u,z:s.r.ax==='z'?u:c,d:d};}});return b;}X.nearRoad=near;
X.snap=function(x,z){var b=null,bd=1e9;X.NODES.forEach(function(n){var d=(n.x-x)*(n.x-x)+(n.z-z)*(n.z-z);if(d<bd){bd=d;b=n;}});return [b.x,b.z];};
function pend(s,k){var u=k?s.b:s.a;return s.r.ax==='z'?[s.r.c,u]:[u,s.r.c];}
X.route=function(x0,z0,x1,z1){var A=near(x0,z0),B=near(x1,z1);if(!A||!B)return [];if(A.s===B.s)return [[x0,z0],[A.x,A.z],[B.x,B.z],[x1,z1]];
  var dist={},prev={},Q=[],key=function(s,k){return s.i*2+k;},done={};function push(s,k,d,p){var q=key(s,k);if(dist[q]===undefined||d<dist[q]-.01){dist[q]=d;prev[q]=p;Q.push([d,s,k]);}}
  push(A.s,0,A.u-A.s.a,null);push(A.s,1,A.s.b-A.u,null);var it=0,end=null;
  while(Q.length&&it++<4000){var m=0;for(var i=1;i<Q.length;i++)if(Q[i][0]<Q[m][0])m=i;var c=Q[m];Q[m]=Q[Q.length-1];Q.pop();var kk=key(c[1],c[2]);if(done[kk])continue;done[kk]=1;if(c[1]===B.s){end=[c[1],c[2]];break;}
    // atravessa o cruzamento nesta ponta
    var s=c[1],n=s.e[c[2]],j=s['j'+c[2]],L=[];if(n)n.arm.forEach(function(a){if(a[0]!==s)L.push([a[0],a[1],12]);});if(j)L.push([j,c[2]?0:1,1]);L.forEach(function(a){var len=a[0].b-a[0].a;if(a[0]===B.s){push(a[0],a[1],c[0]+a[2]+Math.abs(B.u-(a[1]?a[0].b:a[0].a)),[s,c[2]]);}else push(a[0],a[1]?0:1,c[0]+a[2]+len,[s,c[2]]);});}
  if(!end)return [];var o=[[x1,z1],[B.x,B.z]],p=end,g=0;while(p&&g++<400){o.push(pend(p[0],p[1]));p=prev[key(p[0],p[1])];}o.push([A.x,A.z],[x0,z0]);return o.reverse();};
X.goTo=function(x,z){GPS=x===null?null:[x,z];rt=[];rtT=0;};
function gps(p){if(run&&run.cp)var t=run.cp[run.i];else t=GPS;if(!t){rt=[];return;}if(Math.hypot(p.x-t[0],p.z-t[1])<18&&!run){GPS=null;rt=[];showMsg('📍 Chegaste ao destino',1800);return;}if(--rtT<=0){rtT=8;rt=X.route(p.x,p.z,t[0],t[1]);}}
// ── mapa ──
var POI=[];
function pois(){POI=[];cafeList.forEach(function(c){POI.push([c.x,c.z,'☕','#8a5a33','Café']);});superList.forEach(function(c){POI.push([c.x,c.z,'🛒','#2f7a4a','Supermercado']);});gasolineiraList.forEach(function(c){POI.push([c.x,c.z,'⛽','#b3361e','Bomba']);});
  POI.push([houseX,houseZ,'🏠','#3a6ea5','Casa'],[stationX,stationZ,'🚓','#1d3f8a','Esquadra'],[mX,mZ,'🚗','#5a4a8a','Stand'],[apAX,apAZ,'✈️','#0c3a63','Aeroporto A'],[apCX,apCZ,'✈️','#0c3a63','Aeroporto C'],[apDX,apDZ,'✈️','#0c3a63','Aeroporto D'],[apEX,apEZ,'✈️','#0c3a63','Aeroporto E'],[TRX,TRZ+22,'🚂','#33584a','Comboio'],[-300,100,'⚽','#b81a1a','Estádio'],[tCX,tCZ,'🏁','#3a3f45','Autódromo'],[530,-60,'⚓','#0c3a63','Porto']);}
function draw(c,W,H,p,rot,sc,big){ // c: contexto; p: centro; rot: rumo para cima; sc: px por metro
  var sn=Math.sin(rot),cs=Math.cos(rot);function T(x,z){var dx=x-p.x,dz=z-p.z;return [W/2+(-dx*cs+dz*sn)*sc,H*(big?.5:.6)-(dx*sn+dz*cs)*sc];}
  var R=Math.hypot(W,H)/2/sc+40;c.fillStyle='#39443a';c.fillRect(0,0,W,H);
  function poly(L,f){c.fillStyle=f;c.beginPath();L.forEach(function(q,i){var t=T(q[0],q[1]);i?c.lineTo(t[0],t[1]):c.moveTo(t[0],t[1]);});c.fill();}
  function rect(x0,z0,x1,z1,f){if(x1<p.x-R||x0>p.x+R||z1<p.z-R||z0>p.z+R)return;poly([[x0,z0],[x1,z0],[x1,z1],[x0,z1]],f);}
  X.CITY.forEach(function(q){rect(q.x0,q.z0,q.x1,q.z1,'#4a4e50');});rect(-175,95,505,222,'#2f6f93');rect(505,-400,970,400,'#2f6f93');rect(-250,800,250,950,'#2f6f93');rect(-388,52,-212,148,'#5a6a4c');
  [[apAX,apAZ],[apCX,apCZ],[apDX,apDZ],[apEX,apEZ]].forEach(function(q){rect(q[0]-120,q[1]-80,q[0]+120,q[1]+80,'#5d6166');});Object.keys(RWY).forEach(function(k){var r=RWY[k];rect(r.x-23,r.z-r.len,r.x+23,r.z+30,'#6a6e73');});
  c.lineCap='round';function lines(col,ex){c.strokeStyle=col;X.RD.forEach(function(r){var a=r.ax==='z'?[r.c,r.a]:[r.a,r.c],b=r.ax==='z'?[r.c,r.b]:[r.b,r.c];if(Math.min(a[0],b[0])>p.x+R||Math.max(a[0],b[0])<p.x-R||Math.min(a[1],b[1])>p.z+R||Math.max(a[1],b[1])<p.z-R)return;a=T(a[0],a[1]);b=T(b[0],b[1]);c.lineWidth=Math.max(big?1.4:3,r.w*sc)+ex;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();});}
  lines('#22272b',big?1.5:3);lines('#c9d0d5',0);
  c.strokeStyle='#c9d0d5';c.lineWidth=Math.max(2,14*sc);c.beginPath();for(var i=0;i<=40;i++){var t=T(tCX+Math.cos(i/40*6.2832)*tRX,tCZ+Math.sin(i/40*6.2832)*tRZ);i?c.lineTo(t[0],t[1]):c.moveTo(t[0],t[1]);}c.stroke();
  if(sc>.22){c.fillStyle='#7c8388';var seen={};for(var gx=Math.floor((p.x-R)/32);gx<=(p.x+R)/32;gx++)for(var gz=Math.floor((p.z-R)/32);gz<=(p.z+R)/32;gz++){var L=X.CG[gx*100003+gz];if(L)L.forEach(function(b){if(b.park||b.hw<3||b.hd<3||b._mp===fr)return;b._mp=fr;poly([[b.x-b.hw,b.z-b.hd],[b.x+b.hw,b.z-b.hd],[b.x+b.hw,b.z+b.hd],[b.x-b.hw,b.z+b.hd]],'#7f878c');});}}
  if(rt.length){c.strokeStyle='#8a2be2';c.strokeStyle='#ff8a1f';c.lineWidth=big?5:9;c.lineJoin='round';c.beginPath();rt.forEach(function(q,i){var t=T(q[0],q[1]);i?c.lineTo(t[0],t[1]):c.moveTo(t[0],t[1]);});c.stroke();}
  var ic=big?24:30;c.textAlign='center';c.textBaseline='middle';
  function pin(x,z,e,col,edge){var t=T(x,z);if(!big){var dx=t[0]-W/2,dy=t[1]-H/2,d=Math.hypot(dx,dy),m=W/2-22;if(d>m){if(!edge)return;t=[W/2+dx/d*m,H/2+dy/d*m];}}else if(t[0]<-20||t[1]<-20||t[0]>W+20||t[1]>H+20)return;c.fillStyle=col;c.beginPath();c.arc(t[0],t[1],ic/2,0,7);c.fill();c.lineWidth=2;c.strokeStyle='rgba(255,255,255,.9)';c.stroke();c.font=Math.round(ic*.58)+'px '+F;c.fillStyle='#fff';c.fillText(e,t[0],t[1]+1);}
  if(!big||sc>.05)POI.forEach(function(q){pin(q[0],q[1],q[2],q[3]);});
  if(!run)EV.forEach(function(e){pin(e.p[0],e.p[1],e.ic,e.t==='e'?'#2a8f5a':'#c43a22');});
  phoneMissions.forEach(function(m){if(!m.done&&m.target)pin(m.target.x,m.target.z,'!','#d39a12',true);});
  if(GPS&&!run)pin(GPS[0],GPS[1],'📍','#ff8a1f',true);if(run&&run.cp)pin(run.cp[run.i][0],run.cp[run.i][1],String(run.i+1),'#ff8a1f',true);
  if(big)RAD.forEach(function(r){pin(r.x,r.z,'📸','#56408f');});
  function arrow(x,z,a,col,s){var t=T(x,z);c.save();c.translate(t[0],t[1]);c.rotate(-(a-rot));c.beginPath();c.moveTo(0,-s);c.lineTo(s*.72,s*.8);c.lineTo(0,s*.42);c.lineTo(-s*.72,s*.8);c.closePath();c.fillStyle=col;c.fill();c.lineWidth=2.5;c.strokeStyle='#101316';c.stroke();c.restore();}
  if(chaseActive)policeCars.forEach(function(q){if(q.active)arrow(q.x,q.z,q.ang,_frameCount%20<10?'#ff3a28':'#3a6cff',13);});
  if(raceActive)raceAIs.forEach(function(r){arrow(r.g.position.x,r.g.position.z,r.g.rotation.y,'#ffd23f',10);});
  if(splitMode>0)arrow(p2X,p2Z,p2Ang,'#22d47a',14);
  try{(window.C30peersMap?window.C30peersMap():[]).forEach(function(q){arrow(q.x,q.z,Math.PI-(q.yaw||0),q.color||'#ff8a3d',13);var t=T(q.x,q.z);c.font='700 15px '+F;c.fillStyle='#fff';c.fillText(q.name||'',t[0],t[1]-22);});for(var xi=1;xi<C30X.length;xi++){var xe=C30X[xi];if(xe&&xe.g.visible)arrow(xe.x,xe.z,xe.ang||0,'#'+C30XCOL[xi-1].toString(16).padStart(6,'0'),13);}}catch(e){}
  var me=who();arrow(me.x,me.z,me.a,'#fff',onFoot?12:17);return T;}
function who(){return inPlane?{x:plX,z:plZ,a:plAng}:inBoat?{x:bpX,z:bpZ,a:bpAng}:onFoot?{x:wkX,z:wkZ,a:wkAng}:{x:cX,z:cZ,a:ang};}
var fr=0,mz=1;X.map=function(){fr++;if(big)return drawBig();var w=who(),k=Math.max(.24,.95-Math.abs(spd)*.13);if(inPlane)k=.16;mz+=(k-mz)*.12;gps(w);draw(mp.getContext('2d'),356,356,w,w.a,mz,false);};
// mapa grande
var bigE=el('div','crxbig','<canvas></canvas><div class="tit">Mapa<small>Toca num sítio para o GPS te levar lá</small></div><div class="leg"></div><button data-b="x">Fechar</button><button class="z" data-b="+" style="right:72px">+</button><button class="z" data-b="-">−</button>',D.body),big=false,bc=bigE.querySelector('canvas'),bv={x:0,z:0,s:.4},BT=null,drag=null;
function drawBig(){var d=Math.min(2,devicePixelRatio||1),w=innerWidth*d|0,h=innerHeight*d|0;if(bc.width!==w||bc.height!==h){bc.width=w;bc.height=h;}gps(who());BT=draw(bc.getContext('2d'),w,h,bv,0,bv.s*d,true);}
function toggleBig(){big=!big;bigE.style.display=big?'block':'none';D.body.classList.toggle('crxbg',big);if(big){var w=who();bv.x=w.x;bv.z=w.z;var n=0;EV.forEach(function(e){if(P.ev[e.id]&&P.ev[e.id].m===3)n++;});var s=0;for(var k in P.rad)s+=P.rad[k].s;bigE.querySelector('.leg').innerHTML='<i style="background:#c43a22"></i>Corridas de rua: '+n+' de '+EV.length+' com ouro<br><i style="background:#56408f"></i>Radares: '+s+' de '+RAD.length*3+' estrelas<br><i style="background:#ffcf3a"></i>Estrelas douradas: '+P.est.length+' de '+ES.length;drawBig();}}X.big=toggleBig;
bc.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY,bx:bv.x,bz:bv.z,m:0};try{bc.setPointerCapture(e.pointerId);}catch(x){}});
bc.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.m=Math.max(drag.m,Math.hypot(dx,dy));if(drag.m>6){bv.x=drag.bx+dx/bv.s;bv.z=drag.bz+dy/bv.s;}});
bc.addEventListener('pointerup',function(e){if(drag&&drag.m<=6){var x=bv.x-(e.clientX-innerWidth/2)/bv.s,z=bv.z-(e.clientY-innerHeight/2)/bv.s;X.goTo(x,z);}drag=null;});
function zoom(f){bv.s=Math.max(.05,Math.min(2.4,bv.s*f));}bc.addEventListener('wheel',function(e){e.preventDefault();zoom(e.deltaY<0?1.18:.85);},{passive:false});
bigE.addEventListener('click',function(e){var b=e.target.dataset&&e.target.dataset.b;if(b==='x')toggleBig();else if(b==='+')zoom(1.4);else if(b==='-')zoom(.7);});
// ── câmaras ──
var CN=['Perto','Longe','Capô','Cinema'],cs={d:0,h:0,f:65,o:0};
function nextCam(){P.cam=(P.cam+1)%4;save();showMsg('📷 Câmara: '+CN[P.cam],1100);}X.nextCam=nextCam;
function free(x,z){var N=X.near(x,z);for(var i=0;i<N.length;i++){var b=N[i];if(!b.park&&b.hw>1.5&&b.hd>1.5&&Math.abs(x-b.x)<b.hw&&Math.abs(z-b.z)<b.hd)return false;}return true;}X.free=free;
X.cam=function(cam,x,y,z,a,ca,v,busy,m,st){m=m===undefined?P.cam:m;st=st||cs;var kv=Math.min(1,Math.abs(v)*65/260),s=Math.sin(ca),c=Math.cos(ca);
  if(m===2){var h=busy?2.75:1.22,f=busy?4.2:.75;cam.position.set(x+Math.sin(a)*f,y+h,z+Math.cos(a)*f);cam.lookAt(x+Math.sin(a)*30,y+h-.9,z+Math.cos(a)*30);}
  else if(m===3){var o=wt*.16,R=busy?13:7.5;cam.position.set(x+Math.sin(ca+2.4+Math.sin(o)*.9)*R,y+1.3+Math.sin(o*1.7)*.6,z+Math.cos(ca+2.4+Math.sin(o)*.9)*R);cam.lookAt(x+s*1.6,y+.85,z+c*1.6);}
  else{var d=(m===1?12:busy?12.5:6.9)+kv*(m?2.6:1.5),hh=m===1?6:busy?5.2:2.55,ah=m===1?4:busy?6:5;var t=1;while(t>.35&&!free(x-s*d*t,z-c*d*t))t-=.08;cam.position.set(x-s*d*t,y+hh+(1-t)*1.6,z-c*d*t);cam.lookAt(x+s*ah,y+(m?1.5:1.25),z+c*ah);}
  if(kv>.62&&m!==1){var q=(kv-.62)*.045;cam.position.x+=Math.sin(wt*61)*q;cam.position.y+=Math.sin(wt*73)*q;}
  var fv=(m===2?70:62)+kv*17+X.S.nit*6;st.f+=(fv-st.f)*.08;if(Math.abs(cam.fov-st.f)>.05){cam.fov=st.f;cam.updateProjectionMatrix();}};
X.camFix=function(){if(Math.abs(camera.fov-65)>.1){camera.fov=65;cs.f=65;camera.updateProjectionMatrix();}};
// ── eventos ──
var EV=[],run=null,RAD=[],ES=[],esM=null,ring=null,beam=null,startM=[],cool=0;X.EV=EV;
function mkEv(id,n,ic,t,L,o){o=o||{};var cp=L.map(function(q){return X.snap(q[0],q[1]);}),l=0;for(var i=1;i<cp.length;i++){var r=X.route(cp[i-1][0],cp[i-1][1],cp[i][0],cp[i][1]);for(var j=1;j<r.length;j++)l+=Math.hypot(r[j][0]-r[j-1][0],r[j][1]-r[j-1][1]);}
  var au=l/((o.v||18));EV.push({id:id,n:n,ic:ic,t:t,p:cp[0],cp:cp.slice(1),L:l,au:Math.round(au),pr:Math.max(300,Math.round(l*.55/50)*50)});}
X.initEvents=function(){pois();
  mkEv('centro','Volta ao Centro','🏁','c',[[0,-120],[100,-120],[100,-320],[-100,-320],[-100,-120],[0,-120]]);
  mkEv('pontes','As Duas Pontes','🌉','c',[[40,-40],[0,40],[0,270],[-100,370],[50,470],[50,270],[60,40],[40,-120]],{v:21});
  mkEv('noite','Avenidas da Cidade B','🏙️','c',[[-100,320],[-100,570],[50,570],[50,370],[-150,370],[-100,320]]);
  mkEv('lago','Viaduto do Lago','🌊','c',[[0,570],[0,1120],[100,1170],[100,1370],[-50,1320],[0,1120],[0,620]],{v:27});
  mkEv('leste','Auto-estrada do Mar','🛣️','c',[[160,0],[1420,0],[1520,120],[1620,0],[1420,-120],[1420,0]],{v:33});
  mkEv('oeste','Serra do Oeste','⛰️','c',[[-160,0],[-1420,0],[-1520,-120],[-1620,0],[-1420,120],[-1420,0]],{v:33});
  mkEv('sul','A Grande Reta','🚀','c',[[0,-400],[0,-4670],[60,-4750],[0,-4830]],{v:46});
  mkEv('norte','Cidade G','🏘️','c',[[150,620],[650,660],[850,660],[850,860],[650,860],[650,660]],{v:24});
  mkEv('pizza','Entrega de pizzas','🍕','e',[[-40,-160],[-160,-320],[100,-40],[160,-240]]);
  mkEv('flores','Entrega de flores','💐','e',[[100,520],[-150,470],[-50,270],[150,620]]);
  mkEv('peixe','Peixe fresco do porto','🐟','e',[[160,-40],[-40,-200],[0,320],[100,470]],{v:20});
  [[0,-1500],[0,-3200],[700,0],[1200,0],[-700,0],[-1200,0],[0,870],[0,160],[400,620],[-60,-3900]].forEach(function(q,i){var r=near(q[0],q[1]);RAD.push({id:'r'+i,x:r.x,z:r.z,ax:r.s.r.ax,w:r.s.r.w/2+3,t:i<6||i===9?[150,220,300]:[110,160,210]});var s=r.s.r.ax==='z'?[r.s.r.w/2+1.4,0]:[0,r.s.r.w/2+1.4],y=X.gh(r.x,r.z);var gr=X.cap(function(){X.B(0,1.5,0,.14,3,.14,0x8a9096,{m:1});X.B(0,3.1,0,.7,.55,.55,0xe8b21c);X.B(0,3.1,.29,.34,.34,.06,0x111111,{r:.05});X.B(0,3.1,-.29,.34,.34,.06,0x111111,{r:.05});});gr.position.set(r.x+s[0],y,r.z+s[1]);if(r.s.r.ax==='x')gr.rotation.y=Math.PI/2;X.scene.add(gr);});
  // estrelas douradas
  var R=X.rnd(4242),S=X.SEG.filter(function(s){return s.r.t!==3&&s.b-s.a>20;}),n=0;while(ES.length<60&&n++<900){var s=S[R()*S.length|0],u=s.a+8+R()*(s.b-s.a-16),o=(R()<.5?-1:1)*(s.r.w/2-1.6),x=s.r.ax==='z'?s.r.c+o:u,z=s.r.ax==='z'?u:s.r.c+o;if(ES.some(function(e){return Math.hypot(e.x-x,e.z-z)<60;}))continue;ES.push({x:x,z:z,y:X.gh(x,z)});}
  var sh=new THREE.Shape();for(var i=0;i<10;i++){var a=i*Math.PI/5,r=i%2?.26:.6;i?sh.lineTo(Math.sin(a)*r,Math.cos(a)*r):sh.moveTo(0,.6);}var sg=new THREE.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:1});sg.translate(0,0,-.06);
  esM=new THREE.InstancedMesh(sg,new THREE.MeshStandardMaterial({color:0xffc62a,metalness:.9,roughness:.25,emissive:0x8a5200}),ES.length);esM.frustumCulled=false;X.scene.add(esM);
  // aro do ponto de passagem e coluna de luz
  function glow(c,h,r){var t=D.createElement('canvas');t.width=4;t.height=64;var q=t.getContext('2d'),l=q.createLinearGradient(0,64,0,0);l.addColorStop(0,'rgba(255,255,255,.95)');l.addColorStop(.12,'rgba(255,255,255,.42)');l.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=l;q.fillRect(0,0,4,64);var m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,40,1,true),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(t),color:c,transparent:true,side:2,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));m.visible=false;m.renderOrder=8;X.scene.add(m);return m;}
  ring=glow(0xff8a1f,5,6.4);beam=glow(0xff8a1f,60,1.1);EV.forEach(function(e){var m=glow(e.t==='e'?0x35d07f:0xff4a2a,3.2,4.6);m.position.set(e.p[0],X.gh(e.p[0],e.p[1])+1.6,e.p[1]);startM.push(m);});};
X.racing=function(){return !!run;};
// ── polícia: segue pelas ruas, não atravessa carros e só apanha quem está parado ──
var cT=0;X.caught=function(p,d){if(d<6.4&&(onFoot?d<2.6:Math.abs(spd)*65<14)){p._ct=(p._ct||0)+.032;if(p._ct>.9&&_frameCount%20===0)showMsg('🚓 Arranca, estão a apanhar-te!',500);if(p._ct>(onFoot?.5:2.4)){p._ct=0;return true;}}else p._ct=Math.max(0,(p._ct||0)-.05);return false;};
X.policeSpawn=function(p,i){var w=who(),b=null,bd=1e9;for(var k=0;k<14;k++){var a=w.a+Math.PI+(Math.random()-.5)*2.4,r=55+Math.random()*35,q=near(w.x+Math.sin(a)*r,w.z+Math.cos(a)*r);if(!q)continue;var d=Math.hypot(q.x-w.x,q.z-w.z),cl=policeCars.some(function(o){return o!==p&&o.active&&Math.hypot(o.x-q.x,o.z-q.z)<9;}),s=Math.abs(d-60)+(cl?90:0)+(d<30?200:0);if(s<bd){bd=s;b=q;}}p.x=b.x;p.z=b.z;p.v=8;p._ct=0;p.rt=null;p.ang=Math.atan2(w.x-b.x,w.z-b.z);};
X.police=function(p,tx,tz,d,st){var dt=1/30,i=policeCars.indexOf(p),gx=tx,gz=tz,w=who();
  if(d>42){if(!p.rt||(_frameCount+i*22)%64===0){p.rt=X.route(p.x,p.z,tx,tz);p.k=1;}var r=p.rt;if(r.length>1){while(p.k<r.length-1&&Math.hypot(r[p.k][0]-p.x,r[p.k][1]-p.z)<9)p.k++;gx=r[p.k][0];gz=r[p.k][1];}}
  else{p.rt=null;var ld=Math.min(.7,d/45),o=(i-1)*2.6;gx+=Math.sin(w.a)*Math.abs(spd)*U2MS*ld+Math.cos(w.a)*o;gz+=Math.cos(w.a)*Math.abs(spd)*U2MS*ld-Math.sin(w.a)*o;}
  var ta=Math.atan2(gx-p.x,gz-p.z),da=Math.atan2(Math.sin(ta-p.ang),Math.cos(ta-p.ang)),pv=Math.abs(spd)*U2MS,vm=st?1:Math.min(39,Math.max(9,d<16?pv*.96+(d-6.5)*1.2:pv+7+d*.12))*(1-Math.min(.72,Math.abs(da)*.75));if(d<7)vm=Math.min(vm,pv);
  p.v=p.v===undefined?0:p.v;p.v+=Math.max(-16*dt,Math.min(9*dt,vm-p.v));p.ang+=Math.max(-2.3*dt,Math.min(2.3*dt,da*5*dt))*Math.min(1,p.v/5);
  var nx=p.x+Math.sin(p.ang)*p.v*dt,nz=p.z+Math.cos(p.ang)*p.v*dt;policeCars.forEach(function(o){if(o===p||!o.active)return;var dx=nx-o.x,dz=nz-o.z,q=Math.hypot(dx,dz);if(q<4.6&&q>.01){nx+=dx/q*(4.6-q)*.5;nz+=dz/q*(4.6-q)*.5;}});
  var cr=X.resCar(nx,nz,p.ang,false,p.v,9),lost=Math.hypot(cr.x-nx,cr.z-nz);if(lost>.02){p.v*=.9;p.sk=(p.sk||0)+1;if(p.sk>70&&d>40){X.policeSpawn(p,i);return;}}else p.sk=Math.max(0,(p.sk||0)-2);
  p.x=cr.x;p.z=cr.z;p.g.position.set(p.x,X.gh(p.x,p.z),p.z);p.g.rotation.y=p.ang;p.wa=(p.wa||0)+p.v*dt/p.C.wheels.r;p.C.wheels.forEach(function(h,j){h.rotation.order='YXZ';h.rotation.x=p.wa;if(j<2)h.rotation.y=Math.max(-.5,Math.min(.5,da));});};
var med=['','🥉 Bronze','🥈 Prata','🥇 Ouro'];
function fmt(t){t=Math.max(0,t);var m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(1).replace('.',',');}
function begin(e){if(chaseActive||wanted){chaseActive=false;wanted=0;wantedTimer=0;chaseTimer=0;SND.stopSiren();$('police-hud').style.display='none';}run={e:e,cp:e.cp,i:0,t:-3,sh:9};rtT=0;ev.style.display='block';cX=e.p[0];cZ=e.p[1];var r=X.route(e.p[0],e.p[1],e.cp[0][0],e.cp[0][1]),q=r.filter(function(p){return Math.hypot(p[0]-cX,p[1]-cZ)>5;})[0]||e.cp[0];var a=Math.atan2(q[0]-cX,q[1]-cZ);ang=a;camAng=a;spd=0;fisP.st=0;cX-=Math.cos(a)*-2;cZ-=Math.sin(a)*2;}
X.beginEvent=function(id){EV.forEach(function(e){if(e.id===id)begin(e);});};
function finish(){var e=run.e,t=run.t,m=t<=e.au?3:t<=e.au*1.25?2:t<=e.au*1.6?1:0,o=P.ev[e.id]||{m:0,b:1e9},nv=m>o.m,pay=m?Math.round(e.pr*[0,.5,.75,1][m]*(nv?1:.35)):0;P.ev[e.id]={m:Math.max(m,o.m),b:Math.min(o.b,t)};save();money+=pay;if(pay)SND.playCoin();showMsg((m?med[m]:'Chegaste ao fim')+' em '+e.n+'\n'+fmt(t)+(t<o.b&&o.b<1e8?' · novo recorde':'')+(pay?'\n+ EUR '+pay:'\nTempo para bronze: '+fmt(e.au*1.6)),4600);run=null;cool=7;ev.style.display='none';rt=[];}
function quit(txt){run=null;cool=5;ev.style.display='none';rt=[];if(txt)showMsg(txt,2200);}X.quitEvent=quit;
var still=0;
X.eventStep=function(dt){if(!ring)return;var w=who(),drive=!onFoot&&!inPlane&&!inBoat&&!raceActive&&!inTrain,v=Math.abs(spd)*65,i;cool=Math.max(0,cool-dt);
  // estrelas
  if((_frameCount&1)===0){var n=0,o=new THREE.Object3D();for(i=0;i<ES.length;i++){var e=ES[i];if(P.est.indexOf(i)>=0)continue;var dx=e.x-w.x,dz=e.z-w.z,d=dx*dx+dz*dz;if(d>32400)continue;if(d<9&&!inPlane){P.est.push(i);save();money+=100;SND.playCoin();showMsg('⭐ Estrela dourada '+P.est.length+' de '+ES.length+'\n+ EUR 100',1800);if(P.est.length===ES.length){money+=10000;showMsg('🌟 Encontraste as '+ES.length+' estrelas!\n+ EUR 10 000',6000);}continue;}o.position.set(e.x,e.y+1.15+Math.sin(wt*2+i)*.12,e.z);o.rotation.y=wt*2+i;o.updateMatrix();esM.setMatrixAt(n++,o.matrix);}esM.count=n;esM.visible=n>0;esM.instanceMatrix.needsUpdate=true;}
  startM.forEach(function(m,k){var d=Math.hypot(m.position.x-w.x,m.position.z-w.z);m.visible=!run&&!raceActive&&d<380&&d>1;m.material.opacity=.55+.25*Math.sin(wt*3);if(m.visible&&drive&&cool<=0&&splitMode===0){if(d<5.2){if(v<14){still+=dt;if(still>.7){still=0;begin(EV[k]);}}else if(!m.userData.w||wt-m.userData.w>6){m.userData.w=wt;var e=EV[k],b=P.ev[e.id];showMsg(e.ic+' '+e.n+'\n'+(e.L/1000).toFixed(1).replace('.',',')+' km · ouro '+fmt(e.au)+(b?' · recorde '+fmt(b.b):'')+'\nPara dentro do círculo para começar',2600);}}}});
  // corrida a decorrer
  if(run){var r=run;if(!drive){quit('Evento cancelado');}else{r.t+=dt;if(r.t<0){spd=0;var c=Math.ceil(-r.t);if(c!==r.sh){r.sh=c;showMsg(String(c),900);}}else if(r.sh!==0){r.sh=0;showMsg('Vai!',800);}
      var c2=r.cp[r.i],y=X.gh(c2[0],c2[1]),dd=Math.hypot(c2[0]-cX,c2[1]-cZ);ring.visible=beam.visible=true;ring.position.set(c2[0],y+2.4,c2[1]);beam.position.set(c2[0],y+30,c2[1]);ring.rotation.y=wt;ring.material.opacity=.8;beam.material.opacity=Math.min(.7,dd/160);
      if(dd<9.5){r.i++;rtT=0;SND.playCoin();if(r.i>=r.cp.length){finish();}}else if(r.t>r.e.au*3)quit('⏱️ Tempo esgotado');
      if(run&&_frameCount%4===0){ev.children[0].textContent=r.e.ic+' '+r.e.n;ev.children[1].textContent=fmt(r.t);var al=r.t<=r.e.au?['Ouro',r.e.au]:r.t<=r.e.au*1.25?['Prata',r.e.au*1.25]:r.t<=r.e.au*1.6?['Bronze',r.e.au*1.6]:null;ev.children[2].textContent='Ponto '+(r.i+1)+' de '+r.cp.length+(al?' · '+al[0]+' até '+fmt(al[1]):'');}}}
  if(!run)ring.visible=beam.visible=false;
  // radares
  if(drive)RAD.forEach(function(r){var a=r.ax==='z'?cZ-r.z:cX-r.x,b=r.ax==='z'?cX-r.x:cZ-r.z;if(Math.abs(b)<r.w&&Math.abs(a)<30){if(r.la!==undefined&&r.la*a<0&&v>60){var s=r.t.filter(function(q){return v>=q;}).length,o=P.rad[r.id]||{s:0,v:0},ns=Math.max(0,s-o.s),pay=ns*400;P.rad[r.id]={s:Math.max(s,o.s),v:Math.max(v,o.v)};save();money+=pay;if(pay)SND.playCoin();showMsg('📸 '+Math.round(v)+' km/h  '+'★★★'.slice(0,s)+'☆☆☆'.slice(s)+(pay?'\n+ EUR '+pay:s<3?'\nPróxima estrela: '+r.t[s]+' km/h':''),2400);}r.la=a;}else r.la=undefined;});
  style(dt,drive,v);};
// ── estilo: derrapagens e razias ──
var S={p:0,t:0,c:1,n:''};function pts(n,x,isNew){S.p+=x;S.t=1.7;S.n=n;if(isNew)S.c=Math.min(8,S.c+1);}
function style(dt,drive,v){if(!drive){S.p=0;S.t=0;}else{if(Math.abs(fisP.slip)>.055&&v>55)pts('Derrapagem',Math.abs(fisP.slip)*v*dt*6);
    if(v>70)A().forEach(function(a){if(!a.s||a.hit>0)return;var dx=a.g.position.x-cX,dz=a.g.position.z-cZ,d=dx*dx+dz*dz;if(d<9.5&&!a._nm){a._nm=1;pts('Razia',60+v*.6,true);}else if(d>200)a._nm=0;});if(v>140){pts(S.t>0&&S.n!=='Velocidade'?S.n:'Velocidade',dt*v*.05);if(S.n==='Velocidade')S.t=Math.min(S.t,.6);}}
  if(S.t>0){S.t-=dt;if(S.t<=0){var g=Math.round(S.p*S.c/9);if(g>=5&&drive){money+=g;if(g>60){sty.children[1].textContent='+ EUR '+g;}}S.hold=1;S.p=0;S.c=1;}}
  if(S.hold>0)S.hold-=dt;if(_frameCount%4===0){var on=S.p>40;if(on){sty.children[0].textContent=Math.round(S.p)+(S.c>1?' ×'+S.c:'');sty.children[1].textContent=S.n;}sty.style.opacity=on||S.hold>0&&S.last?1:0;S.last=on||S.last&&S.hold>0;}}
X.lose=function(){S.p=0;S.t=0;S.c=1;};
function A(){return X.cars;}
// ── rádio com músicas ──
var ST=[['Radio Cidade FM','98.7 MHz','Nitro Drift','nitro-drift'],['Turbo Radio','91.2 MHz','Corre o Sinal','corre-o-sinal'],['Noite FM','102.4 MHz','Drift da Noite','drift-da-noite']],au=null,ri=-1;
X.radioST=ST;X.radio=function(i){if(i<0||i>=ST.length){ri=-1;if(au)au.pause();}else{ri=i;if(!au){au=new Audio();au.loop=true;au.volume=.42;}au.src='../musica/'+ST[i][3]+'.mp3';var p=au.play();if(p&&p.catch)p.catch(function(){});}radioPlaying=ri>=0;if(ri>=0){radioIdx=ri;$('radio-station').textContent=ST[ri][0];$('radio-freq').textContent=ST[ri][1];$('radio-song').textContent='♪ '+ST[ri][2];}$('radio-play-btn').textContent=ri>=0?'⏸':'▶';};
function nextRadio(){X.radio(ri+1>=ST.length?-1:ri+1);showMsg(ri<0?'📻 Rádio desligada':'📻 '+ST[ri][0]+'\n♪ '+ST[ri][2],1700);}
D.addEventListener('visibilitychange',function(){if(au&&ri>=0){if(D.hidden)au.pause();else au.play().catch(function(){});}});
// ── sons do carro no mundo ──
var N=null;function snd(){if(N)return N;var s=SND.nodes&&SND.nodes();if(!s)return null;var c=s.c,b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0),l=0;for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;function lay(t,f,q){var n=c.createBufferSource(),k=c.createBiquadFilter(),g=c.createGain();n.buffer=b;n.loop=true;k.type=t;k.frequency.value=f;k.Q.value=q;g.gain.value=0;n.connect(k);k.connect(g);g.connect(s.g);n.start();return {k:k,g:g.gain};}
  N={c:c,m:s.g,w:lay('lowpass',500,.4),sk:lay('bandpass',1150,5),sk2:lay('bandpass',1830,8),ci:lay('lowpass',210,.3),rn:lay('highpass',2600,.3)};return N;}
X.soundStep=function(){var n=snd();if(!n)return;var t=n.c.currentTime,v=onFoot?0:Math.abs(spd)*65,q=function(p,x){p.setTargetAtTime(x,t,.09);},out=inModal||inHome||inSuper||inPrison?0:1;q(n.w.g,out*Math.min(.12,v*v/62500*.12));n.w.k.frequency.setTargetAtTime(280+v*3.4,t,.1);
  var s=out*(!onFoot&&v>35?Math.min(1,Math.max(0,Math.abs(fisP.slip)-.03)*9+(keys.KeyS&&spd>.6?.55:0)):0);q(n.sk.g,s*.10);q(n.sk2.g,s*.055);n.sk.k.frequency.setTargetAtTime(980+v*1.5+Math.sin(wt*9)*60,t,.05);q(n.ci.g,out*(inPlane?0:.028));q(n.rn.g,out*(X.rain.value>0?.035:0));};
X.horn=function(x,z){var n=snd(),m=X.me();if(!n)return;var d=Math.hypot(x-m.x,z-m.z);if(d>70)return;var g=n.c.createGain(),t=n.c.currentTime,v=.05*(1-d/70);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.setValueAtTime(v,t+.32);g.gain.linearRampToValueAtTime(0,t+.38);g.connect(n.m);var b=330+Math.random()*130;[b,b*1.26].forEach(function(f){var o=n.c.createOscillator();o.type='sawtooth';o.frequency.value=f;var k=n.c.createBiquadFilter();k.type='lowpass';k.frequency.value=1500;o.connect(k);k.connect(g);o.start(t);o.stop(t+.4);});};
// ── reações ──
X.onCrash=function(b,im,w){SND.playBump(Math.min(1,im/14));emitSparks((b.g.position.x+cX)/2,.6,(b.g.position.z+cZ)/2);if(w===1)X.lose();};
X.onKnock=function(o,v){SND.playBump(Math.min(.55,v/40));if(o.t==='hyd'){for(var i=0;i<26;i++)X.spawn(o.x,.4+i*.12,o.z,(Math.random()-.5)*.05,.2+Math.random()*.12,(Math.random()-.5)*.05,0xbfe4f4,.7,1.1,'smoke');}else if(v>9&&(o.t==='lamp'||o.t==='sem'))emitSparks(o.x,.6,o.z);};
var pc=0;X.onPed=function(w,v){if(wt-pc<1)return;pc=wt;SND.playBump(.3);X.lose();if(run){showMsg('⚠️ Cuidado com os peões!\n+ 5 segundos',1600);run.t+=5;return;}wanted=Math.min(3,wanted+1);wantedTimer=0;if(wanted>=2&&!chaseActive)triggerChase();showMsg('⚠️ Cuidado com os peões!\nA polícia foi avisada',1900);};
addEventListener('keydown',function(e){if(e.repeat||!window._gameStarted)return;var t=e.target;if(t&&/INPUT|TEXTAREA/.test(t.tagName))return;if(big&&(e.code==='Escape'||e.code==='KeyO')){toggleBig();return;}if(inModal||inHome||inSuper)return;if(e.code==='KeyV')nextCam();else if(e.code==='KeyO')toggleBig();else if(e.code==='KeyR')nextRadio();else if(e.code==='Backspace'&&run)quit('Evento cancelado');});
if(touch&&cc)cc.style.display='none';
})(CRX);
