/* Central 30 · cerimónias e eliminatórias */
(function(){
'use strict';
const css = `
.c30-victory{position:fixed;inset:0;box-sizing:border-box;z-index:2147483647;display:grid;place-items:center;overflow:hidden;padding:18px;background:radial-gradient(ellipse at 50% 30%,#61491d,#101a2d 58%,#070b13);color:#fff;font:600 16px system-ui,sans-serif;isolation:isolate;text-align:center}
.c30-victory:before{content:'';position:absolute;inset:0;background:repeating-conic-gradient(from 25deg at 50% 38%,#f6c35022 0deg 8deg,transparent 9deg 30deg);animation:c30-rays 24s linear infinite;z-index:-1}
.c30-victory-panel{position:relative;width:min(530px,100%);max-height:100%;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:12px;padding:12px}
.c30-victory h2{margin:0;color:#ffe490;font:900 clamp(32px,8vw,64px)/1 system-ui,sans-serif;letter-spacing:-.04em;text-shadow:0 3px 24px #e6ac3777;animation:c30-enter .8s both}
.c30-victory p{margin:0;font:700 clamp(15px,3vw,23px)/1.35 system-ui;color:#e4e9f4;overflow-wrap:anywhere}
.c30-victory .c30-cup{font-size:clamp(84px,22vw,170px);line-height:1.05;filter:drop-shadow(0 10px 24px #ffd75a66);animation:c30-lift 1.65s both,c30-float 2.8s 1.65s ease-in-out infinite}
.c30-victory .c30-podium{width:42%;height:28px;border-radius:50%;background:radial-gradient(ellipse,#ffe39b,#9b641f 35%,#28334a 70%);box-shadow:0 18px 0 -7px #263247;margin:-8px 0 12px}
.c30-victory button,.c30-tour-btn{font:800 16px system-ui,sans-serif;cursor:pointer;border:1px solid #ffe6a1;border-radius:12px;background:linear-gradient(180deg,#ffe39a,#dca83e);color:#201504;padding:12px 20px;touch-action:manipulation;pointer-events:auto}
.c30-victory button{margin:12px 0 4px;min-width:170px}.c30-tour-btn{display:block;width:100%;max-width:360px;margin:6px auto}
.c30-tour-status{font:700 13px/1.5 system-ui;color:#ffe39a;margin:5px 0;text-align:center;white-space:pre-line}
.c30-victory i{position:absolute;top:-16px;left:var(--x);width:8px;height:13px;border-radius:2px;background:var(--c);animation:c30-confetti var(--d) var(--delay) linear infinite;pointer-events:none;z-index:-1}
@keyframes c30-confetti{0%{transform:translateY(-20px) rotate(0)}100%{transform:translate(var(--drift),110vh) rotate(800deg)}}
@keyframes c30-rays{to{transform:rotate(360deg)}}@keyframes c30-lift{0%{transform:translateY(100px) scale(.5);opacity:0}70%{transform:translateY(-18px) scale(1.13);opacity:1}100%{transform:none;opacity:1}}
@keyframes c30-float{50%{transform:translateY(-10px) rotate(3deg)}}@keyframes c30-enter{from{transform:translateY(18px);opacity:0}to{transform:none;opacity:1}}
@media(prefers-reduced-motion:reduce){.c30-victory *,.c30-victory:before{animation:none!important}.c30-victory i{display:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
window.C30celebrate=function(title,team,detail){
 if(document.querySelector('.c30-victory'))return;
 const el=document.createElement('section');el.className='c30-victory';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Cerimónia de entrega da taça');
 const panel=document.createElement('div');panel.className='c30-victory-panel';
 const cup=document.createElement('div');cup.className='c30-cup';cup.textContent='🏆';cup.setAttribute('aria-hidden','true');
 const podium=document.createElement('div');podium.className='c30-podium';
 const h=document.createElement('h2');h.textContent='CAMPEÕES!';
 const p=document.createElement('p');p.textContent=team||'A tua equipa';
 const label=document.createElement('p');label.textContent=title+(detail?' · '+detail:'');
 const b=document.createElement('button');b.type='button';b.textContent='Continuar';
 panel.append(h,cup,podium,p,label,b);el.append(panel);
 for(let i=0;i<64;i++){const x=document.createElement('i');x.style.setProperty('--x',(i*37%100)+'%');x.style.setProperty('--c',['#ffd95e','#fff','#5ac8ff','#e5707b','#4bdb9d'][i%5]);x.style.setProperty('--d',(3+i%5*.6)+'s');x.style.setProperty('--delay',(-i%13*.47)+'s');x.style.setProperty('--drift',((i%11-5)*20)+'px');el.append(x);}
 const prev=document.activeElement;const close=()=>{el.remove();if(prev&&prev.isConnected)prev.focus();};
 b.addEventListener('click',close);el.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();close();}if(e.key==='Tab'){e.preventDefault();b.focus();}});document.body.append(el);b.focus();
};
const STAGES=['Quartos de final','Meia-final','Final'];
window.C30CupRun=class{
 constructor(id,config){this.id=id;this.config={...config};this.round=0;this.done=false;this.won=false;this.results=[];let rivals=['Cometas','Fénix','Vórtice','Raios','Titãs','Órbita','Impacto'];for(let i=rivals.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[rivals[i],rivals[j]]=[rivals[j],rivals[i]];}this.teams=['Equipa Azul',...rivals];}
 get rival(){return this.teams[1]||''}
 get phase(){return STAGES[this.round]||'Taça'}
 get label(){return this.phase+' · '+this.rival}
 finish(a,b){if(this.done)return;this.results.push({phase:this.phase,rival:this.rival,a,b});if(a<=b){this.done=true;return;}if(this.teams.length===2){this.done=this.won=true;try{localStorage.setItem('c30.cup.'+this.id,String(C30CupRun.count(this.id)+1));}catch(e){}return;}let next=[this.teams[0]];for(let i=2;i<this.teams.length;i+=2)next.push(this.teams[i+(Math.random()<.5?0:1)]);this.teams=next;this.round++;}
 summary(){return this.results.map(r=>r.phase+': '+r.a+'–'+r.b+' · '+r.rival).join('\n')}
 static count(id){try{return Math.max(0,Number(localStorage.getItem('c30.cup.'+id))||0)}catch(e){return 0}}
};
})();
