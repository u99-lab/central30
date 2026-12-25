// Nuvens volumétricas: raymarching em resolução reduzida com ruído 3D, limitado pela profundidade da cena (não atravessam o cockpit).
import { THREE, U, AERIAL } from './core.js';
export function noise3D(N = 48) {
  const d = new Uint8Array(N * N * N * 2), h = (x, y, z, p, s) => { x = (x % p + p) % p; y = (y % p + p) % p; z = (z % p + p) % p; let q = Math.imul(x + s * 57, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1440662683); q = Math.imul(q ^ q >>> 13, 1274126177); return ((q ^ q >>> 16) >>> 0) / 4294967296; };
  const vn = (x, y, z, p, s) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let a = x - i, b = y - j, c = z - k; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); c = c * c * (3 - 2 * c); const L = (u, v, t) => u + (v - u) * t; return L(L(L(h(i, j, k, p, s), h(i + 1, j, k, p, s), a), L(h(i, j + 1, k, p, s), h(i + 1, j + 1, k, p, s), a), b), L(L(h(i, j, k + 1, p, s), h(i + 1, j, k + 1, p, s), a), L(h(i, j + 1, k + 1, p, s), h(i + 1, j + 1, k + 1, p, s), a), b), c); };
  const wo = (x, y, z, p, s) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let m = 9; for (let c = -1; c < 2; c++) for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const X = i + a, Y = j + b, Z = k + c, u = X + h(X, Y, Z, p, s) - x, v = Y + h(X, Y, Z, p, s + 1) - y, w = Z + h(X, Y, Z, p, s + 2) - z; m = Math.min(m, u * u + v * v + w * w); } return 1 - Math.min(1, Math.sqrt(m)); };
  for (let z = 0, k = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++, k += 2) { const a = x / N, b = y / N, c = z / N; const p = vn(a * 4, b * 4, c * 4, 4, 1) * .55 + vn(a * 8, b * 8, c * 8, 8, 2) * .3 + vn(a * 16, b * 16, c * 16, 16, 3) * .15, w = wo(a * 4, b * 4, c * 4, 4, 5) * .6 + wo(a * 8, b * 8, c * 8, 8, 9) * .4; d[k] = Math.max(0, Math.min(255, (p * .55 + w * .55 - .1) * 255)); d[k + 1] = (wo(a * 8, b * 8, c * 8, 8, 21) * .6 + vn(a * 16, b * 16, c * 16, 16, 31) * .4) * 255; }
  const t = new THREE.Data3DTexture(d, N, N, N); t.format = THREE.RGFormat; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t;
}
const VS = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }';
export const FSQ = { cam: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene: new THREE.Scene(), mesh: new THREE.Mesh(new THREE.PlaneGeometry(2, 2)) }; FSQ.scene.add(FSQ.mesh); FSQ.mesh.frustumCulled = false;
export function pass(r, m, t) { FSQ.mesh.material = m; r.setRenderTarget(t); r.render(FSQ.scene, FSQ.cam); }
export class Clouds {
  constructor() {
    this.p = { cov: 0, base: 1000, top: 2000, storm: 0 }; this.mat = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, defines: { STEPS: 28, LSTEPS: 3 }, uniforms: { ...U, tDepth: { value: null }, tN: { value: null }, uInv: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() }, uBase: { value: 1000 }, uTop: { value: 2000 }, uCv: { value: .4 }, uOff: { value: new THREE.Vector2() }, uNearZ: { value: 1 }, uFarZ: { value: 1e5 }, uFlashC: { value: 0 }, uMaxD: { value: 60000 }, uCirrus: { value: .3 }, uF: { value: 0 } }, vertexShader: VS,
      fragmentShader: `precision highp sampler3D; varying vec2 vUv; uniform sampler2D tDepth; uniform sampler3D tN; uniform mat4 uInv; uniform vec3 uCam,uSun,uSunCol,uHor,uHorS,uZen; uniform float uBase,uTop,uCv,uAlt,uNearZ,uFarZ,uTime,uFlashC,uMaxD,uNight,uCirrus,uF; uniform vec2 uOff;
const float R2=12742000.;
float cover(vec2 q){ return texture(tN,vec3(q/29000.,.37)).r*.6+texture(tN,vec3(q.yx/9000.,.81)).r*.4; }
float dens(vec3 p,float alt,bool fine){ float h=(alt-uBase)/(uTop-uBase); if(h<0.||h>1.) return 0.; vec2 q=p.xz+uOff; float cv=cover(q); float tall=clamp((uTop-uBase)/3000.,0.,1.); float prof=smoothstep(0.,.1,h)*smoothstep(1.,mix(.35,.65,tall),h); float th=mix(.78,.2,pow(uCv,.75)); float c=clamp((cv-th)*3.6,0.,1.); if(c<=0.) return 0.; float n=texture(tN,vec3(q.x,alt*1.25,q.y)/3300.).r; float d=n-(1.-c*prof)*.72-.08; if(d<=0.) return 0.; if(fine) d-=texture(tN,vec3(q.x,alt,q.y)/720.).g*.17*(1.-d); return clamp(d*3.2,0.,1.); }
void main(){ float z=texture2D(tDepth,vUv).r; vec4 c=uInv*vec4(vUv*2.-1.,.5,1.); vec3 rd=normalize(c.xyz/c.w-uCam); float sd=1e9; if(z<1.){ vec4 e=uInv*vec4(vUv*2.-1.,z*2.-1.,1.); sd=length(e.xyz/e.w-uCam); if(sd<140.) sd=1e9; }
 float ca=uAlt+uCam.y; float up=rd.y; float hz=1.-rd.y*rd.y; // altitude ao longo do raio: ca + t*up + t²*hz/R2
 vec2 r1,r2; float A=hz/R2; float t0=0.,t1=0.; 
 #define ROOT(H,o) { float C=ca-(H); float D=up*up-4.*A*C; o=vec2(-1.); if(A<1e-12){ float t=-C/up; o=vec2(t); } else if(D>0.){ float s=sqrt(D); o=vec2((-up-s)/(2.*A),(-up+s)/(2.*A)); } }
 ROOT(uBase,r1) ROOT(uTop,r2)
 if(ca<uBase){ t0=r1.y; t1=r2.y; } else if(ca>uTop){ if(r2.x<0.&&r2.y<0.){t0=1.;t1=0.;} else { t0=r2.x>0.?r2.x:1e9; t1=r1.x>0.?r1.x:r2.y; if(r2.x<=0.) t1=-1.; } } else { t0=0.; t1=r1.x>0.?r1.x:r2.y; }
 vec4 o=vec4(0.); t1=min(t1,min(sd,uMaxD)); float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 if(t1>t0&&uCv>.03){ float L=t1-t0; float mu=dot(rd,uSun); float ph=mix(.55+.45*mu*mu,1.9*pow(max(mu,0.),9.)+.25,.42); float T=1.; vec3 S=vec3(0.); float dtw=0.; float pt=0.; vec3 amb=mix(uHor,uZen,.35)*1.25; float w=0.;
  float k=L>9000.?1.7:1.15;
  for(int i=0;i<STEPS;i++){ float f=pow((float(i)+j)/float(STEPS),k); float t=t0+L*f; float ds=L*(pow((float(i)+1.)/float(STEPS),k)-pow(float(i)/float(STEPS),k)); vec3 p=uCam+rd*t; float alt=uAlt+p.y+dot(p.xz-uCam.xz,p.xz-uCam.xz)/R2; float d=dens(p,alt,t<16000.); if(d>.004){ float od=0.; float ls=(uTop-uBase)*.13+30.; for(int q=1;q<=LSTEPS;q++){ float lt=ls*float(q)*float(q)*.55; vec3 lp=p+uSun*lt; od+=dens(lp,alt+uSun.y*lt,false)*ls*float(q); } float h=clamp((alt-uBase)/(uTop-uBase),0.,1.); float b=exp(-od*.0042)*.75+exp(-od*.0009)*.25; vec3 sc=uSunCol*b*ph*2.7*(1.-.6*exp(-d*9.))+amb*(.38+.62*h)*(1.-.25*d)+uFlashC*vec3(.7,.75,1.)*1.6; float a=1.-exp(-d*ds*.021); S+=T*a*sc; dtw+=T*a*t; w+=T*a; T*=1.-a; if(T<.015) break; } }
  float al=1.-T; if(w>0.){ float t=dtw/w; float fg=1.-exp(-t/42000.); vec3 fc=mix(uHor,uHorS,pow(max(mu,0.),5.)*.8); S=mix(S,fc*al,fg); al*=1.-smoothstep(uMaxD*.7,uMaxD,t)*.9; S*=al/max(1.-T,1e-3); } o=vec4(S,al); }
 // cirros altos (camada fina a 9500 m)
 if(uCirrus>.01&&ca<9400.&&sd>5e8&&up>.0){ vec2 rc; ROOT(9500.,rc) float t=rc.y; if(t>0.){ vec2 q=(uCam+rd*t).xz+uOff*1.3; float n=texture(tN,vec3(q.x/52000.,.2,q.y/17000.)).r*.65+texture(tN,vec3(q.x/16000.,.6,q.y/5200.)).g*.35; float a=smoothstep(.52,.85,n)*uCirrus*exp(-t/110000.); o+=(1.-o.a)*vec4((uSunCol*.9+uHor*.5)*a,a); } }
 gl_FragColor=o; }` });
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }); this.on = true; this.f = 0;
  }
  setQuality(q) { this.on = q.clouds > 0; this.scale = q.cloudRes; if (this.on) { this.mat.uniforms.tN.value ||= noise3D(48); this.mat.defines.STEPS = q.clouds; this.mat.defines.LSTEPS = q.cloudL; this.mat.uniforms.uMaxD.value = q.cloudD; this.mat.needsUpdate = true; } }
  resize(w, h) { this.rt.setSize(Math.max(8, w * this.scale | 0), Math.max(8, h * this.scale | 0)); }
  render(r, cam, depth, wx, elev, off, dt) {
    const p = this.p, k = this.init ? Math.min(1, dt * .25) : 1; this.init = true; p.cov += (wx.cov - p.cov) * k; p.base += (wx.base + elev - p.base) * k; p.top += (wx.top + elev - p.top) * k; const u = this.mat.uniforms; u.tDepth.value = depth; u.uInv.value.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse); u.uCam.value.copy(cam.position); u.uBase.value = p.base; u.uTop.value = Math.max(p.top, p.base + 250); u.uCv.value = p.cov; u.uOff.value.set(off[0] % 7.2e6, off[1] % 7.2e6); u.uCirrus.value = .25 + p.cov * .3; if (p.cov < .03 && u.uCirrus.value < .01) return false; pass(r, this.mat, this.rt); return true;
  }
  dispose() { this.rt.dispose(); this.mat.dispose(); this.mat.uniforms.tN.value?.dispose(); }
}
