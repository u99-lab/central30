// Cabinas de passageiros (A320, A321, A330, ATR 72): painéis laterais com janelas abertas, filas de bancos reais, bagageiras, passageiros e tripulação.
import { THREE, U, merge, tint, canvasTex, disposeTree } from '../gfx/core.js'; import { shell, std } from './cockpit.js?v=429'; import { TYPES } from '../aircraft/a320.js'; import { box } from '../aircraft/build.js'; import { rng, clamp } from '../core/geo.js';
const rowsOf = (...z) => z.flatMap(([x, p, n]) => Array.from({ length: n }, (_, i) => x - i * p));
/** W,H: meia largura e altura interiores; FL: piso; win: [1.ª janela, última, passo, ângulo, raio x, raio ângulo]; blk: [centro, bancos]; sp: passo entre bancos; isle: corredores. */
const SPEC = {
  a320: { W: 1.88, H: 1.96, FL: -.58, x0: 12.2, x1: -14.4, win: [10.1, -13.7, .533, 79, .124, 5.4], rows: rowsOf([9.3, .762, 30]), blk: [[-1, 3], [1, 3]], sp: .48, isle: [0], bins: [[1.18, 1.42, .52, .36, .25]], ceil: [1.5, 1.66], wall: [1.35, 2.2, 1.2, .62], front: 10.55, eye: [1.5, -.05, 1.0], free: [-11.9, 13.4] },
  a321: { W: 1.88, H: 1.96, FL: -.58, x0: 16.4, x1: -17.2, win: [14.37, -16.5, .533, 79, .124, 5.4], rows: rowsOf([13.5, .762, 37]), blk: [[-1, 3], [1, 3]], sp: .48, isle: [0], bins: [[1.18, 1.42, .52, .36, .25]], ceil: [1.5, 1.66], wall: [1.35, 2.2, 1.2, .62], front: 14.8, eye: [1.5, -.05, -4.0], free: [-16.1, 16.2] },
  a330: { W: 2.72, H: 2.72, FL: -.5, x0: 24.8, x1: -24.6, win: [21.6, -23.4, .533, 79, .13, 4], rows: rowsOf([20.9, 1.28, 8], [8.7, .84, 21], [-11.9, .81, 13]), blk: [[-1.98, 2], [0, 4], [1.98, 2]], sp: .5, isle: [-1.24, 1.24], bins: [[1.95, 1.6, .62, .4, .22], [.42, 1.78, .72, .36, 0]], ceil: [4.2, 1.98], wall: [1.08, 2.45, 2.12, .74], front: 22.6, eye: [2.33, .02, -5.2], free: [-24.2, 23.3] },
  atr72: { W: 1.345, H: 1.35, FL: -.62, x0: 7.62, x1: -8.05, win: [7.1, -7.6, .762, 74, .135, 7.6], rows: rowsOf([6.35, .762, 18]), blk: [[-.655, 2], [.655, 2]], sp: .44, isle: [0], bins: [[.86, 1.0, .38, .27, .4]], ceil: [1.05, 1.255], wall: [.98, 1.8, .84, .3], front: 7.15, eye: [.98, 0, 1.9], free: [-7.0, 7.7] }
};
// Low-poly limbs share the same vertex-coloured geometry/material as the bodies.
function limb(a,b,r,color) {
  const A=new THREE.Vector3(...a), B=new THREE.Vector3(...b), d=B.clone().sub(A);
  const g=new THREE.CapsuleGeometry(r,Math.max(.01,d.length()-2*r),3,8);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()));
  g.translate(...A.add(B).multiplyScalar(.5).toArray()); return tint(g,color);
}
export class Cabin {
  constructor(a, pax) {
    this.a = a; const K = this.K = SPEC[a.ac.id] || SPEC.a320, { W, H, FL, rows } = K, o = this.o = new THREE.Group(), S = [{ x: K.x0, w: W, t: H, b: H, z: 0 }, { x: K.x1, w: W, t: H, b: H, z: 0 }], L = K.x0 - K.x1, zc = -(K.x0 + K.x1) / 2, wall = std({ color: 0xe6e3dc, roughness: .85, side: THREE.DoubleSide }), bin = std({ color: 0xf0efea, roughness: .6 }), car = std({ color: 0x2f3f55, roughness: 1 }), [w0, w1, wp, wa, wr, wq] = K.win, nW = Math.floor((w0 - w1) / wp) + 1, sA = Math.sin(wa * Math.PI / 180), cA = Math.cos(wa * Math.PI / 180);
    const one = shell(S, wp / 2, -wp / 2, 6, 112, [Array.from({ length: 14 }, (_, i) => [Math.cos(i / 14 * 6.2832) * wr, wa - Math.sin(i / 14 * 6.2832) * wq])], 1, .16, .032 * W / 1.88), end = (x0, x1) => shell(S, x0, x1, 6, 112, [], 1, .3, .032 * W / 1.88);
    for (const s of [1, -1]) {
      const im = new THREE.InstancedMesh(one, wall, nW), M = new THREE.Matrix4(), fr = new THREE.InstancedMesh(new THREE.TorusGeometry(.155, .014, 6, 20).scale(.8 * wr / .124, 1.18, 1).rotateY(1.571), wall, nW); for (let n = 0; n < nW; n++) { im.setMatrixAt(n, M.makeScale(s, 1, 1).setPosition(0, 0, -(w0 - n * wp))); fr.setMatrixAt(n, M.makeTranslation(sA * (W - .01) * s, cA * H, -(w0 - n * wp))); } im.frustumCulled = fr.frustumCulled = false; im.receiveShadow = true; o.add(im, fr);
      for (const [x0, x1] of [[K.x0, w0 + wp / 2], [w0 - (nW - .5) * wp, K.x1]]) if (x0 - x1 > .05) { const m = new THREE.Mesh(end(x0, x1), wall); m.scale.x = s; o.add(m); }
    }
    for (const [bx, by, bw, bh, tilt] of K.bins) for (const s of [1, -1]) { const zl = L - 3.2, b = box(bw, bh, zl, bin, bx * s, by, zc + .35); b.rotation.z = -tilt * s; o.add(b); const n = Math.floor(zl / .8); const l = new THREE.InstancedMesh(new THREE.BoxGeometry(.004, bh * .92, .008), car, n), M = new THREE.Matrix4(), R0 = new THREE.Matrix4().makeRotationZ(-tilt * s), sd = tilt ? -1 : 1; for (let i = 0; i < n; i++) l.setMatrixAt(i, M.makeTranslation(bx * s, by, zc + .35 - zl / 2 + (i + .5) * .8).multiply(R0).multiply(new THREE.Matrix4().makeTranslation(sd * (bw / 2 + .002) * s, 0, 0))); l.frustumCulled = false; o.add(l); }
    const fw = 2 * W * Math.sqrt(1 - (FL / H) ** 2); o.add(box(fw, .03, L, car, 0, FL, zc)); o.add(box(K.ceil[0], .03, L - .1, std({ color: 0xf6f5f1 }), 0, K.ceil[1], zc)); this.stm = std({ color: 0xf2f0ea, emissive: 0xffffff }); for (const x of K.isle) { const q = new THREE.Mesh(new THREE.PlaneGeometry(.16, L - 2.6), this.stm); q.rotation.x = Math.PI / 2; q.position.set(x, K.ceil[1] - .018, zc + .5); o.add(q); }
    const [ww, wh, wx, wy] = K.wall, zr = -rows[rows.length - 1] + 1.0; for (const z of [-K.front, zr]) for (const s of [-1, 1]) o.add(box(ww, wh, .06, bin, wx * s, wy, z)); if (K.isle.length > 1) for (const z of [-K.front, zr]) o.add(box(1.9, wh, .06, bin, 0, wy, z)); o.add(box(.7, 1.95, .05, std({ color: 0x9aa7b3 }), 0, FL + 1.13, -K.x0 + .15), box(2 * W, 2 * H, .04, bin, 0, .3, -K.x1 - .02), box(2 * W, 2 * H, .04, bin, 0, .3, -K.x0 + .05)); if (W > 1.5) o.add(box(1.2, 1.0, .6, std({ color: 0xb9c0c6, metalness: .6, roughness: .35 }), W - .68, FL + .66, -K.x0 + .8));
    // bancos
    const c1 = W > 2.5 ? 0x3a3f5c : W < 1.5 ? 0x4a5a52 : 0x35557a, c2 = W > 2.5 ? 0x2f334c : W < 1.5 ? 0x3d4c45 : 0x2d4a6c, k0 = K.sp / .48, ch = x => [tint(new THREE.BoxGeometry(.44 * k0, .1, .44).translate(x, .4, 0), c1), tint(new THREE.BoxGeometry(.43 * k0, .66, .09).translate(x, .76, .26), c2), tint(new THREE.BoxGeometry(.3, .16, .075).translate(x, 1.12, .26), 0xe9e6dd), tint(new THREE.BoxGeometry(.05, .05, .36).translate(x - K.sp / 2, .58, .03), 0x5e6a75), tint(new THREE.BoxGeometry(.34*k0,.12,.026).translate(x,.566,.318),c1), tint(new THREE.BoxGeometry(.19*k0,.065,.009).translate(x,.63,.336),0xeee7d7)], sm = std({ vertexColors: true, roughness: .9 }), M = new THREE.Matrix4(), sx = []; for (const [cx, n] of K.blk) for (let i = 0; i < n; i++) sx.push(cx + (i - (n - 1) / 2) * K.sp);
    for (const n of new Set(K.blk.map(b => b[1]))) { const B = K.blk.filter(b => b[1] === n), sg = merge([...Array.from({ length: n }, (_, i) => ch((i - (n - 1) / 2) * K.sp)).flat(), tint(new THREE.BoxGeometry(.05, .05, .36).translate(n / 2 * K.sp, .58, .03), 0x5e6a75), tint(new THREE.BoxGeometry(n * .4, .3, .06).translate(0, .2, .1), 0x7c858d)]), im = new THREE.InstancedMesh(sg, sm, rows.length * B.length); let i = 0; for (const r of rows) for (const b of B) im.setMatrixAt(i++, M.makeTranslation(b[0], FL, -r)); im.frustumCulled = false; im.castShadow = im.receiveShadow = true; o.add(im); }
    const R = rng(8), hum = (c1, c2, sk, h) => merge([tint(new THREE.SphereGeometry(.105, 12, 10).scale(.9, 1.15, 1).translate(0, 1.13, .1), sk), tint(new THREE.SphereGeometry(.112, 12, 8, 0, 6.3, 0, 1.7).scale(.98, 1.12, 1.04).rotateX(.6).translate(0, 1.14, .108), h), ...[-1, 1].map(q => tint(new THREE.SphereGeometry(.011, 6, 5).translate(q * .036, 1.15, -.002), 0x1a1412)), tint(new THREE.CapsuleGeometry(.155, .3, 4, 10).scale(1.15, 1, .72).translate(0, .74, .12), c1), tint(new THREE.CapsuleGeometry(.07, .34, 3, 8).rotateX(1.5).translate(-.1, .5, -.12), c2), tint(new THREE.CapsuleGeometry(.07, .34, 3, 8).rotateX(1.5).translate(.1, .5, -.12), c2), ...[-1,1].flatMap(q=>[limb([q*.145,.91,.1],[q*.20,.65,.025],.057,c1),limb([q*.20,.65,.025],[q*.135,.605,-.19],.046,c1),tint(new THREE.SphereGeometry(.052,8,6).scale(.76,.67,1.22).translate(q*.135,.605,-.2),sk),tint(new THREE.BoxGeometry(.125,.095,.21).translate(q*.1,.115,-.32),0x242831),limb([q*.1,.46,-.28],[q*.1,.16,-.28],.065,c2)])]), kinds = [hum(0x8c3b3b, 0x2b3346, 0xe0b394, 0x2a1d16), hum(0x3f6d5a, 0x4c4a44, 0xc58c66, 0x14100e), hum(0xd8d2c2, 0x33405c, 0xf0c8ab, 0x9a6b3c), hum(0x39507d, 0x25272b, 0x8a5a3c, 0x100c0a)];
    // o lugar da câmara fica livre: ninguém se senta dentro da vista
    let we = w0, bd = 1e9; for (let i = 1; i < nW - 1; i++) { const x = w0 - i * wp, d = Math.min(...rows.map(r => Math.abs(x - r - .02))) + Math.abs(x + K.eye[2]) * .035; if (d < bd) { bd = d; we = x; } } // janela mais bem alinhada com uma fila, perto da posição pretendida
    this.eye = new THREE.Vector3(-K.eye[0], FL + 1.13, -we); const seats = []; rows.forEach((r, i) => sx.forEach(x => { if (Math.abs(x + K.eye[0]) > .3 || Math.abs(r - we) > .55) seats.push([x, i]); })); const mine = rows.length * sx.length - seats.length; seats.sort(() => R() - .5); this.cap = Math.ceil(seats.length / 4); this.pm = kinds.map(k => { const q = new THREE.InstancedMesh(k, sm, this.cap); q.count = 0; q.frustumCulled = false; o.add(q); return q; }); this.seats = seats; this.mine = mine; this.setPax(pax);
    const cg = merge([tint(new THREE.SphereGeometry(.1, 12, 10).translate(0, 1.6, 0), 0xe0b394), tint(new THREE.SphereGeometry(.112, 12, 8, 0, 6.3, 0, 1.6).rotateX(.6).translate(0, 1.615, .012), 0x3b2418), ...[-1, 1].map(q => tint(new THREE.SphereGeometry(.01, 6, 5).translate(q * .034, 1.615, -.096), 0x1a1412)), tint(new THREE.CapsuleGeometry(.15, .42, 4, 10).scale(1.1, 1, .7).translate(0, 1.18, 0), 0x0b2f52), tint(new THREE.BoxGeometry(.06, .16, .02).translate(0, 1.36, -.115), 0x36c5b5)]); this.crew = K.isle.map((x, i) => { const m = new THREE.Mesh(cg, sm); m.position.set(x, FL, -rows[0] + .7); m.userData.legs=[-1,1].map(q=>{
      const leg=new THREE.Group();leg.position.set(.085*q,.86,0);
      leg.add(new THREE.Mesh(merge([limb([0,.02,0],[0,-.8,0],.076,0x14181f),
        tint(new THREE.BoxGeometry(.139,.102,.228).translate(0,-.79,-.039),0x21242a)]),sm));
      m.add(leg);return leg;
    });
    m.userData.arms=[-1,1].map(q=>{
      const pivot=new THREE.Group(), arm=merge([limb([0,0,0],[q*.035,-.25,0],.06,0x0b2f52),limb([q*.035,-.25,0],[q*.025,-.47,-.035],.046,0x0b2f52),tint(new THREE.SphereGeometry(.05,8,6).scale(.8,1.2,.72).translate(q*.025,-.5,-.04),0xe0b394)]);
      pivot.position.set(q*.153,1.375,0);pivot.add(new THREE.Mesh(arm,sm));m.add(pivot);return pivot;
    }); m.userData.wave=0; o.add(m); return m; }); this.ct = 0;
    this.sign = canvasTex(256, 64, c => { c.fillStyle = '#20262c'; c.fillRect(0, 0, 256, 64); c.fillStyle = '#ffb648'; c.font = '700 30px Arial'; c.textAlign = 'center'; c.fillText('APERTE O CINTO', 128, 42); }); const by = K.bins[0][1] - K.bins[0][3] / 2 - .015; this.sg = new THREE.InstancedMesh(new THREE.PlaneGeometry(.2, .05), new THREE.MeshBasicMaterial({ map: this.sign }), rows.length * 2); rows.forEach((r, i) => { for (const s of [0, 1]) this.sg.setMatrixAt(i * 2 + s, M.makeTranslation((s ? 1 : -1) * (K.bins[0][0] - .25), by, -r - .5)); }); this.sg.frustumCulled = false; o.add(this.sg);
    this.walk0 = new THREE.Vector3(K.isle[K.isle.length - 1], FL + 1.63, -K.front - .25); this.domeP = new THREE.Vector3(0, K.ceil[1] - .06, -(rows[0] + .3)); this.z0 = -rows[0] - .3; this.z1 = zr - .2;
    this.walk0.z=clamp(this.walk0.z,K.free[0]+.04,K.free[1]-.04);
    this.setupInteractions(sx, sm);
    this.body=new THREE.Group();o.add(this.body);
    const trousers=0x203552;
    this.legs=[-1,1].map(q=>{
      const leg=new THREE.Group();leg.position.set(q*.099,.85,0);
      leg.add(new THREE.Mesh(merge([limb([0,0,0],[0,-.8,0],.085,trousers),tint(new THREE.BoxGeometry(.145,.105,.254).translate(0,-.78,-.056),0xe6e7ea)]),sm));
      this.body.add(leg);return leg;
    });
    this.body.add(new THREE.Mesh(tint(new THREE.CapsuleGeometry(.16,.27,4,10).scale(1.13,1,.72).translate(0,1.08,.015),0x1468bd),sm));
    this.body.visible=false;this.stride=this.swing=0;
    this.seated=new THREE.Mesh(merge([-1,1].flatMap(q=>[
      limb([q*.1,.51,.04],[q*.1,.5,-.35],.08,trousers),
      limb([q*.1,.5,-.35],[q*.1,.06,-.37],.066,trousers),
      tint(new THREE.BoxGeometry(.13,.1,.22).translate(q*.1,.07,-.4),0xe6e7ea),
      limb([q*.16,.69,0],[q*.1,.62,-.25],.049,0x1468bd),
      tint(new THREE.SphereGeometry(.052,10,8).translate(q*.1,.61,-.26),0xd99665)
    ])),sm);
    this.seated.position.set(-K.eye[0],FL,this.eye.z);this.seated.visible=false;o.add(this.seated);
  }
  setupInteractions(sx, sm) {
    const {W,H,FL,rows,win,sp,ceil,isle}=this.K, [w0,w1,wp,wa,wr,wq]=win;
    this.cabinLight=true; this.items=[]; this.clickMeshes=[];
    const add=(g,mat,items)=>{
      const mesh=new THREE.InstancedMesh(g,mat,items.length);mesh.frustumCulled=false;
      mesh.userData.cabinItems=items;this.items.push(...items);this.clickMeshes.push(mesh);this.o.add(mesh);
      items.forEach((v,i)=>{v.mesh=mesh;v.i=i;this.poseItem(v);}); mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();
      return mesh;
    };
    const trays=rows.flatMap(r=>sx.map(x=>({kind:'tray',name:'Mesa rebatível',p:new THREE.Vector3(x,FL+.675,-r+.329),open:false})));
    const trayG=merge([tint(new THREE.BoxGeometry(.38*sp/.48,.25,.024).translate(0,.125,0),0xc9ced2),tint(new THREE.BoxGeometry(.09,.024,.018).translate(0,.218,.019),0x526576)]);
    add(trayG,sm,trays);
    const n=Math.floor((w0-w1)/wp)+1, sa=Math.sin(wa*Math.PI/180), ca=Math.cos(wa*Math.PI/180);
    const shades=[-1,1].flatMap(q=>Array.from({length:n},(_,i)=>({kind:'shade',name:'Persiana da janela',p:new THREE.Vector3(q*(sa*W+.005),ca*H,-w0+i*wp),q,open:true})));
    this.shades=shades;
    this.shadeHeight=2*H*Math.sin(wq*Math.PI/180)+.068;
    const sh=merge([tint(new THREE.BoxGeometry(.024,this.shadeHeight,wr*2+.10),0xe4e1d8),tint(new THREE.BoxGeometry(.055,.025,wr*.82).translate(0,-.135,0),0x929ca6)]);
    add(sh,sm,shades);
    const lamps=rows.flatMap(r=>isle.map(x=>({kind:'light',name:'Iluminação da cabina',p:new THREE.Vector3(x+.22,ceil[1]-.045,-r),open:true})));
    this.lampMesh=add(new THREE.BoxGeometry(.16,.035,.18),new THREE.MeshBasicMaterial({color:0xffffff}),lamps);
    this.clickMeshes.push(...this.crew);
  }
  poseItem(v) {
    const M=new THREE.Matrix4(), p=v.p;
    if(v.kind==='tray') M.makeRotationX(v.open?Math.PI/2:0).setPosition(p);
    else if(v.kind==='shade'){
      // A lâmina acompanha a inclinação da fuselagem e sobrepõe a moldura.
      const k=this.K,tilt=Math.atan(k.W/k.H/Math.tan(k.win[3]*Math.PI/180));
      const lift=v.open?this.shadeHeight-.042:0;
      M.makeRotationZ(v.q*tilt).setPosition(p.x-v.q*Math.sin(tilt)*lift,p.y+Math.cos(tilt)*lift,p.z);
    }
    else M.makeTranslation(p.x,p.y,p.z);
    v.mesh.setMatrixAt(v.i,M);
  }
  applyShades(closed){
    this.shades.forEach((v,i)=>{v.open=!closed[i];this.poseItem(v)});
    const m=this.shades[0].mesh;m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();
    this.paintWindows();
  }
  setAllShades(open){this.applyShades(this.shades.map(()=>!open))}
  closedShades(){return this.shades.map(v=>!v.open)}
  paintWindows(){
    const map=this.exterior,canvas=map?.image;
    if(!canvas?.getContext)return;
    const c=canvas.getContext('2d'),id=this.a.ac.id,atr=id==='atr72';
    const t=atr?{nose:11.85,tail:-15.32,skip:[]}:TYPES[id];
    if(!t)return;
    const sx=canvas.width/(t.nose-t.tail),w=(atr?.27:.24)*sx;
    const h=(atr?.37/1.4325:.36/2/(t.H/2.07))*57.3/360*canvas.height;
    c.save();
    for(const v of this.shades){
      const x=-v.p.z;
      if(t.skip.some(([a,e])=>Math.abs(x-a)<e)||x<=this.K.win[1])continue;
      const y=(v.q>0?this.K.win[3]:360-this.K.win[3])/360*canvas.height;
      c.fillStyle=v.open?'#0d131b':'#b9bec4';
      c.beginPath();c.roundRect((t.nose-x)*sx-w/2,y-h/2,w,h,w*.42);c.fill();
    }
    c.restore();map.needsUpdate=true;
  }
  interact(v) {

    if(v.kind==='crew') { v.crew.userData.wave=2; return 'Tripulação: olá! Boa viagem!'; }
    if(v.kind==='light') {
      this.cabinLight=!this.cabinLight; this.lampMesh.material.color.setHex(this.cabinLight?0xfff3d9:0x5b626b);
      return this.cabinLight?'Luzes da cabina ligadas':'Luzes da cabina desligadas';
    }
    v.open=!v.open; this.poseItem(v);if(v.kind==='shade')this.paintWindows();v.mesh.instanceMatrix.needsUpdate=true;v.mesh.computeBoundingSphere();
    return v.kind==='tray'?(v.open?'Mesa aberta':'Mesa recolhida'):(v.open?'Persiana aberta':'Persiana fechada');
  }
  interactNear(p,kind) {
    if(kind==='light') return this.interact({kind});
    let v=null, best=kind==='crew'?3.5:2.1;
    const list=kind==='crew'?this.crew.map(crew=>({kind,crew,p:crew.position.clone().add(new THREE.Vector3(0,1.1,0))})):this.items.filter(i=>i.kind===kind);
    for(const i of list) {const d=p.distanceTo(i.p);if(d<best){best=d;v=i;}}
    return v?this.interact(v):'Aproxima-te primeiro.';
  }
  hit(ray) {
    for(const h of ray.intersectObjects(this.clickMeshes,true)) {
      const v=h.object.userData.cabinItems?.[h.instanceId];
      if(v) return {k:'b',cabin:true,n:v.name,act:()=>this.interact(v)};
      let o=h.object;while(o&&o!==this.o){if(this.crew.includes(o)){const item={kind:'crew',crew:o};return {k:'b',cabin:true,n:'Cumprimentar a tripulação',act:()=>this.interact(item)};}o=o.parent;}
    }
    return null;
  }
  setPax(n) { const M = new THREE.Matrix4(), c = [0, 0, 0, 0], N = Math.min(Math.round(n), this.seats.length); this.occupied=this.seats.slice(0,N); this.n = n; for (let i = 0; i < N; i++) { const [x, r] = this.seats[i], k = i % 4; this.pm[k].setMatrixAt(c[k]++, M.makeTranslation(x, this.K.FL, -this.K.rows[r] - .06)); } this.pm.forEach((p, k) => { p.count = c[k]; p.instanceMatrix.needsUpdate = true; }); }
  update(dt, st) {
    const on = this.a.sys.acBus || this.a.sys.dc, L = (on ? st.light : .04) * U.uInvE.value; this.stm.emissive.setRGB(L, L * .96, L * .88); this.sg.visible = !!this.a.sys.sw.seat && on; this.sg.material.color.setScalar(U.uInvE.value); if (Math.round(st.pax) !== this.n) this.setPax(Math.round(st.pax)); this.ct += dt;
    
    this.body.visible=!!st.walk;this.seated.visible=!st.walk;
    if(st.walk){
      this.body.position.set(st.walk.x,this.K.FL+.016,st.walk.z);this.body.rotation.y=st.heading;
      this.legs.forEach((l,i)=>l.rotation.x=(i?1:-1)*this.swing);
    } const sit = this.a.f.onGround && this.a.f.gs > 25 || this.a.env.sig > 1.6, D = this.z1 - this.z0, T = D / 1.1;
    this.crew.forEach((m, i) => { const t = (this.ct * .35 + i * T * .7) % (2 * T), go = t < T; let target=sit?this.z0-.4:go?this.z0+t*1.1:this.z1-(t-T)*1.1;
      const w=st.walk;
      if(w&&Math.abs(m.position.x-w.x)<.45){
        const ahead=m.position.z>=w.z;
        if(Math.abs(m.position.z-w.z)<1.25)target=ahead?this.z1:this.z0-.4;
        target=ahead?Math.max(target,w.z+.56):Math.min(target,w.z-.56);
      }
      const prev=m.position.z;
      m.position.z+=clamp(clamp(target,this.z0-.4,this.z1)-prev,-dt*1.65,dt*1.65);
      const moving=m.position.z>prev,walking=Math.abs(m.position.z-prev)>.00001;
      m.userData.step=(m.userData.step||0)+Math.abs(m.position.z-prev)*5;
      const swing=walking?Math.sin(m.userData.step)*.33:0;
      m.userData.legs.forEach((leg,j)=>leg.rotation.x=(j?1:-1)*swing); m.position.y = this.K.FL + Math.abs(swing)*.035; if(walking)m.rotation.y=moving?Math.PI:0; m.userData.wave=Math.max(0,m.userData.wave-dt);
      m.userData.arms.forEach((arm,j)=>{const q=j?1:-1;arm.rotation.x=-swing*q*.75;arm.rotation.z=q*.10; if(j===1&&m.userData.wave>0){arm.rotation.z=1.95+Math.sin(this.ct*12)*.22;arm.rotation.x=-.25;}});
    });
  }
  /** Limita o movimento a pé aos corredores e aos espaços entre filas. */
  walk(p, dx, dz) {
    const K = this.K, half = K.W - .28, free = (x, z) => { if (z < K.free[0] || z > K.free[1] || Math.abs(x) > half) return false; if(this.crew.some(m=>Math.hypot(m.position.x-x,m.position.z-z)<.55))return false;
      const isle = K.isle.some(q => Math.abs(x - q) < (K.W < 1.5 ? .17 : .2)); if(!isle&&this.occupied.some(([a,i])=>Math.abs(x-a)<.37&&Math.abs(z+K.rows[i]+.13)<.48))return false;
      if(isle){
        // A largura útil desconta os apoios de braço e os ombros.
        return K.isle.some(q=>Math.abs(x-q)<(K.W<1.5?.046:K.W>2.5?.055:.073));
      } const wallN = Math.abs(z + K.front) < .35 || Math.abs(z - (this.z1 + .2)) < .35; if (wallN) return false; if (z < -K.front || z > this.z1 + .2) return Math.abs(x) < half - .5; let d = 9; for (const r of K.rows) { const q = z + r; if (q > -.45 && q < .62 && !(q > .4)) d = Math.min(d, 0); } return d > 0; };
    const x0=p.x,z0=p.z,steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.04));
    for(let i=0;i<steps;i++){
      if(free(p.x+dx/steps,p.z))p.x+=dx/steps;
      if(free(p.x,p.z+dz/steps))p.z+=dz/steps;
    }
    const distance=Math.hypot(p.x-x0,p.z-z0);
    this.stride+=distance*4.4;this.swing=distance>.0001?.31*Math.sin(this.stride):0;
    p.y=K.FL+1.62+Math.abs(this.swing)*.035;
  }
  dispose() { disposeTree(this.o); }
}
