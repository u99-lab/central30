import * as T from 'three';

// Todas as medidas são em metros. Os passageiros partilham as formas e materiais.
export function concourse({scene,mesh,box,round,sign,blocks,doors,airport,cfg,world,arrival}){
 const ink=0x142636,blue=0x245572,metal=0xaabbc5,silver=0xd4dee2,cream=0xf5f2e9,
 white=0xffffff,amber=0xffb52c,oak=0xba8457,sea=0x047e83,coal=0x212a32;
 const PI=Math.PI,group=(p,x=0,y=0,z=0)=>{const a=new T.Group();p.add(a);a.position.set(x,y,z);return a};
 const orb=new T.SphereGeometry(.5,10,8),tube=new T.CylinderGeometry(.5,.5,1,12),
 cone=new T.CylinderGeometry(.44,.5,1,12),pill=new T.CapsuleGeometry(.5,1,3,10);
 const names={LPPT:'LISBOA',LPMA:'MADEIRA',LPPR:'PORTO',LPFR:'FARO',LPPD:'PONTA DELGADA',KJFK:'NOVA IORQUE',LEMD:'MADRID',LFPG:'PARIS',LSGG:'GENEBRA',LOWW:'VIENA',LIRF:'ROMA',LPHR:'HORTA'};
 const city=k=>names[k]||world.by?.get(k)?.[4]?.toUpperCase()||k,code=k=>world.by?.get(k)?.[1]||k;
 const glass=new T.MeshStandardMaterial({color:0x80b6c8,transparent:true,opacity:.23,depthWrite:false,roughness:.21});
 function pane(x,y,z,w,h,d){let m=box(x,y,z,w,h,d,white);m.material=glass;return m}
 function beam(a,b,w,color){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),mid=A.clone().lerp(B,.5);
  const m=box(mid.x,mid.y,mid.z,w,A.distanceTo(B),w,color);
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());return m
 }
 function light(x,y,z,w,h,d){
  const m=box(x,y,z,w,h,d,0xfff4d0);m.material.emissive.setHex(0xffedbf);return m
 }
 const shadowMat=new T.MeshBasicMaterial({color:0x26374a,transparent:true,opacity:.21,depthWrite:false});
 function shade(parent,x,z,w,d,y=.026){
  let a=mesh(parent,x,y,z,w,.005,d,coal,orb);a.material=shadowMat;return a
 }
 const actors=[],mobile=new Set();
 function bag(p,x,z,c){
   const b=group(p,x,0,z);
   mesh(b,0,.37,0,.34,.29,.23,c,pill);
   for(const s of [-1,1]){
    mesh(b,.09*s,.81,0,.017,.41,.018,metal);
    for(const k of [-1,1])mesh(b,.107*s,.057,.065*k,.07,.095,.075,coal,orb);
   }
   for(let i=-1;i<=1;i++)mesh(b,.068*i,.36,.113,.016,.32,.01,ink);
   mesh(b,0,1.01,0,.22,.038,.045,coal);return b
 }
 function human(x,z,yaw,id,role='guest'){
  const hero=role==='player',staff=role==='agent',sitting=role==='seat';
  const skin=[0xc98458,0x854632,0xebae83,0x9c5e40,0xedc099][id%5];
  const hair=[0x30201d,0x18161b,0x613326,0x272022,0xb47743,0x453731][id%6];
  const jacket=hero?0x186caf:staff?ink:[0xb45130,0x175e64,0xd1a66f,0x68365c,0x354763,0x538475,0x9c393b][id%7];
  const jeans=id%3===2?0x495065:0x222e43;
  const root=group(scene,x,.012,z);root.rotation.y=yaw;root.name=hero?'traveller':'passenger';mobile.add(root);
  const height=hero?1:sitting?1:.93+(id%5)*.025;root.scale.setScalar(height);
  const hips=group(root,0,sitting?.56:.905,0),chest=group(hips,0,.04,0);
  const ball=(p,x,y,z,w,h,d,c)=>mesh(p,x,y,z,w,h,d,c,hero?round:orb);
  const soft=(p,x,y,z,w,h,d,c)=>mesh(p,x,y,z,w,h*.5,d,c,pill);
  ball(hips,0,0,0,.345,.216,.24,jeans);
  mesh(chest,0,.226,0,.398,.45,.27,jacket,cone).rotation.z=PI;
  ball(chest,0,.435,0,.462,.218,.268,jacket);
  mesh(chest,0,.021,0,.36,.063,.257,staff?coal:jacket,tube);
  mesh(chest,0,.55,0,.126,.158,.13,skin,tube);
  const head=group(chest,0,.701,-.018);
  ball(head,0,0,0,.248,.313,.26,skin);
  ball(head,0,.085,.014,.268,.205,.28,hair);
  ball(head,0,.022,.09,.248,.221,.102,hair);
  if(id%3===1)ball(head,0,.075,.148,.158,.172,.165,hair);
  if(id%4===2)soft(head,0,-.076,.12,.19,.37,.11,hair);
  if(hero||id%3===0)for(let i=-3;i<=3;i++){
    ball(head,i*.032,.135-.003*i*i,.017,.087,.13,.245,hair).rotation.z=i*-.17;
  }
  for(const s of [-1,1]){
   ball(head,.121*s,-.013,0,.04,.074,.047,skin);
   ball(head,s*.049,0,-.12,.025,.02,.012,0x231e21);
   mesh(head,s*.05,.029,-.117,.043,.009,.009,hair).rotation.z=s*-.12;
   if(hero)ball(head,.132*s,.001,.005,.054,.107,.099,ink);
  }
  ball(head,0,-.03,-.128,.035,.045,.04,skin);
  ball(head,0,-.069,-.111,.062,.009,.012,0x854c40);
  if(hero){
    const band=new T.TorusGeometry(.144,.014,7,18,PI);
    mesh(head,0,.006,0,1,1.33,1,ink,band);
    ball(chest,0,.458,.101,.415,.187,.241,0x144779);
    soft(chest,0,.237,.19,.338,.484,.188,0xc5652c);
    soft(chest,0,.238,.221,.314,.446,.173,0xe68c37);
    soft(chest,0,.167,.305,.267,.218,.068,0x913e23);
    mesh(chest,0,.245,.335,.228,.012,.014,amber);
    mesh(chest,0,.34,.303,.08,.063,.014,cream).rotation.z=PI/4;
    for(const s of [-1,1]){
      soft(chest,s*.142,.29,.087,.044,.444,.228,ink);
      mesh(chest,.117*s,.35,.285,.025,.202,.024,0x603829);
      mesh(chest,.117*s,.287,.306,.042,.038,.016,metal);
    }
  }else if(staff){
   mesh(chest,0,.363,-.141,.07,.255,.016,white);
   mesh(chest,0,.375,-.154,.032,.221,.013,sea);
   mesh(chest,.099,.411,-.127,.074,.032,.017,amber);
  }
  const limbs=[];
  for(const s of [-1,1]){
   const upper=group(chest,.215*s,.43,0),fore=group(upper,0,-.294,0);
   upper.rotation.z=s*.103;
   soft(upper,0,-.122,0,.133,.387,.146,jacket);
   soft(fore,0,-.104,0,.105,.307,.112,jacket);
   mesh(fore,0,-.211,0,.098,.048,.103,staff?white:ink,tube);
   ball(fore,0,-.282,-.006,.095,.148,.103,skin);
   const thigh=group(hips,.096*s,0,0),shin=group(thigh,0,-.42,0),foot=group(shin,0,-.394,0);
   soft(thigh,0,-.196,0,.159,.539,.185,jeans);
   soft(shin,0,-.171,0,.125,.487,.141,jeans);
   mesh(shin,0,-.343,0,.126,.066,.132,jeans,tube);
   ball(foot,0,-.014,-.049,.142,.137,.263,staff?coal:cream);
   ball(foot,0,-.058,-.053,.146,.053,.272,staff?ink:0xc2cbcf);
   if(hero)mesh(foot,0,.01,.063,.09,.051,.035,oak);
   limbs.push({s,upper,fore,thigh,shin,foot});
  }
  if(!sitting)shade(root,0,0,.76,.53,.019);
  const hasBag=role==='walker'||role==='queue';
  if(hasBag)bag(root,.37,.14,[sea,0x994836,ink][id%3]);
  if(hero)root.userData.player=true;
  const a={root,limbs,x,z,yaw,id,sitting,hasBag,pose(phase,amount,time){
    head.rotation.y=Math.sin(time*.96+id)*.156;
    hips.position.y=sitting?.56:.905-.092*amount*amount*Math.sin(phase)**2;
    chest.rotation.y=.097*Math.cos(phase)*amount;
    chest.rotation.x=sitting?-.097:-.07*amount;
    for(const {s,upper,fore,thigh,shin,foot} of limbs){
     const stride=s*Math.sin(phase)*amount;
     thigh.rotation.x=sitting?1.49:stride*.52+.105*amount;
     shin.rotation.x=sitting?-1.59:-amount*(.10+.76*Math.max(0,s*Math.cos(phase)));
     foot.rotation.x=-thigh.rotation.x-shin.rotation.x;
     if(!sitting){
       const sole=hips.position.y-.42*Math.cos(thigh.rotation.x)-.394*Math.cos(thigh.rotation.x+shin.rotation.x)-.09;
       thigh.position.y=Math.max(0,-sole);
     }
     upper.rotation.x=sitting?.43:hasBag&&s===1?-.22:-stride*.46-.107;
     fore.rotation.x=sitting?1.02:hasBag&&s===1?.06:.28+.25*amount;
    }
  }};
  a.pose(0,0,0);actors.push(a);return a;
 }
 const player=human(0,24,0,0,'player');
 const walkers=[];
 for(const s of [-1,1]){
   for(const i of [0,1,2]){
    human(s*(4+i*2),13.1,PI,10+i+(s+1)*2,'agent');
    if(i!==1||s===1)human(s*(4+i*2),15.45,0,4+i+(s+1)*2,'queue');
   }
   for(const [i,z] of [[0,4],[1,8]])for(const j of [0,2,3,5]){
     if((j+i+s+1)%4===0)continue;
     human(s*(3.5+j),z+.04,PI,7+i*6+j+3*s,'seat');
   }
   for(const j of [0,1]){
    const a=human(s*(1.62+j*.72),0,0,7+j+2*s,'walker');
    a.t=j?14:3.5+s*2;a.dir=j?-1:1;a.speed=1.05+j*.22+.09*s;walkers.push(a);
   }
   human(s*3.1,1.32,PI,16+s,'agent');
   human(s*5.7,20.2,s*.54,19+s,'queue');
 }
 // A fachada e a zona de embarque pertencem à mesma cena.
 box(0,-3.69,-13,220,.2,126,0x889399);
 box(0,-.12,19,78,.22,14,0xaab3b6);
 box(0,-.065,9,24,.13,18,0xd4dadb);
 for(let i=-12;i<=12;i++)box(i,.004,12,.013,.007,24,0x9ba9ad);
 for(let i=0;i<26;i++)box(0,.004,i,24,.007,.013,0x9ba9ad);
 for(let z=1;z<=23;z+=2){
  for(const s of [-1,1])box(s*.105,.013,z,.062,.008,.32,amber).rotation.y=s*.69*(arrival?-1:1);
 }
 for(const s of [-1,1]){
   box(6.97*s,5.55,9,10.36,.28,19.5,cream);
   for(let i=0;i<33;i++)box(s*(1.93+i*.31),5.337,9,.087,.15,18.8,i%2?oak:0xa16a43);
   box(s*12,2.7,9,.21,5.6,18,0xd0dadd);
   box(s*1.78,5.42,9,.18,.31,19.1,white);
   light(s*2.15,5.201,9,.121,.038,18);
   for(let z=1;z<18;z+=4){
     box(s*9.99,2.7,z,.32,5.4,.32,silver,tube);
     blocks.push([s*9.99,z,.21,.21]);
     beam([s*9.99,3.8,z],[s*8.15,5.3,z],.17,silver);
   }
 }
 for(let z=0;z<=18;z+=2.25){
   box(0,5.49,z,3.5,.201,.105,silver);
   if(z<18)pane(0,5.59,z+1.12,3.5,.06,2.24);
 }
 for(const z of [0,18]){
  const face=z===18?1:-1;
  for(const s of [-1,1]){
   pane(s*6.8,2.7,z,10.4,5.4,.06);
   for(let i=1.6;i<=12.1;i+=2.08)box(s*i,2.7,z,.085,5.4,.173,ink);
   for(const y of [.23,3.18,4.35,5.31])box(s*6.8,y,z,10.4,.082,.14,metal);
   const leaf=group(scene,s*.8,0,z);mobile.add(leaf);
   mesh(leaf,0,1.55,0,1.6,3.1,.07,white).material=glass;
   mesh(leaf,-s*.76,1.55,0,.075,3.1,.1,ink);
   for(const y of [.09,1.19,1.26])mesh(leaf,0,y,0,1.6,.045,.1,y<1?metal:white);
   doors.push({leaf,s,z,open:0});
  }
  box(0,3.16,z,3.36,.147,.34,metal);
  box(0,3.8,z,5.73,1.08,.24,ink);
  sign(z?city(airport)+'  ↑  PARTIDAS':'A1   ↑   '+city(cfg.arr),0,3.8,z+.13,5.62,1);
  sign(z?'↑    SAÍDA':'↑    CHEGADAS',0,3.8,z-.13,5.62,1,true);
  for(const s of [-1,1]){
   box(2.33*s,4.91,z,.049,1.32,.049,ink);
   // Alas laterais com a mesma grelha de 2,2 × 4,4 m da fachada em voo.
   box(23*s,2.5,z,22,6,.22,0x345768);
   for(let i=0;i<=10;i++)box((12+i*2.2)*s,2.5,z+.16*face,.13,6,.29,silver);
   for(const y of [.23,4.63,5.46])box(23*s,y,z+.16*face,22,.24,.31,silver);
  }
 }
 // Cobertura da entrada e pilares em V.
 box(0,5.66,20,43,.27,4.92,cream);
 box(0,5.41,22.43,43,.29,.24,ink);
 for(let j=0;j<13;j++)box(0,5.42,18.32+j*.32,41,.16,.095,oak);
 for(let i=-3;i<=3;i++){
  if(!i)continue;
  const x=i*6.6;
  for(const k of [-1,1])beam([x,0,21.5],[x+k*1.4,5.4,21.5],.201,silver);
  blocks.push([x,21.5,.54,.24]);
 }
 function plant(x,z){
   box(x,.34,z,.7,.68,.7,cream,cone);
   box(x,.68,z,.58,.033,.58,0x503c29,tube);
   for(let i=0;i<13;i++){
    const a=i*2.4,r=.15+i*.02;
    let leaf=box(x+Math.sin(a)*r,1.18+(i%3)*.14,z+Math.cos(a)*r,.21,1.04,.105,[0x356850,0x508355,0x6a9555][i%3],orb);
    leaf.rotation.order='YXZ';leaf.rotation.y=a;leaf.rotation.x=.28+r;
   }
   shade(scene,x,z,1.24,.92);blocks.push([x,z,.48,.48]);
 }
 for(const s of [-1,1]){
  plant(3.66*s,19.58);plant(3.38*s,10.89);plant(9.49*s,2.26);
  for(const z of [4,8]){
   blocks.push([s*6,z,3.22,.93]);
   box(s*6,.33,z,6,.125,.22,metal);
   for(const offset of [-2,2])box(s*6+offset,.18,z,.14,.36,.64,ink);
   for(let i=-2.5;i<3;i++){
    const x=s*6+i;
    box(x,.463,z,.94,.13,.79,blue);
    box(x,.86,z-.397,.92,.89,.108,blue).rotation.x=-.14;
    box(x,1.21,z-.45,.85,.132,.11,sea);
    box(x+.47,.684,z,.05,.058,.61,metal);
   }
  }
  blocks.push([s*6,14,3.18,.74]);
  box(s*6,.56,14,6,1.12,1.35,oak);box(s*6,1.15,14,6.18,.095,1.48,cream);
  box(s*6,.18,14.68,6,.26,.05,ink);
  for(let i=0;i<47;i++)box(s*6-2.95+i*.128,.69,14.69,.035,.72,.05,0x885738);
  light(s*6,1.05,14.7,6,.036,.034);
  for(const x of [-2,0,2]){
   box(s*6+x,1.33,14,.074,.34,.081,metal);
   box(s*6+x,1.52,14,.65,.396,.095,ink);
   sign(code(airport),s*6+x,1.52,14.057,.59,.22);
  }
  sign(s<0?'01   CHECK-IN':'02   BAGAGEM',s*6,2.9,14,4,.78);
  for(const dx of [-1.52,1.52])box(s*6+dx,4.25,14,.03,2.4,.03,ink);
  for(const z of [4,8,14])light(s*6,5.2,z,4.62,.057,.123);
  box(s*3.14,.55,2,.97,1.1,.62,ink);blocks.push([s*3.14,2,.52,.33]);
  sign('A1',s*3.14,.72,2.322,.78,.36);
  // Ponte de embarque envidraçada, no nível da porta do avião.
  for(let i=0;i<=7;i++){
    const z=-i*1.91;
    box(s*1.51,1.43,z,.108,2.87,.136,silver);
    if(i<7){
     pane(s*1.51,1.47,z-.955,.046,2.67,1.87);
     beam([s*1.51,.21,z],[s*1.51,2.73,z-1.91],.057,metal);
    }
  }
  box(s*1.43,1.02,-6.8,.093,.092,13.6,oak);
  box(s*1.5,.118,-6.8,.127,.237,13.6,ink);
  light(s*1.05,2.74,-6.8,.106,.045,13.6);
  box(s*1.17,.007,-6.8,.062,.01,13.6,amber);
 }
 box(0,-.121,-7,3.12,.242,14,0x526576);
 box(0,2.89,-6.8,3.19,.224,13.6,silver);
 for(let i=1;i<14;i++)box(0,2.75,-i,3.09,.04,.046,white);
 for(const s of [-1,1])for(let i=0;i<6;i++)box(s*1.263,1.37,-13.35-i*.11,.495,2.74,.092,i%2?coal:ink);
 // Secções curvas com vão aberto para a porta.
 const atr=cfg.ac==='atr72',wide=cfg.ac==='a330',R=wide?2.82:atr?1.435:1.99;
 const len=wide?49:atr?17:cfg.ac==='a321'?32:27;
 const side=-14,cy=atr?.72:.69,cz=side-R;
 function barrel(x,w,start,arc,color,r=R){
   const g=new T.CylinderGeometry(r,r,w,48,1,true,start,arc);
   const m=box(x,cy,cz,1,1,1,color,g);m.rotation.z=PI/2;return m
 }
 for(const [x,w] of [[-2.27,2.54],[1+len/2,len]]){
   barrel(x,w,0,PI*2,cream);
   barrel(x,w,.109,.123,sea,R+.012);
   for(let i=0;i<w-.36;i+=atr?.762:.533){
     const u=x-w/2+.319+i;
     box(u,1.27,cz+Math.sqrt(R*R-(1.27-cy)**2),.269,.378,.083,ink,orb).rotation.x=-.3;
   }
 }
 // A calota termina no início do cilindro e não entra no vestíbulo.
 const nose=new T.SphereGeometry(.5,32,18,Math.PI*1.5,Math.PI);
 box(-3.52,cy,cz,7.88,2*R,2*R,cream,nose);
 box(0,2.52,-14.85,2.14,.36,2.72,cream);
 box(0,2.61,-13.94,1.98,.52,.21,cream);
 for(let i=0;i<4;i++){
   const x=-4.23-i*.511;
   box(x,1.35,cz+R*Math.sqrt(1-((x+3.52)/3.94)**2-((1.35-cy)/R)**2),.73,.47,.136,ink,round).rotation.y=-.14-i*.16;
 }
 box(0,-.064,-15.99,2.46,.128,4.4,0x48576a);
 box(0,1.35,-17.91,2.12,2.92,.1,cream);
 box(0,2.39,-15.9,2.12,.155,4.24,white);
 light(0,2.29,-15.77,.57,.047,1.88);
 for(const s of [-1,1]){
  box(s*.978,1.14,-15.87,.083,2.32,3.98,cream);
  box(s*.915,1.16,-14,.102,2.312,.122,ink);
  box(s*.884,1.18,-14.018,.032,2.18,.142,amber);
  box(s*.83,1.17,-14.221,.049,.46,.085,metal);
  box(s*.92,.129,-15.93,.105,.254,3.77,ink);
 }
 box(0,2.289,-14,1.93,.131,.17,ink);
 sign(cfg.ac.toUpperCase()+'   '+code(cfg.arr),0,1.53,-17.842,1.58,.36);
 box(0,.019,-14,1.83,.023,.174,amber);
 box(13,-.56,-8,4,.246,17,metal).rotation.y=.34;
 box(7.6,-1.03,-9,2.34,2.34,4.51,sea,round);
 box(7.6,-1.03,-7.42,1.73,1.73,.265,ink,round);
 // Placa de estacionamento e viaturas de apoio.
 for(const s of [-1,1]){
   const x=s*5.36;
   box(x,-2.87,-3.6,1.82,.82,3.54,white);
   box(x,-2.34,-3.93,1.74,.53,1.74,blue);
   box(x,-2,-3.93,1.82,.14,1.89,white);
   box(x,-2.76,-1.82,1.74,.19,.04,amber);
   for(const j of [-1,1])for(const k of [-1,1])box(x+j*.831,-3.27,-3.6+k*1.14,.26,.66,.66,coal,tube).rotation.z=PI/2;
   for(let j=0;j<7;j++)box(x+j*s*.94,-3.562,-1.1,.47,.02,1.21,cream);
 }
 // Torres, hangares e sinalização do lado da pista.
 for(let i=-4;i<=4;i++){
   box(i*17,.03,-54,16.9,7.17,8,metal);
   box(i*17,2.71,-49.92,16.4,.84,.18,blue);
 }
 box(-21,4.3,-24,2.81,15.8,2.81,cream,tube);
 for(const [y,w,h,c] of [[12,6,.63,metal],[13.17,5.55,1.8,blue],[14.28,6.42,.51,white],[15.21,.12,2,ink]])box(-21,y,-24,w,h,w,c,tube);
 for(let i=-8;i<9;i++)box(i*5,-3.56,-4,2.7,.027,.21,amber);
 const host=human(.625,-16.92,PI,14,'agent');
 const obstacles=actors.filter(a=>a!==player&&!walkers.includes(a));
 function collision(x,z){
   return actors.some(a=>a!==player&&!a.sitting&&(
     Math.hypot(x-a.x,z-a.z)<.555||
     a.hasBag&&Math.hypot(x-a.x-.37*Math.cos(a.root.rotation.y),z-a.z)<.448));
 }
 function animate(dt,time,x,z,yaw,phase,motion){
   player.root.position.set(x,.012,z);player.root.rotation.y=yaw;
   player.pose(phase,motion,time);
   for(const a of walkers){
     let next=a.t+a.dir*dt*a.speed;
     const b=next+1.35,clear=Math.hypot(a.x-x,b-z)>.86||Math.abs(b-z)>Math.abs(a.z-z);
     if(!clear||next<.05||next>15.05)a.dir*=-1;
     else a.t=next;
     a.z=a.t+1.35;a.root.position.z=a.z;
     const angle=(a.dir>0?PI:0)-a.root.rotation.y;
     a.root.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*Math.min(1,dt*9);
     a.pose(a.t*5*a.dir,clear?.82:0,time);
   }
   for(const a of obstacles)a.pose(0,0,time);
   host.root.children[0].rotation.y=-.13;
 }
 // Agrupar por geometria reduz as chamadas de desenho no iPad.
 function batch(){
   const groups=new Map(),moving=[];
   function collect(o,dynamic){
     dynamic=dynamic||mobile.has(o);
     if(o.isMesh&&!o.material.map&&!o.material.transparent){
       const key=o.geometry.uuid+':'+dynamic+':'+o.material.emissive.getHex();
       if(!groups.has(key))groups.set(key,{list:[],dynamic});
       groups.get(key).list.push(o);
     }
     for(const c of o.children)collect(c,dynamic);
   }
   scene.updateMatrixWorld(true);collect(scene,false);
   for(const {list,dynamic} of groups.values()){
     if(list.length<3)continue;
     const mat=list[0].material.clone();mat.color.setHex(white);
     const im=new T.InstancedMesh(list[0].geometry,mat,list.length);
     im.frustumCulled=false;scene.add(im);
     list.forEach((m,i)=>{im.setColorAt(i,m.material.color);im.setMatrixAt(i,m.matrixWorld);m.visible=false});
     if(dynamic){im.instanceMatrix.setUsage(T.DynamicDrawUsage);moving.push({im,list})}
   }
   return ()=>{
     for(const g of mobile)g.updateMatrixWorld(true);
     for(const {im,list} of moving){
       for(let i=0;i<list.length;i++)im.setMatrixAt(i,list[i].matrixWorld);
       im.instanceMatrix.needsUpdate=true;
     }
   }
 }
 return {collision,animate,batch,player};
}
