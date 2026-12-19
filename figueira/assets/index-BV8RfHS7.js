(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,D=1018,O=1020,k=35902,A=35899,j=1021,M=1022,N=1023,ee=1026,P=1027,te=1028,ne=1029,re=1030,ie=1031,ae=1033,oe=33776,se=33777,ce=33778,F=33779,I=35840,le=35841,ue=35842,de=35843,fe=36196,pe=37492,me=37496,he=37488,ge=37489,_e=37490,ve=37491,ye=37808,be=37809,xe=37810,Se=37811,Ce=37812,we=37813,Te=37814,Ee=37815,De=37816,Oe=37817,ke=37818,Ae=37819,je=37820,Me=37821,L=36492,Ne=36494,Pe=36495,Fe=36283,R=36284,Ie=36285,Le=36286,Re=2300,ze=2301,Be=2302,Ve=2303,He=2400,Ue=2401,We=2402,Ge=3200,Ke=`srgb`,qe=`srgb-linear`,Je=`linear`,Ye=`srgb`,Xe=7680,Ze=35044,Qe=2e3;function $e(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function et(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function nt(){let e=tt(`canvas`);return e.style.display=`block`,e}var rt={};function it(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function at(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=at(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function ot(...e){e=at(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function st(...e){let t=e.join(` `);t in rt||(rt[t]=!0,z(...e))}function ct(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var lt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ut=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},dt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ft=1234567,pt=Math.PI/180,mt=180/Math.PI;function ht(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(dt[e&255]+dt[e>>8&255]+dt[e>>16&255]+dt[e>>24&255]+`-`+dt[t&255]+dt[t>>8&255]+`-`+dt[t>>16&15|64]+dt[t>>24&255]+`-`+dt[n&63|128]+dt[n>>8&255]+`-`+dt[n>>16&255]+dt[n>>24&255]+dt[r&255]+dt[r>>8&255]+dt[r>>16&255]+dt[r>>24&255]).toLowerCase()}function gt(e,t,n){return Math.max(t,Math.min(n,e))}function _t(e,t){return(e%t+t)%t}function vt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function yt(e,t,n){return e===t?0:(n-e)/(t-e)}function bt(e,t,n){return(1-n)*e+n*t}function xt(e,t,n,r){return bt(e,t,1-Math.exp(-n*r))}function St(e,t=1){return t-Math.abs(_t(e,t*2)-t)}function Ct(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function wt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Tt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Et(e,t){return e+Math.random()*(t-e)}function Dt(e){return e*(.5-Math.random())}function Ot(e){e!==void 0&&(ft=e);let t=ft+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kt(e){return e*pt}function At(e){return e*mt}function jt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Mt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Nt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Pt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ft(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function It(e,t){if(t.constructor===Float32Array)return e;let n=Ft(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Lt(e,t){if(t.constructor===Float32Array)return e;let n=Ft(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Rt={DEG2RAD:pt,RAD2DEG:mt,generateUUID:ht,clamp:gt,euclideanModulo:_t,mapLinear:vt,inverseLerp:yt,lerp:bt,damp:xt,pingpong:St,smoothstep:Ct,smootherstep:wt,randInt:Tt,randFloat:Et,randFloatSpread:Dt,seededRandom:Ot,degToRad:kt,radToDeg:At,isPowerOfTwo:jt,ceilPowerOfTwo:Mt,floorPowerOfTwo:Nt,setQuaternionFromProperEuler:Pt,normalize:Lt,denormalize:It};o=Symbol.iterator;var B=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=B,e.prototype.isVector2=!0;var zt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var V=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bt.copy(this).projectOnVector(e),this.sub(Bt)}reflect(e){return this.sub(Bt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=V,t.prototype.isVector3=!0;var Bt=new V,Vt=new zt,Ht=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return st(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ut.makeScale(e,t)),this}rotate(e){return st(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ut.makeRotation(-e)),this}translate(e,t){return st(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ut.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=Ht,n.prototype.isMatrix3=!0;var Ut=new Ht,Wt=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gt=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kt(){let e={enabled:!0,workingColorSpace:qe,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Jt(e.r),e.g=Jt(e.g),e.b=Jt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Yt(e.r),e.g=Yt(e.g),e.b=Yt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Je:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[qe]:{primaries:t,whitePoint:r,transfer:Je,toXYZ:Wt,fromXYZ:Gt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:r,transfer:Ye,toXYZ:Wt,fromXYZ:Gt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),e}var qt=Kt();function Jt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Yt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Xt,Zt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xt===void 0&&(Xt=tt(`canvas`)),Xt.width=e.width,Xt.height=e.height;let t=Xt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Xt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Jt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Jt(t[e]/255)*255):t[e]=Jt(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Qt=0,$t=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qt++}),this.uuid=ht(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(en(r[t].image)):e.push(en(r[t]))}else e=en(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function en(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Zt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var tn=0,nn=new V,rn=class e extends ut{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=N,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tn++}),this.uuid=ht(),this.name=``,this.source=new $t(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nn).x}get height(){return this.source.getSize(nn).y}get depth(){return this.source.getSize(nn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null,rn.DEFAULT_MAPPING=300,rn.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var an=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=an,r.prototype.isVector4=!0;var on=class extends ut{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new $t(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},sn=class extends on{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cn=class extends rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ln=class extends rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},H=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/un.setFromMatrixColumn(e,0).length(),i=1/un.setFromMatrixColumn(e,1).length(),a=1/un.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fn,e,pn)}lookAt(e,t,n){let r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),mn.crossVectors(n,gn),mn.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),mn.crossVectors(n,gn)),mn.normalize(),hn.crossVectors(gn,mn),r[0]=mn.x,r[4]=hn.x,r[8]=gn.x,r[1]=mn.y,r[5]=hn.y,r[9]=gn.y,r[2]=mn.z,r[6]=hn.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=un.set(r[0],r[1],r[2]).length(),o=un.set(r[4],r[5],r[6]).length(),s=un.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dn.copy(this);let c=1/a,l=1/o,u=1/s;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=l,dn.elements[5]*=l,dn.elements[6]*=l,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,t.setFromRotationMatrix(dn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Qe,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Qe,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=H,i.prototype.isMatrix4=!0;var un=new V,dn=new H,fn=new V(0,0,0),pn=new V(1,1,1),mn=new V,hn=new V,gn=new V,_n=new H,vn=new zt,yn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-gt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(gt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _n.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_n,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vn.setFromEuler(this),this.setFromQuaternion(vn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER=`XYZ`;var bn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xn=0,Sn=new V,Cn=new zt,wn=new H,Tn=new V,En=new V,Dn=new V,On=new zt,kn=new V(1,0,0),An=new V(0,1,0),jn=new V(0,0,1),Mn={type:`added`},Nn={type:`removed`},Pn={type:`childadded`,child:null},Fn={type:`childremoved`,child:null},In=class e extends ut{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xn++}),this.uuid=ht(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new yn,r=new zt,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new H},normalMatrix:{value:new Ht}}),this.matrix=new H,this.matrixWorld=new H,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cn.setFromAxisAngle(e,t),this.quaternion.multiply(Cn),this}rotateOnWorldAxis(e,t){return Cn.setFromAxisAngle(e,t),this.quaternion.premultiply(Cn),this}rotateX(e){return this.rotateOnAxis(kn,e)}rotateY(e){return this.rotateOnAxis(An,e)}rotateZ(e){return this.rotateOnAxis(jn,e)}translateOnAxis(e,t){return Sn.copy(e).applyQuaternion(this.quaternion),this.position.add(Sn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kn,e)}translateY(e){return this.translateOnAxis(An,e)}translateZ(e){return this.translateOnAxis(jn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tn.copy(e):Tn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),En.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(En,Tn,this.up):wn.lookAt(Tn,En,this.up),this.quaternion.setFromRotationMatrix(wn),r&&(wn.extractRotation(r.matrixWorld),Cn.setFromRotationMatrix(wn),this.quaternion.premultiply(Cn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(ot(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mn),Pn.child=e,this.dispatchEvent(Pn),Pn.child=null):ot(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nn),Fn.child=e,this.dispatchEvent(Fn),Fn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mn),Pn.child=e,this.dispatchEvent(Pn),Pn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(En,e,Dn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(En,On,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};In.DEFAULT_UP=new V(0,1,0),In.DEFAULT_MATRIX_AUTO_UPDATE=!0,In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=class extends In{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Rn={type:`move`},zn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Vn={h:0,s:0,l:0},Hn={h:0,s:0,l:0};function Un(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ke){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=qt.workingColorSpace){return this.r=e,this.g=t,this.b=n,qt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=qt.workingColorSpace){if(e=_t(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Un(i,r,e+1/3),this.g=Un(i,r,e),this.b=Un(i,r,e-1/3)}return qt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ke){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ke){let n=Bn[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jt(e.r),this.g=Jt(e.g),this.b=Jt(e.b),this}copyLinearToSRGB(e){return this.r=Yt(e.r),this.g=Yt(e.g),this.b=Yt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ke){return qt.workingToColorSpace(Wn.copy(this),e),Math.round(gt(Wn.r*255,0,255))*65536+Math.round(gt(Wn.g*255,0,255))*256+Math.round(gt(Wn.b*255,0,255))}getHexString(e=Ke){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qt.workingColorSpace){qt.workingToColorSpace(Wn.copy(this),t);let n=Wn.r,r=Wn.g,i=Wn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=qt.workingColorSpace){return qt.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=Ke){qt.workingToColorSpace(Wn.copy(this),e);let t=Wn.r,n=Wn.g,r=Wn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Hn);let n=bt(Vn.h,Hn.h,t),r=bt(Vn.s,Hn.s,t),i=bt(Vn.l,Hn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new U;U.NAMES=Bn;var Gn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Kn=class extends In{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new V,Jn=new V,Yn=new V,Xn=new V,Zn=new V,Qn=new V,$n=new V,er=new V,tr=new V,nr=new V,rr=new an,ir=new an,ar=new an,or=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),qn.subVectors(e,t),r.cross(qn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){qn.subVectors(r,t),Jn.subVectors(n,t),Yn.subVectors(e,t);let a=qn.dot(qn),o=qn.dot(Jn),s=qn.dot(Yn),c=Jn.dot(Jn),l=Jn.dot(Yn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Xn)!==null&&Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Xn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Xn.x),s.addScaledVector(a,Xn.y),s.addScaledVector(o,Xn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return rr.setScalar(0),ir.setScalar(0),ar.setScalar(0),rr.fromBufferAttribute(e,t),ir.fromBufferAttribute(e,n),ar.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(rr,i.x),a.addScaledVector(ir,i.y),a.addScaledVector(ar,i.z),a}static isFrontFacing(e,t,n,r){return qn.subVectors(n,t),Jn.subVectors(e,t),qn.cross(Jn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),qn.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Zn.subVectors(r,n),Qn.subVectors(i,n),er.subVectors(e,n);let s=Zn.dot(er),c=Qn.dot(er);if(s<=0&&c<=0)return t.copy(n);tr.subVectors(e,r);let l=Zn.dot(tr),u=Qn.dot(tr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Zn,a);nr.subVectors(e,i);let f=Zn.dot(nr),p=Qn.dot(nr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Qn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return $n.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector($n,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Zn,a).addScaledVector(Qn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sr=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(lr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(lr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=lr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,lr):lr.fromBufferAttribute(r,t),lr.applyMatrix4(e.matrixWorld),this.expandByPoint(lr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,lr),lr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_r),vr.subVectors(this.max,_r),dr.subVectors(e.a,_r),fr.subVectors(e.b,_r),pr.subVectors(e.c,_r),mr.subVectors(fr,dr),hr.subVectors(pr,fr),gr.subVectors(dr,pr);let t=[0,-mr.z,mr.y,0,-hr.z,hr.y,0,-gr.z,gr.y,mr.z,0,-mr.x,hr.z,0,-hr.x,gr.z,0,-gr.x,-mr.y,mr.x,0,-hr.y,hr.x,0,-gr.y,gr.x,0];return!xr(t,dr,fr,pr,vr)||(t=[1,0,0,0,1,0,0,0,1],!xr(t,dr,fr,pr,vr))?!1:(yr.crossVectors(mr,hr),t=[yr.x,yr.y,yr.z],xr(t,dr,fr,pr,vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cr=[new V,new V,new V,new V,new V,new V,new V,new V],lr=new V,ur=new sr,dr=new V,fr=new V,pr=new V,mr=new V,hr=new V,gr=new V,_r=new V,vr=new V,yr=new V,br=new V;function xr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){br.fromArray(e,a);let o=i.x*Math.abs(br.x)+i.y*Math.abs(br.y)+i.z*Math.abs(br.z),s=t.dot(br),c=n.dot(br),l=r.dot(br);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sr=new V,Cr=new B,wr=0,Tr=class extends ut{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ze,this.updateRanges=[],this.gpuType=w,this.version=0,this._normalizationScale=e===void 0?void 0:Ft(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyMatrix3(e),this.setXY(t,Cr.x,Cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXYZ(t,Sr.x,Sr.y,Sr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix4(e),this.setXYZ(t,Sr.x,Sr.y,Sr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyNormalMatrix(e),this.setXYZ(t,Sr.x,Sr.y,Sr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.transformDirection(e),this.setXYZ(t,Sr.x,Sr.y,Sr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?It(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Lt(e,this.array):Math.round(e*t)}},Er=class extends Tr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Dr=class extends Tr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends Tr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Or=new sr,kr=new V,Ar=new V,jr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Or.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(kr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ar.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(Ar)),this.expandByPoint(kr.copy(e.center).sub(Ar))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mr=0,Nr=new H,Pr=new In,Fr=new V,Ir=new sr,Lr=new sr,Rr=new V,zr=class e extends ut{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mr++}),this.uuid=ht(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new($e(e)?Dr:Er)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Ht().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nr.makeRotationFromQuaternion(e),this.applyMatrix4(Nr),this}rotateX(e){return Nr.makeRotationX(e),this.applyMatrix4(Nr),this}rotateY(e){return Nr.makeRotationY(e),this.applyMatrix4(Nr),this}rotateZ(e){return Nr.makeRotationZ(e),this.applyMatrix4(Nr),this}translate(e,t,n){return Nr.makeTranslation(e,t,n),this.applyMatrix4(Nr),this}scale(e,t,n){return Nr.makeScale(e,t,n),this.applyMatrix4(Nr),this}lookAt(e){return Pr.lookAt(e),Pr.updateMatrix(),this.applyMatrix4(Pr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)ot(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ir.setFromBufferAttribute(n),this.morphTargetsRelative?(Rr.addVectors(this.boundingBox.min,Ir.min),this.boundingBox.expandByPoint(Rr),Rr.addVectors(this.boundingBox.max,Ir.max),this.boundingBox.expandByPoint(Rr)):(this.boundingBox.expandByPoint(Ir.min),this.boundingBox.expandByPoint(Ir.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)ot(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(Ir.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Lr.setFromBufferAttribute(n),this.morphTargetsRelative?(Rr.addVectors(Ir.min,Lr.min),Ir.expandByPoint(Rr),Rr.addVectors(Ir.max,Lr.max),Ir.expandByPoint(Rr)):(Ir.expandByPoint(Lr.min),Ir.expandByPoint(Lr.max))}Ir.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Rr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Rr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Rr.fromBufferAttribute(a,t),o&&(Fr.fromBufferAttribute(e,t),Rr.add(Fr)),r=Math.max(r,n.distanceToSquared(Rr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ot(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Tr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Tr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rr.fromBufferAttribute(e,t),Rr.normalize(),e.setXYZ(t,Rr.x,Rr.y,Rr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Tr(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Br=new V,Vr=new V,Hr=new Ht,Ur=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Br.subVectors(n,t).cross(Vr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Br),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hr.getNormalMatrix(e),r=this.coplanarPoint(Br).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wr=0,Gr=class extends ut{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wr++}),this.uuid=ht(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xe,this.stencilZFail=Xe,this.stencilZPass=Xe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ur().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Kr=new V,qr=new V,Jr=new V,Yr=new V,Xr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kr.copy(this.origin).addScaledVector(this.direction,t),Kr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){qr.copy(e).add(t).multiplyScalar(.5),Jr.copy(t).sub(e).normalize(),Yr.copy(this.origin).sub(qr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Jr),o=Yr.dot(this.direction),s=-Yr.dot(Jr),c=Yr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(qr).addScaledVector(Jr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Kr.subVectors(e.center,this.origin);let n=Kr.dot(this.direction),r=Kr.dot(Kr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Kr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,re=E-P*D,ie=O-ee*A,ae=k-P*A,oe=j-ee*N,se=M-P*N,ce=oe*ae-se*ie,F=ne*se-re*oe,I=ie*re-ae*ne;if(r){if(ce<0||F<0||I<0)return null}else if((ce<0||F<0||I<0)&&(ce>0||F>0||I>0))return null;let le=ce+F+I;if(le===0)return null;let ue=te*(ce*D+F*A+I*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zr=class extends Gr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qr=new H,$r=new Xr,ei=new jr,ti=new V,ni=new V,ri=new V,ii=new V,ai=new V,oi=new V,si=new V,ci=new V,G=class extends In{constructor(e=new zr,t=new Zr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){oi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ai.fromBufferAttribute(s,e),a?oi.addScaledVector(ai,r):oi.addScaledVector(ai.sub(t),r))}t.add(oi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ei.copy(n.boundingSphere),ei.applyMatrix4(i),$r.copy(e.ray).recast(e.near),ei.containsPoint($r.origin)===!1&&($r.intersectSphere(ei,ti)===null||$r.origin.distanceToSquared(ti)>(e.far-e.near)**2)||(Qr.copy(i).invert(),$r.copy(e.ray).applyMatrix4(Qr),(n.boundingBox===null||$r.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,$r)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ui(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ui(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ui(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ui(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function li(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ci.copy(s),ci.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ci);return l<n.near||l>n.far?null:{distance:l,point:ci.clone(),object:e}}function ui(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ni),e.getVertexPosition(c,ri),e.getVertexPosition(l,ii);let u=li(e,t,n,r,ni,ri,ii,si);if(u){let e=new V;or.getBarycoord(si,ni,ri,ii,e),i&&(u.uv=or.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=or.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=or.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};or.getNormal(ni,ri,ii,t.normal),u.face=t,u.barycoord=e}return u}var di=class extends rn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fi=class extends Tr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pi=new H,mi=new H,hi=[],gi=new sr,_i=new H,vi=new G,yi=new jr,bi=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,_i)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pi),gi.copy(e.boundingBox).applyMatrix4(pi),this.boundingBox.union(gi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pi),yi.copy(e.boundingSphere).applyMatrix4(pi),this.boundingSphere.union(yi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vi.geometry=this.geometry,vi.material=this.material,vi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yi.copy(this.boundingSphere),yi.applyMatrix4(n),e.ray.intersectsSphere(yi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,pi),mi.multiplyMatrices(n,pi),vi.matrixWorld=mi,vi.raycast(e,hi);for(let e=0,n=hi.length;e<n;e++){let n=hi[e];n.instanceId=i,n.object=this,t.push(n)}hi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new di(new Float32Array(r*this.count),r,this.count,te,w));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xi=new jr,Si=new B(.5,.5),Ci=new V,wi=class{constructor(e=new Ur,t=new Ur,n=new Ur,r=new Ur,i=new Ur,a=new Ur){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qe,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){return xi.center.set(0,0,0),xi.radius=.7071067811865476+Si.distanceTo(e.center),xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ci.x=r.normal.x>0?e.max.x:e.min.x,Ci.y=r.normal.y>0?e.max.y:e.min.y,Ci.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ci)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ti=new H,Ei=class e{constructor(){this.coordinateSystem=Qe,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ti.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new wi),n[e].setFromProjectionMatrix(Ti,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new wi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Di=class extends Gr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Oi=new V,ki=new V,Ai=new H,ji=new Xr,Mi=new jr,Ni=new V,Pi=new V,Fi=class extends In{constructor(e=new zr,t=new Di){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Oi.fromBufferAttribute(t,e-1),ki.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Oi.distanceTo(ki);e.setAttribute(`lineDistance`,new W(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mi.copy(n.boundingSphere),Mi.applyMatrix4(r),Mi.radius+=i,e.ray.intersectsSphere(Mi)===!1)return;Ai.copy(r).invert(),ji.copy(e.ray).applyMatrix4(Ai);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ii(this,e,ji,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ii(this,e,ji,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ii(this,e,ji,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ii(this,e,ji,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ii(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Oi.fromBufferAttribute(s,i),ki.fromBufferAttribute(s,a),n.distanceSqToSegment(Oi,ki,Ni,Pi)>r)return;Ni.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ni);if(!(c<t.near||c>t.far))return{distance:c,point:Pi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Li=new V,Ri=new V,zi=class extends Fi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Li.fromBufferAttribute(t,e),Ri.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Li.distanceTo(Ri);e.setAttribute(`lineDistance`,new W(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Bi=class extends Gr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vi=new H,Hi=new Xr,Ui=new jr,Wi=new V,Gi=class extends In{constructor(e=new zr,t=new Bi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ui.copy(n.boundingSphere),Ui.applyMatrix4(r),Ui.radius+=i,e.ray.intersectsSphere(Ui)===!1)return;Vi.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(Vi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Wi.fromBufferAttribute(l,n),Ki(Wi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Wi.fromBufferAttribute(l,a),Ki(Wi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ki(e,t,n,r,i,a,o){let s=Hi.distanceSqToPoint(e);if(s<n){let n=new V;Hi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var qi=class extends rn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ji=class extends rn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yi=class extends rn{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=ee,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $t(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xi=class extends Yi{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=ee){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zi=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},K=class e extends zr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Qi=class e extends zr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new W(o,3)),this.setAttribute(`normal`,new W(s,3)),this.setAttribute(`uv`,new W(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},$i=class e extends zr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`normal`,new W(o,3)),this.setAttribute(`uv`,new W(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},q=class e extends zr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ea=class e extends q{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ta=class e extends zr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},na=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new B:new V);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new H;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(gt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(gt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ra=class extends na{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ia=class extends ra{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function aa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var oa=new V,sa=new V,ca=new aa,la=new aa,ua=new aa,da=class extends na{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(sa.subVectors(r[0],r[1]).add(r[0]),c=sa);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(oa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=oa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ca.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),la.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ua.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ca.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),la.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ua.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ca.calc(s),la.calc(s),ua.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function pa(e,t){let n=1-e;return n*n*t}function ma(e,t){return 2*(1-e)*e*t}function ha(e,t){return e*e*t}function ga(e,t,n,r){return pa(e,t)+ma(e,n)+ha(e,r)}function _a(e,t){let n=1-e;return n*n*n*t}function va(e,t){let n=1-e;return 3*n*n*e*t}function ya(e,t){return 3*(1-e)*e*e*t}function ba(e,t){return e*e*e*t}function xa(e,t,n,r,i){return _a(e,t)+va(e,n)+ya(e,r)+ba(e,i)}var Sa=class extends na{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,r.x,i.x,a.x,o.x),xa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends na{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,r.x,i.x,a.x,o.x),xa(e,r.y,i.y,a.y,o.y),xa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wa=class extends na{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends na{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends na{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ga(e,r.x,i.x,a.x),ga(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends na{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ga(e,r.x,i.x,a.x),ga(e,r.y,i.y,a.y),ga(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends na{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(fa(o,s.x,c.x,l.x,u.x),fa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},ka=Object.freeze({__proto__:null,ArcCurve:ia,CatmullRomCurve3:da,CubicBezierCurve:Sa,CubicBezierCurve3:Ca,EllipseCurve:ra,LineCurve:wa,LineCurve3:Ta,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:Da,SplineCurve:Oa}),Aa=class extends na{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ka[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ka[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ja=class extends Aa{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wa(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Ea(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Sa(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Oa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ra(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ma=class extends ja{constructor(e){super(e),this.uuid=ht(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ja().fromJSON(n))}return this}};function Na(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Pa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Va(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ia(a,o,n,s,c,l,0),o}function Pa(e,t,n,r,i){let a;if(i===fo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=co(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=co(i/r|0,e[i],e[i+1],a);return a&&eo(a,a.next)&&(lo(a),a=a.next),a}function Fa(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(eo(n,n.next)||$a(n.prev,n,n.next)===0)){if(lo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ia(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ka(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ra(e,r,i,a):La(e))t.push(c.i,e.i,l.i),lo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=za(Fa(e),t),Ia(e,t,n,r,i,a,2)):o===2&&Ba(e,t,n,r,i,a):Ia(Fa(e),t,n,r,i,a,1);break}}}function La(e){let t=e.prev,n=e,r=e.next;if($a(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Za(i,s,a,c,o,l,m.x,m.y)&&$a(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ra(e,t,n,r){let i=e.prev,a=e,o=e.next;if($a(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ja(p,m,t,n,r),v=Ja(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Za(s,u,c,d,l,f,y.x,y.y)&&$a(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Za(s,u,c,d,l,f,b.x,b.y)&&$a(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Za(s,u,c,d,l,f,y.x,y.y)&&$a(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Za(s,u,c,d,l,f,b.x,b.y)&&$a(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function za(e,t){let n=e;do{let r=n.prev,i=n.next.next;!eo(r,i)&&to(r,n,n.next,i)&&ao(r,i)&&ao(i,r)&&(t.push(r.i,n.i,i.i),lo(n),lo(n.next),n=e=i),n=n.next}while(n!==e);return Fa(n)}function Ba(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Qa(o,e)){let s=so(o,e);o=Fa(o,o.next),s=Fa(s,s.next),Ia(o,t,n,r,i,a,0),Ia(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Va(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Pa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ya(o))}i.sort(Ha);for(let e=0;e<i.length;e++)n=Ua(i[e],n);return n}function Ha(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ua(e,t){let n=Wa(e,t);if(!n)return t;let r=so(n,e);return Fa(r,r.next),Fa(n,n.next)}function Wa(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(eo(e,n))return n;do{if(eo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Xa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ao(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ga(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ga(e,t){return $a(e.prev,e,t.prev)<0&&$a(t.next,e,e.next)<0}function Ka(e,t,n,r){let i=e;do i.z===0&&(i.z=Ja(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,qa(i)}function qa(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ja(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ya(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Xa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Za(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Xa(e,t,n,r,i,a,o,s)}function Qa(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!io(e,t)&&(ao(e,t)&&ao(t,e)&&oo(e,t)&&($a(e.prev,e,t.prev)||$a(e,t.prev,t))||eo(e,t)&&$a(e.prev,e,e.next)>0&&$a(t.prev,t,t.next)>0)}function $a(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function eo(e,t){return e.x===t.x&&e.y===t.y}function to(e,t,n,r){let i=ro($a(e,t,n)),a=ro($a(e,t,r)),o=ro($a(n,r,e)),s=ro($a(n,r,t));return!!(i!==a&&o!==s||i===0&&no(e,n,t)||a===0&&no(e,r,t)||o===0&&no(n,e,r)||s===0&&no(n,t,r))}function no(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ro(e){return e>0?1:e<0?-1:0}function io(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&to(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ao(e,t){return $a(e.prev,e,e.next)<0?$a(e,t,e.next)>=0&&$a(e,e.prev,t)>=0:$a(e,t,e.prev)<0||$a(e,e.next,t)<0}function oo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function so(e,t){let n=uo(e.i,e.x,e.y),r=uo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function co(e,t,n,r){let i=uo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function lo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function uo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var po=class{static triangulate(e,t,n=2){return Na(e,t,n)}},mo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ho(e),go(n,e);let a=e.length;t.forEach(ho);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,go(n,t[e]);let o=po.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ho(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function go(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var _o=class e extends zr{constructor(e=new Ma([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new W(r,3)),this.setAttribute(`uv`,new W(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?vo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!mo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];mo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||ot(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let P;if(p===0)P=mo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=mo.triangulateShape(e,t)}let te=P.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}re(),ie();function re(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=P[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=P[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=P[e];se(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=P[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ie(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){F(e),F(t),F(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);I(o[0]),I(o[1]),I(o[2])}function ce(e,t,i,a){F(e),F(t),F(a),F(t),F(i),F(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);I(s[0]),I(s[1]),I(s[3]),I(s[1]),I(s[2]),I(s[3])}function F(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function I(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return yo(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ka[i.type]().fromJSON(i)),new e(r,t.options)}},vo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}};function yo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var bo=class e extends ta{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xo=class e extends zr{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=gt(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`uv`,new W(o,2)),this.setAttribute(`normal`,new W(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},So=class e extends zr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Co=class e extends zr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},wo=class e extends zr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function To(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Do(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Do(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Eo(e){let t={};for(let n=0;n<e.length;n++){let r=To(e[n]);for(let e in r)t[e]=r[e]}return t}function Do(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Oo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ko(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var Ao={clone:To,merge:Eo},jo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,No=class extends Gr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jo,this.fragmentShader=Mo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=To(e.uniforms),this.uniformsGroups=Oo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new an().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Ht().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new H().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Po=class extends No{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},J=class extends Gr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fo=class extends J{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return st(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){st(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Io=class extends Gr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ge,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lo=class extends Gr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ro(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function zo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Bo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Vo=class extends Bo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:He,endingEnd:He}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ue:i=e,o=2*t-n;break;case We:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ue:a=e,s=2*n-t;break;case We:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ho=class extends Bo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Uo=class extends Bo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Wo=class extends Bo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=qo(n,t,g,y,r);i[p]=Go(x,o,_,b,m)}return i}};function Go(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ko(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function qo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Go(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ko(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Jo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ro(t,this.TimeBufferType),this.values=Ro(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ro(e.times,Array),values:Ro(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),zo(e.settings)&&(n.settings={inTangents:Ro(e.settings.inTangents,Array),outTangents:Ro(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Re:t=this.InterpolantFactoryMethodDiscrete;break;case ze:t=this.InterpolantFactoryMethodLinear;break;case Be:t=this.InterpolantFactoryMethodSmooth;break;case Ve:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Re;case this.InterpolantFactoryMethodLinear:return ze;case this.InterpolantFactoryMethodSmooth:return Be;case this.InterpolantFactoryMethodBezier:return Ve}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;zo(this.settings)&&(Yo(this.settings.inTangents,e),Yo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;zo(this.settings)&&(Xo(this.settings.inTangents,e),Xo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(ot(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){ot(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){ot(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&et(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){ot(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Be,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,zo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Yo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Xo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Jo.prototype.ValueTypeName=``,Jo.prototype.TimeBufferType=Float32Array,Jo.prototype.ValueBufferType=Float32Array,Jo.prototype.DefaultInterpolation=ze;var Zo=class extends Jo{constructor(e,t,n){super(e,t,n)}};Zo.prototype.ValueTypeName=`bool`,Zo.prototype.ValueBufferType=Array,Zo.prototype.DefaultInterpolation=Re,Zo.prototype.InterpolantFactoryMethodLinear=void 0,Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Jo{constructor(e,t,n,r){super(e,t,n,r)}};Qo.prototype.ValueTypeName=`color`;var $o=class extends Jo{constructor(e,t,n,r){super(e,t,n,r)}};$o.prototype.ValueTypeName=`number`;var es=class extends Bo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)zt.slerpFlat(i,0,a,c-o,a,c,s);return i}},ts=class extends Jo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new es(this.times,this.values,this.getValueSize(),e)}};ts.prototype.ValueTypeName=`quaternion`,ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Jo{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName=`string`,ns.prototype.ValueBufferType=Array,ns.prototype.DefaultInterpolation=Re,ns.prototype.InterpolantFactoryMethodLinear=void 0,ns.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Jo{constructor(e,t,n,r){super(e,t,n,r)}};rs.prototype.ValueTypeName=`vector`;var is=class extends In{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},as=class extends is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},os=new H,ss=new V,cs=new V,ls=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=v,this.map=null,this.mapPass=null,this.matrix=new H,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ss.setFromMatrixPosition(e.matrixWorld),t.position.copy(ss),cs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cs),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){os.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(os,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(os)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},us=new V,ds=new zt,fs=new V,ps=class extends In{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new H,this.projectionMatrix=new H,this.projectionMatrixInverse=new H,this.coordinateSystem=Qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(us,ds,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(us,ds,fs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(us,ds,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(us,ds,fs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ms=new V,hs=new B,gs=new B,_s=class extends ps{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mt*2*Math.atan(Math.tan(pt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,hs,gs),t.subVectors(gs,hs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vs=class extends ls{constructor(){super(new _s(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=mt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ys=class extends is{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new vs}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},bs=class extends ls{constructor(){super(new _s(90,1,.5,500)),this.isPointLightShadow=!0}},xs=class extends is{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new bs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ss=class extends ps{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cs=class extends ls{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Cs}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ts=-90,Es=1,Ds=class extends In{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _s(Ts,Es,e,t);r.layers=this.layers,this.add(r);let i=new _s(Ts,Es,e,t);i.layers=this.layers,this.add(i);let a=new _s(Ts,Es,e,t);a.layers=this.layers,this.add(a);let o=new _s(Ts,Es,e,t);o.layers=this.layers,this.add(o);let s=new _s(Ts,Es,e,t);s.layers=this.layers,this.add(s);let c=new _s(Ts,Es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Os=class extends _s{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ks=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=As.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function As(){this._document.hidden===!1&&this.reset()}var js=`\\[\\]\\.:\\/`,Ms=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ns=`[^\\[\\]\\.:\\/]`,Ps=`[^`+js.replace(`\\.`,``)+`]`,Fs=`((?:WC+[\\/:])*)`.replace(`WC`,Ns),Is=`(WCOD+)?`.replace(`WCOD`,Ps),Ls=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ns),Rs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ns),zs=RegExp(`^`+Fs+Is+Ls+Rs+`$`),Bs=[`material`,`materials`,`bones`,`map`],Vs=class{constructor(e,t,n){let r=n||Hs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Hs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ms,``)}static parseTrackName(e){let t=zs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Bs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){ot(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){ot(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){ot(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){ot(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){ot(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){ot(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){ot(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){ot(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){ot(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){ot(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Hs.Composite=Vs,Hs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Hs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Hs.prototype.GetterByBindingType=[Hs.prototype._getValue_direct,Hs.prototype._getValue_array,Hs.prototype._getValue_arrayElement,Hs.prototype._getValue_toArray],Hs.prototype.SetterByBindingTypeAndVersioning=[[Hs.prototype._setValue_direct,Hs.prototype._setValue_direct_setNeedsUpdate,Hs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Hs.prototype._setValue_array,Hs.prototype._setValue_array_setNeedsUpdate,Hs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Hs.prototype._setValue_arrayElement,Hs.prototype._setValue_arrayElement_setNeedsUpdate,Hs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Hs.prototype._setValue_fromArray,Hs.prototype._setValue_fromArray_setNeedsUpdate,Hs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0;function Us(e,t,n,r){let i=Ws(r);switch(n){case j:return e*t;case te:case ne:return e*t/i.components*i.byteLength;case re:case ie:return e*t*2/i.components*i.byteLength;case M:return e*t*3/i.components*i.byteLength;case N:case ae:return e*t*4/i.components*i.byteLength;case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:case de:return Math.max(e,16)*Math.max(t,8)/4;case I:case ue:return Math.max(e,8)*Math.max(t,8)/2;case fe:case pe:case he:case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case me:case _e:case ve:case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case be:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case De:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Oe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ke:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ae:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case je:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Me:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case L:case Ne:case Pe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Fe:case R:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ie:case Le:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ws(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case D:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case k:case A:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Gs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ks(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var qs={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Y={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Js={basic:{uniforms:Eo([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:qs.meshbasic_vert,fragmentShader:qs.meshbasic_frag},lambert:{uniforms:Eo([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:qs.meshlambert_vert,fragmentShader:qs.meshlambert_frag},phong:{uniforms:Eo([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qs.meshphong_vert,fragmentShader:qs.meshphong_frag},standard:{uniforms:Eo([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qs.meshphysical_vert,fragmentShader:qs.meshphysical_frag},toon:{uniforms:Eo([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new U(0)}}]),vertexShader:qs.meshtoon_vert,fragmentShader:qs.meshtoon_frag},matcap:{uniforms:Eo([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:qs.meshmatcap_vert,fragmentShader:qs.meshmatcap_frag},points:{uniforms:Eo([Y.points,Y.fog]),vertexShader:qs.points_vert,fragmentShader:qs.points_frag},dashed:{uniforms:Eo([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qs.linedashed_vert,fragmentShader:qs.linedashed_frag},depth:{uniforms:Eo([Y.common,Y.displacementmap]),vertexShader:qs.depth_vert,fragmentShader:qs.depth_frag},normal:{uniforms:Eo([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:qs.meshnormal_vert,fragmentShader:qs.meshnormal_frag},sprite:{uniforms:Eo([Y.sprite,Y.fog]),vertexShader:qs.sprite_vert,fragmentShader:qs.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qs.background_vert,fragmentShader:qs.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:qs.backgroundCube_vert,fragmentShader:qs.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qs.cube_vert,fragmentShader:qs.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qs.equirect_vert,fragmentShader:qs.equirect_frag},distance:{uniforms:Eo([Y.common,Y.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qs.distance_vert,fragmentShader:qs.distance_frag},shadow:{uniforms:Eo([Y.lights,Y.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:qs.shadow_vert,fragmentShader:qs.shadow_frag}};Js.physical={uniforms:Eo([Js.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:qs.meshphysical_vert,fragmentShader:qs.meshphysical_frag};var Ys={r:0,b:0,g:0},Xs=new H,Zs=new Ht;Zs.set(-1,0,0,0,1,0,0,0,1);function Qs(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new K(1,1,1),new No({name:`BackgroundCubeMaterial`,uniforms:To(Js.backgroundCube.uniforms),vertexShader:Js.backgroundCube.vertexShader,fragmentShader:Js.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Xs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Zs),l.material.toneMapped=qt.getTransfer(i.colorSpace)!==Ye,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new So(2,2),new No({name:`BackgroundMaterial`,uniforms:To(Js.background.uniforms),vertexShader:Js.background.vertexShader,fragmentShader:Js.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=qt.getTransfer(i.colorSpace)!==Ye,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ys,ko(e)),n.buffers.color.setClear(Ys.r,Ys.g,Ys.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function $s(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ec(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function tc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function nc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ur,s=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var rc=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new qi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new K(5,5,5),i=new No({name:`CubemapFromEquirect`,uniforms:To(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new Ds(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ic=256,ac=3,oc=20,sc=256,cc=16,lc=3,uc=new V,dc=new U,fc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new G(new K(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=uc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(dc));let h=new Ds(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ic,Nt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ic:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pc(e,!1,!1),n=Math.log2(e)-ac;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=yc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hc(),this._integrationMaterial=gc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/cc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-lc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(sc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_c());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function pc(e,t,n){return new rc(e,{minFilter:_,generateMipmaps:t,type:T,colorSpace:qe,depthBuffer:n})}function mc(e,t,n){return new No({name:e,uniforms:t,vertexShader:qs.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function hc(){return mc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function gc(){return mc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _c(){return mc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oc}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function vc(){return mc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yc(){return mc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new rc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new fc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new fc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function xc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&st(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Sc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Dr:Er)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Cc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function wc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ot(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Tc(e,t,n){let r=new WeakMap,i=new an;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new cn(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new B(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ec(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Dc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Oc(e,t,n,r,i,a){let o=new sn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new zr;u.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let d=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new Ss(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new sn(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new sn(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Yi(t,n),a===!0&&(l.format=P,l.type=O)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},qt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Dc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var kc=new rn,Ac=new Yi(1,1),jc=new Xi(1),Mc=new cn,Nc=new ln,Pc=new qi,Fc=[],Ic=[],Lc=new Float32Array(16),Rc=new Float32Array(9),zc=new Float32Array(4);function Bc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Fc[i];if(a===void 0&&(a=new Float32Array(i),Fc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Vc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Hc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Uc(e,t){let n=Ic[t];n===void 0&&(n=new Int32Array(t),Ic[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Wc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Vc(n,t))return;e.uniform2fv(this.addr,t),Hc(n,t)}}function Kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Vc(n,t))return;e.uniform3fv(this.addr,t),Hc(n,t)}}function qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Vc(n,t))return;e.uniform4fv(this.addr,t),Hc(n,t)}}function Jc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Vc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Hc(n,t)}else{if(Vc(n,r))return;zc.set(r),e.uniformMatrix2fv(this.addr,!1,zc),Hc(n,r)}}function Yc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Vc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Hc(n,t)}else{if(Vc(n,r))return;Rc.set(r),e.uniformMatrix3fv(this.addr,!1,Rc),Hc(n,r)}}function Xc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Vc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Hc(n,t)}else{if(Vc(n,r))return;Lc.set(r),e.uniformMatrix4fv(this.addr,!1,Lc),Hc(n,r)}}function Zc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Vc(n,t))return;e.uniform2iv(this.addr,t),Hc(n,t)}}function $c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Vc(n,t))return;e.uniform3iv(this.addr,t),Hc(n,t)}}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Vc(n,t))return;e.uniform4iv(this.addr,t),Hc(n,t)}}function tl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Vc(n,t))return;e.uniform2uiv(this.addr,t),Hc(n,t)}}function rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Vc(n,t))return;e.uniform3uiv(this.addr,t),Hc(n,t)}}function il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Vc(n,t))return;e.uniform4uiv(this.addr,t),Hc(n,t)}}function al(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ol(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?al(Ac):kc,n.setTexture2D(t||a,i)}function sl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Nc,i)}function cl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?al(jc):Pc,n.setTextureCube(t||a,i)}function ll(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Mc,i)}function ul(e){switch(e){case 5126:return Wc;case 35664:return Gc;case 35665:return Kc;case 35666:return qc;case 35674:return Jc;case 35675:return Yc;case 35676:return Xc;case 5124:case 35670:return Zc;case 35667:case 35671:return Qc;case 35668:case 35672:return $c;case 35669:case 35673:return el;case 5125:return tl;case 36294:return nl;case 36295:return rl;case 36296:return il;case 35678:case 36198:case 36298:case 36306:case 35682:return ol;case 35679:case 36299:case 36307:return sl;case 35680:case 36300:case 36308:case 36293:return cl;case 36289:case 36303:case 36311:case 36292:return ll}}function dl(e,t){e.uniform1fv(this.addr,t)}function fl(e,t){let n=Bc(t,this.size,2);e.uniform2fv(this.addr,n)}function pl(e,t){let n=Bc(t,this.size,3);e.uniform3fv(this.addr,n)}function ml(e,t){let n=Bc(t,this.size,4);e.uniform4fv(this.addr,n)}function hl(e,t){let n=Bc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gl(e,t){let n=Bc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _l(e,t){let n=Bc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vl(e,t){e.uniform1iv(this.addr,t)}function yl(e,t){e.uniform2iv(this.addr,t)}function bl(e,t){e.uniform3iv(this.addr,t)}function xl(e,t){e.uniform4iv(this.addr,t)}function Sl(e,t){e.uniform1uiv(this.addr,t)}function Cl(e,t){e.uniform2uiv(this.addr,t)}function wl(e,t){e.uniform3uiv(this.addr,t)}function Tl(e,t){e.uniform4uiv(this.addr,t)}function El(e,t,n){let r=this.cache,i=t.length,a=Uc(n,i);Vc(r,a)||(e.uniform1iv(this.addr,a),Hc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?al(Ac):kc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Dl(e,t,n){let r=this.cache,i=t.length,a=Uc(n,i);Vc(r,a)||(e.uniform1iv(this.addr,a),Hc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Nc,a[e])}function Ol(e,t,n){let r=this.cache,i=t.length,a=Uc(n,i);Vc(r,a)||(e.uniform1iv(this.addr,a),Hc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?al(jc):Pc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function kl(e,t,n){let r=this.cache,i=t.length,a=Uc(n,i);Vc(r,a)||(e.uniform1iv(this.addr,a),Hc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Mc,a[e])}function Al(e){switch(e){case 5126:return dl;case 35664:return fl;case 35665:return pl;case 35666:return ml;case 35674:return hl;case 35675:return gl;case 35676:return _l;case 5124:case 35670:return vl;case 35667:case 35671:return yl;case 35668:case 35672:return bl;case 35669:case 35673:return xl;case 5125:return Sl;case 36294:return Cl;case 36295:return wl;case 36296:return Tl;case 35678:case 36198:case 36298:case 36306:case 35682:return El;case 35679:case 36299:case 36307:return Dl;case 35680:case 36300:case 36308:case 36293:return Ol;case 36289:case 36303:case 36311:case 36292:return kl}}var jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ul(t.type)}},Ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Al(t.type)}},Nl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function Fl(e,t){e.seq.push(t),e.map[t.id]=t}function Il(e,t,n){let r=e.name,i=r.length;for(Pl.lastIndex=0;;){let a=Pl.exec(r),o=Pl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Fl(n,l===void 0?new jl(s,e,t):new Ml(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Nl(s),Fl(n,e)),n=e}}}var Ll=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Il(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Rl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var zl=37297,Bl=0;function Vl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Hl=new Ht;function Ul(e){qt._getMatrix(Hl,qt.workingColorSpace,e);let t=`mat3( ${Hl.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(e)){case Je:return[t,`LinearTransferOETF`];case Ye:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Wl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Vl(e.getShaderSource(t),r)}return i}function Gl(e,t){let n=Ul(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Kl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ql(e,t){let n=Kl[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Jl=new V;function Yl(){return qt.getLuminanceCoefficients(Jl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Jl.x.toFixed(4)}, ${Jl.y.toFixed(4)}, ${Jl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Xl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter($l).join(`
`)}function Zl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ql(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function $l(e){return e!==``}function eu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nu=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(e){return e.replace(nu,iu)}function iu(e,t){let n=qs[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ru(n)}var au=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(e){return e.replace(au,su)}function su(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function cu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var lu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function uu(e){return lu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var du={302:`ENVMAP_MODE_REFRACTION`};function fu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:du[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var pu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function mu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:pu[e.combine]||`ENVMAP_BLENDING_NONE`}function hu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=uu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=fu(n),d=mu(n),f=Xl(n),p=Zl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter($l).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter($l).join(`
`),g.length>0&&(g+=`
`)):(h=[cu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter($l).join(`
`),g=[cu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:qs.tonemapping_pars_fragment,n.toneMapping===0?``:ql(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,qs.colorspace_pars_fragment,Gl(`linearToOutputTexel`,n.outputColorSpace),Yl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter($l).join(`
`)),o=ru(o),o=eu(o,n),o=tu(o,n),s=ru(s),s=eu(s,n),s=tu(s,n),o=ou(o),s=ou(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Rl(i,i.VERTEX_SHADER,v),x=Rl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Wl(i,b,`vertex`),n=Wl(i,x,`fragment`);ot(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Ll(i,m),w=Ql(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,zl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Bl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var gu=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vu(e),t.set(e,n)),n}},vu=class{constructor(e){this.id=gu++,this.code=e,this.usedTimes=0}};function yu(e){return e===1030||e===37490||e===36285}function bu(e,t,n,r,i,a){let o=new bn,s=new _u,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Js[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,ee=!!i.map,P=!!i.matcap,te=!!b,ne=te&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,F=!!i.metalnessMap,I=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,De=!!i.specularColorMap,Oe=!!i.specularIntensityMap,ke=ge&&!!i.transmissionMap,Ae=ge&&!!i.thicknessMap,je=!!i.gradientMap,Me=!!i.alphaMap,L=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let R=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ie={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:P,envMap:te,envMapMode:te&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?R.length-1:null,envMapSize:ne?R[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&yu(i.normalMap.format),metalnessMap:F,roughnessMap:I,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:De,specularIntensityMap:Oe,transmission:ge,transmissionMap:ke,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Me,alphaTest:L,alphaHash:Ne,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:I&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:De&&p(i.specularColorMap.channel),specularIntensityMapUv:Oe&&p(i.specularIntensityMap.channel),transmissionMapUv:ke&&p(i.transmissionMap.channel),thicknessMapUv:Ae&&p(i.thicknessMap.channel),alphaMapUv:Me&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ee||Me),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&qt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&qt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Js[t];n=Ao.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new hu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function xu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Su(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Su),r.length>1&&r.sort(t||Cu),i.length>1&&i.sort(t||Cu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Tu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new wu,e.set(t,[i])):n>=r.length?(i=new wu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Eu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function Du(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ou=0;function ku(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Au(e){let t=new Eu,n=Du(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new H,o=new H;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ku);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ou++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ju(e){let t=new Au(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Mu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ju(e),t.set(n,[a])):r>=i.length?(a=new ju(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Nu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Fu=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Iu=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Lu=new H,Ru=new V,zu=new V;function Bu(e,t,n){let r=new wi,i=new B,a=new B,o=new an,s=new Io,c=new Lo,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new No({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:Nu,fragmentShader:Pu}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new zr;g.setAttribute(`position`,new Tr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new G(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new sn(i.x,i.y,{format:re,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Yi(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ee,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new rc(i.x),d.map.depthTexture=new Xi(i.x,C)):(d.map=new sn(i.x,i.y),d.map.depthTexture=new Yi(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ee,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ru.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ru),zu.copy(e.position),zu.add(Fu[t]),e.up.copy(Iu[t]),e.lookAt(zu),e.updateMatrixWorld(),n.makeTranslation(-Ru.x,-Ru.y,-Ru.z),Lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Lu,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new sn(i.x,i.y,{format:re,type:T}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Vu(e,t){function n(){let t=!1,n=new an,r=null,i=new an(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=lt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,ee=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),N=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(P)[1]),N=ee>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new an().fromArray(re),oe=new an().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),F(e.CULL_FACE),me(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function I(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(I(e.BLEND),g=!1);else if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ot(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ot(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ot(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ot(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?I(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?I(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):I(e.POLYGON_OFFSET_FILL)}function be(t){t?F(e.SCISSOR_TEST):I(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+M-1),te!==t&&(e.activeTexture(t),te=t)}function Se(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+M-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function Ce(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){ot(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){ot(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){ot(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){ot(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ot(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ot(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){ot(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){ot(`WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){ot(`WebGLState:`,e)}}function L(){try{e.texImage3D(...arguments)}catch(e){ot(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function R(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Le(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:I,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:Me,texImage3D:L,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Ie,uniformBlockBinding:Le,texStorage2D:Ae,texStorage3D:je,texSubImage2D:Ee,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ke,scissor:Fe,viewport:R,reset:Re}}function Hu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new B,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch(e){}function E(e,t){return T?new OffscreenCanvas(e,t):tt(`canvas`)}function D(e,t,n){let r=1,i=ke(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Je:qt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),te(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,re),te(e),ce(e)}function oe(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&se(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function se(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function ce(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let F=0;function I(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(t,i){let a=r.get(t);if(t.isVideoTexture&&De(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},fe={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,de[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),ee(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=I(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&se(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ve(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=he(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=qt.getPrimaries(qt.workingColorSpace),r=o.colorSpace===``?null:qt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=Oe(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);me(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=N(o,t);if(o.isDepthTexture)p=M(o.format===P,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&_e(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=Us(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=Us(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=ke(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=ke(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,o,s){if(o.image.length!==6)return;let c=he(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=qt.getPrimaries(qt.workingColorSpace),r=o.colorSpace===``?null:qt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Oe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h);me(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=M(o.format===P,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=ke(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Te(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ue(i.depthTexture,0):le(i.depthTexture,0);let u=c.__webglTexture,d=Te(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(i.__webglFramebuffer[0],t,0):Se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),xe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(i.maxSamples,e.samples)}function Ee(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function De(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Oe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(qt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ot(`WebGLTextures: Unsupported texture color space:`,n)),t}function ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=F;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=le,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ue,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&be(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ee(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)be(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),me(c,a),be(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),me(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else be(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ee(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(we.length=0,we.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&we.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function Uu(e,t){function n(n,r=``){let i,a=qt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Wu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gu=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new No({vertexShader:Wu,fragmentShader:Gu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new So(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qu=class extends ut{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Ku,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new B,T=null,E=null,D=new _s;D.viewport=new an;let k=new _s;k.viewport=new an;let A=[D,k],j=new Os,M=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new zn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new zn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new zn,x[e]=t),t.getHandSpace()};function ne(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,te=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?P:ee,a=_.stencil?O:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new sn(d.textureWidth,d.textureHeight,{format:N,type:v,depthTexture:new Yi(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new sn(f.framebufferWidth,f.framebufferHeight,{format:N,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=D.near=t,j.far=k.far=D.far=n,(M!==j.near||te!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,te=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ae(j,i);for(let e=0;e<a.length;e++)ae(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,j,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let se=null;function ce(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new _s,o.layers.enable(n),o.viewport=new an,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Zi,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let F=new Gs;F.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},Ju=new H,Yu=new Ht;Yu.set(-1,0,0,0,1,0,0,0,1);function Xu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ko(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ju.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Yu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Zu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Qu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$u=null;function ed(){return $u===null&&($u=new di(Qu,16,16,re,T),$u.name=`DFG_LUT`,$u.minFilter=h,$u.magFilter=h,$u.wrapS=u,$u.wrapT=u,$u.generateMipmaps=!1,$u.needsUpdate=!0),$u}var td=class{constructor(e={}){let{canvas:t=nt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=v}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ae,ie,ne]),g=new Set([v,C,x,O,E,D]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,k=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ee=!1,P=null,te=null,re=null,oe=null;this._outputColorSpace=Ke;let se=0,ce=0,F=null,I=-1,le=null,ue=new an,de=new an,fe=null,pe=new U(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new an(0,0,he,ge),xe=new an(0,0,he,ge),Se=!1,Ce=new wi,we=new Ei,Te=!1,Ee=!1,De=new H,Oe=new V,ke=new an,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Me(){return F===null?_e:1}let L=n;function Ne(e,n){return t.getContext(e,n)}let Pe,Fe,R,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,qe,Je,Ye,Xe,Ze,$e,et,tt,rt,at;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ut,!1),t.addEventListener(`webglcontextrestored`,dt,!1),t.addEventListener(`webglcontextcreationerror`,ft,!1),L===null){let t=`webgl2`;if(L=Ne(t,e),L===null)throw Ne(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}st()}catch(e){throw t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),ot(`WebGLRenderer: `+e.message),e}function st(){Pe=new xc(L),Pe.init(),tt=new Uu(L,Pe),Fe=new tc(L,Pe,e,tt),R=new Vu(L,Pe),Fe.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),te=L.createFramebuffer(),re=L.createFramebuffer(),oe=L.createFramebuffer(),Ie=new wc(L),Le=new xu,Re=new Hu(L,Pe,R,Le,Fe,tt,Ie),ze=new bc(N),Be=new Ks(L),rt=new $s(L,Be),Ve=new Sc(L,Be,Ie,rt),He=new Ec(L,Ve,Be,rt,Ie),Ze=new Tc(L,Fe,Re),Je=new nc(Le),Ue=new bu(N,ze,Pe,Fe,rt,Je),We=new Xu(N,Le),Ge=new Tu,qe=new Mu(Pe),Xe=new Qs(N,ze,R,He,p,s),Ye=new Bu(N,He,Fe),at=new Zu(L,Ie,Fe,R),$e=new ec(L,Pe,Ie),et=new Cc(L,Pe,Ie),Ie.programs=Ue.programs,N.capabilities=Fe,N.extensions=Pe,N.properties=Le,N.renderLists=Ge,N.shadowMap=Ye,N.state=R,N.info=Ie}m!==1009&&(M=new Oc(m,t.width,t.height,o,r,i));let lt=new qu(N,L);this.xr=lt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){lt.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)ot(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(ue.copy(be).multiplyScalar(Me()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(de.copy(xe).multiplyScalar(Me()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=h.has(t)}if(e){let e=F.texture.type,t=g.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,L.clearBufferuiv(L.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,L.clearBufferiv(L.COLOR,0,b))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),Xe.dispose(),Ge.dispose(),qe.dispose(),Re.dispose(),Le.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),rt.dispose(),at.dispose(),Ue.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,yt),lt.removeEventListener(`sessionend`,bt),xt.stop()};function ut(e){e.preventDefault(),it(`WebGLRenderer: Context Lost.`),ee=!0}function dt(){it(`WebGLRenderer: Context Restored.`),ee=!1;let e=Ie.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;st(),Ie.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function ft(e){ot(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pt(e){let t=e.target;t.removeEventListener(`dispose`,pt),mt(t)}function mt(e){ht(e),Le.remove(e)}function ht(e){let t=Le.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),e.isShaderMaterial&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ae);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Mt(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=Be.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Me()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Me()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Pe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=Le.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),Te===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ot(e,t,r),e.side=0,e.needsUpdate=!0,Ot(e,t,r),e.side=2):Ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),k=qe.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),P!==null&&P.updateLights(k.state.lightsArray),Ee=this.localClippingEnabled,Te=Je.init(this.clippingPlanes,Ee),Te===!0&&Je.setGlobalState(this.clippingPlanes,t),P!==null&&Ye.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),k=j.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Le.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Pe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function vt(e){_t&&_t(e)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new Gs;xt.setAnimationLoop(vt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){_t=e,lt.setAnimationLoop(e),e===null?xt.stop():xt.start()},lt.addEventListener(`sessionstart`,yt),lt.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ot(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;P!==null&&P.renderStart(e,t);let n=lt.enabled===!0&&lt.isPresenting===!0,r=M!==null&&(F===null||n)&&M.begin(N,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(t),t=lt.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,F),k=qe.get(e,j.length),k.init(t),k.state.textureUnits=Re.getTextureUnits(),j.push(k),De.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(De,Qe,t.reversedDepth),Ee=this.localClippingEnabled,Te=Je.init(this.clippingPlanes,Ee),w=Ge.get(e,A.length),w.init(),A.push(w),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,N.sortObjects)}St(e,t,0,N.sortObjects),w.finish(),P!==null&&P.updateLights(k.state.lightsArray),N.sortObjects===!0&&w.sort(ve,ye),je=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,je&&Xe.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&Je.beginShadows();let i=k.state.shadowsArray;if(Ye.render(i,e,t),Te===!0&&Je.endShadows(),(r&&M.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);je&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(w,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),je&&Xe.render(e),Ct(w,e,t)}F!==null&&ce===0&&(Re.updateMultisampleRenderTarget(F),Re.updateRenderTargetMipmap(F)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),rt.resetDefaultState(),I=-1,le=null,j.pop(),j.length>0?(k=j[j.length-1],Re.setTextureUnits(k.state.textureUnits),Te===!0&&Je.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),w=A.length>0?A[A.length-1]:null,P!==null&&P.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ke.setFromMatrixPosition(e.matrixWorld).applyMatrix4(De);let i=He.update(e),a=e.material;a.visible&&w.push(e,i,a,n,ke.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ke.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ke.copy(e.boundingSphere.center)),ke.applyMatrix4(e.matrixWorld).applyMatrix4(De)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,ke.z,s,t)}}else a.visible&&w.push(e,i,a,n,ke.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Te===!0&&Je.setGlobalState(N.clippingPlanes,n),r&&R.viewport(ue.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Pe.has(`EXT_color_buffer_half_float`)||Pe.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new sn(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,Fe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(pe),me=N.getClearAlpha(),me<1&&N.setClearColor(0xffffff,.5),N.clear(),je&&Xe.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Te===!0&&Je.setGlobalState(N.clippingPlanes,r),Tt(e,n,r),Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a),Pe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(pe,me),d!==void 0&&(r.viewport=d),N.toneMapping=u}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ot(e,t,n){t.isScene!==!0&&(t=Ae);let r=Le.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return jt(e,s),d}else s.uniforms=Ue.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),jt(e,s),r.needsLights=Pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Dt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function kt(e,t,n,r,i){let a=Le.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function At(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ll.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function jt(e,t){let n=Le.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Mt(e,t,n,r,i){t.isScene!==!0&&(t=Ae),Re.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?N.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:qt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Le.get(r),y=k.state.lights;if(Te===!0&&(Ee===!0||e!==le)){let t=e===le&&r.id===I;Je.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Dt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?kt(r,t,i,s,h):Ot(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,C,v));let w=!1,T=!1,E=!1,D=C.getUniforms(),O=v.uniforms;if(R.useProgram(C.program)&&(w=!0,T=!0,E=!0),r.id!==I&&(I=r.id,T=!0),w||le!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(L,`projectionMatrix`,e.projectionMatrix),D.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(L,Oe.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&D.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,T=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(L,`sunShadowMap`,y.state.sunShadowMap,Re),y.state.directionalShadowMap.length>0&&D.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,Re),y.state.spotShadowMap.length>0&&D.setValue(L,`spotShadowMap`,y.state.spotShadowMap,Re),y.state.pointShadowMap.length>0&&D.setValue(L,`pointShadowMap`,y.state.pointShadowMap,Re)),i.isSkinnedMesh){D.setOptional(L,i,`bindMatrix`),D.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(L,`boneTexture`,e.boneTexture,Re))}i.isBatchedMesh&&(D.setOptional(L,i,`batchingTexture`),D.setValue(L,`batchingTexture`,i._matricesTexture,Re),D.setOptional(L,i,`batchingIdTexture`),D.setValue(L,`batchingIdTexture`,i._indirectTexture,Re),D.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(L,`batchingColorTexture`,i._colorsTexture,Re));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ze.update(i,n,C),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=ed()),T){if(D.setValue(L,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Nt(O,E),a&&r.fog===!0&&We.refreshFogUniforms(O,a),We.refreshMaterialUniforms(O,r,_e,ge,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Ll.upload(L,At(v),O,Re)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ll.upload(L,At(v),O,Re),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(L,`center`,i.center),D.setValue(L,`modelViewMatrix`,i.modelViewMatrix),D.setValue(L,`normalMatrix`,i.normalMatrix),D.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,C),at.bind(n,C)}}return C}function Nt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=Le.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Le.get(e.texture).__webglTexture=t,Le.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Le.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=Le.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,R.viewport(ue),R.scissor(de),R.setScissorTest(fe),I=-1;return}if(o.__webglFramebuffer===void 0)Re.setupRenderTarget(e);else if(o.__hasExternalTextures)Re.rebindTextures(e,Le.get(e.texture).__webglTexture,Le.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Le.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Re.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Le.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Re.useMultisampledRTT(e)===!1?Le.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).floor(),de.copy(xe).multiplyScalar(_e).floor(),fe=Se;if(n!==0&&(r=te),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ue),R.scissor(de),R.setScissorTest(fe),i){let r=Le.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Le.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Le.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}I=-1};function Ft(e){let t=Le.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ot(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Le.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=Ft(o);if(u.__formatReadable===!1){ot(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ot(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{let e=F===null?null:Le.get(F).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Le.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=Ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,tt.convert(l),tt.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=F===null?null:Le.get(F).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ct(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Re.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(Re.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Re.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(Re.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Le.get(e),r=Le.get(t),h=Le.get(n.__renderTarget),g=Le.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Le.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Le.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Le.has(e)){let n=Le.get(e),r=Le.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,re),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){Le.get(e).__webglFramebuffer===void 0&&Re.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Re.setTextureCube(e,0):e.isData3DTexture?Re.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Re.setTexture2DArray(e,0):Re.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){se=0,ce=0,F=null,R.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(e),t.unpackColorSpace=qt._getUnpackColorSpace()}},nd={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},rd=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},id=new Ss(-1,1,1,-1,0,1),ad=new class extends zr{constructor(){super(),this.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new W([0,2,0,0,2,0],2))}},od=class{constructor(e){this._mesh=new G(ad,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,id)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},sd=class extends rd{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof No?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ao.clone(e.uniforms),this.material=new No({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new od(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},cd=class extends rd{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},ld=class extends rd{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},ud=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:T}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sd(nd),this.copyPass.material.blending=0,this.timer=new ks}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}cd!==void 0&&(r instanceof cd?n=!0:r instanceof ld&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},dd=class extends rd{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new U}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},fd={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},pd=class e extends rd{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new U(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(i,a,{type:T,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new sn(i,a,{type:T,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new sn(i,a,{type:T,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=fd;this.highPassUniforms=Ao.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new No({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ao.clone(nd.uniforms),this.blendMaterial=new No({uniforms:this.copyUniforms,vertexShader:nd.vertexShader,fragmentShader:nd.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new U,this._oldClearAlpha=1,this._basic=new Zr,this._fsQuad=new od(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new No({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new No({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};pd.BlurDirectionX=new B(1,0),pd.BlurDirectionY=new B(0,1);var md={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},hd=class extends rd{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ao.clone(md.uniforms),this.material=new Po({name:md.name,uniforms:this.uniforms,vertexShader:md.vertexShader,fragmentShader:md.fragmentShader}),this._fsQuad=new od(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},qt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function gd(e){"@babel/helpers - typeof";return gd=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},gd(e)}function _d(e,t){if(gd(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(gd(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function vd(e){var t=_d(e,`string`);return gd(t)==`symbol`?t:t+``}function X(e,t,n){return(t=vd(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var yd=class{constructor(e=1/60,t=5){X(this,`step`,void 0),X(this,`maxSteps`,void 0),X(this,`acc`,0),this.step=e,this.maxSteps=t}advance(e,t){let n=Math.min(Math.max(e,0),.25);this.acc+=n;let r=0;for(;this.acc>=this.step&&r<this.maxSteps;)t(this.step),this.acc-=this.step,r++;let i=0;return this.acc>=this.step&&(i=Math.floor(this.acc/this.step),this.acc%=this.step),{steps:r,alpha:this.acc/this.step,dropped:i}}},bd={KeyW:`forward`,ArrowUp:`forward`,KeyS:`back`,ArrowDown:`back`,KeyA:`left`,ArrowLeft:`left`,KeyD:`right`,ArrowRight:`right`,ShiftLeft:`sprint`,ShiftRight:`sprint`,Space:`jump`,KeyE:`interact`,KeyF:`interact`,KeyC:`camera`,KeyH:`horn`,KeyL:`lights`,KeyZ:`indL`,KeyX:`indR`,KeyV:`hazard`,KeyM:`map`,Escape:`pause`,KeyP:`pause`,KeyK:`photo`,KeyR:`gearUp`,KeyQ:`gearDown`,KeyG:`gearbox`,KeyI:`engine`,F1:`help`},xd=class{constructor(){X(this,`held`,new Set),X(this,`pressedQ`,new Set),X(this,`joy`,{x:0,y:0,active:!1}),X(this,`look`,{dx:0,dy:0}),X(this,`wheel`,0),X(this,`enabled`,!0)}press(e){this.enabled&&(this.held.has(e)||this.pressedQ.add(e),this.held.add(e))}release(e){this.held.delete(e)}consume(e){let t=this.pressedQ.has(e);return this.pressedQ.delete(e),t}isHeld(e){return this.held.has(e)}axisX(){let e=+!!this.held.has(`right`)-!!this.held.has(`left`);return Math.max(-1,Math.min(1,e+this.joy.x))}axisY(){let e=+!!this.held.has(`forward`)-!!this.held.has(`back`);return Math.max(-1,Math.min(1,e+this.joy.y))}takeLook(){let e={...this.look};return this.look.dx=0,this.look.dy=0,e}takeWheel(){let e=this.wheel;return this.wheel=0,e}clearAll(){this.held.clear(),this.pressedQ.clear(),this.joy.x=0,this.joy.y=0,this.joy.active=!1,this.look.dx=0,this.look.dy=0,this.wheel=0}clearEdges(){this.pressedQ.clear()}};function Sd(e,t,n){let r=[],i=(e,t,n,i)=>{e.addEventListener(t,n,i),r.push(()=>e.removeEventListener(t,n,i))};i(window,`keydown`,t=>{let r=bd[t.code];r&&(t.target instanceof HTMLInputElement||t.target instanceof HTMLSelectElement||([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`F1`].includes(t.code)&&t.preventDefault(),t.repeat||(e.press(r),n.onAnyGesture())))}),i(window,`keyup`,t=>{let n=bd[t.code];n&&e.release(n)});let a=!1,o=0,s=0,c=-1;i(t,`pointerdown`,e=>{if(e.pointerType!==`touch`){n.onAnyGesture(),a=!0,c=e.pointerId,o=e.clientX,s=e.clientY;try{t.setPointerCapture(e.pointerId)}catch(e){}}}),i(t,`pointermove`,r=>{if(r.pointerType===`touch`)return;let i=document.pointerLockElement===t;if(!a&&!i)return;let c=i?r.movementX:r.clientX-o,l=i?r.movementY:r.clientY-s;o=r.clientX,s=r.clientY;let u=n.sensitivity()*.0019;e.look.dx+=c*u,e.look.dy+=l*u*(n.invertY()?-1:1)});let l=e=>{e.pointerId===c&&(a=!1,c=-1)};i(t,`pointerup`,l),i(t,`pointercancel`,l),i(t,`lostpointercapture`,l),i(t,`wheel`,t=>{t.preventDefault(),e.wheel+=Math.sign(t.deltaY)},{passive:!1}),i(t,`contextmenu`,e=>e.preventDefault());let u=()=>{e.clearAll(),a=!1,c=-1};i(window,`blur`,u),i(document,`visibilitychange`,u),i(window,`orientationchange`,u),i(window,`resize`,()=>e.joy.active||u());for(let e of[`gesturestart`,`gesturechange`,`gestureend`])i(document,e,e=>e.preventDefault(),{passive:!1});return i(t,`dblclick`,e=>e.preventDefault()),()=>r.forEach(e=>e())}var Cd={lisboa:{title:`Lisboa`,subtitle:`Lisboa real em 3D: Baixa, Alfama, Belém, Parque das Nações e o aeroporto`,origin:[38.735,-9.165],bbox:[-9.245,-9.075,38.66,38.8],bounds:[-6900,-7200,7800,7e3],hstep:8,cstep:12,spawn:`comercio`,cafe:`comercio`,stand:`marques`,entregas:`rossio_lx`,airport:{name:`Aeroporto de Lisboa`,code:`LIS`,ref:`lx_aeroporto`,q:[`Terminal 1`],big:!0},historic:[[38.7115,-9.137,1300],[38.6975,-9.205,550],[38.713,-9.16,600]],landmarks:[{id:`comercio`,name:`Praça do Comércio`,q:`Praça do Comércio`,ll:[38.7075,-9.1364],radius:120,reward:40,desc:`A grande praça virada ao Tejo, com o Arco da Rua Augusta.`},{id:`rossio_lx`,name:`Rossio`,q:`Praça Dom Pedro IV`,ll:[38.7139,-9.1394],radius:90,reward:30,desc:`A praça central da Baixa, com a calçada em ondas e o Teatro D. Maria II.`},{id:`santa_justa`,name:`Elevador de Santa Justa`,q:`Elevador de Santa Justa`,ll:[38.7121,-9.1394],radius:50,reward:35,desc:`Elevador em ferro forjado que liga a Baixa ao Largo do Carmo.`},{id:`se_lx`,name:`Sé de Lisboa`,q:`Sé de Lisboa`,ll:[38.7098,-9.1335],radius:60,reward:35,desc:`A catedral românica mais antiga da cidade, no caminho para Alfama.`},{id:`castelo_sj`,name:`Castelo de São Jorge`,q:`Castelo de São Jorge`,ll:[38.7139,-9.1335],radius:120,reward:50,desc:`Castelo mouro no alto da colina, com a melhor vista sobre a Baixa.`},{id:`marques`,name:`Marquês de Pombal`,q:`Praça Marquês de Pombal`,ll:[38.7253,-9.15],radius:110,reward:25,desc:`A rotunda no topo da Avenida da Liberdade, junto ao Parque Eduardo VII.`},{id:`estrela`,name:`Basílica da Estrela`,q:`Basílica da Estrela`,ll:[38.713,-9.16],radius:70,reward:30,desc:`Basílica barroca de cúpula branca, em frente ao Jardim da Estrela.`},{id:`lx_factory`,name:`LX Factory`,q:`LX Factory`,ll:[38.7034,-9.1785],radius:80,reward:25,desc:`Antiga fábrica de Alcântara, hoje cheia de lojas, cafés e ateliers.`},{id:`ponte25`,name:`Ponte 25 de Abril`,q:`Ponte 25 de Abril`,ll:[38.6916,-9.1772],radius:200,reward:45,desc:`Ponte suspensa de 2,3 km sobre o Tejo, de Alcântara a Almada.`},{id:`cristo_rei`,name:`Cristo Rei`,q:`Santuário de Cristo Rei`,ll:[38.6785,-9.1714],radius:90,reward:45,desc:`O monumento na margem sul, com vista sobre Lisboa e a ponte.`},{id:`padrao`,name:`Padrão dos Descobrimentos`,q:`Padrão dos Descobrimentos`,ll:[38.6936,-9.2057],radius:70,reward:40,desc:`Monumento aos navegadores, à beira-rio em Belém.`},{id:`jeronimos`,name:`Mosteiro dos Jerónimos`,q:`Mosteiro dos Jerónimos`,ll:[38.6979,-9.2068],radius:110,reward:50,desc:`Obra-prima do manuelino, Património Mundial.`},{id:`torre_belem`,name:`Torre de Belém`,q:`Torre de Belém`,ll:[38.6916,-9.216],radius:70,reward:50,desc:`Fortaleza manuelina na margem do Tejo, símbolo dos Descobrimentos.`},{id:`oceanario`,name:`Oceanário de Lisboa`,q:`Oceanário de Lisboa`,ll:[38.7635,-9.0937],radius:90,reward:40,desc:`Um dos maiores aquários da Europa, no Parque das Nações.`},{id:`oriente`,name:`Estação do Oriente`,q:`Estação do Oriente`,ll:[38.7678,-9.099],radius:90,reward:30,desc:`A estação com a cobertura de ferro e vidro em forma de árvores.`},{id:`lx_aeroporto`,name:`Aeroporto de Lisboa`,q:`Terminal 1`,ll:[38.77,-9.129],radius:220,reward:30,desc:`O maior aeroporto do país, dentro da cidade.`}]},porto:{title:`Porto`,subtitle:`O Porto real em 3D: Ribeira, Baixa, Gaia, Foz, Matosinhos e o aeroporto`,origin:[41.18,-8.64],bbox:[-8.71,-8.55,41.1,41.26],bounds:[-5850,-8880,4900,5200],hstep:8,cstep:12,spawn:`ribeira`,cafe:`ribeira`,stand:`casa_musica`,entregas:`aliados`,airport:{name:`Aeroporto do Porto`,code:`OPO`,ref:`opo_aeroporto`,q:[`Aeroporto Francisco Sá Carneiro`],big:!0},historic:[[41.1445,-8.612,900],[41.137,-8.612,450],[41.15,-8.674,400]],landmarks:[{id:`ribeira`,name:`Ribeira do Porto`,q:`Cais da Ribeira`,ll:[41.1406,-8.6131],radius:120,reward:40,desc:`O cais colorido à beira do Douro, com os barcos rabelos.`},{id:`ponte_luis`,name:`Ponte Luís I`,q:`Ponte Luís I`,ll:[41.1399,-8.6094],radius:120,reward:45,desc:`Ponte metálica de dois tabuleiros entre o Porto e Gaia.`},{id:`se_porto`,name:`Sé do Porto`,q:`Sé do Porto`,ll:[41.1428,-8.6112],radius:70,reward:35,desc:`Catedral-fortaleza no alto do Morro da Sé.`},{id:`sao_bento`,name:`Estação de São Bento`,q:`Estação de São Bento`,ll:[41.1456,-8.6103],radius:70,reward:40,desc:`Estação com o átrio coberto de 20 mil azulejos.`},{id:`aliados`,name:`Avenida dos Aliados`,q:`Avenida dos Aliados`,ll:[41.1488,-8.611],radius:110,reward:25,desc:`A sala de visitas da cidade, com a Câmara Municipal ao fundo.`},{id:`clerigos`,name:`Torre dos Clérigos`,q:`Torre dos Clérigos`,ll:[41.1457,-8.6146],radius:60,reward:45,desc:`A torre barroca que é o símbolo do Porto.`},{id:`lello`,name:`Livraria Lello`,q:`Livraria Lello`,ll:[41.1469,-8.6149],radius:50,reward:30,desc:`Livraria neogótica com a famosa escadaria vermelha.`},{id:`cristal`,name:`Jardins do Palácio de Cristal`,q:`Jardins do Palácio de Cristal`,ll:[41.1484,-8.6253],radius:120,reward:30,desc:`Jardins com miradouros sobre o Douro e pavões à solta.`},{id:`casa_musica`,name:`Casa da Música`,q:`Casa da Música`,ll:[41.1588,-8.6307],radius:80,reward:30,desc:`Sala de concertos de arquitetura contemporânea na Rotunda da Boavista.`},{id:`serralves`,name:`Serralves`,q:`Fundação de Serralves`,ll:[41.1597,-8.6598],radius:140,reward:35,desc:`Museu de arte contemporânea e parque.`},{id:`foz_douro`,name:`Foz do Douro e Farolim`,q:`Farolim de Felgueiras`,ll:[41.1497,-8.6766],radius:120,reward:40,desc:`Onde o Douro encontra o mar, com o farolim no paredão.`},{id:`matosinhos`,name:`Praia de Matosinhos`,q:`Praia de Matosinhos`,ll:[41.1781,-8.6894],radius:160,reward:30,desc:`A grande praia urbana junto ao porto de Leixões.`},{id:`gaia_caves`,name:`Caves de Vila Nova de Gaia`,q:`Cais de Gaia`,ll:[41.1374,-8.613],radius:120,reward:35,desc:`As caves do vinho do Porto, em frente à Ribeira.`},{id:`arrabida`,name:`Ponte da Arrábida`,q:`Ponte da Arrábida`,ll:[41.1475,-8.6403],radius:160,reward:35,desc:`O grande arco de betão sobre o Douro.`},{id:`dragao`,name:`Estádio do Dragão`,q:`Estádio do Dragão`,ll:[41.1618,-8.5838],radius:120,reward:30,desc:`O estádio de futebol a nascente da cidade.`},{id:`opo_aeroporto`,name:`Aeroporto do Porto`,q:`Aeroporto Francisco Sá Carneiro`,ll:[41.237,-8.67],radius:220,reward:30,desc:`O aeroporto do Norte, na Maia.`}]},faro:{title:`Faro e Ria Formosa`,subtitle:`O Algarve real em 3D: Faro, a Ria Formosa, a Praia de Faro, Olhão e o aeroporto`,origin:[37.03,-7.94],bbox:[-8.06,-7.82,36.98,37.08],bounds:[-10650,-5550,10650,5550],hstep:8,cstep:12,spawn:`faro_doca`,cafe:`faro_doca`,stand:`faro_forum`,entregas:`faro_mercado`,airport:{name:`Aeroporto de Faro`,code:`FAO`,ref:`fao_aeroporto`,q:[`Aeroporto de Faro`,`Aeroporto Internacional de Faro`],big:!0},historic:[[37.015,-7.9345,550],[37.0255,-7.842,450]],landmarks:[{id:`faro_doca`,name:`Doca de Faro`,q:`Doca de Recreio de Faro`,ll:[37.0157,-7.9362],radius:100,reward:30,desc:`A marina junto ao Jardim Manuel Bívar, à porta da cidade velha.`},{id:`arco_vila`,name:`Arco da Vila`,q:`Arco da Vila`,ll:[37.0145,-7.9351],radius:50,reward:35,desc:`A entrada neoclássica da Vila Adentro, com ninhos de cegonha.`},{id:`se_faro`,name:`Sé de Faro`,q:`Sé de Faro`,ll:[37.0127,-7.935],radius:60,reward:40,desc:`Catedral no largo de laranjeiras, com vista para a ria.`},{id:`carmo_faro`,name:`Igreja do Carmo e Capela dos Ossos`,q:`Igreja do Carmo`,ll:[37.019,-7.9294],radius:60,reward:35,desc:`Igreja barroca com a célebre capela forrada a ossos.`},{id:`faro_mercado`,name:`Mercado Municipal de Faro`,q:`Mercado Municipal de Faro`,ll:[37.0196,-7.9327],radius:70,reward:20,desc:`O mercado do peixe e da fruta da cidade.`},{id:`faro_forum`,name:`Fórum Algarve`,q:`Fórum Algarve`,ll:[37.028,-7.948],radius:90,reward:20,desc:`Centro comercial ao ar livre à entrada de Faro.`},{id:`praia_faro`,name:`Praia de Faro`,q:`Praia de Faro`,ll:[37.006,-7.989],radius:200,reward:40,desc:`A praia na ilha-barreira, ligada por uma ponte estreita.`},{id:`ria_formosa`,name:`Ria Formosa`,q:`Ria Formosa`,ll:[37.004,-7.945],radius:250,reward:35,desc:`Laguna de sapais, canais e ilhas-barreira, cheia de aves.`},{id:`olhao`,name:`Mercados de Olhão`,q:`Mercado Municipal de Olhão`,ll:[37.0255,-7.8418],radius:90,reward:35,desc:`Os dois mercados de tijolo vermelho à beira da ria.`},{id:`gambelas`,name:`Universidade do Algarve (Gambelas)`,q:`Campus de Gambelas`,ll:[37.044,-7.972],radius:150,reward:20,desc:`O campus universitário entre Faro e o Ludo.`},{id:`fao_aeroporto`,name:`Aeroporto de Faro`,q:`Aeroporto de Faro`,ll:[37.0175,-7.968],radius:220,reward:30,desc:`A porta de entrada do Algarve.`}]},madrid:{title:`Madrid`,subtitle:`Madrid real em 3D: a Porta do Sol, o Palácio Real, o Prado, o Retiro e o aeroporto de Barajas`,origin:[40.45,-3.635],bbox:[-3.735,-3.535,40.39,40.51],bounds:[-8400,-6600,8400,6600],hstep:8,cstep:12,spawn:`sol`,cafe:`plaza_mayor`,stand:`bernabeu`,entregas:`atocha`,airport:{name:`Aeroporto de Madrid-Barajas`,code:`MAD`,ref:`mad_aeroporto`,q:[`Terminal 4`,`T4`],big:!0},historic:[[40.4165,-3.706,1300],[40.4138,-3.692,500]],landmarks:[{id:`sol`,name:`Porta do Sol`,q:`Puerta del Sol`,ll:[40.4169,-3.7035],radius:90,reward:30,desc:`A praça do quilómetro zero de Espanha, com o relógio da Casa de Correos.`},{id:`plaza_mayor`,name:`Praça Maior`,q:`Plaza Mayor`,ll:[40.4155,-3.7074],radius:90,reward:35,desc:`Praça porticada do século XVII, no coração da Madrid dos Áustrias.`},{id:`palacio_real`,name:`Palácio Real`,q:`Palacio Real de Madrid`,ll:[40.418,-3.7143],radius:130,reward:50,desc:`A residência oficial dos reis de Espanha, com mais de 3000 salas.`},{id:`almudena`,name:`Catedral de Almudena`,q:`Catedral de Santa María la Real de la Almudena`,ll:[40.4157,-3.7146],radius:80,reward:35,desc:`A catedral de Madrid, em frente ao Palácio Real.`},{id:`debod`,name:`Templo de Debod`,q:`Templo de Debod`,ll:[40.424,-3.7177],radius:70,reward:35,desc:`Templo egípcio verdadeiro, oferecido a Espanha e reconstruído no Parque del Oeste.`},{id:`plaza_espana`,name:`Praça de Espanha`,q:`Plaza de España`,ll:[40.4233,-3.7122],radius:110,reward:25,desc:`A praça no fim da Gran Vía, com o monumento a Cervantes.`},{id:`gran_via`,name:`Gran Vía (Edifício Metrópolis)`,q:`Edificio Metrópolis`,ll:[40.4188,-3.697],radius:60,reward:30,desc:`A avenida dos teatros e cinemas; o Metrópolis tem a cúpula com a estátua alada.`},{id:`cibeles`,name:`Cibeles`,q:`Palacio de Cibeles`,ll:[40.4193,-3.6931],radius:90,reward:35,desc:`A fonte da deusa Cibeles e o palácio que hoje é a câmara municipal.`},{id:`alcala`,name:`Porta de Alcalá`,q:`Puerta de Alcalá`,ll:[40.4199,-3.6887],radius:70,reward:35,desc:`Arco de triunfo neoclássico na Praça da Independência.`},{id:`prado`,name:`Museu do Prado`,q:`Museo Nacional del Prado`,ll:[40.4138,-3.6921],radius:110,reward:45,desc:`Um dos maiores museus de pintura do mundo: Velázquez, Goya, El Greco.`},{id:`retiro`,name:`Parque do Retiro`,q:`Palacio de Cristal`,ll:[40.4136,-3.682],radius:150,reward:40,desc:`O grande jardim de Madrid, com o lago e o Palácio de Cristal.`},{id:`atocha`,name:`Estação de Atocha`,q:`Estación de Madrid Atocha`,ll:[40.4066,-3.6892],radius:110,reward:25,desc:`A estação ferroviária com um jardim tropical dentro da antiga nave de ferro.`},{id:`ventas`,name:`Las Ventas`,q:`Plaza de Toros de Las Ventas`,ll:[40.432,-3.6631],radius:90,reward:25,desc:`Praça de estilo neomudéjar, uma das maiores do mundo.`},{id:`bernabeu`,name:`Estádio Santiago Bernabéu`,q:`Estadio Santiago Bernabéu`,ll:[40.4531,-3.6883],radius:130,reward:40,desc:`O estádio do clube de futebol da Castellana, com a fachada nova em aço.`},{id:`kio`,name:`Porta da Europa`,q:`Puerta de Europa`,ll:[40.4668,-3.6892],radius:90,reward:30,desc:`As duas torres inclinadas 15 graus na Praça de Castilla.`},{id:`cuatro_torres`,name:`Quatro Torres`,q:`Torre de Cristal`,ll:[40.477,-3.688],radius:140,reward:40,desc:`Os quatro arranha-céus mais altos de Espanha, no fim da Castellana.`},{id:`metropolitano`,name:`Estádio Metropolitano`,q:`Estadio Metropolitano`,ll:[40.4362,-3.5995],radius:140,reward:30,desc:`O estádio do outro grande clube da cidade, com a cobertura ondulada.`},{id:`mad_aeroporto`,name:`Aeroporto de Madrid-Barajas`,q:`Terminal 4`,ll:[40.4917,-3.5937],radius:250,reward:30,desc:`O maior aeroporto de Espanha; o Terminal 4 tem o teto ondulado em bambu.`}],inland:!0,base:530,country:`Espanha`,prune:{minArea:150,infra:{lamps:6e3,benches:3e3,crossings:12e3,walls:4e3,fences:2500,bus:2e3}},noPalms:!0},barcelona:{title:`Barcelona`,country:`Espanha`,sea:`Mar Mediterrâneo`,subtitle:`Barcelona real em 3D: a Sagrada Família, as Ramblas, a Barceloneta, Montjuïc e o aeroporto do Prat`,origin:[41.3475,2.1325],bbox:[2.05,2.215,41.275,41.42],bounds:[-6880,-8050,6880,8050],hstep:8,cstep:12,spawn:`catalunya`,cafe:`rambla`,stand:`glories`,entregas:`arc_triomf`,airport:{name:`Aeroporto de Barcelona-El Prat`,code:`BCN`,ref:`bcn_aeroporto`,q:[`Terminal 1`,`T1`],big:!0},historic:[[41.3835,2.1765,900],[41.3925,2.165,700]],landmarks:[{id:`catalunya`,name:`Praça da Catalunha`,q:`Plaça de Catalunya`,ll:[41.387,2.1701],radius:110,reward:25,desc:`A grande praça entre a cidade velha e o Eixample, onde começam as Ramblas.`},{id:`rambla`,name:`Ramblas (Mercado da Boqueria)`,q:`Mercat de la Boqueria`,ll:[41.3817,2.1716],radius:80,reward:35,desc:`O passeio mais famoso da cidade e o mercado coberto de frutas e petiscos.`},{id:`catedral_bcn`,name:`Catedral de Barcelona`,q:`Catedral de la Santa Creu i Santa Eulàlia`,ll:[41.384,2.1762],radius:80,reward:35,desc:`Catedral gótica no Bairro Gótico, com o claustro dos treze gansos.`},{id:`colom`,name:`Monumento a Colombo`,q:`Monument a Colom`,ll:[41.3758,2.1778],radius:70,reward:30,desc:`Coluna de 60 m no fim das Ramblas, virada para o mar.`},{id:`sagrada`,name:`Sagrada Família`,q:`Basílica de la Sagrada Família`,ll:[41.4036,2.1744],radius:120,reward:60,desc:`A basílica de Gaudí, em obras desde 1882, com torres de mais de 170 m.`},{id:`batllo`,name:`Casa Batlló`,q:`Casa Batlló`,ll:[41.3917,2.1649],radius:60,reward:40,desc:`A casa de Gaudí com fachada de ossos e telhado em escamas de dragão, no Passeig de Gràcia.`},{id:`pedrera`,name:`La Pedrera (Casa Milà)`,q:`Casa Milà`,ll:[41.3954,2.1619],radius:70,reward:40,desc:`Prédio ondulado de pedra de Gaudí, com chaminés como guerreiros no terraço.`},{id:`arc_triomf`,name:`Arco do Triunfo`,q:`Arc de Triomf`,ll:[41.391,2.1806],radius:70,reward:25,desc:`Arco de tijolo vermelho construído para a Exposição Universal de 1888.`},{id:`ciutadella`,name:`Parque da Ciutadella`,q:`Parc de la Ciutadella`,ll:[41.3884,2.1872],radius:140,reward:30,desc:`O grande parque com a cascata monumental e o lago.`},{id:`barceloneta`,name:`Praia da Barceloneta`,q:`Platja de la Barceloneta`,ll:[41.3784,2.1925],radius:150,reward:30,desc:`A praia da cidade, junto ao antigo bairro de pescadores.`},{id:`vela`,name:`Hotel Vela`,q:`W Barcelona`,ll:[41.3685,2.1901],radius:90,reward:25,desc:`O edifício em forma de vela no fim da praia, à entrada do porto.`},{id:`glories`,name:`Torre Glòries`,q:`Torre Glòries`,ll:[41.4034,2.1896],radius:90,reward:35,desc:`A torre em forma de bala, com 4500 janelas e luzes coloridas à noite.`},{id:`mnac`,name:`Museu Nacional de Arte da Catalunha`,q:`Museu Nacional d'Art de Catalunya`,ll:[41.3686,2.1535],radius:120,reward:40,desc:`O palácio no alto de Montjuïc, com a Fonte Mágica e as escadarias.`},{id:`estadi_olimpic`,name:`Estádio Olímpico`,q:`Estadi Olímpic Lluís Companys`,ll:[41.3647,2.1556],radius:120,reward:30,desc:`O estádio dos Jogos Olímpicos de 1992, em Montjuïc.`},{id:`castell_mjc`,name:`Castelo de Montjuïc`,q:`Castell de Montjuïc`,ll:[41.3637,2.1664],radius:110,reward:35,desc:`Fortaleza no alto do monte, com vista sobre o porto e a cidade.`},{id:`camp_nou`,name:`Estádio Camp Nou`,q:`Spotify Camp Nou`,ll:[41.3809,2.1228],radius:140,reward:40,desc:`O maior estádio de futebol da Europa, em Les Corts.`},{id:`park_guell`,name:`Parque Güell`,q:`Park Güell`,ll:[41.4145,2.1527],radius:140,reward:40,desc:`O parque de Gaudí com o banco de mosaicos e o lagarto colorido.`},{id:`bcn_aeroporto`,name:`Aeroporto de Barcelona-El Prat`,q:`Terminal 1`,ll:[41.2889,2.073],radius:250,reward:30,desc:`O aeroporto da cidade, entre o delta do Llobregat e o mar.`}],prune:{minArea:150,infra:{lamps:6e3,benches:3e3,crossings:12e3,walls:4e3,fences:2500,bus:2e3}}},londres:{title:`Londres`,country:`Reino Unido`,sea:`Rio Tamisa`,leftHand:!0,subtitle:`Londres real em 3D: Westminster, a Tower Bridge, a City, Canary Wharf, Greenwich e o London City Airport`,origin:[51.4975,-.0425],bbox:[-.15,.065,51.47,51.525],bounds:[-7450,-3050,7450,3050],hstep:8,cstep:12,spawn:`trafalgar`,cafe:`piccadilly`,stand:`canary`,entregas:`st_pauls`,airport:{name:`London City Airport`,code:`LCY`,ref:`lcy_aeroporto`,q:[`London City Airport`,`Terminal`],big:!0},historic:[[51.5005,-.1265,600],[51.5125,-.092,900]],landmarks:[{id:`big_ben`,name:`Big Ben`,q:`Elizabeth Tower`,ll:[51.5007,-.1246],radius:70,reward:50,desc:`A torre do relógio do Parlamento, com o sino de 13 toneladas.`},{id:`abbey`,name:`Abadia de Westminster`,q:`Westminster Abbey`,ll:[51.4993,-.1273],radius:80,reward:40,desc:`Igreja gótica onde são coroados os reis de Inglaterra.`},{id:`eye`,name:`London Eye`,q:`London Eye`,ll:[51.5033,-.1196],radius:80,reward:35,desc:`A roda gigante de 135 m na margem sul do Tamisa.`},{id:`buckingham`,name:`Palácio de Buckingham`,q:`Buckingham Palace`,ll:[51.5014,-.1419],radius:120,reward:45,desc:`A residência oficial do rei, no fim do Mall.`},{id:`trafalgar`,name:`Trafalgar Square`,q:`Trafalgar Square`,ll:[51.508,-.1281],radius:90,reward:30,desc:`A praça com a Coluna de Nelson, os leões e a National Gallery.`},{id:`piccadilly`,name:`Piccadilly Circus`,q:`Piccadilly Circus`,ll:[51.5101,-.134],radius:70,reward:30,desc:`O cruzamento dos ecrãs luminosos, no coração do West End.`},{id:`british_museum`,name:`Museu Britânico`,q:`British Museum`,ll:[51.5194,-.127],radius:100,reward:40,desc:`Um dos maiores museus do mundo, com a Pedra de Roseta.`},{id:`st_pauls`,name:`Catedral de São Paulo`,q:`St Paul's Cathedral`,ll:[51.5138,-.0984],radius:90,reward:40,desc:`A catedral da cúpula de Christopher Wren, na City.`},{id:`gherkin`,name:`The Gherkin`,q:`30 St Mary Axe`,ll:[51.5145,-.0803],radius:60,reward:30,desc:`O arranha-céus em forma de pepino, com a fachada em espiral.`},{id:`shard`,name:`The Shard`,q:`The Shard`,ll:[51.5045,-.0865],radius:70,reward:40,desc:`O arranha-céus de vidro de 310 m, o mais alto do Reino Unido.`},{id:`tower_london`,name:`Torre de Londres`,q:`Tower of London`,ll:[51.5081,-.0759],radius:110,reward:45,desc:`Fortaleza normanda de 1078, onde se guardam as Joias da Coroa.`},{id:`tower_bridge`,name:`Tower Bridge`,q:`Tower Bridge`,ll:[51.5055,-.0754],radius:90,reward:45,desc:`A ponte basculante de 1894 com as duas torres góticas.`},{id:`canary`,name:`Canary Wharf`,q:`One Canada Square`,ll:[51.5049,-.0195],radius:110,reward:30,desc:`O bairro financeiro das docas, com a torre da pirâmide no topo.`},{id:`o2`,name:`The O2`,q:`The O2`,ll:[51.503,.0032],radius:130,reward:30,desc:`A grande cúpula branca na península de Greenwich.`},{id:`cutty_sark`,name:`Cutty Sark`,q:`Cutty Sark`,ll:[51.4826,-.0096],radius:70,reward:35,desc:`O veleiro do chá de 1869, em doca seca em Greenwich.`},{id:`observatorio`,name:`Observatório Real de Greenwich`,q:`Royal Observatory`,ll:[51.4769,-5e-4],radius:90,reward:40,desc:`Onde passa o meridiano de Greenwich, a longitude zero.`},{id:`lcy_aeroporto`,name:`London City Airport`,q:`London City Airport`,ll:[51.5048,.0495],radius:200,reward:30,desc:`O aeroporto entre as antigas docas reais, a 11 km de Westminster.`}],prune:{minArea:35,infra:{lamps:6e3,benches:3e3,crossings:12e3,walls:4e3,fences:2500,bus:2e3}},noPalms:!0,noBeach:!0},paris:{title:`Paris`,country:`França`,inland:!0,base:24,noPalms:!0,noBeach:!0,subtitle:`Paris real em 3D: a Torre Eiffel, o Louvre, Notre-Dame, Montmartre, o Sena e o aeroporto de Orly`,origin:[48.8025,2.34],bbox:[2.27,2.41,48.715,48.89],bounds:[-5120,-9720,5120,9720],hstep:8,cstep:12,spawn:`concorde`,cafe:`opera`,stand:`montparnasse`,entregas:`bastille`,airport:{name:`Aeroporto de Paris-Orly`,code:`ORY`,ref:`ory_aeroporto`,q:[`Orly 4`,`Orly 1`,`Aéroport de Paris-Orly`],big:!0},historic:[[48.857,2.34,1800],[48.873,2.32,900]],landmarks:[{id:`eiffel`,name:`Torre Eiffel`,q:`Tour Eiffel`,ll:[48.8584,2.2945],radius:120,reward:60,desc:`A torre de ferro de 330 m, construída para a Exposição Universal de 1889.`},{id:`arc`,name:`Arco do Triunfo`,q:`Arc de Triomphe`,ll:[48.8738,2.295],radius:100,reward:45,desc:`No centro da Praça da Estrela, onde se juntam doze avenidas.`},{id:`concorde`,name:`Praça da Concórdia`,q:`Place de la Concorde`,ll:[48.8656,2.3212],radius:130,reward:30,desc:`A maior praça de Paris, com o obelisco egípcio de Luxor.`},{id:`louvre`,name:`Museu do Louvre`,q:`Pyramide du Louvre`,ll:[48.861,2.3358],radius:130,reward:50,desc:`O antigo palácio real, hoje o museu mais visitado do mundo, com a pirâmide de vidro.`},{id:`orsay`,name:`Museu de Orsay`,q:`Musée d'Orsay`,ll:[48.86,2.3266],radius:90,reward:35,desc:`Uma antiga estação de comboios, hoje museu dos impressionistas.`},{id:`notre_dame`,name:`Notre-Dame`,q:`Cathédrale Notre-Dame de Paris`,ll:[48.853,2.3499],radius:90,reward:50,desc:`A catedral gótica da Île de la Cité, reaberta depois do incêndio de 2019.`},{id:`pompidou`,name:`Centro Pompidou`,q:`Centre Pompidou`,ll:[48.8606,2.3522],radius:80,reward:30,desc:`O museu de arte moderna com os tubos e as escadas por fora.`},{id:`opera`,name:`Ópera Garnier`,q:`Palais Garnier`,ll:[48.872,2.3316],radius:90,reward:40,desc:`A ópera dourada do século XIX, no fim da Avenida da Ópera.`},{id:`invalides`,name:`Os Inválidos`,q:`Hôtel des Invalides`,ll:[48.855,2.3125],radius:120,reward:35,desc:`O hospital militar com a cúpula dourada, onde está o túmulo de Napoleão.`},{id:`pantheon`,name:`Panteão`,q:`Panthéon`,ll:[48.8462,2.3459],radius:80,reward:35,desc:`O templo neoclássico no Bairro Latino onde repousam os grandes franceses.`},{id:`luxembourg`,name:`Jardim do Luxemburgo`,q:`Palais du Luxembourg`,ll:[48.8484,2.3372],radius:140,reward:30,desc:`O palácio do Senado e o jardim com o lago e as cadeiras verdes.`},{id:`montparnasse`,name:`Torre Montparnasse`,q:`Tour Montparnasse`,ll:[48.8421,2.3219],radius:80,reward:30,desc:`O único arranha-céus do centro, com a melhor vista para a Torre Eiffel.`},{id:`bastille`,name:`Praça da Bastilha`,q:`Colonne de Juillet`,ll:[48.8532,2.3691],radius:90,reward:30,desc:`Onde ficava a prisão tomada em 1789, com a Coluna de Julho.`},{id:`sacre_coeur`,name:`Sacré-Cœur`,q:`Basilique du Sacré-Cœur`,ll:[48.8867,2.3431],radius:110,reward:50,desc:`A basílica branca no alto de Montmartre, sobre toda a cidade.`},{id:`bnf`,name:`Biblioteca Nacional`,q:`Bibliothèque nationale de France`,ll:[48.8338,2.3758],radius:110,reward:25,desc:`As quatro torres em forma de livro aberto, junto ao Sena.`},{id:`ory_aeroporto`,name:`Aeroporto de Paris-Orly`,q:`Orly 4`,ll:[48.7262,2.3652],radius:250,reward:30,desc:`O segundo aeroporto de Paris, a sul da cidade.`}],prune:{minArea:120,infra:{lamps:6e3,benches:3e3,crossings:12e3,walls:4e3,fences:2500,bus:2e3},band:[-1700,6900,600],simplify:1.2}},roma:{title:`Roma`,country:`Itália`,inland:!0,base:15,noPalms:!0,noBeach:!0,sea:`Rio Tibre`,subtitle:`Roma real em 3D: o Coliseu, o Fórum, o Panteão, o Vaticano, o Tibre e o aeroporto de Ciampino`,origin:[41.857,12.525],bbox:[12.435,12.615,41.779,41.935],bounds:[-7450,-8700,7450,8700],hstep:8,cstep:12,spawn:`venezia`,cafe:`trevi`,stand:`termini`,entregas:`latrao`,airport:{name:`Aeroporto de Roma-Ciampino`,code:`CIA`,ref:`cia_aeroporto`,q:[`Aeroporto di Roma-Ciampino`,`Ciampino`],big:!0},historic:[[41.897,12.479,1500],[41.9025,12.457,450]],prune:{minArea:120,infra:{lamps:6e3,benches:3e3,crossings:12e3,walls:4e3,fences:2500,bus:2e3},simplify:1.2},landmarks:[{id:`coliseu`,name:`Coliseu`,q:`Colosseo`,ll:[41.8902,12.4922],radius:120,reward:60,desc:`O anfiteatro dos imperadores Flávios, do ano 80, com lugar para 50 000 espectadores.`},{id:`forum`,name:`Fórum Romano`,q:`Foro Romano`,ll:[41.8925,12.4853],radius:120,reward:40,desc:`O centro da Roma antiga: templos, basílicas e o Arco de Septímio Severo.`},{id:`venezia`,name:`Praça de Veneza`,q:`Piazza Venezia`,ll:[41.8959,12.4826],radius:90,reward:25,desc:`A grande praça dominada pelo Vittoriano, o monumento branco a Vítor Emanuel II.`},{id:`pantheon`,name:`Panteão`,q:`Pantheon`,ll:[41.8986,12.4769],radius:70,reward:50,desc:`Templo romano com a maior cúpula de betão não armado do mundo, aberta no topo.`},{id:`trevi`,name:`Fontana di Trevi`,q:`Fontana di Trevi`,ll:[41.9009,12.4833],radius:60,reward:40,desc:`A fonte barroca onde se atira uma moeda para voltar a Roma.`},{id:`spagna`,name:`Praça de Espanha`,q:`Piazza di Spagna`,ll:[41.9058,12.4823],radius:80,reward:30,desc:`A escadaria da Trinità dei Monti e a fonte da Barcaccia.`},{id:`navona`,name:`Praça Navona`,q:`Piazza Navona`,ll:[41.8992,12.4731],radius:80,reward:30,desc:`Praça barroca sobre o antigo estádio de Domiciano, com a Fonte dos Quatro Rios.`},{id:`sao_pedro`,name:`Basílica de São Pedro`,q:`Basilica di San Pietro`,ll:[41.9022,12.4539],radius:150,reward:60,desc:`No Vaticano: a maior igreja do mundo, com a cúpula de Miguel Ângelo.`},{id:`castel`,name:`Castelo de Santo Ângelo`,q:`Castel Sant'Angelo`,ll:[41.9031,12.4663],radius:90,reward:35,desc:`O mausoléu de Adriano, depois fortaleza dos papas, junto ao Tibre.`},{id:`circo`,name:`Circo Máximo`,q:`Circo Massimo`,ll:[41.8861,12.4851],radius:150,reward:25,desc:`O antigo estádio das corridas de quadrigas, hoje um grande relvado.`},{id:`termini`,name:`Estação Termini`,q:`Roma Termini`,ll:[41.901,12.5016],radius:120,reward:20,desc:`A maior estação ferroviária de Itália.`},{id:`trastevere`,name:`Trastevere`,q:`Santa Maria in Trastevere`,ll:[41.8894,12.4703],radius:90,reward:30,desc:`O bairro de ruelas na margem direita do Tibre, à volta de Santa Maria.`},{id:`latrao`,name:`São João de Latrão`,q:`Arcibasilica di San Giovanni in Laterano`,ll:[41.8859,12.5057],radius:110,reward:35,desc:`A catedral de Roma, a mais antiga das quatro basílicas papais.`},{id:`caracalla`,name:`Termas de Caracalla`,q:`Terme di Caracalla`,ll:[41.879,12.4925],radius:130,reward:30,desc:`As ruínas gigantes dos banhos públicos do século III.`},{id:`borghese`,name:`Villa Borghese`,q:`Villa Borghese`,ll:[41.9128,12.4852],radius:200,reward:25,desc:`O grande parque de Roma, com a Galeria Borghese.`},{id:`cia_aeroporto`,name:`Aeroporto de Ciampino`,q:`Aeroporto di Roma-Ciampino`,ll:[41.799,12.593],radius:250,reward:30,desc:`O segundo aeroporto de Roma, na Via Appia Nuova.`}]}},wd,Td=`costa`,Ed=Cd,Dd={name:`Aeródromo de Aveiro (São Jacinto)`,code:`AVR`,ll:[40.6566,-8.7413],big:!1},Od=`fow-costa-zona`,kd={costa:[`à `,`para a `,`da `],lisboa:[`a `,`para `,`de `],porto:[`ao `,`para o `,`do `],faro:[`a `,`para `,`de `],figueira:[`à `,`para a `,`da `]},Ad=(e,t)=>{var n,r;return((n=(r=kd[e])==null?void 0:r[0])==null?`a `:n)+t},jd=(e,t)=>{var n,r;return((n=(r=kd[e])==null?void 0:r[1])==null?`para `:n)+t},Md=(e,t)=>{var n,r;return((n=(r=kd[e])==null?void 0:r[2])==null?`de `:n)+t};function Nd(){let e=null;try{e=new URLSearchParams(location.search).get(`zona`)}catch(e){}try{var t;e=(t=e)==null?sessionStorage.getItem(Od):t}catch(e){}return e&&(e===`costa`||e in Ed)?e:`costa`}var Pd=Nd(),Z=(wd=Ed[Pd])==null?null:wd,Fd=Pd===`paris`?`paris`:Pd===`londres`?`london`:Pd===`roma`||Pd===`madrid`||Pd===`barcelona`?`med`:`pt`,Id=Z?`./world-${Pd}/`:`./world-costa3/`,Ld=Z?0:10.5*Math.PI/180,Rd=Z?Z.origin:[40.1497,-8.8668],zd=`Costa de Prata`,Bd=`Costa <span>de Prata</span>`,Vd=Z?Z.subtitle:`Mundo aberto real de 63 km: Figueira da Foz, Cabo Mondego, Tocha, Mira, Vagueira, Costa Nova, Barra e Aveiro`,Hd=Z?Z.title:`Costa de Prata (Figueira da Foz → Aveiro)`,Ud=Z?Z.title:`Costa de Prata`,Wd=`fow-costa-`,Gd=e=>e.startsWith(`fow-costa-`),Kd=[{id:`costa`,name:`Costa de Prata`,airport:Dd.name,code:Dd.code,ll:Dd.ll},...Object.entries(Ed).map(([e,t])=>{var n,r;return{id:e,name:t.title,country:t.country,airport:t.airport.name,code:t.airport.code,ll:(n=(r=t.landmarks.find(e=>e.id===t.airport.ref))==null?void 0:r.ll)==null?t.origin:n}})],qd={lat:Rd[0],lon:Rd[1]},Jd=111132,Yd=111320*Math.cos(qd.lat*Math.PI/180),Xd=Math.cos(Ld),Zd=Math.sin(Ld);function Qd(e,t){let n=(t-qd.lon)*Yd,r=-(e-qd.lat)*Jd;return{x:n*Xd+r*Zd,z:-n*Zd+r*Xd}}function $d(e,t){let n=e*Xd-t*Zd,r=e*Zd+t*Xd;return{lat:qd.lat-r/Jd,lon:qd.lon+n/Yd}}var ef=(e,t,n)=>e<t?t:e>n?n:e,tf=(e,t,n)=>e+(t-e)*n,nf=(e,t,n)=>{let r=ef((n-e)/(t-e),0,1);return r*r*(3-2*r)};function rf(e){for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function af(e,t,n,r){return e+rf(t-e)*(1-Math.exp(-n*r))}function of(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function sf(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function cf(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return n=Math.imul(n^n>>>13,0x4bf19f61),((n^n>>>16)>>>0)/4294967296}function lf(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=cf(n,r),l=cf(n+1,r),u=cf(n,r+1),d=cf(n+1,r+1);return tf(tf(c,l,o),tf(u,d,o),s)*2-1}function uf(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?((e-n)*o+(t-r)*s)/c:0;l=ef(l,0,1);let u=n+o*l,d=r+s*l;return{d:Math.hypot(e-u,t-d),t:l}}function df(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i],s=n[a];o.z>t!=s.z>t&&e<(s.x-o.x)*(t-o.z)/(s.z-o.z)+o.x&&(r=!r)}return r}function ff(e,t){if(e.length<2)return e.slice();let n=[];for(let r=0;r<e.length-1;r++){let i=e[Math.max(0,r-1)],a=e[r],o=e[r+1],s=e[Math.min(e.length-1,r+2)],c=Math.hypot(o.x-a.x,o.z-a.z),l=Math.max(1,Math.ceil(c/(t*.5)));for(let e=0;e<l;e++){let t=e/l,r=t*t,c=r*t,u=(e,n,i,a)=>.5*(2*n+(-e+i)*t+(2*e-5*n+4*i-a)*r+(-e+3*n-3*i+a)*c);n.push({x:u(i.x,a.x,o.x,s.x),z:u(i.z,a.z,o.z,s.z)})}}n.push({...e[e.length-1]});let r=[n[0]],i=0;for(let e=1;e<n.length;e++)i+=Math.hypot(n[e].x-n[e-1].x,n[e].z-n[e-1].z),i>=t&&(r.push(n[e]),i=0);let a=n[n.length-1],o=r[r.length-1];return Math.hypot(a.x-o.x,a.z-o.z)>t*.3?r.push(a):r[r.length-1]=a,r}var pf=[{id:`relogio`,ref:`relogio`,name:`Torre do Relógio`,radius:35,reward:30,desc:`Torre modernista de cerca de 23 m na Avenida 25 de Abril, junto à Praia do Relógio.`,fallback:[40.1494,-8.8668]},{id:`forte`,ref:`forte`,name:`Forte de Santa Catarina`,radius:45,reward:30,desc:`Fortaleza abaluartada que defendia a foz do Mondego; farolim desde 1886.`,fallback:[40.1481,-8.8663]},{id:`claridade`,ref:`claridade`,name:`Praia da Claridade`,radius:160,reward:20,desc:`Areal urbano muito largo, entre o Relógio e Buarcos.`,fallback:[40.1646,-8.8723]},{id:`casino`,ref:`casino`,name:`Casino e Bairro Novo`,radius:50,reward:25,desc:`O casino histórico no coração do Bairro Novo, a zona de veraneio da Belle Époque.`,fallback:[40.1501,-8.8633]},{id:`sotto`,ref:`sotto`,name:`Palácio Sotto Mayor`,radius:45,reward:25,desc:`Palacete do início do século XX com jardins, perto da marginal.`,fallback:[40.159,-8.8633]},{id:`museu`,ref:`museu`,name:`Museu Municipal Santos Rocha`,radius:45,reward:25,desc:`Museu de arqueologia e etnografia junto ao Parque das Abadias.`,fallback:[40.1526,-8.8606]},{id:`abadias`,ref:`abadias`,name:`Parque das Abadias`,radius:90,reward:20,desc:`Grande parque verde no centro da cidade.`,fallback:[40.1528,-8.862]},{id:`mercado`,ref:`mercado`,name:`Mercado Municipal`,radius:40,reward:20,desc:`O mercado da Baixa, perto da Câmara Municipal.`,fallback:[40.1489,-8.8619]},{id:`buarcos`,ref:`buarcos`,name:`Fortaleza de Buarcos`,radius:60,reward:30,desc:`Muralha da antiga vila piscatória de Buarcos.`,fallback:[40.1647,-8.8791]},{id:`museu_mar`,ref:`museu_mar`,name:`Núcleo Museológico do Mar`,radius:45,reward:25,desc:`Memória da pesca e da vida marítima em Buarcos.`,fallback:[40.1653,-8.8765]},{id:`estacao`,ref:`estacao`,name:`Estação Ferroviária`,radius:50,reward:20,desc:`Terminal da Linha do Oeste e do Ramal da Figueira da Foz.`,fallback:[40.1484,-8.8481]},{id:`ponte`,ref:`ponte`,name:`Ponte Edgar Cardoso`,radius:120,reward:40,desc:`Ponte atirantada de 1421 m sobre o Mondego, com vão central de 225 m.`,fallback:[40.1453,-8.842]},{id:`cabedelo`,ref:`cabedelo`,name:`Praia do Cabedelo`,radius:130,reward:25,desc:`Praia de surf na margem sul da foz do Mondego.`,fallback:[40.1395,-8.8628]},{id:`gala`,ref:`gala`,name:`Cova-Gala`,radius:140,reward:25,desc:`Povoação piscatória e praias a sul do Mondego.`,fallback:[40.1195,-8.8649]},{id:`sal`,ref:`sal`,name:`Núcleo Museológico do Sal`,radius:80,reward:35,desc:`Salinas da Ilha da Morraceira, no estuário do Mondego.`,fallback:[40.112,-8.833]},{id:`chamine`,ref:`chamine`,name:`Chaminé de Buarcos`,radius:60,reward:25,desc:`Antiga chaminé industrial na encosta do Cabo Mondego.`,fallback:[40.1734,-8.8942]},{id:`miradouro`,ref:`miradouro`,name:`Miradouro do Cabo Mondego`,radius:70,reward:40,desc:`Vista sobre a baía de Buarcos e a cidade.`,fallback:[40.1793,-8.9045]},{id:`farol`,ref:`farol`,name:`Farol do Cabo Mondego`,radius:60,reward:50,desc:`Farol no extremo do promontório do Cabo Mondego.`,fallback:[40.1909,-8.9049]},{id:`bandeira`,ref:`bandeira`,name:`Miradouro da Bandeira`,radius:70,reward:50,desc:`Miradouro da Serra da Boa Viagem.`,fallback:[40.2024,-8.8799]},{id:`murtinheira`,ref:`murtinheira`,name:`Praia da Murtinheira`,radius:120,reward:45,desc:`Praia selvagem sob as arribas, a norte da serra.`,fallback:[40.2072,-8.8976]},{id:`quiaios`,ref:`quiaios`,name:`Praia de Quiaios`,radius:140,reward:45,desc:`Praia extensa a norte da Serra da Boa Viagem.`,fallback:[40.2199,-8.8899]}].map(e=>({...e,pos:Qd(e.fallback[0],e.fallback[1])}));Pd===`costa`&&pf.push(...[{id:`p_tocha`,ref:`p_tocha`,name:`Praia da Tocha`,radius:150,reward:40,desc:`Praia de areal imenso com os antigos palheiros de madeira dos pescadores.`,fallback:[40.329,-8.8437]},{id:`p_mira`,ref:`p_mira`,name:`Praia de Mira`,radius:160,reward:45,desc:`Praia da arte xávega, onde os barcos ainda são puxados para a areia.`,fallback:[40.456,-8.803]},{id:`lagoa_mira`,ref:`lagoa_mira`,name:`Lagoa de Mira`,radius:150,reward:40,desc:`Lagoa de água doce rodeada de pinhal, a nascente das dunas.`,fallback:[40.4416,-8.7522]},{id:`p_poco`,ref:`p_poco`,name:`Praia do Poço da Cruz`,radius:140,reward:35,desc:`Praia tranquila entre o pinhal e o mar, a norte de Mira.`,fallback:[40.4893,-8.7918]},{id:`vagueira`,ref:`vagueira`,name:`Praia da Vagueira`,radius:160,reward:40,desc:`Praia de Vagos, conhecida pelo surf e pela arte xávega.`,fallback:[40.565,-8.7688]},{id:`costa_nova`,ref:`costa_nova`,name:`Costa Nova (palheiros às riscas)`,radius:170,reward:55,desc:`Os famosos palheiros às riscas coloridas, entre a ria e o mar.`,fallback:[40.6125,-8.7505]},{id:`farol_barra`,ref:`farol_barra`,name:`Farol da Barra`,radius:90,reward:60,desc:`O farol mais alto de Portugal, com 62 m, à entrada da Ria de Aveiro.`,fallback:[40.6428,-8.7478]},{id:`museu_ilhavo`,ref:`museu_ilhavo`,name:`Museu Marítimo de Ílhavo`,radius:70,reward:40,desc:`Museu da pesca do bacalhau e da vida dos marítimos de Ílhavo.`,fallback:[40.6045,-8.666]},{id:`vista_alegre`,ref:`vista_alegre`,name:`Vista Alegre`,radius:110,reward:40,desc:`Aldeia operária e capela junto à histórica fábrica de porcelana.`,fallback:[40.5894,-8.6836]},{id:`rossio`,ref:`rossio`,name:`Rossio e Canal Central`,radius:120,reward:50,desc:`O coração de Aveiro, com os canais e os barcos moliceiros.`,fallback:[40.6427,-8.6565]},{id:`salinas_av`,ref:`salinas_av`,name:`Salinas de Aveiro`,radius:150,reward:40,desc:`Marinhas de sal na ria, junto à cidade.`,fallback:[40.6458,-8.6627]},{id:`forum_aveiro`,ref:`forum_aveiro`,name:`Ponte dos Laços e Fórum`,radius:90,reward:30,desc:`Ponte pedonal sobre o canal, no centro comercial ao ar livre.`,fallback:[40.6404,-8.6516]},{id:`est_aveiro`,ref:`est_aveiro`,name:`Estação de Aveiro (azulejos)`,radius:80,reward:45,desc:`A estação antiga, coberta de painéis de azulejo com cenas da região.`,fallback:[40.6442,-8.6406]}].map(e=>({...e,pos:Qd(e.fallback[0],e.fallback[1])}))),Z&&pf.splice(0,pf.length,...Z.landmarks.map(e=>({id:e.id,ref:e.id,name:e.name,radius:e.radius,reward:e.reward,desc:e.desc,fallback:e.ll,pos:Qd(e.ll[0],e.ll[1])})));var mf=Z?Z.spawn:`relogio`,hf=[{id:`cafe-mar-largo`,name:`Café Mar Largo`,kind:`cafe`,pos:{x:0,z:0},heading:0,anchor:Z?Z.cafe:`relogio`,offset:Z?[60,60]:[-40,-60]},{id:`stand-atlantico`,name:`Stand Atlântico (veículos)`,kind:`stand`,pos:{x:0,z:0},heading:0,anchor:Z?Z.stand:`estacao`,offset:Z?[90,60]:[-180,-90]},{id:`entregas`,name:`Central de Entregas Foz`,kind:`entregas`,pos:{x:0,z:0},heading:0,anchor:Z?Z.entregas:`mercado`,offset:Z?[80,-60]:[200,40]}];Z?hf.push({id:`aeroporto`,name:`${Z.airport.name} · Partidas`,kind:`aeroporto`,pos:{x:0,z:0},heading:0,anchor:Z.airport.ref,offset:[0,0]}):Pd===`costa`&&hf.push({id:`aeroporto`,name:`Aeródromo de São Jacinto · Partidas`,kind:`aeroporto`,pos:{x:0,z:0},heading:0,anchor:``,offset:[0,0],anchorLL:[40.6585,-8.7372]},{id:`lancha-barra`,name:`Lancha para o Aeródromo (Forte da Barra)`,kind:`lancha`,pos:{x:0,z:0},heading:0,anchor:``,offset:[0,0],anchorLL:[40.6436,-8.7338]},{id:`lancha-sj`,name:`Lancha para a Barra (São Jacinto)`,kind:`lancha`,pos:{x:0,z:0},heading:0,anchor:``,offset:[0,0],anchorLL:[40.6605,-8.729]});var gf={pos:{x:0,z:0},heading:0},_f=[{name:`Figueira da Foz, Buarcos, Cabedelo, Cova-Gala, Morraceira`,estado:`Fase 2 · dados reais (edifícios, estradas, relevo)`},{name:`Serra da Boa Viagem, Cabo Mondego, Quiaios`,estado:`Fase 2 · dados reais; vegetação procedimental`},{name:`Coimbra, Aveiro, Leiria, Viseu`,estado:`Planeado (fase 4)`},{name:`Lisboa, Porto`,estado:`Planeado (fase 4)`},{name:`Madrid (aeroporto cenográfico)`,estado:`Planeado (fase 4, prioridade)`},{name:`Salamanca, Barcelona, Sevilha`,estado:`Planeado (fase 4)`}],vf=Z?{minX:Z.bounds[0],minZ:Z.bounds[1],maxX:Z.bounds[2],maxZ:Z.bounds[3]}:{minX:-5200,maxX:9800,minZ:-58400,maxZ:5600};function yf(e){for(let t of pf){let n=e.refs[t.ref],r=Qd(t.fallback[0],t.fallback[1]);t.pos=n&&Math.hypot(n[0]-r.x,n[1]-r.z)<1200?{x:n[0],z:n[1]}:r}}var bf=Uint8Array,xf=Uint16Array,Sf=Int32Array,Cf=new bf([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),wf=new bf([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Tf=new bf([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ef=function(e,t){for(var n=new xf(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new Sf(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},Df=Ef(Cf,2),Of=Df.b,kf=Df.r;Of[28]=258,kf[258]=28;var Af=Ef(wf,0),jf=Af.b;Af.r;for(var Mf=new xf(32768),Nf=0;Nf<32768;++Nf){var Pf=(Nf&43690)>>1|(Nf&21845)<<1;Pf=(Pf&52428)>>2|(Pf&13107)<<2,Pf=(Pf&61680)>>4|(Pf&3855)<<4,Mf[Nf]=((Pf&65280)>>8|(Pf&255)<<8)>>1}for(var Ff=(function(e,t,n){for(var r=e.length,i=0,a=new xf(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new xf(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new xf(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[Mf[d]>>c]=l}else for(s=new xf(r),i=0;i<r;++i)e[i]&&(s[i]=Mf[o[e[i]-1]++]>>15-e[i]);return s}),If=new bf(288),Nf=0;Nf<144;++Nf)If[Nf]=8;for(var Nf=144;Nf<256;++Nf)If[Nf]=9;for(var Nf=256;Nf<280;++Nf)If[Nf]=7;for(var Nf=280;Nf<288;++Nf)If[Nf]=8;for(var Lf=new bf(32),Nf=0;Nf<32;++Nf)Lf[Nf]=5;var Rf=Ff(If,9,1),zf=Ff(Lf,5,1),Bf=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},Vf=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},Hf=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},Uf=function(e){return(e+7)/8|0},Wf=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new bf(e.subarray(t,n))},Gf=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],Kf=function(e,t,n){var r=Error(t||Gf[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,Kf),!n)throw r;return r},qf=function(e,t,n,r){var i=e.length,a=r?r.length:0,o=i*8,s=!n,c=t.i,l=s||c!=2,u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n;if(!i||u&&!p)return s?new bf(0):n.subarray(0,t.b||0);s&&(n=new bf(i*3));var _=function(e){var t=n.length;if(e>t){var r=new bf(Math.max(t*2,e));r.set(n),n=r}};do{if(!p){u=Vf(e,d,1);var v=Vf(e,d+1,3);if(d+=3,!v){var y=Uf(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&Kf(0);break}l&&_(f+b),n.set(e.subarray(y,Math.min(x,y+n.length-f)),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=Rf,m=zf,h=9,g=5;else if(v==2){var S=Vf(e,d,31)+257,C=Vf(e,d+10,15)+4,w=S+Vf(e,d+5,31)+1;d+=14;for(var T=new bf(w),E=new bf(19),D=0;D<C;++D)E[Tf[D]]=Vf(e,d+D*3,7);d+=C*3;for(var O=Bf(E),k=(1<<O)-1,A=Ff(E,O,1),D=0;D<w;){var j=A[Vf(e,d,k)];d+=j&15;var y=j>>4;if(y<16)T[D++]=y;else{var M=0,N=0;for(y==16?(N=3+Vf(e,d,3),d+=2,M=T[D-1]):y==17?(N=3+Vf(e,d,7),d+=3):y==18&&(N=11+Vf(e,d,127),d+=7);N--;)T[D++]=M}}var ee=T.subarray(0,S),P=T.subarray(S);h=Bf(ee),g=Bf(P),p=Ff(ee,h,1),m=Ff(P,g,1)}else Kf(1);if(d>o){c&&Kf(0);break}}l&&_(f+131072);for(var te=(1<<h)-1,ne=(1<<g)-1,re=d;;re=d){var M=p[Hf(e,d)&te],ie=M>>4;if(d+=M&15,d>o){c&&Kf(0);break}if(M||Kf(2),ie<256)n[f++]=ie;else if(ie==256){re=d,p=null;break}else{var ae=ie-254;if(ie>264){var D=ie-257,oe=Cf[D];ae=Vf(e,d,(1<<oe)-1)+Of[D],d+=oe}var se=m[Hf(e,d)&ne],ce=se>>4;se||Kf(3),d+=se&15;var P=jf[ce];if(ce>3){var oe=wf[ce];P+=Hf(e,d)&(1<<oe)-1,d+=oe}if(d>o){c&&Kf(0);break}l&&_(f+131072);var F=f+ae;if(f<P){var I=a-P,le=Math.min(P,F);for(I+f<0&&Kf(3);f<le;++f)n[f]=r[I+f]}for(;f<F;++f)n[f]=n[f-P]}}t.l=p,t.p=re,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u&&(l||f<n.length));return f!=n.length&&s?Wf(n,0,f):n.subarray(0,f)},Jf=new bf(0),Yf=function(e,t){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&Kf(6,`invalid zlib data`),(e[1]>>5&1)==+!t&&Kf(6,`invalid zlib data: `+(e[1]&32?`need`:`unexpected`)+` dictionary`),(e[1]>>3&4)+2};function Xf(e,t){return qf(e.subarray(Yf(e,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Zf=typeof TextDecoder<`u`&&new TextDecoder;try{Zf.decode(Jf,{stream:!0})}catch(e){}var Qf={sand:[`a`,0],forest:[`a`,1],grass:[`a`,2],pond:[`b`,0],scrub:[`b`,1],paved:[`b`,2],farm:[`c`,0],rock:[`c`,1],wet:[`c`,2]};function $f(e,t){let n=new DataView(e),r=String.fromCharCode(n.getUint8(0),n.getUint8(1),n.getUint8(2),n.getUint8(3)),i=t===`FOWH`&&r===`FOWD`;if(r!==t&&!i)throw Error(`formato inválido (${r} ≠ ${t})`);let a=n.getUint32(4,!0),o=n.getUint32(8,!0),s=n.getFloat32(12,!0),c=n.getFloat32(16,!0),l=n.getFloat32(20,!0),u=n.getFloat32(24,!0),d=a*o;if(e.byteLength<28+d*2)throw Error(`ficheiro truncado`);let f=new Float32Array(d);if(i){let t=new Uint8Array(e,28,d*2),n=0;for(let e=0;e<o;e++){let r=0;for(let i=0;i<a;i++){let o=e*a+i,s=(t[o]<<8|t[d+o])-32768;r=i===0?n+=s:r+s,f[o]=r*u}}return{nx:a,nz:o,x0:s,z0:c,step:l,data:f}}let p=new Int16Array(e.slice(28,28+d*2));for(let e=0;e<d;e++)f[e]=p[e]*u;return{nx:a,nz:o,x0:s,z0:c,step:l,data:f}}function ep(e,t,n,r,i=4){let a=Math.ceil(e.w/i),o=Math.ceil(e.h/i),s=a*o,c=new Uint8Array(s);for(let t=0;t<o;t++)for(let n=0;n<a;n++)c[t*a+n]=+(e.data[Math.min(e.h-1,t*i)*e.w+Math.min(e.w-1,n*i)]>127);let l=r*i,u=l,d=l*Math.SQRT2,f=e=>{let t=new Float32Array(s);for(let n=0;n<s;n++)t[n]=c[n]===e?0:1e9;for(let e=0;e<o;e++)for(let n=0;n<a;n++){let r=e*a+n,i=t[r];n>0&&(i=Math.min(i,t[r-1]+u)),e>0&&(i=Math.min(i,t[r-a]+u),n>0&&(i=Math.min(i,t[r-a-1]+d)),n<a-1&&(i=Math.min(i,t[r-a+1]+d))),t[r]=i}for(let e=o-1;e>=0;e--)for(let n=a-1;n>=0;n--){let r=e*a+n,i=t[r];n<a-1&&(i=Math.min(i,t[r+1]+u)),e<o-1&&(i=Math.min(i,t[r+a]+u),n<a-1&&(i=Math.min(i,t[r+a+1]+d)),n>0&&(i=Math.min(i,t[r+a-1]+d))),t[r]=i}return t},p=f(1),m=f(0),h=new Float32Array(s);for(let e=0;e<s;e++)h[e]=c[e]?-m[e]:p[e];return{nx:a,nz:o,x0:t,z0:n,step:l,data:h}}function tp(e,t,n){let r=(t-e.x0)/e.step,i=(n-e.z0)/e.step;r<0?r=0:r>e.nx-1.0001&&(r=e.nx-1.0001),i<0?i=0:i>e.nz-1.0001&&(i=e.nz-1.0001);let a=r|0,o=i|0,s=r-a,c=i-o,l=e.data,u=o*e.nx+a,d=l[u]+(l[u+1]-l[u])*s;return d+(l[u+e.nx]+(l[u+e.nx+1]-l[u+e.nx])*s-d)*c}function np(e){let t=new DataView(e);if(String.fromCharCode(t.getUint8(0),t.getUint8(1),t.getUint8(2),t.getUint8(3))!==`FOWB`)throw Error(`formato de edifícios inválido`);let n=t.getUint32(8,!0),r=Array(n),i=12;for(let e=0;e<n;e++){let n=t.getInt32(i,!0)/10,a=t.getInt32(i+4,!0)/10,o=t.getUint8(i+8),s=t.getUint8(i+9),c=t.getUint8(i+10),l=t.getUint8(i+11),u=t.getUint8(i+12),d=t.getUint8(i+13)/10,f=t.getInt16(i+14,!0),p=t.getUint16(i+16,!0)/10,m=t.getUint16(i+18,!0)/10,h=t.getInt16(i+20,!0)/1e4,g=t.getUint8(i+22);i+=23;let _=[];for(let e=0;e<g;e++){let e=t.getUint16(i,!0);i+=2;let r=Array(e);for(let o=0;o<e;o++)r[o]={x:n+t.getInt16(i,!0)/10,z:a+t.getInt16(i+2,!0)/10},i+=4;_.push(r)}r[e]={cx:n,cz:a,floors:o,style:s,roof:c,flags:l,front:u,floorH:d,name:f,hw:p,hd:m,angle:h,rings:_}}if(i!==e.byteLength)throw Error(`edifícios: ${e.byteLength-i} bytes por ler`);return r}function rp(e,t,n,r){let i=Math.min(e.w-1,Math.max(0,Math.floor((t-e.x0)/e.step))),a=Math.min(e.h-1,Math.max(0,Math.floor((n-e.z0)/e.step))),[o,s]=Qf[r];return e[o][(a*e.w+i)*4+s]/255}function ip(e,t,n){let r=e.height,i=Math.min(e.sea.w-1,Math.max(0,Math.round((t-r.x0)/r.step))),a=Math.min(e.sea.h-1,Math.max(0,Math.round((n-r.z0)/r.step)));return e.sea.data[a*e.sea.w+i]}function ap(e){if(e.channels===4)return e.data;let t=new Uint8Array(e.w*e.h*4);for(let n=0,r=e.w*e.h;n<r;n++){for(let r=0;r<e.channels&&r<3;r++)t[n*4+r]=e.data[n*e.channels+r];t[n*4+3]=255}return t}var op=null;function sp(e){op=e}function cp(){if(!op)throw Error(`dados do mundo ainda não carregados`);return op}function lp(){return op!==null}async function up(e){let t=new Uint8Array(e),n=new DataView(e);if(t[0]!==137||t[1]!==80)return null;let r=8,i=0,a=0,o=0,s=[];for(;r+8<=t.length;){let e=n.getUint32(r),c=String.fromCharCode(t[r+4],t[r+5],t[r+6],t[r+7]);if(c===`IHDR`){i=n.getUint32(r+8),a=n.getUint32(r+12);let e=t[r+17];if(o=e===0?1:e===2?3:e===4?2:e===6?4:0,t[r+16]!==8||!o||t[r+20]!==0)return null}else if(c===`IDAT`)s.push(t.subarray(r+8,r+8+e));else if(c===`IEND`)break;r+=12+e}if(!i||!a||!s.length)return null;let c=0;for(let e of s)c+=e.length;let l=new Uint8Array(c);c=0;for(let e of s)l.set(e,c),c+=e.length;let u=Xf(l),d=i*o;if(u.length<(d+1)*a)return null;let f=new Uint8Array(d*a);for(let e=0;e<a;e++){let t=u[e*(d+1)],n=e*(d+1)+1,r=e*d,i=r-d;for(let a=0;a<d;a++){let s=a>=o?f[r+a-o]:0,c=e>0?f[i+a]:0,l=a>=o&&e>0?f[i+a-o]:0,d=u[n+a];if(t===1)d+=s;else if(t===2)d+=c;else if(t===3)d+=s+c>>1;else if(t===4){let e=s+c-l,t=Math.abs(e-s),n=Math.abs(e-c),r=Math.abs(e-l);d+=t<=n&&t<=r?s:n<=r?c:l}f[r+a]=d&255}}return{w:i,h:a,data:f,channels:o}}async function dp(e){let t=await up(e);return t&&t.channels===1?t:null}async function fp(e,t){let n;try{n=await dp(await e.bin(`${t}.png`))}catch(e){n=null}let r=n?{w:n.w,h:n.h,data:n.data,channels:1}:await e.image(`${t}.png`),i=r.w*r.h,a=r.channels,o=new Uint8Array(i);for(let e=0;e<i;e++)o[e]=r.data[e*a];let s=o[0]|o[1]<<8|o[2]<<16|o[3]<<24;if(s<0||s>o.length-4)throw Error(`${t}: comprimento inválido no PNG`);return o.slice(4,4+s).buffer}async function pp(e,t){return JSON.parse(new TextDecoder().decode(await fp(e,t)))}function mp(e,t={}){let n=async n=>{if(t.delay&&await new Promise(e=>setTimeout(e,t.delay)),t.fail&&Math.random()<t.fail)throw Error(`falha simulada ao obter ${n}`);let r=await fetch(e+n);if(!r.ok)throw Error(`${n}: HTTP ${r.status}`);return r},r=async e=>{let t;for(let n=0;n<5;n++)try{return await e()}catch(e){t=e,await new Promise(e=>setTimeout(e,200*2**n))}throw t};return{bin:e=>r(async()=>(await n(e)).arrayBuffer()),json:e=>r(async()=>(await n(e)).json()),image:e=>r(async()=>{let t=await(await n(e)).arrayBuffer();try{let e=await up(t);if(e)return e}catch(e){}let r=new Blob([t],{type:`image/png`}),i=await createImageBitmap(r,{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),a=document.createElement(`canvas`);a.width=i.width,a.height=i.height;let o=a.getContext(`2d`,{willReadFrequently:!0});o.drawImage(i,0,0);let s=o.getImageData(0,0,i.width,i.height).data;return i.close(),{w:a.width,h:a.height,data:s,channels:4}})}}async function hp(e,t=()=>{}){t(0,`metadados`);let n=await e.json(`meta.json`);t(.1,`relevo`);let r=$f(await fp(e,`height.bin`),`FOWH`);t(.35,`cobertura do solo`);let[i,a,o,s]=await Promise.all([e.image(`cover_a.png`),e.image(`cover_b.png`),e.image(`cover_c.png`),(async()=>{try{let t=await dp(await e.bin(`sea.png`));if(t)return{...t,channels:1}}catch(e){}return e.image(`sea.png`)})()]),c=new Uint8Array(s.w*s.h);for(let e=0;e<c.length;e++)c[e]=s.data[e*s.channels];let l=ep({w:s.w,h:s.h,data:c},r.x0,r.z0,r.step);t(.6,`estradas e edifícios`);let[u,d,f,p,m,h]=await Promise.all([pp(e,`roads.json`),fp(e,`buildings.bin`),e.json(`building_names.json`),pp(e,`water.json`),pp(e,`infra.json`),e.json(`places.json`)]);t(.9,`a descodificar`);let g=np(d),_={w:i.w,h:i.h,step:n.cstep,x0:n.bounds[0],z0:n.bounds[1],a:ap(i),b:ap(a),c:ap(o)};return{meta:n,height:r,coast:l,sea:{w:s.w,h:s.h,data:c},cover:_,roads:u,buildings:g,buildingNames:f,water:p,infra:m,places:h}}function gp(e,t){let n=Math.PI/180,r=(t[0]-e[0])*n,i=(t[1]-e[1])*n,a=Math.sin(r/2)**2+Math.cos(e[0]*n)*Math.cos(t[0]*n)*Math.sin(i/2)**2;return 12742*Math.asin(Math.sqrt(a))}function _p(){let e=Kd.find(e=>e.id===Pd);return e?Kd.filter(e=>e.id!==Pd).map(t=>{let n=gp(e.ll,t.ll),r=Pd===`costa`||t.id===`costa`,i=!!(t.country||e.country),a=Math.round((r?60+n*.25:39+n*.12)+(i?20:0)),o=Math.round(n/(r?230:640)*60+20);return{id:t.id,name:t.name,country:t.country,airport:t.airport,code:t.code,km:n,price:a,mins:o}}):[]}var vp=e=>`${Math.floor(e/60)?Math.floor(e/60)+` h `:``}${e%60} min`;function yp(){try{var e;let t=JSON.parse((e=sessionStorage.getItem(`fow-costa-voo`))==null?`null`:e);if(t&&t.to===Pd&&Date.now()-t.at<12e5)return t}catch(e){}return null}function bp(){try{sessionStorage.removeItem(Wd+`voo`)}catch(e){}}function xp(e,t){let n=document.createElement(`div`);n.style.cssText=`position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#fff;background:rgba(5,12,22,.96);font:600 20px system-ui,sans-serif;z-index:60;text-align:center;padding:20px;pointer-events:none;opacity:0;transition:opacity 1s`;let r=Math.round(e.km/(Pd===`costa`||e.id===`costa`?230:640)*60+20);n.innerHTML=`<div style="font-size:42px">✈</div><div>Em voo ${jd(e.id,e.name)}</div><div style="font-weight:400;font-size:15px;opacity:.8">${Math.round(e.km)} km · cerca de ${r} min de voo (no jogo passa num instante)</div><div style="width:min(70vw,360px);height:6px;border-radius:3px;background:rgba(255,255,255,.2);overflow:hidden"><div style="height:100%;width:0;background:#f2b705;transition:width 3.2s linear"></div></div>`,document.body.appendChild(n),requestAnimationFrame(()=>{n.style.opacity=`1`,n.querySelector(`div:last-child > div`).style.width=`100%`}),t==null||t();try{sessionStorage.setItem(Wd+`voo`,JSON.stringify({from:Pd,to:e.id,at:Date.now()})),sessionStorage.setItem(Od,e.id)}catch(e){}setTimeout(()=>{location.replace(location.pathname+`?zona=`+encodeURIComponent(e.id)+location.hash)},3600)}var Q=class{constructor(e=!1){X(this,`facade`,void 0),X(this,`pos`,[]),X(this,`nor`,[]),X(this,`uv`,[]),X(this,`idx`,[]),X(this,`fuv`,[]),X(this,`fcell`,[]),X(this,`ftint`,[]),X(this,`col`,[]),this.facade=e}colorFrom(e,t,n,r){for(;this.col.length<e*3;)this.col.push(1,1,1);for(let e=this.col.length/3;e<this.vcount;e++)this.col.push(t,n,r)}get vcount(){return this.pos.length/3}quad(e,t,n,r){let i=this.vcount;for(let i=0;i<4;i++)if(this.pos.push(e[i][0],e[i][1],e[i][2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n[i][0],n[i][1]),this.facade){let e=r==null?{fuv:n,cell:[3,0],tint:[1,1,1,0]}:r;this.fuv.push(e.fuv[i][0],e.fuv[i][1]),this.fcell.push(e.cell[0],e.cell[1]),this.ftint.push(...e.tint)}let a=e[1][0]-e[0][0],o=e[1][1]-e[0][1],s=e[1][2]-e[0][2],c=e[2][0]-e[0][0],l=e[2][1]-e[0][1],u=e[2][2]-e[0][2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c;d*t[0]+f*t[1]+p*t[2]>=0?this.idx.push(i,i+1,i+2,i,i+2,i+3):this.idx.push(i,i+2,i+1,i,i+3,i+2)}tri(e,t){let n=this.vcount,r=e[1][0]-e[0][0],i=e[1][1]-e[0][1],a=e[1][2]-e[0][2],o=e[2][0]-e[0][0],s=e[2][1]-e[0][1],c=e[2][2]-e[0][2],l=i*c-a*s,u=a*o-r*c,d=r*s-i*o,f=Math.hypot(l,u,d)||1;l/=f,u/=f,d/=f;for(let n=0;n<3;n++)this.pos.push(...e[n]),this.nor.push(l,u,d),this.uv.push(...t[n]);this.idx.push(n,n+1,n+2)}triN(e,t,n,r){let i=this.vcount;for(let i=0;i<3;i++)if(this.pos.push(e[i][0],e[i][1],e[i][2]),this.nor.push(n[0],n[1],n[2]),this.uv.push(t[i][0],t[i][1]),this.facade){this.fuv.push(t[i][0],t[i][1]);let e=r==null?{cell:[3,0],tint:[1,1,1,0]}:r;this.fcell.push(e.cell[0],e.cell[1]),this.ftint.push(...e.tint)}let a=e[1][0]-e[0][0],o=e[1][1]-e[0][1],s=e[1][2]-e[0][2],c=e[2][0]-e[0][0],l=e[2][1]-e[0][1],u=e[2][2]-e[0][2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c;d*n[0]+f*n[1]+p*n[2]>=0?this.idx.push(i,i+1,i+2):this.idx.push(i,i+2,i+1)}box(e,t,n,r,i,a,o=0,s=1){let c=Math.cos(o),l=Math.sin(o),u=(r,i,a)=>[e+r*c+a*l,t+i,n-r*l+a*c],d=(e,t,n)=>[e*c+n*l,t,-e*l+n*c],f=[[[u(r,-i,-a),u(r,-i,a),u(r,i,a),u(r,i,-a)],d(1,0,0),a,i],[[u(-r,-i,a),u(-r,-i,-a),u(-r,i,-a),u(-r,i,a)],d(-1,0,0),a,i],[[u(-r,i,-a),u(r,i,-a),u(r,i,a),u(-r,i,a)],d(0,1,0),r,a],[[u(-r,-i,a),u(r,-i,a),u(r,-i,-a),u(-r,-i,-a)],d(0,-1,0),r,a],[[u(-r,-i,a),u(r,-i,a),u(r,i,a),u(-r,i,a)],d(0,0,1),r,i],[[u(r,-i,-a),u(-r,-i,-a),u(-r,i,-a),u(r,i,-a)],d(0,0,-1),r,i]];for(let[e,t,n,r]of f){let i=n*2/s,a=r*2/s;this.quad(e,t,[[0,0],[i,0],[i,a],[0,a]])}}addGeometry(e,t){let n=(e.index,e),r=n.getAttribute(`position`),i=n.getAttribute(`normal`),a=n.getAttribute(`uv`),o=new Ht().getNormalMatrix(t),s=new V,c=this.vcount;for(let e=0;e<r.count;e++)s.fromBufferAttribute(r,e).applyMatrix4(t),this.pos.push(s.x,s.y,s.z),i?(s.fromBufferAttribute(i,e).applyMatrix3(o).normalize(),this.nor.push(s.x,s.y,s.z)):this.nor.push(0,1,0),a?this.uv.push(a.getX(e),a.getY(e)):this.uv.push(0,0),this.facade&&(this.fuv.push(0,0),this.fcell.push(3,0),this.ftint.push(1,1,1,0));if(n.index)for(let e=0;e<n.index.count;e++)this.idx.push(c+n.index.getX(e));else for(let e=0;e<r.count;e++)this.idx.push(c+e)}build(){if(!this.idx.length)return null;let e=new zr;if(e.setAttribute(`position`,new W(this.pos,3)),e.setAttribute(`normal`,new W(this.nor,3)),e.setAttribute(`uv`,new W(this.uv,2)),this.col.length){for(;this.col.length<this.pos.length;)this.col.push(1,1,1);e.setAttribute(`color`,new W(this.col,3))}return this.facade&&(e.setAttribute(`fuv`,new W(this.fuv,2)),e.setAttribute(`fcell`,new W(this.fcell,2)),e.setAttribute(`ftint`,new W(this.ftint,4))),e.setIndex(this.vcount>65535?new Dr(this.idx,1):new Er(this.idx,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function Sp(e){let t=[];for(let n=0;n+1<e.length;n+=2)t.push({x:e[n],z:e[n+1]});return t}function Cp(){var e;let t=((e=cp().infra.runways)==null?[]:e).map(Sp).filter(e=>e.length>=2).map(e=>({a:e[0],b:e[e.length-1]})),n=e=>Math.atan2(e.b.x-e.a.x,e.b.z-e.a.z),r=!0;for(;r;){r=!1;e:for(let e=0;e<t.length;e++)for(let i=0;i<t.length;i++){if(e===i)continue;let a=t[e],o=t[i];if(Math.abs(Math.sin(n(a)-n(o)))>.08)continue;let s=[[a.a,a.b,o.a,o.b],[a.a,a.b,o.b,o.a],[a.b,a.a,o.a,o.b],[a.b,a.a,o.b,o.a]];for(let[,n,o,c]of s)if(Math.hypot(n.x-o.x,n.z-o.z)<15){let o=n===a.b?a.a:a.b;t[e]={a:o,b:c},t.splice(i,1),r=!0;break e}}}return t.map(e=>{let t=Math.hypot(e.b.x-e.a.x,e.b.z-e.a.z);return{...e,len:t,w:t>1800?45:30}}).filter(e=>e.len>300).sort((e,t)=>t.len-e.len)}var wp=[932444,0xb3261e,2062922,0xe08a12,5974662,749177],Tp=null;function Ep(e,t){if(!Tp){var n,r;Tp=[];let e=cp().infra;for(let[t,i]of[[(n=e.runways)==null?[]:n,160],[(r=e.taxiways)==null?[]:r,45]])for(let e of t){let t=Sp(e);for(let e=0;e<t.length-1;e++)Tp.push([t[e].x,t[e].z,t[e+1].x,t[e+1].z,i])}}for(let[n,r,i,a,o]of Tp){if(e<Math.min(n,i)-o||e>Math.max(n,i)+o||t<Math.min(r,a)-o||t>Math.max(r,a)+o)continue;let s=i-n,c=a-r,l=s*s+c*c||1,u=Math.max(0,Math.min(1,((e-n)*s+(t-r)*c)/l));if(Math.hypot(n+s*u-e,r+c*u-t)<o)return!0}return!1}function Dp(e,t=wp[0]){let n=new Ln,r=new J({color:0xf3f5f7,roughness:.38,metalness:.1}),i=new J({color:0xd9dde1,roughness:.45,metalness:.15}),a=new J({color:0xc3c8cd,roughness:.4,metalness:.35}),o=new J({color:9278619,roughness:.3,metalness:.8}),s=new J({color:1317410,roughness:.15,metalness:.4}),c=new J({color:t,roughness:.42}),l=new J({color:1579291,roughness:.9}),u=new J({color:0xff2a1a,emissive:0xff2a1a,emissiveIntensity:.8}),d=new J({color:1769306,emissive:1769306,emissiveIntensity:.8}),f=(e,t,r=0,i=0,a=0,o=n)=>{let s=new G(e,t);return s.position.set(r,i,a),s.castShadow=!0,s.receiveShadow=!0,o.add(s),s},p=(e,t,n=()=>0,r=1)=>{let i=new xo([...e].sort((e,t)=>e[0]-t[0]).map(([e,t])=>new B(Math.max(.001,t),e)),t);i.rotateX(Math.PI/2);let a=i.getAttribute(`position`);for(let e=0;e<a.count;e++)a.setY(e,a.getY(e)*r+n(a.getZ(e)));return i.computeVertexNormals(),i},m=(e,t)=>{let n=new _o(new Ma(e.map(([e,t])=>new B(e,t))),{depth:t,bevelEnabled:!1});return n.rotateX(Math.PI/2),n.translate(0,t/2,0),n},h=(e,t)=>{let n=new _o(new Ma(e.map(([e,t])=>new B(-e,t))),{depth:t,bevelEnabled:!1});return n.rotateY(Math.PI/2),n.translate(-t/2,0,0),n},g=(e,t,r,i,a=n)=>{let o=new q(r,r,e.distanceTo(t),8),s=f(o,i,(e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2,a);return s.quaternion.setFromUnitVectors(new V(0,1,0),t.clone().sub(e).normalize()),s},_=new Ln;n.add(_);let v=(e,t,n)=>new V(e,t,n);if(e===`jet`){let e=1.98,y=3.35,b=[],x=14.8;for(let t=0;t<=12;t++){let n=t/12*Math.PI/2;b.push([x+4*Math.cos(n),e*Math.sin(n)])}b.push([10,e],[-8.5,e]);for(let t=1;t<=8;t++){let n=t/8;b.push([-8.5-10.3*n,e*(1-.82*n**1.4)])}let S=e=>e<-8.5?Math.min(1,(-8.5-e)/10.3)**1.3*1.25:e>x?-(((e-x)/4)**2)*.45:0;f(p(b,32,S),r,0,y,0);let C=new Co(1,20,10);C.scale(1.9,.9,6.2),f(C,i,0,1.9000000000000001,-.8);let w=new Q,T=new Q;for(let e of[-1,1]){for(let t=-8.2;t<11.6;t+=.53)Math.abs(t-1.6)<.35||Math.abs(t-.3)<.35||w.box(e*1.975,3.77,t,.03,.17,.12,0,1);for(let[t,n]of[[13.4,.42],[-9.6,.42],[1.6,.25],[.3,.25]]){let r=n>.3?.95:.6,i=y+(n>.3?.05:.3);T.box(e*1.976,i+r,t,.02,.02,n,0,1),T.box(e*1.976,i-r,t,.02,.02,n,0,1),T.box(e*1.976,i,t+n,.02,r,.02,0,1),T.box(e*1.976,i,t-n,.02,r,.02,0,1)}}let E=w.build();E&&f(E,s);let D=T.build();D&&f(D,new J({color:0x9aa3ab,roughness:.5}));{let t=new Co(1,28,10,Math.PI/2-.85,1.7,.62,.34),n=t.getAttribute(`position`);for(let t=0;t<n.count;t++){let r=n.getX(t)*e*1.012,i=n.getY(t)*e*1.012,a=n.getZ(t)*4*1.012;n.setXYZ(t,r,i+S(x+a),x+a)}t.computeVertexNormals(),f(t,s,0,y,0)}for(let e of[-1,1])f(new K(.03,.22,18.5),c,e*1.977,3.0300000000000002,.75);for(let e of[-1,1]){let i=new Ln;i.position.set(e*1.4,2,0),i.rotation.z=e*.09,n.add(i),f(m([[0,3.3],[e*16.2,-4.4],[e*16.2,-5.9],[e*4.5,-4.6],[0,-4.4]],.42),a,0,0,0,i),f(m([[0,-4.4],[e*6,-4.5],[e*6,-5.4],[0,-5.6]],.2),a,0,-.1,0,i),f(new K(.16,2.3,1.3),c,e*16.45,.95,-5.3,i).rotation.set(-.25,0,-e*.2),f(new Co(.09,8,6),e>0?d:u,e*16.3,.1,-4.5,i);let l=e*5.75,h=-1.25,g=[[2.15,.98],[2,1.08],[1.4,1.1],[-.6,1.02],[-1.6,.78],[-1.9,.62]];f(p(g.map(([e,t])=>[e,t]),24),r,l,h,2.4,i).material=t===wp[0]?r:c,f(new $i(.92,24),s,l,h,4.3,i);let _=new ea(.3,.6,16);_.rotateX(Math.PI/2),f(_,o,l,h,4.55,i);let v=new ea(.45,1.2,16);v.rotateX(-Math.PI/2),f(v,o,l,h,.10000000000000009,i),f(m([[-.1,1.4],[.1,1.4],[.1,-2.6],[-.1,-2.6]],.55),r,l,-.22999999999999998,2.1999999999999997,i)}for(let e of[-1,1])f(m([[0,-12.9],[e*6.1,-16.9],[e*6.1,-18],[0,-17.6]],.26),a,e*.6,4.1,0).rotation.z=e*.1;f(h([[-11.6,1.3],[-16.7,7.2],[-18.6,7.2],[-18.3,1.3]],.34),c,0,3.95,0),f(new Co(.12,8,6),new J({color:0xffffff,emissive:0xffffff,emissiveIntensity:.6}),0,4.65,-18.8);let O=(e,t)=>{let n=new q(e,e,t,16);return n.rotateZ(Math.PI/2),n};g(v(0,1.6500000000000001,14.2),v(0,.45,14.2),.1,o,_);for(let e of[-1,1])f(O(.38,.28),l,e*.22,.38,14.2,_);for(let e of[-1,1]){g(v(e*3.8,1.9500000000000002,-1.2),v(e*3.8,.6,-1.2),.16,o,_);for(let t of[-1,1])f(O(.58,.38),l,e*3.8+t*.42,.58,-1.2,_)}return{root:n,gear:_,prop:null,length:37.6,span:35.8}}let y=1.35;f(p([[3.55,.22],[3.35,.5],[3,.6],[2.2,.66],[.8,.7],[-.6,.66],[-1.4,.55],[-3.2,.32],[-4.6,.16]],20,e=>e<-.6?Math.min(1,(-.6-e)/4)*.32:0,1.1),r,0,y,0),f(p([[3.56,.25],[3.35,.52],[3,.61],[2.25,.665]],20,()=>0,1.1),c,0,y,0);let b=new ea(.2,.45,16);b.rotateX(Math.PI/2),f(b,o,0,y,3.75);let x=new Ln;x.position.set(0,y,3.62),n.add(x);for(let e of[-1,1]){let t=f(new K(.16,.9,.04),s,0,e*.48,0,x);t.rotation.y=e*.25}let S=x;f(new K(1,.5,.05),s,0,1.9700000000000002,1.95).rotation.x=-.95;for(let e of[-1,1])f(new K(.04,.42,.95),s,e*.69,1.6700000000000002,1.1),f(new K(.04,.36,.7),s,e*.64,1.6900000000000002,0);let C=2.21;f(new K(11,.16,1.5),r,0,C,.75);for(let e of[-1,1])f(new K(.35,.17,1.52),c,e*5.35,C,.75),f(new Co(.06,8,6),e>0?d:u,e*5.55,C,1.2),g(v(e*.6,1,.95),v(e*2.7,2.13,.95),.045,o);f(m([[-1.75,-3.7],[1.75,-3.7],[1.65,-4.55],[-1.65,-4.55]],.08),r,0,1.6,0),f(h([[-3.1,.25],[-4,1.55],[-4.6,1.55],[-4.55,.2]],.09),c,0,1.57,0);let w=new q(.27,.27,.16,14);w.rotateZ(Math.PI/2);let T=new Co(1,12,8);T.scale(.14,.26,.45),g(v(0,.8500000000000001,2.6),v(0,.27,2.6),.05,o,_),f(w,l,0,.27,2.6,_),f(T,c,0,.36,2.6,_);for(let e of[-1,1])g(v(e*.45,.8,.3),v(e*1.15,.27,.3),.05,o,_),f(w,l,e*1.15,.27,.3,_),f(T,r,e*1.15,.36,.3,_);return{root:n,gear:_,prop:S,length:8.3,span:11}}function Op(e,t,n,r,i){var a,o,s,c,l,u,d;let f=cp().infra;if(!((a=f.runways)!=null&&a.length))return null;let p=new J({color:3882562,roughness:.92,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),m=new J({color:4869456,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),h=new J({color:0x9c9a94,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),g=new J({color:0xf2f2ee,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),_=new J({color:0xe8b80f,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),v=(t,n)=>e.ground(t,n),y=(e,t,n)=>{let r=[],i=[],a=[],o=0,s=[];for(let t=0;t<e.length-1;t++){let n=e[t],r=e[t+1],i=Math.hypot(r.x-n.x,r.z-n.z),a=Math.max(1,Math.ceil(i/15));for(let e=0;e<a;e++)s.push({x:n.x+(r.x-n.x)*e/a,z:n.z+(r.z-n.z)*e/a})}s.push(e[e.length-1]);for(let e=0;e<s.length;e++){let c=s[e],l=s[Math.min(s.length-1,e+1)],u=s[Math.max(0,e-1)],d=l.x-u.x,f=l.z-u.z,p=Math.hypot(d,f)||1,m=f/p,h=-d/p;e&&(o+=Math.hypot(c.x-s[e-1].x,c.z-s[e-1].z));for(let e of[-1,1]){let i=c.x+m*t*e,s=c.z+h*t*e;r.push(i,Math.max(v(i,s),v(c.x,c.z))+n,s),a.push(e,o)}if(e){let t=e*2;i.push(t-2,t-1,t,t-1,t+1,t)}}let c=new zr;return c.setAttribute(`position`,new W(r,3)),c.setAttribute(`uv`,new W(a,2)),c.setIndex(i),c.computeVertexNormals(),c},b=new Q,x=new Q,S=Cp();for(let e of S){let t=(r?e.w:Math.min(e.w,23))/2,i=new G(y([e.a,e.b],t,.32),p);i.receiveShadow=!0,n.add(i);let a=(e.b.x-e.a.x)/e.len,o=(e.b.z-e.a.z)/e.len,s=Math.atan2(a,o),c=(t,n)=>{let r=e.a.x+a*t+o*n,i=e.a.z+o*t-a*n;return{x:r,z:i,y:Math.max(v(r,i),v(e.a.x+a*t,e.a.z+o*t))+.36}};for(let t=120;t<e.len-120;t+=50){let e=c(t+15,0);b.box(e.x,e.y,e.z,.45,.02,15,s,1)}for(let n=0;n<e.len;n+=30)for(let r of[-1,1]){let i=c(n+15,(t-1)*r);b.box(i.x,i.y,i.z,.45,.02,Math.min(15,(e.len-n)/2),s,1)}let l=r?8:4;for(let n of[0,1]){for(let r=0;r<l;r++)for(let i of[-1,1]){let a=(1.5+r*((t-3)/l))*i,o=c(n?e.len-25:25,a);b.box(o.x,o.y,o.z,.9,.02,15,s,1)}if(r)for(let t of[-1,1]){let r=c(n?e.len-320:320,9*t);b.box(r.x,r.y,r.z,3,.02,22,s,1)}}}for(let e of(o=f.taxiways)==null?[]:o){let t=Sp(e);if(t.length<2)continue;let i=new G(y(t,r?11:6,.28),m);i.receiveShadow=!0,n.add(i);for(let e=0;e<t.length-1;e++){let n=t[e],r=t[e+1],i=Math.hypot(r.x-n.x,r.z-n.z);if(i<1)continue;let a=(n.x+r.x)/2,o=(n.z+r.z)/2;x.box(a,Math.max(v(a,o),v(n.x,n.z),v(r.x,r.z))+.33,o,.15,.02,i/2,Math.atan2(r.x-n.x,r.z-n.z),1)}}for(let e of(s=f.aprons)==null?[]:s){let t=Sp(e);if(t.length<3)continue;let r=0,i=0;for(let e of t)r+=e.x,i+=e.z;r/=t.length,i/=t.length;let a=Math.max(...t.filter((e,n)=>n%Math.max(1,Math.floor(t.length/12))===0).map(e=>v(e.x,e.z)),v(r,i))+.22,o=mo.triangulateShape(t.map(e=>new B(e.x,e.z)),[]),s=[];for(let e of t)s.push(e.x,a,e.z);let c=new zr;c.setAttribute(`position`,new W(s,3)),c.setIndex(o.flatMap(e=>[e[0],e[2],e[1]])),c.computeVertexNormals();let l=new G(c,h);l.receiveShadow=!0,n.add(l)}let C=b.build();C&&n.add(new G(C,g));let w=x.build();w&&n.add(new G(w,_));let T=[],E=((c=f.gates)==null?[]:c).map(e=>({x:e[0],z:e[1]})),D=(l=i==null?E[0]:i)==null?null:l;for(let e of E){if(T.length>=(r?10:3))break;if(T.some(t=>Math.hypot(t.x-e.x,t.z-e.z)<45))continue;let t=D?Math.atan2(D.x-e.x,D.z-e.z):0;T.push({x:e.x-Math.sin(t)*20,z:e.z-Math.cos(t)*20,yaw:t})}if(!T.length)for(let e of(u=f.aprons)==null?[]:u){let t=Sp(e);if(t.length<3||T.length>=2)continue;let n=0,r=0;for(let e of t)n+=e.x,r+=e.z;n/=t.length,r/=t.length,T.push({x:n,z:r,yaw:S[0]?Math.atan2(S[0].b.x-S[0].a.x,S[0].b.z-S[0].a.z)+Math.PI/2:0})}return T.forEach((e,i)=>{let a=Dp(r?`jet`:`prop`,wp[i%wp.length]);a.root.position.set(e.x,v(e.x,e.z)+.1,e.z),a.root.rotation.y=e.yaw,n.add(a.root);let o=a.root.position.y;t.add({kind:`box`,x:e.x,z:e.z,hx:r?2.2:.8,hz:a.length/2,angle:e.yaw,y0:o-1,y1:o+(r?6:2.5),id:`aviao`})}),(d=S[0])==null?null:d}var kp={arc:30,notre_dame:62,invalides:34,sacre_coeur:48,sagrada:55,coliseu:96,sao_pedro:100,venezia:70,pantheon:32},Ap={venezia:[41.8945,12.4832]};function jp(e){return Ap[e.id]?Qd(Ap[e.id][0],Ap[e.id][1]):e.id===`invalides`&&e.fallback?Qd(e.fallback[0],e.fallback[1]):e.pos}var Mp=Pd===`costa`?Qd(40.6125,-8.7505):null,Np=[[.78,.12,.1],[.1,.3,.68],[.12,.5,.25],[.95,.72,.1],[.08,.08,.1],[.92,.45,.1]],Pp=[`torre`,`historico`,`moderno`,`piscatorio`,`rural`,`industrial`,`pedra`,`igreja`],Fp=(e,t)=>`${Math.floor(e/400)}_${Math.floor(t/400)}`,Ip={torre:[[.88,.87,.84],[.88,.84,.76],[.8,.82,.83],[.92,.86,.76],[.78,.74,.68],[.84,.8,.74]],historico:[[.98,.86,.55],[.95,.75,.68],[.75,.84,.92],[.97,.96,.92],[.8,.9,.78],[.96,.7,.45],[.92,.58,.52],[.99,.93,.78]],moderno:[[.93,.91,.87],[.86,.84,.81],[.96,.94,.89],[.8,.76,.72],[.9,.86,.78]],piscatorio:[[.93,.93,.91],[.9,.89,.86],[.95,.9,.8],[.84,.88,.92]],rural:[[.9,.89,.86],[.93,.85,.7],[.86,.85,.82],[.94,.88,.76],[.88,.8,.7],[.86,.88,.9],[.95,.82,.66]],industrial:[[.8,.82,.84],[.72,.74,.76],[.86,.85,.8],[.68,.72,.7]],pedra:[[.84,.79,.68],[.8,.75,.64]],igreja:[[.98,.97,.94],[.97,.94,.88]]},Lp={paris:[[1,.97,.9],[.98,.94,.86],[.96,.92,.84],[1,.96,.88],[.94,.9,.82]],london:[[.78,.46,.36],[.7,.4,.32],[.88,.74,.54],[.62,.36,.3],[.82,.6,.46],[.86,.7,.52]],med:[[.97,.74,.48],[.92,.6,.42],[1,.86,.6],[.86,.52,.38],[.98,.9,.74],[.95,.68,.5],[.99,.8,.62]]},Rp={pt:0,paris:.85,london:.7,med:.75},zp=[`flat`,`hip`,`gable`];function Bp(e){let t=0;for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length];t+=r.x*i.z-i.x*r.z}return t/2}function Vp(e,t,n,r){var i,a,o;let s=(i=Pp[e.style])==null?`rural`:i;s===`moderno`&&e.floors>=3&&e.floors<=8&&cf(Math.round(e.cx),Math.round(e.cz)+77)<Rp[Fd]&&(s=`historico`);let c=e.rings[0],l=1/0;for(let e of c){let t=n(e.x,e.z);t<l&&(l=t)}isFinite(l)||(l=n(e.cx,e.cz));let u=Math.abs(Bp(c)),d=Math.min(1,u/Math.max(1e-6,4*e.hw*e.hd)),f=of(`${e.cx.toFixed(1)}:${e.cz.toFixed(1)}`),p=cf(Math.round(e.cx*3),Math.round(e.cz*3)),m=s===`historico`&&Lp[Fd]||Ip[s],h=e.floorH||3,g=l,_=(a=zp[e.roof])==null?`flat`:a,v=g+e.floors*h+(_===`flat`?.7:Math.min(e.hw,e.hd)*.6),y=!!Mp&&Math.hypot(e.cx-Mp.x,e.cz-Mp.z)<750&&e.floors<=3&&s!==`moderno`&&s!==`torre`&&s!==`industrial`&&u<400;return{stripes:y,id:t,sector:Fp(e.cx,e.cz),style:s,name:e.name>=0?(o=r[e.name])==null?null:o:null,x:e.cx,z:e.cz,w:e.hw*2,d:e.hd*2,angle:e.angle,poly:c,holes:e.rings.slice(1),rect:d,baseY:g,topY:v,floors:e.floors,floorH:h,roof:_,tint:y?Np[Math.floor(p*Np.length)%Np.length]:m[Math.floor(p*m.length)%m.length],seed:f,balconies:s===`torre`||s===`moderno`&&p>.35,shopGround:!!(e.flags&1),front:e.front}}function Hp(e,t){let n=new Map;for(let e of t){let t=e.poly;for(let e=0;e<t.length;e++){let r=t[e],i=t[(e+1)%t.length],a=Math.floor(Math.min(r.x,i.x)/40),o=Math.floor(Math.max(r.x,i.x)/40),s=Math.floor(Math.min(r.z,i.z)/40),c=Math.floor(Math.max(r.z,i.z)/40);for(let e=a;e<=o;e++)for(let t=s;t<=c;t++){let a=`${e},${t}`,o=n.get(a);o||n.set(a,o=[]),o.push([r,i])}}}let r=0;for(let t of e.roads){if(t.bridge||t.def.kind===`ferrovia`)continue;let e=[];for(let r=0;r<t.pts.length;r+=2){let i=t.pts[r],a=Math.floor(i.x/40),o=Math.floor(i.z/40),s=30;for(let e=a-1;e<=a+1;e++)for(let t=o-1;t<=o+1;t++){let r=n.get(`${e},${t}`);if(r)for(let[e,t]of r){let n=uf(i.x,i.z,e.x,e.z,t.x,t.z).d;n<s&&(s=n)}}e.push(s)}if(!e.length)continue;e.sort((e,t)=>e-t);let i=e[Math.floor(e.length*.2)];if(i>=t.halfW+t.sidewalk+.4)continue;r++;let a=t.def.kind===`pedonal`?.8:2.4,o=Math.max(a,i-.3);o>=t.halfW+.9?t.sidewalk=Math.min(t.sidewalk,o-t.halfW):(t.halfW=Math.max(a,Math.min(t.halfW,o-(t.sidewalk>0?.9:0))),t.sidewalk=t.sidewalk>0?Math.max(0,Math.min(.9,o-t.halfW)):0)}return r}function Up(e,t=1977){let n=cp(),r=sf(t),i=n.buildings.map((t,r)=>Vp(t,r,(t,n)=>e.ground(t,n),n.buildingNames)),a=pf.filter(e=>kp[e.id]).map(e=>{let t=jp(e);return{x:t.x,z:t.z,r:kp[e.id]}}),o=a.length?i.filter(e=>!a.some(t=>Math.hypot(e.x-t.x,e.z-t.z)<t.r)):i;Hp(e,o);let s=[],c=[],l=[];for(let[t,i]of n.infra.trees){let a=rp(n.cover,t,i,`sand`)>.15||!!e.nearest(t,i,60,!1,e=>e.def.promenade);s.push({x:t,z:i,kind:a||cf(Math.round(t),Math.round(i))<.25?`palm`:`broad`,s:.8+r()*.5,sector:Fp(t,i)})}for(let[e,t]of n.infra.lamps)c.push({x:e,z:t,angle:r()*Math.PI*2,sector:Fp(e,t)});for(let[e,t]of n.infra.benches)l.push({x:e,z:t,angle:r()*Math.PI*2,sector:Fp(e,t)});for(let t of e.roads){if(t.sidewalk<=0&&!t.bridge&&t.def.kind!==`via`)continue;let n=t.bridge?40:t.def.kind===`via`?45:30;for(let r=8;r<t.length-4;r+=n){let i=Gp(t.pts,r),a=t.def.kind===`avenida`||t.bridge?[1,-1]:[Math.floor(r/n)%2?1:-1];for(let n of a){let r=t.halfW+Math.max(.6,t.sidewalk-.5),a=i.x-i.tz*n*r,o=i.z+i.tx*n*r,s=e.nearest(a,o,0,!0,e=>e!==t&&e.drivable);s&&s.d<-.2||c.push({x:a,z:o,angle:Math.atan2(i.tx*n,i.tz*n)+Math.PI/2,sector:Fp(a,o)})}}if(t.def.promenade){let e=t.def.promSide;for(let n=10;n<t.length;n+=14){let i=Gp(t.pts,n),a=t.halfW+t.sidewalk+5.5,o=i.x-i.tz*e*a,c=i.z+i.tx*e*a;if(s.push({x:o,z:c,kind:`palm`,s:.85+r()*.4,sector:Fp(o,c)}),Math.floor(n/14)%3==1){let t=i.x-i.tz*e*(a+3.2),n=i.z+i.tx*e*(a+3.2);l.push({x:t,z:n,angle:Math.atan2(i.tx,i.tz)+Math.PI/2*e,sector:Fp(t,n)})}}}}let u=new Map,d=e=>{let t=u.get(e);if(!t){let[n,r]=e.split(`_`).map(Number);u.set(e,t={id:e,ix:n,iz:r,buildings:[],trees:[],lamps:[],benches:[]})}return t},f=n.meta.bounds;for(let t=f[0];t<f[2];t+=400)for(let r=f[1];r<f[3];r+=400){let i=!1;for(let a=0;a<5&&!i;a++)for(let o=0;o<5&&!i;o++)(rp(n.cover,t+a*90+20,r+o*90+20,`sand`)<.95||e.nearest(t+a*90+20,r+o*90+20,40))&&(i=!0);i&&d(Fp(t+1,r+1))}let p=(t,n)=>{let r=e.nearest(t,n,1,!0,e=>e.drivable);return!!r&&r.d<-.2},m=s.filter(e=>!p(e.x,e.z));s.length=0,s.push(...m);let h=(t,n,r)=>{let i=e.nearest(t,n,r+.5,!0,e=>e.drivable);return!!i&&i.d<r},g=new Map,_=c.filter(e=>{var t,n;if(h(e.x,e.z,.4))return!1;let r=Math.floor(e.x/8),i=Math.floor(e.z/8);for(let n=-1;n<=1;n++)for(let a=-1;a<=1;a++)for(let o of(t=g.get(`${r+n},${i+a}`))==null?[]:t)if(Math.hypot(o.x-e.x,o.z-e.z)<7)return!1;let a=`${r},${i}`;return((n=g.get(a))==null?g.set(a,[]).get(a):n).push(e),!0});c.length=0,c.push(..._);let v=l.filter(e=>!h(e.x,e.z,.6));l.length=0,l.push(...v);let y=e=>e.drivable&&e.def.kind!==`pedonal`&&e.def.kind!==`terra`&&!e.bridge&&!e.tunnel;for(let t of o){t.poly=t.poly.map(e=>({...e})),t.holes=t.holes.map(e=>e.map(e=>({...e})));for(let n=0;n<2;n++)for(let n of[t.poly,...t.holes])for(let t of n){let n=e.nearest(t.x,t.z,.5,!1,y);if(!n||n.d>-.05)continue;let r=n.road.pts[n.seg],i=n.road.pts[Math.min(n.seg+1,n.road.pts.length-1)],a=r.x+(i.x-r.x)*n.t,o=r.z+(i.z-r.z)*n.t,s=t.x-a,c=t.z-o,l=Math.hypot(s,c);l<.001?(s=-r.tz*n.side,c=r.tx*n.side):(s/=l,c/=l),t.x=a+s*(n.road.halfW+.15),t.z=o+c*(n.road.halfW+.15)}}let b=new Map;o.forEach((e,t)=>{let n=`${Math.floor(e.x/50)},${Math.floor(e.z/50)}`,r=b.get(n);r||b.set(n,r=[]),r.push(t)});let x=new Set;for(let t of e.roads)if(!(!t.drivable||t.bridge||t.tunnel||t.halfW<1.5))for(let e of t.pts){var S;let t=Math.floor(e.x/50),n=Math.floor(e.z/50);for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++)for(let a of(S=b.get(`${t+r},${n+i}`))==null?[]:S){let t=o[a];!x.has(a)&&Math.abs(t.x-e.x)<t.w+t.d&&Math.abs(t.z-e.z)<t.w+t.d&&df(e.x,e.z,t.poly)&&x.add(a)}}if(o.forEach((t,n)=>{if(x.has(n))return;let r=Math.hypot(t.w,t.d)/2,i=e.nearest(t.x,t.z,r,!1,y);if(!i||i.d>r)return;let a=1/0,o=-1/0,s=1/0,c=-1/0;for(let e of t.poly)a=Math.min(a,e.x),o=Math.max(o,e.x),s=Math.min(s,e.z),c=Math.max(c,e.z);let l=0;for(let n=a+.5;n<o&&l<2;n+=1.5)for(let r=s+.5;r<c&&l<2;r+=1.5){if(!df(n,r,t.poly))continue;let i=e.nearest(n,r,.5,!1,y);i&&i.d<-.8&&l++}l>=2&&x.add(n)}),x.size){let e=o.filter((e,t)=>!x.has(t));o.length=0,o.push(...e)}for(let e of o)d(e.sector).buildings.push(e);for(let e of s)d(e.sector).trees.push(e);for(let e of c)d(e.sector).lamps.push(e);for(let e of l)d(e.sector).benches.push(e);if(Z!=null&&Z.noPalms)for(let e of s)e.kind===`palm`&&(e.kind=`broad`);return{buildings:o,trees:s,lamps:c,benches:l,sectors:u}}function Wp(e,t,n){let r=cp(),i=[],a=e.ix*400,o=e.iz*400,s=sf(of(`veg:${e.id}`)),c=e.buildings;for(let l=0;l<400;l+=9)for(let u=0;u<400;u+=9){let d=a+l+(s()-.5)*9*.95,f=o+u+(s()-.5)*9*.95,p=s(),m=s(),h=rp(r.cover,d,f,`forest`),g=rp(r.cover,d,f,`scrub`),_=rp(r.cover,d,f,`grass`),v=rp(r.cover,d,f,`paved`),y=rp(r.cover,d,f,`sand`);if(rp(r.cover,d,f,`pond`)>.3||y>.6)continue;let b=null,x=0;if(h>.3?(x=h*.55,b=m<.62?`pine`:m<.9?`euca`:`broad`):g>.3?(x=g*.35,b=m<.75?`bush`:`pine`):_>.5&&v>.2?(x=.06,b=m<.2?`palm`:`broad`):v<.15&&_<.3&&(x=.012,b=m<.5?`pine`:`broad`),!b||p>x*n||Ep(d,f))continue;let S=t.nearest(d,f,40,!0);if(S){let e=S.road,t=e.sidewalk+(e.def.promenade?14:0)+1.2;if(S.d<t)continue;e.def.promenade&&S.d<40&&b!==`bush`&&(b=`palm`)}b!==`palm`&&b!==`bush`&&y>.15&&(b=`palm`),Z!=null&&Z.noPalms&&b===`palm`&&(b=`broad`);let C=!1;for(let e of c)if(Math.abs(e.x-d)<e.w&&Math.abs(e.z-f)<e.w&&df(d,f,e.poly)){C=!0;break}C||i.push({x:d,z:f,kind:b,s:b===`bush`?.5+s()*.5:.7+s()*.7,sector:e.id})}return i}function Gp(e,t){let n=0,r=e.length-1;for(;r-n>1;){let i=n+r>>1;e[i].s<=t?n=i:r=i}let i=e[n],a=e[r],o=a.s>i.s?Math.min(1,Math.max(0,(t-i.s)/(a.s-i.s))):0;return{x:i.x+(a.x-i.x)*o,z:i.z+(a.z-i.z)*o,y:i.y+(a.y-i.y)*o,tx:i.tx,tz:i.tz}}function Kp(e,t){if(Z){var n;let r=null,i=700;for(let n of pf){let a=Math.hypot(e-n.pos.x,t-n.pos.z);a<i&&(i=a,r=n.name)}return(n=r)==null?rp(cp().cover,e,t,`paved`)>.3?Z.title:null:n}let r=cp().places.refs,i=(n,i)=>r[n]&&Math.hypot(e-r[n][0],t-r[n][1])<i;return i(`buarcos`,450)?`Buarcos`:i(`casino`,380)?`Bairro Novo`:i(`mercado`,420)||i(`camara`,350)?`Baixa da Figueira`:i(`gala`,900)?`Cova-Gala`:i(`cabedelo`,600)?`Cabedelo`:i(`sal`,1500)?`Ilha da Morraceira`:i(`quiaios`,1400)?`Quiaios`:i(`bandeira`,2500)||i(`farol`,1200)?`Serra da Boa Viagem`:Pd===`costa`&&t<-8800?qp(e,t):rp(cp().cover,e,t,`paved`)>.3?`Figueira da Foz`:null}function qp(e,t){let n=rp(cp().cover,e,t,`paved`)>.3;return t>-16500?e>2500?`Quiaios (interior)`:`Mata Nacional de Quiaios`:t>-24500?e>-300&&!n?`Pinhal da Tocha`:`Tocha`:t>-29500?e>1500?`Cantanhede (gândara)`:`Dunas de Cantanhede`:t>-37e3?e>2200?`Mira`:`Praia de Mira`:t>-41500?e>2500?`Mira (Seixo)`:`Poço da Cruz`:t>-49500?e>2500?`Vagos`:`Vagueira`:t>-55e3?e<1800?`Costa Nova`:e<5600?`Gafanha da Encarnação`:`Ílhavo`:e<1800?`Barra`:e<6e3?`Gafanha da Nazaré`:`Aveiro`}var Jp=null;function Yp(){if(Jp)return Jp;let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=t.createImageData(512,512),r=1234567,i=()=>(r=r*0x41c64e6d+12345&0x7fffffff,r/0x7fffffff),a=[];for(let e=0;e<64;e++)a.push((i()-.5)*26);let o=new Float32Array(262144);for(let e=0;e<o.length;e++)o[e]=i()-.5;for(let e=0;e<512;e++){let t=Math.floor(e/512*4),r=e/512*4-t;for(let i=0;i<512;i++){let s=t%2?.5:0,c=i/512*2+s,l=Math.floor(c),u=c-l,d=r<.025||r>.985||u<.012||u>.994,f=o[e*512+i],p=a[(t*7+(l%2+2)%2*3)%64],m=Math.sin(i*.045+Math.sin(e*.021)*3+t)*4,h=d?150+f*10:214+p+f*14+m,g=(e*512+i)*4;n.data[g]=n.data[g+1]=n.data[g+2]=Math.max(0,Math.min(255,h)),n.data[g+3]=255}}return t.putImageData(n,0,0),Jp=new Ji(e),Jp.wrapS=Jp.wrapT=l,Jp.anisotropy=8,Jp.colorSpace=``,Jp}var Xp=new Map;function Zp(e,t=0,n=!0){let r=`${e}|${t}|${n}`,i=Xp.get(r);if(i)return i;let a=new J({color:e,roughness:t?.38:.88,metalness:t,side:n?2:0});if(!t){let e=Yp();a.onBeforeCompile=t=>{t.uniforms.tAshlar={value:e},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSWP; varying vec3 vSWN;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vSWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vSWN = normalize(mat3(modelMatrix) * objectNormal);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tAshlar; varying vec3 vSWP; varying vec3 vSWN;
float sH = 0.0;
float sN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453), b = fract(sin(dot(i + vec2(1, 0), vec2(127.1, 311.7))) * 43758.5453);
  float c = fract(sin(dot(i + vec2(0, 1), vec2(127.1, 311.7))) * 43758.5453), d = fract(sin(dot(i + vec2(1, 1), vec2(127.1, 311.7))) * 43758.5453);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }`).replace(`#include <map_fragment>`,`#include <map_fragment>
{
  vec3 an = abs(vSWN); an = pow(an, vec3(4.0)); an /= (an.x + an.y + an.z);
  // fiadas horizontais nas faces verticais; lajes no topo
  float tx = texture2D(tAshlar, vec2(vSWP.z, vSWP.y) * 0.5).r;
  float tz = texture2D(tAshlar, vec2(vSWP.x, vSWP.y) * 0.5).r;
  float ty = texture2D(tAshlar, vSWP.xz * 0.35).r;
  sH = tx * an.x + tz * an.z + ty * an.y;
  float lum = sH / 0.84;
  // desgaste: manchas largas e escorrências verticais
  float big = sN(vSWP.xz * 0.05 + vSWP.y * 0.03) * 0.6 + sN(vSWP.xz * 0.21 + vSWP.y * 0.11) * 0.4;
  float streak = sN(vec2(dot(vSWP.xz, vec2(0.7, 0.7)) * 1.3, vSWP.y * 0.04));
  lum *= mix(0.86, 1.05, big) * mix(1.0, 0.86, smoothstep(0.55, 0.9, streak) * (1.0 - an.y));
  diffuseColor.rgb *= lum;
}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{
  vec2 dH = vec2(dFdx(sH), dFdy(sH)) * 0.06;
  vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
  vec3 R1 = cross(sy, normal), R2 = cross(normal, sx);
  float det = dot(sx, R1) * faceDirection;
  vec3 nn = abs(det) * normal - sign(det) * (dH.x * R1 + dH.y * R2);
  float nl = length(nn); if (nl > 1e-12) normal = nn / nl;
}`)},a.customProgramCacheKey=()=>`stone-v1`}return Xp.set(r,a),a}var Qp=new V(0,1,0);function $p(e,t,n,r,i=5){let a=t.distanceTo(n);if(a<.05)return;let o=new q(r,r,a,i,1,!0),s=new H().lookAt(t,n,Qp).multiply(new H().makeRotationX(Math.PI/2));s.setPosition((t.x+n.x)/2,(t.y+n.y)/2,(t.z+n.z)/2),e.addGeometry(o,s)}function em(e,t,n,r){let i=new Q,a=-43*Math.PI/180,o=Math.cos(a),s=Math.sin(a),c=(r,i,a)=>new V(e+r*o+i*s,n+a,t-r*s+i*o),l=e=>e<300?4+58.5*Math.exp(-e/70):4*(1-(e-300)/40),u=[0,15,30,45,57,72,88,104,115,135,160,185,210,235,258,276,290,300],d=[[1,1],[1,-1],[-1,-1],[-1,1]];for(let[e,t]of d){for(let[n,r]of[[0,0],[1,0],[0,1],[1,1]])for(let a=0;a<u.length-1;a++){let o=e=>Math.max(.6,9*Math.exp(-e/60));$p(i,c(e*(l(u[a])-n*o(u[a])),t*(l(u[a])-r*o(u[a])),u[a]),c(e*(l(u[a+1])-n*o(u[a+1])),t*(l(u[a+1])-r*o(u[a+1])),u[a+1]),u[a]<60?.55:.4,4)}for(let n=0;n<u.length-1;n++){let r=l(u[n]),a=l(u[n+1]);$p(i,c(e*r,t*r,u[n]),c(e*a,t*(a-Math.max(.6,9*Math.exp(-u[n+1]/60))),u[n+1]),.22,3),$p(i,c(e*r,t*r,u[n]),c(e*(a-Math.max(.6,9*Math.exp(-u[n+1]/60))),t*a,u[n+1]),.22,3)}}for(let e=4;e<u.length-1;e++)for(let t=0;t<4;t++){let[n,r]=d[t],[a,o]=d[(t+1)%4],s=c(n*l(u[e]),r*l(u[e]),u[e]),f=c(a*l(u[e]),o*l(u[e]),u[e]),p=c(n*l(u[e+1]),r*l(u[e+1]),u[e+1]);$p(i,s,c(a*l(u[e+1]),o*l(u[e+1]),u[e+1]),.18,3),$p(i,f,p,.18,3)}for(let e=0;e<4;e++){let[t,n]=d[e],[r,a]=d[(e+1)%4],o=null;for(let e=0;e<=16;e++){let s=e/16,u=18+34*Math.sin(s*Math.PI),d=l(u)*.98,f=c((t+(r-t)*s)*d,(n+(a-n)*s)*d,u);o&&$p(i,o,f,.7,4),o=f}}for(let[e,t]of[[57,5],[115,3.5],[276,4]]){let n=l(e)+(e<100?3:2),r=c(0,0,e);i.box(r.x,r.y,r.z,n,t/2,n,a,6);for(let r=0;r<4;r++){let[a,o]=d[r],[s,l]=d[(r+1)%4];$p(i,c(a*n,o*n,e+t/2+1.2),c(s*n,l*n,e+t/2+1.2),.12,3)}}{let e=c(0,0,290);i.box(e.x,e.y,e.z,3.5,10,3.5,a,4)}$p(i,c(0,0,300),c(0,0,330),.5,6);let f=new J({color:6968898,roughness:.7,metalness:.45}),p=new G(i.build(),f);p.castShadow=!0,p.receiveShadow=!0,p.name=`torre-eiffel`;for(let[e,t]of d){let i=c(e*52,t*52,0);r.add({kind:`box`,x:i.x,z:i.z,hx:9,hz:9,angle:a,y0:n-5,y1:n+60,id:`eiffel`})}return p}function tm(e,t,n,r){let i=new Q,a=new Q,o=new V(e,n+69,t),s=(r,i,a=0)=>new V(e+a,n+69+Math.sin(r)*i,t+Math.cos(r)*i);for(let[e,t]of[[60,2.2],[60,-2.2],[54,0]])for(let n=0;n<64;n++)$p(i,s(n/64*Math.PI*2,e,t),s((n+1)/64*Math.PI*2,e,t),e===60?.45:.3,4);for(let n=0;n<32;n++){let r=n/32*Math.PI*2;for(let n of[2.2,-2.2])$p(i,new V(e+n*3,o.y,t),s(r,60,n),.08,3);$p(i,s(r,60,2.2),s(r,54,0),.25,3),$p(i,s(r,60,-2.2),s(r,54,0),.25,3);let c=s(r,63.2,0),l=new Co(1,10,6);l.scale(2.2,2,4.2),a.addGeometry(l,new H().makeTranslation(c.x,c.y,c.z))}$p(i,new V(e-8,o.y,t),new V(e+8,o.y,t),1.4,8);for(let r of[-28,28])$p(i,new V(e+7,o.y,t),new V(e+50,n,t+r),1.6,6);$p(i,new V(e+7,o.y,t),new V(e+120,n,t),.3,4);let c=new J({color:0xf2f2ee,roughness:.4,metalness:.5}),l=new J({color:0xb9d4e2,roughness:.1,metalness:.3}),u=new Ln;u.name=`london-eye`;let d=i.build();if(d){let e=new G(d,c);e.castShadow=!0,u.add(e)}let f=a.build();f&&u.add(new G(f,l));for(let i of[-28,28])r.add({kind:`box`,x:e+48,z:t+i,hx:3,hz:3,angle:0,y0:n-5,y1:n+20,id:`eye`});return u}function nm(e,t,n,r){let i=e.nearest(t,n,150,!0,e=>e.bridge||e.def.name===`Tower Bridge`);if(!i)return null;let a=i.road.pts[i.seg],o=a.tx,s=a.tz,c=i.y,l=(t-a.x)*o+(n-a.z)*s,u=a.x+o*l,d=a.z+s*l,f=Math.atan2(o,s),p=(e,t,n)=>new V(u+o*e-s*t,n,d+s*e+o*t),m=new Q,h=new Q,g=new Q,_=i.road.halfW+i.road.sidewalk+1.5,v=c+56,y=c+33;for(let e of[-1,1]){let t=e*40;{let e=p(t,0,c-9);m.box(e.x,e.y,e.z,22,7,13,f,4)}for(let e of[-1,1]){let n=p(t,e*(_+3),(c-2+y)/2);m.box(n.x,n.y,n.z,3.5,(y-c+2)/2,9,f,4)}{let e=p(t,0,y+2);m.box(e.x,e.y,e.z,_+6.5,4,9,f,4)}{let e=p(t,0,(y+6+v)/2);m.box(e.x,e.y,e.z,_+4,(v-y-6)/2,8,f,4)}for(let[e,n]of[[-1,-1],[-1,1],[1,-1],[1,1]]){let r=p(t+e*7.5,n*(_+4.5),(c+v+6)/2);m.box(r.x,r.y,r.z,2.2,(v+6-c)/2,2.2,f,4);let i=new ea(2.8,7,4);i.rotateY(Math.PI/4+f);let a=p(t+e*7.5,n*(_+4.5),v+9.5);h.addGeometry(i,new H().makeTranslation(a.x,a.y,a.z))}let n=new ea(Math.max(_+4,8)*1.1,10,4);n.rotateY(Math.PI/4+f);let i=p(t,0,v+5);h.addGeometry(n,new H().makeTranslation(i.x,i.y,i.z)),r.add({kind:`box`,x:p(t,_+3,0).x,z:p(t,_+3,0).z,hx:3.6,hz:9,angle:f,y0:c-20,y1:v,id:`tb`}),r.add({kind:`box`,x:p(t,-_-3,0).x,z:p(t,-_-3,0).z,hx:3.6,hz:9,angle:f,y0:c-20,y1:v,id:`tb`});for(let t of[-1,1]){let n=null;for(let r=0;r<=12;r++){let i=r/12,a=e*(48+i*82),o=y+4-(y-c-2)*Math.sin(i*Math.PI/2)**1.2,s=p(a,t*(_+1.2),o);n&&$p(g,n,s,.6,4),n=s,r%2==0&&r>0&&$p(g,s,p(a,t*(_+1.2),c+1),.15,3)}}}for(let e of[-1,1]){p(-32,e*4.5,y+3),p(32,e*4.5,y+3);let t=p(0,e*4.5,y+3);g.box(t.x,t.y,t.z,2.2,3,32,f,4);for(let t=-30;t<30;t+=4)$p(g,p(t,e*4.5+e*2.3,y),p(t+4,e*4.5+e*2.3,y+6),.18,3)}let b=new Ln;b.name=`tower-bridge`;let x=(e,t)=>{let n=e.build();if(n){let e=new G(n,Zp(t,t===5211832?.4:t===5134947?.25:0,!1));e.castShadow=!0,e.receiveShadow=!0,b.add(e)}};return x(m,0xcdc4aa),x(h,5134947),x(g,5211832),b}function rm(e,t,n){let r=new Q,i=new Q,a=45*Math.PI/180,o=Math.cos(a),s=Math.sin(a),c=(n,r)=>({x:e+n*o+r*s,z:t-n*s+r*o});{let e=c(0,0);r.box(e.x,n+22,e.z,22,22,45,a,6),r.box(e.x,n+22,e.z,30,22,14,a,6)}let l=(e,t,a,o)=>{let s=c(e,t),l=new q(o*.35,o,a*.82,12,4);l.translate(s.x,n+a*.41,s.z),r.addGeometry(l,new H);let u=new ea(o*.5,a*.18,10);u.translate(s.x,n+a*.91,s.z),i.addGeometry(u,new H)};l(0,0,172,9),l(0,-20,138,6.5);for(let[e,t]of[[-11,-9],[11,-9],[-11,9],[11,9]])l(e,t,135,5.5);for(let e of[-6,-2,2,6])l(-31,e*2.2,e===-6||e===6?98:107,3.2),l(31,e*2.2,e===-6||e===6?98:107,3.2);for(let e of[-9,-3,3,9])l(e*1.6,46,e===-9||e===9?100:112,3.2);let u=new Ln;u.name=`sagrada-familia`;let d=r.build();if(d){let e=new G(d,Zp(0xc9b38b,0,!1));e.castShadow=!0,e.receiveShadow=!0,u.add(e)}let f=i.build();return f&&u.add(new G(f,new J({color:0xe0d6c4,roughness:.6}))),u}function im(e,t,n,r){let i=(90-r)*Math.PI/180,a=Math.cos(i),o=Math.sin(i),s=(n,r)=>({x:e+n*a+r*o,z:t-n*o+r*a});return{ang:i,at:s,box:(e,t,r,a,o,c,l)=>{let u=s((t+r)/2,(a+o)/2);e.box(u.x,n+(c+l)/2,u.z,(r-t)/2,(l-c)/2,(o-a)/2,i,4)},roof:(e,t,r,i,a,o,c,l=!0)=>{let u=(e,t,r)=>{let i=s(e,t);return[i.x,n+r,i.z]},d=(t+r)/2,f=(i+a)/2,p=(e,t,n)=>{let r=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],i=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],a=r[1]*i[2]-r[2]*i[1],o=r[2]*i[0]-r[0]*i[2],s=r[0]*i[1]-r[1]*i[0],c=Math.hypot(a,o,s)||1;return[a/c,o/c,s/c]},m=(t,n,r)=>e.quad([t,n,r,r],p(t,n,r),[[0,0],[1,0],[.5,1],[.5,1]]),h=(t,n,r,i)=>{e.quad([t,n,r,i],p(t,n,r),[[0,0],[1,0],[1,1],[0,1]])};if(l){let e=u(t,i,o),n=u(r,i,o),s=u(r,f,c),l=u(t,f,c),d=u(r,a,o),p=u(t,a,o);h(e,l,s,n),h(d,s,l,p),m(n,s,d),m(p,l,e),h(e,n,s,l),h(d,p,l,s),m(d,s,n),m(e,l,p)}else{let e=u(t,i,o),n=u(t,a,o),s=u(d,a,c),l=u(d,i,c),f=u(r,a,o),p=u(r,i,o);h(e,l,s,n),h(f,s,l,p),m(n,s,f),m(p,l,e),h(e,n,s,l),h(f,p,l,s),m(f,s,n),m(e,l,p)}},cyl:(e,t,r,i,a,o,c=i,l=16)=>{let u=s(t,r),d=new q(c,i,o-a,l);d.translate(u.x,n+(a+o)/2,u.z),e.addGeometry(d,new H)},dome:(e,t,r,i,a,o=1,c=20)=>{let l=s(t,r),u=new Co(i,c,10,0,Math.PI*2,0,Math.PI/2);u.scale(1,o,1),u.translate(l.x,n+a,l.z),e.addGeometry(u,new H)},cone:(e,t,r,i,a,o,c=8)=>{let l=s(t,r),u=new ea(i,o-a,c);u.translate(l.x,n+(a+o)/2,l.z),e.addGeometry(u,new H)}}}function am(e,t){let n=new Ln;n.name=e;for(let[e,r,i]of t){let t=e.build();if(!t)continue;let a=new G(t,Zp(r,i==null?0:i));a.castShadow=!0,a.receiveShadow=!0,n.add(a)}return n}function om(e,t,n,r){let i=im(e,t,n,116),a=new Q;for(let e of[-1,1]){let t=e*7.3,o=e*22.5,s=Math.min(t,o),c=Math.max(t,o);i.box(a,-11,-4.2,s,c,0,18.7),i.box(a,4.2,11,s,c,0,18.7),i.box(a,-11,11,s,c,18.7,29);for(let e=1;e<=5;e++){let t=e/6*Math.PI/2,n=4.2*Math.cos(t),r=14.5+4.2*Math.sin(t);i.box(a,-4.2,-n,s,c,r,18.7),i.box(a,n,4.2,s,c,r,18.7)}let l=i.at(0,e*15);r.add({kind:`box`,x:l.x,z:l.z,hx:11,hz:7.6,angle:i.ang,y0:n-2,y1:n+50,id:`arc`})}for(let e=1;e<=7;e++){let t=e/8*Math.PI/2,n=7.3*Math.cos(t),r=21.7+7.3*Math.sin(t);i.box(a,-11,11,-7.3,-n,r,29),i.box(a,-11,11,n,7.3,r,29)}return i.box(a,-11,11,-22.5,22.5,29,44),i.box(a,-11.6,11.6,-23.1,23.1,37.5,38.6),i.box(a,-10.4,10.4,-21.9,21.9,44,50),i.box(a,-11.2,11.2,-22.7,22.7,49.4,50.2),am(`arco-triunfo`,[[a,0xd9ceb2]])}function sm(e,t,n,r){let i=im(e,t,n,115),a=new Q,o=new Q;i.box(a,-64,-52,-21,21,0,45);for(let e of[-1,1])i.box(a,-64,-51,e>0?8.5:-21,e>0?21:-8.5,45,69),i.box(a,-64.6,-50.4,e>0?7.9:-21.6,e>0?21.6:-7.9,68,69.4);i.box(a,-64.3,-62,-8.5,8.5,40,43),i.box(a,-52,52,-6.5,6.5,0,33),i.roof(o,-52,52,-6.5,6.5,33,43);for(let e of[-1,1])i.box(a,-52,52,e>0?6.5:-20,e>0?20:-6.5,0,20);i.box(a,-4,10,-24,24,0,33),i.roof(o,-4,10,-24,24,33,43,!1),i.cyl(a,52,0,20,0,20,20,14),i.cyl(a,52,0,6.5,20,33,6.5,10),i.cone(o,52,0,7,33,43,10);for(let e=-44;e<=48;e+=8)if(!(e>-6&&e<12))for(let t of[-1,1]){let r=i.at(e,t*20),o=i.at(e,t*6.6);$p(a,new V(r.x,n+24,r.z),new V(o.x,n+30,o.z),.55,4),i.box(a,e-.8,e+.8,t>0?19:-21,t>0?21:-19,0,26)}i.cyl(o,3,0,3.2,43,52,2.6,8),i.cone(o,3,0,2.6,52,96,8);let s=i.at(0,0);return r.add({kind:`box`,x:s.x,z:s.z,hx:64,hz:21,angle:i.ang,y0:n-2,y1:n+45,id:`notre_dame`}),am(`notre-dame`,[[a,0xcdbf9f],[o,6187632,.3]])}function cm(e,t,n,r){let i=im(e,t,n,0),a=new Q,o=new Q;i.box(a,-30,30,-30,30,0,26),i.box(a,-32,-30,-12,12,0,30),i.box(a,-14,14,-14,14,26,32),i.cyl(a,0,0,15,32,52,15,24);for(let e=0;e<24;e++){let t=e/24*Math.PI*2;i.cyl(a,Math.cos(t)*16,Math.sin(t)*16,.8,32,50,.8,6)}i.cyl(a,0,0,15.6,52,55,15.6,24),i.dome(o,0,0,14.5,55,1.45,24),i.cyl(o,0,0,3,75,85,2.6,10),i.cone(o,0,0,2.6,85,107,10);let s=i.at(0,0);return r.add({kind:`box`,x:s.x,z:s.z,hx:30,hz:30,angle:i.ang,y0:n-2,y1:n+30,id:`invalides`}),am(`invalides`,[[a,0xd8cdb4],[o,0xc9a43a,.65]])}function lm(e,t,n,r){let i=im(e,t,n,0),a=new Q;i.box(a,-40,34,-17,17,0,30),i.box(a,-48,-40,-14,14,0,22),i.cyl(a,34,0,17,0,30,17,18),i.cyl(a,0,0,12,30,52,12,20),i.dome(a,0,0,12,52,2.1,20),i.cyl(a,0,0,2.2,77,83,1.6,8);for(let[e,t]of[[-33,-12],[-33,12],[24,-12],[24,12]])i.cyl(a,e,t,4.5,30,40,4.5,12),i.dome(a,e,t,4.5,40,1.9,12);for(let e of[-9,9])i.cyl(a,-46,e,3.2,22,30,3.2,10),i.dome(a,-46,e,3.2,30,1.8,10);i.box(a,42,52,-5,5,0,70),i.cyl(a,47,0,4.2,70,76,4.2,12),i.dome(a,47,0,4.2,76,1.8,12);let o=i.at(-4,0);return r.add({kind:`box`,x:o.x,z:o.z,hx:44,hz:17,angle:i.ang,y0:n-2,y1:n+30,id:`sacre_coeur`}),am(`sacre-coeur`,[[a,0xf3efe4]])}function um(e,t,n,r){let i=im(e,t,n,68),a=new Q,o=new Q,s=94.5,c=(e,t=1)=>({u:Math.cos(e)*s*t,v:Math.sin(e)*78*t});for(let e=0;e<80;e++){let t=e/80*Math.PI*2,r=(e+1)/80*Math.PI*2,o=(t+r)/2,s=c(o),l=c(t),u=c(r),d=Math.atan2(u.v-l.v,u.u-l.u),f=Math.hypot(u.u-l.u,u.v-l.v),p=Math.sin(o)>-.25||Math.cos(o)>.82||Math.cos(o)<-.86,m=p?48:31,h=(e,t,r,a,o=1)=>{let c=i.at(s.u*o,s.v*o);e.box(c.x,n+(r+a)/2,c.z,t/2,(a-r)/2,1.4,i.ang-d,4)};for(let[e,t]of[[0,10.5],[10.5,22],[22,33]]){if(t>m+.1)break;h(a,f*.38,e,t-3.2),h(a,f*1.02,t-3.2,t)}p&&h(a,f*1.02,33,48),h(a,f*.86,0,31,.86)}let l=new q(s*.84,s*.42,30,64,1,!0);l.scale(1,1,78/s),l.rotateY(i.ang),l.translate(e,n+15,t),o.addGeometry(l,new H);let u=new q(s*.42,s*.42,1,48);u.scale(1,1,78/s),u.rotateY(i.ang),u.translate(e,n+.5,t);let d=new Q;d.addGeometry(u,new H);for(let e=-24;e<=24;e+=6)i.box(a,-34,34,e-.6,e+.6,0,1.6);for(let e=0;e<24;e++){let t=c(e/24*Math.PI*2,.99),a=i.at(t.u,t.v);r.add({kind:`circle`,x:a.x,z:a.z,r:9,y0:n-2,y1:n+48,id:`coliseu`})}return am(`coliseu`,[[a,0xd3c39f],[o,0xbcae8c],[d,0xb59a6a]])}function dm(e,t,n,r){let i=im(e,t,n,270),a=new Q,o=new Q;i.box(a,-150,40,-32,32,0,46),i.roof(o,-150,40,-14,14,46,52),i.box(a,-30,30,-75,75,0,46),i.cyl(a,55,0,30,0,46,30,20),i.cyl(a,0,75,30,0,46,30,20),i.cyl(a,0,-75,30,0,46,30,20),i.box(a,-158,-148,-57,57,0,46),i.box(a,-158.5,-147.5,-58,58,44,50),i.box(a,-159,-155,-20,20,30,52),i.cyl(a,0,0,22,46,58,22,32),i.cyl(a,0,0,21,58,78,21,32);for(let e=0;e<16;e++){let t=e/16*Math.PI*2;i.cyl(a,Math.cos(t)*22.6,Math.sin(t)*22.6,1.4,58,78,1.4,6)}i.dome(o,0,0,21,78,1.45,32),i.cyl(a,0,0,4.2,107,120,3.6,12),i.dome(o,0,0,3.8,120,1.6,12),i.cyl(a,0,0,.6,126,136.6,.4,6);for(let e of[-44,44])i.cyl(a,30,e,6,46,54,6,14),i.dome(o,30,e,6,54,1.5,14),i.cyl(a,30,e,1.2,63,68,.9,8);let s=-328;for(let e of[-1,1])for(let t=0;t<=30;t++){let r=(.18+t/30*.64)*Math.PI,o=s+Math.cos(r)*98,c=e*Math.sin(r)*120;if(i.cyl(a,o,c,.9,0,16,.9,6),i.cyl(a,o,c+e*Math.sin(r)*12,.9,0,16,.9,6),t<30){let l=(.18+.64*((t+1)/30))*Math.PI,u=s+Math.cos(l)*98,d=e*Math.sin(l)*120,f=i.at((o+u)/2,(c+d)/2+e*Math.sin(r)*6),p=Math.hypot(u-o,d-c);a.box(f.x,n+17.5,f.z,p/2+.6,1.5,8,i.ang-Math.atan2(d-c,u-o),4)}}i.box(a,-329.3,-326.7,-1.3,1.3,0,4),i.cyl(a,s,0,1.2,4,25.5,.6,4);let c=i.at(-55,0);return r.add({kind:`box`,x:c.x,z:c.z,hx:105,hz:34,angle:i.ang,y0:n-2,y1:n+46,id:`sao_pedro`}),am(`sao-pedro`,[[a,0xe3d8c0],[o,7305852,.25]])}function fm(e,t,n,r){let i=im(e,t,n,180),a=new Q,o=new Q;i.box(a,-40,40,-68,68,0,8),i.box(a,-30,40,-60,60,8,18),i.box(a,-18,40,-56,56,18,30),i.box(a,-44,-30,-14,14,0,18),i.box(a,-38,-30,-6,6,18,34),i.cyl(o,-36,0,1.6,34,46,1.2,8);for(let e=0;e<16;e++){let t=(-.42+e/15*.84)*Math.PI/2,n=-4+(1-Math.cos(t))*14+8,r=Math.sin(t)*58;i.cyl(a,n-8,r,1.3,30,45,1.2,10)}i.box(a,-12,10,-58,58,45,52);for(let e of[-1,1])i.box(a,-14,8,e*52-8,e*52+8,30,62),o.box(i.at(-3,e*52).x,n+66,i.at(-3,e*52).z,4,4,2.2,i.ang,4),i.cyl(o,-3,e*52,1.2,70,81,.4,6);let s=i.at(10,0);return r.add({kind:`box`,x:s.x,z:s.z,hx:30,hz:68,angle:i.ang,y0:n-2,y1:n+30,id:`venezia`}),am(`vittoriano`,[[a,0xf4f1ea],[o,6253381,.6]])}function pm(e,t,n,r){let i=im(e,t,n,0),a=new Q,o=new Q;i.cyl(a,0,0,22,0,30,22,32),i.cyl(a,0,0,20.5,30,34,20.5,32),i.cyl(a,0,0,18.5,34,37,18.5,32),i.dome(o,0,0,17.5,36,.55,32),i.box(a,20,28,-12,12,0,28);for(let e=0;e<8;e++)i.cyl(a,41,-15.4+e*4.4,.75,0,12.5,.65,8);for(let e of[34,38])for(let t of[-6.6,6.6])i.cyl(a,e,t,.75,0,12.5,.65,8);i.box(a,28,42.5,-17,17,12.5,15),i.roof(o,28,43,-17,17,15,22,!0);let s=i.at(0,0);return r.add({kind:`circle`,x:s.x,z:s.z,r:22,y0:n-2,y1:n+34,id:`pantheon`}),am(`panteao`,[[a,0xc9b996],[o,9276034,.2]])}function mm(e,t){let n=new Ln;n.name=`icones`;for(let r of pf){let i=e.ground(r.pos.x,r.pos.z);if(r.id===`eiffel`&&n.add(em(r.pos.x,r.pos.z,i,t)),r.id===`eye`&&n.add(tm(r.pos.x,r.pos.z,i,t)),r.id===`tower_bridge`){let i=nm(e,r.pos.x,r.pos.z,t);i&&n.add(i)}if(r.id===`sagrada`&&n.add(rm(r.pos.x,r.pos.z,i)),r.id===`arc`&&n.add(om(r.pos.x,r.pos.z,i,t)),r.id===`notre_dame`&&n.add(sm(r.pos.x,r.pos.z,i,t)),r.id===`invalides`){let i=jp(r);n.add(cm(i.x,i.z,e.ground(i.x,i.z),t))}if(r.id===`sacre_coeur`&&n.add(lm(r.pos.x,r.pos.z,i,t)),r.id===`coliseu`&&n.add(um(r.pos.x,r.pos.z,i,t)),r.id===`sao_pedro`&&n.add(dm(r.pos.x,r.pos.z,i,t)),r.id===`pantheon`&&n.add(pm(r.pos.x,r.pos.z,i,t)),r.id===`venezia`){let i=jp(r);n.add(fm(i.x,i.z,e.ground(i.x,i.z),t))}}return n}function hm(e,t){return tp(cp().coast,e,t)}function gm(e,t,n){let r=cp(),i=tp(r.height,e,t);return n&&(n.h=i,n.sand=rp(r.cover,e,t,`sand`),n.rock=rp(r.cover,e,t,`rock`),n.coast=hm(e,t),n.river=ip(r,e,t)===128?-10:999),i}function _m(e,t){let n=ip(cp(),e,t);return n>200?2:+(n>64)}var vm=64,ym={motorway:`via`,trunk:`via`,primary:`avenida`,secondary:`avenida`,tertiary:`rua`,residential:`rua`,unclassified:`rua`,living_street:`rua`,service:`servico`,track:`terra`,pedestrian:`pedonal`,footway:`pedonal`,path:`pedonal`,cycleway:`pedonal`,steps:`pedonal`,rail:`ferrovia`},bm={via:.035,avenida:.03,rua:.02,servico:.012,terra:.008,pedonal:.005,ferrovia:0},xm=(e,t)=>`${Math.round(e*10)},${Math.round(t*10)}`,Sm={"Ponte 25 de Abril":70},Cm=class e{constructor(e=cp().roads){X(this,`roads`,[]),X(this,`nodes`,new Map),X(this,`grid`,new Map),X(this,`roundabouts`,0),X(this,`crossFixes`,0);let t=cp();e.roads.forEach((n,r)=>{var i;let a=e.classes[n.c],o=(i=ym[a])==null?`rua`:i,s=[];for(let e=0;e<n.p.length;e+=2)s.push({x:n.p[e]/10,z:n.p[e+1]/10});if(s.length<2)return;let c=s[s.length>>1],l=rp(t.cover,c.x,c.z,`paved`)<.2,u=!!(Z!=null&&Z.prune),d=ff(s,l?10:Z?o===`via`||u&&o===`pedonal`?10:u?8:7:o===`pedonal`?6:5),f=Math.hypot(s[0].x-s[s.length-1].x,s[0].z-s[s.length-1].z)<.5,p=!!(n.f&1),m=!!(n.f&2),h=n.n>=0?e.names[n.n]:``,g={id:`r${r}`,name:h,kind:o,cls:a,width:n.w,promSide:0,promenade:!1,oneway:a===`motorway`||a===`trunk`||!!(n.f&4)||f&&(o===`avenida`||o===`rua`),unpaved:!!(n.f&8),paving:!!(n.f&16)},_={idx:this.roads.length,lift:bm[o],def:g,pts:[],length:0,halfW:n.w/2,sidewalk:0,bridge:p,tunnel:m,drivable:o!==`pedonal`&&o!==`ferrovia`,cars:o===`via`||o===`avenida`||o===`rua`,a:xm(s[0].x,s[0].z),b:xm(s[s.length-1].x,s[s.length-1].z)};_.pts=this.profile(d,_),_.length=_.pts[_.pts.length-1].s;let v=_.pts[_.pts.length>>1],y=rp(t.cover,v.x,v.z,`paved`)>.2,b=o===`rua`&&n.w<5.6;if(!y||b||o!==`avenida`&&o!==`rua`||p||a===`living_street`||(_.sidewalk=o===`avenida`?3:1.8),p&&o!==`pedonal`&&o!==`ferrovia`&&(_.sidewalk=1.4),_.sidewalk>0&&!p&&_.length>40){let e=0,n=0;for(let r=0;r<_.pts.length;r+=Math.max(1,_.pts.length>>3)){let i=_.pts[r],a=_.halfW+30;e+=rp(t.cover,i.x+i.tz*a,i.z-i.tx*a,`sand`),n+=rp(t.cover,i.x-i.tz*a,i.z+i.tx*a,`sand`)}let r=Math.ceil(_.pts.length/Math.max(1,_.pts.length>>3));Math.max(e,n)/r>.55&&Math.abs(e-n)/r>.4&&(g.promenade=!0,g.promSide=e>n?-1:1)}this.roads.push(_)}),this.bridgeProfiles(),this.railUnderBridges(),this.unifyNodes(),this.unifyCrossings(),this.markRoundabouts();for(let e of this.roads){for(let t of[e.a,e.b]){let n=this.nodes.get(t);n||this.nodes.set(t,n=[]),n.push(e)}for(let t=0;t<e.pts.length-1;t++){let n=e.pts[t],r=e.pts[t+1],i=e.halfW+e.sidewalk+(e.def.promenade?9:0)+14,a=Math.floor((Math.min(n.x,r.x)-i)/vm),o=Math.floor((Math.max(n.x,r.x)+i)/vm),s=Math.floor((Math.min(n.z,r.z)-i)/vm),c=Math.floor((Math.max(n.z,r.z)+i)/vm);for(let n=a;n<=o;n++)for(let r=s;r<=c;r++){let i=wm(n,r),a=this.grid.get(i);a||this.grid.set(i,a=[]),a.push(e.idx,t)}}}}static turnOf(e){let t=e.pts,n=0,r=0,i=0;for(let e=1;e<t.length;e++){let a=Math.asin(ef(t[e-1].tx*t[e].tz-t[e-1].tz*t[e].tx,-1,1));n+=a,a>.002?r+=a:a<-.002&&(i-=a)}return{turn:n,consistent:Math.min(r,i)<.15*Math.max(r,i)}}markRoundabouts(){let t=new Map;for(let n of this.roads){if(!n.drivable||n.def.kind===`pedonal`||n.def.kind===`terra`||n.length>260||n.bridge||n.tunnel)continue;let{turn:r,consistent:i}=e.turnOf(n);i&&Math.abs(r)>.25&&Math.abs(r)/n.length>1/60&&t.set(n,r)}let n=new Map;for(let e of t.keys()){let t=n.get(e.a);t||n.set(e.a,t=[]),t.push(e)}let r=new Set;for(let[e,a]of t){if(r.has(e)||a>0)continue;let o=[e],s=a,c=e,l=!1;for(let r=0;r<14;r++){var i;if(c.b===e.a){l=Math.abs(s)>4.6&&Math.abs(s)<8;break}let r=((i=n.get(c.b))==null?[]:i).filter(e=>!o.includes(e)&&Math.sign(t.get(e))===Math.sign(a));if(!r.length)break;c=r.reduce((e,n)=>Math.abs(t.get(e))/e.length>Math.abs(t.get(n))/n.length?e:n),o.push(c),s+=t.get(c)}let u=o.reduce((e,t)=>e+t.length,0);if(l&&u<2*Math.PI*70)for(let e of o)r.add(e)}for(let t of this.roads){if(!t.drivable||!/^rotunda\b/i.test(t.def.name)||t.length>260)continue;let{turn:n}=e.turnOf(t);n<.3&&r.add(t)}for(let e of r)e.def.oneway=!0,e.def.roundabout=!0;this.roundabouts=r.size}profile(e,t){let n=e.map(e=>gm(e.x,e.z)),r=t.def.kind===`pedonal`?2:5,i=n.map((e,i)=>{let a=0,o=0;for(let e=-r;e<=r;e++){let t=ef(i+e,0,n.length-1);a+=n[t],o++}return Math.max(a/o,t.bridge?-99:.45)}),a=0;return e.map((t,n)=>{n>0&&(a+=Math.hypot(t.x-e[n-1].x,t.z-e[n-1].z));let r=e[Math.max(0,n-1)],o=e[Math.min(e.length-1,n+1)],s=Math.hypot(o.x-r.x,o.z-r.z)||1;return{x:t.x,z:t.z,y:i[n],s:a,tx:(o.x-r.x)/s,tz:(o.z-r.z)/s}})}unifyNodes(){let e=new Map;for(let t of this.roads)if(!(t.def.kind===`ferrovia`||t.pts.length<2||t.length<.5))for(let n of[0,1]){let r=n?t.b:t.a,i=e.get(r);i||e.set(r,i=[]),i.push({r:t,end:n})}for(let t of e.values()){if(t.length<2)continue;let e=e=>e.end?e.r.pts[e.r.pts.length-1].y:e.r.pts[0].y,n=t.filter(e=>e.r.bridge),r=t.filter(e=>e.r.drivable),i=n.length?n:r.length?r:t,a=i.reduce((t,n)=>t+e(n),0)/i.length;for(let n of t){if(n.r.bridge)continue;let t=a-e(n);if(Math.abs(t)<.01)continue;let r=n.r.length;for(let e of n.r.pts){let i=n.end?r-e.s:e.s;i<20&&(e.y+=t*(1-nf(0,20,Math.min(i,r/2+.001)*(r<40?20/Math.max(1,r/2):1))))}}}}unifyCrossings(){let e=new Map,t=e=>!e.bridge&&!e.tunnel&&e.def.kind!==`ferrovia`&&e.def.kind!==`pedonal`&&e.pts.length>=2;for(let n of this.roads){if(!t(n))continue;let r=n.halfW+1;for(let t=0;t<n.pts.length-1;t++){let i=n.pts[t],a=n.pts[t+1];for(let o=Math.floor((Math.min(i.x,a.x)-r)/40);o<=Math.floor((Math.max(i.x,a.x)+r)/40);o++)for(let s=Math.floor((Math.min(i.z,a.z)-r)/40);s<=Math.floor((Math.max(i.z,a.z)+r)/40);s++){let r=wm(o,s),i=e.get(r);i||e.set(r,i=[]),i.push([n,t])}}}let n=[],r=new Set;for(let t of e.values())for(let e=0;e<t.length;e++)for(let i=e+1;i<t.length;i++){let[a,o]=t[e],[s,c]=t[i];if(a===s&&Math.abs(o-c)<4)continue;let l=a.idx<s.idx||a===s&&o<c?`${a.idx}:${o}:${s.idx}:${c}`:`${s.idx}:${c}:${a.idx}:${o}`;if(r.has(l))continue;r.add(l);let u=a.pts[o],d=a.pts[o+1],f=s.pts[c],p=s.pts[c+1],m=1/0,h=0,g=0;for(let e=0;e<=4;e++){let t=e/4,n=uf(u.x+(d.x-u.x)*t,u.z+(d.z-u.z)*t,f.x,f.z,p.x,p.z);n.d<m&&(m=n.d,h=t,g=n.t);let r=e/4,i=uf(f.x+(p.x-f.x)*r,f.z+(p.z-f.z)*r,u.x,u.z,d.x,d.z);i.d<m&&(m=i.d,h=i.t,g=r)}m>a.halfW+s.halfW-.5||n.push({r:a,i:o,t:h,q:s,j:c,u:g})}let i=(e,t,n)=>e.pts[t].y+(e.pts[t+1].y-e.pts[t].y)*n,a=(e,t,n)=>e.pts[t].s+(e.pts[t+1].s-e.pts[t].s)*n,o=0;for(let e=0;e<4;e++){let t=new Map,r=(e,n,r)=>{let i=t.get(e);i||t.set(e,i={w:new Float64Array(e.pts.length),d:new Float64Array(e.pts.length)}),e.pts.forEach((e,t)=>{let a=Math.abs(e.s-n);if(a<20){let e=1-nf(0,20,a);i.w[t]+=e,i.d[t]+=e*r}})};for(let t of n){let n=i(t.r,t.i,t.t),s=i(t.q,t.j,t.u)-n;Math.abs(s)<.05||Math.abs(s)>=3||(e===0&&o++,r(t.r,a(t.r,t.i,t.t),s/2),r(t.q,a(t.q,t.j,t.u),-s/2))}for(let[e,n]of t)e.pts.forEach((e,t)=>{n.w[t]>0&&(e.y+=n.d[t]/n.w[t]*Math.min(1,n.w[t]))})}this.crossFixes=o,this.unifyNodes()}railUnderBridges(){let e=new Map;for(let t of this.roads)if(!(!t.bridge||t.def.kind===`ferrovia`||t.def.kind===`pedonal`||t.length<300))for(let n of t.pts){let t=`${Math.floor(n.x/20)},${Math.floor(n.z/20)}`,r=e.get(t);r||e.set(t,r=[]),r.push(n)}if(!e.size)return;let t=.025;for(let n of this.roads){if(n.def.kind!==`ferrovia`||n.pts.length<2)continue;let r=!1,i=n.pts.map(t=>{var n;let r=1/0,i=-1/0,a=Math.floor(t.x/20),o=Math.floor(t.z/20);for(let s=a-1;s<=a+1;s++)for(let a=o-1;a<=o+1;a++)for(let o of(n=e.get(`${s},${a}`))==null?[]:n){let e=Math.hypot(o.x-t.x,o.z-t.z);e<r&&Math.abs(o.tx*t.tx+o.tz*t.tz)>.97&&(r=e,i=o.y)}return r<16&&i-9.5>t.y+1?i-9.5:-1/0});if(!i.some(e=>e>-1/0))continue;let a=n.pts.map((e,t)=>Math.max(e.y,i[t]));for(let e=1;e<a.length;e++)a[e]=Math.max(a[e],a[e-1]-t*(n.pts[e].s-n.pts[e-1].s));for(let e=a.length-2;e>=0;e--)a[e]=Math.max(a[e],a[e+1]-t*(n.pts[e+1].s-n.pts[e].s));n.pts.forEach((e,t)=>{a[t]>e.y+.5&&(r=!0),e.y=a[t]}),r&&(n.bridge=!0)}}bridgeProfiles(){var e,t;let n=this.roads.filter(e=>e.bridge&&e.pts.length>=2),r=new Map;for(let e of n)for(let t of[e.a,e.b]){let n=r.get(t);n||r.set(t,n=[]),n.push(e)}let i=new Set,a=[],o=(e,t)=>{let n=[],o=e,s=t;for(;o&&!i.has(o);){var c;i.add(o);let e=o.b===s&&o.a!==s;n.push({road:o,rev:e});let t=e?o.a:o.b,a=(c=r.get(t))==null?[]:c;o=a.length===2?a.find(e=>!i.has(e)):void 0,s=t}a.push(n)};for(let a of n)for(let n of[a.a,a.b])!i.has(a)&&((e=(t=r.get(n))==null?void 0:t.length)==null?0:e)!==2&&o(a,n);for(let e of n)i.has(e)||o(e,e.a);let s=this.roads.filter(e=>!e.bridge&&!e.tunnel&&e.pts.length>=2).map(e=>{let t=1/0,n=-1/0,r=1/0,i=-1/0;for(let a of e.pts)t=Math.min(t,a.x),n=Math.max(n,a.x),r=Math.min(r,a.z),i=Math.max(i,a.z);return{r:e,x0:t,x1:n,z0:r,z1:i}}),c=e=>e.reduce((e,t)=>e+t.road.length,0);a.sort((e,t)=>c(t)-c(e));let l=new Map;for(let e of a){var u;let t=[],n=0;for(let{road:r,rev:i}of e){let e=i?[...r.pts].reverse():r.pts;for(let r of e)t.length&&(n+=Math.hypot(r.x-t[t.length-1].p.x,r.z-t[t.length-1].p.z)),t.push({p:r,s:n})}let r=n,i=e[0].road.def.kind,a=i===`pedonal`,o=i===`ferrovia`?.025:a?.18:.06,c=e[0].rev?e[0].road.b:e[0].road.a,d=e[e.length-1],f=d.rev?d.road.a:d.road.b,p=(e,t)=>{var n;return(n=l.get(e))==null?Math.max(.5,gm(t.x,t.z)):n},m=p(c,t[0].p),h=p(f,t[t.length-1].p);if(r<1){for(let{p:e,s:n}of t)e.y=m+(h-m)*(r?n/r:0);l.set(c,m),l.set(f,h);continue}let g=new Set;for(let{road:t}of e)g.add(t.a),g.add(t.b);let _=1/0,v=-1/0,y=1/0,b=-1/0;for(let{p:e}of t)_=Math.min(_,e.x),v=Math.max(v,e.x),y=Math.min(y,e.z),b=Math.max(b,e.z);let x=s.filter(e=>e.x1>_-20&&e.x0<v+20&&e.z1>y-20&&e.z0<b+20&&!g.has(e.r.a)&&!g.has(e.r.b)),S=Sm[(u=e[0].road.def.name)==null?``:u],C=S==null?a?2.5:i===`ferrovia`?6:Math.min(22,5+r*.015):S,w=t.map(({p:e,s:t})=>{let n=gm(e.x,e.z),i=n<.2?Math.max(C,n+1):n+(a?.6:.8);for(let t of x){if(e.x<t.x0-15||e.x>t.x1+15||e.z<t.z0-15||e.z>t.z1+15)continue;let n=t.r.pts;for(let r=0;r<n.length-1;r++){let o=n[r],s=n[r+1],c=s.x-o.x,l=s.z-o.z,u=c*c+l*l||1,d=ef(((e.x-o.x)*c+(e.z-o.z)*l)/u,0,1);if(Math.hypot(e.x-o.x-c*d,e.z-o.z-l*d)>t.r.halfW+1.5)continue;let f=t.r.def.kind===`ferrovia`?6:t.r.def.kind===`pedonal`?3:a?4.8:5.3;i=Math.max(i,o.y+(s.y-o.y)*d+f)}}return Math.min(i,m+o*t,h+o*(r-t))}),T=w.slice();T[0]=m,T[T.length-1]=h;for(let e=1;e<T.length;e++)T[e]=Math.max(T[e],T[e-1]-o*(t[e].s-t[e-1].s));for(let e=T.length-2;e>=0;e--)T[e]=Math.max(T[e],T[e+1]-o*(t[e+1].s-t[e].s));if(!a){let e=T.slice(),t=T.slice();for(let t=1;t<T.length;t++)e[t]=Math.max(e[t-1],T[t]);for(let e=T.length-2;e>=0;e--)t[e]=Math.max(t[e+1],T[e]);for(let n=1;n<T.length-1;n++)T[n]=Math.max(T[n],Math.min(e[n],t[n]))}let E=a?4:i===`ferrovia`?40:25;for(let e=0;e<2;e++){let e=T.slice(),n=0,i=0,a=0;for(let r=0;r<T.length;r++){for(;i<T.length&&t[i].s<=t[r].s+E;)a+=T[i++];for(;t[n].s<t[r].s-E;)a-=T[n++];e[r]=a/(i-n)}for(let n=1;n<T.length-1;n++){let i=Math.min(1,t[n].s/E,(r-t[n].s)/E);T[n]=Math.max(e[n]*i+T[n]*(1-i),w[n]-.3)}}for(let e=1;e<T.length;e++)T[e]=Math.max(T[e],T[e-1]-o*(t[e].s-t[e-1].s));for(let e=T.length-2;e>=0;e--)T[e]=Math.max(T[e],T[e+1]-o*(t[e+1].s-t[e].s));t.forEach(({p:e},t)=>{e.y=T[t]}),l.set(c,m),l.set(f,h)}}nearest(e,t,n=30,r=!0,i){let a=this.grid.get(wm(Math.floor(e/vm),Math.floor(t/vm)));if(!a)return null;let o=null;for(let s=0;s<a.length;s+=2){let c=this.roads[a[s]],l=a[s+1];if(!r&&c.bridge||c.def.kind===`ferrovia`||i&&!i(c))continue;let u=c.pts[l],d=c.pts[l+1],f=uf(e,t,u.x,u.z,d.x,d.z),p=f.d-c.halfW;if(!(p>n)&&(!o||p<o.d||Math.abs(p-o.d)<.05&&c.lift>o.road.lift)){let n=(d.x-u.x)*(t-u.z)-(d.z-u.z)*(e-u.x);o={road:c,seg:l,t:f.t,d:p,y:u.y+(d.y-u.y)*f.t,side:n>=0?1:-1,s:u.s+(d.s-u.s)*f.t}}}return o}topAt(e,t){let n=this.grid.get(wm(Math.floor(e/vm),Math.floor(t/vm))),r=-1/0;if(!n)return r;for(let i=0;i<n.length;i+=2){let a=this.roads[n[i]],o=n[i+1];if(a.bridge||a.tunnel||a.def.kind===`ferrovia`||a.def.kind===`pedonal`)continue;let s=a.pts[o],c=a.pts[o+1],l=c.x-s.x,u=c.z-s.z,d=l*l+u*u;if(d<1e-6)continue;let f=((e-s.x)*l+(t-s.z)*u)/d;f<-1e-4||f>1.0001||Math.hypot(e-s.x-l*f,t-s.z-u*f)>a.halfW||(r=Math.max(r,s.y+(c.y-s.y)*ef(f,0,1)+.12+a.lift+a.idx%7*.0015))}return r}nearestAny(e,t,n=!1,r=e=>e.drivable){var i;for(let i=0;i<60;i++){let a=null,o=1/0,s=Math.floor(e/vm),c=Math.floor(t/vm);for(let l=s-i;l<=s+i;l++)for(let u=c-i;u<=c+i;u++){if(Math.max(Math.abs(l-s),Math.abs(u-c))!==i)continue;let d=this.grid.get(wm(l,u));if(d)for(let i=0;i<d.length;i+=2){let s=this.roads[d[i]];if(s.bridge&&!n||!r(s))continue;let c=s.pts[d[i+1]],l=Math.hypot(c.x-e,c.z-t);l<o&&(o=l,a={road:s,seg:d[i+1]})}}if(a)return a}return{road:(i=this.roads.find(e=>r(e)))==null?this.roads[0]:i,seg:0}}findByName(e,t=()=>!0){return this.roads.filter(n=>n.def.name===e&&t(n))}ground(e,t){let n=gm(e,t),r=this.nearest(e,t,14,!1,e=>e.def.kind!==`pedonal`||e.halfW>2);if(!r)return n;let i=r.road.def.promenade&&r.side===r.road.def.promSide?9:0,a=1-nf(r.road.sidewalk+i+1.5,r.road.sidewalk+i+11,r.d);return n+(r.y-n)*a}surface(e,t,n){var r;let i=this.nearest(e,t,1.5,!0,e=>e.bridge),a=this.ground(e,t);if(i&&i.d<i.road.sidewalk+.3&&i.y+.25>a+.05&&(n===void 0||i.y+.25<n+2)){let n=this.topAt(e,t);return n>i.y+.25&&n<i.y+1?n:i.y+.25}let o=(r=this.nearest(e,t,12,!1,e=>e.def.kind!==`pedonal`||e.halfW>2))==null?this.nearest(e,t,12,!1):r;return o&&o.d<=0?Math.max(o.y+.12+o.road.lift,this.topAt(e,t)):o&&o.d<o.road.sidewalk+(o.road.def.promenade&&o.side===o.road.def.promSide?9:0)?Math.max(a,o.y)+.27:a}},wm=(e,t)=>e+32768<<16|t+32768;function Tm(e){var t;let n=((t=pf.find(e=>e.id===mf))==null?pf[0]:t).pos,r=e.nearestAny(n.x,n.z,!1,e=>e.cars),i=r.road,a=r.seg,o=1/0,s=i,c=a;for(let t of e.roads)if(t.def.promenade&&t.cars)for(let e=0;e<t.pts.length;e++){let r=Math.hypot(t.pts[e].x-n.x,t.pts[e].z-n.z);r<o&&(o=r,s=t,c=e)}o<=400&&(i=s,a=c),a=Math.max(1,Math.min(i.pts.length-2,a+5));let l=i.pts[a],u=i.def.promSide||-1,d=i.halfW+i.sidewalk+4,f=i.pts[Math.min(i.pts.length-1,a+3)];return{px:l.x-l.tz*u*d,pz:l.z+l.tx*u*d,yaw:Math.atan2(l.tx,l.tz),cx:f.x-f.tz*u*(i.halfW-1.3),cz:f.z+f.tx*u*(i.halfW-1.3),cyaw:Math.atan2(f.tx,f.tz)}}var Em=32,Dm=(e,t)=>e+32768<<16|t+32768,Om=class{constructor(){X(this,`grid`,new Map),X(this,`owners`,new Map),X(this,`count`,0)}add(e,t=`static`){let n=e.kind===`box`?Math.hypot(e.hx,e.hz):e.r,r=Math.floor((e.x-n)/Em),i=Math.floor((e.x+n)/Em),a=Math.floor((e.z-n)/Em),o=Math.floor((e.z+n)/Em),s=this.owners.get(t);s||this.owners.set(t,s=[]);for(let t=r;t<=i;t++)for(let n=a;n<=o;n++){let r=Dm(t,n),i=this.grid.get(r);i||this.grid.set(r,i=[]),i.push(e),s.push([r,e])}this.count++}removeOwner(e){let t=this.owners.get(e);if(!t)return;let n=new Set;for(let[e,r]of t){let t=this.grid.get(e);if(t){let n=t.indexOf(r);n>=0&&t.splice(n,1),t.length||this.grid.delete(e)}n.add(r)}this.count-=n.size,this.owners.delete(e)}query(e,t,n,r=[]){r.length=0;let i=Math.floor((e-n)/Em),a=Math.floor((e+n)/Em),o=Math.floor((t-n)/Em),s=Math.floor((t+n)/Em);for(let e=i;e<=a;e++)for(let t=o;t<=s;t++){let n=this.grid.get(Dm(e,t));if(n)for(let e of n)r.includes(e)||r.push(e)}return r}resolveCircle(e,t,n,r){let i=this.query(e.x,e.z,t+2,km),a=0,o=0,s=0;for(let c=0;c<3;c++){let c=!1;for(let l of i){if(n+r<l.y0||n>l.y1)continue;let i=l.kind===`box`?jm(e.x,e.z,t,l):l.kind===`poly`?Im(e.x,e.z,t,l):Mm(e.x,e.z,t,l);i&&(e.x+=i.nx*i.d,e.z+=i.nz*i.d,a+=i.nx,o+=i.nz,s=Math.max(s,i.d),c=!0)}if(!c)break}if(s===0)return null;let c=Math.hypot(a,o)||1;return{nx:a/c,nz:o/c,depth:s}}raycast(e,t,n,r,i,a,o){let s=1,c=Math.ceil(o/Em)+1,l=new Set;for(let u=0;u<=c;u++){let d=u/c,f=this.query(e+r*o*d,n+a*o*d,Em*.75,Am);for(let c of f){if(l.has(c))continue;l.add(c);let u=c.kind===`box`?Nm(e,n,r*o,a*o,c):c.kind===`poly`?Lm(e,n,r*o,a*o,c):Pm(e,n,r*o,a*o,c);if(u!==null&&u<s){let e=t+i*o*u;e>=c.y0&&e<=c.y1&&(s=u)}}}return s}},km=[],Am=[];function jm(e,t,n,r){let i=Math.cos(r.angle),a=Math.sin(r.angle),o=(e-r.x)*i-(t-r.z)*a,s=(e-r.x)*a+(t-r.z)*i,c=Math.max(-r.hx,Math.min(r.hx,o)),l=Math.max(-r.hz,Math.min(r.hz,s)),u=o-c,d=s-l,f=Math.hypot(u,d),p;if(f===0){let e=r.hx-Math.abs(o),t=r.hz-Math.abs(s);e<t?(u=Math.sign(o)||1,d=0,p=e+n):(u=0,d=Math.sign(s)||1,p=t+n),f=1}else{if(f>=n)return null;p=n-f}let m=u/f,h=d/f;return{nx:m*i+h*a,nz:-m*a+h*i,d:p}}function Mm(e,t,n,r){let i=e-r.x,a=t-r.z,o=Math.hypot(i,a);return o>=n+r.r?null:o===0?{nx:1,nz:0,d:n+r.r}:{nx:i/o,nz:a/o,d:n+r.r-o}}function Nm(e,t,n,r,i){let a=Math.cos(i.angle),o=Math.sin(i.angle),s=(e-i.x)*a-(t-i.z)*o,c=(e-i.x)*o+(t-i.z)*a,l=n*a-r*o,u=n*o+r*a,d=0,f=1;for(let[e,t,n]of[[s,l,i.hx],[c,u,i.hz]]){if(Math.abs(t)<1e-9){if(e<-n||e>n)return null;continue}let r=(-n-e)/t,i=(n-e)/t;if(r>i&&([r,i]=[i,r]),d=Math.max(d,r),f=Math.min(f,i),d>f)return null}return d}function Pm(e,t,n,r,i){let a=e-i.x,o=t-i.z,s=n*n+r*r,c=2*(a*n+o*r),l=a*a+o*o-i.r*i.r,u=c*c-4*s*l;if(u<0)return null;let d=(-c-Math.sqrt(u))/(2*s);return d>=0&&d<=1?d:l<0?0:null}function Fm(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i],s=n[a];o.z>t!=s.z>t&&e<(s.x-o.x)*(t-o.z)/(s.z-o.z)+o.x&&(r=!r)}return r}function Im(e,t,n,r){let i=e-r.x,a=t-r.z;if(i*i+a*a>(r.r+n)*(r.r+n))return null;let o=1/0,s=0,c=0,l=r.pts;for(let n=0;n<l.length;n++){let r=l[n],i=l[(n+1)%l.length],a=i.x-r.x,u=i.z-r.z,d=a*a+u*u||1,f=((e-r.x)*a+(t-r.z)*u)/d;f=f<0?0:f>1?1:f;let p=r.x+a*f,m=r.z+u*f,h=Math.hypot(e-p,t-m);h<o&&(o=h,s=p,c=m)}let u=Fm(e,t,l);if(!u&&o>=n)return null;let d=e-s,f=t-c,p=Math.hypot(d,f)||1;return d/=p,f/=p,u?(d=-d,f=-f,{nx:d,nz:f,d:o+n}):{nx:d,nz:f,d:n-o}}function Lm(e,t,n,r,i){if(Fm(e,t,i.pts))return 0;let a=null,o=i.pts;for(let i=0;i<o.length;i++){let s=o[i],c=o[(i+1)%o.length],l=c.x-s.x,u=c.z-s.z,d=n*u-r*l;if(Math.abs(d)<1e-9)continue;let f=((s.x-e)*u-(s.z-t)*l)/d,p=((s.x-e)*r-(s.z-t)*n)/d;f>=0&&f<=1&&p>=0&&p<=1&&(a===null||f<a)&&(a=f)}return a}var Rm=`0.1.0`;function zm(e){let t=[];for(let n of e.values()){let e=`${n.id}|${n.buildings.map(e=>`${e.x.toFixed(1)},${e.z.toFixed(1)},${e.floors}`).join(`;`)}|${n.trees.length}|${n.lamps.length}`;t.push({id:n.id,ix:n.ix,iz:n.iz,cx:(n.ix+.5)*400,cz:(n.iz+.5)*400,hash:of(e).toString(16).padStart(8,`0`),deps:[`mat:fachadas`,`mat:telhados`,n.trees.length?`geo:arvores`:``,n.lamps.length?`geo:candeeiros`:``].filter(Boolean),buildings:n.buildings.length,trees:n.trees.length,estBytes:n.buildings.length*9e3+n.trees.length*64+n.lamps.length*64})}return t.sort((e,t)=>e.id.localeCompare(t.id)),{version:Rm,sectorSize:400,sectors:t,shared:[`mat:fachadas`,`mat:telhados`,`geo:arvores`,`geo:candeeiros`]}}function Bm(e){let t=[];/^\d+\.\d+\.\d+$/.test(e.version)||t.push(`versão inválida`);let n=new Set;for(let r of e.sectors){n.has(r.id)&&t.push(`setor duplicado ${r.id}`),n.add(r.id),/^[0-9a-f]{8}$/.test(r.hash)||t.push(`hash inválido ${r.id}`);for(let n of r.deps)e.shared.includes(n)||t.push(`dependência em falta ${n} em ${r.id}`)}return t}var Vm=class{constructor(e,t,n,r={concurrency:2,maxAttempts:4,radius:1200,hysteresis:250,now:()=>performance.now()}){X(this,`manifest`,void 0),X(this,`load`,void 0),X(this,`unload`,void 0),X(this,`opts`,void 0),X(this,`state`,new Map),X(this,`results`,new Map),X(this,`attempts`,new Map),X(this,`retryAt`,new Map),X(this,`queue`,[]),X(this,`active`,new Set),X(this,`wanted`,new Set),X(this,`stats`,{loaded:0,loading:0,queued:0,failed:0,retries:0,cancelled:0,unloaded:0}),this.manifest=e,this.load=t,this.unload=n,this.opts=r}update(e,t){let n=this.opts.radius,r=this.opts.hysteresis,i=this.opts.now();this.wanted.clear();let a=[];for(let c of this.manifest.sectors){var o;let l=Math.hypot(c.cx-e,c.cz-t)-280,u=(o=this.state.get(c.id))==null?`idle`:o;if(l<n){var s;this.wanted.add(c.id),(u===`idle`||u===`failed`&&((s=this.retryAt.get(c.id))==null?0:s)<=i)&&a.push([c,l])}else if(l>n+r&&u===`loaded`){let e=this.results.get(c.id);this.unload(c.id,e),this.results.delete(c.id),this.state.set(c.id,`idle`),this.stats.unloaded++}}let c=this.queue.length;this.queue=this.queue.filter(e=>{let t=this.wanted.has(e.id);return t||this.state.set(e.id,`idle`),t}),this.stats.cancelled+=c-this.queue.length;for(let[e]of a){var l;this.state.get(e.id)===`failed`&&((l=this.attempts.get(e.id))==null?0:l)>=this.opts.maxAttempts||(this.state.set(e.id,`queued`),this.queue.push(e))}this.queue.sort((n,r)=>Math.hypot(n.cx-e,n.cz-t)-Math.hypot(r.cx-e,r.cz-t)),this.pump(),this.refreshStats()}pump(){for(;this.active.size<this.opts.concurrency&&this.queue.length;){var e;let t=this.queue.shift();this.active.add(t.id),this.state.set(t.id,`loading`);let n={cancelled:!1},r=((e=this.attempts.get(t.id))==null?0:e)+1;this.attempts.set(t.id,r),this.load(t,n).then(e=>{this.active.delete(t.id),this.wanted.has(t.id)?(this.results.set(t.id,e),this.state.set(t.id,`loaded`),this.attempts.delete(t.id)):(this.unload(t.id,e),this.state.set(t.id,`idle`),this.stats.cancelled++),this.pump(),this.refreshStats()}).catch(()=>{this.active.delete(t.id),this.state.set(t.id,`failed`),this.stats.retries++,this.retryAt.set(t.id,this.opts.now()+Math.min(8e3,250*2**r)),this.pump(),this.refreshStats()})}}refreshStats(){let e=0,t=0;for(let n of this.state.values())n===`loaded`?e++:n===`failed`&&t++;this.stats.loaded=e,this.stats.failed=t,this.stats.loading=this.active.size,this.stats.queued=this.queue.length}async settle(e=3e4){let t=this.opts.now();for(;this.opts.now()-t<e;){if(![...this.wanted].some(e=>{var t;let n=this.state.get(e);return n===`queued`||n===`loading`||n===`failed`&&((t=this.attempts.get(e))==null?0:t)<this.opts.maxAttempts}))return;await new Promise(e=>setTimeout(e,16))}}unloadAll(){for(let[e,t]of this.results)this.unload(e,t),this.state.set(e,`idle`);this.results.clear()}},Hm=256;function Um(e){Hm=e}var Wm=(()=>{let e=sf(4242),t=new Float32Array(262144);for(let n=0;n<t.length;n++)t[n]=e();return t})();function Gm(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=Wm[(r&511)*512+(n&511)],l=Wm[(r&511)*512+(n+1&511)],u=Wm[(r+1&511)*512+(n&511)],d=Wm[(r+1&511)*512+(n+1&511)];return(c+(l-c)*o)*(1-s)+(u+(d-u)*o)*s}var Km=(e,t)=>Gm(e,t)*.55+Gm(e*2.1,t*2.1)*.28+Gm(e*4.3,t*4.3)*.17,qm=class{constructor(e,t,n){X(this,`ctx`,void 0),X(this,`mctx`,void 0),X(this,`S`,void 0),X(this,`R`,sf(99)),X(this,`ox`,0),X(this,`oy`,0),this.ctx=e,this.mctx=t,this.S=n}at(e){return this.ox=e%4*this.S,this.oy=Math.floor(e/4)*this.S,this}base(e){let t=this.S,n=this.ctx.getImageData(this.ox,this.oy,t,t),r=this.mctx.getImageData(this.ox,this.oy,t,t),i=[0,0,0,0,0,0];for(let a=0;a<t;a++)for(let o=0;o<t;o++){i[3]=0,i[4]=1,i[5]=.5,e(o/t,a/t,i);let s=(a*t+o)*4;n.data[s]=i[0],n.data[s+1]=i[1],n.data[s+2]=i[2],n.data[s+3]=255,r.data[s]=i[3]*255,r.data[s+1]=i[4]*255,r.data[s+2]=i[5]*255,r.data[s+3]=255}this.ctx.putImageData(n,this.ox,this.oy),this.mctx.putImageData(r,this.ox,this.oy)}rect(e,t,n,r,i,a={}){var o,s,c;let l=this.S,u=this.ox+e*l,d=this.oy+t*l,f=(n-e)*l,p=(r-t)*l;this.ctx.fillStyle=i,this.ctx.fillRect(u,d,f,p),this.mctx.fillStyle=`rgb(${((o=a.glass)==null?0:o)*255|0},${((s=a.tint)==null?0:s)*255|0},${((c=a.h)==null?.5:c)*255|0})`,this.mctx.fillRect(u,d,f,p)}shade(e,t,n,r,i){let a=this.S;this.ctx.fillStyle=i,this.ctx.fillRect(this.ox+e*a,this.oy+t*a,(n-e)*a,(r-t)*a)}path(e,t,n={}){var r,i,a;let o=this.S;for(let[s,c]of[[this.ctx,t],[this.mctx,`rgb(${((r=n.glass)==null?0:r)*255|0},${((i=n.tint)==null?0:i)*255|0},${((a=n.h)==null?.5:a)*255|0})`]])s.fillStyle=c,s.beginPath(),e.forEach(([e,t],n)=>n?s.lineTo(this.ox+e*o,this.oy+t*o):s.moveTo(this.ox+e*o,this.oy+t*o)),s.closePath(),s.fill()}arc(e,t,n,r,i,a,o={}){var s,c,l;let u=this.S;for(let[d,f]of[[this.ctx,a],[this.mctx,`rgb(${((s=o.glass)==null?0:s)*255|0},${((c=o.tint)==null?0:c)*255|0},${((l=o.h)==null?.5:l)*255|0})`]])d.fillStyle=f,d.beginPath(),d.moveTo(this.ox+e*u,this.oy+t*u),d.arc(this.ox+e*u,this.oy+t*u,n*u,r,i),d.closePath(),d.fill()}glass(e,t,n,r){let i=this.S,a=this.ox+e*i,o=this.oy+t*i,s=(n-e)*i,c=(r-t)*i,l=this.ctx.createLinearGradient(a,o,a+s*.5,o+c);l.addColorStop(0,`#6c8396`),l.addColorStop(.5,`#34465a`),l.addColorStop(1,`#1d2834`),this.ctx.fillStyle=l,this.ctx.fillRect(a,o,s,c),this.mctx.fillStyle=`rgb(255,0,0)`,this.mctx.fillRect(a,o,s,c)}window(e,t,n,r,i={}){var a,o,s,c,l;let u=(a=i.frame)==null?`#efece4`:a,d=(o=i.reveal)==null?.018:o,f=(s=i.bar)==null?.012:s;this.rect(e,t,n,r,`#5d5850`,{h:.18}),this.glass(e+d,t+d*.6,n-d*.4,r-d*.3);let p=e+d,m=t+d*.6,h=n-d*.4,g=r-d*.3,_=f*1.3;this.rect(p,m,h,m+_,u,{h:.32}),this.rect(p,g-_,h,g,u,{h:.32}),this.rect(p,m,p+_,g,u,{h:.32}),this.rect(h-_,m,h,g,u,{h:.32});let v=(c=i.cols)==null?2:c,y=(l=i.rows)==null?1:l;for(let e=1;e<v;e++){let t=p+(h-p)*e/v;this.rect(t-f/2,m,t+f/2,g,u,{h:.3})}for(let e=1;e<y;e++){let t=m+(g-m)*e/y;this.rect(p,t-f/2,h,t+f/2,u,{h:.3})}if(i.transom){let e=m+(g-m)*i.transom;this.rect(p,e-f*.6,h,e+f*.6,u,{h:.3})}this.shade(e+d,t+d*.6,n-d*.4,t+d*.6+.03,`rgba(0,0,0,0.25)`)}railing(e,t,n,r,i=`#1e1f22`,a=!1){let o=this.S,s=Math.max(1/o,.006);this.rect(e,t,n,t+.012,i,{h:.85}),this.rect(e,r-.01,n,r,i,{h:.85});let c=Math.round((n-e)/.022);for(let a=0;a<=c;a++){let o=e+(n-e)*a/c;this.rect(o-s/2,t,o+s/2,r,i,{h:.8})}if(a){let a=this.ctx;a.strokeStyle=i,a.lineWidth=Math.max(1,o*.004);let s=this.mctx;s.strokeStyle=`rgb(0,0,204)`,s.lineWidth=a.lineWidth;let c=.066,l=(t+r)/2,u=Math.min(c,r-t)*.36;for(let t=e+c/2;t<n;t+=c)for(let e of[a,s])e.beginPath(),e.ellipse(this.ox+t*o,this.oy+l*o,u*o*.8,u*o,0,0,Math.PI*2),e.stroke()}}shutters(e,t,n,r,i,a=!0){let o=(n-e)/2,s=a?[[e-o-.012,e-.012],[n+.012,n+o+.012]]:[[e,e+o],[e+o,n]];for(let[e,n]of s){this.rect(e,t,n,r,i,{h:.62});let a=Math.round((r-t)/.018);for(let i=1;i<a;i++){let o=t+(r-t)*i/a;this.shade(e+.008,o,n-.008,o+.006,`rgba(0,0,0,0.28)`)}this.shade(e,t,e+.006,r,`rgba(255,255,255,0.12)`)}a||this.shade(e+o-.003,t,e+o+.003,r,`rgba(0,0,0,0.4)`)}},Jm=e=>e<0?0:e>255?255:e;function Ym(e,t=1,n=0){return(r,i,a)=>{let o=Km(r*14+n,i*14)-.5,s=Gm(r*90+n,i*90)-.5,c=Math.max(0,Km(r*3+n*3,i*1.2)-.58)*60*t,l=e+o*12*t+s*7*t-c;a[0]=Jm(l),a[1]=Jm(l),a[2]=Jm(l-1),a[5]=.5+o*.05+s*.04}}function Xm(e,t=6,n=3){return(r,i,a)=>{let o=Math.floor(i*t),s=i*t-o,c=(r*n+o%2*.5)%1,l=s<.035||c<.012,u=Km(r*10+o,i*10)-.5,d=Gm(r*120,i*120)-.5,f=e+(Gm(Math.floor(r*n+o%2*.5)*3.1,o*1.7)-.5)*14+u*10+d*6-(l?34:0);a[0]=Jm(f+2),a[1]=Jm(f),a[2]=Jm(f-4),a[5]=l?.38:.52+d*.05}}function Zm(e){return(t,n,r)=>{let i=Math.floor(n*44),a=n*44-i,o=t*14+i%2*.5,s=Math.floor(o),c=o-s,l=a<.16||c<.05,u=(Wm[(i*37+s*11&511)*512+(s*7+i&511)]-.5)*40,d=Wm[(i*13+s*29+7&511)*512+(s*3&511)]>.9?-40:0,f=Gm(t*160,n*160)-.5,p=(Km(t*2,n*1.5)-.5)*30;if(l){let e=228+f*10+p;r[0]=Jm(e),r[1]=Jm(e-4),r[2]=Jm(e-10),r[4]=.25,r[5]=.4}else{let t=e+u+d+f*16+p;r[0]=Jm(t),r[1]=Jm(t),r[2]=Jm(t),r[5]=.55+f*.06}}}function Qm(){return(e,t,n)=>{let r=e*14%1<.06,i=Km(e*6,t*6)-.5,a=Gm(e*100,t*100)-.5,o=128+i*18+a*6+(r?26:0)-t*10;n[0]=Jm(o*.93),n[1]=Jm(o*.98),n[2]=Jm(o*1.05),n[4]=0,n[5]=r?.62:.5}}function $m(){let e=Hm,t=e*4,n=()=>{let e=document.createElement(`canvas`);return e.width=e.height=t,[e,e.getContext(`2d`,{willReadFrequently:!0})]},[r,i]=n(),[a,o]=n(),s=new qm(i,o,e),c=s.R;s.at(4).base(Ym(232,.6,4)),s.window(.12,.2,.88,.66,{frame:`#cfd1d2`,cols:3,bar:.01}),s.rect(.08,.66,.92,.7,`#d0ccc2`,{h:.92}),s.rect(0,0,1,.035,`#cfcac0`,{h:.7}),s.at(5).base(Ym(222,.4,5)),s.rect(0,0,1,1,`#8a9096`,{h:.55}),s.glass(.02,.02,.98,.9),s.rect(0,.9,1,1,`#4d5258`,{h:.55}),s.rect(.49,0,.51,.9,`#9aa0a6`,{h:.62}),s.rect(0,0,.02,1,`#9aa0a6`,{h:.62}),s.rect(.98,0,1,1,`#9aa0a6`,{h:.62}),s.at(6).base(Ym(226,.7,6)),s.window(.27,.16,.73,.68,{frame:`#3a3c3e`,cols:2,transom:.3}),s.rect(.22,.68,.78,.72,`#c8c2b6`,{h:.95}),s.at(7).base(Ym(246,.8,7)),s.window(.36,.22,.64,.6,{frame:`#2c66b8`,cols:2}),s.rect(0,.92,1,1,`#2c66b8`,{tint:0,h:.55}),s.rect(.32,.18,.68,.22,`#2c66b8`,{tint:0,h:.6});let l=(t,n,r,a,o)=>{s.at(t).base(Ym(226,.9,t)),s.rect(0,.88,1,1,`#8d8a84`,{tint:0,h:.6}),s.rect(.05,.25,.95,.9,n,{tint:0,h:.4}),s.window(.08,.28,.92,.88,{frame:n,cols:o?1:3,reveal:.006,bar:.016}),o&&(s.rect(.6,.28,.86,.9,n,{h:.4}),s.glass(.63,.31,.83,.86),s.rect(.79,.55,.8,.62,`#c9b27a`,{h:.7}));for(let t=0;t<5;t++){let n=.12+t*.1;i.fillStyle=`hsla(${c()*360},35%,${40+c()*20}%,0.55)`,i.fillRect(s.ox+n*e,s.oy+(.62+c()*.1)*e,.06*e,.2*e)}for(let e=0;e<10;e++)s.rect(e*.1,.06,e*.1+.1,.2,e%2?r:a,{h:.95});for(let e=0;e<10;e++)s.path([[e*.1,.2],[e*.1+.1,.2],[e*.1+.05,.235]],e%2?r:a,{h:.95});s.shade(0,.235,1,.3,`rgba(0,0,0,0.22)`)};l(8,`#3b3b3b`,`#a8302a`,`#efe8dc`,!1),l(9,`#5a3a22`,`#1f5a8a`,`#efe8dc`,!0),l(15,`#245a3a`,`#2f7d4f`,`#f2f2f2`,!0),s.at(10).base(Ym(224,1,10)),s.rect(0,.88,1,1,`#9a948a`,{tint:0,h:.6}),s.rect(.3,.12,.7,.9,`#d9d3c5`,{tint:0,h:.75}),s.rect(.34,.16,.66,.9,`#4a2f1c`,{tint:0,h:.2}),s.glass(.36,.18,.64,.32),s.rect(.495,.32,.505,.9,`#2c1b10`,{h:.15});for(let e=0;e<4;e++)s.rect(.37,.38+e*.13,.48,.48+e*.13,`#553522`,{h:.3}),s.rect(.52,.38+e*.13,.63,.48+e*.13,`#553522`,{h:.3});s.rect(.46,.6,.475,.64,`#c9b27a`,{h:.6}),s.at(11).base(Ym(214,1.2,11)),s.rect(.1,.18,.9,.96,`#d6d2c8`,{tint:0,h:.7});for(let e=0;e<14;e++)s.rect(.13,.21+e*.053,.87,.21+e*.053+.047,e%2?`#8f9296`:`#9ea1a5`,{tint:0,h:.45+e%2*.05});if(s.at(12).base(Ym(244,1.1,12)),s.rect(.33,.24,.67,.62,`#c8b48a`,{tint:0,h:.72}),s.window(.37,.28,.63,.58,{frame:`#efece4`}),s.shutters(.37,.28,.63,.58,`#7a4b2a`),s.at(14).base(Ym(230,1.1,14)),s.rect(.93,0,.955,1,`#bcb8ae`,{tint:0,h:.85}),s.rect(0,.97,1,1,`#bcb8ae`,{h:.8}),Fd===`paris`){let e=(e,t)=>{s.at(e).base(Xm(232)),s.rect(.3,.07,.7,.13,`#e9e3d4`,{tint:1,h:.82}),t===`pediment`&&(s.path([[.28,.07],[.72,.07],[.5,0]],`#ebe5d6`,{tint:1,h:.88}),s.shade(.28,.07,.72,.085,`rgba(0,0,0,0.18)`)),s.rect(.31,.13,.69,.82,`#e4ddcd`,{tint:1,h:.7}),s.window(.335,.15,.665,.8,{frame:`#e9e7e2`,cols:2,rows:3,transom:.22,bar:.009}),t===`balcony`?(s.rect(0,.8,1,.86,`#e8e1d1`,{tint:1,h:.98}),s.shade(0,.86,1,.9,`rgba(0,0,0,0.25)`),s.railing(0,.62,1,.8,`#1b1c1f`,!0)):t===`garde`?(s.railing(.335,.66,.665,.79,`#1b1c1f`,!0),s.rect(.29,.8,.71,.84,`#e8e1d1`,{tint:1,h:.96}),s.shade(.29,.84,.71,.87,`rgba(0,0,0,0.22)`)):(s.rect(.29,.8,.71,.84,`#e8e1d1`,{tint:1,h:.96}),s.shade(.29,.84,.71,.87,`rgba(0,0,0,0.22)`),s.shutters(.335,.15,.665,.8,`#cfcdc6`)),s.rect(0,.965,1,1,`#ddd6c6`,{tint:1,h:.72})};e(0,`balcony`),e(1,`garde`),e(2,`pediment`),s.at(3).base(Qm()),s.rect(.32,.16,.68,.86,`#e6e0d2`,{tint:0,h:.85}),s.path([[.29,.17],[.71,.17],[.5,.05]],`#7d858d`,{tint:0,h:.9}),s.window(.36,.22,.64,.84,{frame:`#ecebe6`,cols:2,rows:3,bar:.009}),s.rect(0,.86,1,.92,`#e2dccd`,{tint:0,h:1}),s.railing(0,.72,1,.86,`#1b1c1f`,!1),s.shade(0,.92,1,.96,`rgba(0,0,0,0.3)`),s.rect(0,.96,1,1,`#d9d2c2`,{tint:0,h:.95}),s.at(13).base(Xm(228))}else if(Fd===`london`){let e=(e,t,n,r)=>s.window(e,t,n,r,{frame:`#f2f1ec`,cols:3,rows:4,bar:.011,reveal:.024});s.at(0).base(Zm(196)),s.rect(.33,.1,.67,.15,`#ece8de`,{tint:0,h:.85}),e(.35,.15,.65,.78),s.rect(.32,.78,.68,.82,`#e6e1d6`,{tint:0,h:.95}),s.shade(.32,.82,.68,.85,`rgba(0,0,0,0.25)`),s.at(1).base(Zm(190)),s.rect(.33,.1,.67,.15,`#ece8de`,{tint:0,h:.85}),e(.35,.15,.65,.8),s.railing(.32,.66,.68,.8,`#151618`,!0),s.rect(.3,.8,.7,.84,`#e6e1d6`,{tint:0,h:.95}),s.at(2).base((e,t,n)=>{let r=Km(e*12,t*12)-.5,i=t*6%1<.025,a=238+r*8-(i?18:0);n[0]=Jm(a+2),n[1]=Jm(a),n[2]=Jm(a-6),n[4]=0,n[5]=i?.42:.5}),s.rect(.3,.08,.7,.14,`#f1eee6`,{tint:0,h:.9}),s.shade(.3,.14,.7,.16,`rgba(0,0,0,0.2)`),e(.35,.16,.65,.8),s.rect(.31,.8,.69,.84,`#f1eee6`,{tint:0,h:.98}),s.rect(0,.95,1,1,`#ebe7dd`,{tint:0,h:.9}),s.at(3).base(Zm(186)),s.arc(.5,.26,.19,Math.PI,Math.PI*2,`#a8826a`,{tint:1,h:.7}),s.arc(.5,.26,.15,Math.PI,Math.PI*2,`#5d5850`,{h:.18}),e(.35,.25,.65,.8),s.rect(.32,.8,.68,.83,`#e6e1d6`,{tint:0,h:.95}),s.at(13).base(Zm(188))}else if(Fd===`med`){let e=(e,t,n,r)=>{s.rect(e-.04,t-.04,n+.04,r+.03,`#e4d8c0`,{tint:0,h:.75})};s.at(0).base(Ym(232,1.3,20)),e(.36,.16,.64,.72),s.window(.36,.16,.64,.72,{frame:`#efe9dc`,cols:2,rows:3}),s.shutters(.36,.16,.64,.72,`#3e5a3a`),s.rect(.3,.75,.7,.79,`#e8dcc4`,{tint:0,h:.96}),s.shade(.3,.79,.7,.82,`rgba(0,0,0,0.25)`),s.at(1).base(Ym(230,1.3,21)),e(.37,.1,.63,.78),s.window(.37,.1,.63,.78,{frame:`#efe9dc`,cols:2,rows:4}),s.shutters(.37,.1,.63,.78,`#6b4a2e`),s.rect(.24,.79,.76,.85,`#d9ccb2`,{tint:0,h:1}),s.shade(.24,.85,.76,.9,`rgba(0,0,0,0.3)`),s.railing(.25,.6,.75,.79,`#18191b`,!0),s.at(2).base(Ym(234,1.2,22)),e(.36,.18,.64,.74),s.rect(.28,.06,.72,.12,`#e9dec8`,{tint:0,h:.9}),s.path([[.27,.06],[.73,.06],[.5,0]],`#eadfc9`,{tint:0,h:.92}),s.window(.36,.18,.64,.74,{frame:`#efe9dc`,cols:2,rows:3}),s.rect(.31,.77,.69,.81,`#e8dcc4`,{tint:0,h:.96}),s.rect(0,.95,1,1,`#dccfb4`,{tint:0,h:.85}),s.at(3).base(Ym(228,1.4,23)),e(.36,.16,.64,.72),s.window(.36,.16,.64,.72,{frame:`#efe9dc`,cols:2,rows:3}),s.shutters(.36,.16,.64,.72,`#4a6a44`,!1),s.rect(.3,.75,.7,.79,`#e8dcc4`,{tint:0,h:.96}),s.at(13).base(Ym(230,1.5,24))}else{s.at(0).base(Ym(238,1,30)),s.rect(.32,.14,.68,.7,`#ece8dd`,{tint:0,h:.72}),s.window(.35,.17,.65,.66,{frame:`#f3f1ea`,cols:2,transom:.3}),s.shutters(.35,.17,.65,.66,`#2f6b4a`),s.rect(.29,.7,.71,.74,`#d9d5cb`,{tint:0,h:.96}),s.shade(.29,.74,.71,.77,`rgba(0,0,0,0.2)`),s.at(1).base(Ym(236,1,31)),s.rect(.31,.08,.69,.78,`#ece8dd`,{tint:0,h:.72}),s.window(.34,.11,.66,.76,{frame:`#f3f1ea`,cols:2,rows:2,transom:.25}),s.rect(.22,.77,.78,.82,`#cfc9bd`,{tint:0,h:1}),s.shade(.22,.82,.78,.86,`rgba(0,0,0,0.28)`),s.railing(.23,.6,.77,.77,`#1f1f1f`,!1);let t=(t,n,r)=>{s.at(t).base((t,i,a)=>{let o=t*e%16,s=i*e%16,c=o/16,l=s/16,u=Gm(t*200,i*200)-.5;a[0]=a[1]=a[2]=0,a[4]=0,a[5]=.5;let d=Math.hypot(c-.5,l-.5),f=[244,242,236],p=n===`b`?[35,87,163]:[47,125,79];d<.32&&d>.12?f=p:(c<.2||c>.8)&&(l<.2||l>.8)&&(f=r===`y`?[201,162,39]:p);let m=c<.05||l<.05,h=m?-40:u*10;a[0]=Jm(f[0]+h),a[1]=Jm(f[1]+h),a[2]=Jm(f[2]+h),a[5]=m?.42:.52}),s.rect(.32,.14,.68,.7,`#ece8dd`,{tint:0,h:.72}),s.window(.35,.17,.65,.66,{frame:`#f3f1ea`,cols:2,transom:.3}),s.rect(.29,.7,.71,.74,`#e2ded4`,{tint:0,h:.96})};t(2,`b`,`b`),t(3,`g`,`y`),s.at(13).base(Ym(232,1,33))}let u=(e,t)=>{let n=new Ji(e);return t&&(n.colorSpace=Ke),n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=_,n};return{map:u(r,!0),mask:u(a,!1)}}var eh={historico:{upper:Fd===`paris`?[0,1,2,0,1,2]:Fd===`london`?[0,1,3,0,2,3]:Fd===`med`?[0,1,2,3,0,3]:[0,1,2,3,1,0],side:[13],ground:[8,9,10,15]},torre:{upper:[5,5,4],side:[14],ground:[8,9,15,10]},moderno:{upper:[4,6,4,5],side:[14,13],ground:[8,10,11,9]},piscatorio:{upper:[7,12],side:[13],ground:[10,7,12]},rural:{upper:[12,7],side:[13],ground:[12,10,11]},industrial:{upper:[11,14],side:[14],ground:[11]},pedra:{upper:[13],side:[13],ground:[13]},igreja:{upper:[13,12],side:[13],ground:[10]}},th=Fd===`paris`?3:-1;function nh(e,t=e){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`,{willReadFrequently:!0})]}function rh(e,t=!0,n=!0){let r=new Ji(e);return t&&(r.colorSpace=Ke),n&&(r.wrapS=r.wrapT=l),r.anisotropy=4,r.generateMipmaps=!0,r.minFilter=_,r}function ih(e,t,n,r,i,a,o=1){let s=e.getImageData(0,0,t,n),c=sf(o);for(let e=0;e<n;e++)for(let n=0;n<t;n++){let l=lf(n/a+o,e/a)*.6+lf(n/(a/4),e/(a/4)+o)*.3+(c()-.5)*.25,u=(e*t+n)*4;s.data[u]=r[0]+l*i,s.data[u+1]=r[1]+l*i,s.data[u+2]=r[2]+l*i,s.data[u+3]=255}e.putImageData(s,0,0)}function ah(e,t=2){let n=e.width,r=e.height,i=e.getContext(`2d`).getImageData(0,0,n,r).data,[a,o]=nh(n,r),s=o.createImageData(n,r),c=(e,t)=>i[((t+r)%r*n+(e+n)%n)*4]/255;for(let e=0;e<r;e++)for(let r=0;r<n;r++){let i=(c(r+1,e)-c(r-1,e))*t,a=(c(r,e+1)-c(r,e-1))*t,o=Math.hypot(i,a,1),l=(e*n+r)*4;s.data[l]=(-i/o*.5+.5)*255,s.data[l+1]=(a/o*.5+.5)*255,s.data[l+2]=(1/o*.5+.5)*255,s.data[l+3]=255}return o.putImageData(s,0,0),rh(a,!1)}function oh(e=512){let[t,n]=nh(e);ih(n,e,e,[98,96,94],26,40,3);let r=sf(7);for(let t=0;t<e*18;t++){let t=50+r()*90;n.fillStyle=`rgb(${t},${t},${t+2})`,n.fillRect(r()*e,r()*e,1+r()*1.5,1+r()*1.5)}n.globalAlpha=.18;for(let t=0;t<7;t++)n.fillStyle=r()>.5?`#222`:`#777`,n.fillRect(r()*e,r()*e,30+r()*90,20+r()*60);n.globalAlpha=.5,n.strokeStyle=`#2a2a2a`,n.lineWidth=1;for(let t=0;t<10;t++){n.beginPath();let t=r()*e,i=r()*e;n.moveTo(t,i);for(let e=0;e<8;e++)t+=(r()-.5)*30,i+=(r()-.5)*30,n.lineTo(t,i);n.stroke()}return n.globalAlpha=1,{map:rh(t),normal:ah(t,1.5)}}function sh(e=512,t=!0){let[n,r]=nh(e),[i,a]=nh(e);r.fillStyle=`#6d6a63`,r.fillRect(0,0,e,e),a.fillStyle=`#000`,a.fillRect(0,0,e,e);let o=e/48,s=sf(11);for(let e=0;e<48;e++)for(let n=0;n<48;n++){let i=n*o,c=e*o,l=n/48,u=e/48,d=Math.sin(l*Math.PI*4+Math.sin(u*Math.PI*2)*1.2)*.13+.5,f=t&&Math.abs(u-d)<.07||t&&Math.abs((u+.5)%1-d)<.07,p=f?40+s()*25:214+s()*30,m=f?0:s()*10;r.fillStyle=`rgb(${p},${p-m*.3},${p-m})`;let h=o*.12,g=i+(s()-.5)*h,_=c+(s()-.5)*h,v=o*(.82+s()*.1);r.beginPath(),r.moveTo(g+s()*2,_),r.lineTo(g+v,_+s()*2),r.lineTo(g+v-s()*2,_+v),r.lineTo(g,_+v-s()*2),r.closePath(),r.fill();let y=160+s()*90;a.fillStyle=`rgb(${y},${y},${y})`,a.fill(new Path2D(`M${g} ${_}h${v}v${v}h${-v}z`))}return{map:rh(n),normal:ah(i,3)}}function ch(e=512){let[t,n]=nh(e);ih(n,e,e,[222,202,160],22,60,5);let r=n.getImageData(0,0,e,e);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let i=Math.sin((n*.06+lf(n/80,t/80)*4+t*.015)*2.1)*6,a=(t*e+n)*4;r.data[a]+=i,r.data[a+1]+=i,r.data[a+2]+=i*.8}return n.putImageData(r,0,0),{map:rh(t),normal:ah(t,1.2)}}function lh(e=512){let[t,n]=nh(e);ih(n,e,e,[66,94,40],24,50,9);let r=sf(4);for(let t=0;t<e*40;t++){let t=80+r()*70;n.fillStyle=`rgba(${t*.7},${t},${t*.4},0.5)`,n.fillRect(r()*e,r()*e,1,2+r()*3)}return{map:rh(t),normal:ah(t,1)}}function uh(e=512){let[t,n]=nh(e),r=n.createImageData(e,e);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let i=120+(Math.abs(lf(n/50,t/25))*.6+lf(n/12,t/12)*.25+lf(n/4,t/4)*.1)*90,a=(t*e+n)*4;r.data[a]=i*1.02,r.data[a+1]=i*.98,r.data[a+2]=i*.9,r.data[a+3]=255}return n.putImageData(r,0,0),{map:rh(t),normal:ah(t,3)}}function dh(e=512,t=`barro`){let[n,r]=nh(e),[i,a]=nh(e),o=t===`ardosia`,s=o?22:16,c=o?14:12,l=sf(13);for(let n=0;n<s;n++)for(let i=0;i<c;i++){let u=i*e/c+n%2*e/c/2,d=n*e/s,f=e/c,p=e/s,m=l()*30,h=+(!o&&l()>.93);for(let n=0;n<p;n++){let i=n/p;if(o){let e=92-m*.6-i*26;r.fillStyle=`rgb(${e*.92},${e*.97},${e*1.06})`}else r.fillStyle=t===`mediterraneo`?`rgb(${182-m-i*48-h*40},${104-m*.6-i*30},${66-i*20-h*10})`:`rgb(${172-m-i*50-h*40},${82-m*.5-i*30+h*6},${52-i*20})`;r.fillRect(u%e,d+n,f-1,1),r.fillRect(u%e-e,d+n,f-1,1);let s=255-i*200;a.fillStyle=`rgb(${s},${s},${s})`,a.fillRect(u%e,d+n,f-1,1),a.fillRect(u%e-e,d+n,f-1,1)}}return{map:rh(n),normal:ah(i,2.5)}}function fh(e=256,t=[150,150,146]){let[n,r]=nh(e);return ih(r,e,e,t,18,30,17),{map:rh(n),normal:ah(n,1)}}function ph(){return $m()}function mh(){let[e,t]=nh(256);return t.fillStyle=`#f5f2e8`,t.beginPath(),t.arc(128,128,120,0,Math.PI*2),t.fill(),t.strokeStyle=`#222`,t.lineWidth=8,t.stroke(),t.fillStyle=`#222`,t.font=`bold 26px serif`,t.textAlign=`center`,t.textBaseline=`middle`,[`XII`,`I`,`II`,`III`,`IV`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`,`XI`].forEach((e,n)=>{let r=n/12*Math.PI*2;t.fillText(e,128+Math.sin(r)*92,128-Math.cos(r)*92)}),rh(e,!0,!1)}function hh(e,t=`#1d3b5a`,n=`#ffffff`,r=512,i=128){let[a,o]=nh(r,i);o.fillStyle=t,o.fillRect(0,0,r,i);let s=Math.floor(i*.5);for(o.font=`bold ${s}px system-ui, sans-serif`;s>10&&o.measureText(e).width>r*.9;)s-=2,o.font=`bold ${s}px system-ui, sans-serif`;return o.fillStyle=n,o.textAlign=`center`,o.textBaseline=`middle`,o.fillText(e,r/2,i/2+2),rh(a,!0,!1)}var gh=e=>[e%4,3-Math.floor(e/4)];function _h(e){let t=0;for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length];t+=r.x*i.z-i.x*r.z}return t/2}function vh(e,t,n,r,i,a){let o=eh[e.style],s=(t,n)=>t[Math.floor(cf(e.seed&65535,n)*t.length)%t.length],c=s(o.upper,1),l=s(o.side,2),u=e.shopGround?s(o.ground,3):e.style===`torre`||e.style===`moderno`?10:s(o.ground,4),d=e.stripes?-1:1,f=[e.tint[0]*d,e.tint[1]*d,e.tint[2]*d,e.seed%1e3/1e3],p=e.baseY-2.5,m=e.baseY+e.floorH,h=e.baseY+e.floors*e.floorH,g=e.roof===`flat`?e.style===`industrial`?.4:.8:.12,_=h+g,v=e.style===`torre`||e.style===`moderno`,y=e.style===`torre`?3.6:e.style===`industrial`?6:3.2,b=[e.poly,...e.holes],x=th>=0&&e.style===`historico`&&e.roof===`flat`&&e.floors>=4;if(b.forEach((n,r)=>{let o=(_h(n)>0?1:-1)*(r===0?1:-1);for(let s=0;s<n.length;s++){let d=n[s],b=n[(s+1)%n.length],S=b.x-d.x,C=b.z-d.z,w=Math.hypot(S,C);if(w<.05)continue;let T=[C/w*o,0,-S/w*o],E=S*T[2]+C*-T[0],D=Math.max(1,Math.round(w/y)),O=E>=0?0:D,k=E>=0?D:0,A=r===0&&s===e.front,j=w>7,M=A||j||v?c:l,N=A?u:v&&j?c:l,ee=(e,n,r,i,a)=>{t.quad([[d.x,e,d.z],[b.x,e,b.z],[b.x,n,b.z],[d.x,n,d.z]],T,[[0,0],[w/4,0],[w/4,(n-e)/4],[0,(n-e)/4]],{fuv:[[O,r],[k,r],[k,i],[O,i]],cell:gh(a),tint:f})};if(ee(p,m,-2.5/e.floorH-1e3,-999,e.style===`industrial`?11:N),x&&e.floors>2?(ee(m,h-e.floorH,1,e.floors-1,M),ee(h-e.floorH,h,e.floors-1,e.floors,th)):e.floors>1&&ee(m,h,1,e.floors,M),ee(h,_,.05,.05+g/e.floorH*.3,13),i&&a&&e.balconies&&r===0&&w>7&&e.floors>2&&n.length<=12){let t=Math.atan2(-(b.z-d.z),b.x-d.x),n=(d.x+b.x)/2,r=(d.z+b.z)/2;for(let o=1;o<e.floors;o++){let s=e.baseY+o*e.floorH;i.box(n+T[0]*.65,s+.05,r+T[2]*.65,w*.42,.1,.65,t,2),a.box(n+T[0]*1.28,s+.6,r+T[2]*1.28,w*.42,.5,.025,t,2)}}}}),e.roof===`flat`){let t=e.poly.map(e=>new B(e.x,e.z)),n=e.holes.map(e=>e.map(e=>new B(e.x,e.z))),a;try{a=mo.triangulateShape(t,n)}catch(e){a=[]}let o=[...t,...n.flat()],s=r.vcount;for(let e of a){let t=e.map(e=>[o[e].x,h+.04,o[e].y]);r.triN(t,e.map(e=>[o[e].x/6,o[e].y/6]),[0,1,0])}let c=x?Th:Eh[Math.floor(cf(e.id,23)*Eh.length)],l=.92+cf(e.id,29)*.16;if(r.colorFrom(s,c[0]*l,c[1]*l,c[2]*l),i&&Fd===`london`&&e.style===`historico`&&e.floors<=6){let t=Math.cos(e.angle),n=Math.sin(e.angle),r=e.w>14?2:1;for(let a=0;a<r;a++){let o=r===1?-e.w*.42:(a?.42:-.42)*e.w;i.box(e.x+o*t,h+1,e.z-o*n,.35,1,Math.min(1.4,e.d*.18),e.angle,2);for(let r=-1;r<=1;r++)i.box(e.x+o*t+r*.4*n,h+2.25,e.z-o*n+r*.4*t,.1,.25,.1,e.angle,2)}}if(i&&(e.style===`torre`||e.style===`moderno`)&&e.w>8){i.box(e.x,h+1.3,e.z,Math.min(3,e.w*.15),1.3,Math.min(2.5,e.d*.2),e.angle,3);let t=cf(e.id,7);i.box(e.x+Math.cos(e.angle)*e.w*.25,h+.6,e.z-Math.sin(e.angle)*e.w*.25,.8,.6,.8+t,e.angle,3)}}else{let r=.45,a=e.w/2+r,o=e.d/2+r,s=Math.cos(e.angle),c=Math.sin(e.angle),l=(t,n,r)=>[e.x+t*s+n*c,r,e.z-t*c+n*s],u=Math.min(o*.62,5),d=h+.02,p=[l(-a,-o,d),l(a,-o,d),l(a,o,d),l(-a,o,d)],m=e.roof===`gable`?a:Math.max(0,a-o),g=l(-m,0,h+u),_=l(m,0,h+u),v=e=>{let t=.53*Math.sign(e);return[t*c,.85,t*s]},y=e=>[[0,0],[e/3,0],[e/3,o/3],[0,o/3]];if(n.quad([p[0],p[1],_,g],v(-1),y(a*2)),n.quad([p[2],p[3],g,_],v(1),y(a*2)),e.roof===`hip`){let e=e=>{let t=.53*Math.sign(e);return[t*s,.85,-t*c]};n.triN([p[1],p[2],_],[[0,0],[o*2/3,0],[o/3,o/3]],e(1)),n.triN([p[3],p[0],g],[[0,0],[o*2/3,0],[o/3,o/3]],e(-1))}else{let n=gh(13);for(let r of[-1,1]){let i=l(r*(e.w/2),-e.d/2,h),a=l(r*(e.w/2),e.d/2,h),d=l(r*(e.w/2),0,h+u*(e.d/2)/o);t.triN([i,a,d],[[0,0],[e.d/4,0],[e.d/8,u/4]],[r*s,0,-r*c],{cell:n,tint:f})}}if(i&&(e.style===`rural`||e.style===`piscatorio`)&&cf(e.id,3)>.45){let t=l((cf(e.id,5)-.5)*e.w*.5,-e.d*.15,h+u*.8);i.box(t[0],t[1]+.6,t[2],.35,.8,.35,e.angle,2)}if(i&&e.style===`igreja`){let t=l(-e.w/2+2.2,0,e.baseY);i.box(t[0],e.baseY+(e.floors*e.floorH+6)/2,t[2],2.2,(e.floors*e.floorH+6)/2,2.2,e.angle,2);let r=l(-e.w/2+2.2,0,e.baseY+e.floors*e.floorH+6);n.addGeometry(new ea(2.6,3.2,4).rotateY(Math.PI/4),new H().makeRotationY(e.angle).setPosition(r[0],r[1]+1.6,r[2]))}}}var yh=null;function bh(){if(yh)return yh;let e=new q(.16,.28,9,7,4);e.translate(0,4.5,0);let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=t.getY(e);t.setX(e,t.getX(e)+(n/9)**2*.6)}e.computeVertexNormals();let n=new Q,r=new So(.9,4.2,1,6),i=r.getAttribute(`position`);for(let e=0;e<i.count;e++){let t=i.getY(e)+2.1;i.setY(e,t),i.setZ(e,-((t/4.2)**2)*1.8),i.setX(e,i.getX(e)*Math.sin(t/4.2*Math.PI)*1.3)}r.computeVertexNormals();for(let e=0;e<11;e++){let t=new H().makeTranslation(.6,9,0).multiply(new H().makeRotationY(e/11*Math.PI*2)).multiply(new H().makeRotationX(-Math.PI/2+.45+e%3*.2));n.addGeometry(r,t)}let a=new bo(1,1),o=new q(.16,.34,12,6);o.translate(0,6,0);let s=new Q;for(let e=0;e<6;e++){let t=e*2.4,n=e<2?.6:1.7;s.addGeometry(a,new H().compose(new V(Math.cos(t)*n,11.2+e%3*.7,Math.sin(t)*n),new zt,new V(2.2,.9,2.2)))}let c=new q(.14,.3,14,6);c.translate(0,7,0);let l=new Q;for(let e=0;e<5;e++){let t=e*1.9;l.addGeometry(a,new H().compose(new V(Math.cos(t)*1.1,10+e*1.3,Math.sin(t)*1.1),new zt,new V(1.6,2,1.6)))}let u=new q(.15,.28,3.4,6);u.translate(0,1.7,0);let d=new Q;for(let e=0;e<4;e++)d.addGeometry(a,new H().compose(new V(Math.cos(e*2.3)*1.1,4.4+e*.45,Math.sin(e*2.3)*1.1),new zt,new V(2.3,2,2.3)));let f=new q(.05,.08,.4,4);f.translate(0,.2,0);let p=new Q;for(let e=0;e<3;e++)p.addGeometry(a,new H().compose(new V(Math.cos(e*2.1)*.7,.9,Math.sin(e*2.1)*.7),new zt,new V(1.2,.9,1.2)));return yh={palm:{trunk:e,crown:n.build()},pine:{trunk:o,crown:s.build()},euca:{trunk:c,crown:l.build()},broad:{trunk:u,crown:d.build()},bush:{trunk:f,crown:p.build()}},yh}var xh=null;function Sh(){if(xh)return xh;let e=new Q;e.addGeometry(new q(.07,.11,7,8),new H().makeTranslation(0,3.5,0)),e.addGeometry(new q(.05,.05,1.6,6),new H().makeTranslation(0,7,.7).multiply(new H().makeRotationX(Math.PI/2))),e.addGeometry(new q(.22,.25,.4,8),new H().makeTranslation(0,.2,0));let t=new K(.35,.16,.7);return t.translate(0,6.95,1.45),xh={pole:e.build(),head:t},xh}var Ch=null;function wh(){if(Ch)return Ch;let e=new Q;return e.box(0,.45,0,.9,.04,.22),e.box(0,.75,-.2,.9,.2,.03),e.box(-.8,.22,0,.04,.22,.2),e.box(.8,.22,0,.04,.22,.2),Ch=e.build(),Ch}var Th=[.78,.84,.92],Eh=[[1.08,1.06,1.02],[.95,.94,.92],[.7,.7,.72],[.55,.55,.58],[1,.92,.8],[.92,.82,.72],[1.12,1.1,1.08],[.8,.86,.9]];function Dh(e,t,n,r){let i=new Ln;i.name=`setor_${e.id}`;let a=new Q(!0),o=new Q,s=new Q,c=r.detail?new Q:null,l=r.detail?new Q:null;for(let t of e.buildings)vh(t,a,o,s,c,l);let u=[],d=0,f=(e,t,n=!0,r=!0)=>{if(!e)return null;let a=new G(e,t);return a.castShadow=n,a.receiveShadow=r,a.matrixAutoUpdate=!1,i.add(a),u.push(e),d+=(e.index?e.index.count:e.getAttribute(`position`).count)/3,a};f(a.build(),t.facade),f(o.build(),t.roofTiles),f(s.build(),t.roofFlat);let p=[],m=[],h=e=>{e&&p.push(e)};c&&h(f(c.build(),t.balcony)),l&&h(f(l.build(),t.railingGlass,!1));for(let[r,i]of kh(n,e.ix,e.iz,t)){let e=f(r,i,!1,!0);(i===t.marking||i===t.curb||i===t.rail)&&h(e)}let g=[],_=new H,v=new zt,y=new V,b=new V,x=bh(),S=Wp(e,n,r.treeDensity),C=[...e.trees,...S],w={palm:t.palmTrunk,pine:t.bark,euca:t.eucaBark,broad:t.bark,bush:t.bark},T={palm:t.palmLeaf,pine:t.pineLeaf,euca:t.eucaLeaf,broad:t.broadLeaf,bush:t.bushLeaf};for(let e of[`palm`,`pine`,`euca`,`broad`,`bush`]){let t=C.filter(t=>t.kind===e);if(!t.length)continue;let r=new bi(x[e].trunk,w[e],t.length),a=new bi(x[e].crown,T[e],t.length),o=new U;t.forEach((e,t)=>{let i=n.ground(e.x,e.z)-.1;v.setFromAxisAngle(new V(0,1,0),cf(Math.round(e.x),Math.round(e.z))*Math.PI*2),_.compose(b.set(e.x,i,e.z),v,y.set(e.s,e.s*(.85+cf(t,9)*.3),e.s)),r.setMatrixAt(t,_),a.setMatrixAt(t,_);let s=.82+cf(t,17)*.36;a.setColorAt(t,o.setRGB(s,s*(.95+cf(t,5)*.1),s*.92))});for(let t of[r,a])t.castShadow=e!==`bush`,t.receiveShadow=!0,t.computeBoundingSphere(),i.add(t),g.push(t),(e===`bush`?p:m).push(t)}if(e.lamps.length){let r=Sh(),a=new bi(r.pole,t.darkMetal,e.lamps.length),o=new bi(r.head,t.lampGlow,e.lamps.length);e.lamps.forEach((e,t)=>{v.setFromAxisAngle(new V(0,1,0),e.angle),_.compose(b.set(e.x,n.surface(e.x,e.z),e.z),v,y.set(1,1,1)),a.setMatrixAt(t,_),o.setMatrixAt(t,_)}),a.castShadow=!0;for(let e of[a,o])e.computeBoundingSphere(),i.add(e),g.push(e),p.push(e)}if(e.benches.length){let r=new bi(wh(),t.wood,e.benches.length);e.benches.forEach((e,t)=>{v.setFromAxisAngle(new V(0,1,0),e.angle),_.compose(b.set(e.x,n.surface(e.x,e.z),e.z),v,y.set(1,1,1)),r.setMatrixAt(t,_)}),r.computeBoundingSphere(),i.add(r),g.push(r),p.push(r)}let E=-1;return{group:i,tris:d,veg:S,cx:(e.ix+.5)*400,cz:(e.iz+.5)*400,setLod(e,t,n){let r=e<t?0:e<n?1:2;if(r!==E){E=r;for(let e of p)e.visible=r===0;for(let e of m)e.visible=r<=1}},dispose(){for(let e of u)e.dispose();for(let e of g)e.dispose();i.clear()}}}function Oh(e,t,n){var r;let i=(r=e.nodes.get(n))==null?[]:r,a=i.filter(e=>e!==t&&e.def.kind!==`pedonal`&&e.def.kind!==`ferrovia`);if(a.length===0)return 0;if(a.length===1&&i.length===2){let e=a[0],r=t.a===n?t.pts[0]:t.pts[t.pts.length-1],i=e.a===n?e.pts[0]:e.pts[e.pts.length-1];if(Math.abs(r.tx*i.tx+r.tz*i.tz)>.8)return 0}let o=0;for(let e of a)o=Math.max(o,e.halfW+e.sidewalk);return o+1.2}function kh(e,t,n,r){let i=t*400,a=n*400,o=i+400,s=a+400,c=(e,t)=>e>=i&&e<o&&t>=a&&t<s,l={asphalt:new Q,walk:new Q,prom:new Q,curb:new Q,mark:new Q,dirt:new Q,wood:new Q,ballast:new Q,rail:new Q,paving:new Q},u=cp();for(let t of e.roads){let n=t.pts,r=!1;for(let e=0;e<n.length-1&&!r;e++)c((n[e].x+n[e+1].x)/2,(n[e].z+n[e+1].z)/2)&&(r=!0);if(!r)continue;let i=e=>c((n[e].x+n[e+1].x)/2,(n[e].z+n[e+1].z)/2),a=t.def.kind,o=Oh(e,t,t.a),s=Oh(e,t,t.b),d=e=>e<o||e>t.length-s,f=t.lift+t.idx%7*.0015+(t.bridge?.13:0);if(a===`ferrovia`){Ah(t,l.ballast,-1.6,1.6,.05,3,i);for(let e of[-.72,.72])Ah(t,l.rail,e-.04,e+.04,.22,1,i)}else if(a===`pedonal`){let r=n[n.length>>1],a=rp(u.cover,r.x,r.z,`sand`)>.5,o=rp(u.cover,r.x,r.z,`paved`)<.15&&!t.def.paving,s=a?l.wood:o||t.def.unpaved?l.dirt:l.walk,c=(n,r)=>{let i=e.nearest(n,r,t.halfW+1,!1,e=>e.drivable&&e.def.kind!==`pedonal`&&!e.bridge&&!e.tunnel);return!!i&&i.d<t.halfW+.3};Ah(t,s,-t.halfW,t.halfW,a?.3:.05+f,a?2:3,e=>{if(!i(e))return!1;let t=n[e],r=n[e+1],a=Math.max(1,Math.ceil(Math.hypot(r.x-t.x,r.z-t.z)/2));for(let e=0;e<=a;e++)if(c(t.x+(r.x-t.x)*e/a,t.z+(r.z-t.z)*e/a))return!1;return!0})}else{if(Ah(t,t.def.unpaved?l.dirt:t.def.paving?l.paving:l.asphalt,-t.halfW,t.halfW,f,6,i,!0),t.sidewalk>0)for(let r of[-1,1]){let a=t.def.promenade&&r===t.def.promSide,o=a?9:0,s=a?l.prom:l.walk,c=e=>i(e)&&!d(n[e].s)&&!d(n[e+1].s),u=t.sidewalk+o,p=n.map(n=>{for(let i=.6;i<=u+.01;i+=.8){let a=n.x-n.tz*r*(t.halfW+i),o=n.z+n.tx*r*(t.halfW+i),s=e.nearest(a,o,3,!1,e=>e!==t&&e.drivable&&e.def.kind!==`pedonal`);if(s&&s.d<.4)return Math.max(0,i-.9)}return u}),m=e=>c(e)&&p[e]>.3&&p[e+1]>.3,h=(n,r)=>{let i=e.nearest(n,r,3,!1,e=>e!==t&&e.drivable&&e.def.kind!==`pedonal`);return!!i&&i.d<.2};for(let e=0;e<n.length-1;e++){if(!m(e))continue;let i=n[e],a=n[e+1],o=Math.max(1,Math.ceil((a.s-i.s)/2.5));for(let n=0;n<o;n++){let c=n/o,l=(n+1)/o,u=(e,t)=>{let n=i.x+(a.x-i.x)*e,r=i.z+(a.z-i.z)*e,o=i.tx+(a.tx-i.tx)*e;return[n-(i.tz+(a.tz-i.tz)*e)*t,i.y+(a.y-i.y)*e+.27+f,r+o*t]},d=p[e]+(p[e+1]-p[e])*c,m=p[e]+(p[e+1]-p[e])*l,g=r*t.halfW,_=r*(t.halfW+d),v=r*(t.halfW+m),y=u((c+l)/2,r*(t.halfW+(d+m)/4)),b=u((c+l)/2,r*(t.halfW+(d+m)/2-.3));if(h(y[0],y[2])||h(b[0],b[2]))continue;let x=i.s+(a.s-i.s)*c,S=i.s+(a.s-i.s)*l,C=u(c,g),w=u(c,_),T=u(l,v),E=u(l,g),D=r<0?[w,C,E,T]:[C,w,T,E],O=e=>e/3,k=r<0?[[O(_),x/3],[O(g),x/3],[O(g),S/3],[O(v),S/3]]:[[O(g),x/3],[O(_),x/3],[O(v),S/3],[O(g),S/3]];s.quad(D,[0,1,0],k)}}jh(t,l.curb,r,c)}if(!t.def.unpaved&&t.halfW>=2.6&&a!==`servico`){let r=(n,r)=>{let i=e.nearest(n,r,.3,!1,e=>e!==t&&e.drivable&&e.def.kind!==`pedonal`&&!e.tunnel);return!!i&&i.d<-.3},o=e=>t=>{if(!i(t)||d(n[t].s)||d(n[t+1].s))return!1;for(let i of[n[t],n[t+1]])if(r(i.x-i.tz*e,i.z+i.tx*e))return!1;return!0},s=t.def.oneway?null:a===`avenida`||a===`via`?0:3;s!==null&&Mh(t,l.mark,0,s,a===`avenida`?.1:.07,f,o(0)),a!==`via`&&a!==`avenida`&&t.sidewalk||(Mh(t,l.mark,t.halfW-.35,0,.07,f,o(t.halfW-.35)),Mh(t,l.mark,-(t.halfW-.35),0,.07,f,o(-(t.halfW-.35))))}}}for(let[t,n]of e.nodes){let r=n.filter(e=>e.drivable&&!e.def.unpaved&&e.def.kind!==`servico`&&!e.bridge);if(r.length<3&&!(r.length===2&&Oh(e,r[0],t)>0))continue;let i=r[0],a=i.a===t?i.pts[0]:i.pts[i.pts.length-1];if(!c(a.x,a.z))continue;let o=0,s=0,u=a.y;for(let e of r){o=Math.max(o,e.halfW),s=Math.max(s,e.lift+.012);let n=e.a===t?e.pts[0]:e.pts[e.pts.length-1];u=Math.max(u,n.y)}for(let e=0;e<18;e++){let t=e/18*Math.PI*2,n=(e+1)/18*Math.PI*2,r=u+.12+s;l.asphalt.triN([[a.x,r,a.z],[a.x+Math.cos(t)*o*1.08,r,a.z+Math.sin(t)*o*1.08],[a.x+Math.cos(n)*o*1.08,r,a.z+Math.sin(n)*o*1.08]],[[a.x/6,a.z/6],[(a.x+Math.cos(t)*o)/6,(a.z+Math.sin(t)*o)/6],[(a.x+Math.cos(n)*o)/6,(a.z+Math.sin(n)*o)/6]],[0,1,0])}}for(let[t,n]of u.infra.crossings){if(!c(t,n))continue;let r=e.nearest(t,n,2,!1,e=>e.cars);if(!r)continue;let i=r.road.pts[r.seg],a=r.y+.12+r.road.lift+.02,o=-i.tz,s=i.tx,u=t,d=n;for(let e=-r.road.halfW+.5;e<=r.road.halfW-.4;e+=1){let t=u+o*e,n=d+s*e;l.mark.quad([[t-i.tx*1.5-o*.25,a,n-i.tz*1.5-s*.25],[t+i.tx*1.5-o*.25,a,n+i.tz*1.5-s*.25],[t+i.tx*1.5+o*.25,a,n+i.tz*1.5+s*.25],[t-i.tx*1.5+o*.25,a,n-i.tz*1.5+s*.25]],[0,1,0],[[0,0],[1,0],[1,1],[0,1]])}}let d=[],f=(e,t)=>{let n=e.build();n&&d.push([n,t])};return f(l.asphalt,r.road),f(l.walk,r.sidewalk),f(l.prom,r.promenade),f(l.curb,r.curb),f(l.mark,r.marking),f(l.dirt,r.dirt),f(l.wood,r.boardwalk),f(l.ballast,r.ballast),f(l.rail,r.rail),f(l.paving,r.paving),d}function Ah(e,t,n,r,i,a,o,s=!1){let c=e.pts,l=e=>c[e].y+.12+i,u=typeof n==`number`?()=>n:n,d=typeof r==`number`?()=>r:r;for(let e=0;e<c.length-1;e++){if(!o(e))continue;let n=c[e],r=c[e+1],i=u(e),f=d(e),p=u(e+1),m=d(e+1),h=[[n.x-n.tz*i,l(e),n.z+n.tx*i],[n.x-n.tz*f,l(e),n.z+n.tx*f],[r.x-r.tz*m,l(e+1),r.z+r.tx*m],[r.x-r.tz*p,l(e+1),r.z+r.tx*p]];if(s){let e=r.x-n.x,t=r.z-n.z;if(e*(h[3][0]-h[0][0])+t*(h[3][2]-h[0][2])<=0||e*(h[2][0]-h[1][0])+t*(h[2][2]-h[1][2])<=0)continue}t.quad(h,[0,1,0],[[i/a,n.s/a],[f/a,n.s/a],[m/a,r.s/a],[p/a,r.s/a]])}if(!s)return;let f=Math.max(Math.abs(u(0)),Math.abs(d(0)));for(let e=1;e<c.length-1;e++){if(!o(e-1)&&!o(e))continue;let n=c[e-1],r=c[e],i=c[e+1],s=r.x-n.x,u=r.z-n.z,d=i.x-r.x,p=i.z-r.z,m=Math.hypot(s,u),h=Math.hypot(d,p);if(m<.001||h<.001||(s*d+u*p)/(m*h)>.9)continue;let g=l(e)-.004;for(let e=0;e<16;e++){let n=e/16*Math.PI*2,i=(e+1)/16*Math.PI*2,o=[r.x+Math.cos(n)*f,g,r.z+Math.sin(n)*f],s=[r.x+Math.cos(i)*f,g,r.z+Math.sin(i)*f];t.triN([[r.x,g,r.z],o,s],[[r.x/a,r.z/a],[o[0]/a,o[2]/a],[s[0]/a,s[2]/a]],[0,1,0])}}}function jh(e,t,n,r){let i=e.pts,a=n*e.halfW;for(let o=0;o<i.length-1;o++){if(!r(o))continue;let s=i[o],c=i[o+1],l=s.y+.1+e.lift,u=c.y+.1+e.lift,d=.18,f=[s.x-s.tz*a,s.z+s.tx*a],p=[c.x-c.tz*a,c.z+c.tx*a];t.quad([[f[0],l,f[1]],[p[0],u,p[1]],[p[0],u+d,p[1]],[f[0],l+d,f[1]]],[s.tz*n,0,-s.tx*n],[[0,0],[1,0],[1,.1],[0,.1]])}}function Mh(e,t,n,r,i,a,o){let s=e.pts;for(let e=0;e<s.length-1;e++){if(!o(e))continue;let c=s[e],l=s[e+1];if(r>0&&Math.floor(c.s/r)%2==1)continue;let u=c.y+.135+a,d=l.y+.135+a,f=[[c.x-c.tz*(n-i),u,c.z+c.tx*(n-i)],[c.x-c.tz*(n+i),u,c.z+c.tx*(n+i)],[l.x-l.tz*(n+i),d,l.z+l.tx*(n+i)],[l.x-l.tz*(n-i),d,l.z+l.tx*(n-i)]];t.quad(f,[0,1,0],[[0,0],[1,0],[1,1],[0,1]])}}var Nh=[128,64,32,16],Ph=[700,1500,3200],Fh=class{constructor(e,t){X(this,`net`,void 0),X(this,`material`,void 0),X(this,`group`,new Ln),X(this,`tiles`,[]),X(this,`queue`,[]),X(this,`builtCount`,0),this.net=e,this.material=t,this.group.name=`terreno`;for(let e=vf.minX;e<vf.maxX;e+=800)for(let t=vf.minZ;t<vf.maxZ;t+=800){let n={ix:e,iz:t,cx:e+400,cz:t+400,lod:-1,mesh:null,empty:!1,pending:-1},r=-1/0;for(let n=0;n<=4;n++)for(let i=0;i<=4;i++)r=Math.max(r,gm(e+n/4*800,t+i/4*800));n.empty=r<-9,this.tiles.push(n)}}desiredLod(e,t,n){let r=Math.max(0,Math.hypot(e.cx-t,e.cz-n)-400);for(let t=0;t<Ph.length;t++)if(r<Ph[t]+(e.lod>=0&&e.lod<=t?120:-0))return t;return Ph.length}update(e,t,n=6,r=0){for(let n of this.tiles){if(n.empty)continue;let i=Math.min(Nh.length-1,this.desiredLod(n,e,t)+r);i!==n.lod&&i!==n.pending&&(n.pending=i,this.queue=this.queue.filter(e=>e.tile!==n),this.queue.push({tile:n,lod:i}))}if(!this.queue.length)return;this.queue.sort((n,r)=>n.lod-r.lod||Math.hypot(n.tile.cx-e,n.tile.cz-t)-Math.hypot(r.tile.cx-e,r.tile.cz-t));let i=performance.now();for(;this.queue.length&&performance.now()-i<n;){let e=this.queue.shift();this.build(e.tile,e.lod)}}buildAllNear(e,t,n=0){this.update(e,t,1e9,n)}get pendingCount(){return this.queue.length}build(e,t){let n=Nh[t],r=this.makeGeometry(e.ix,e.iz,n);e.mesh&&(e.mesh.geometry.dispose(),this.group.remove(e.mesh));let i=new G(r,this.material);i.receiveShadow=!0,i.castShadow=t<=1,i.name=`terreno_${e.ix}_${e.iz}_L${t}`,i.matrixAutoUpdate=!1,i.updateMatrix(),this.group.add(i),e.mesh=i,e.lod=t,e.pending=-1,this.builtCount++}makeGeometry(e,t,n){let r=n+1,i=800/n,a=r*r+r*4,o=new Float32Array(a*3),s=new Float32Array(a*3),c=new Float32Array(a*3),l=new Float32Array((r+2)*(r+2));for(let n=-1;n<=r;n++)for(let a=-1;a<=r;a++)l[(n+1)*(r+2)+(a+1)]=this.net.ground(e+a*i,t+n*i);let u=(e,t)=>l[(t+1)*(r+2)+(e+1)],d=0;for(let n=0;n<r;n++)for(let a=0;a<r;a++){let r=e+a*i,l=t+n*i,f=u(a,n);o[d*3]=r,o[d*3+1]=f,o[d*3+2]=l;let p=u(a+1,n)-u(a-1,n),m=u(a,n+1)-u(a,n-1),h=Math.hypot(p,2*i,m);s[d*3]=-p/h,s[d*3+1]=2*i/h,s[d*3+2]=-m/h;let g=1-2*i/h;c[d*3]=0,c[d*3+1]=Math.min(1,Math.max(0,g-.3)*2.2),c[d*3+2]=0,d++}let f=d,p=[];for(let e=0;e<r;e++)p.push([e,0]);for(let e=0;e<r;e++)p.push([r-1,e]);for(let e=r-1;e>=0;e--)p.push([e,r-1]);for(let e=r-1;e>=0;e--)p.push([0,e]);for(let[e,t]of p){let n=t*r+e;o[d*3]=o[n*3],o[d*3+1]=o[n*3+1]-6,o[d*3+2]=o[n*3+2],s.set(s.subarray(n*3,n*3+3),d*3),c.set(c.subarray(n*3,n*3+3),d*3),d++}let m=[];for(let e=0;e<n;e++)for(let t=0;t<n;t++){let n=e*r+t,i=n+1,a=n+r,o=a+1;m.push(n,a,i,i,a,o)}for(let e=0;e<p.length-1;e++){let[t,n]=p[e],[i,a]=p[e+1],o=n*r+t,s=a*r+i,c=f+e,l=f+e+1;m.push(o,c,s,s,c,l,o,s,c,s,l,c)}let h=new zr;return h.setAttribute(`position`,new Tr(o.subarray(0,d*3),3)),h.setAttribute(`normal`,new Tr(s.subarray(0,d*3),3)),h.setAttribute(`splat`,new Tr(c.subarray(0,d*3),3)),h.setIndex(m),h.computeBoundingSphere(),h.computeBoundingBox(),h}dispose(){for(let e of this.tiles)e.mesh&&(e.mesh.geometry.dispose(),this.group.remove(e.mesh),e.mesh=null,e.lod=-1)}};function Ih(e,t){let n=cp(),r=new Map;for(let e of t){let t=`${Math.floor(e.x/50)},${Math.floor(e.z/50)}`,n=r.get(t);n||r.set(t,n=[]),n.push(e)}let i=(e,t,n)=>{var i;let a=Math.floor(e/50),o=Math.floor(t/50);for(let s=a-1;s<=a+1;s++)for(let a=o-1;a<=o+1;a++)for(let o of(i=r.get(`${s},${a}`))==null?[]:i)if(Math.hypot(o.x-e,o.z-t)<n+Math.max(o.w,o.d)/2){if(df(e,t,o.poly))return!1;for(let r of o.poly)if(Math.hypot(r.x-e,r.z-t)<n)return!1}return!0};for(let t of hf){var a,o;let r=t.anchorLL?Qd(t.anchorLL[0],t.anchorLL[1]):(a=(o=pf.find(e=>e.id===t.anchor))==null?void 0:o.pos)==null?{x:0,z:0}:a,s=r.x+t.offset[0],c=r.z+t.offset[1],l=null;for(let t=0;t<40&&!l;t++)for(let r=0;r<8+t*4&&!l;r++){let a=r/(8+t*4)*Math.PI*2,o=s+Math.cos(a)*t*8,u=c+Math.sin(a)*t*8,d=e.nearest(o,u,18,!1,e=>e.cars);if(!d||d.d<d.road.sidewalk+7||d.d>16||_m(o,u)!==0||rp(n.cover,o,u,`sand`)>.4||e.ground(o,u)<.8||!i(o,u,11)||e.nearest(o,u,6.5,!0))continue;let f=d.road.pts[d.seg];l={x:o,z:u,ang:Math.atan2(f.tz*d.side,-f.tx*d.side)}}l||(l={x:s,z:c,ang:0}),t.pos={x:l.x,z:l.z},t.heading=l.ang}}var Lh=e=>pf.find(t=>t.id===e),Rh=e=>pf.some(t=>t.id===e);function zh(e,t,n,r){var i;let a=cp(),o=new Ln;o.name=`marcos`;let s=[],c=(e,t,n=0,r=0,i=0,a=o)=>{let s=new G(e,t);return s.position.set(n,r,i),s.castShadow=!0,s.receiveShadow=!0,a.add(s),s};if(Rh(`relogio`)){let r=Lh(`relogio`).pos,i=Math.max(e.ground(r.x,r.z),e.surface(r.x,r.z)-.02),a=new Ln;a.position.set(r.x,i,r.z),o.add(a);{let e=new K(15,1.2,15),n=e.getAttribute(`uv`);for(let e=0;e<n.count;e++)n.setXY(e,n.getX(e)*5,n.getY(e)*5);c(e,t.promenade,0,-.59,0,a)}c(new K(5.6,1,5.6),t.stone,0,.5,0,a),c(new K(3.8,16,3.8),t.white,0,9,0,a);for(let e of[-1,1])for(let n of[-1,1])c(new K(.55,16.4,.55),t.stone,e*1.85,9,n*1.85,a);c(new K(4.6,.5,4.6),t.stone,0,17.2,0,a),c(new K(3.6,3.6,3.6),t.white,0,19.2,0,a),c(new K(4,.35,4),t.stone,0,21.15,0,a),c(new q(.9,1.2,1.2,12),t.white,0,21.9,0,a),c(new Co(.35,12,8),t.metal,0,22.8,0,a);for(let e=0;e<4;e++){let n=new Ln;n.rotation.y=e*Math.PI/2,a.add(n),c(new $i(1.25,32),t.clock,0,19.2,1.82,n);let r=new Ln;r.position.set(0,19.2,1.86),n.add(r),c(new K(.1,.7,.03).translate(0,.33,0),t.darkMetal,0,0,0,r);let i=new Ln;i.position.set(0,19.2,1.88),n.add(i),c(new K(.06,1,.03).translate(0,.48,0),t.darkMetal,0,0,0,i),r.userData.kind=`h`,i.userData.kind=`m`,s.push(r,i);for(let e=0;e<4;e++)c(new K(.5,2.2,.08),t.glass,0,4+e*3.2,1.92,n);c(new K(1.2,2.4,.1),t.wood,0,2.2,1.95,n)}n.add({kind:`box`,x:r.x,z:r.z,hx:2.8,hz:2.8,angle:0,y0:i-5,y1:i+24,id:`relogio`})}{let r=new Q,i=new Q,a=new Q,s=e.roads.filter(e=>e.bridge&&e.def.kind!==`pedonal`),d=Vh(e),f=(e,t)=>d.some(n=>{let r=e-n.cx,i=t-n.cz,a=r*n.dx+i*n.dz,o=-r*n.dz+i*n.dx;return Math.abs(a)<n.main/2+n.side-10&&Math.abs(o)<60});for(let t of s){let n=t.pts,a=t.halfW+t.sidewalk,o=-999;for(let s=0;s<n.length-1;s++){let c=n[s],l=n[s+1],u=(c.x+l.x)/2,d=(c.z+l.z)/2,p=(c.y+l.y)/2,m=Math.hypot(l.x-c.x,l.z-c.z),h=Math.atan2(l.x-c.x,l.z-c.z);r.box(u,p-.45,d,a+.4,.55,m/2+.05,h,4);for(let e of[-1,1])r.box(u-c.tz*e*(a+.25),p+.75,d+c.tx*e*(a+.25),.18,.55,m/2+.02,h,4);let g=e.ground(c.x,c.z);if(c.y-g>3&&c.s-o>32&&!f(c.x,c.z)){o=c.s;let e=c.y-g+4;for(let n of t.halfW>4?[-1,1]:[0])i.box(c.x-c.tz*n*a*.55,g-4+e/2-.9,c.z+c.tx*n*a*.55,.9,e/2,.9,h,2)}}}let p=e.findByName(`Ponte Edgar Cardoso`,e=>e.bridge);if(p.length){let r=p.flatMap(e=>e.pts.map(t=>({p:t,r:e}))),i=Math.max(...r.map(e=>e.p.y)),o=r.find(e=>e.p.y>=i-.01).r,s=o.pts.map((e,t)=>e.y>=i-.5?t:-1).filter(e=>e>=0),d={p:o.pts[s[s.length>>1]],r:o},f={x:d.p.tx,z:d.p.tz};for(let r of[-1,1]){var l,u;let i=d.p.x+f.x*r*112.5,o=d.p.z+f.z*r*112.5,s=e.nearest(i,o,20,!0,e=>e.bridge),p=s?s.y:d.p.y-4,m=e.ground(i,o),h=p+48,g=Math.atan2(f.x,f.z),_=((l=s==null?void 0:s.road.halfW)==null?7:l)+((u=s==null?void 0:s.road.sidewalk)==null?1.4:u)+1.6;for(let r of[-1,1]){let s=-f.z*r*_,l=f.x*r*_,u=(t,n)=>{let r=e.nearest(t,n,12,!0,e=>e.drivable&&!e.tunnel&&e.def.kind!==`pedonal`);return!r||r.d>1.4};if(!u(i+s,o+l))for(let e=1;e<=8;e++){let t=(_+e*1.5)/_;if(u(i+s*t,o+l*t)){s*=t,l*=t;break}}let d=c(new K(2.4,h-m+6,3.4),t.concrete,i+s,(h+m-6)/2,o+l);d.rotation.y=g,n.add({kind:`box`,x:i+s,z:o+l,hx:1.3,hz:1.8,angle:g,y0:m-10,y1:h,id:`pilar`});for(let t=-9;t<=9;t++){if(t===0)continue;let n=i+f.x*t*11.5,r=o+f.z*t*11.5,c=e.nearest(n,r,20,!0,e=>e.bridge);if(!c)continue;let u=i+s,d=h-4-Math.abs(t)*.9,p=o+l,m=n+s*.92,g=c.y+.6,_=r+l*.92,v=new q(.07,.07,Math.hypot(m-u,g-d,_-p),4),y=new H().lookAt(new V(u,d,p),new V(m,g,_),new V(0,1,0));y.multiply(new H().makeRotationX(Math.PI/2)),y.setPosition((u+m)/2,(d+g)/2,(p+_)/2),a.addGeometry(v,y)}}let v=c(new K(_*2+2.4,2.2,2.6),t.concrete,i,h-2,o);v.rotation.y=g;let y=c(new K(_*2+2.4,1.6,2.4),t.concrete,i,p-1.6,o);y.rotation.y=g}}let m=new Q;for(let t of e.roads.filter(e=>e.bridge&&e.def.kind===`pedonal`)){let n=t.pts,r=t.halfW,i=-999;for(let t=0;t<n.length-1;t++){let a=n[t],o=n[t+1],s=Math.hypot(o.x-a.x,o.z-a.z);if(s<.05)continue;let c=(a.x+o.x)/2,l=(a.z+o.z)/2,u=(a.y+o.y)/2,d=Math.atan2(o.x-a.x,o.z-a.z);m.box(c,u-.02,l,r+.1,.12,s/2+.03,d,4);let f=e.ground(a.x,a.z),p=a.y-f;if(p>.9)for(let e of[-1,1])m.box(c-a.tz*e*(r+.05),u+1,l+a.tx*e*(r+.05),.04,.04,s/2+.02,d,2);if(a.s-i>=3){i=a.s;for(let t of[-1,1]){let n=a.x-a.tz*t*(r+.05),i=a.z+a.tx*t*(r+.05),o=a.y+(p>.9?1.05:.1),s=Math.min(a.y-.2,e.ground(n,i)-.5);o-s>.2&&m.box(n,(o+s)/2,i,.07,(o-s)/2,.07,d,2)}}}}{let e=m.build();if(e){let n=new G(e,t.wood);n.castShadow=!0,n.receiveShadow=!0,n.name=`pontes`,o.add(n)}}d.length&&o.add(Hh(d,n));for(let[e,n,s]of[[r,t.concrete,!0],[i,t.concrete,!0],[a,t.white,!1]]){let t=e.build();if(!t)continue;let r=new G(t,n);r.castShadow=s,r.receiveShadow=!0,r.name=`pontes`,o.add(r)}}{let r=new Q,i=new Q,s=new Q;for(let t of a.infra.piers)if(t.line){var d;let a=((d=t.w)==null?4:d)>5;for(let o=0;o+3<t.line.length;o+=2){let s=t.line[o],c=t.line[o+1],l=t.line[o+2],u=t.line[o+3],d=Math.hypot(l-s,u-c);if(d<.2)continue;let m=Math.ceil(d/6);for(let o=0;o<m;o++){var f,p;let h=o/m,g=(o+1)/m,_=s+(l-s)*h,v=c+(u-c)*h,y=s+(l-s)*g,b=c+(u-c)*g,x=(_+y)/2,S=(v+b)/2,C=Math.max(e.ground(x,S),-12),w=a?Math.max(3.2,C+1.5):Math.max(2,C+.9),T=Math.atan2(y-_,b-v);(a?r:i).box(x,(w+C-1)/2,S,((f=t.w)==null?4:f)/2,(w-C+1)/2,d/m/2+.05,T,3),a&&n.add({kind:`box`,x,z:S,hx:((p=t.w)==null?4:p)/2,hz:d/m/2,angle:T,y0:C-2,y1:w+.5})}}}else if(t.poly&&t.poly.length>=6){let n=[];for(let e=0;e<t.poly.length;e+=2)n.push({x:t.poly[e],z:t.poly[e+1]});let i=new Ma(n.map(e=>new B(e.x,-e.z))),a=n.reduce((e,t)=>({x:e.x+t.x/n.length,z:e.z+t.z/n.length}),{x:0,z:0}),o=new _o(i,{depth:Math.max(2.2,e.ground(a.x,a.z)+.8)+6,bevelEnabled:!1});o.rotateX(-Math.PI/2),o.translate(0,-6,0),r.addGeometry(o,new H)}for(let t of a.infra.walls)for(let n=0;n+3<t.length;n+=2){let r=t[n],i=t[n+1],a=t[n+2],o=t[n+3],c=Math.hypot(a-r,o-i);if(c<.3)continue;let l=(r+a)/2,u=(i+o)/2,d=e.ground(l,u);s.box(l,d+.7,u,.22,1,c/2+.1,Math.atan2(a-r,o-i),2)}for(let[e,n]of[[r,t.breakwater],[i,t.concrete],[s,t.stone]]){let t=e.build();if(!t)continue;let r=new G(t,n);r.castShadow=!0,r.receiveShadow=!0,r.name=`molhes`,o.add(r)}}{let e=new Q,n=new Q;for(let t of a.water){let r=t.r.map(e=>{let t=[];for(let n=0;n<e.length;n+=2)t.push(new B(e[n]/10,e[n+1]/10));return t});if(r[0].length<3)continue;let i;try{i=mo.triangulateShape(r[0],r.slice(1))}catch(e){continue}let a=r.flat(),o=t.k===`swimming_pool`?n:e;for(let e of i)o.triN(e.map(e=>[a[e].x,t.l,a[e].y]),e.map(e=>[a[e].x/8,a[e].y/8]),[0,1,0])}for(let[r,i]of[[e,t.water],[n,t.pool]]){let e=r.build();if(!e)continue;let t=new G(e,i);t.receiveShadow=!0,t.name=`agua_interior`,t.renderOrder=2,o.add(t)}}let m=null;if(Rh(`farol`)){let r=Lh(`farol`).pos,i=e.ground(r.x,r.z);c(new q(1.7,2.2,15,16),t.white,r.x,i+7.5,r.z),c(new q(2.1,2.1,.5,16),t.darkMetal,r.x,i+15.2,r.z),c(new q(1.25,1.25,2.3,12),t.glass,r.x,i+16.6,r.z),c(new ea(1.6,1.7,12),t.red,r.x,i+18.6,r.z),c(new K(9,4.2,7),t.white,r.x+6,i+2.1,r.z),c(new K(9.4,.3,7.4),t.red,r.x+6,i+4.3,r.z);let a=new ea(4,70,16,1,!0);a.rotateZ(Math.PI/2),a.translate(35,0,0),m=new G(a,new Zr({color:0xfff3c0,transparent:!0,opacity:0,depthWrite:!1,side:2,blending:2})),m.position.set(r.x,i+16.6,r.z),o.add(m),n.add({kind:`circle`,x:r.x,z:r.z,r:2.3,y0:i-2,y1:i+20,id:`farol`})}if(pf.some(e=>e.id===`farol_barra`)){let r=Lh(`farol_barra`).pos,i=e.ground(r.x,r.z),a=new J({color:0xb3261e,roughness:.55});for(let e=0;e<9;e++){let n=e/9*56,o=(e+1)/9*56,s=4.6-n/56*1.9;c(new q(4.6-o/56*1.9,s,o-n,20),e%2?a:t.white,r.x,i+(n+o)/2,r.z)}c(new q(3.6,3.6,.5,20),t.darkMetal,r.x,i+56+.25,r.z),c(new q(2.1,2.1,3.2,14),t.glass,r.x,i+56+2.1,r.z),c(new ea(2.5,2.2,14),t.red,r.x,i+56+4.8,r.z),c(new K(12,5,9),t.white,r.x+9,i+2.5,r.z),n.add({kind:`circle`,x:r.x,z:r.z,r:4.8,y0:i-2,y1:i+56+6,id:`farol_barra`})}{let n=e.roads.filter(e=>e.def.promenade),r=0;for(let i of n)for(let n=60;n<i.length&&r<14;n+=320){let s=Math.min(i.pts.length-1,Math.round(n/i.length*(i.pts.length-1))),l=i.pts[s];for(let n=90;n<600;n+=20){let s=l.x-l.tz*i.def.promSide*n,u=l.z+l.tx*i.def.promSide*n,d=e.ground(s,u);if(d<1.6&&d>.5&&rp(a.cover,s,u,`sand`)>.6){let e=new Ln;e.position.set(s,d,u),o.add(e);for(let n of[-1,1])for(let r of[-1,1])c(new q(.07,.07,3,5),t.wood,n*.8,1.5,r*.8,e);c(new K(2,1.6,2),t.red,0,3.6,0,e),c(new ea(1.7,.8,4).rotateY(Math.PI/4),t.white,0,4.8,0,e),r++;break}}}}Ih(e,r);for(let r of hf){let i=e.ground(r.pos.x,r.pos.z),a=new Ln;a.position.set(r.pos.x,i,r.pos.z),a.rotation.y=r.heading,o.add(a);let[s,l,u,d,f,p]=r.kind===`cafe`?[9,8,4.2,0xf2e3c6,`CAFÉ MAR LARGO`,`#7a3e1d`]:r.kind===`stand`?[16,12,6,0xe8ecf0,`STAND ATLÂNTICO`,`#0e3a5c`]:r.kind===`aeroporto`?[18,9,5,0xe9eef2,`AEROPORTO · PARTIDAS`,`#1d4e89`]:r.kind===`lancha`?[7,5,3.4,0xf0ebe0,`LANCHA · FERRY`,`#0b6e79`]:[14,12,6.5,0xd8d2c4,`ENTREGAS FOZ`,`#2f6b4a`],m=new J({color:d,roughness:.8});c(new K(s,u+3,l),m,0,(u-3)/2,0,a),c(new K(s-1.5,u*.6,.1),t.glass,0,u*.4,l/2+.06,a);let h=new G(new So(s*.8,1.1),new J({map:hh(f,p,`#ffffff`),emissive:0xffffff,emissiveIntensity:0}));if(h.position.set(0,u+.6,l/2+.05),a.add(h),c(new K(s+.6,.3,l+.6),t.concrete,0,u+.05,0,a),r.kind===`cafe`){let e=new ea(1.4,.5,8);for(let n=0;n<3;n++)c(new q(.04,.04,2.3,5),t.metal,-3+n*3,1.15,l/2+3,a),c(e,new J({color:n%2?0xf4f1ea:0xb3261e,roughness:.8}),-3+n*3,2.4,l/2+3,a),c(new q(.4,.4,.05,10),t.white,-3+n*3,.75,l/2+3,a)}n.add({kind:`box`,x:r.pos.x,z:r.pos.z,hx:s/2,hz:l/2,angle:r.heading,y0:i-2,y1:i+u+1,id:r.id})}let h=[],g=((i=pf.find(e=>e.id===mf))==null?pf[0]:i).pos,_=[];for(let[t,n]of e.nodes){let e=n.filter(e=>e.cars&&!e.bridge);if(e.length<3||!e.some(e=>e.def.kind===`avenida`))continue;let r=e[0],i=r.a===t?r.pts[0]:r.pts[r.pts.length-1];if(rp(a.cover,i.x,i.z,`paved`)<.2)continue;let o=Math.hypot(i.x-g.x,i.z-g.z);o>2500||_.some(e=>Math.hypot(e.x-i.x,e.z-i.z)<120)||_.push({x:i.x,z:i.z,d:o,key:t})}_.sort((e,t)=>e.d-t.d);for(let r of _.slice(0,14)){var v;let i=r.key,a=((v=e.nodes.get(i))==null?[]:v).filter(e=>e.cars&&!e.bridge).map(e=>{let t=e.a===i,n=t?e.pts[Math.min(2,e.pts.length-1)]:e.pts[Math.max(0,e.pts.length-3)],a=Math.hypot(n.x-r.x,n.z-r.z)||1;return{r:e,ux:(n.x-r.x)/a,uz:(n.z-r.z)/a,incoming:!e.def.oneway||!t}});if(!a.length)continue;let s=a[0].ux,l=a[0].uz,u=Math.max(...a.map(e=>e.r.halfW))+2.5;for(let d of a){if(!d.incoming)continue;let a=Math.abs(d.ux*s+d.uz*l)>Math.SQRT1_2?`a`:`b`,f=d.r.halfW+1.4,p=r.x+d.ux*u+d.uz*f,m=r.z+d.uz*u-d.ux*f;if(e.nearest(p,m,0,!1,e=>e.drivable&&e.def.kind!==`pedonal`))continue;let g=e.surface(p,m),_=new J({color:4194304,emissive:0xff2010,emissiveIntensity:0}),v=new J({color:4206592,emissive:0xffa000,emissiveIntensity:0}),y=new J({color:12288,emissive:2162528,emissiveIntensity:0});c(new q(.07,.07,3.2,6),t.darkMetal,p,g+1.6,m);let b=new Ln;b.position.set(p,g+3.5,m),b.rotation.y=Math.atan2(d.ux,d.uz);let x=e=>{e.castShadow=!1,b.add(e)};x(new G(new K(.32,.9,.25),t.darkMetal));let S=(e,t)=>{let n=new G(new Co(.09,8,6),e);n.position.set(0,t,.13),x(n)};S(_,.28),S(v,0),S(y,-.28),o.add(b),h.push({x:r.x,z:r.z,key:i,axis:a,ax:s,az:l,stop:u,red:_,amber:v,green:y}),n.add({kind:`circle`,x:p,z:m,r:.12,y0:g,y1:g+4})}}return{group:o,clockHands:s,lighthouseBeam:m,trafficLights:h}}var Bh=[{name:`Ponte 25 de Abril`,main:1013,side:483,towerH:190,color:0xb0392b}];function Vh(e){let t=[];for(let n of Bh){let r=e.findByName(n.name,e=>e.bridge);if(!r.length)continue;let i=r.reduce((e,t)=>t.length>e.length?t:e),a=i.pts.filter(t=>e.ground(t.x,t.z)<.3);if(a.length<4)continue;let o=(a[0].s+a[a.length-1].s)/2,s=e=>{let t=0;for(;t<i.pts.length-2&&i.pts[t+1].s<e;)t++;let n=i.pts[t],r=i.pts[t+1],a=Math.max(0,Math.min(1,(e-n.s)/(r.s-n.s||1)));return{x:n.x+(r.x-n.x)*a,z:n.z+(r.z-n.z)*a,y:n.y+(r.y-n.y)*a}},c=s(o-n.main/2),l=s(o+n.main/2),u=l.x-c.x,d=l.z-c.z,f=Math.hypot(u,d)||1;u/=f,d/=f;let p=(c.x+l.x)/2,m=(c.z+l.z)/2,h=r.filter(e=>e!==i),g=i.halfW+i.sidewalk+2;if(h.length){let t=e.nearest(p,m,40,!0,e=>h.includes(e));if(t){let e=t.road.pts[t.seg],n=(e.x-p)*-d+(e.z-m)*u;p+=-d*n/2,m+=u*n/2,g=Math.abs(n)/2+i.halfW+i.sidewalk+2}}t.push({cx:p,cz:m,dx:u,dz:d,main:n.main,side:n.side,towerH:n.towerH,half:g,deckY:t=>{let n=e.nearest(p+u*t,m+d*t,40,!0,e=>r.includes(e));return n?n.y:c.y},color:n.color,foot:Math.min(e.ground(c.x,c.z),e.ground(l.x,l.z),0)})}return t}function Hh(e,t){let n=new Ln;n.name=`ponte suspensa`;for(let r of e){let e=new Q,i=new Q,a=Math.atan2(r.dx,r.dz),o=(e,t)=>({x:r.cx+r.dx*e-r.dz*t,z:r.cz+r.dz*e+r.dx*t}),s=(e,t,n,r)=>{let i=t.distanceTo(n);if(i<.1)return;let a=new q(r,r,i,5,1,!0),o=new H().lookAt(t,n,new V(0,1,0)).multiply(new H().makeRotationX(Math.PI/2));o.setPosition((t.x+n.x)/2,(t.y+n.y)/2,(t.z+n.z)/2),e.addGeometry(a,o)},c=r.towerH,l=r.half+1.5;for(let n of[-1,1]){let i=n*r.main/2,u=r.deckY(i);for(let n of[-1,1]){for(let t=0;t<6;t++){let s=r.foot-4+(c-r.foot+4)*t/6,u=r.foot-4+(c-r.foot+4)*(t+1)/6,d=3.4-t/6*1.2,f=6.5-t/6*2.4,p=o(i,n*(e=>l-(e-r.foot)/(c-r.foot)*2.5)((s+u)/2));e.box(p.x,(s+u)/2,p.z,d/2,(u-s)/2+.05,f/2,a,6)}let s=o(i,n*l);t.add({kind:`box`,x:s.x,z:s.z,hx:2,hz:3.5,angle:a,y0:r.foot-10,y1:c,id:`torre`})}for(let[t,n]of[[u-9,3.2],[u+38,3],[(u+c)/2+22,3],[c-2,4]]){let s=o(i,0),u=l-(t-r.foot)/(c-r.foot)*2.5;e.box(s.x,t,s.z,u,n/2,2,a,6)}for(let t of[-1,1]){let n=u+38,a=(u+c)/2+22,d=l-(n-r.foot)/(c-r.foot)*2.5,f=l-(a-r.foot)/(c-r.foot)*2.5,p=o(i,t*d),m=o(i,-t*f);s(e,new V(p.x,n,p.z),new V(m.x,a,m.z),.9)}let d=o(i,0);e.box(d.x,r.foot-2,d.z,l+4,6,9,a,6)}let u=c-r.deckY(0)-4;for(let e of[-1,1]){let t=e=>{let t=e/(r.main/2);if(Math.abs(t)<=1)return c+1-u*(1-t*t);let n=(Math.abs(e)-r.main/2)/r.side,i=r.deckY(Math.sign(e)*(r.main/2+r.side))+2;return c+1+(i-c-1)*n**1.15},n=r.main/2+r.side,a=null;for(let c=0;c<=120;c++){let u=-n+2*n*c/120,d=o(u,e*(Math.abs(u)<=r.main/2?l-2.5:l-2.5*(1-(Math.abs(u)-r.main/2)/r.side))),f=new V(d.x,t(u),d.z);a&&s(i,a,f,.45),a=f}for(let a=-n+15;a<n;a+=15){if(Math.abs(Math.abs(a)-r.main/2)<6)continue;let n=Math.abs(a)<=r.main/2?l-2.5:l-2.5*(1-(Math.abs(a)-r.main/2)/r.side),c=t(a),u=r.deckY(a)+1;if(c-u<1.5)continue;let d=o(a,e*n);s(i,new V(d.x,c,d.z),new V(d.x,u,d.z),.09)}}let d=r.main/2+r.side;for(let t=-d;t<d;t+=12){let n=r.deckY(t+6);for(let i of[-1,1]){let c=o(t+6,i*(r.half+.6));e.box(c.x,n-1.2,c.z,.35,.45,6.05,a,4),e.box(c.x,n-10,c.z,.35,.45,6.05,a,4);let l=o(t,i*(r.half+.6)),u=o(t+12,i*(r.half+.6));s(e,new V(l.x,n-1.4,l.z),new V(u.x,n-9.8,u.z),.25),e.box(l.x,n-5.6,l.z,.3,4.3,.3,a,4)}let i=o(t+6,0);e.box(i.x,n-10,i.z,r.half+.6,.3,.4,a,4)}let f=new J({color:r.color,roughness:.55,metalness:.35}),p=e.build();if(p){let e=new G(p,f);e.castShadow=!0,e.receiveShadow=!0,n.add(e)}let m=i.build();if(m){let e=new G(m,new J({color:9318180,roughness:.6,metalness:.4}));n.add(e)}}return n}var Uh=-300;function Wh(e,t,n){let r=new Ln;r.name=`interior_cafe`;let i=new V(n.x,Uh,n.z);r.position.copy(i);let a=3.4,o=(()=>{let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);for(let e=0;e<8;e++)for(let n=0;n<8;n++)t.fillStyle=(e+n)%2?`#e9e4d8`:`#2b2b2b`,t.fillRect(e*32,n*32,32,32);let n=new Ji(e);return n.wrapS=n.wrapT=l,n.repeat.set(6,4.5),n.colorSpace=Ke,n})(),s=(()=>{let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#f5f2ea`,t.fillRect(0,0,128,128),t.strokeStyle=`#2357a3`,t.lineWidth=5;for(let e=0;e<4;e++)for(let n=0;n<4;n++)t.beginPath(),t.arc(16+e*32,16+n*32,9,0,Math.PI*2),t.stroke();let n=new Ji(e);return n.wrapS=n.wrapT=l,n.repeat.set(10,1),n.colorSpace=Ke,n})(),c=(e,t,n,i,a)=>{let o=new G(e,t);return o.position.set(n,i,a),o.receiveShadow=!0,o.castShadow=!0,r.add(o),o};c(new K(12,.2,9),new J({map:o,roughness:.4}),0,-.1,0),c(new K(12,.2,9),new J({color:0xf2efe8}),0,3.5,0);let u=new J({color:0xf1e6d2,roughness:.9}),d=new J({map:s,roughness:.3});for(let[e,n,r,o]of[[0,-4.5,12,.2],[0,4.5,12,.2],[-6,0,.2,9],[6,0,.2,9]])c(new K(r,a,o),u,e,a/2,n),c(new K(r===.2?.22:r,1.2,o===.2?.22:o),d,e,.6,n),t.add({kind:`box`,x:i.x+e,z:i.z+n,hx:Math.max(r/2,.15),hz:Math.max(o/2,.15),angle:0,y0:-301,y1:-296.6},`interior`);let f=e.wood;c(new K(5,1.1,.8),f,2.5,.55,-2.8),c(new K(5.1,.06,.9),new J({color:0xe8e8e8,roughness:.2,metalness:.1}),2.5,1.13,-2.8),c(new K(.7,.5,.45),e.metal,3.5,1.42,-3),c(new K(4,1.6,.3),f,2.5,1.8,-4.25),t.add({kind:`box`,x:i.x+2.5,z:i.z-2.8,hx:2.5,hz:.45,angle:0,y0:-301,y1:-298.8},`interior`);for(let[n,r]of[[-3.5,-1.5],[-3.5,1.8],[0,1.8],[3,1.8]]){c(new q(.45,.45,.04,16),e.white,n,.75,r),c(new q(.04,.05,.75,6),e.darkMetal,n,.37,r);for(let e of[-1,1])c(new K(.4,.45,.4),f,n+e*.7,.22,r);t.add({kind:`circle`,x:i.x+n,z:i.z+r,r:.5,y0:-301,y1:-299},`interior`)}c(new K(1.4,2.4,.1),new J({color:5978916}),-4,1.2,4.38);let p=[];for(let e of[-3,1,4]){let t=new xs(0xffe2b0,8,9,1.6);t.position.set(e,3,0),r.add(t),p.push(t),c(new Co(.15,10,8),new J({emissive:0xffe2b0,emissiveIntensity:2,color:0xffffff}),e,3.1,0)}return r.visible=!1,{group:r,origin:i,counter:new V(i.x+2.5,Uh,i.z-1.9),exit:new V(i.x-4,Uh,i.z+4.5-1),lights:p,floorY:Uh}}var Gh=512,Kh=1024,qh=13,Jh={uLampTex:{value:null},uLampRect:{value:new an(0,0,Kh,Kh)}},Yh=`
uniform sampler2D uLampTex; uniform vec4 uLampRect;
float lampAt(vec2 xz) {
  vec2 uv = (xz - uLampRect.xy) / uLampRect.zw;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 0.0;
  return texture2D(uLampTex, uv).r * 1.6;
}
const vec3 LAMP_COL = vec3(1.0, 0.78, 0.5);`,Xh=class{constructor(e){X(this,`lamps`,void 0),X(this,`c`,document.createElement(`canvas`)),X(this,`ctx`,void 0),X(this,`tex`,void 0),X(this,`cx`,1/0),X(this,`cz`,1/0),this.lamps=e,this.c.width=this.c.height=Gh,this.ctx=this.c.getContext(`2d`),this.tex=new Ji(this.c),this.tex.colorSpace=``,this.tex.generateMipmaps=!1,this.tex.minFilter=h,this.tex.magFilter=h,this.tex.wrapS=this.tex.wrapT=u,Jh.uLampTex.value=this.tex,Jh.uLampRect.value.set(1e9,1e9,Kh,Kh)}update(e,t,n){if(!n||Math.abs(e-this.cx)<200&&Math.abs(t-this.cz)<200)return;this.cx=Math.round(e/64)*64,this.cz=Math.round(t/64)*64;let r=this.cx-Kh/2,i=this.cz-Kh/2,a=Gh/Kh,o=this.ctx;o.globalCompositeOperation=`source-over`,o.fillStyle=`#000`,o.fillRect(0,0,Gh,Gh),o.globalCompositeOperation=`lighter`;let s=qh*a;for(let e of this.lamps){let t=e.x+Math.sin(e.angle)*1.4,n=e.z+Math.cos(e.angle)*1.4;if(t<r-qh||n<i-qh||t>r+Kh+qh||n>i+Kh+qh)continue;let c=(t-r)*a,l=(n-i)*a,u=o.createRadialGradient(c,l,0,c,l,s);u.addColorStop(0,`rgba(255,255,255,0.75)`),u.addColorStop(.35,`rgba(255,255,255,0.4)`),u.addColorStop(1,`rgba(255,255,255,0)`),o.fillStyle=u,o.fillRect(c-s,l-s,s*2,s*2)}this.tex.flipY=!1,this.tex.needsUpdate=!0,Jh.uLampRect.value.set(r,i,Kh,Kh)}},Zh=4096;function Qh(e){Zh=e||4096}function $h(e,t,n){for(;t>Zh||n>Zh;){let r=t>>1,i=n>>1,a=new Uint8Array(r*i*4);for(let n=0;n<i;n++)for(let i=0;i<r;i++)for(let o=0;o<4;o++){let s=(2*n*t+2*i)*4+o;a[(n*r+i)*4+o]=e[s]+e[s+4]+e[s+t*4]+e[s+t*4+4]+2>>2}e=a,t=r,n=i}return[e,t,n]}function eg(){let e=(e,t,n)=>{let[r,i,a]=$h(e,t,n),o=new di(new Uint8Array(r.buffer,r.byteOffset,r.byteLength),i,a,N);return o.magFilter=h,o.minFilter=_,o.generateMipmaps=!0,o.wrapS=o.wrapT=u,o.anisotropy=4,o.needsUpdate=!0,o};if(!lp()){let t=new Uint8Array([0,0,0,255]);return{a:e(t,1,1),b:e(t,1,1),c:e(t,1,1),bounds:new an(0,0,1,1)}}let t=cp().cover;return{a:e(t.a,t.w,t.h),b:e(t.b,t.w,t.h),c:e(t.c,t.w,t.h),bounds:new an(t.x0,t.z0,t.w*t.step,t.h*t.step)}}var tg={uNight:{value:0},uWet:{value:0},uTime:{value:0},uInterior:{value:1}};function ng(e,t,n=!1){e.onBeforeCompile=e=>{e.uniforms.uWet=tg.uWet,e.fragmentShader=`uniform float uWet;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, roughnessFactor * 0.25, uWet);
diffuseColor.rgb *= 1.0 - 0.35 * uWet;`),n&&(Object.assign(e.uniforms,Jh),e.uniforms.uNight=tg.uNight,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vLXZ;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vLXZ = (modelMatrix * vec4(transformed, 1.0)).xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vLXZ; uniform float uNight;`+Yh).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * LAMP_COL * lampAt(vLXZ) * uNight;`)),t==null||t(e)},n&&(e.customProgramCacheKey=()=>`lamp-`+e.uuid.slice(0,4))}function rg(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n.call(e,r,i),r.fragmentShader=r.fragmentShader.replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
radiance *= ${t.toFixed(2)};
#ifdef USE_CLEARCOAT
clearcoatRadiance *= ${t.toFixed(2)};
#endif
#endif`)};let r=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>r()+`|refl${t}`,e}var ig=null;function ag(){if(ig)return ig;let e=ph(),t=new J({roughness:.82,metalness:0,color:new U(.74,.74,.74)});t.onBeforeCompile=t=>{t.uniforms.facadeMap={value:e.map},t.uniforms.facadeMask={value:e.mask},t.uniforms.uNight=tg.uNight,t.uniforms.uWet=tg.uWet,t.uniforms.uInterior=tg.uInterior,Object.assign(t.uniforms,Jh),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 fuv;
attribute vec2 fcell;
attribute vec4 ftint;
varying vec2 vFuv;
varying vec2 vFcell;
varying vec4 vFtint;
varying vec3 vIDir;
varying vec2 vFXZ;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vFuv = fuv; vFcell = fcell; vFtint = ftint;`).replace(`#include <project_vertex>`,`#include <project_vertex>
{
  // direção de vista no referencial da fachada (u = vão de 3,2 m, v = piso de 3 m, n = fundo de 4,5 m)
  vec3 fwp = (modelMatrix * vec4(transformed, 1.0)).xyz;
  vec3 fN = normalize(mat3(modelMatrix) * objectNormal);
  vec3 fT = vec3(fN.z, 0.0, -fN.x); float ftl = length(fT); fT = ftl > 1e-3 ? fT / ftl : vec3(1.0, 0.0, 0.0);
  vec3 fv = fwp - cameraPosition; vFXZ = fwp.xz;
  vIDir = vec3(dot(fv, fT) / 3.2, fv.y / 3.0, dot(fv, fN) / 4.5);
}`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D facadeMap; uniform sampler2D facadeMask; uniform float uNight; uniform float uWet; uniform float uInterior;
varying vec2 vFuv; varying vec2 vFcell; varying vec4 vFtint; varying vec3 vIDir; varying vec2 vFXZ;
${Yh}
float fGlass = 0.0; vec2 fDH = vec2(0.0); vec2 fU = vec2(0.0);
float fhash(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec3 fBump(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDir) {
  vec3 vSigmaX = dFdx(surf_pos), vSigmaY = dFdy(surf_pos);
  vec3 R1 = cross(vSigmaY, surf_norm), R2 = cross(surf_norm, vSigmaX);
  float fDet = dot(vSigmaX, R1) * faceDir;
  vec3 vGrad = sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
  vec3 nn = abs(fDet) * surf_norm - vGrad;
  float nl = length(nn);
  return nl > 1e-12 ? nn / nl : surf_norm;
}`).replace(`#include <map_fragment>`,`
vec2 fu = vFuv;
bool fGnd = fu.y < -500.0;
if (fGnd) fu.y += 1000.0;
fU = fu;
vec2 cellUv = (vFcell + clamp(fract(fu), 0.004, 0.996)) / 4.0;
vec2 gdx = dFdx(fu) / 4.0, gdy = dFdy(fu) / 4.0;
vec4 fc = textureGrad(facadeMap, cellUv, gdx, gdy);
vec4 fm = textureGrad(facadeMask, cellUv, gdx, gdy);
if (vFtint.r < 0.0) {
  // palheiro de madeira às riscas verticais (Costa Nova): tábuas coloridas alternadas com branco; janelas mantêm-se
  float st = step(0.5, fract(fu.x * 3.6));
  vec3 board = mix(vec3(0.94, 0.93, 0.9), -vFtint.rgb, st) * (0.9 + 0.1 * fract(fu.x * 21.6));
  diffuseColor.rgb *= mix(board, fc.rgb, fm.r);
} else diffuseColor.rgb *= mix(fc.rgb, fc.rgb * vFtint.rgb, fm.g);
fGlass = fm.r;
// relevo (altura na máscara, em ~9 cm por unidade) e oclusão do fundo dos vãos
fDH = vec2(dFdx(fm.b), dFdy(fm.b)) * 0.09;
diffuseColor.rgb *= mix(1.0, mix(0.7, 1.0, smoothstep(0.08, 0.48, fm.b)), 1.0 - fGlass);
// escorrências por baixo dos peitoris e sujidade junto ao passeio
{
  float fx = fract(fu.x), fy = fract(fu.y);
  float under = (1.0 - smoothstep(0.1, 0.16, abs(fx - 0.5))) * smoothstep(0.32, 0.02, fy);
  float sn = fhash(vec2(floor(fx * 37.0), floor(fu.y) + floor(vFtint.a * 1000.0 + 0.5) * 0.097));
  diffuseColor.rgb *= 1.0 - under * (0.04 + 0.1 * sn) * (1.0 - fGlass);
  if (fGnd) diffuseColor.rgb *= mix(0.6, 1.0, smoothstep(-0.05, 0.5, fu.y));
}
if (uInterior > 0.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.015, 0.018, 0.022), fGlass);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal = fBump(-vViewPosition, normal, fDH, faceDirection);`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
radiance *= mix(1.0, 5.0, fGlass); // vidro reflete o céu com força (o ambiente geral é fraco)
#endif`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(roughness, 0.05, fGlass);
roughnessFactor = mix(roughnessFactor, roughnessFactor * 0.4, uWet);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{
// semente do prédio arredondada: o valor interpolado varia nos últimos bits de píxel para píxel e o hash
// amplificava essa diferença (pontinhos de outras divisões nas janelas)
float fSeed = floor(vFtint.a * 1000.0 + 0.5);
vec2 wcell = floor(fU + 1e-3) + vec2(fSeed * 0.131, fSeed * 0.071);
float hsh = fhash(wcell);
float lit = step(hsh, 0.42) * uNight;
vec3 warm = mix(vec3(1.0, 0.72, 0.42), vec3(0.85, 0.9, 1.0), step(0.33, hsh));
if (uInterior > 0.5 && fGlass > 0.02) {
  // interior da divisão (mapeamento de interiores): paredes, chão, teto e móveis por trás do vidro
  vec3 ro = vec3(fract(fU), 0.0);
  vec3 rd = vIDir; rd.z = min(rd.z, -1e-3);
  vec3 sgn = vec3(rd.x > 0.0 ? 1.0 : 0.0, rd.y > 0.0 ? 1.0 : 0.0, 0.0);
  vec3 tb = vec3((sgn.x - ro.x) / (abs(rd.x) < 1e-5 ? 1e-5 : rd.x), (sgn.y - ro.y) / (abs(rd.y) < 1e-5 ? 1e-5 : rd.y), -1.0 / rd.z);
  float t = min(min(tb.x, tb.y), tb.z);
  vec3 hp = ro + rd * t;
  float h2 = fhash(wcell + 17.3), h3 = fhash(wcell + 5.1);
  vec3 wallC = mix(vec3(0.86, 0.8, 0.7), vec3(0.74, 0.8, 0.84), h2) * (0.8 + 0.2 * h3);
  vec3 ic;
  if (t == tb.z) {
    ic = wallC * 0.9;
    float fur = step(hp.y, 0.3 + 0.12 * h3) * step(0.1 + h2 * 0.3, hp.x) * step(hp.x, 0.55 + h3 * 0.4);
    ic = mix(ic, vec3(0.3, 0.22, 0.16) * (0.6 + h2 * 0.8), fur);
    float pic = step(0.5, hp.y) * step(hp.y, 0.72) * step(0.35, hp.x) * step(hp.x, 0.62) * step(0.5, h3);
    ic = mix(ic, vec3(0.35, 0.42, 0.5) * (0.6 + h2), pic);
  } else if (t == tb.y) {
    ic = rd.y < 0.0 ? mix(vec3(0.42, 0.29, 0.18), vec3(0.5, 0.48, 0.45), step(0.6, h2)) : vec3(0.93, 0.92, 0.89);
  } else ic = wallC * 0.82;
  ic *= mix(1.0, 0.5, clamp(-hp.z, 0.0, 1.0));
  // cortinas e estores
  float cur = step(h3, 0.35) * (step(ro.x, 0.16 + 0.12 * h2) + step(0.84 - 0.12 * h2, ro.x));
  float blind = step(0.82, h3) * step(1.0 - (0.25 + 0.5 * h2), ro.y);
  vec3 fab = mix(vec3(0.86, 0.8, 0.68), vec3(0.6, 0.66, 0.72), step(0.5, h2)) * (0.85 + 0.15 * sin(ro.x * 140.0));
  ic = mix(ic, fab, clamp(cur + blind, 0.0, 1.0));
  float cosv = abs(vIDir.z * 4.5) / max(length(vIDir * vec3(3.2, 3.0, 4.5)), 1e-4);
  float fres = 1.0 - 0.92 * pow(clamp(1.0 - cosv, 0.0, 1.0), 4.0);
  vec3 lamp = warm * (0.75 + 0.7 * smoothstep(0.0, 1.0, hp.y)) * (1.0 - 0.35 * length(hp.xz - vec2(0.5, -0.5)));
  vec3 inside = ic * (0.2 * (1.0 - uNight) + lit * lamp * 1.9 + 0.015);
  totalEmissiveRadiance += fGlass * inside * fres;
} else totalEmissiveRadiance += fGlass * lit * warm * (0.5 + hsh * 1.4);
// candeeiros da rua iluminam o rés-do-chão e o primeiro andar
totalEmissiveRadiance += diffuseColor.rgb * LAMP_COL * lampAt(vFXZ) * uNight * 0.8 * smoothstep(2.6, 0.0, fU.y) * (1.0 - fGlass);
}`)},t.customProgramCacheKey=()=>`facade-v3`,t.userData.atlas=e;let n=dh(512,Fd===`paris`||Fd===`london`?`ardosia`:Fd===`med`?`mediterraneo`:`barro`),r=new J({map:n.map,normalMap:n.normal,roughness:.75});ng(r);let i=fh(256,[128,126,122]),a=new J({map:i.map,normalMap:i.normal,roughness:.9,color:0xe6e2da,vertexColors:!0}),o=oh(),s=new J({map:o.map,normalMap:o.normal,roughness:.92,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});ng(s,void 0,!0);let c=sh(512,!1),l=new J({map:c.map,normalMap:c.normal,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});ng(l,void 0,!0);let u=sh(512,!0),d=new J({map:u.map,normalMap:u.normal,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});ng(d,void 0,!0);let f=new J({color:0xc9c6bd,roughness:.8}),p=new J({color:0xf2f2ee,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),m=ch(),h=lh(),g=uh(),_=fh(256,[150,146,138]),v=new J({roughness:.95,vertexColors:!1}),y=eg();v.onBeforeCompile=e=>{e.uniforms.tSand={value:m.map},e.uniforms.tGrass={value:h.map},e.uniforms.tRock={value:g.map},e.uniforms.tPave={value:_.map},e.uniforms.tWalk={value:c.map},e.uniforms.tCovA={value:y.a},e.uniforms.tCovB={value:y.b},e.uniforms.tCovC={value:y.c},e.uniforms.uCB={value:y.bounds},e.uniforms.uWet=tg.uWet,Object.assign(e.uniforms,Jh),e.uniforms.uNight=tg.uNight,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 splat;
varying vec3 vSplat;
varying vec3 vWP;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vSplat = splat;
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tSand; uniform sampler2D tGrass; uniform sampler2D tRock; uniform sampler2D tPave; uniform sampler2D tWalk; uniform float uWet;
uniform sampler2D tCovA; uniform sampler2D tCovB; uniform sampler2D tCovC; uniform vec4 uCB;
varying vec3 vSplat; varying vec3 vWP; uniform float uNight;${Yh}`).replace(`#include <map_fragment>`,`
vec2 wuv = vWP.xz / 9.0;
vec2 cuv = (vWP.xz - uCB.xy) / uCB.zw;
vec3 ca = texture2D(tCovA, cuv).rgb; // areia, floresta, relva
vec3 cb = texture2D(tCovB, cuv).rgb; // água interior, mato, pavimento
vec3 cc = texture2D(tCovC, cuv).rgb; // agrícola, rocha, zona húmida
vec3 g1 = texture2D(tGrass, wuv).rgb;
vec3 g2 = texture2D(tGrass, wuv * 0.11 + 0.3).rgb;
float big = texture2D(tGrass, vWP.xz / 900.0).g;
vec3 grLush = g1 * mix(0.8, 1.2, g2.g * 1.3);
vec3 grDry = g1 * vec3(1.18, 1.02, 0.62) * mix(0.85, 1.1, g2.r);
vec3 col = mix(grDry, grLush, clamp(ca.b * 1.4 + big * 0.35, 0.0, 1.0));
vec3 farm = mix(vec3(0.42, 0.36, 0.22), vec3(0.36, 0.45, 0.2), step(0.5, fract(dot(floor(vWP.xz / 60.0), vec2(0.37, 0.61)))) ) * (0.85 + 0.3 * g2.g);
farm *= 0.9 + 0.12 * sin(dot(vWP.xz, vec2(0.7, 0.71)) * 1.6);
col = mix(col, farm, cc.r * 0.85);
vec3 needles = vec3(0.24, 0.22, 0.14) * (0.8 + 0.5 * g1.r) + g1 * 0.12;
col = mix(col, needles, ca.g * 0.88);
vec3 scrubC = vec3(0.27, 0.31, 0.17) * (0.75 + 0.6 * g2.g);
col = mix(col, scrubC, cb.g * 0.8);
vec3 marsh = vec3(0.30, 0.36, 0.22) * (0.8 + 0.4 * g1.g);
col = mix(col, marsh, cc.b * 0.7);
vec3 ro = texture2D(tRock, wuv * 0.6).rgb;
col = mix(col, ro, clamp(max(cc.g, vSplat.y), 0.0, 1.0));
vec3 pave = mix(texture2D(tPave, wuv * 0.7).rgb, texture2D(tWalk, vWP.xz / 3.0).rgb * 0.85, 0.35) * mix(0.85, 1.05, g2.r);
col = mix(col, pave, smoothstep(0.15, 0.7, cb.b) * 0.85);
vec3 sa = texture2D(tSand, wuv * 0.8).rgb * mix(0.9, 1.08, texture2D(tSand, wuv * 0.07).r);
float wetSand = smoothstep(0.9, -0.2, vWP.y);
sa *= mix(1.0, 0.7, wetSand);
float sandW = smoothstep(0.25, 0.75, ca.r);
col = mix(col, sa, sandW);
col = mix(col, vec3(0.20, 0.24, 0.20), smoothstep(0.4, 0.9, cb.r));
diffuseColor.rgb *= col;
float wetMask = max(wetSand * sandW, 0.0);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(roughness, 0.35, max(wetMask, uWet * 0.6));
diffuseColor.rgb *= 1.0 - 0.3 * uWet;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * LAMP_COL * lampAt(vWP.xz) * uNight;`)},v.customProgramCacheKey=()=>`terrain-v3`;let b=fh(256,[196,188,170]),x={facade:t,roofTiles:r,roofFlat:a,road:s,sidewalk:l,promenade:d,curb:f,marking:p,terrain:v,concrete:new J({map:i.map,normalMap:i.normal,roughness:.85,color:0xd0ccc4}),white:new J({color:0xf4f1ea,roughness:.7}),metal:new J({color:0x9aa0a6,roughness:.35,metalness:.8}),darkMetal:new J({color:2830131,roughness:.5,metalness:.6}),glass:new J({color:2240576,roughness:.05,metalness:.2,transparent:!0,opacity:.55}),wood:new J({color:8016434,roughness:.8}),lampGlow:new J({color:0xfff1d0,emissive:0xffd9a0,emissiveIntensity:0,roughness:.4}),palmTrunk:new J({color:9073751,roughness:.95}),palmLeaf:new J({color:5208626,roughness:.8,side:2}),pineLeaf:new J({color:3100458,roughness:.9}),broadLeaf:new J({color:5074480,roughness:.9}),bark:new J({color:5915696,roughness:.95}),stone:new J({map:b.map,normalMap:b.normal,roughness:.85}),rail:new J({color:7037530,roughness:.4,metalness:.7}),clock:new J({map:mh(),roughness:.5,emissive:0xffffff,emissiveIntensity:0}),red:new J({color:0xb3261e,roughness:.6}),balcony:new J({color:0xe9e6de,roughness:.7}),railingGlass:new J({color:0x9fb8c8,roughness:.1,metalness:.1,transparent:!0,opacity:.35,depthWrite:!1})},S={polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2};x.eucaBark=new J({color:0xb9ad98,roughness:.9}),x.eucaLeaf=new J({color:7309922,roughness:.85}),x.bushLeaf=new J({color:5599290,roughness:.95});let C=fh(256,[150,128,96]);return x.dirt=new J({map:C.map,normalMap:C.normal,roughness:1,color:0xc8b090,...S}),x.boardwalk=new J({color:0x9a7a55,roughness:.85,...S}),x.ballast=new J({map:i.map,color:9077624,roughness:1,...S}),x.paving=new J({map:c.map,normalMap:c.normal,roughness:.85,color:0xd8d0c4,...S}),ng(x.paving,void 0,!0),x.water=new J({color:2771532,roughness:.05,metalness:0,transparent:!0,opacity:.94}),x.water.onBeforeCompile=e=>{e.uniforms.uTime=tg.uTime,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWWP;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime; varying vec3 vWWP;
vec2 wGrad(vec2 p, float t) {
  vec2 g = vec2(0.0);
  vec2 d1 = vec2(0.8, 0.6), d2 = vec2(-0.5, 0.86), d3 = vec2(0.2, -0.98), d4 = vec2(-0.93, -0.36);
  g += d1 * cos(dot(p, d1) * 0.9 + t * 1.3) * 0.5;
  g += d2 * cos(dot(p, d2) * 1.7 + t * 1.9) * 0.3;
  g += d3 * cos(dot(p, d3) * 3.1 + t * 2.6) * 0.16;
  g += d4 * cos(dot(p, d4) * 5.3 + t * 3.4) * 0.09;
  g += vec2(0.7, -0.7) * cos(dot(p, vec2(0.7, -0.7)) * 9.0 + t * 4.4) * 0.05;
  return g;
}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{
  float fd = length(vViewPosition);
  float amp = 0.11 * (1.0 - smoothstep(60.0, 900.0, fd)) + 0.025;
  vec2 g = wGrad(vWWP.xz, uTime) + wGrad(vWWP.xz * 2.7 + 13.0, uTime * 1.3) * 0.4;
  vec3 nW = normalize(vec3(-g.x * amp, 1.0, -g.y * amp));
  normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);
}`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
radiance *= 7.0;
#endif`).replace(`#include <opaque_fragment>`,`{
  float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
  diffuseColor.a = mix(0.82, 1.0, pow(1.0 - nv, 3.0));
}
#include <opaque_fragment>`)},x.water.customProgramCacheKey=()=>`water-v1`,x.pool=new J({color:4174537,roughness:.05,metalness:0,transparent:!0,opacity:.9}),x.breakwater=new J({map:b.map,normalMap:b.normal,color:0xa8a49a,roughness:.95}),ig=x,x}var og=class e extends G{constructor(){let t=e.SkyShader,n=new No({name:t.name,uniforms:Ao.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new K(1,1,1),n),this.isSky=!0}};og.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new V},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var sg=!!Z,cg=class{constructor(e,t){X(this,`scene`,void 0),X(this,`sky`,new og),X(this,`sun`,new ws(0xffffff,3)),X(this,`hemi`,new as(0xbcd4ff,7035461,.8)),X(this,`cabinBoost`,1),X(this,`stars`,void 0),X(this,`clouds`,void 0),X(this,`moon`,void 0),X(this,`sunDir`,new V),X(this,`hour`,17.2),X(this,`dayLengthMin`,96),X(this,`night`,0),X(this,`pmrem`,void 0),X(this,`envRT`,null),X(this,`envScene`,new Kn),X(this,`envSky`,new og),X(this,`lastEnvHour`,-99),X(this,`horizon`,new U),X(this,`zenith`,new U),X(this,`cloudUniforms`,{uTime:tg.uTime,uSun:{value:new V},uNight:tg.uNight,uCover:{value:.45},uColor:{value:new U}}),this.scene=e;for(let e of[this.sky,this.envSky]){let t=e.material;t.fragmentShader=t.fragmentShader.replace(`gl_FragColor = vec4( texColor, 1.0 );`,`gl_FragColor = vec4( min( texColor, vec3( 24.0 ) ), 1.0 );`),t.needsUpdate=!0}this.sky.scale.setScalar(45e3),this.sky.name=`ceu`,e.add(this.sky),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.6,e.add(this.sun,this.sun.target,this.hemi);let n=this.sky.material.uniforms;n.turbidity.value=4,n.rayleigh.value=1.6,n.mieCoefficient.value=.004,n.mieDirectionalG.value=.82,this.envSky.scale.setScalar(1e3);let r=this.envSky.material.uniforms;r.turbidity.value=4,r.rayleigh.value=1.6,r.mieCoefficient.value=.004,r.mieDirectionalG.value=.82,this.envScene.add(this.envSky),this.pmrem=new fc(t);let i=2500,a=new Float32Array(i*3);for(let e=0;e<i;e++){let t=Math.random()*Math.PI*2,n=Math.acos(Math.random()*.95);a[e*3]=Math.sin(n)*Math.cos(t)*3e4,a[e*3+1]=Math.cos(n)*3e4,a[e*3+2]=Math.sin(n)*Math.sin(t)*3e4}let o=new zr;o.setAttribute(`position`,new Tr(a,3)),this.stars=new Gi(o,new Bi({color:0xffffff,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.stars.frustumCulled=!1,e.add(this.stars),this.moon=new G(new Co(500,16,12),new Zr({color:0xe8ecf5,fog:!1})),e.add(this.moon);let s=new No({uniforms:this.cloudUniforms,transparent:!0,depthWrite:!1,side:2,fog:!1,vertexShader:`varying vec3 vP; void main(){ vP = (modelMatrix*vec4(position,1.0)).xyz; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.0); }`,fragmentShader:`uniform float uTime; uniform vec3 uSun; uniform float uNight; uniform float uCover; uniform vec3 uColor; varying vec3 vP;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
        float fbm(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<5;i++){ s+=a*n(p); p*=2.02; a*=0.5; } return s; }
        void main(){
          vec2 p = vP.xz * 0.00022 + vec2(uTime*0.004, uTime*0.0015);
          float d = fbm(p) ; float d2 = fbm(p*2.3 + 4.0);
          float c = smoothstep(1.0-uCover, 1.0-uCover+0.35, d*0.75 + d2*0.35);
          float dist = length(vP.xz - cameraPosition.xz);
          float fade = 1.0 - smoothstep(9000.0, 20000.0, dist);
          vec3 lit = mix(uColor, vec3(1.0), 0.35 * (1.0 - d2));
          gl_FragColor = vec4(lit * (1.0 - 0.35*c*d2), c * fade * 0.92);
        }`});this.clouds=new G(new So(5e4,5e4),s),this.clouds.rotation.x=-Math.PI/2,this.clouds.position.y=1600,this.clouds.frustumCulled=!1,this.clouds.renderOrder=-1,e.add(this.clouds)}update(e,t,n,r,i,a){this.hour=(this.hour+e*n*24/(this.dayLengthMin*60))%24;let o=(this.hour-6.3)/12.6*Math.PI;this.sunDir.set(Math.cos(o),Math.sin(o)*.92,Math.max(0,Math.sin(o))*.45+.05).normalize();let s=this.sky.material.uniforms;s.sunPosition.value.copy(this.sunDir),s.turbidity.value=4+a*10,s.rayleigh.value=1.6+a*1.5,this.night=1-nf(-.12,.1,this.sunDir.y),tg.uNight.value=nf(.35,.9,this.night);let c=1-this.night,l=nf(.35,.02,this.sunDir.y)*c;this.sun.color.setRGB(1,.93-l*.3,.82-l*.5),this.sun.intensity=3.4*nf(-.02,.15,this.sunDir.y)*(1-a*.65);let u=this.sunDir.clone().multiplyScalar(-1);if(this.moon.position.copy(t).addScaledVector(u,28e3),this.moon.visible=u.y>-.05,this.sunDir.y<0?(this.sun.position.copy(t).addScaledVector(u,400),this.sun.color.setRGB(.55,.65,.95),this.sun.intensity=.25*nf(0,.3,u.y)*(1-a*.6)):this.sun.position.copy(t).addScaledVector(this.sunDir,400),this.sun.target.position.copy(t),this.hemi.intensity=((.1+.24*c)*(1-a*.25)+.05+a*.12*c)*this.cabinBoost,this.hemi.color.setRGB(.55+.35*c,.65+.28*c,1),this.hemi.groundColor.setRGB(.25+.2*c,.22+.15*c,.18+.1*c),sg&&(this.hemi.intensity+=.12*this.night*this.cabinBoost,this.hemi.color.lerp(new U(.85,.72,.6),this.night*.8),this.hemi.groundColor.lerp(new U(.55,.42,.3),this.night*.8)),this.stars.material.opacity=ef(this.night*1.3-.3-a,0,1)*(sg?.3:1),this.stars.position.copy(t),this.horizon.setRGB(.72,.82,.92).lerp(new U(1,.62,.38),l*.8).lerp(new U(.03,.05,.09),this.night).lerp(new U(.55,.58,.62).multiplyScalar(c*.9+.1),a*.7),sg&&this.horizon.lerp(new U(.16,.11,.09),this.night*(1-a*.3)),this.zenith.setRGB(.25,.45,.8).lerp(new U(.01,.02,.05),this.night).lerp(new U(.4,.42,.46).multiplyScalar(c+.1),a*.7),this.cloudUniforms.uSun.value.copy(this.sunDir),this.cloudUniforms.uCover.value=.4+a*.5,this.cloudUniforms.uColor.value.copy(this.horizon).lerp(new U(1,1,1),c*.55*(1-a*.5)),this.clouds.position.x=t.x,this.clouds.position.z=t.z,this.sky.position.copy(t),r&&Math.abs(this.hour-this.lastEnvHour)>.25){var d;this.lastEnvHour=this.hour,this.envSky.material.uniforms.sunPosition.value.copy(this.sunDir),this.envSky.material.uniforms.turbidity.value=s.turbidity.value,(d=this.envRT)==null||d.dispose(),this.envRT=this.pmrem.fromScene(this.envScene,0,.1,2e3),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.04+.06*c}else if(!r&&this.scene.environment){var f;this.scene.environment=null,(f=this.envRT)==null||f.dispose(),this.envRT=null,this.lastEnvHour=-99}}forceEnvRefresh(){this.lastEnvHour=-99}};function lg(e=32){let t=Math.ceil((vf.maxX-vf.minX)/e),n=Math.ceil((vf.maxZ-vf.minZ)/e),r=new Uint8Array(t*n*4);for(let i=0;i<n;i++)for(let n=0;n<t;n++){let a=vf.minX+(n+.5)*e,o=vf.minZ+(i+.5)*e,s=gm(a,o),c=(i*t+n)*4;r[c]=Math.max(0,Math.min(255,(s+20)/40*255)),r[c+1]=_m(a,o)===2?255:0,r[c+2]=0,r[c+3]=255}let i=new di(r,t,n,N);return i.magFilter=h,i.minFilter=h,i.wrapS=i.wrapT=u,i.needsUpdate=!0,i}var ug=class{constructor(e,t=220){X(this,`mesh`,void 0),X(this,`uniforms`,void 0);let n=new So(16e3,16e3,t,t);n.rotateX(-Math.PI/2);let r=n.getAttribute(`position`);for(let e=0;e<r.count;e++){let t=r.getX(e)/8e3,n=r.getZ(e)/8e3,i=e=>Math.sign(e)*Math.abs(e)**2.4*8e3;r.setX(e,i(t)),r.setZ(e,i(n))}this.uniforms=Ao.merge([Y.fog,{uDepth:{value:e},uBounds:{value:new an(vf.minX,vf.minZ,vf.maxX-vf.minX,vf.maxZ-vf.minZ)},uSunDir:{value:new V(0,1,0)},uSunColor:{value:new U(1,1,1)},uHorizon:{value:new U},uZenith:{value:new U},uWave:{value:1},uNightW:{value:0}}]),this.uniforms.uTime=tg.uTime;let i=new No({uniforms:this.uniforms,transparent:!0,fog:!0,vertexShader:`
        #include <common>
        #include <fog_pars_vertex>
        uniform float uTime; uniform sampler2D uDepth; uniform vec4 uBounds; uniform float uWave;
        varying vec3 vW; varying vec3 vN; varying float vDepth; varying float vOcean; varying float vCrest;
        vec3 gerstner(vec2 p, vec2 dir, float steep, float wl, float speed, inout vec3 tan, inout vec3 bin, float amp){
          float k = 6.28318 / wl; float c = sqrt(9.8 / k) * speed; vec2 d = normalize(dir);
          float f = k * (dot(d, p) - c * uTime); float a = steep / k * amp;
          tan += vec3(-d.x*d.x*(steep*amp*sin(f)), d.x*(steep*amp*cos(f)), -d.x*d.y*(steep*amp*sin(f)));
          bin += vec3(-d.x*d.y*(steep*amp*sin(f)), d.y*(steep*amp*cos(f)), -d.y*d.y*(steep*amp*sin(f)));
          return vec3(d.x*(a*cos(f)), a*sin(f), d.y*(a*cos(f)));
        }
        void main(){
          vec3 wp = (modelMatrix * vec4(position, 1.0)).xyz;
          vec2 duv = (wp.xz - uBounds.xy) / uBounds.zw;
          vec4 dt = texture2D(uDepth, duv);
          float ground = dt.r * 40.0 - 20.0;
          vDepth = -ground; vOcean = dt.g;
          float shallow = smoothstep(0.2, 7.0, vDepth);
          float amp = uWave * mix(0.08, 1.0, vOcean) * mix(0.25, 1.0, shallow);
          vec3 tan = vec3(1,0,0), bin = vec3(0,0,1);
          vec3 off = vec3(0.0);
          off += gerstner(wp.xz, vec2(1.0, 0.25), 0.22, 60.0, 1.0, tan, bin, amp);
          off += gerstner(wp.xz, vec2(0.9, -0.4), 0.18, 31.0, 1.0, tan, bin, amp);
          off += gerstner(wp.xz, vec2(0.6, 0.8), 0.14, 17.0, 1.0, tan, bin, amp);
          off += gerstner(wp.xz, vec2(-0.3, 1.0), 0.10, 7.5, 1.0, tan, bin, amp*0.7);
          float fade = 1.0 - smoothstep(1500.0, 4000.0, length(wp.xz - cameraPosition.xz));
          wp += off * fade;
          vCrest = off.y;
          vN = normalize(cross(bin, tan));
          vW = wp;
          vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <fog_pars_fragment>
        uniform float uTime; uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uHorizon; uniform vec3 uZenith; uniform float uNightW;
        varying vec3 vW; varying vec3 vN; varying float vDepth; varying float vOcean; varying float vCrest;
        float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float nn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x), mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x), f.y); }
        void main(){
          vec3 V = normalize(cameraPosition - vW);
          vec2 q = vW.xz * 0.35 + uTime * vec2(0.3, 0.12);
          vec3 ripple = vec3(nn(q) - 0.5, 0.0, nn(q.yx * 1.3 + 7.0) - 0.5) * 0.18;
          vec3 N = normalize(vN + ripple);
          float fres = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
          vec3 R = reflect(-V, N);
          vec3 sky = mix(uHorizon, uZenith, clamp(R.y * 1.6, 0.0, 1.0));
          vec3 deep = mix(vec3(0.01, 0.07, 0.12), vec3(0.03, 0.12, 0.13), 1.0 - vOcean);
          vec3 shallowC = mix(vec3(0.10, 0.42, 0.42), vec3(0.18, 0.30, 0.22), 1.0 - vOcean);
          vec3 water = mix(shallowC, deep, smoothstep(0.5, 14.0, vDepth));
          water *= (1.0 - uNightW * 0.85);
          float spec = pow(max(dot(R, uSunDir), 0.0), 220.0) * 6.0 * step(0.0, uSunDir.y);
          vec3 col = mix(water, sky, fres) + uSunColor * spec;
          // espuma: rebentação junto à costa e cristas
          float shore = vOcean * (1.0 - smoothstep(0.0, 2.4, vDepth));
          float bands = smoothstep(0.55, 0.95, sin(vDepth * 3.2 - uTime * 1.6 + nn(vW.xz * 0.05) * 6.0) * 0.5 + 0.5);
          float foamN = nn(vW.xz * 0.6 + uTime * 0.4) * nn(vW.xz * 0.17 - uTime * 0.1);
          float foam = clamp(shore * (0.45 + bands) * (0.6 + foamN), 0.0, 1.0) + smoothstep(0.75, 1.3, vCrest) * foamN * vOcean;
          col = mix(col, vec3(0.92, 0.95, 0.96) * (1.0 - uNightW * 0.8), clamp(foam, 0.0, 0.9));
          float alpha = mix(0.55, 0.97, smoothstep(0.0, 2.5, vDepth));
          alpha = max(alpha, foam);
          alpha *= smoothstep(-0.6, 0.15, vDepth);
          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`});this.mesh=new G(n,i),this.mesh.name=`oceano`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}update(e,t,n,r,i,a,o){this.mesh.position.set(Math.round(e.x/40)*40,0,Math.round(e.z/40)*40),this.uniforms.uSunDir.value.copy(t),this.uniforms.uSunColor.value.copy(n),this.uniforms.uHorizon.value.copy(r),this.uniforms.uZenith.value.copy(i),this.uniforms.uNightW.value=a,this.uniforms.uWave.value=o}},dg=class{constructor(e=6e3){X(this,`mesh`,void 0),X(this,`intensity`,0),X(this,`target`,0),X(this,`pos`,void 0),X(this,`count`,void 0),this.count=e,this.pos=new Float32Array(e*6);for(let t=0;t<e;t++)this.respawn(t,0,0,0,!0);let t=new zr;t.setAttribute(`position`,new Tr(this.pos,3)),this.mesh=new zi(t,new Di({color:0xaab4c0,transparent:!0,opacity:0,depthWrite:!1})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}respawn(e,t,n,r,i=!1){let a=t+(Math.random()-.5)*60,o=r+(Math.random()-.5)*60,s=n+(i?Math.random()*40-5:30+Math.random()*10),c=this.pos;c[e*6]=a,c[e*6+1]=s,c[e*6+2]=o,c[e*6+3]=a+.05,c[e*6+4]=s-.7,c[e*6+5]=o+.1}setCount(e){this.mesh.geometry.setDrawRange(0,Math.floor(this.count*e)*2)}update(e,t){this.intensity+=(this.target-this.intensity)*Math.min(1,e*.3),tg.uWet.value+=(+(this.intensity>.15)*this.intensity-tg.uWet.value)*Math.min(1,e*.08);let n=this.intensity>.02;if(this.mesh.visible=n,!n)return;this.mesh.material.opacity=.5*this.intensity;let r=this.pos,i=22*e;for(let n=0;n<this.count;n++)r[n*6+1]-=i,r[n*6+4]-=i,r[n*6]+=e*1.5,r[n*6+3]+=e*1.5,(r[n*6+1]<t.y-8||Math.abs(r[n*6]-t.x)>32||Math.abs(r[n*6+2]-t.z)>32)&&this.respawn(n,t.x,t.y,t.z);this.mesh.geometry.getAttribute(`position`).needsUpdate=!0}},fg={baixo:{id:`baixo`,label:`Baixo`,pixelRatio:.75,shadows:!1,shadowMap:512,shadowRange:40,sectorRadius:700,farClip:6e3,terrainLodBias:1,treeDensity:.25,detail:!1,envMap:!1,oceanSegments:110,rainFrac:.25,traffic:8,pedestrians:10,streetLights:0,bloom:!1},equilibrado:{id:`equilibrado`,label:`Equilibrado`,pixelRatio:1,shadows:!0,shadowMap:1024,shadowRange:85,sectorRadius:1100,farClip:9e3,terrainLodBias:0,treeDensity:.5,detail:!0,envMap:!0,oceanSegments:180,rainFrac:.5,traffic:14,pedestrians:18,streetLights:4,bloom:!1},alto:{id:`alto`,label:`Alto`,pixelRatio:1.5,shadows:!0,shadowMap:2048,shadowRange:150,sectorRadius:1600,farClip:14e3,terrainLodBias:0,treeDensity:.8,detail:!0,envMap:!0,oceanSegments:240,rainFrac:.8,traffic:22,pedestrians:28,streetLights:8,bloom:!0},ultra:{id:`ultra`,label:`Ultra`,pixelRatio:2,shadows:!0,shadowMap:4096,shadowRange:240,sectorRadius:2300,farClip:2e4,terrainLodBias:0,treeDensity:1,detail:!0,envMap:!0,oceanSegments:300,rainFrac:1,traffic:30,pedestrians:40,streetLights:12,bloom:!0}},pg=[`baixo`,`equilibrado`,`alto`,`ultra`];function mg(e,t){return e?t!==void 0&&t<=3?`baixo`:`equilibrado`:t!==void 0&&t<=4?`alto`:`ultra`}var hg=[`seguimento`,`primeira`],gg=[`seguimento`,`exterior`,`capo`,`interior`],_g={seguimento:`Seguimento`,exterior:`Exterior`,primeira:`Primeira pessoa`,capo:`Capô`,interior:`Interior`},vg=class{constructor(e){X(this,`cam`,void 0),X(this,`mode`,`seguimento`),X(this,`yaw`,0),X(this,`pitch`,.18),X(this,`dist`,6),X(this,`lookRel`,0),X(this,`trans`,1),X(this,`from`,new V),X(this,`fromQ`,new zt),X(this,`idle`,0),X(this,`headY`,0),X(this,`lastPos`,new V),X(this,`tmp`,new V),X(this,`tmp2`,new V),this.cam=e}setMode(e){e!==this.mode&&(this.from.copy(this.cam.position),this.fromQ.copy(this.cam.quaternion),this.trans=0,this.mode=e,(e===`primeira`||e===`interior`||e===`capo`)&&(this.pitch=.02,this.lookRel=0))}cycle(e){let t=e?gg:hg,n=t.indexOf(this.mode);this.setMode(t[(n+1)%t.length])}ensureValid(e){let t=e?gg:hg;t.includes(this.mode)||this.setMode(t[0])}update(e,t,n,r,i,a){let o=this.mode===`primeira`||this.mode===`interior`||this.mode===`capo`;this.yaw-=n.dx,this.pitch=ef(this.pitch+n.dy,o?-1.2:-.35,o?1.2:1.25),n.dx!==0||n.dy!==0?this.idle=0:this.idle+=e,this.dist=ef(this.dist+r*.8,2.5,18);let s=this.cam,c=this.tmp,l=this.tmp2;if(t.inVehicle&&(this.mode===`interior`||this.mode===`capo`)&&t.local&&t.anchors){t.local(this.mode===`interior`?t.anchors.driverHead:t.anchors.hood,c),this.trans>=1&&Math.abs(c.y-this.headY)<.6?this.headY+=(c.y-this.headY)*(1-Math.exp(-14*e)):this.headY=c.y,c.y=this.headY,this.lookRel=ef(this.lookRel-n.dx,-2.4,2.4),this.idle>1.2&&(this.lookRel*=Math.exp(-3*e),this.pitch+=(.04-this.pitch)*(1-Math.exp(-3*e)));let r=t.yaw+this.lookRel;this.yaw=r,l.set(c.x+Math.sin(r)*10,c.y-Math.sin(this.pitch)*10,c.z+Math.cos(r)*10),s.near=.05}else if(this.mode===`primeira`&&!t.inVehicle)c.set(t.pos.x,t.pos.y+1.62,t.pos.z),l.set(c.x+Math.sin(this.yaw)*Math.cos(this.pitch)*10,c.y-Math.sin(this.pitch)*10,c.z+Math.cos(this.yaw)*Math.cos(this.pitch)*10),s.near=.08;else{s.near=.2;let n=this.mode===`exterior`,r=t.inVehicle?Math.max(5.5,t.length*1.25+1.5)*(n?2:1):this.dist,o=t.inVehicle?r+t.speed*(n?0:.05):r;t.inVehicle&&this.idle>(n?6:1.4)&&t.speed>1&&(this.yaw=af(this.yaw,t.yaw,n?.6:2.4,e));let u=new V(t.pos.x,t.pos.y+(t.inVehicle?t.height*.85+.5:1.55),t.pos.z),d=t.inVehicle&&!n?Math.max(this.pitch,.08):this.pitch,f=new V(-Math.sin(this.yaw)*Math.cos(d),Math.sin(d),-Math.cos(this.yaw)*Math.cos(d)),p=a.raycast(u.x,u.y,u.z,f.x,f.y,f.z,o+.5);for(let e=1;e<=8;e++){let t=e/8*o,n=u.x+f.x*t;if(u.y+f.y*t<i(n,u.z+f.z*t)+.4){p=Math.min(p,(e-1)/8*o/(o+.5));break}}let m=Math.max(t.inVehicle?1.2:.6,p*(o+.5)-.45);c.copy(u).addScaledVector(f,m);let h=i(c.x,c.z)+.35;c.y<h&&(c.y=h),l.copy(u)}if(this.trans<1){this.trans=Math.min(1,this.trans+e/.45);let t=this.trans*this.trans*(3-2*this.trans);s.position.copy(c),s.lookAt(l);let n=s.quaternion.clone();s.position.lerpVectors(this.from,c,t),s.quaternion.copy(this.fromQ).slerp(n,t)}else s.position.copy(c),s.lookAt(l);let u=t.inVehicle&&this.mode===`interior`?72:62;s.fov+=(u-s.fov)*Math.min(1,e*6),s.updateProjectionMatrix(),this.lastPos.copy(s.position)}};function yg(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new zr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=bg(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=bg(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function bg(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Tr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function xg(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,Sg(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>Sg(e,c,l));return h.setIndex(u),h}function Sg(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var Cg=[0xf3d2b3,0xeac09a,0xd9a47c,0xc68642,0xa0683f,9262372,7028514,0xffe0c4],wg=[2825486,4861984,1118481,9071162,0xbfa06a,0x9a9a9a,7024154];function Tg(e){let t=[0xe8e4dc,2831424,5923440,8265511,4872764,0xb9a585,1908514,7311280,1322e4,8015674,4873594,0xd9cfc0,0xf4f2ee,0x9a3b2e,3108714,0xd6a640],n=[2765894,4018544,1974050,5592922,9206626,3879720,2765894,5203080],r=[2040358,3811870,2964042,5133382,9075300,2763824,6048314],i=t=>t[Math.floor(e()*t.length)%t.length],a=e()<.5?0:1,o=e()<.6?`curtas`:`compridas`,s=o===`compridas`&&e()<.55?i(r):void 0,c=i(a?[`comprido`,`rabo`,`curto`,`comprido`]:[`curto`,`rapado`,`curto`,`curto`,`rapado`,`curto`,`careca`,`curto`]);return{skin:i(Cg),shirt:i(t),pants:i(n),hair:i(wg),shoes:i([2236962,3877402,0xf2f2f2,5921370,8014378]),height:(a?.9:.95)+e()*.13,build:a,hairStyle:c,sleeves:o,legs:s||e()<.82?`calcas`:`calcoes`,glasses:e()<.18,eyes:i([3875858,5913114,3108751,4877114,2236962]),jacket:s,belt:!s&&e()<.5,bag:e()<.22?i([3811870,1908514,9071178,5909034]):void 0}}var Eg=(e,t=0,n=0,r=0,i=1,a=1,o=1,s=0,c=0,l=0)=>{let u=new H().compose(new V(t,n,r),new zt().setFromEuler(new yn(s,c,l)),new V(i,a,o));return e.applyMatrix4(u)},Dg=(e,t=18)=>new xo(e.map(([e,t])=>new B(Math.max(5e-4,e),t)),t),Og=(e,t,n,r=12)=>{let i=[];for(let e=0;e<=4;e++){let r=e/4*Math.PI/2;i.push([Math.sin(r)*t,-n-Math.cos(r)*t*.9])}i.reverse();let a=(e+t)/2*1.06;i.push([a,-n*.55],[e,-n*.08]);for(let t=0;t<=4;t++){let n=t/4*Math.PI/2;i.push([Math.cos(n)*e,Math.sin(n)*e*.9])}return Dg(i,r)},kg=class{constructor(e){var t,n,r,i,a,o,s;X(this,`root`,new Ln),X(this,`hips`,new Ln),X(this,`torso`,new Ln),X(this,`head`,new Ln),X(this,`armL`,new Ln),X(this,`armR`,new Ln),X(this,`foreL`,new Ln),X(this,`foreR`,new Ln),X(this,`legL`,new Ln),X(this,`legR`,new Ln),X(this,`shinL`,new Ln),X(this,`shinR`,new Ln),X(this,`phase`,0),X(this,`mats`,[]),X(this,`geos`,[]),X(this,`blink`,0),X(this,`lids`,null),X(this,`idle`,0);let c=((t=e.build)==null?0:t)>.5,l=(n=e.hairStyle)==null?c?`comprido`:`curto`:n,u=((r=e.sleeves)==null?`curtas`:r)===`curtas`,d=e.legs===`calcoes`,f={skin:new Fo({color:e.skin,roughness:.55,sheen:.25,sheenColor:new U(0xffd8c0),sheenRoughness:.6}),shirt:new Fo({side:2,color:e.shirt,roughness:.85,sheen:.6,sheenRoughness:.75,sheenColor:new U(e.shirt).lerp(new U(0xffffff),.4)}),pants:new Fo({color:e.pants,roughness:.9,sheen:.5,sheenRoughness:.8,sheenColor:new U(e.pants).lerp(new U(0xffffff),.3)}),hair:new Fo({color:e.hair,roughness:.5,sheen:1,sheenRoughness:.35,sheenColor:new U(e.hair).lerp(new U(0xffffff),.35)}),shoes:new J({color:e.shoes,roughness:.45}),sole:new J({color:0xe8e4dc,roughness:.8}),eyeW:new J({color:0xf4f1ea,roughness:.2}),iris:new J({color:(i=e.eyes)==null?3875858:i,roughness:.1}),lips:new J({color:new U(e.skin).lerp(new U(0x9a3b3b),.45),roughness:.4}),dark:new J({color:1381653,roughness:.3,metalness:.4}),jacket:new Fo({side:2,color:(a=e.jacket)==null?2236962:a,roughness:.75,sheen:.4,sheenRoughness:.7,sheenColor:new U((o=e.jacket)==null?2236962:o).lerp(new U(0xffffff),.25)}),leather:new J({color:(s=e.bag)==null?2759956:s,roughness:.55}),buckle:new J({color:0xb8b0a0,roughness:.3,metalness:.9})};this.mats.push(...Object.values(f));let p=new Map,m=(e,t,n)=>{let r=p.get(e);r||p.set(e,r=new Map);let i=r.get(t);i||r.set(t,i=[]),i.push(n)};this.root.add(this.hips),this.hips.position.y=.95,this.hips.add(this.torso,this.legL,this.legR);let h=c?1.12:1;m(this.hips,`pants`,Eg(new Co(1,22,14),0,-.01,0,.165*h,.12,.115));for(let e of[-1,1])m(this.hips,`pants`,Eg(new Co(1,16,12),e*.062*h,-.04,-.03,.08*h,.09,.058+(c?.008:0)));let g=c?[[0,-.04],[.15,-.02],[.142,.08],[.128,.17],[.14,.27],[.165,.36],[.168,.42],[.175,.5],[.15,.56],[.075,.62],[0,.63]]:[[0,-.04],[.15,-.02],[.152,.08],[.15,.18],[.165,.3],[.185,.4],[.2,.48],[.19,.54],[.16,.585],[.08,.625],[0,.635]],_=Eg(Dg(g,24),0,0,0,1,1,.64);if(m(this.torso,`shirt`,_),m(this.torso,`shirt`,Eg(new wo(.062,.014,6,18),0,.615,.005,1,1,1,Math.PI/2+.2)),e.jacket!==void 0){let e=g.map(([e,t])=>[e===0?0:e+.014,t]);e[0]=[0,-.13],e[1]=[.168,-.12],m(this.torso,`jacket`,Eg(Dg(e,24),0,0,0,1,1,.66));let t=e=>{for(let t=1;t<g.length;t++)if(e<=g[t][1])return(g[t-1][0]+(g[t][0]-g[t-1][0])*(e-g[t-1][1])/(g[t][1]-g[t-1][1]))*.66+.012;return .08};for(let[e,n]of[[-.1,.2],[.2,.42],[.42,.56]]){let r=(e+n)/2,i=t(r);m(this.torso,`shirt`,Eg(new K(.07-(r>.4?.02:0),n-e,.01),0,r,i))}for(let e of[-1,1])m(this.torso,`jacket`,Eg(new K(.035,.16,.012),e*.05,.5,t(.5)+.004,1,1,1,.12,0,e*.35))}else e.belt&&!d&&(m(this.torso,`leather`,Eg(new wo(.152,.012,6,28),0,-.005,0,1,1,.64,Math.PI/2)),m(this.torso,`buckle`,Eg(new K(.03,.022,.008),0,-.005,.1)));e.bag!==void 0&&(m(this.torso,`leather`,Eg(new K(.03,.72,.006),0,.3,.128,1,1,1,0,0,.62)),m(this.torso,`leather`,Eg(new K(.03,.72,.006),0,.3,-.128,1,1,1,0,0,.62)),m(this.torso,`leather`,Eg(new K(.22,.17,.07),-.2,-.02,.02,1,1,1,0,0,.05)),m(this.torso,`buckle`,Eg(new K(.03,.02,.004),-.2,.03,.057))),m(this.torso,`skin`,Eg(new q(.048,.056,.13,12),0,.66,0)),this.torso.add(this.head),this.head.position.y=.72;let v=this.head;m(v,`skin`,Eg(Dg([[0,-.118],[.05,-.112],[.078,-.085],[.09,-.04],[.098,.01],[.1,.05],[.092,.09],[.07,.118],[.035,.132],[0,.135]],22),0,.02,0,c?.95:1,1,1.08));for(let e of[-1,1])m(v,`skin`,Eg(new Co(1,10,8),e*.098,.025,-.005,.014,.032,.022,0,e*.3));m(v,`skin`,Eg(new ea(.013,.042,10),0,.018,.106,1,1,1.1,.4)),m(v,`skin`,Eg(new Co(.0115,10,8),0,0,.112,1.3,.8,1));for(let e of[-1,1])m(v,`eyeW`,Eg(new Co(.0155,12,10),e*.036,.04,.088)),m(v,`iris`,Eg(new Co(.0085,10,8),e*.036,.04,.1015,1,1,.5)),m(v,`hair`,Eg(new Qi(.004,.026,2,6),e*.037,.064,.098,1,1,1,0,0,Math.PI/2+e*.12));let y=yg([-1,1].map(e=>Eg(new Co(.0165,12,8,0,Math.PI*2,0,Math.PI/2),e*.036,.04,.088)));if(this.lids=new G(y,f.skin),this.lids.scale.y=.05,this.lids.position.y=0,v.add(this.lids),this.geos.push(y),m(v,`lips`,Eg(new Qi(.006,.03,3,8),0,-.032,.098,1,1,.8,0,0,Math.PI/2)),m(v,`lips`,Eg(new Qi(.0055,.026,3,8),0,-.042,.095,1,1,.8,0,0,Math.PI/2)),e.glasses){for(let e of[-1,1])m(v,`dark`,Eg(new wo(.02,.0025,5,16),e*.036,.04,.112));m(v,`dark`,Eg(new q(.002,.002,.03,4),0,.045,.114,1,1,1,0,0,Math.PI/2));for(let e of[-1,1])m(v,`dark`,Eg(new q(.002,.002,.11,4),e*.094,.045,.06,1,1,1,Math.PI/2))}let b=[[0,-.118],[.05,-.112],[.078,-.085],[.09,-.04],[.098,.01],[.1,.05],[.092,.09],[.07,.118],[.035,.132],[0,.135]],x=e=>{if(e<=b[0][1])return 0;for(let t=1;t<b.length;t++)if(e<=b[t][1]){let[n,r]=b[t-1],[i,a]=b[t];return n+(i-n)*(e-r)/(a-r)}return 0},S=(e,t,n,r,i=1.6)=>{let a=e=>{let i=Math.cos(e),a=Math.max(0,i),o=Math.max(0,-i),s=1-Math.abs(i);return(t*a*a+n*o*o+r*s)/(a*a+o*o+s)},o=c?.95:1,s=b[b.length-1][1],l=[],u=[];for(let t=0;t<=64;t++){let n=t/64*Math.PI*2,r=Math.sin(n),c=Math.cos(n),u=a(n),d=x(u)*.995;l.push(r*d*o,u-.004+.02,c*d*1.08);for(let t=0;t<=22;t++){let n=t/22,a=u+(s-u)*(1-(1-n)*(1-n)),d=e*(.35+.65*n**.6)*(1+(i-1)*n*n),f=t===22?0:x(Math.min(a,s-1e-4))*(1+d);l.push(r*f*o,a+.02+d*.06*n+(t===22?x(s-.012)*d*.5:0),c*f*1.08)}}for(let e=0;e<64;e++)for(let t=0;t<23;t++){let n=e*24+t,r=(e+1)*24+t;u.push(n,r,n+1,r,r+1,n+1)}let d=new zr;d.setAttribute(`position`,new W(l,3)),d.setIndex(u);let f=xg(d);return d.dispose(),f.computeVertexNormals(),f};if(l===`curto`)m(v,`hair`,S(.09,.085,-.01,.045,1.5));else if(l===`rapado`)m(v,`hair`,S(.03,.1,-.01,.05));else if(l===`comprido`){m(v,`hair`,S(.09,.095,-.12,-.04)),m(v,`hair`,Eg(Dg([[0,-.17],[.07,-.16],[.1,-.08],[.105,0],[.1,.06],[0,.07]],18),0,0,-.035,1.08,1,.75));for(let e of[-1,1])m(v,`hair`,Eg(new Qi(.022,.12,3,8),e*.085,-.04,.01,1,1,.8))}else l===`rabo`&&(m(v,`hair`,S(.07,.1,-.02,.04)),m(v,`hair`,Eg(new Qi(.028,.16,4,10),0,-.02,-.125,1,1,1,.35)));let C=c?.185:.215;for(let[t,n,r]of[[this.armL,this.foreL,1],[this.armR,this.foreR,-1]]){t.position.set(r*C,.52,0),this.torso.add(t);let i=e.jacket===void 0?`shirt`:`jacket`;m(t,i,Eg(new Co(1,14,10),0,0,0,e.jacket===void 0?.062:.07,.066,.066)),u&&e.jacket===void 0?(m(t,`shirt`,Eg(new q(.06,.056,.17,14,1,!0),0,-.075,0)),m(t,`skin`,Eg(Og(.046,.04,.27),0,-.02,0))):m(t,i,Og(e.jacket===void 0?.058:.064,.05,.29)),n.position.y=-.3,t.add(n);let a=!u||e.jacket!==void 0;m(n,a?i:`skin`,Og(a?.046:.042,a?.037:.032,.22)),a&&m(n,`skin`,Eg(new q(.031,.033,.03,10),0,-.235,0)),m(n,`skin`,Eg(new Co(1,12,10),0,-.27,.004,.022,.045,.045*.95));for(let e=0;e<4;e++)m(n,`skin`,Eg(new Qi(.0085,.045-Math.abs(e-1.5)*.006,3,6),.002,-.33,-.028+e*.0185,1,1,1,.12));m(n,`skin`,Eg(new Qi(.01,.03,3,6),-r*.012,-.28200000000000003,.04,1,1,1,.7,0,-r*.35))}for(let[e,t,n]of[[this.legL,this.shinL,1],[this.legR,this.shinR,-1]])e.position.set(n*.095*h,-.05,0),d?(m(e,`pants`,Og(.085,.07,.25)),m(e,`skin`,Eg(Og(.066,.056,.2),0,-.22,0))):m(e,`pants`,Og(.085,.058,.44)),t.position.y=-.44,e.add(t),m(t,d?`skin`:`pants`,Og(.056,.04,.38)),m(t,d?`skin`:`pants`,Eg(new Co(1,12,8),0,-.13,-.008,.046,.09,.04)),m(t,`shoes`,Eg(Dg([[0,-.05],[.035,-.05],[.045,-.035],[.047,-.01],[.04,.012],[.025,.025],[0,.028]],14),0,-.415,.045,1.05,1,2.6)),m(t,`sole`,Eg(new q(1,1,1,14),0,-.462,.045,.05,.016,.125));for(let[e,t]of p)for(let[n,r]of t){let t=yg(r.map(e=>{let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&t.deleteAttribute(e);return t}));for(let e of r)e.dispose();let i=new G(t,f[n]);i.castShadow=n!==`iris`&&n!==`eyeW`&&n!==`lips`,e.add(i),this.geos.push(t)}this.root.scale.setScalar(e.height)}animate(e,t,n,r=!1){if(this.blink-=e,this.lids&&(this.blink<-.12&&(this.blink=2+Math.random()*4),this.lids.scale.y=this.blink<0?1:.05),r){this.legL.rotation.x=this.legR.rotation.x=-1.45,this.shinL.rotation.x=this.shinR.rotation.x=1.4,this.armL.rotation.x=this.armR.rotation.x=-.9,this.foreL.rotation.x=this.foreR.rotation.x=-.4,this.hips.position.y=.55,this.torso.rotation.x=-.05;return}this.hips.position.y=.95;let i=Math.min(1,t/5.5),a=t<.1?0:1.6+t*.9;this.phase+=e*a*Math.PI;let o=Math.sin(this.phase),s=Math.min(1,t/1.6)*(.55+i*.35);n?(this.legL.rotation.x=-.6,this.legR.rotation.x=.3,this.shinL.rotation.x=.9,this.shinR.rotation.x=.4,this.armL.rotation.x=-1.2,this.armR.rotation.x=-1):(this.legL.rotation.x=o*s,this.legR.rotation.x=-o*s,this.shinL.rotation.x=Math.max(0,-Math.cos(this.phase))*s*1.3+.05,this.shinR.rotation.x=Math.max(0,Math.cos(this.phase))*s*1.3+.05,this.armL.rotation.x=-o*s*.9,this.armR.rotation.x=o*s*.9,this.foreL.rotation.x=-.25-i*.9,this.foreR.rotation.x=-.25-i*.9,this.hips.position.y=.95+Math.abs(Math.cos(this.phase))*.04*s,this.hips.rotation.y=o*.08*s,this.torso.rotation.y=-o*.12*s,this.head.rotation.y=o*.05*s),t<.1&&!n&&(this.idle=(this.idle+e)%1e3,this.torso.scale.set(1,1+Math.sin(this.idle*1.6)*.008,1)),this.torso.rotation.x=i*.18;let c=1-Math.min(1,t/1.2);if(this.armL.rotation.z=.1+.06*c,this.armR.rotation.z=-.1-.06*c,t<.1&&!n){let e=Math.sin(this.idle*.5);this.armL.rotation.x=.04+e*.03,this.armR.rotation.x=.04-e*.03,this.foreL.rotation.x=-.32,this.foreR.rotation.x=-.28,this.hips.rotation.z=e*.025,this.torso.rotation.z=-e*.02,this.legL.rotation.x=0,this.legR.rotation.x=0,this.legL.rotation.z=.035,this.legR.rotation.z=-.035}else this.hips.rotation.z=0,this.torso.rotation.z=0,this.legL.rotation.z=0,this.legR.rotation.z=0}dispose(){for(let e of this.mats)e.dispose();for(let e of this.geos)e.dispose()}},Ag=class{constructor(e){X(this,`model`,void 0),X(this,`pos`,new V),X(this,`vel`,new V),X(this,`yaw`,0),X(this,`grounded`,!0),X(this,`speed`,0),X(this,`radius`,.35),X(this,`height`,1.8),X(this,`visible`,!0),this.model=new kg(e)}step(e,t,n,r,i,a,o,s,c=!0){let l=Math.sin(r),u=Math.cos(r),d=-u,f=l,p=l*n+d*t,m=u*n+f*t,h=Math.hypot(p,m);h>1&&(p/=h,m/=h);let g=i?6:1.9,_=p*g,v=m*g,y=this.grounded?12:2.5;this.vel.x+=(_-this.vel.x)*Math.min(1,y*e),this.vel.z+=(v-this.vel.z)*Math.min(1,y*e),h>.05&&(this.yaw=af(this.yaw,Math.atan2(p,m),12,e)),a&&this.grounded&&(this.vel.y=5.2,this.grounded=!1),this.vel.y-=18*e;let b=this.pos.x+this.vel.x*e,x=this.pos.z+this.vel.z*e,S=o(b,x,this.pos.y);c&&S<-.7?(this.vel.x=0,this.vel.z=0):S-this.pos.y>.6&&this.grounded?(this.vel.x*=.2,this.vel.z*=.2):(this.pos.x=b,this.pos.z=x);let C={x:this.pos.x,z:this.pos.z};s.resolveCircle(C,this.radius,this.pos.y,this.height),this.pos.x=C.x,this.pos.z=C.z,this.pos.y+=this.vel.y*e;let w=o(this.pos.x,this.pos.z,this.pos.y);this.pos.y<=w+.02?(this.pos.y=this.grounded?Rt.damp(this.pos.y,w,20,e):w,this.pos.y<w&&(this.pos.y=w),this.vel.y=0,this.grounded=!0):this.pos.y-w>.35?this.grounded=!1:(this.pos.y=Rt.damp(this.pos.y,w,20,e),this.grounded=!0,this.vel.y=Math.min(this.vel.y,0)),this.speed=Math.hypot(this.vel.x,this.vel.z)}sync(e){this.model.root.position.copy(this.pos),this.model.root.rotation.y=this.yaw,this.model.root.visible=this.visible,this.model.animate(e,this.speed,!this.grounded)}},jg=new V;function Mg(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;jg.copy(t),jg[r]=0,jg.normalize();let l=.5*o/(o+s),u=1-jg.angleTo(e)/c;return Math.sign(jg[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Ng=class e extends K{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new V,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Mg(m,c,`z`,`y`,i,n),f[a+1]=1-Mg(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Mg(m,c,`z`,`y`,i,n),f[a+1]=1-Mg(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Mg(m,c,`x`,`z`,i,e),f[a+1]=Mg(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Mg(m,c,`x`,`z`,i,e),f[a+1]=1-Mg(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Mg(m,c,`x`,`y`,i,e),f[a+1]=1-Mg(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Mg(m,c,`x`,`y`,i,e),f[a+1]=1-Mg(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Pg={tire:new J({color:1842206,roughness:.82}),rim:rg(new J({color:0xbfc4c9,roughness:.25,metalness:.9}),3),glass:rg(new Fo({color:3818571,roughness:.03,metalness:0,transparent:!0,opacity:.5,side:2,depthWrite:!1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,specularIntensity:1}),3.5),trim:new J({color:1382169,roughness:.6}),chrome:rg(new J({color:0xdddddd,roughness:.15,metalness:1}),3),interior:new J({color:2763566,roughness:.85}),seat:new Fo({color:3025704,roughness:.62,sheen:.6,sheenRoughness:.5,sheenColor:new U(6971994)}),seatIn:new Fo({color:5591114,roughness:.95,sheen:1,sheenRoughness:.8,sheenColor:new U(9077368)}),carpet:new J({color:1907999,roughness:1}),pillarIn:new J({color:3882047,roughness:.8}),headliner:new J({color:0xb9b4ab,roughness:.95,side:2}),tub:new J({color:2500394,roughness:.9,side:2}),wheelGrip:new J({color:1118481,roughness:.55}),plate:new J({color:0xf5f5f0,roughness:.5}),liner:new J({color:1118740,roughness:.95,side:2}),brake:new J({color:3816511,roughness:.45,metalness:.7,side:2}),caliper:new J({color:9116186,roughness:.4,metalness:.3}),mirror:rg(new J({color:0x9fb0bc,roughness:.05,metalness:1}),3),seam:new J({color:723981,roughness:.9})};function Fg(e){let t=Pg.glass,n=e?.14:.5,r=e?0x9aa3a8:3818571;t.opacity!==n&&(t.opacity=n,t.color.setHex(r))}var Ig=new Map;function Lg(e){return new J({color:e,emissive:e,emissiveIntensity:.05,roughness:.2})}function Rg(e,t,n=.06){let r=new Ma;r.moveTo(e[0][0],e[0][1]);for(let t=1;t<e.length;t++)r.lineTo(e[t][0],e[t][1]);r.closePath();let i=new _o(r,{depth:t-n*2,bevelEnabled:n>0,bevelThickness:n,bevelSize:n*.8,bevelSegments:3,curveSegments:4});return i.rotateY(-Math.PI/2),i.translate((t-n*2)/2,0,0),i.computeVertexNormals(),i}function zg(e){let t=document.createElement(`canvas`);t.width=256,t.height=56;let n=t.getContext(`2d`);n.fillStyle=`#f7f7f2`,n.fillRect(0,0,256,56),n.fillStyle=`#1f3fa0`,n.fillRect(0,0,30,56),n.fillStyle=`#f2c14e`,n.fillRect(222,0,34,56),n.fillStyle=`#111`,n.font=`bold 34px monospace`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,128,30);let r=new Ji(t);return r.colorSpace=Ke,r}function Bg(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[r,i]=e[n-1],[a,o]=e[n];return i+(o-i)*(t-r)/Math.max(1e-6,a-r)}return e[e.length-1][1]}function Vg(e,t,n,r,i,a){let o=e-(n-i),s=t+a-e;return o>0?r-i+Math.sqrt(Math.max(0,i*i-o*o)):s>0?r-a+Math.sqrt(Math.max(0,a*a-s*s)):r}function Hg(e,t,n){let r=Math.abs(e)-(t-n);return r>0?n-Math.sqrt(Math.max(0,n*n-r*r)):0}function Ug(e,t,n,r={}){var i,a,o,s,c;let l=(i=r.rings)==null?44:i,u=(a=r.segs)==null?28:a,d=2/((o=r.n)==null?6:o),f=(s=r.tumble)==null?.08:s,p=(c=r.tuck)==null?.06:c,m=[],h=[],g=(e,t)=>{let{hw:r,yb:i,yt:a}=n(e),o=(i+a)/2,s=Math.max(.001,(a-i)/2);for(let n=0;n<u;n++){let i=n/u*Math.PI*2,a=Math.cos(i),c=Math.sin(i),l=Math.sign(c)*Math.abs(c)**+d,m=Math.sign(a)*Math.abs(a)**+d*r;m*=1-f*Math.max(0,l)**2-p*Math.max(0,-l)**2,t.push(m,o+l*s,e)}};for(let n=0;n<=l;n++){let r=n/l;g(e+(t-e)*(.5-.5*Math.cos(Math.PI*r)),m)}for(let e=0;e<l;e++)for(let t=0;t<u;t++){let n=e*u+t,r=e*u+(t+1)%u,i=n+u,a=r+u;h.push(n,r,a,n,a,i)}if(r.hole){let{z0:e,z1:t,frac:i}=r.hole,a=[];for(let r=0;r<h.length;r+=3){let o=0,s=0,c=0;for(let e=0;e<3;e++)o+=m[h[r+e]*3],s+=m[h[r+e]*3+1],c+=m[h[r+e]*3+2];o/=3,s/=3,c/=3;let{hw:l,yb:u,yt:d}=n(c);c>e&&c<t&&s>d-(d-u)*.08&&Math.abs(o)<l*i||a.push(h[r],h[r+1],h[r+2])}h.length=0,h.push(...a)}for(let[n,r]of[[e,!0],[t,!1]]){let e=m.length/3,t=[];g(n,t);let i=0;for(let e=0;e<u;e++)i+=t[e*3+1];m.push(0,i/u,n),m.push(...t);for(let t=0;t<u;t++){let n=e+1+t,i=e+1+(t+1)%u;r?h.push(e,i,n):h.push(e,n,i)}}let _=new zr;return _.setAttribute(`position`,new W(m,3)),_.setIndex(h),_.computeVertexNormals(),_}function Wg(e,t){let n=e*.64,r=Math.min(t*.32,e*.16),i=[];i.push(new B(n,-t/2+.01)),i.push(new B(n+(e-n)*.35,-t/2));for(let n=0;n<=6;n++){let a=-Math.PI/2+n/6*Math.PI/2;i.push(new B(e-r+Math.cos(a)*r,-t/2+r+Math.sin(a)*r))}i.push(new B(e+.004,0));for(let n=0;n<=6;n++){let a=n/6*Math.PI/2;i.push(new B(e-r+Math.cos(a)*r,t/2-r+Math.sin(a)*r))}i.push(new B(n+(e-n)*.35,t/2)),i.push(new B(n,t/2-.01));let a=new xo(i,36);return a.rotateZ(Math.PI/2),a}function Gg(e,t,n){let r=e*.64,i=[],a=[];i.push(new wo(r*.97,r*.05,8,36).rotateY(Math.PI/2).translate(t*.42,0,0)),a.push(new q(r*.95,r*.95,t*.8,28,1,!0).rotateZ(Math.PI/2)),a.push(new q(r*.72,r*.72,.025,28).rotateZ(Math.PI/2).translate(t*.05,0,0)),i.push(new q(r*.2,r*.24,.06,16).rotateZ(Math.PI/2).translate(t*.4,0,0)),i.push(new Co(r*.12,10,6,0,Math.PI*2,0,Math.PI/2).rotateZ(-Math.PI/2).translate(t*.43,0,0));for(let e=0;e<n;e++){let a=e/n*Math.PI*2,o=new K(.035,r*.78,r*.16);o.translate(0,r*.55,0),o.rotateZ(0);let s=o.getAttribute(`position`);for(let e=0;e<s.count;e++){let n=s.getY(e);s.setX(e,s.getX(e)+t*.4-n/r*.05);let i=s.getZ(e);s.setZ(e,i*(1-.35*(n-r*.2)/r))}o.computeVertexNormals(),o.rotateX(a),i.push(o);let c=a+Math.PI/n;i.push(new q(.012,.012,.02,6).rotateZ(Math.PI/2).translate(t*.44,Math.cos(c)*r*.32,Math.sin(c)*r*.32))}return{rim:i,dark:a}}var Kg=class{addDriver(e,t,n){let r=new Ln,i=this.drv,a=(e,t=.8)=>{let n=`${e}:${t}`,r=Ig.get(n);return r||Ig.set(n,r=new J({color:e,roughness:t})),r},o=(e,t)=>{let n=new G(e,t);return r.add(n),n},s=i.eye-.22;o(new Ng(.4,.5,.22,2,.08).rotateX(-.12).translate(0,s-.2,i.z-.07),a(e)),o(new q(.045,.05,.1,10).translate(0,s+.05,i.z-.03),a(t,.6)),o(new Co(.1,16,12).scale(.92,1.1,1).translate(0,i.eye+.03,i.z),a(t,.6)),o(new Co(.106,16,10,0,Math.PI*2,0,Math.PI*.42).rotateX(-.35).scale(.95,1.1,1.04).translate(0,i.eye+.045,i.z-.02),a(n,.7));for(let n of[-1,1]){let r=new V(n*.2,s-.04,i.z-.05),c=new V(n*.14,i.whY+.06,i.whZ-.04),l=r.clone().lerp(c,.5).add(new V(n*.06,-.12,0));for(let[n,i,s]of[[r,l,.045],[l,c,.04]]){let r=i.clone().sub(n),c=o(new Qi(s,r.length(),3,8),a(s>.042?e:t,.7));c.position.copy(n).add(i).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new V(0,1,0),r.normalize())}}r.position.x=i.x,this.body.add(r),this.driver=r}constructor(e,t,n=`AA-00-FZ`){X(this,`def`,void 0),X(this,`root`,new Ln),X(this,`body`,new Ln),X(this,`wheels`,[]),X(this,`paint`,void 0),X(this,`head`,void 0),X(this,`tail`,void 0),X(this,`rev`,void 0),X(this,`indL`,void 0),X(this,`indR`,void 0),X(this,`door`,void 0),X(this,`doorHole`,null),X(this,`doorAngle`,0),X(this,`doorTarget`,0),X(this,`doorDeco`,null),X(this,`steeringWheel`,void 0),X(this,`dashCanvas`,null),X(this,`dashTex`,null),X(this,`hudMesh`,null),X(this,`hudAt`,new V),X(this,`dashT`,1),X(this,`dashAt`,new V),X(this,`dashMesh`,null),X(this,`spots`,[]),X(this,`drv`,{x:0,eye:1,seat:.5,z:0,whY:.8,whZ:.5}),X(this,`driver`,null),X(this,`anchors`,{driverHead:new V,hood:new V,doorOut:new V,exitSide:1}),X(this,`belt`,void 0),X(this,`rF`,.3),X(this,`rR`,.3),X(this,`boxy`,!1),X(this,`damage`,0),this.def=e;let r=e.length,i=e.width,a=e.height,o=e.wheelR*.55;this.paint=rg(new Fo({color:t,roughness:.32,metalness:.55,clearcoat:1,clearcoatRoughness:.08}),4),this.head=Lg(0xfff6e0),this.tail=Lg(0xd01010),this.rev=Lg(0xffffff),this.indL=Lg(0xffa000),this.indR=Lg(0xffa000);let s=e.profile,c=this.boxy=s===`van`||s===`bus`||s===`truck`||s===`camper`,l=this.belt=s===`coupe`?.74:s===`bus`?1.05:s===`truck`?1.45:s===`camper`?1.25:s===`van`?1.12:.92,u=s===`coupe`?1.45:s===`bus`?.15:s===`truck`?.45:s===`camper`?.7:s===`van`?.75:s===`wagon`?1.1:.85,d=(e,t,n=this.body,r=!0)=>{let i=new G(e,t);return i.castShadow=r,i.receiveShadow=!0,n.add(i),i},f=r/2,p=-r/2,m=c?s===`van`||s===`camper`?.32:.16:Math.min(.5,i*.27),h=c?s===`van`||s===`camper`?.24:.14:Math.min(.46,i*.25);this.rF=m,this.rR=h;let g=c?[[p,l],[f-.04,l],[f,l-.06]]:[[p-.02,l-.16],[p+.12,l-.02],[p+.35,l+.02],[f-u,l],[f-u*.45,l-.04],[f-.18,o+.5],[f,o+.34]],_=c?[[p,o+.16],[p+.1,o],[f-.12,o],[f,o+.26]]:[[p-.02,o+.24],[p+.22,o],[f-.3,o],[f,o+.2]],v=s===`truck`||s===`bus`?[e.wheelbase/2,-e.wheelbase/2,...s===`truck`?[-e.wheelbase/2-1.3]:[]]:[e.wheelbase/2,-e.wheelbase/2],y=e.wheelR*1.13,b=t=>{let n=-1/0;for(let r of v){let i=t-r;Math.abs(i)<y&&(n=Math.max(n,e.wheelR+Math.sqrt(y*y-i*i)))}return n},x=f-u-.04,S=s===`bus`?p+.25:s===`hatch`?p+.32:s===`wagon`?p+.3:s===`coupe`?p+.75:p+.2;if(s!==`truck`){let e=i/2*.84,t=o+.24,n=l-.01,r=new zr,a=[-e,t,S,e,t,S,e,t,x,-e,t,S,e,t,x,-e,t,x,e,t,S,e,n,S,e,n,x,e,t,S,e,n,x,e,t,x,-e,t,S,-e,n,x,-e,n,S,-e,t,S,-e,t,x,-e,n,x,-e,t,x,e,t,x,e,n,x,-e,t,x,e,n,x,-e,n,x,-e,t,S,e,n,S,e,t,S,-e,t,S,-e,n,S,e,n,S];r.setAttribute(`position`,new W(a,3)),r.computeVertexNormals(),d(r,Pg.tub,this.body,!1);for(let e of[-1,1])d(new Ng(i/2*.2,.06,x-S+.04,2,.02).translate(e*i/2*.91,l-.012,(x+S)/2),this.paint,this.body,!1)}let C=e=>Math.max(Bg(_,e),b(e));d(Ug(p,f,e=>({hw:Vg(e,p,f,i/2,m,h),yb:Math.min(C(e),Bg(g,e)-.12),yt:Bg(g,e)}),{n:c?10:5,tumble:c?.03:.1,tuck:c?.02:.08,rings:96,hole:s===`truck`?void 0:{z0:S,z1:x,frac:.86}}),this.paint);let w=c?f-u-(s===`bus`?.05:.35):f-u-(s===`coupe`?.95:.8),T=s===`hatch`?p+.35:s===`wagon`?p+.15:s===`coupe`?p+1.05:p+.05,E=s===`hatch`?p+.15:s===`wagon`?p+.1:s===`coupe`?p+.45:p+.02,D=a-.06;if(s===`truck`){let t=2.1;d(Rg([[f-t,l],[f-.02,l],[f-.18,D],[f-t,D]],i*.96,.03),Pg.glass,this.body,!1),d(Rg([[f-t,D-.02],[f-.18,D-.02],[f-.2,D+.06],[f-t,D+.06]],i*.97,.02),this.paint),d(new K(.12,D-l,.12).translate(i*.47,(D+l)/2,f-.15),this.paint),d(new K(.12,D-l,.12).translate(-i*.47,(D+l)/2,f-.15),this.paint);let n=new J({color:0xeef0f2,roughness:.6}),s=e.wheelR+y+.04,c=r-t-.35;d(new K(+i,a+.1-s,c).translate(0,(a+.1+s)/2,p+c/2),n);for(let e of[-1,1])d(new K(.14,.22,r-.4).translate(e*i*.3,o+.4,0),Pg.trim)}else{let e=s===`bus`?[[p+.08,l],[f-.05,l-.4],[f-.1,D],[p+.08,D]]:[[E,l],[f-u,l],[w,D],[T,D]],t=s===`bus`||s===`camper`?.3:.07;if(c)d(Rg(e,i*.9,.02),Pg.glass,this.body,!1),d(Rg([[T-.02,D-.02],[w+.02,D-.02],[w-.05,D+t],[T+.05,D+t]],i*.99,.04),this.paint);else{let e=[[E,l+.01],[T,D],[w,D],[f-u,l+.01]],n=Math.min(.32,(w-T)*.2);d(Ug(E,f-u,t=>({hw:Vg(t,E,f-u,i*.445,.12,n),yb:l-.04,yt:Bg(e,t)}),{n:8,tumble:.16,tuck:0,rings:36,segs:24}),Pg.glass,this.body,!1),d(Ug(T-.04,w+.04,e=>({hw:Vg(e,T-.04,w+.04,i*.39,.22,n),yb:D-.03,yt:D+t-.01+.02*Math.cos(((e-T)/Math.max(.1,w-T)-.5)*Math.PI)}),{n:4,tumble:.05,tuck:0,rings:24,segs:20}),this.paint)}let n=(e,t)=>c?i*.45:Vg(Math.min(f-u-.12,Math.max(E+.12,e)),E,f-u,i*.445,.12,Math.min(.32,(w-T)*.2))*(1-.16*t*t)+.004,o=(e,t,r,i,a,o,s,c,l=0,u=1)=>{for(let f of[-1,1]){let p=new V(f*(n(e,l)-s),t,e),m=new V(f*(n(r,u)-s),i,r),h=m.clone().sub(p),g=h.length(),_=d(new K(o,g+.04,a),c,this.body,s===0);_.position.copy(p).add(m).multiplyScalar(.5),_.quaternion.setFromUnitVectors(new V(0,1,0),h.normalize())}},m=(e,t,n,r,i=.09)=>{o(e,t,n,r,i,.035,0,this.paint),o(e,t,n,r,i*1.15,.05,.045,Pg.pillarIn)};if(s!==`bus`){c&&(m(f-u-.04,l,w-.02,D,.08),m(E+.08,l,T+.06,D,.12));let e=(w+T)/2+(s===`coupe`?.2:0);m(e,l,e,D,.12),c||(m(f-u-.03,l+.01,w+.02,D-.01,.08),m(E+.14,l+.01,T+.02,D-.01,s===`wagon`?.09:.11)),o(E+.08,l+.02,f-u-.06,l+.02,.05,.06,.04,Pg.pillarIn,0,0),o(T+.02,D-.03,w-.02,D-.03,.05,.05,.05,Pg.pillarIn,1,1),d(new Ng(n((w+T)/2,1)*2-.1,.025,Math.max(.3,w-T-.04),2,.012).translate(0,D-.02,(w+T)/2),Pg.headliner,this.body,!1),d(new Ng(.16,.02,.09,2,.008).translate(0,D-.04,w-.25),Pg.pillarIn,this.body,!1),d(new K(n(w,1)*2-.06,.05,.05).translate(0,D-.02,w),Pg.pillarIn,this.body,!1)}else for(let e=0;e<=5;e++){let t=p+.1+e*(r-.3)/5;m(t,l,t,D,.14)}if(s===`camper`){let e=new J({color:0xf3f1ea,roughness:.6});d(new K(i,a-l+.1,r*.62).translate(0,(a+l)/2,p+r*.31),e),d(new K(i*.98,.7,1.2).translate(0,D-.1,w-.2),e);let t=new J({color:949382,roughness:.5});d(new K(i+.01,.12,r*.62).translate(0,l+.25,p+r*.31),t);for(let e of[p+1.2,p+3])for(let t of[-1,1])d(new K(.02,.5,.9).translate(t*(i/2+.005),l+.85,e),Pg.glass,this.body,!1)}}let O=Math.max(f-m-.35,Math.max(...v)+y+.02),k=Math.min(p+h+.35,Math.min(...v)-y-.02);d(Ug(O,f+.025,e=>({hw:Vg(e,p-.025,f+.025,i/2+.02,m+.02,h+.02),yb:o+.03,yt:o+.27}),{n:6,tumble:.04,tuck:.04,rings:16,segs:20}),Pg.trim),d(Ug(p-.025,k,e=>({hw:Vg(e,p-.025,f+.025,i/2+.02,m+.02,h+.02),yb:o+.03,yt:o+.27}),{n:6,tumble:.04,tuck:.04,rings:16,segs:20}),Pg.trim),d(new K(i*.42,.14,.04).translate(0,o+.38,f+0-(c?0:.03)),Pg.trim);let A=new J({map:zg(n),roughness:.5});d(new So(.52,.12).translate(0,o+.15,f+.052),A,this.body,!1),d(new So(.52,.12).rotateY(Math.PI).translate(0,o+.42,p-.012-(c?0:.01)),A,this.body,!1);let j=c?.32:.36;for(let e of[-1,1]){let t=(e,t,n,r,a,o)=>{let s=n?m:h,c=r>.15?4:1;for(let l=0;l<c;l++){let u=e+(l+.5-c/2)*(r/c),m=Hg(u,i/2,s),h=Math.abs(u)-(i/2-s),g=h>0?Math.asin(Math.min(1,h/s)):0,_=d(new K(r/c+.02,a,.05),o,this.body,!1);_.position.set(u,t,n?f-m-.006:p+m+.006),_.rotation.y=(n?1:-1)*Math.sign(u)*g;let v=d(new K(r/c+.052,a+.032,.05),Pg.seam,this.body,!1),y=n?1:-1;v.rotation.y=_.rotation.y,v.position.copy(_.position),v.position.x-=y*Math.sin(_.rotation.y)*.014,v.position.z-=y*Math.cos(_.rotation.y)*.014}},n=c?o+.45:Bg(g,f-.1)-.09;t(e*(i/2-j/2-.06),n,!0,j,.11,this.head),t(e*(i/2-j*.4-.05),l-.18,!1,j*.8,.12,this.tail),t(e*(i/2-.42),Math.max(l-.33,o+.36),!1,.12,.07,this.rev);let r=e>0?this.indL:this.indR;t(e*(i/2-.07),c?o+.3:n-.1,!0,.08,.06,r),t(e*(i/2-.08),l-.3,!1,.08,.07,r);let a=c?f-u-.15:f-u-.1,s=c?i/2:i/2*.9;d(new Ng(.12,.035,.06,2,.012).translate(e*(s+.05),l+.06,a+.01),Pg.trim,this.body,!1),d(new Ng(.19,.12,.09,3,.035).translate(e*(s+.15),l+.11,a),this.paint),d(new So(.155,.088).rotateY(Math.PI).translate(e*(s+.15),l+.11,a-.047),Pg.mirror,this.body,!1)}this.door=new Ln;let M=Math.min(1.15,r*.28),N=c?f-u-.1:f-u-.05;this.door.position.set(i/2+.005,0,N);let ee=new G(new K(.05,l-o-.08,M),this.paint);ee.position.set(0,(l+o)/2,-M/2),ee.castShadow=!0;let P=new G(new K(.02,(c?D:D-.05)-l-.05,M*.9),Pg.glass);P.position.set(-.02,(l+D)/2,-M/2);let te=new G(new K(.03,.03,.16),Pg.chrome);te.position.set(.03,l-.12,-M+.2);let ne=new G(new K(.02,l-o-.14,M-.06),Pg.pillarIn);ne.position.set(-.035,(l+o)/2+.03,-M/2);let re=c?D:D-.05,ie=new G(new K(.035,.04,M*.92),this.paint);ie.position.set(-.02,re-.02,-M/2);let ae=new G(new K(.035,re-l,.04),this.paint);if(ae.position.set(-.02,(re+l)/2,-M*.95),this.door.add(ee,P,te,ne,ie,ae),this.body.add(this.door),!this.boxy){let e=new G(new K(.012,l-o-.1,M-.04),Pg.trim);e.position.set(i/2+.006,(l+o)/2+.01,N-M/2),e.visible=!1,this.body.add(e),this.doorHole=e}{let e=2/(c?10:5),t=c?.03:.1,n=c?.02:.08,r=(r,a)=>{let o=Vg(r,p,f,i/2,m,h),s=Bg(g,r),c=Math.min(C(r),s-.12),l=(c+s)/2,u=Math.max(.001,(s-c)/2),d=ef((a-l)/u,-.999,.999),_=Math.abs(d)**(1/e);return Math.sqrt(Math.max(0,1-_*_))**+e*o*(1-t*Math.max(0,d)**2-n*Math.max(0,-d)**2)},a=[],_=[],v=[];if(s!==`bus`&&s!==`truck`){let e=l-.07;for(let t of[-1,1]){let n=t>0&&!c?v:a;for(let i of[N-.01,N-M+.01]){let a=Math.max(C(i)+.06,o+.3);for(let o=0;o<10;o++){let s=a+(e-a)*o/10,c=a+(e-a)*(o+1)/10,l=r(i,s)+.003,u=r(i,c)+.003,d=Math.hypot(u-l,c-s);n.push(new K(.005,d+.003,.007).rotateZ(-t*Math.atan2(u-l,c-s)).translate(t*(l+u)/2,(s+c)/2,i))}}let i=N-M+.24,s=l-.13;(t>0&&!c?v:_).push(new Ng(.026,.032,.15,2,.01).translate(t*(r(i,s)+.011),s,i))}for(let e of[-.2,.22])a.push(new K(.5,.014,.02).rotateY(.1).translate(e,l+.045,f-u-.07));c||a.push(new q(.004,.007,.36,5).rotateX(-.55).translate(0,D+.22,T+.25))}_.push(new q(.032,.035,.2,12,1,!0).rotateX(Math.PI/2).translate(-i*.3,o+.09,p+.02)),a.push(new $i(.028,12).rotateY(Math.PI).translate(-i*.3,o+.09,p-.075));let y=e=>yg(e.map(e=>e.index?e.toNonIndexed():e).map(e=>(e.deleteAttribute(`uv`),e)));if(a.length){let e=y(a);e&&d(e,Pg.seam,this.body,!1)}if(_.length){let e=y(_);e&&d(e,Pg.chrome,this.body,!1)}if(v.length){let e=y(v.slice(0,-1)),t=y(v.slice(-1));this.doorDeco=new Ln,e&&this.doorDeco.add(new G(e,Pg.seam)),t&&this.doorDeco.add(new G(t,Pg.chrome)),this.body.add(this.doorDeco)}}let oe=c?f-u-.35:f-u-.3,se=Math.min(N-M*.65,oe-.88),ce=i*.22,F={seat:[],seatIn:[],interior:[],trim:[],chrome:[],carpet:[]},I=(e,t,n,r,i,a,o,s=0,c=0,l=0)=>{let u=new Ng(e,t,n,2,Math.min(r,e/2-.001,t/2-.001,n/2-.001));return u.rotateX(s),u.rotateY(c),u.rotateZ(l),u.translate(i,a,o),u},le=Math.min(D-.11,l+.37),ue=Math.max(o+.33,le-.8),de=o+.24,fe=Math.max(.35,Math.min(.62,D-ue-.3)),pe=(e,t,n=.5)=>{let r=ue;r-de>.2&&F.trim.push(I(n*.7,r-de-.05,.4,.02,e,(r+de)/2-.03,t)),F.seat.push(I(n,.13,.5,.05,e,r,t)),F.seatIn.push(I(n*.62,.03,.42,.012,e,r+.07,t+.01));for(let i of[-1,1])F.seat.push(I(.08,.1,.46,.035,e+i*(n/2-.04),r+.08,t,.05));let i=t-.27,a=r+.06+fe/2;F.seat.push(I(n,fe,.12,.05,e,a,i,-.2)),F.seatIn.push(I(n*.6,fe*.82,.02,.01,e,a,i+.06+Math.sin(.2)*0,-.2));for(let t of[-1,1])F.seat.push(I(.075,fe*.85,.16,.035,e+t*(n/2-.035),a-.02,i+.03,-.2));let o=Math.min(D-.14,r+.06+fe+.13);if(o-(r+fe)>.08){F.seat.push(I(n*.52,.17,.09,.04,e,o,i-Math.sin(.2)*fe*.6,-.12));for(let t of[-1,1])F.chrome.push(new q(.007,.007,.08,6).translate(e+t*.07,o-.11,i-Math.sin(.2)*fe*.55))}F.trim.push(I(n*.9,.06,.44,.02,e,r-.09,t))};for(let e of[ce,-ce])pe(e,se);let me=se-.95;if((s===`hatch`||s===`wagon`||s===`camper`)&&me-.35>p+.55&&pe(0,me,i*.78),s===`bus`)for(let e=0;e<8;e++)for(let t of[-.7,-.25,.7])F.seat.push(I(.42,.5,.45,.06,t,o+.55,se-1.2-e*1.05));F.carpet.push(new K(i*.86,.03,Math.max(.6,N-.3-(me-.4))).translate(0,o+.2,(N-.3+(me-.4))/2)),F.interior.push(I(i*.86,.2,.45,.07,0,l-.08,oe)),F.interior.push(I(i*.8,.12,.3,.05,0,l-.24,oe-.1,.25));let he=Math.max(l+.02,le-.27);F.interior.push(I(.44,.045,.2,.02,ce,he+.09,oe-.14,-.12)),F.interior.push(I(.44,Math.max(.04,he-l+.02),.1,.02,ce,(he+l)/2-.02,oe-.17));for(let e of[-i*.36,-.07,.07,i*.36])F.trim.push(I(.1,.05,.02,.012,e,l-.06,oe-.23));F.trim.push(I(.34,.12,.02,.015,-ce,l-.2,oe-.22,.25));let ge=Math.max(.5,oe-se+.05),_e=ue+.13-de;F.interior.push(I(.22,_e,ge,.04,0,de+_e/2,oe-.2-ge/2)),F.trim.push(I(.24,.2,.06,.02,0,l-.2,oe-.24,.35)),F.trim.push(I(.2,.12,.02,.01,0,l+.02,oe-.23,-.15)),F.chrome.push(new q(.008,.01,.12,8).translate(0,ue+.19,se+.32)),F.trim.push(new Co(.028,12,10).translate(0,ue+.26,se+.32)),F.trim.push(I(.04,.035,.18,.015,0,ue+.16,se+.02,-.25));for(let[e,t]of[[ce-.12,.05],[ce,.08],[ce+.12,.06]])F.chrome.push(I(t,.08,.015,.006,e,o+.32,oe-.02,-.4));for(let e of[-1,1])F.interior.push(I(.04,l-o-.3,Math.max(.6,M*.9),.015,e*(i/2-.1),(l+o+.2)/2+.05,se+.15)),F.seat.push(I(.07,.05,.4,.02,e*(i/2-.14),ue+.29,se+.1));F.trim.push(I(.2,.06,.02,.012,0,D-.15,oe-.08));let ve={seat:Pg.seat,seatIn:Pg.seatIn,interior:Pg.interior,trim:Pg.trim,chrome:Pg.chrome,carpet:Pg.carpet};for(let e of Object.keys(F)){if(!F[e].length)continue;let t=yg(F[e].map(e=>e.index?e.toNonIndexed():e).map(e=>(e.deleteAttribute(`uv`),e)));F[e].forEach(e=>e.dispose()),t&&d(t,ve[e],this.body,!1)}this.steeringWheel=new Ln;let ye=new G(new wo(.18,.019,12,40),Pg.wheelGrip),be=new G(new q(.06,.07,.05,16).rotateX(Math.PI/2),Pg.trim);this.steeringWheel.add(ye,be);for(let e of[0,Math.PI,-Math.PI/2]){let t=new G(new K(.13,.035,.018),Pg.trim);t.position.set(Math.cos(e)*.11,Math.sin(e)*.11,0),t.rotation.z=e,this.steeringWheel.add(t)}let xe=le-.43,Se=oe-.3;this.steeringWheel.position.set(ce,xe,Se),this.steeringWheel.rotation.x=-.35,this.body.add(this.steeringWheel),d(new q(.03,.045,.3,10).rotateX(Math.PI/2-.35).translate(ce,xe-.05,Se+.14),Pg.trim,this.body,!1),this.dashAt=new V(ce,he,oe-.225),this.hudAt.set(ce,he+.165,oe-.12),this.anchors.driverHead.set(ce,le,se+.05),this.drv={x:ce,eye:le,seat:ue,z:se,whY:xe,whZ:Se},this.anchors.hood.set(0,l+.35,c?f-.4:f-u+.25),this.anchors.doorOut.set(i/2+.75,0,se);let Ce=e.wheelR*.72,we=e.profile===`truck`||e.profile===`bus`,Te=Wg(e.wheelR,Ce),Ee=Gg(e.wheelR,Ce,we?8:e.profile===`coupe`?10:5),De=yg(Ee.rim.map(e=>e.index?e.toNonIndexed():e).map(e=>(e.deleteAttribute(`uv`),e))),Oe=yg(Ee.dark.map(e=>e.index?e.toNonIndexed():e).map(e=>(e.deleteAttribute(`uv`),e))),ke=new K(.06,e.wheelR*.32,e.wheelR*.22).translate(Ce*.18,e.wheelR*.36,-e.wheelR*.12),Ae=we?[e.wheelbase/2,-e.wheelbase/2,...e.profile===`truck`?[-e.wheelbase/2-1.3]:[]]:[e.wheelbase/2,-e.wheelbase/2];for(let t of Ae)for(let n of[-1,1]){let r=new Ln,i=new Ln;r.position.set(n*e.track/2,e.wheelR,t);let a=new G(Te,Pg.tire);a.castShadow=!0;let o=new G(De,Pg.rim),s=new G(Oe,Pg.brake);i.add(a,o,s),i.scale.x=n;let c=new G(ke,Pg.caliper);c.scale.x=n,r.add(c),r.add(i),this.root.add(r),this.wheels.push({pivot:r,spin:i,front:t>0})}for(let t of Ae)d(new q(y-.01,y-.01,i*.94,20,1,!0,0,Math.PI).rotateZ(Math.PI/2).translate(0,e.wheelR,t),Pg.liner,this.body,!1);this.root.add(this.body),this.root.traverse(e=>{e.userData.vehicle=this})}addHeadlightSpots(){if(!this.spots.length)for(let e of[-1,1]){let t=new ys(0xfff2dd,0,60,.45,.5,1.5);t.position.set(e*(this.def.width/2-.3),this.def.wheelR*.55+.45,this.def.length/2),t.target.position.set(e*.5,0,this.def.length/2+20),this.body.add(t,t.target),this.spots.push(t)}}dent(e,t,n,r,i,a){if(a<=.004||this.damage>2.5)return;this.damage+=a;let o=.45+a*2.4,s=new V,c=new V,l=new H,u=new V,d=new Set([this.steeringWheel,...this.driver?[this.driver]:[],...this.hudMesh?[this.hudMesh]:[],...this.dashMesh?[this.dashMesh]:[]]);this.root.updateMatrixWorld(!0);let f=p=>{if(d.has(p))return;let m=p;if(m.isMesh&&m.geometry){let d=m.geometry.getAttribute(`position`);if(d){l.copy(m.matrixWorld).invert(),s.set(e,t,n).applyMatrix4(l),c.set(r,0,i).transformDirection(l);let f=m.matrixWorld.getMaxScaleOnAxis()||1,p=o/f,h=m.geometry;h.boundingSphere||h.computeBoundingSphere();let g=h.boundingSphere;if(g.center.distanceTo(s)<=g.radius+p){let e=!1;for(let t=0;t<d.count;t++){u.fromBufferAttribute(d,t);let n=u.distanceTo(s);if(n>=p)continue;let r=1-n/p,i=a/f*r*r*(.75+.5*Math.abs(Math.sin(t*12.9898)));d.setXYZ(t,u.x+c.x*i,u.y+c.y*i-i*.15,u.z+c.z*i),e=!0}e&&(d.needsUpdate=!0,h.computeVertexNormals(),h.boundingSphere=null)}}}for(let e of p.children)f(e)};f(this.body)}removeHeadlightSpots(){for(let e of this.spots)this.body.remove(e,e.target),e.dispose();this.spots=[]}update(e,t,n,r){this.root.position.set(e.x,e.y,e.z),this.root.rotation.set(0,e.yaw,0),this.body.rotation.set(-e.pitch,0,e.roll);for(let t of this.wheels)t.spin.rotation.x=e.wheelSpin,t.front&&(t.pivot.rotation.y=-e.steer);this.steeringWheel.rotation.z=e.steer*5;let i=t*1.8;this.doorAngle+=Math.max(-i,Math.min(i,this.doorTarget-this.doorAngle));let a=this.doorAngle*this.doorAngle*(3-2*this.doorAngle);this.door.rotation.y=-a*1.05,this.door.visible=this.boxy||this.doorAngle>.015,this.doorHole&&(this.doorHole.visible=this.doorAngle>.05),this.doorDeco&&(this.doorDeco.visible=this.doorAngle<=.05);let o=Math.floor(n*2.6)%2==0;this.head.emissiveIntensity=r.lights?3:.05,this.tail.emissiveIntensity=e.braking?4:r.lights?1.4:.05,this.rev.emissiveIntensity=e.reversing?2.5:.02,this.indL.emissiveIntensity=(r.indL||r.hazard)&&o?4:.05,this.indR.emissiveIntensity=(r.indR||r.hazard)&&o?4:.05;for(let e of this.spots)e.intensity=r.lights?60:0;if(this.dashT+=t,r.dash&&!this.dashMesh){this.dashCanvas=document.createElement(`canvas`),this.dashCanvas.width=512,this.dashCanvas.height=256,this.dashTex=new Ji(this.dashCanvas),this.dashTex.colorSpace=Ke;let e=new So(.36,.135),t=e.getAttribute(`uv`);for(let e=0;e<t.count;e++)t.setY(e,t.getY(e)<.5?.25:1);this.dashMesh=new G(e,new Zr({map:this.dashTex,toneMapped:!1})),this.dashMesh.position.copy(this.dashAt),this.dashMesh.rotation.y=Math.PI,this.dashMesh.rotation.x=.3,this.body.add(this.dashMesh);let n=new So(.11,.08),r=n.getAttribute(`uv`);for(let e=0;e<r.count;e++)r.setXY(e,r.getX(e)<.5?.265625:.734375,r.getY(e)<.5?0:.25);n.scale(304.8/140,.57,1),this.hudMesh=new G(n,new Zr({map:this.dashTex,toneMapped:!1,transparent:!0,opacity:.9})),this.hudMesh.position.copy(this.hudAt),this.hudMesh.rotation.y=Math.PI,this.hudMesh.rotation.x=.15,this.body.add(this.hudMesh),this.dashT=1}if(r.dash&&this.dashCanvas&&this.dashTex&&this.dashT>=1/15){this.dashT=0;let t=this.dashCanvas.getContext(`2d`),n=r.lights,i=t.createLinearGradient(0,0,0,192);i.addColorStop(0,`#15181d`),i.addColorStop(1,`#07080a`),t.fillStyle=i,t.fillRect(0,0,512,192),t.clearRect(0,192,512,64);let a=n?`#ffd9a0`:`#e8edf2`,s=(e,r,i,o,s,c)=>{let l=Math.PI*.75,u=Math.PI*1.5,d=t.createRadialGradient(e,100,10,e,100,86);d.addColorStop(0,n?`rgba(255,170,80,0.18)`:`rgba(120,170,255,0.10)`),d.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=d,t.beginPath(),t.arc(e,100,86,0,Math.PI*2),t.fill(),t.strokeStyle=`#3b424c`,t.lineWidth=3,t.beginPath(),t.arc(e,100,82,0,Math.PI*2),t.stroke(),c!==void 0&&(t.strokeStyle=`#c0262b`,t.lineWidth=7,t.beginPath(),t.arc(e,100,74,l+c/i*u,l+u),t.stroke()),t.textAlign=`center`,t.textBaseline=`middle`;for(let n=0;n<=i+1e-6;n+=o/2){let r=Math.abs(n/o-Math.round(n/o))<1e-6,s=l+n/i*u,c=78-(r?14:8);t.strokeStyle=a,t.lineWidth=r?3:1.5,t.beginPath(),t.moveTo(e+Math.cos(s)*78,100+Math.sin(s)*78),t.lineTo(e+Math.cos(s)*c,100+Math.sin(s)*c),t.stroke(),r&&(t.fillStyle=a,t.font=`600 15px sans-serif`,t.fillText(String(Math.round(n)),e+Math.cos(s)*50,100+Math.sin(s)*50))}t.fillStyle=`#9aa4b0`,t.font=`12px sans-serif`,t.fillText(s,e,140);let f=l+u*Math.max(0,Math.min(1.02,r/i));t.strokeStyle=`#ff4a1c`,t.lineWidth=4,t.lineCap=`round`,t.beginPath(),t.moveTo(e-Math.cos(f)*10,100-Math.sin(f)*10),t.lineTo(e+Math.cos(f)*72,100+Math.sin(f)*72),t.stroke(),t.fillStyle=`#2a2f36`,t.beginPath(),t.arc(e,100,9,0,Math.PI*2),t.fill()},c=Math.max(120,Math.ceil(this.def.maxSpeed*3.6/20)*20);s(110,e.speedKmh,c,c>160?40:20,`km/h`);let l=this.def.engine.red/1e3,u=Math.max(l<5?6:8,Math.ceil(l+1));s(402,e.rpm/1e3,u,1,`x1000 rpm`,l),t.fillStyle=`#0d1a14`,t.fillRect(206,40,100,112),t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#9fe870`,t.font=`bold 48px sans-serif`,t.fillText(e.gearLabel(),256,88),t.fillStyle=`#9aa4b0`,t.font=`600 13px sans-serif`,t.fillText(`mudança`,256,128),t.fillStyle=`rgba(8,12,16,0.85)`,t.fillRect(136,192,240,64),t.fillStyle=`#ffffff`,t.font=`bold 46px sans-serif`,t.textAlign=`right`,t.fillText(`${Math.round(e.speedKmh)}`,238,226),t.fillStyle=`#9aa4b0`,t.font=`600 14px sans-serif`,t.textAlign=`left`,t.fillText(`km/h`,244,236),t.fillStyle=`#0d1a14`,t.fillRect(300,196,70,56),t.fillStyle=`#9fe870`,t.font=`bold 44px sans-serif`,t.textAlign=`center`,t.fillText(e.gearLabel(),335,226),t.font=`bold 26px sans-serif`,t.fillStyle=(r.indL||r.hazard)&&o?`#36e05a`:`#1d2a20`,t.fillText(`◀`,222,20),t.fillStyle=(r.indR||r.hazard)&&o?`#36e05a`:`#1d2a20`,t.fillText(`▶`,290,20),t.fillStyle=r.lights?`#3d8bff`:`#18202c`,t.font=`bold 16px sans-serif`,t.fillText(`≡D`,256,20),this.dashTex.needsUpdate=!0}}dispose(){var e,t,n;this.removeHeadlightSpots(),this.root.traverse(e=>{e instanceof G&&e.geometry.dispose()});for(let e of[this.paint,this.head,this.tail,this.rev,this.indL,this.indR])e.dispose();(e=this.dashTex)==null||e.dispose(),(t=this.dashMesh)==null||(t=t.material)==null||t.dispose(),(n=this.hudMesh)==null||(n=n.material)==null||n.dispose()}},qg=class{constructor(e){X(this,`def`,void 0),X(this,`x`,0),X(this,`z`,0),X(this,`y`,0),X(this,`yaw`,0),X(this,`vF`,0),X(this,`vL`,0),X(this,`yawRate`,0),X(this,`steer`,0),X(this,`pitch`,0),X(this,`roll`,0),X(this,`wheelSpin`,0),X(this,`automatic`,!0),X(this,`gear`,1),X(this,`rpm`,800),X(this,`shiftWait`,0),X(this,`thrS`,0),X(this,`impact`,0),X(this,`hitX`,0),X(this,`hitZ`,0),X(this,`hitNx`,0),X(this,`hitNz`,0),X(this,`inWater`,!1),X(this,`braking`,!1),X(this,`reversing`,!1),this.def=e,this.rpm=e.engine.idle}gearMax(e){var t;if(e<=0)return this.def.maxSpeed*.12;let n=this.def.gears,r=n===4?[.32,.56,.81,1]:n===5?[.25,.44,.65,.85,1]:[.22,.38,.55,.72,.87,1];return this.def.maxSpeed*((t=r[Math.min(n,Math.max(1,e))-1])==null?1:t)}shift(e){this.automatic||(this.gear=ef(this.gear+e,-1,this.def.gears))}step(e,t,n){let r=this.def,i=ef(t.throttle,0,1),a=ef(t.brake,0,1);if(this.automatic){if(this.gear===-1){if(i>.05&&this.vF>-.6)this.gear=1;else{let e=i;i=a,a=e}}else if(a>.05&&this.vF<.6&&i<.05){this.gear=-1;let e=i;i=a,a=e}if(this.thrS+=(i-this.thrS)*Math.min(1,e*1.2),this.shiftWait=Math.max(0,this.shiftWait-e),this.gear>0&&this.shiftWait<=0){let e=Math.abs(this.vF),t=.74+.18*this.thrS;this.gear<r.gears&&e>=this.gearMax(this.gear)*t?(this.gear++,this.shiftWait=1.4):this.gear>1&&(e<this.gearMax(this.gear-1)*.74-r.maxSpeed*.12||this.thrS>.9&&e<this.gearMax(this.gear-1)*.55)&&(this.gear--,this.shiftWait=e<2?.3:1.1)}Math.abs(this.vF)<.3&&i<.05&&a<.05&&this.gear===-1&&(this.gear=1)}let o=this.gear===-1?-1:1,s=this.gearMax(this.gear),c=ef(Math.abs(this.vF)/Math.max(s,.1),0,1.05),l=this.gear===0?r.engine.idle+i*(r.engine.red-r.engine.idle)*.9:r.engine.idle+c*(r.engine.red-r.engine.idle)*(this.gear===-1?.55:1);this.rpm+=(Math.max(l,r.engine.idle)-this.rpm)*Math.min(1,e*8);let u=0;if(this.gear!==0){let e=.55+.9*c-.55*c*c,t=1.5-.5*(Math.max(1,this.gear)/r.gears),n=c>=1?0:1;u+=o*r.accel*i*e*t*n*(this.gear===-1?.6:1)}let d=Math.sign(this.vF);a>0&&(u-=d*r.brake*a),t.handbrake&&(u-=d*r.brake*.6);let f=r.accel*.95/(r.maxSpeed*r.maxSpeed);u-=f*this.vF*Math.abs(this.vF)+d*.25;let p=this.vF;this.vF+=u*e,p!==0&&Math.sign(this.vF)!==Math.sign(p)&&(a>0||t.handbrake||i===0)&&(this.vF=0),Math.abs(this.vF)<.03&&i===0&&(this.vF=0),this.braking=a>.05||t.handbrake&&Math.abs(this.vF)>.2,this.reversing=this.gear===-1;let m=1/(1+Math.abs(this.vF)*Math.abs(this.vF)/200),h=ef(t.steer,-1,1)*r.steerMax*.85*m;this.steer+=(h-this.steer)*Math.min(1,e*2);let g=this.vF/r.wheelbase*Math.tan(this.steer),_=t.handbrake?2.2:r.grip;this.yawRate+=(g-this.yawRate)*Math.min(1,e*_),this.vL+=-this.yawRate*this.vF*.06*(t.handbrake?3:1)*e,this.vL*=Math.exp(-_*e),this.yaw=rf(this.yaw-this.yawRate*e);let v=Math.sin(this.yaw),y=Math.cos(this.yaw),b=-y,x=v;if(this.x+=(v*this.vF+b*this.vL)*e,this.z+=(y*this.vF+x*this.vL)*e,this.wheelSpin+=Jg(this.vF,e,r.wheelR),this.impact=0,n.colliders){let e=r.width*.5,t=Math.max(2,Math.round(r.length/r.width));for(let i=0;i<t;i++){let a=(i/(t-1)-.5)*(r.length-r.width),o={x:this.x+v*a,z:this.z+y*a},s=o.x,c=o.z,l=n.colliders.resolveCircle(o,e,this.y+.3,r.height);if(l){this.x+=o.x-s,this.z+=o.z-c;let t=v*this.vF,n=y*this.vF,r=t*l.nx+n*l.nz;if(r<0){-r>this.impact&&(this.hitX=o.x-l.nx*e,this.hitZ=o.z-l.nz*e,this.hitNx=l.nx,this.hitNz=l.nz),this.impact=Math.max(this.impact,-r);let t=-r/Math.max(Math.abs(this.vF),1e-6);t>.7||Math.abs(this.vF)<4?this.vF=r<-6?-Math.sign(this.vF)*Math.min(2,-r*.15):0:this.vF*=1-t}}}}let S=r.track/2,C=r.wheelbase/2,w=this.y===0?void 0:this.y,T=(e,t)=>n.surface(this.x+b*e+v*t,this.z+x*e+y*t,w),E=T(-S,C),D=T(S,C),O=T(-S,-C),k=T(S,-C),A=(E+D+O+k)/4;this.y=this.y===0?A:this.y+(A-this.y)*Math.min(1,e*18);let j=Math.atan2((E+D)/2-(O+k)/2,r.wheelbase),M=Math.atan2((E+O)/2-(D+k)/2,r.track);this.pitch+=(j-this.pitch)*Math.min(1,e*10),this.roll+=(M-this.roll+ef(this.yawRate*this.vF*.004,-.06,.06))*Math.min(1,e*10),this.inWater=A<-.9,this.inWater&&(this.vF*=Math.exp(-3*e),this.vL*=Math.exp(-3*e))}get speedKmh(){return Math.abs(this.vF)*3.6}gearLabel(){return this.gear===-1?`R`:this.gear===0?`N`:String(this.gear)}get mass(){let e=this.def;return Math.max(900,300*e.length*e.width*Math.max(1,e.height/1.45))}worldVel(){let e=Math.sin(this.yaw),t=Math.cos(this.yaw);return{x:e*this.vF-t*this.vL,z:t*this.vF+e*this.vL}}setWorldVel(e,t){let n=Math.sin(this.yaw),r=Math.cos(this.yaw);this.vF=e*n+t*r,this.vL=-e*r+t*n}slide(e,t){let n=Math.sin(this.yaw),r=Math.cos(this.yaw);this.x+=(n*this.vF-r*this.vL)*e,this.z+=(r*this.vF+n*this.vL)*e,this.yaw=rf(this.yaw-this.yawRate*e);let i=(t,n)=>Math.sign(t)*Math.max(0,Math.abs(t)-n*e);return this.vF=i(this.vF,4.5),this.vL=i(this.vL,7.5),this.yawRate=i(this.yawRate,2.5),this.wheelSpin+=Jg(this.vF,e,this.def.wheelR),this.y=t(this.x,this.z),Math.abs(this.vF)+Math.abs(this.vL)+Math.abs(this.yawRate)>.02}place(e,t,n,r=0){this.x=e,this.z=t,this.yaw=n,this.y=r,this.vF=0,this.vL=0,this.yawRate=0,this.gear=1}};function Jg(e,t,n){return e*t/n}var Yg=e=>e/3.6,Xg=[{id:`lince`,name:`Lince C1`,category:`citadino`,categoryLabel:`Citadino`,length:3.7,width:1.68,height:1.48,wheelbase:2.4,wheelR:.3,track:1.42,maxSpeed:Yg(160),accel:3.4,brake:9,steerMax:.62,grip:9,gears:5,engine:{idle:850,red:6200,base:38,harsh:.35},price:0,rentPerHour:0,free:!0,colors:[0xc8102e,0xf2f2f2,2781147,0xf2b705],profile:`hatch`,seats:4},{id:`atlantico`,name:`Atlântico Break`,category:`familiar`,categoryLabel:`Familiar`,length:4.65,width:1.8,height:1.5,wheelbase:2.75,wheelR:.33,track:1.55,maxSpeed:Yg(195),accel:3.8,brake:9.5,steerMax:.58,grip:9,gears:6,engine:{idle:800,red:5600,base:32,harsh:.25},price:18500,rentPerHour:2,colors:[3885658,9080724,998190,0xe6e2da],profile:`wagon`,seats:5},{id:`vento`,name:`Vento GT`,category:`desportivo`,categoryLabel:`Desportivo`,length:4.45,width:1.92,height:1.22,wheelbase:2.6,wheelR:.34,track:1.62,maxSpeed:Yg(270),accel:7,brake:11.5,steerMax:.55,grip:12,gears:6,engine:{idle:950,red:8e3,base:46,harsh:.6},price:68e3,rentPerHour:7,colors:[0xe35205,1052688,0xf2f2f2,1920728],profile:`coupe`,seats:2},{id:`mondego`,name:`Mondego Van`,category:`carrinha`,categoryLabel:`Carrinha`,length:5.1,width:1.98,height:2.3,wheelbase:3.2,wheelR:.36,track:1.7,maxSpeed:Yg(155),accel:2.6,brake:8,steerMax:.55,grip:8,gears:6,engine:{idle:750,red:4600,base:28,harsh:.5},price:31e3,rentPerHour:3,colors:[0xf4f4f4,0x9aa3ab,1981066],profile:`van`,seats:3},{id:`urbano`,name:`Urbano 12`,category:`autocarro`,categoryLabel:`Autocarro`,length:12,width:2.55,height:3.1,wheelbase:6.1,wheelR:.5,track:2.1,maxSpeed:Yg(90),accel:1.4,brake:6,steerMax:.62,grip:7,gears:4,engine:{idle:600,red:2600,base:22,harsh:.7},price:235e3,rentPerHour:18,colors:[949382,0xf2c14e],profile:`bus`,seats:30},{id:`serra`,name:`Serra 18`,category:`camiao`,categoryLabel:`Camião`,length:8.2,width:2.5,height:3.4,wheelbase:4.6,wheelR:.52,track:2,maxSpeed:Yg(100),accel:1.3,brake:5.5,steerMax:.55,grip:7,gears:6,engine:{idle:600,red:2500,base:20,harsh:.8},price:145e3,rentPerHour:12,colors:[0xb91c1c,2042167,0xf8fafc],profile:`truck`,seats:2},{id:`nomada`,name:`Nómada 7`,category:`autocaravana`,categoryLabel:`Autocaravana`,length:7.2,width:2.35,height:3.1,wheelbase:4,wheelR:.4,track:1.9,maxSpeed:Yg(130),accel:1.8,brake:6.5,steerMax:.55,grip:7.5,gears:6,engine:{idle:700,red:4e3,base:25,harsh:.45},price:89e3,rentPerHour:8,colors:[0xf5f5f0,0xe8dcc0],profile:`camper`,seats:4}],Zg=e=>Xg.find(t=>t.id===e),Qg=class{constructor(e,t,n,r,i,a,o){X(this,`road`,void 0),X(this,`speed`,void 0),X(this,`id`,void 0),X(this,`start`,void 0),X(this,`end`,void 0),X(this,`dir`,void 0),X(this,`off`,void 0),X(this,`cache`,null),X(this,`len`,0),X(this,`usedAt`,0),this.road=e,this.speed=t,this.id=n,this.start=r,this.end=i,this.dir=a,this.off=o}get pts(){if(!this.cache){let e=this.road,t=this.dir,n=this.off,r=(t===1?e.pts:[...e.pts].reverse()).map(e=>{let r=e.tx*t,i=e.tz*t;return{x:e.x-i*n,z:e.z+r*n,y:e.y,s:0}}),i=0;r.forEach((e,t)=>{t&&(i+=Math.hypot(e.x-r[t-1].x,e.z-r[t-1].z)),e.s=i}),this.cache=r,this.len=i}return this.usedAt=performance.now(),this.cache}get length(){return this.cache||this.pts,this.len}get cached(){return!!this.cache}drop(){this.cache=null}},$g={via:25,avenida:13,rua:9,servico:6,terra:7},e_=class{constructor(e,t){X(this,`net`,void 0),X(this,`lights`,void 0),X(this,`group`,new Ln),X(this,`lanes`,[]),X(this,`cars`,[]),X(this,`target`,12),X(this,`lightTime`,0),X(this,`junctions`,[]),X(this,`byStart`,new Map),X(this,`nodeHold`,new Map),X(this,`carId`,0),X(this,`sweepT`,0),X(this,`R`,sf(4242)),this.net=e,this.lights=t,this.group.name=`transito`;let n=0;for(let t of e.roads){var r;if(!t.cars||t.length<6)continue;let e=t.def.oneway?0:t.halfW*(t.def.kind===`avenida`||t.def.kind===`via`?.45:.5),i=((r=$g[t.def.kind])==null?9:r)*(t.bridge?1.1:1);for(let r of t.def.oneway?[1]:[1,-1]){let a=t.def.oneway?0:Math.max(e,Math.min(1.5,t.halfW-.45)),o=new Qg(t,i,n++,r===1?t.a:t.b,r===1?t.b:t.a,r,Z!=null&&Z.leftHand?-a:a);this.lanes.push(o);let s=this.byStart.get(o.start);s||this.byStart.set(o.start,s=[]),s.push(o)}}let i=new Set;for(let e of t){let t=`${Math.round(e.x)}_${Math.round(e.z)}`;i.has(t)||(i.add(t),this.junctions.push({x:e.x,z:e.z,key:e.key,ax:e.ax,az:e.az,stop:e.stop}))}}signal(e){let t=this.lightTime%34;return e===`a`?t<14?`verde`:t<17?`amarelo`:`vermelho`:t>=17&&t<31?`verde`:t>=31?`amarelo`:`vermelho`}posOn(e,t){let n=e.pts,r=0,i=n.length-1;for(;i-r>1;){let e=r+i>>1;n[e].s<=t?r=e:i=e}let a=n[r],o=n[i],s=o.s>a.s?Math.max(0,Math.min(1,(t-a.s)/(o.s-a.s))):0;return{x:a.x+(o.x-a.x)*s,z:a.z+(o.z-a.z)*s,dx:o.x-a.x,dz:o.z-a.z}}wide(e){return e.road.def.oneway?e.road.halfW>=1.6:e.road.halfW>=3.4}nextLane(e,t=!1){var n;let r=((n=this.byStart.get(e.end))==null?[]:n).filter(t=>t.road!==e.road);if(t){let e=r.filter(e=>this.wide(e));e.length&&(r=e)}if(r.length){let t=e.pts[e.pts.length-1],n=e.pts[Math.max(0,e.pts.length-3)],i=t.x-n.x,a=t.z-n.z,o=Math.hypot(i,a)||1,s=r.map(t=>{let n=t.pts[0],r=t.pts[Math.min(t.pts.length-1,2)],s=r.x-n.x,c=r.z-n.z,l=Math.hypot(s,c)||1;return{l:t,w:.4+Math.max(0,(i*s+a*c)/(o*l))*1.6+(t.road.def.kind===e.road.def.kind?.3:0)}}),c=this.R()*s.reduce((e,t)=>e+t.w,0);for(let e of s)if(c-=e.w,c<=0)return{lane:e.l,s:.5};return{lane:s[0].l,s:.5}}let i=this.lanes.find(t=>t.road===e.road&&t!==e);return{lane:i==null?e:i,s:+!!i}}spawn(e,t,n){let r=this.R()*Math.PI*2,i=110+this.R()*250,a=this.net.nearest(e+Math.cos(r)*i,t+Math.sin(r)*i,25,!0,e=>e.cars);if(!a)return;let o=this.lanes.filter(e=>e.road===a.road);if(!o.length)return;let s=o[Math.floor(this.R()*o.length)],c=s.dir===1?a.s:s.length-a.s;if(c<2||c>s.length-2)return;let l=this.posOn(s,c),u=Math.hypot(l.x-e,l.z-t);if(u<90||u>400||this.cars.some(e=>Math.hypot(e.phys.x-l.x,e.phys.z-l.z)<25))return;let d={s:c},f=Xg.filter(e=>(e.category!==`camiao`||this.R()<.4)&&(e.width<=2.1||this.wide(s))),p=f[Math.floor(this.R()*f.length)],m=new Kg(p,p.colors[Math.floor(this.R()*p.colors.length)],`${String.fromCharCode(65+Math.floor(this.R()*26))}${String.fromCharCode(65+Math.floor(this.R()*26))}-${Math.floor(10+this.R()*89)}-${String.fromCharCode(65+Math.floor(this.R()*26))}${String.fromCharCode(65+Math.floor(this.R()*26))}`),h=e=>e[Math.floor(this.R()*e.length)];m.addDriver(h([2781147,0xf2f2f2,1976635,0xb91c1c,1409085,7041664,0xe8c07a]),h([0xf1c7a5,0xe0ac85,0xc68a5e,9263675,5912613]),h([1710618,3810836,7031339,0x9a9a9a,0xbfa06a]));let g=new qg(p),_=this.posOn(s,d.s),v=Math.atan2(_.dx,_.dz);g.place(_.x,_.z,v,this.net.surface(_.x,_.z)),this.cars.push({lane:s,s:d.s,v:s.speed*.6,model:m,phys:g,wait:0,yaw:v,next:null,holds:null,id:this.carId++}),n.add(m.root)}update(e,t,n,r,i,a,o){if(this.lightTime+=e,this.target=o,(this.sweepT+=e)>20){this.sweepT=0;let e=performance.now(),t=new Set;for(let e of this.cars)t.add(e.lane),e.next&&t.add(e.next.lane);for(let n of this.lanes)n.cached&&!t.has(n)&&e-n.usedAt>6e4&&n.drop()}for(let e of this.lights){let t=this.signal(e.axis);e.red.emissiveIntensity=t===`vermelho`?3:0,e.amber.emissiveIntensity=t===`amarelo`?3:0,e.green.emissiveIntensity=t===`verde`?3:0}for(let e=this.cars.length-1;e>=0;e--){let t=this.cars[e];(Math.hypot(t.phys.x-n,t.phys.z-r)>480||this.cars.length>this.target||t.wait>4&&Math.hypot(t.phys.x-n,t.phys.z-r)>60)&&(this.release(t),this.group.remove(t.model.root),t.model.root.removeFromParent(),t.model.dispose(),this.cars.splice(e,1))}this.cars.length<this.target&&this.R()<.5&&this.spawn(n,r,this.group);let s=new Map;for(let e of this.cars){let t=s.get(e.lane);t||s.set(e.lane,t=[]),t.push(e)}for(let e of s.values())e.sort((e,t)=>e.s-t.s);for(let o of this.cars){var c,l,u,d;if(o.knocked!==void 0){o.knocked+=e,o.phys.slide(e,(e,t)=>this.net.surface(e,t)),o.yaw=o.phys.yaw,o.phys.braking=!0,o.knocked>45&&(o.wait=99),o.model.update(o.phys,e,t,{lights:a,indL:!1,indR:!1,hazard:!0,dash:!1});continue}let h=Math.hypot(o.phys.x-n,o.phys.z-r)>250,g=this.posOn(o.lane,o.s),_=g.dx,v=g.dz,y=Math.hypot(_,v)||1,b=_/y,x=v/y,S=o.lane.speed,C=this.posOn(o.lane,o.s+18),w=Math.abs(rf(Math.atan2(C.dx,C.dz)-Math.atan2(_,v)));S*=1-Math.min(.6,w*.9);let T=o.phys.def.length,E=o.lane.length-o.s,D=o.phys.def.width>2.1;!o.next&&E<40&&(o.next=this.nextLane(o.lane,D));let O=1/0,k=0,A=(e,t)=>{e<O&&(O=e,k=t)},j=s.get(o.lane),M=j.indexOf(o);if(M+1<j.length){let e=j[M+1];A(e.s-o.s-(T+e.phys.def.length)/2,e.v)}if(o.next){var f;for(let e of(f=s.get(o.next.lane))==null?[]:f){A(E+e.s-(T+e.phys.def.length)/2,e.v);break}for(let e of this.cars){var p;if(e===o||((p=e.next)==null?void 0:p.lane)!==o.next.lane||e.lane===o.lane)continue;let t=e.lane.length-e.s;(t<E||t===E&&e.id<o.id)&&A(E-2.5,0)}}let N=!1;for(let e of this.junctions){if(e.key!==o.lane.end)continue;let t=E-e.stop;if(t<-1||t>40)continue;let n=o.lane.pts[o.lane.pts.length-1],r=o.lane.pts[Math.max(0,o.lane.pts.length-3)],i=n.x-r.x,a=n.z-r.z,s=Math.hypot(i,a)||1,c=Math.abs((i*e.ax+a*e.az)/s)>Math.SQRT1_2?`a`:`b`,l=this.signal(c);(l===`vermelho`||l===`amarelo`&&t>o.v*o.v/7)&&(A(Math.max(0,t),0),N=!0)}let ee=o.lane.end;if(((c=(l=this.net.nodes.get(ee))==null?void 0:l.length)==null?0:c)>=3&&E<16&&!N){let e=this.nodeHold.get(ee);!e||e.car===o||!this.cars.includes(e.car)||this.lightTime-e.since>10?e&&e.car===o||(this.release(o),this.nodeHold.set(ee,{car:o,since:this.lightTime}),o.holds=ee):A(E-4,0)}let P=(e,t,n,r,i,a)=>{let s=e-o.phys.x,c=t-o.phys.z,l=s*b+c*x,u=Math.abs(-s*x+c*b);if(l<=0||l>30)return;let d=r*b+i*x<-.5;u<(d?.9:1.1)+n&&A(l-T/2-n-1,d?0:a)};for(let e of this.cars)e!==o&&P(e.phys.x,e.phys.z,e.phys.def.width/2+(e.lane===o.lane?0:.4),Math.sin(e.yaw),Math.cos(e.yaw),e.v);for(let e of i)P(e.x,e.z,e.r,0,0,0);let te=1.8,ne=te*(1-(o.v/Math.max(.1,S))**4);if(O<1/0){let e=2.5+Math.max(0,o.v*1.3+o.v*(o.v-k)/(2*Math.sqrt(te*3)));ne-=te*(e/Math.max(.3,O))**2}ne=Math.max(-9,Math.min(te,ne)),O<.8&&(ne=-9,O<.3&&(o.v=0)),o.wait=O<.6&&o.v<.2?o.wait+e:0;let re=o.v+ne;if(o.v=Math.max(0,o.v+ne*e),o.s+=o.v*e,o.s>=o.lane.length-1){var m;let e=(m=o.next)==null?this.nextLane(o.lane,D):m;o.lane=e.lane,o.s=e.s,o.next=null}o.holds&&o.holds!==o.lane.end&&o.s>10&&this.release(o);let ie=this.posOn(o.lane,o.s),ae=o.phys,oe=Math.atan2(ie.dx,ie.dz);ae.x+=(ie.x-ae.x)*Math.min(1,e*6),ae.z+=(ie.z-ae.z)*Math.min(1,e*6),o.yaw+=rf(oe-o.yaw)*Math.min(1,e*5);let se=ae.yaw;ae.yaw=o.yaw,ae.vF=o.v,ae.steer=Math.max(-.5,Math.min(.5,-rf(ae.yaw-se)/Math.max(e,.001)*.6)),ae.wheelSpin+=o.v*e/ae.def.wheelR,ae.y=this.net.surface(ae.x,ae.z),o.brakeT=re<o.v-.8||o.v<.2?.6:Math.max(0,((u=o.brakeT)==null?0:u)-e),ae.braking=((d=o.brakeT)==null?0:d)>0,o.model.update(ae,e,t,{lights:a,indL:!1,indR:!1,hazard:!1,dash:!1}),o.model.root.visible=!0,h&&o.model.body.rotation.set(0,0,0)}}release(e){if(e.holds){let t=this.nodeHold.get(e.holds);t&&t.car===e&&this.nodeHold.delete(e.holds),e.holds=null}}knock(e){let t=this.cars.find(t=>t.phys===e);t&&t.knocked===void 0&&(t.knocked=0,t.v=0,this.release(t))}obstacleList(){return this.cars.map(e=>({x:e.phys.x,z:e.phys.z,r:e.phys.def.width/2,yaw:e.phys.yaw,len:e.phys.def.length,w:e.phys.def.width,v:e.phys.vF,model:e.model,phys:e.phys}))}clear(){this.nodeHold.clear();for(let e of this.cars)e.model.root.removeFromParent(),e.model.dispose();this.cars=[]}},t_=.32,n_=class{constructor(e){X(this,`net`,void 0),X(this,`group`,new Ln),X(this,`peds`,[]),X(this,`target`,18),X(this,`R`,sf(777)),this.net=e,this.group.name=`peoes`}onLane(e,t,n){let r=this.net.nearest(e,t,.5,!1,e=>e!==n&&e.drivable&&e.def.kind!==`pedonal`&&!e.tunnel);return!!r&&r.d<-.4}at(e,t,n){let r=e.pts,i=0,a=r.length-1;for(;a-i>1;){let e=i+a>>1;r[e].s<=t?i=e:a=e}let o=r[i],s=r[a],c=s.s>o.s?(t-o.s)/(s.s-o.s):0;return{x:o.x+(s.x-o.x)*c-o.tz*n,z:o.z+(s.z-o.z)*c+o.tx*n}}update(e,t,n,r,i=[],a){let o=[];this.target=r;for(let e=this.peds.length-1;e>=0;e--){let r=this.peds[e];(r.gone&&Math.hypot(r.x-t,r.z-n)>35||Math.hypot(r.x-t,r.z-n)>260||this.peds.length>this.target)&&(this.group.remove(r.model.root),r.model.dispose(),this.peds.splice(e,1))}if(this.peds.length<this.target){var s;let e=this.R()*Math.PI*2,r=45+this.R()*170,i=this.net.nearest(t+Math.cos(e)*r,n+Math.sin(e)*r,20,!1,e=>e.sidewalk>1||e.def.kind===`pedonal`&&e.halfW>.9),a=i==null?void 0:i.road,o=(s=i==null?void 0:i.s)==null?0:s,c=a?a.pts[Math.min(a.pts.length-1,i.seg)]:{x:1e9,z:1e9},l=Math.hypot(c.x-t,c.z-n);if(a&&a.length>8&&l>40&&l<230){let e=new kg(Tg(this.R));this.group.add(e.root);let t=a.def.promenade?a.def.promSide:0,n=a.def.kind===`pedonal`?0:t&&this.R()<.7?t:this.R()<.5?1:-1,r=n===0?0:(a.halfW+a.sidewalk*.5+(a.def.promenade&&n===a.def.promSide?4:0))*n,i=this.at(a,Math.max(2,Math.min(a.length-2,o)),r);this.onLane(i.x,i.z,a)?(this.group.remove(e.root),e.dispose()):this.peds.push({road:a,side:n,s:o,dir:this.R()<.5?1:-1,speed:1.1+this.R()*.6,model:e,x:c.x,z:c.z,pause:0,ox:0,oz:0,vx:0,vz:0,stumble:0,check:0,walkLane:0,gone:!1,down:0,fall:0,hurt:!1})}}for(let t of this.peds){t.down>0&&(t.hurt||(t.down-=e),t.down<=0&&(t.down=0,t.stumble=1));let n=t.stumble>0||t.down>0;t.stumble>0&&(t.stumble-=e),t.pause>0||n?t.pause>0&&(t.pause-=e):(t.s+=t.dir*t.speed*e,(t.s<2||t.s>t.road.length-2)&&(t.dir*=-1,t.s=Math.max(2,Math.min(t.road.length-2,t.s))),this.R()<e*.02&&(t.pause=2+this.R()*5));let r=t.road.pts,i=0,a=r.length-1;for(;a-i>1;){let e=i+a>>1;r[e].s<=t.s?i=e:a=e}let o=r[i],s=r[a],c=s.s>o.s?(t.s-o.s)/(s.s-o.s):0,l=t.road.def.promenade&&t.side===t.road.def.promSide?4:0,u=t.side===0?t.dir>0?-.4:.4:(t.road.halfW+t.road.sidewalk*.5+l)*t.side,d=o.x+(s.x-o.x)*c,f=o.z+(s.z-o.z)*c;t.ox+=t.vx*e,t.oz+=t.vz*e;let p=Math.exp(-5*e);t.vx*=p,t.vz*=p;let m=Math.hypot(t.ox,t.oz);if(m>0&&Math.hypot(t.vx,t.vz)<.3&&!n){let n=Math.min(m,.6*e);t.ox-=t.ox/m*n,t.oz-=t.oz/m*n}m>12&&(t.ox*=12/m,t.oz*=12/m);let h=d-o.tz*u,g=f+o.tx*u;if(t.check-=e,t.check<=0&&!n){t.check=.25;let e=Math.min(t.road.length-2,Math.max(2,t.s+t.dir*1.5)),n=this.at(t.road,e,u);this.onLane(n.x,n.z,t.road)?(this.onLane(h,g,t.road)?(t.walkLane+=.25,t.walkLane>1.5&&(t.gone=!0)):t.walkLane=0,t.dir*=-1):t.walkLane=0}t.x=h+t.ox,t.z=g+t.oz,t.model.root.rotation.y=Math.atan2(o.tx*t.dir,o.tz*t.dir)}for(let t of this.peds)i.forEach((n,r)=>{if(n.box){let i=Math.sin(n.box.yaw),a=Math.cos(n.box.yaw),s=t.x-n.x,c=t.z-n.z,l=s*i+c*a,u=s*a-c*i,d=Math.hypot(n.vx,n.vz),f=n.vx*i+n.vz*a,p=Math.sign(f)*l;if(d>2.5&&p>n.box.len/2&&p<n.box.len/2+d*1.6&&Math.abs(u)<n.box.w/2+1.2&&t.stumble<=0&&t.down<=0){let n=u>=0?1:-1;t.vx+=a*n*9*e,t.vz-=i*n*9*e,t.pause=Math.max(t.pause,.6)}let m=n.box.w/2+t_-Math.abs(u),h=n.box.len/2+t_-Math.abs(l);if(m>0&&h>0){if(m<h){let e=Math.sign(u||1)*m;t.ox+=a*e,t.oz-=i*e,t.x+=a*e,t.z-=i*e}else{let e=Math.sign(l||1)*h;t.ox+=i*e,t.oz+=a*e,t.x+=i*e,t.z+=a*e}if(d>1.5){let e=m<h?a*Math.sign(u||1):i*Math.sign(l||1),s=m<h?-i*Math.sign(u||1):a*Math.sign(l||1),c=!n.soft&&d>4.2&&t.down<=0,f=Math.min(c?9:6,d*(c?.55:.5));t.vx=n.vx*(c?.6:.4)+e*f,t.vz=n.vz*(c?.6:.4)+s*f,c?(t.hurt=d>12,t.down=4+this.R()*3,t.fall=0,t.pause=0,t.gone=t.hurt,o.push({body:r,speed:d,down:!0,hurt:t.hurt})):t.stumble<=0&&t.down<=0&&o.push({body:r,speed:d}),t.down<=0&&(t.stumble=1.6)}}}else{var i;let e=((i=n.r)==null?.35:i)+t_,r=t.x-n.x,a=t.z-n.z,o=Math.hypot(r,a);if(o<e&&o>1e-4){let n=(e-o)/o;t.ox+=r*n,t.oz+=a*n,t.x+=r*n,t.z+=a*n,t.pause=Math.max(t.pause,.8)}}});for(let e=0;e<this.peds.length;e++)for(let t=e+1;t<this.peds.length;t++){let n=this.peds[e],r=this.peds[t],i=r.x-n.x,a=r.z-n.z,o=Math.hypot(i,a);if(o<t_*2&&o>1e-4){let e=(t_*2-o)/o*.5;n.ox-=i*e,n.oz-=a*e,r.ox+=i*e,r.oz+=a*e,n.x-=i*e,n.z-=a*e,r.x+=i*e,r.z+=a*e}}for(let t of this.peds){let n=this.net.surface(t.x,t.z,t.model.root.position.y||void 0);if(a){let e={x:t.x,z:t.z};a.resolveCircle(e,t_,n,1.7)&&(t.ox+=e.x-t.x,t.oz+=e.z-t.z,t.x=e.x,t.z=e.z,t.vx*=.3,t.vz*=.3)}t.model.root.position.set(t.x,n,t.z);let r=t.pause<=0&&t.stumble<=0&&t.down<=0;t.fall=t.down>0?Math.min(1,t.fall+e*3):Math.max(0,t.fall-e*1.2);let i=t.fall*t.fall*(3-2*t.fall);t.model.root.rotation.x=i>0?-1.5*i:t.stumble>0?-.25*Math.min(1,t.stumble):0,t.model.root.position.y=n+.12*i,t.model.animate(e,r?t.speed:t.fall>0?0:Math.min(2,Math.hypot(t.vx,t.vz)),!1)}return{hits:o}}obstacleList(){return this.peds.map(e=>({x:e.x,z:e.z,r:.5}))}clear(){for(let e of this.peds)this.group.remove(e.model.root),e.model.dispose();this.peds=[]}},r_=class{constructor(){X(this,`ctx`,null),X(this,`gains`,{}),X(this,`volumes`,{master:.8,motor:.7,ambiente:.7,interface:.6}),X(this,`muted`,!1),X(this,`engine`,null),X(this,`ocean`,null),X(this,`wind`,null),X(this,`rain`,null),X(this,`city`,null),X(this,`hornNode`,null),X(this,`lastTick`,0),X(this,`hiddenSuspended`,!1)}unlock(){if(this.ctx){this.ctx.state===`suspended`&&!document.hidden&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=t.createGain();n.connect(t.destination),this.gains.master=n;for(let e of[`motor`,`ambiente`,`interface`]){let r=t.createGain();r.connect(n),this.gains[e]=r}this.applyVolumes();let r=this.noiseBuffer(t),i=(e,n,i=.7)=>{let a=t.createBufferSource();a.buffer=r,a.loop=!0;let o=t.createBiquadFilter();o.type=e,o.frequency.value=n,o.Q.value=i;let s=t.createGain();return s.gain.value=0,a.connect(o).connect(s).connect(this.gains.ambiente),a.start(),{g:s,filt:o}};this.ocean=i(`lowpass`,500),this.wind=i(`bandpass`,400,.4),this.rain=i(`highpass`,2500),this.city=i(`lowpass`,220);let a=t.createOscillator();a.type=`sawtooth`;let o=t.createOscillator();o.type=`square`;let s=t.createBiquadFilter();s.type=`lowpass`,s.frequency.value=600;let c=t.createGain();c.gain.value=0;let l=t.createGain();l.gain.value=.35,a.connect(s),o.connect(l).connect(s),s.connect(c).connect(this.gains.motor),a.start(),o.start(),this.engine={osc:a,osc2:o,filt:s,g:c};let u=t.createGain();u.gain.value=0;for(let e of[392,494]){let n=t.createOscillator();n.type=`square`,n.frequency.value=e,n.connect(u),n.start()}let d=t.createBiquadFilter();d.type=`lowpass`,d.frequency.value=1800,u.connect(d).connect(this.gains.motor),this.hornNode={g:u}}noiseBuffer(e){let t=e.createBuffer(1,e.sampleRate*2,e.sampleRate),n=t.getChannelData(0),r=0;for(let e=0;e<n.length;e++){let t=Math.random()*2-1;r=r*.6+t*.4,n[e]=r}return t}applyVolumes(){if(!this.ctx)return;let e=this.ctx.currentTime;this.gains.master.gain.setTargetAtTime(this.muted?0:this.volumes.master,e,.1);for(let t of[`motor`,`ambiente`,`interface`])this.gains[t].gain.setTargetAtTime(this.volumes[t],e,.1)}setVisible(e){this.ctx&&(!e&&this.ctx.state===`running`?(this.ctx.suspend(),this.hiddenSuspended=!0):e&&this.hiddenSuspended&&(this.ctx.resume(),this.hiddenSuspended=!1))}click(){if(!this.ctx)return;let e=this.ctx,t=e.createOscillator(),n=e.createGain();t.frequency.value=880,t.type=`triangle`,n.gain.setValueAtTime(.18,e.currentTime),n.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.08),t.connect(n).connect(this.gains.interface),t.start(),t.stop(e.currentTime+.1)}chime(){if(!this.ctx)return;let e=this.ctx;[660,880,1175].forEach((t,n)=>{let r=e.createOscillator(),i=e.createGain();r.frequency.value=t,r.type=`sine`;let a=e.currentTime+n*.11;i.gain.setValueAtTime(1e-4,a),i.gain.exponentialRampToValueAtTime(.2,a+.02),i.gain.exponentialRampToValueAtTime(1e-4,a+.5),r.connect(i).connect(this.gains.interface),r.start(a),r.stop(a+.55)})}thud(e){if(!this.ctx)return;let t=this.ctx,n=t.createOscillator(),r=t.createGain();n.frequency.setValueAtTime(120,t.currentTime),n.frequency.exponentialRampToValueAtTime(40,t.currentTime+.25),r.gain.setValueAtTime(Math.min(.6,e*.06),t.currentTime),r.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.3),n.connect(r).connect(this.gains.motor),n.start(),n.stop(t.currentTime+.32)}door(){if(!this.ctx)return;let e=this.ctx,t=e.createOscillator(),n=e.createGain();t.type=`square`,t.frequency.setValueAtTime(90,e.currentTime),n.gain.setValueAtTime(.15,e.currentTime),n.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.12),t.connect(n).connect(this.gains.motor),t.start(),t.stop(e.currentTime+.14)}indicatorTick(e,t){if(!this.ctx||!e)return;let n=Math.floor(t*2.6*2);if(n===this.lastTick)return;this.lastTick=n;let r=this.ctx,i=r.createOscillator(),a=r.createGain();i.type=`square`,i.frequency.value=n%2?1800:1400,a.gain.setValueAtTime(.04,r.currentTime),a.gain.exponentialRampToValueAtTime(1e-4,r.currentTime+.03),i.connect(a).connect(this.gains.interface),i.start(),i.stop(r.currentTime+.04)}update(e){if(!this.ctx||!this.engine)return;let t=this.ctx.currentTime,n=this.engine,r=(e.rpm-e.idle)/Math.max(1,e.red-e.idle),i=e.base*(.6+r*3.2);n.osc.frequency.setTargetAtTime(i,t,.05),n.osc2.frequency.setTargetAtTime(i*.5,t,.05),n.filt.frequency.setTargetAtTime(300+r*1600+e.throttle*800*e.harsh,t,.08),n.g.gain.setTargetAtTime(e.engineOn?(.08+e.throttle*.12+r*.06)*(e.interior?.6:1):0,t,.15);let a=Math.max(0,1-Math.max(0,e.coast)/450)*(1-Math.min(1,e.height/150))*(e.interior?.25:1);this.ocean.g.gain.setTargetAtTime(a*(.18+.1*Math.sin(t*.35)),t,.4),this.wind.g.gain.setTargetAtTime((.02+Math.min(1,e.height/120)*.1+Math.min(.25,e.speed/150))*(e.interior?.3:1),t,.5),this.wind.filt.frequency.setTargetAtTime(300+e.speed*8,t,.5),this.rain.g.gain.setTargetAtTime(e.rain*.12*(e.interior?.5:1),t,.6),this.city.g.gain.setTargetAtTime(e.urban*.1*(e.interior?.3:1),t,.8),this.hornNode.g.gain.setTargetAtTime(e.horn?.12:0,t,.02)}},i_=class e{constructor(e=1500,t=()=>Date.now()){X(this,`now`,void 0),X(this,`balance`,void 0),X(this,`owned`,new Set),X(this,`rentals`,new Map),X(this,`history`,[]),X(this,`seen`,new Set),X(this,`seq`,0),this.now=t,this.balance=e}newTxId(){return`tx-${this.now().toString(36)}-${(this.seq++).toString(36)}`}apply(e){return this.seen.has(e.id)?{ok:!1,error:`Transação duplicada ignorada.`}:Number.isFinite(e.amount)?this.balance+e.amount<0?{ok:!1,error:`Saldo insuficiente.`}:(this.seen.add(e.id),this.balance=Math.round((this.balance+e.amount)*100)/100,this.history.push(e),this.history.length>200&&this.history.shift(),{ok:!0,tx:e}):{ok:!1,error:`Valor inválido.`}}reward(e,t,n=this.newTxId()){return this.apply({id:n,kind:`recompensa`,amount:Math.abs(e),label:t,at:this.now()})}pay(e,t,n=this.newTxId()){return this.apply({id:n,kind:`servico`,amount:-Math.abs(e),label:t,at:this.now()})}buy(e,t=this.newTxId()){if(this.owned.has(e.id))return{ok:!1,error:`Já possui este veículo.`};let n=this.apply({id:t,kind:`compra`,amount:-e.price,label:`Compra: ${e.name}`,at:this.now(),ref:e.id});return n.ok&&(this.owned.add(e.id),this.rentals.delete(e.id)),n}rent(e,t,n=6e4,r=this.newTxId()){if(!Number.isInteger(t)||t<1||t>24)return{ok:!1,error:`Período de aluguer inválido (1 a 24 h).`};if(this.owned.has(e.id))return{ok:!1,error:`Já possui este veículo.`};if(this.rentals.has(e.id))return{ok:!1,error:`Já tem um aluguer ativo deste veículo.`};let i=this.apply({id:r,kind:`aluguer`,amount:-e.rentPerHour*t,label:`Aluguer ${t} h: ${e.name}`,at:this.now(),ref:e.id});return i.ok&&this.rentals.set(e.id,{vehicleId:e.id,until:this.now()+t*n,txId:r}),i}returnRental(e,t=6e4,n=this.newTxId()){let r=this.rentals.get(e.id);if(!r)return{ok:!1,error:`Não existe aluguer ativo.`};let i=Math.max(0,Math.floor((r.until-this.now())/t));return this.rentals.delete(e.id),i===0?{ok:!0,tx:null}:this.apply({id:n,kind:`devolucao`,amount:i*e.rentPerHour,label:`Devolução: ${e.name} (${i} h)`,at:this.now(),ref:e.id})}tick(){let e=[];for(let[t,n]of this.rentals)n.until<=this.now()&&(this.rentals.delete(t),e.push(t));return e}canUse(e,t){return t||this.owned.has(e)||this.rentals.has(e)}serialize(){return{v:1,balance:this.balance,owned:[...this.owned],rentals:[...this.rentals.values()],seen:[...this.seen].slice(-500)}}static restore(t,n){if(!t||t.v!==1||!Number.isFinite(t.balance)||t.balance<0)throw Error(`Gravação inválida`);let r=new e(t.balance,n);return t.owned.forEach(e=>r.owned.add(e)),t.rentals.forEach(e=>r.rentals.set(e.vehicleId,e)),t.seen.forEach(e=>r.seen.add(e)),r}},a_=e=>`${e.toLocaleString(`pt-PT`,{minimumFractionDigits:0,maximumFractionDigits:2})} €`,o_={quality:`equilibrado`,master:.8,motor:.7,ambiente:.7,interface:.6,muted:!1,sensitivity:1,invertY:!1,touchScale:1,touchOpacity:.6,lefty:!1,steerArrows:!0,arrowsRight:!1,dynRes:!1,dynResV2:!0,showPerf:!1,timeScale:1,autoGearbox:!0},$=(e,t=``,n=``)=>{let r=document.createElement(e);return t&&(r.className=t),n&&(r.innerHTML=n),r},s_=class{constructor(e,t,n,r,i){X(this,`h`,void 0),X(this,`input`,void 0),X(this,`root`,void 0),X(this,`screen`,null),X(this,`hud`,void 0),X(this,`touch`,void 0),X(this,`toasts`,void 0),X(this,`promptEl`,void 0),X(this,`mapEl`,null),X(this,`fade`,void 0),X(this,`minimapCanvas`,void 0),X(this,`compassCanvas`,void 0),X(this,`els`,{}),X(this,`settings`,void 0),X(this,`state`,`loading`),X(this,`returnTo`,`menu`),X(this,`isTouch`,void 0),X(this,`resetTouch`,()=>{}),this.h=t,this.input=n,this.root=e,this.settings=r,this.isTouch=i,i&&document.body.classList.add(`touch`),this.hud=$(`div`),this.hud.id=`hud`,this.hud.classList.add(`hidden`),this.hud.innerHTML=`
      <div class="tl"><div class="chip"><span class="lbl">Saldo</span><span data-k="money"></span></div>
        <div class="chip"><span class="lbl">Hora</span><span data-k="clock"></span> <span class="lbl" data-k="weather"></span></div>
        <div class="chip" data-k="place"></div><div class="chip hidden" id="mission"></div><div id="perf" class="hidden"></div></div>
      <div class="tr"><button class="hud-btn" data-a="pause" aria-label="Pausa">❚❚ Pausa</button><button class="hud-btn" data-a="map" aria-label="Mapa">🗺 Mapa</button><div class="chip" data-k="cam"></div></div>
      <div id="compass"><canvas width="840" height="68"></canvas></div>
      <div id="minimap"><canvas width="380" height="380"></canvas></div>
      <div id="speedo" class="hidden"><div class="small" data-k="vname"></div><div class="v" data-k="speed">0</div><div class="u">km/h</div>
        <div class="g"><span class="ind" data-k="il">◀</span><span>Mudança <b data-k="gear">1</b> <span class="small" data-k="box"></span></span><span class="ind" data-k="ir">▶</span></div>
        <div class="g small"><span data-k="lights">Luzes: desligadas</span><span data-k="hz"></span></div></div>
      <div id="prompt" class="hidden"></div>`,this.root.appendChild(this.hud),this.hud.querySelectorAll(`[data-k]`).forEach(e=>this.els[e.dataset.k]=e),this.hud.querySelector(`[data-a=pause]`).addEventListener(`click`,()=>{this.h.uiClick(),this.showPause()}),this.hud.querySelector(`[data-a=map]`).addEventListener(`click`,()=>{this.h.uiClick(),this.h.openMap()}),this.minimapCanvas=this.hud.querySelector(`#minimap canvas`),this.compassCanvas=this.hud.querySelector(`#compass canvas`),this.promptEl=this.hud.querySelector(`#prompt`),this.toasts=$(`div`),this.toasts.id=`toasts`,this.root.appendChild(this.toasts),this.fade=$(`div`),this.fade.id=`fade`,this.root.appendChild(this.fade),this.touch=this.buildTouch(),this.applyCssSettings()}setScreen(e,t=!1){var n;if((n=this.screen)==null||n.remove(),this.screen=null,this.input.clearAll(),e){let n=$(`div`,`screen`+(t?` clear`:``));n.appendChild(e),this.root.appendChild(n),this.screen=n;let r=n.querySelector(`button`);r==null||r.focus({preventScroll:!0})}}showLoading(e,t){if(this.state=`loading`,!this.screen||!this.screen.querySelector(`[data-loading]`)){let e=$(`div`,`panel`,`<h1 class="title">${Bd}</h1><p class="subtitle">A preparar ${Hd}…</p>
        <div class="progress" data-loading><div></div></div><div class="small" data-lt></div>`);this.setScreen(e)}this.screen.querySelector(`.progress > div`).style.width=`${Math.round(e*100)}%`,this.screen.querySelector(`[data-lt]`).textContent=t}showError(e){let t=$(`div`,`panel`,`<h2>Não foi possível iniciar</h2><p>${e}</p><p class="small">Requisitos: navegador recente com WebGL2 (Safari 15+, Chrome/Edge/Firefox atuais).</p>`),n=$(`button`,`btn primary`,`Tentar novamente`);n.onclick=()=>location.reload(),t.appendChild(n),this.setScreen(t)}showMenu(){this.state=`menu`,this.hud.classList.add(`hidden`),this.touch.classList.add(`hidden`);let e=$(`div`,`panel`,`<h1 class="title">${Bd}</h1><p class="subtitle">${Vd}</p>`),t=$(`div`,`menu-col`),n=(e,n,r=`btn`)=>{let i=$(`button`,r,e);return i.onclick=()=>{this.h.uiClick(),n()},t.appendChild(i),i};n(`Jogar`,()=>this.h.play(),`btn primary`);let r=n(`Continuar gravação`,()=>{this.h.load()?this.h.play():this.toast(`Não existe gravação válida.`,`err`)});r.disabled=!this.h.hasSave(),Kd.length&&n(`Região: ${Hd} — mudar`,()=>this.showRegions()),n(`Definições`,()=>{this.returnTo=`menu`,this.showSettings()}),n(`Ajuda e controlos`,()=>{this.returnTo=`menu`,this.showHelp()}),n(`Modo leve (3D sem WebGL)`,()=>this.h.play2d()),n(`Créditos e licenças`,()=>{this.returnTo=`menu`,this.showCredits()}),e.appendChild(t),e.appendChild($(`p`,`small`,`Jogo original. Dinheiro exclusivamente virtual: euros do jogo, sem valor real. Sem compras reais, apostas ou publicidade. O progresso só é gravado se escolher “Gravar”.`)),this.setScreen(e)}showRegions(){let e=$(`div`,`panel`,`<h2>Escolher região</h2><p>Cada região é um mundo real em 3D. Também pode viajar entre elas de avião, nos aeroportos (o dinheiro e os veículos vão consigo).</p>`),t=$(`div`,`menu-col`);for(let e of Kd){let n=e.id===Pd,r=$(`button`,n?`btn primary`:`btn`,`${e.name}${e.country?` (${e.country})`:``}${n?` (atual)`:``}`);r.onclick=()=>{if(this.h.uiClick(),n)this.showMenu();else{try{sessionStorage.setItem(Od,e.id)}catch(e){}location.replace(location.pathname+`?zona=`+encodeURIComponent(e.id)+location.hash)}},t.appendChild(r)}let n=$(`button`,`btn`,`Voltar`);n.onclick=()=>{this.h.uiClick(),this.showMenu()},t.appendChild(n),e.appendChild(t),this.setScreen(e)}startPlaying(){var e;this.state=`playing`,this.setScreen(null),this.hud.classList.remove(`hidden`),this.touch.classList.toggle(`hidden`,!this.isTouch),(e=this.mapEl)==null||e.remove(),this.mapEl=null}showPause(){var e;if(this.state!==`playing`&&this.state!==`map`&&this.state!==`catalog`)return;(e=this.mapEl)==null||e.remove(),this.mapEl=null,this.state=`paused`,this.touch.classList.add(`hidden`);let t=$(`div`,`panel`,`<h2>Pausa</h2>`),n=$(`div`,`menu-col`),r=(e,t,r=`btn`)=>{let i=$(`button`,r,e);i.onclick=()=>{this.h.uiClick(),t()},n.appendChild(i)};r(`Retomar`,()=>this.h.resume(),`btn primary`),r(`Mapa`,()=>this.h.openMap()),r(`Gravar progresso`,()=>{this.h.save()}),r(`Definições`,()=>{this.returnTo=`pause`,this.showSettings()}),r(`Ajuda e controlos`,()=>{this.returnTo=`pause`,this.showHelp()}),r(`Sair para o menu principal`,()=>this.confirm(`Sair para o menu? O progresso não gravado desta sessão perde-se.`,()=>this.h.quitToMenu()),`btn danger`),t.appendChild(n),this.setScreen(t,!0)}back(){this.returnTo===`pause`?(this.state=`playing`,this.showPause()):this.showMenu()}showSettings(){this.state=`dialog`;let e=this.settings,t=$(`div`,`panel`,`<h2>Definições</h2>`);t.appendChild($(`h3`,``,`Gráficos`));let n=$(`div`,`seg`);for(let t of Object.values(fg)){let r=$(`button`,e.quality===t.id?`on`:``,t.label);r.onclick=()=>{this.h.uiClick(),e.quality=t.id,e.qualityManual=!0,n.querySelectorAll(`button`).forEach(e=>e.classList.remove(`on`)),r.classList.add(`on`),this.h.settingsChanged(e,`quality`)},n.appendChild(r)}t.appendChild(n),t.appendChild($(`p`,`small`,`Baixo: sem sombras, menor distância e densidade de árvores. Ultra: sombras 4K, reflexos e máxima distância. Edifícios e estradas existem em todos os perfis.`));let r=(n,r,i,a,o)=>{let s=$(`div`,`row`);s.appendChild($(`label`,``,n));let c=$(`input`);c.type=`range`,c.min=String(i),c.max=String(a),c.step=String(o),c.value=String(e[r]),c.setAttribute(`aria-label`,n),c.oninput=()=>{e[r]=Number(c.value),this.applyCssSettings(),this.h.settingsChanged(e,r)},s.appendChild(c),t.appendChild(s)},i=(n,r)=>{let i=$(`div`,`row`);i.appendChild($(`label`,``,n));let a=$(`input`);a.type=`checkbox`,a.checked=!!e[r],a.setAttribute(`aria-label`,n),a.onchange=()=>{e[r]=a.checked,this.applyCssSettings(),this.h.settingsChanged(e,r)},i.appendChild(a),t.appendChild(i)};i(`Mostrar desempenho (FPS, memória)`,`showPerf`),i(`Modo desempenho (baixa a resolução quando o jogo fica lento; desligado = gráficos sempre nítidos)`,`dynRes`),t.appendChild($(`h3`,``,`Som`)),i(`Silêncio`,`muted`),r(`Volume geral`,`master`,0,1,.05),r(`Motor`,`motor`,0,1,.05),r(`Ambiente`,`ambiente`,0,1,.05),r(`Interface`,`interface`,0,1,.05),t.appendChild($(`h3`,``,`Controlos`)),r(`Sensibilidade da câmara`,`sensitivity`,.1,2.5,.1),i(`Inverter eixo vertical`,`invertY`),i(`Caixa automática`,`autoGearbox`),r(`Tamanho dos botões táteis`,`touchScale`,.7,1.5,.05),r(`Opacidade dos botões táteis`,`touchOpacity`,.2,1,.05),i(`Comandos táteis para canhotos`,`lefty`),i(`Setas de direção ao conduzir (em vez do joystick)`,`steerArrows`),i(`Setas de direção do lado direito (pedais à esquerda)`,`arrowsRight`),t.appendChild($(`h3`,``,`Mundo`)),r(`Velocidade do tempo (dia/noite)`,`timeScale`,0,10,.5);let a=$(`div`,`row`);a.appendChild($(`label`,``,`Hora do dia`));let o=$(`div`,`seg`);for(let[e,t]of[[`Manhã`,8.5],[`Meio-dia`,13],[`Pôr do sol`,18.45],[`Noite`,23]]){let n=$(`button`,``,e);n.onclick=()=>{this.h.uiClick(),this.h.setTime(t),this.toast(`Hora alterada: ${e}`)},o.appendChild(n)}a.appendChild(o),t.appendChild(a);let s=$(`div`,`row`);s.appendChild($(`label`,``,`Chuva`));let c=$(`input`);c.type=`checkbox`,c.checked=this.h.rainOn(),c.onchange=()=>this.h.setRain(c.checked),s.appendChild(c),t.appendChild(s),t.appendChild($(`h3`,``,`Gravação`));let l=$(`div`,`seg`),u=$(`button`,``,`Apagar gravação`);u.onclick=()=>this.confirm(`Apagar a gravação local?`,()=>{this.h.deleteSave(),this.toast(`Gravação apagada.`)});let d=$(`button`,``,`Reiniciar todos os dados`);d.onclick=()=>this.confirm(`Reiniciar todos os dados do jogo? Apaga a gravação, o dinheiro, os veículos e as definições deste dispositivo. O jogo recomeça do início.`,()=>{this.h.resetAll()}),l.appendChild(u),l.appendChild(d),t.appendChild(l),t.appendChild($(`p`,`small`,`As definições ficam guardadas neste dispositivo. O progresso de jogo só é guardado quando escolhe “Gravar progresso”.`));let f=$(`button`,`btn primary`,`Voltar`);f.style.marginTop=`16px`,f.onclick=()=>{this.h.uiClick(),this.back()},t.appendChild(f),this.setScreen(t,this.returnTo===`pause`)}showHelp(){this.state=`dialog`;let e=(e,t)=>`<div>${e.map(e=>`<span class="kbd">${e}</span>`).join(``)} ${t}</div>`,t=$(`div`,`panel wide`,`<h2>Ajuda e controlos</h2>
      <h3>Teclado e rato</h3><div class="grid2">
      ${e([`W`,`A`,`S`,`D`],`Andar / conduzir (setas também)`)}${e([`Shift`],`Correr`)}${e([`Espaço`],`Saltar / travão de mão`)}
      ${e([`E`],`Entrar/sair do veículo, interagir`)}${e([`C`],`Mudar câmara`)}${e([`Rato`],`Arrastar para olhar · roda para zoom`)}
      ${e([`H`],`Buzina`)}${e([`L`],`Luzes`)}${e([`I`],`Ligar/desligar o motor`)}${e([`Z`,`X`],`Pisca esquerdo/direito`)}${e([`V`],`Quatro piscas`)}
      ${e([`G`],`Caixa automática/manual`)}${e([`R`,`Q`],`Subir/descer mudança (manual)`)}${e([`M`],`Mapa`)}${e([`K`],`Fotografia`)}${e([`Esc`,`P`],`Pausa`)}</div>
      <h3>iPad e ecrãs táteis</h3><p class="small">Joystick à esquerda para andar/conduzir, arraste o lado direito para rodar a câmara. Botões: Entrar, Saltar/Travão de mão, Correr, Câmara, Luzes, Motor (ligar/desligar), Buzina, os três piscas (esquerdo, quatro piscas, direito) e pedais (Acelerar/Travar) quando conduz. Ao conduzir, as setas ◀ ▶ viram o volante; nas Definições pode trocá-las de lado, voltar ao joystick e ajustar o tamanho e a opacidade dos botões. A câmara interior (botão Câmara) mostra o carro por dentro, à altura dos olhos.</p>
      <h3>Objetivos</h3><p class="small">Descubra monumentos (recompensa em €), aceite entregas na Central de Entregas Foz, tome um café no Café Mar Largo e compre ou alugue veículos no Stand Atlântico. Tire fotografias com <span class="kbd">K</span>. Marque destinos no mapa.</p>
      <h3>Estado das regiões</h3>${_f.map(e=>`<div class="row"><span>${e.name}</span><span class="small">${e.estado}</span></div>`).join(``)}`),n=$(`button`,`btn primary`,`Voltar`);n.style.marginTop=`16px`,n.onclick=()=>{this.h.uiClick(),this.back()},t.appendChild(n),this.setScreen(t,this.returnTo===`pause`)}showCredits(){this.state=`dialog`;let e=$(`div`,`panel`,`<h2>Créditos e licenças</h2>
      <p>${zd} — jogo original. Código, modelos procedimentais, texturas e sons gerados pelo próprio jogo.</p>
      <p class="small">Motor 3D: three.js (licença MIT). Céu: shader Sky dos exemplos three.js (MIT).</p>
      <p class="small">Direitos de autor: jogo não oficial e sem fins comerciais. Os veículos, marcas, lojas e empresas do jogo são fictícios e qualquer semelhança com marcas reais é coincidência; o dinheiro é virtual. Código e modelos 3D originais.</p>
      <p class="small">Geografia real: estradas, pegadas de edifícios, água, uso e cobertura do solo, árvores, candeeiros e locais a partir do Overture Maps Foundation (lançamento 2026-11-18), que inclui dados © colaboradores OpenStreetMap, disponibilizados sob a Open Database License (ODbL). Relevo: modelo digital SRTM (NASA), em mosaicos Terrarium. Alturas e estilos dos edifícios são estimados; não é um levantamento cartográfico e não deve ser usado para navegação.</p>
      <p class="small">Exteriores públicos estilizados; interiores e estabelecimentos são fictícios. Nomes de veículos e marcas são fictícios. Moeda exclusivamente virtual.</p>`),t=$(`button`,`btn primary`,`Voltar`);t.onclick=()=>{this.h.uiClick(),this.back()},e.appendChild(t),this.setScreen(e)}confirm(e,t,n=`Confirmar`){let r=$(`div`,`confirm`),i=$(`div`,`panel`,`<p>${e}</p>`),a=$(`div`,`seg`),o=$(`button`,`btn primary`,n),s=$(`button`,`btn`,`Cancelar`);o.onclick=()=>{this.h.uiClick(),r.remove(),t()},s.onclick=()=>{this.h.uiClick(),r.remove()},a.append(o,s),i.appendChild(a),r.appendChild(i),this.root.appendChild(r),o.focus()}showMap(){var e;this.state=`map`,this.setScreen(null),this.touch.classList.add(`hidden`),(e=this.mapEl)==null||e.remove();let t=$(`div`);t.id=`mapview`,t.innerHTML=`<div class="bar"><h2 style="margin:0">Mapa — ${Hd}</h2><span class="small">Toque/clique para marcar destino · arraste para mover · roda/pinça para zoom</span>
      <span style="flex:1"></span><button class="btn" data-a="center">Centrar</button><button class="btn" data-a="clear">Limpar destino</button><button class="btn primary" data-a="close">Fechar (M)</button></div>
      <div class="wrap"><canvas></canvas><div class="side"></div><div class="attrib">Dados: © colaboradores OpenStreetMap (ODbL) via Overture Maps · relevo SRTM/Terrarium · não usar para navegação</div></div>`,this.root.appendChild(t),this.mapEl=t;let n=t.querySelector(`canvas`),r=t.querySelector(`.side`);r.innerHTML=`<b>Legenda</b>
      <div class="legend-i"><span class="dot" style="background:#f2b705"></span>Monumento / local a descobrir</div>
      <div class="legend-i"><span class="dot" style="background:#3fb950"></span>Já descoberto</div>
      <div class="legend-i"><span class="dot" style="background:#2bb3c0"></span>Café, stand, entregas</div>
      <div class="legend-i"><span class="dot" style="background:#a855f7"></span>Destino marcado / missão</div>
      <div class="legend-i"><span style="color:#2a5bd7;font-weight:800;width:14px;display:inline-block;text-align:center">➤</span>Sentido único (aproxime o mapa para ver as setas)</div>
      <h3>Regiões</h3>${_f.map(e=>`<div class="legend-i" style="justify-content:space-between"><span>${e.name}</span></div><div class="small" style="margin-bottom:6px">${e.estado}</div>`).join(``)}`;let i=()=>{let e=n.getBoundingClientRect(),t=Math.min(2,window.devicePixelRatio||1);n.width=e.width*t,n.height=e.height*t,this.h.drawMap(n,!0)};requestAnimationFrame(i),t.querySelector(`[data-a=close]`).addEventListener(`click`,()=>{this.h.uiClick(),this.h.resume()}),t.querySelector(`[data-a=center]`).addEventListener(`click`,()=>{this.h.uiClick(),this.h.centerMap(),i()}),t.querySelector(`[data-a=clear]`).addEventListener(`click`,()=>{this.h.uiClick(),this.h.clearWaypoint(),i()});let a=new Map,o=0,s=0;n.addEventListener(`pointerdown`,e=>{if(n.setPointerCapture(e.pointerId),a.set(e.pointerId,{x:e.clientX,y:e.clientY}),o=0,a.size===2){let[e,t]=[...a.values()];s=Math.hypot(e.x-t.x,e.y-t.y)}}),n.addEventListener(`pointermove`,e=>{let t=a.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,a.size===2){let[e,t]=[...a.values()],n=Math.hypot(e.x-t.x,e.y-t.y);s&&this.h.mapPan(0,0,n/s),s=n,o+=10}else o+=Math.abs(n)+Math.abs(r),this.h.mapPan(n,r,1);i()});let c=e=>{if(a.has(e.pointerId)&&a.size===1&&o<6&&e.type===`pointerup`){let t=n.getBoundingClientRect();this.h.mapClick(e.clientX-t.left,e.clientY-t.top,t.width,t.height),i()}a.delete(e.pointerId),a.size<2&&(s=0)};n.addEventListener(`pointerup`,c),n.addEventListener(`pointercancel`,c),n.addEventListener(`lostpointercapture`,c),n.addEventListener(`wheel`,e=>{e.preventDefault(),this.h.mapPan(0,0,e.deltaY>0?.85:1.18),i()},{passive:!1}),window.addEventListener(`resize`,i,{once:!0})}showCatalog(){this.state=`catalog`,this.touch.classList.add(`hidden`);let e=$(`div`,`panel wide`),t=()=>{e.innerHTML=`<h2>Stand Atlântico — catálogo de veículos</h2><p class="small">Saldo: <b>${a_(this.h.balance())}</b> · Moeda exclusivamente virtual. Aluguer: 1 h de jogo = 1 minuto real. Devolução antecipada reembolsa as horas completas não usadas.</p>`;let n=$(`div`,`cards`);for(let e of Xg)n.appendChild(this.vehicleCard(e,t));e.appendChild(n);let r=$(`button`,`btn primary`,`Fechar`);r.style.marginTop=`16px`,r.onclick=()=>{this.h.uiClick(),this.h.resume()},e.appendChild(r)};t(),this.setScreen(e,!0)}vehicleCard(e,t){let n=this.h.vehicleStatus(e.id),r=$(`div`,`card`);r.innerHTML=`<div class="nm">${e.name} ${n.owned?`<span class="badge">Seu</span>`:n.rented?`<span class="badge">Alugado até ${n.until}</span>`:n.free?`<span class="badge">Gratuito</span>`:``}</div>
      <div class="ct">${e.categoryLabel} · ${e.seats} lugares</div>
      <div class="st"><span>Vel. máx.</span><span>${Math.round(e.maxSpeed*3.6)} km/h</span><span>Comprimento</span><span>${e.length.toFixed(1)} m</span><span>Aceleração</span><span>${`●`.repeat(Math.round(e.accel/1.4))}</span><span>Mudanças</span><span>${e.gears}</span></div>
      <div class="pr">${n.free?`Gratuito`:`${a_(e.price)} · aluguer ${a_(e.rentPerHour)}/h`}</div>`;let i=$(`div`,`acts`),a=(e,t,n=`btn`)=>{let r=$(`button`,n,e);return r.onclick=()=>{this.h.uiClick(),t()},i.appendChild(r),r};if((n.free||n.owned||n.rented)&&a(`Levantar veículo`,()=>this.h.spawn(e.id),`btn primary`),!n.free&&!n.owned){if(a(`Comprar`,()=>this.confirm(`Comprar <b>${e.name}</b> por <b>${a_(e.price)}</b>? Saldo após compra: ${a_(this.h.balance()-e.price)}.`,()=>{this.h.buy(e.id),t()},`Comprar`)),n.rented)a(`Devolver`,()=>this.confirm(`Devolver <b>${e.name}</b> agora?`,()=>{this.h.returnRental(e.id),t()},`Devolver`));else{let n=$(`select`);n.setAttribute(`aria-label`,`Horas de aluguer`);for(let t of[1,2,4,8,24]){let r=$(`option`);r.value=String(t),r.textContent=`${t} h · ${a_(t*e.rentPerHour)}`,n.appendChild(r)}i.appendChild(n),a(`Alugar`,()=>{let r=Number(n.value);this.confirm(`Alugar <b>${e.name}</b> durante <b>${r} h</b> por <b>${a_(r*e.rentPerHour)}</b>?`,()=>{this.h.rent(e.id,r),t()},`Alugar`)})}}return r.appendChild(i),r}dialog(e,t,n){this.state=`catalog`,this.touch.classList.add(`hidden`);let r=$(`div`,`panel`,`<h2>${e}</h2><div>${t}</div>`),i=$(`div`,`menu-col`);i.style.marginTop=`14px`,n.length>6&&(i.style.maxHeight=`52vh`,i.style.overflowY=`auto`,i.style.touchAction=`pan-y`,i.style.paddingRight=`6px`);for(let e of n){let t=$(`button`,e.primary?`btn primary`:`btn`,e.label);t.onclick=()=>{this.h.uiClick(),e.fn()},i.appendChild(t)}let a=$(`button`,`btn`,`Fechar`);a.onclick=()=>{this.h.uiClick(),this.h.resume()},i.appendChild(a),r.appendChild(i),this.setScreen(r,!0)}toast(e,t=``){let n=$(`div`,`toast `+t,e);for(this.toasts.appendChild(n),setTimeout(()=>n.remove(),3800);this.toasts.children.length>4;)this.toasts.firstChild.remove()}setPrompt(e){e?(this.promptEl.innerHTML=e,this.promptEl.classList.remove(`hidden`)):this.promptEl.classList.add(`hidden`)}updateHud(e){var t,n,r,i;let a=this.els;a.money.textContent=a_(e.money),a.clock.textContent=e.clock,a.weather.textContent=e.weather,a.place.textContent=e.place,a.cam.textContent=`Câmara: ${_g[e.camMode]}`,this.hud.classList.toggle(`cam-int`,e.inVehicle&&e.camMode===`interior`),this.hud.querySelector(`#speedo`).classList.toggle(`hidden`,!e.inVehicle),e.inVehicle&&(a.speed.textContent=String(Math.round(e.speed)),a.gear.textContent=e.gear,a.box.textContent=e.auto?`auto`:`manual`,a.vname.textContent=e.vehicleName,a.il.classList.toggle(`on`,e.indL||e.hazard),a.ir.classList.toggle(`on`,e.indR||e.hazard),a.lights.textContent=`${e.engine?``:`Motor desligado · `}Luzes: ${e.lights?`ligadas`:`desligadas`}`,a.hz.textContent=e.hazard?`4 piscas`:``);let o=this.hud.querySelector(`#mission`);o.classList.toggle(`hidden`,!e.mission),e.mission&&(o.innerHTML=e.mission);let s=this.hud.querySelector(`#perf`);s.classList.toggle(`hidden`,!e.perf),e.perf&&(s.textContent=e.perf),this.touch.querySelectorAll(`[data-car]`).forEach(t=>t.classList.toggle(`hidden`,!e.inVehicle||t.dataset.arrow!==void 0&&!this.settings.steerArrows)),(t=this.touch.querySelector(`.joy`))==null||t.classList.toggle(`hidden`,e.inVehicle&&this.settings.steerArrows),this.touch.querySelectorAll(`[data-foot]`).forEach(t=>t.classList.toggle(`hidden`,e.inVehicle)),(n=this.touch.querySelector(`[data-t=lights]`))==null||n.classList.toggle(`on`,e.lights),(r=this.touch.querySelector(`[data-t=engine]`))==null||r.classList.toggle(`on`,e.engine),(i=this.touch.querySelector(`[data-t=hazard]`))==null||i.classList.toggle(`on`,e.hazard)}drawCompass(e,t){let n=this.compassCanvas,r=n.getContext(`2d`),i=n.width,a=n.height;r.clearRect(0,0,i,a),r.font=`bold 22px system-ui, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`;let o=i/(Math.PI*1.2),s=[[0,`N`],[Math.PI/4,`NE`],[Math.PI/2,`E`],[3*Math.PI/4,`SE`],[Math.PI,`S`],[-3*Math.PI/4,`SO`],[-Math.PI/2,`O`],[-Math.PI/4,`NO`]];for(let[t,n]of s){let s=t-Ld-e;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;let c=i/2+s*o;r.fillStyle=n===`N`?`#f2b705`:`#eef3f8`,r.fillText(n,c,a/2)}for(let n of t){let t=n.angle-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;Math.abs(t)>Math.PI*.6||(r.fillStyle=n.color,r.beginPath(),r.arc(i/2+t*o,a-8,6,0,Math.PI*2),r.fill())}r.fillStyle=`#fff`,r.fillRect(i/2-1.5,0,3,10)}applyCssSettings(){let e=document.documentElement.style;e.setProperty(`--touch-scale`,String(this.settings.touchScale)),e.setProperty(`--touch-opacity`,String(this.settings.touchOpacity)),document.body.classList.toggle(`lefty`,this.settings.lefty),document.body.classList.toggle(`steer-on`,this.settings.steerArrows),document.body.classList.toggle(`arrows-right`,this.settings.arrowsRight)}buildTouch(){let e=$(`div`);e.id=`touch`,e.classList.add(`hidden`),e.innerHTML=`<div class="zone-look"></div><div class="joy"><div class="knob"></div></div>
      <div class="tbtns">
        <div class="tb" data-t="interact">Entrar<br>Sair</div><div class="tb" data-t="jump">Saltar</div><div class="tb" data-t="camera">Câmara</div>
        <div class="tb" data-t="sprint" data-foot>Correr</div><div class="tb hidden" data-t="horn" data-car>Buzina</div><div class="tb hidden" data-t="lights" data-car>Luzes</div><div class="tb hidden" data-t="engine" data-car>Motor</div><div class="tb" data-t="photo" data-foot>Foto</div>
        <div class="indrow"><div class="tb hidden" data-t="indL" data-car>◀<br>Pisca</div><div class="tb hidden" data-t="hazard" data-car>4 piscas</div><div class="tb hidden" data-t="indR" data-car>Pisca<br>▶</div></div>
      </div>
      <div class="steer"><div class="tb hidden" data-t="left" data-car data-arrow>◀</div><div class="tb hidden" data-t="right" data-car data-arrow>▶</div></div>
      <div class="pedals"><div class="tb hidden" data-t="brake" data-car>Travar<br>Ré</div><div class="tb hidden" data-t="throttle" data-car>Acelerar</div></div>`,this.root.appendChild(e);let t=[];e.querySelectorAll(`.tb`).forEach(e=>{let n=e.dataset.t,r=new Set,i=t=>{t.preventDefault(),t.stopPropagation(),r.add(t.pointerId);try{e.setPointerCapture(t.pointerId)}catch(e){}this.input.press(n),e.style.transform=`scale(0.93)`},a=t=>{r.delete(t.pointerId)&&(r.size||(this.input.release(n),e.style.transform=``))};e.addEventListener(`pointerdown`,i),e.addEventListener(`pointerup`,a),e.addEventListener(`pointercancel`,a),e.addEventListener(`lostpointercapture`,a),window.addEventListener(`pointerup`,a),window.addEventListener(`pointercancel`,a),t.push(()=>{r.clear(),this.input.release(n),e.style.transform=``})});let n=e.querySelector(`.joy`),r=n.querySelector(`.knob`),i=-1,a=0,o=0,s=()=>{i=-1,this.input.joy.x=0,this.input.joy.y=0,this.input.joy.active=!1,r.style.transform=``};n.addEventListener(`pointerdown`,e=>{if(i!==-1)return;e.preventDefault(),i=e.pointerId;try{n.setPointerCapture(e.pointerId)}catch(e){}let t=n.getBoundingClientRect();a=t.left+t.width/2,o=t.top+t.height/2,this.input.joy.active=!0,c(e)});let c=e=>{if(e.pointerId!==i)return;let t=n.getBoundingClientRect().width/2,s=(e.clientX-a)/t,c=(e.clientY-o)/t,l=Math.hypot(s,c);l>1&&(s/=l,c/=l);let u=.18,d=e=>{let t=Math.abs(e);return t<u?0:Math.sign(e)*((t-u)/.8200000000000001)**1.6};this.input.joy.x=d(s),this.input.joy.y=-d(c),r.style.transform=`translate(${s*t*.6}px, ${c*t*.6}px)`};n.addEventListener(`pointermove`,c);let l=e=>{e.pointerId===i&&s()};n.addEventListener(`pointerup`,l),n.addEventListener(`pointercancel`,l),n.addEventListener(`lostpointercapture`,l),window.addEventListener(`pointerup`,l),window.addEventListener(`pointercancel`,l);let u=e.querySelector(`.zone-look`),d=-1,f=0,p=0;u.addEventListener(`pointerdown`,e=>{if(d===-1){e.preventDefault(),d=e.pointerId,f=e.clientX,p=e.clientY;try{u.setPointerCapture(e.pointerId)}catch(e){}}}),u.addEventListener(`pointermove`,e=>{if(e.pointerId!==d)return;let t=this.settings.sensitivity*.0016;this.input.look.dx+=(e.clientX-f)*t,this.input.look.dy+=(e.clientY-p)*t*(this.settings.invertY?-1:1),f=e.clientX,p=e.clientY});let m=e=>{e.pointerId===d&&(d=-1)};u.addEventListener(`pointerup`,m),u.addEventListener(`pointercancel`,m),u.addEventListener(`lostpointercapture`,m);let h=()=>{s(),d=-1,t.forEach(e=>e()),this.input.clearAll()};return window.addEventListener(`blur`,h),document.addEventListener(`visibilitychange`,h),window.addEventListener(`orientationchange`,h),this.resetTouch=h,e}};function c_(e,t,n,r,i,a,o,s,c,l){let u=[[Math.sin(n),Math.cos(n)],[Math.cos(n),-Math.sin(n)]],d=[[Math.sin(s),Math.cos(s)],[Math.cos(s),-Math.sin(s)]],f=e-a,p=t-o,m=1/0,h=0,g=0;for(let[e,t]of[...u,...d]){let n=r*Math.abs(u[0][0]*e+u[0][1]*t)+i*Math.abs(u[1][0]*e+u[1][1]*t),a=c*Math.abs(d[0][0]*e+d[0][1]*t)+l*Math.abs(d[1][0]*e+d[1][1]*t),o=f*e+p*t,s=n+a-Math.abs(o);if(s<=0)return null;if(s<m){m=s;let n=o<0?-1:1;h=e*n,g=t*n}}return{x:h*m,z:g*m}}var l_=250,u_=class{constructor(e,t){X(this,`base`,null),X(this,`baseRect`,{x:0,z:0,w:1,h:1}),X(this,`bgrid`,new Map),X(this,`rgrid`,new Map);for(let e of t){let t=`${Math.floor(e.x/l_)},${Math.floor(e.z/l_)}`,n=this.bgrid.get(t);n||this.bgrid.set(t,n=[]),n.push(e)}for(let t of e.roads){let e=new Set;for(let n of t.pts){let r=`${Math.floor(n.x/l_)},${Math.floor(n.z/l_)}`;if(e.has(r))continue;e.add(r);let i=this.rgrid.get(r);i||this.rgrid.set(r,i=[]),i.push(t)}}try{this.makeBase()}catch(e){this.base=null}}makeBase(){if(typeof document>`u`)return;let e=cp(),t=e.height,n=document.createElement(`canvas`);n.width=t.nx,n.height=t.nz;let r=n.getContext(`2d`),i=r.createImageData(t.nx,t.nz),a=i.data,o=t.data;for(let n=0;n<t.nz;n++)for(let r=0;r<t.nx;r++){let i=n*t.nx+r,s=o[i],c=t.x0+r*t.step,l=t.z0+n*t.step,u,d,f;if(s<.05){let e=Math.min(1,-s/22);u=70-e*40,d=130-e*60,f=170-e*45}else{let n=rp(e.cover,c,l,`sand`),r=rp(e.cover,c,l,`forest`),a=rp(e.cover,c,l,`grass`),s=rp(e.cover,c,l,`paved`),p=rp(e.cover,c,l,`farm`),m=rp(e.cover,c,l,`pond`),h=rp(e.cover,c,l,`scrub`);u=196,d=206,f=168;let g=(e,t)=>{u+=(e[0]-u)*t,d+=(e[1]-d)*t,f+=(e[2]-f)*t};g([214,206,160],p*.8),g([168,200,130],a),g([150,170,120],h*.8),g([118,150,100],r*.9),g([226,222,214],s*.8),g([238,222,176],n),g([90,150,185],m);let _=o[Math.min(t.nx*t.nz-1,i+1)]-o[Math.max(0,i-1)],v=o[Math.min(t.nx*t.nz-1,i+t.nx)]-o[Math.max(0,i-t.nx)],y=Math.max(.72,Math.min(1.15,1+(-_+v)*.035));u*=y,d*=y,f*=y}a[i*4]=u,a[i*4+1]=d,a[i*4+2]=f,a[i*4+3]=255}r.putImageData(i,0,0),this.base=n,this.baseRect={x:t.x0-t.step/2,z:t.z0-t.step/2,w:t.nx*t.step,h:t.nz*t.step}}draw(e,t,n,r,i,a,o,s,c={}){var l;e.save(),e.fillStyle=`#28567a`,e.fillRect(0,0,t,n),e.translate(t/2,n/2),e.rotate(o),e.scale(a,a),e.translate(-r,-i),this.base&&(e.imageSmoothingEnabled=!!c.smooth||a<.2,e.drawImage(this.base,this.baseRect.x,this.baseRect.z,this.baseRect.w,this.baseRect.h),e.imageSmoothingEnabled=!0);let u=Math.hypot(t,n)/a/2+40,d=Math.floor((r-u)/l_),f=Math.floor((r+u)/l_),p=Math.floor((i-u)/l_),m=Math.floor((i+u)/l_),h=(t,n)=>{e.beginPath();for(let i=d;i<=f;i++)for(let a=p;a<=m;a++){var r;for(let o of(r=this.bgrid.get(`${i},${a}`))==null?[]:r){let r=o.poly;e.moveTo(r[0].x+t,r[0].z+n);for(let i=1;i<r.length;i++)e.lineTo(r[i].x+t,r[i].z+n);e.closePath()}}},g=()=>{a<=.18||(c.detail&&(e.fillStyle=`rgba(30,25,20,0.28)`,h(1.6,1.6),e.fill()),e.fillStyle=c.detail?`#d8c9b4`:`#b9ab98`,h(0,0),e.fill(),c.detail&&(e.strokeStyle=`#8f8170`,e.lineWidth=Math.max(.25,1/a),e.stroke()))};c.detail||g();let _=new Set;for(let e=d;e<=f;e++)for(let t=p;t<=m;t++)for(let n of(l=this.rgrid.get(`${e},${t}`))==null?[]:l)_.add(n);let v=a<.12;e.lineCap=`round`,e.lineJoin=`round`;for(let t of[0,1])for(let n of _){let r=n.def.kind;if(r===`pedonal`&&(v||t===0)||(r===`terra`||r===`servico`)&&v)continue;if(r===`ferrovia`){t===1&&(e.strokeStyle=`#5b5550`,e.setLineDash([10/a,8/a]),e.lineWidth=Math.max(2/a,3),this.stroke(e,n),e.setLineDash([]));continue}let i=r===`via`||r===`avenida`;e.strokeStyle=t===0?`#7d7466`:r===`via`?`#f7c45a`:r===`avenida`?`#fff3c8`:n.bridge?`#f2c14e`:r===`terra`?`#d9c7a3`:r===`pedonal`?`#efe6da`:`#ffffff`;let o=r===`pedonal`?1/a:(i?3.2:2)/a;e.lineWidth=Math.max(t===0?o+1.4/a:o,(n.halfW*2+(t===0?2.5:0))*(r===`pedonal`?.6:1)),this.stroke(e,n)}if(a>.35){let t=Math.max(28,90/a),n=Math.max(2.2,5/a);e.fillStyle=`#2a5bd7`;for(let r of _)if(!(!r.def.oneway||!r.drivable||r.length<12))for(let i=Math.min(t/2,r.length/2);i<r.length;i+=t){let t=r.pts,a=0;for(;a<t.length-2&&t[a+1].s<i;)a++;let o=t[a],s=t[a+1],c=s.s>o.s?(i-o.s)/(s.s-o.s):0,l=o.x+(s.x-o.x)*c,u=o.z+(s.z-o.z)*c,d=o.tx,f=o.tz;e.beginPath(),e.moveTo(l+d*n,u+f*n),e.lineTo(l-d*n*.8-f*n*.7,u-f*n*.8+d*n*.7),e.lineTo(l-d*n*.35,u-f*n*.35),e.lineTo(l-d*n*.8+f*n*.7,u-f*n*.8-d*n*.7),e.closePath(),e.fill()}}if(c.detail&&g(),c.route&&c.route.length>1){let t=()=>{e.beginPath(),c.route.forEach((t,n)=>n?e.lineTo(t.x,t.z):e.moveTo(t.x,t.z))};e.strokeStyle=`#3b0d6b`,e.lineWidth=Math.max(7/a,9),t(),e.stroke(),e.strokeStyle=`#b06cff`,e.lineWidth=Math.max(4.5/a,6),t(),e.stroke()}e.restore();let y=(e,s)=>{let c=(e-r)*a,l=(s-i)*a,u=Math.cos(o),d=Math.sin(o);return{x:t/2+c*u-l*d,y:n/2+c*d+l*u}};if(c.labels){e.font=`italic 600 11px system-ui, sans-serif`,e.fillStyle=`rgba(20,40,60,0.85)`;for(let r of cp().places.labels){if(r.k!==`beach`&&r.k!==`park`&&r.k!==`viewpoint`)continue;let i=y(r.p[0],r.p[1]);i.x<0||i.y<0||i.x>t||i.y>n||e.fillText(r.n,i.x+4,i.y)}}let b=c.hideMarkers?s:[...pf.map(e=>({x:e.pos.x,z:e.pos.z,color:`#f2b705`,label:e.name,kind:`landmark`})),...hf.map(e=>({x:e.pos.x,z:e.pos.z,color:`#2bb3c0`,label:e.name,kind:`poi`})),...s];e.font=`600 12px system-ui, sans-serif`;for(let r of b){let i=y(r.x,r.z);if(i.x<-20||i.y<-20||i.x>t+20||i.y>n+20)continue;if(r.kind===`player`){var x;e.save(),e.translate(i.x,i.y),e.rotate(o-((x=r.yaw)==null?0:x)+Math.PI),e.fillStyle=`#ffffff`,e.strokeStyle=`#0b1724`,e.lineWidth=2,e.beginPath(),e.moveTo(0,-11),e.lineTo(8,9),e.lineTo(0,4),e.lineTo(-8,9),e.closePath(),e.fill(),e.stroke(),e.restore();continue}if(r.kind===`car`){e.fillStyle=r.color,e.fillRect(i.x-2,i.y-2,4,4);continue}let a=r.kind===`waypoint`||r.kind===`mission`?7:5;if(e.beginPath(),e.arc(i.x,i.y,a,0,Math.PI*2),e.fillStyle=r.done?`#3fb950`:r.color,e.fill(),e.lineWidth=2,e.strokeStyle=`#0b1724`,e.stroke(),c.labels&&r.label){e.fillStyle=`rgba(8,16,26,0.75)`;let t=e.measureText(r.label).width;e.fillRect(i.x+8,i.y-9,t+8,18),e.fillStyle=`#fff`,e.fillText(r.label,i.x+12,i.y+4)}}return y}stroke(e,t){e.beginPath();let n=t.pts;e.moveTo(n[0].x,n[0].z);for(let t=1;t<n.length;t++)e.lineTo(n[t].x,n[t].z);e.stroke()}},d_=e=>!!e.def.roundabout||/^rotunda\b/i.test(e.def.name)||e.def.oneway&&e.a===e.b,f_={via:1.6,avenida:1.3,rua:1,servico:.4,terra:.2,pedonal:1,ferrovia:0},p_=class{constructor(){X(this,`a`,[])}get size(){return this.a.length}push(e,t){let n=this.a;n.push([e,t]);let r=n.length-1;for(;r>0;){let e=r-1>>1;if(n[e][0]<=n[r][0])break;[n[e],n[r]]=[n[r],n[e]],r=e}}pop(){let e=this.a,t=e[0],n=e.pop();if(e.length){e[0]=n;let t=0;for(;;){let n=2*t+1,r=n+1,i=t;if(n<e.length&&e[n][0]<e[i][0]&&(i=n),r<e.length&&e[r][0]<e[i][0]&&(i=r),i===t)break;[e[i],e[t]]=[e[t],e[i]],t=i}}return t}},m_=class{constructor(e){X(this,`net`,void 0),X(this,`ids`,new Map),X(this,`pos`,[]),X(this,`adj`,{carro:[],pe:[]}),X(this,`splits`,new Map),X(this,`reachTo`,{carro:new Set,pe:new Set}),X(this,`reachFrom`,{carro:new Set,pe:new Set}),X(this,`strict`,{carro:new Set,pe:new Set}),this.net=e;let t=e=>{let t=this.pos.length;return this.pos.push({x:e.x,z:e.z}),this.adj.carro.push([]),this.adj.pe.push([]),t},n=(e,n)=>{let r=this.ids.get(e);return r===void 0&&(r=t(n),this.ids.set(e,r)),r},r=e.roads.filter(e=>e.def.kind!==`ferrovia`&&e.pts.length>=2&&e.length>.5);for(let e of r)this.splits.set(e,[{s:0,id:n(e.a,e.pts[0])},{s:e.length,id:n(e.b,e.pts[e.pts.length-1])}]);for(let t of r)for(let n of[0,1]){let r=n?t.pts[t.pts.length-1]:t.pts[0],i=e.nearest(r.x,r.z,1,!0,e=>e!==t&&this.splits.has(e)&&(e.drivable===t.drivable||!e.drivable||!t.drivable));if(!i||i.d+i.road.halfW>Math.max(2,i.road.halfW+.5)||i.s<1||i.s>i.road.length-1)continue;let a=this.ids.get(n?t.b:t.a),o=this.splits.get(i.road);o.some(e=>e.id===a)||o.push({s:i.s,id:a})}for(let e of r){let t=this.splits.get(e);t.sort((e,t)=>e.s-t.s);for(let n=0;n+1<t.length;n++){let r=t[n],i=t[n+1];if(r.id===i.id||i.s-r.s<.01)continue;let a=i.s-r.s;if(e.drivable){let t=a/f_[e.def.kind];this.adj.carro[r.id].push({to:i.id,road:e,s0:r.s,s1:i.s,cost:t}),e.def.oneway||this.adj.carro[i.id].push({to:r.id,road:e,s0:i.s,s1:r.s,cost:t})}e.def.kind!==`via`&&(this.adj.pe[r.id].push({to:i.id,road:e,s0:r.s,s1:i.s,cost:a}),this.adj.pe[i.id].push({to:r.id,road:e,s0:i.s,s1:r.s,cost:a}))}}{let e=new Uint16Array(this.pos.length);for(let t=0;t<this.pos.length;t++)for(let n of this.adj.carro[t])e[t]++,e[n.to]++;for(let t=0;t<this.pos.length;t++)for(let n of this.adj.carro[t])e[n.to]>=5&&(n.cost+=25)}this.mainComponent(`carro`,r.filter(e=>e.drivable)),this.mainComponent(`pe`,r.filter(e=>e.def.kind!==`via`))}mainComponent(e,t){var n;let r=this.adj[e],i=this.pos.length,a=(n=t.filter(e=>e.def.kind===`avenida`&&e.drivable).sort((e,t)=>t.length-e.length)[0])==null?t[0]:n,o=this.splits.get(a)[0].id,s=Array.from({length:i},()=>[]);for(let e=0;e<i;e++)for(let t of r[e])s[t.to].push(e);let c=e=>{let t=new Uint8Array(i),n=[o];for(t[o]=1;n.length;){let r=n.pop();for(let i of e(r))t[i]||(t[i]=1,n.push(i))}return t},l=c(e=>r[e].map(e=>e.to)),u=c(e=>s[e]);for(let n of t){let t=this.splits.get(n);t.some(e=>l[e.id])&&this.reachTo[e].add(n),t.some(e=>u[e.id])&&this.reachFrom[e].add(n),t.every(e=>l[e.id]&&u[e.id])&&this.strict[e].add(n)}}snap(e,t,n,r,i){let a=i===0?null:i===2?this.strict[n]:r===`to`?this.reachTo[n]:this.reachFrom[n],o=e=>(n===`carro`?e.drivable:e.def.kind!==`via`)&&this.splits.has(e)&&(!a||a.size===0||a.has(e)),s=this.net.nearest(e,t,60,!0,o),c=s?{road:s.road,s:s.s}:(()=>{let n=this.net.nearestAny(e,t,!0,o);return{road:n.road,s:n.road.pts[n.seg].s}})(),l=this.splits.get(c.road),u=0;for(;u<l.length-2&&l[u+1].s<c.s;)u++;return{...c,lo:l[u],hi:l[u+1]}}slice(e,t,n){let r=[],i=t=>{let n=e.pts,r=0;for(;r<n.length-2&&n[r+1].s<t;)r++;let i=n[r],a=n[r+1],o=a.s>i.s?Math.min(1,Math.max(0,(t-i.s)/(a.s-i.s))):0;return{x:i.x+(a.x-i.x)*o,z:i.z+(a.z-i.z)*o}};if(r.push(i(t)),n>=t)for(let i of e.pts)i.s>t&&i.s<n&&r.push({x:i.x,z:i.z});else for(let i=e.pts.length-1;i>=0;i--){let a=e.pts[i];a.s<t&&a.s>n&&r.push({x:a.x,z:a.z})}return r.push(i(n)),r}find(e,t,n){var r,i;let a=(r=(i=this.findOnce(e,t,n,0))==null?this.findOnce(e,t,n,1):i)==null?this.findOnce(e,t,n,2):r;if(a&&n===`carro`&&a.pts.length>2){let e=a.pts[a.pts.length-2],n=Math.hypot(e.x-t.x,e.z-t.z);if(n>40){var o;let r=(o=this.findOnce(e,t,`pe`,0))==null?this.findOnce(e,t,`pe`,2):o;r&&r.length<(n>150?n*4:n*2.5+30)&&(a=this.join(a,r))}}return a}join(e,t){var n;let r=[...e.pts.slice(0,-1),...t.pts.slice(1)],i=[0];for(let e=1;e<r.length;e++)i.push(i[e-1]+Math.hypot(r[e].x-r[e-1].x,r[e].z-r[e-1].z));let a=(n=i[e.pts.length-2])==null?e.length:n;return{pts:r,cum:i,length:i[i.length-1],steps:[...e.steps,...t.steps.map(e=>({...e,at:e.at+a}))],pieces:[...e.pieces,...t.pieces]}}findOnce(e,t,n,r){let i=this.snap(e.x,e.z,n,`from`,r),a=this.snap(t.x,t.z,n,`to`,r),o=this.adj[n],s=e=>n===`carro`?f_[e.def.kind]:1,c=e=>n===`carro`&&e.def.oneway,l=[];if(i.road===a.road&&i.lo===a.lo&&(!c(i.road)||a.s>=i.s))l.push({road:i.road,s0:i.s,s1:a.s});else{let e=this.pos.length,n=e,r=e+1,u=new Float64Array(e+2).fill(1/0),d=new Int32Array(e+2).fill(-1),f=Array(e+2).fill(null),p=n=>{let r=n<e?this.pos[n]:t;return Math.hypot(r.x-t.x,r.z-t.z)/1.6},m=new p_,h=(e,t)=>{u[e]+t.cost<u[t.to]&&(u[t.to]=u[e]+t.cost,d[t.to]=e,f[t.to]=t,m.push(u[t.to]+p(t.to),t.to))};u[n]=0,h(n,{to:i.hi.id,road:i.road,s0:i.s,s1:i.hi.s,cost:(i.hi.s-i.s)/s(i.road)}),c(i.road)||h(n,{to:i.lo.id,road:i.road,s0:i.s,s1:i.lo.s,cost:(i.s-i.lo.s)/s(i.road)});let g=new Map;for(g.set(a.lo.id,{to:r,road:a.road,s0:a.lo.s,s1:a.s,cost:(a.s-a.lo.s)/s(a.road)}),c(a.road)||g.set(a.hi.id,{to:r,road:a.road,s0:a.hi.s,s1:a.s,cost:(a.hi.s-a.s)/s(a.road)});m.size;){let[,t]=m.pop();if(t===r)break;if(t>=e)continue;let n=g.get(t);n&&h(t,n);for(let e of o[t])h(t,e)}if(u[r]===1/0)return null;let _=[];for(let e=r;e!==n&&e>=0;e=d[e]){let t=f[e];t&&_.push(t)}_.reverse(),l=_.map(t=>({road:t.road,s0:t.s0,s1:t.s1,to:t.to<e?t.to:void 0}))}let u=[{x:e.x,z:e.z}],d=[];for(let e of l){var f;if(!(Math.abs(e.s1-e.s0)<.01&&l.length>1)){d.length&&d[d.length-1].road===e.road||d.push({idx:u.length,road:e.road,rbPieces:0}),d_(e.road)&&e.to!==void 0&&(f=this.adj.carro[e.to])!=null&&f.some(e=>!d_(e.road))&&d[d.length-1].rbPieces++;for(let t of this.slice(e.road,e.s0,e.s1)){let e=u[u.length-1];Math.hypot(t.x-e.x,t.z-e.z)>.3&&u.push(t)}}}u.push({x:t.x,z:t.z});let p=[0];for(let e=1;e<u.length;e++)p.push(p[e-1]+Math.hypot(u[e].x-u[e-1].x,u[e].z-u[e-1].z));let m=[],h=(e,t)=>{let n=e,r=t?p[e]-15:p[e]+15;if(t)for(;n>0&&p[n]>r;)n--;else for(;n<u.length-1&&p[n]<r;)n++;let i=t?u[n]:u[e],a=t?u[e]:u[n],o=Math.hypot(a.x-i.x,a.z-i.z)||1;return{x:(a.x-i.x)/o,z:(a.z-i.z)/o}},g=0,_=-1;for(let e=1;e<d.length;e++){let t=d[e].idx;if(t<=0||t>=u.length-1)continue;if(d_(d[e].road)){_<0&&(_=p[t]),g+=d[e].rbPieces;continue}if(_>=0){m.push({name:d[e].road.def.name,at:_,turn:`rotunda`,exit:Math.max(1,g)}),_=-1,g=0;continue}let n=h(t,!0),r=h(t,!1),i=n.x*r.z-n.z*r.x,a=n.x*r.x+n.z*r.z,o=Math.atan2(i,a)*180/Math.PI,s=d[e].road.def.name&&d[e].road.def.name===d[e-1].road.def.name,c=Math.abs(o);if(c<25||s&&c<60)continue;let l=o>0,f=c>150?`retorno`:c<50?l?`ligeiramente à direita`:`ligeiramente à esquerda`:l?`direita`:`esquerda`;m.push({name:d[e].road.def.name,at:p[t],turn:f})}return{pts:u,cum:p,length:p[p.length-1],steps:m,pieces:l}}};function h_(e,t,n=0){let r={along:0,off:1/0,idx:0},i=Math.max(0,n-20),a=Math.min(e.pts.length-1,n+400);for(let n=i;n<a;n++){let i=e.pts[n],a=e.pts[n+1],o=a.x-i.x,s=a.z-i.z,c=o*o+s*s||1,l=Math.max(0,Math.min(1,((t.x-i.x)*o+(t.z-i.z)*s)/c)),u=Math.hypot(i.x+o*l-t.x,i.z+s*l-t.z);u<r.off&&(r={along:e.cum[n]+Math.sqrt(c)*l,off:u,idx:n})}return r}var g_=Wd+`save-v3`,__=Wd+`settings-v2`;function v_(e=[]){try{for(let t=localStorage.length-1;t>=0;t--){let n=localStorage.key(t);n&&Gd(n)&&!e.includes(n)&&localStorage.removeItem(n)}}catch(e){}}v_([g_,__]);var y_=6e4,b_=class{constructor(e,t){var n,r,i;X(this,`canvas`,void 0),X(this,`uiRoot`,void 0),X(this,`lastHudT`,-1),X(this,`gpsFail`,null),X(this,`engineHintT`,-10),X(this,`renderer`,void 0),X(this,`scene`,new Kn),X(this,`camera`,new _s(62,1,.2,9e3)),X(this,`composer`,null),X(this,`input`,new xd),X(this,`loop`,new yd(1/60,5)),X(this,`net`,void 0),X(this,`layout`,void 0),X(this,`colliders`,new Om),X(this,`parkedSliding`,new Set),X(this,`manifest`,void 0),X(this,`loader`,void 0),X(this,`terrain`,void 0),X(this,`M`,void 0),X(this,`sky`,void 0),X(this,`ocean`,void 0),X(this,`rain`,new dg(6e3)),X(this,`rig`,new vg(this.camera)),X(this,`player`,new Ag({...Tg(sf(12)),hair:3810836,hairStyle:`curto`,build:0,glasses:!1,sleeves:`curtas`,legs:`calcas`,shirt:4020864,pants:2765894,shoes:0xe9e6e0,skin:0xeac09a,height:1})),X(this,`cars`,[]),X(this,`driving`,null),X(this,`traffic`,void 0),X(this,`peds`,void 0),X(this,`marks`,void 0),X(this,`interior`,void 0),X(this,`inInterior`,!1),X(this,`audio`,new r_),X(this,`wallet`,new i_(1500)),X(this,`ui`,void 0),X(this,`map`,void 0),X(this,`settings`,void 0),X(this,`q`,void 0),X(this,`discovered`,new Set),X(this,`photographed`,new Set),X(this,`delivery`,null),X(this,`waypoint`,null),X(this,`router`,void 0),X(this,`gps`,null),X(this,`mapView`,{x:0,z:0,scale:.35}),X(this,`time`,0),X(this,`paused`,!0),X(this,`transition`,null),X(this,`streetLights`,[]),X(this,`lampMap`,null),X(this,`lampOf`,[]),X(this,`frameTimes`,[]),X(this,`lastFrame`,performance.now()),X(this,`fps`,0),X(this,`bloom`,null),X(this,`lastMinimap`,0),X(this,`interactCooldown`,0),X(this,`contextLost`,!1),X(this,`netFail`,0),X(this,`netDelay`,0),X(this,`hornHeld`,!1),X(this,`started`,!1),X(this,`spawnPoint`,{x:0,z:0}),X(this,`debugCam`,null),X(this,`photoMode`,!1),X(this,`lastPlace`,``),X(this,`spawnInfo`,{px:0,pz:0,yaw:0,cx:0,cz:0,cyaw:0}),X(this,`buildGate`,Promise.resolve()),X(this,`alpha`,1),X(this,`playerPrev`,{x:0,y:0,z:0,yaw:0,ok:!1}),X(this,`runway`,null),X(this,`rawDt`,0),X(this,`arrival`,yp()),X(this,`flight`,null),X(this,`landingSpot`,null),X(this,`dynScale`,1),X(this,`dynT`,0),X(this,`dynAcc`,0),X(this,`dynN`,0),this.canvas=e,this.uiRoot=t;let a=matchMedia(`(pointer: coarse)`).matches||`ontouchstart`in window,o=this.loadSettings(),s=mg(a,navigator.deviceMemory);this.settings=o==null?{...o_,quality:s}:o,o&&!o.qualityManual&&pg.indexOf(o.quality)>pg.indexOf(s)&&(this.settings.quality=s),o&&!/"dynResV2"/.test((n=localStorage.getItem(__))==null?``:n)&&(this.settings.dynRes=!1,this.settings.dynResV2=!0);let c=new URLSearchParams(location.search),l=c.get(`qualidade`);l&&l in fg&&(this.settings.quality=l),this.netFail=Number((r=c.get(`falha`))==null?0:r),this.netDelay=Number((i=c.get(`lento`))==null?0:i),this.q=fg[this.settings.quality],this.ui=new s_(t,this.uiHandlers(),this.input,this.settings,a)}async boot(){var e,t;let n=async(e,t)=>{this.ui.showLoading(e,t),await new Promise(e=>setTimeout(e,0))};await n(.02,`A verificar WebGL2…`);let r=this.canvas.getContext(`webgl2`,{antialias:!0,powerPreference:`high-performance`});if(!r){try{sessionStorage.setItem(Wd+`figueira-modo`,`2d`)}catch(e){}location.hash=`modo=2d`,location.reload();return}this.renderer=new td({canvas:this.canvas,context:r,antialias:!0}),Qh(this.renderer.capabilities.maxTextureSize),this.renderer.toneMapping=7,this.renderer.toneMappingExposure=.6,this.renderer.outputColorSpace=Ke,this.renderer.shadowMap.type=1,this.canvas.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.contextLost=!0,this.ui.toast(`Contexto gráfico perdido — a recuperar…`,`err`)}),this.canvas.addEventListener(`webglcontextrestored`,()=>{this.contextLost=!1,this.onContextRestored()}),this.scene.fog=new Gn(0xaec4da,900,16e3),this.scene.add(this.camera),await n(.04,`A descarregar dados reais: ${Ud} (relevo, edifícios, estradas)…`);try{let e=await hp(mp(Id,{fail:this.netFail*.3,delay:this.netDelay}),(e,t)=>{this.ui.showLoading(.04+e*.08,`A descarregar dados reais: ${t}…`)});sp(e),yf(e.places)}catch(e){console.error(e),this.ui.showError(`Não foi possível carregar os dados do mapa. Verifique a ligação e recarregue a página.`);return}await n(.13,`A traçar ${(e=(t=cp().roads.roads)==null?void 0:t.length)==null?``:e} estradas reais e pontes…`),this.net=new Cm,cp().roads.roads=[],this.router=new m_(this.net);{let e=pf.find(e=>e.id===`relogio`),t=e&&this.net.nearest(e.pos.x,e.pos.z,60,!1,e=>e.cars&&e.def.promenade);if(e&&t){let n=t.road.sidewalk+9-4.5,r=t.road.pts[t.seg],i=t.road.pts[Math.min(t.seg+1,t.road.pts.length-1)],a=r.x+(i.x-r.x)*t.t,o=r.z+(i.z-r.z)*t.t,s=a-e.pos.x,c=o-e.pos.z,l=Math.hypot(s,c);if(t.d>n&&l>1){let r=(t.d-n)/l;e.pos={x:e.pos.x+s*r,z:e.pos.z+c*r}}}}await n(.2,`A colocar ${cp().buildings.length.toLocaleString(`pt-PT`)} edifícios reais…`),this.layout=Up(this.net);for(let e of this.layout.buildings)this.colliders.add({kind:`poly`,x:e.x,z:e.z,r:Math.hypot(e.w,e.d)/2+3,pts:e.poly,y0:e.baseY-3,y1:e.topY+2});for(let e of this.layout.trees)this.colliders.add({kind:`circle`,x:e.x,z:e.z,r:e.kind===`palm`?.3:.35,y0:-50,y1:400});for(let e of this.layout.lamps)this.colliders.add({kind:`circle`,x:e.x,z:e.z,r:.15,y0:-50,y1:400});this.lampMap=new Xh(this.layout.lamps);for(let e of this.layout.benches)this.colliders.add({kind:`box`,x:e.x,z:e.z,hx:.85,hz:.25,angle:e.angle,y0:-50,y1:400});this.chooseSpawn(),await n(.3,`A validar manifesto de setores…`),this.manifest=zm(this.layout.sectors);let i=Bm(this.manifest);if(i.length&&console.warn(`Manifesto com erros`,i),await n(.36,`A gerar texturas (fachadas, azulejos, calçada)…`),Um(!this.ui.isTouch&&(this.settings.quality===`alto`||this.settings.quality===`ultra`)?512:256),this.M=ag(),await n(.46,`A preparar céu e oceano…`),this.sky=new cg(this.scene,this.renderer),this.ocean=new ug(lg(16),this.q.oceanSegments),this.scene.add(this.ocean.mesh,this.rain.mesh),Z!=null&&Z.inland){this.ocean.mesh.visible=!1;let e=vf,t=1/0;for(let n=0;n<=80;n++){let r=n/80,i=e.minX+(e.maxX-e.minX)*r,a=e.minZ+(e.maxZ-e.minZ)*r;t=Math.min(t,this.net.ground(i,e.minZ+5),this.net.ground(i,e.maxZ-5),this.net.ground(e.minX+5,a),this.net.ground(e.maxX-5,a))}let n=new G(new So(9e4,9e4),new J({color:0x9a8f68,roughness:1}));n.rotation.x=-Math.PI/2,n.position.set((e.minX+e.maxX)/2,t-1.5,(e.minZ+e.maxZ)/2),n.receiveShadow=!0,n.name=`planicie`,this.scene.add(n)}await n(.56,`A modelar terreno…`),this.terrain=new Fh(this.net,this.M.terrain),this.scene.add(this.terrain.group),this.terrain.buildAllNear(gf.pos.x,gf.pos.z,this.q.terrainLodBias),await n(.7,`A construir estradas, ponte e marcos…`),this.marks=zh(this.net,this.M,this.colliders,this.layout.buildings),this.scene.add(this.marks.group),this.scene.add(mm(this.net,this.colliders));{let e=hf.find(e=>e.kind===`aeroporto`),t=new Ln;if(t.name=`aeroporto`,this.runway=Op(this.net,this.colliders,t,!!Z,e?e.pos:null),this.scene.add(t),this.arrival&&e){let t=Math.sin(e.heading),n=Math.cos(e.heading),r=e.pos.x+t*8,i=e.pos.z+n*8,a=this.net.nearest(r,i,40,!1,e=>e.cars),o=r+t*6,s=i+n*6,c=e.heading+Math.PI/2;if(a){let e=a.road.pts[a.seg],t=a.side||1,n=Math.max(1.5,a.road.halfW-1.3);o=e.x-e.tz*t*n,s=e.z+e.tx*t*n,c=Math.atan2(e.tx,e.tz)}this.spawnInfo={px:r,pz:i,yaw:e.heading,cx:o,cz:s,cyaw:c},gf.pos={x:r,z:i}}}this.interior=Wh(this.M,this.colliders,hf.find(e=>e.kind===`cafe`).pos),this.scene.add(this.interior.group),this.traffic=new e_(this.net,this.marks.trafficLights),this.peds=new n_(this.net),this.scene.add(this.traffic.group,this.peds.group),this.map=new u_(this.net,this.layout.buildings),await n(.78,`A carregar a primeira zona…`),this.loader=new Vm(this.manifest,(e,t)=>this.loadSector(e.id,t),(e,t)=>{this.scene.remove(t.group),t.dispose(),this.colliders.removeOwner(`veg:${e}`)},{concurrency:2,maxAttempts:5,radius:this.q.sectorRadius,hysteresis:300,now:()=>performance.now()}),this.loader.update(gf.pos.x,gf.pos.z);let a=performance.now();for(;performance.now()-a<2e4;){let e=this.loader.stats,t=Math.max(1,e.loaded+e.loading+e.queued);if(await n(.78+.2*(e.loaded/t),`A carregar a primeira zona… ${e.loaded}/${t} setores`),e.loading===0&&e.queued===0)break;await new Promise(e=>setTimeout(e,30))}let o=this.spawnInfo;this.spawnPoint={x:o.px,z:o.pz},this.player.pos.set(o.px,this.net.surface(o.px,o.pz),o.pz),this.player.yaw=o.yaw,this.scene.add(this.player.model.root),this.spawnCar(`lince`,o.cx,o.cz,o.cyaw,!0),this.rig.yaw=this.player.yaw;for(let e=0;e<12;e++){let e=new xs(0xffd7a0,0,26,1.6);e.visible=!1,this.scene.add(e),this.streetLights.push(e)}Sd(this.input,this.canvas,{sensitivity:()=>this.settings.sensitivity,invertY:()=>this.settings.invertY,onAnyGesture:()=>this.audio.unlock()}),window.addEventListener(`resize`,()=>this.resize()),document.addEventListener(`visibilitychange`,()=>{this.audio.setVisible(!document.hidden),document.hidden&&this.ui.state===`playing`&&this.ui.showPause()}),window.addEventListener(`pagehide`,()=>this.audio.setVisible(!1)),this.uiRoot.addEventListener(`pointerdown`,()=>this.audio.unlock(),{capture:!0}),this.applyQuality(!0),this.resize();try{this.renderer.compile(this.scene,this.camera)}catch(e){}this.loader.opts.concurrency=1,await n(1,`Pronto.`),this.arrival?this.showArrival():this.ui.showMenu(),this.started=!0,this.renderer.setAnimationLoop(()=>this.frame()),window.__game=this,window.__lm=pf}chooseSpawn(){this.spawnInfo=Tm(this.net),gf.pos={x:this.spawnInfo.px,z:this.spawnInfo.pz}}loadSector(e,t){let n=this.buildGate.then(()=>new Promise(e=>requestAnimationFrame(()=>e())));return this.buildGate=n.catch(()=>void 0),new Promise((r,i)=>{let a=()=>{if(t.cancelled)i(Error(`cancelado`));else if(this.netFail>0&&Math.random()<this.netFail)i(Error(`falha simulada`));else try{let t=Dh(this.layout.sectors.get(e),this.M,this.net,{treeDensity:this.q.treeDensity,detail:this.q.detail});this.scene.add(t.group),this.colliders.removeOwner(`veg:${e}`);for(let n of t.veg)n.kind!==`bush`&&this.colliders.add({kind:`circle`,x:n.x,z:n.z,r:.35,y0:-50,y1:400},`veg:${e}`);r(t)}catch(e){i(e)}};setTimeout(()=>{n.then(a)},this.netDelay+1)})}spawnCar(e,t,n,r,i=!1){let a=Zg(e),o=new Kg(a,a.colors[0],`${a.id.slice(0,2).toUpperCase()}-26-FZ`),s=new qg(a);s.place(t,n,r,this.net.surface(t,n)),s.automatic=this.settings.autoGearbox;let c={def:()=>a,id:e,model:o,phys:s,lights:!1,engine:!0,indL:!1,indR:!1,hazard:!1,free:i||!!a.free,waterTime:0};return this.scene.add(o.root),this.cars.push(c),o.update(s,0,0,{lights:!1,indL:!1,indR:!1,hazard:!1,dash:!1}),c}removeCar(e){this.driving!==e&&(this.scene.remove(e.model.root),e.model.dispose(),this.cars=this.cars.filter(t=>t!==e))}frame(){let e=performance.now();this.rawDt=Math.min(.5,Math.max(0,(e-this.lastFrame)/1e3));let t=Math.min(.1,(e-this.lastFrame)/1e3);if(this.lastFrame=e,this.frameTimes.push(t*1e3),this.frameTimes.length>240&&this.frameTimes.shift(),this.fps=this.fps*.95+1/Math.max(t,1e-4)*.05,this.contextLost)return;let n=this.ui.state===`playing`;this.paused=!n,this.handleGlobalKeys();let r=!1;n&&(this.adaptResolution(t),this.alpha=this.loop.advance(t,e=>{this.savePrev(),this.tick(e),r=!0}).alpha),this.time+=t,tg.uTime.value=this.time,this.updateWorld(t,n),this.render(),(r||!n)&&this.input.clearEdges()}handleGlobalKeys(){let e=this.ui.state;this.input.consume(`pause`)&&(this.audio.click(),e===`playing`?this.ui.showPause():(e===`paused`||e===`map`||e===`catalog`)&&this.resume()),this.input.consume(`map`)&&(e===`playing`?this.openMap():e===`map`&&this.resume()),this.input.consume(`help`)&&e===`playing`&&this.ui.showPause()}savePrev(){for(let e of this.cars)e.prev={x:e.phys.x,y:e.phys.y,z:e.phys.z,yaw:e.phys.yaw};let e=this.player.pos;this.playerPrev={x:e.x,y:e.y,z:e.z,yaw:this.player.yaw,ok:!0}}applyInterpolation(){let e=this.paused?1:this.alpha;for(let t of this.cars){let n=t.prev;!n||Math.hypot(t.phys.x-n.x,t.phys.z-n.z)>5||(t.model.root.position.set(n.x+(t.phys.x-n.x)*e,n.y+(t.phys.y-n.y)*e,n.z+(t.phys.z-n.z)*e),t.model.root.rotation.y=n.yaw+rf(t.phys.yaw-n.yaw)*e)}let t=this.playerPrev,n=this.player.pos;t.ok&&Math.hypot(n.x-t.x,n.z-t.z)<3&&(this.player.model.root.position.set(t.x+(n.x-t.x)*e,t.y+(n.y-t.y)*e,t.z+(n.z-t.z)*e),this.player.model.root.rotation.y=t.yaw+rf(this.player.yaw-t.yaw)*e)}tick(e){if(this.interactCooldown=Math.max(0,this.interactCooldown-e),this.transition){let n=this.transition;if(n.t+=e,this.ui.fade.style.opacity=String(Math.sin(Math.min(1,n.t/n.dur)*Math.PI)),!n.fired&&n.t>=n.dur/2&&(n.fired=!0,n.mid()),n.t>=n.dur){var t;this.ui.fade.style.opacity=`0`,this.transition=null,(t=n.done)==null||t.call(n)}this.driving&&this.driving.phys.step(e,{throttle:0,brake:1,steer:0,handbrake:!0},{surface:(e,t,n)=>this.net.surface(e,t,n),colliders:this.colliders});return}if(this.flight)return;let n=this.input;n.consume(`camera`)&&(this.rig.cycle(!!this.driving),this.audio.click()),n.consume(`photo`)&&this.takePhoto();let r=(e,t,n)=>this.inInterior?this.interior.floorY:this.net.surface(e,t,n);if(this.driving){let t=this.driving;n.consume(`lights`)&&(t.lights=!t.lights,this.audio.click()),n.consume(`engine`)&&(t.engine=!t.engine,this.audio.click(),this.ui.toast(t.engine?`Motor ligado.`:`Motor desligado. Carregue em I (ou no botão Motor) para voltar a ligar.`)),n.consume(`indL`)&&(t.indL=!t.indL,t.indR=!1),n.consume(`indR`)&&(t.indR=!t.indR,t.indL=!1),n.consume(`hazard`)&&(t.hazard=!t.hazard),n.consume(`gearbox`)&&(t.phys.automatic=!t.phys.automatic,t.phys.automatic&&t.phys.gear===0&&(t.phys.gear=1),this.ui.toast(`Caixa ${t.phys.automatic?`automática`:`manual`}`)),n.consume(`gearUp`)&&t.phys.shift(1),n.consume(`gearDown`)&&t.phys.shift(-1);let i=n.axisY(),a=Math.max(+!!n.isHeld(`throttle`),i>0?i:0);t.engine||(a>.2&&this.time-this.engineHintT>4&&(this.engineHintT=this.time,this.ui.toast(`O motor está desligado: carregue em I ou no botão Motor.`)),a=0);let o=Math.max(+!!n.isHeld(`brake`),i<0?-i:0);t.phys.step(e,{throttle:a,brake:o,steer:n.axisX(),handbrake:n.isHeld(`jump`)},{surface:r,colliders:this.colliders}),this.collideWithTraffic(t);for(let t of this.parkedSliding){t.slide(e,(e,t)=>this.net.surface(e,t))||this.parkedSliding.delete(t);let n=this.cars.find(e=>e.phys===t);n&&n.model.update(t,e,this.time,{lights:!1,indL:!1,indR:!1,hazard:!1,dash:!1})}t.phys.impact>3&&this.audio.thud(t.phys.impact),t.phys.impact>2.5&&this.dentCar(t.model,t.phys,t.phys.hitX,t.phys.hitZ,t.phys.hitNx,t.phys.hitNz,t.phys.impact),t.phys.inWater?(t.waterTime+=e,t.waterTime>2&&this.recoverVehicle(t)):t.waterTime=0,this.player.pos.set(t.phys.x,t.phys.y,t.phys.z),n.consume(`interact`)&&this.interactCooldown===0&&this.exitVehicle(),this.hornHeld=n.isHeld(`horn`)}else{this.hornHeld=!1,this.player.step(e,n.axisX(),n.axisY(),this.rig.yaw,n.isHeld(`sprint`),n.consume(`jump`),r,this.colliders,!this.inInterior);for(let e of this.carObstacles(null)){let t=Math.sin(e.yaw),n=Math.cos(e.yaw),r=this.player.pos.x-e.x,i=this.player.pos.z-e.z,a=r*t+i*n,o=r*n-i*t,s=e.w/2+.3-Math.abs(o),c=e.len/2+.3-Math.abs(a);if(s>0&&c>0){if(s<c){let e=Math.sign(o)*s;this.player.pos.x+=n*e,this.player.pos.z-=t*e}else{let e=Math.sign(a)*c;this.player.pos.x+=t*e,this.player.pos.z+=n*e}}}n.consume(`interact`)&&this.interactCooldown===0&&this.interact()}this.checkDiscovery(),this.checkDelivery();for(let e of this.wallet.tick()){let t=Zg(e).name;this.ui.toast(`Aluguer terminado: ${t}. Devolva o veículo ao sair.`,`err`);let n=this.cars.find(t=>t.id===e&&t!==this.driving);n&&this.removeCar(n)}}carObstacles(e){let t=this.traffic.obstacleList().map(e=>({...e,kind:`traffic`}));for(let n of this.cars)n!==e&&t.push({x:n.phys.x,z:n.phys.z,yaw:n.phys.yaw,len:n.phys.def.length,w:n.phys.def.width,model:n.model,phys:n.phys,kind:`parked`});return t}collideWithTraffic(e){let t=e.phys;for(let n of this.carObstacles(e)){let r=c_(t.x,t.z,t.yaw,t.def.length/2,t.def.width/2,n.x,n.z,n.yaw,n.len/2,n.w/2);if(r){let i=Math.hypot(r.x,r.z)||1,a=r.x/i,o=r.z/i,s=Math.sin(t.yaw),c=Math.cos(t.yaw),l=(s*a+c*o)*t.vF,u=n.phys;if(u){let i=t.mass,l=u.mass*(n.kind===`parked`?1.6:1),d=l/(i+l),f=i/(i+l);t.x+=r.x*d,t.z+=r.z*d,u.x-=r.x*f,u.z-=r.z*f;let p=Math.abs(s*a+c*o)*t.def.length/2+Math.abs(c*a-s*o)*t.def.width/2,m=t.x-a*p,h=t.z-o*p,g=m-t.x,_=h-t.z,v=m-u.x,y=h-u.z,b=i*(t.def.length**2+t.def.width**2)/12,x=l*(u.def.length**2+u.def.width**2)/12,S=t.worldVel(),C=u.worldVel(),w=-t.yawRate,T=-u.yawRate,E=S.x+w*_,D=S.z-w*g,O=C.x+T*y,k=C.z-T*v,A=(E-O)*a+(D-k)*o;if(A<0){let r=_*a-g*o,s=y*a-v*o,c=-1.22*A/(1/i+1/l+r*r/b+s*s/x),d=-o,f=a,p=(E-O)*d+(D-k)*f,j=_*d-g*f,M=y*d-v*f,N=-p/(1/i+1/l+j*j/b+M*M/x);N=Math.max(-.4*c,Math.min(.4*c,N));let ee=c*a+N*d,P=c*o+N*f;t.setWorldVel(S.x+ee/i,S.z+P/i),u.setWorldVel(C.x-ee/l,C.z-P/l),t.yawRate=-(w+(_*ee-g*P)/b),u.yawRate=-(T-(y*ee-v*P)/x);let te=-A;te>1.5&&this.audio.thud(te),te>2.5&&(this.dentCar(e.model,t,m,h,a,o,te),n.model&&this.dentCar(n.model,u,m,h,-a,-o,te*.8)),n.kind===`traffic`&&te>.8&&this.traffic.knock(u),n.kind===`parked`&&this.parkedSliding.add(u)}continue}if(t.x+=r.x,t.z+=r.z,l<0){if(-l>2&&this.audio.thud(-l),-l>2.5){let r=t.x-a*(Math.abs(s*a+c*o)*t.def.length/2+Math.abs(c*a-s*o)*t.def.width/2),i=t.z-o*(Math.abs(s*a+c*o)*t.def.length/2+Math.abs(c*a-s*o)*t.def.width/2);this.dentCar(e.model,t,r,i,a,o,-l),n.model&&n.phys&&this.dentCar(n.model,n.phys,r,i,-a,-o,-l*.8)}let r=Math.abs(s*a+c*o);t.vF=r>.7?0:t.vF*(1-r)}}}}dentCar(e,t,n,r,i,a,o){let s=Math.min(.34,(o-2)*.04);e.root.position.set(t.x,t.y,t.z),e.root.rotation.set(0,t.yaw,0),e.dent(n,t.y+t.def.wheelR+.3,r,i,a,s)}recoverVehicle(e){let t=this.net.nearestAny(e.phys.x,e.phys.z),n=t.road.pts[t.seg];e.phys.place(n.x,n.z,Math.atan2(n.tx,n.tz),n.y),this.ui.toast(`Veículo recuperado para a estrada mais próxima.`),e.waterTime=0}nearestCar(){let e=null;for(let t of this.cars){let n=this.localToWorld(t,t.model.anchors.doorOut),r=Math.min(Math.hypot(n.x-this.player.pos.x,n.z-this.player.pos.z),Math.hypot(t.phys.x-this.player.pos.x,t.phys.z-this.player.pos.z)-t.def().length/2);r<3.2&&(!e||r<e.d)&&(e={car:t,d:r})}return e}localToWorld(e,t,n=new V){return e.model.root.updateMatrixWorld(),n.copy(t).applyMatrix4(e.model.root.matrixWorld)}nearestPoi(){for(let e of hf)if(Math.hypot(e.pos.x-this.player.pos.x,e.pos.z-this.player.pos.z)<9)return e;return null}interactionPrompt(){if(this.transition)return null;if(this.inInterior)return this.player.pos.distanceTo(this.interior.counter)<2.2?`<span class="kbd">E</span> Pedir um café (1,20 €)`:this.player.pos.distanceTo(this.interior.exit)<2?`<span class="kbd">E</span> Sair do café`:null;if(this.driving)return this.driving.phys.speedKmh<6?`<span class="kbd">E</span> Sair do veículo`:null;let e=this.nearestCar();if(e)return this.wallet.canUse(e.car.id,e.car.free)?`<span class="kbd">E</span> Entrar — ${e.car.def().name}`:`${e.car.def().name} trancado — alugue ou compre no Stand Atlântico`;let t=this.nearestPoi();return t?`<span class="kbd">E</span> ${t.kind===`cafe`?`Entrar no`:t.kind===`aeroporto`?`Comprar um voo:`:t.kind===`lancha`?`Apanhar a`:`Abrir`} ${t.name}`:null}interact(){if(this.inInterior){if(this.player.pos.distanceTo(this.interior.counter)<2.2){let e=this.wallet.pay(1.2,`Café (bica)`);this.ui.toast(e.ok?`Bica servida. Bom proveito! (-1,20 €)`:e.error,e.ok?`ok`:`err`)}else this.player.pos.distanceTo(this.interior.exit)<2&&this.leaveInterior();return}let e=this.nearestCar();if(e){if(!this.wallet.canUse(e.car.id,e.car.free)){this.ui.toast(`Veículo trancado. Alugue-o ou compre-o no Stand Atlântico.`,`err`);return}this.enterVehicle(e.car);return}let t=this.nearestPoi();t&&(this.interactCooldown=.4,t.kind===`cafe`?this.enterInterior():t.kind===`stand`?this.ui.showCatalog():t.kind===`entregas`?this.openDeliveries():t.kind===`aeroporto`?this.openFlights():t.kind===`lancha`&&this.takeFerry(t.id))}enterVehicle(e){this.interactCooldown=1.2,e.model.doorTarget=1,this.audio.door(),this.transition={t:0,dur:.9,fired:!1,mid:()=>{this.driving=e,this.player.visible=!1,e.model.addHeadlightSpots(),e.phys.automatic=this.settings.autoGearbox||e.phys.automatic,this.rig.ensureValid(!0),this.rig.yaw=e.phys.yaw},done:()=>{e.model.doorTarget=0,this.audio.door()}},this.ui.fade.style.opacity=`0`,this.transition.dur=.9}exitVehicle(){let e=this.driving;if(e.phys.speedKmh>6){this.ui.toast(`Abrande para sair do veículo.`);return}this.interactCooldown=1;let t=[e.model.anchors.doorOut.clone(),e.model.anchors.doorOut.clone().setX(-e.model.anchors.doorOut.x),new V(0,0,-e.def().length/2-1.2)],n=null;for(let r of t){let t=this.localToWorld(e,r),i={x:t.x,z:t.z},a=this.colliders.resolveCircle(i,.4,e.phys.y,1.8);if(!a||a.depth<.15){n=t;break}}if(!n){this.ui.toast(`Sem espaço para sair aqui.`,`err`);return}e.model.doorTarget=1,this.audio.door(),e.phys.vF=0;let r=n;this.driving=null,e.model.removeHeadlightSpots(),this.player.pos.set(r.x,this.net.surface(r.x,r.z),r.z),this.player.vel.set(0,0,0),this.player.visible=!0,this.player.yaw=e.phys.yaw+Math.PI/2,this.rig.ensureValid(!1),setTimeout(()=>{e.model.doorTarget=0,this.audio.door()},700),this.wallet.canUse(e.id,e.free)||setTimeout(()=>this.removeCar(e),1500)}enterInterior(){this.transition={t:0,dur:.8,fired:!1,mid:()=>{this.inInterior=!0,this.interior.group.visible=!0,this.player.pos.set(this.interior.exit.x,this.interior.floorY,this.interior.exit.z-1),this.player.yaw=Math.PI,this.rig.yaw=Math.PI}}}leaveInterior(){let e=hf.find(e=>e.kind===`cafe`);this.transition={t:0,dur:.8,fired:!1,mid:()=>{this.inInterior=!1,this.interior.group.visible=!1;let t=e.pos.x+Math.sin(e.heading)*7.5,n=e.pos.z+Math.cos(e.heading)*7.5;this.player.pos.set(t,this.net.surface(t,n),n)}}}debugPois(){return hf}openFlights(){var e;let t=Kd.find(e=>e.id===Pd);if(!t)return;let n=Pd===`costa`,r=`<p>${n?`Voos regionais de avioneta a partir do aeródromo de São Jacinto.`:`Voos domésticos e regionais.`} Escolha o destino: o bilhete paga-se com dinheiro do jogo.</p>
      <p class="small">Ao aterrar, o seu progresso (dinheiro, veículos e marcos descobertos) vai consigo. Companhias e aviões fictícios.</p>`,i=_p().map(e=>({label:`${e.name}${e.country?` (${e.country})`:``} — ${e.airport} (${e.code}) — ${Math.round(e.km)} km, ~${vp(e.mins)} — ${a_(e.price)}`,primary:!0,fn:()=>{let n=this.wallet.pay(e.price,`Voo para ${e.name}`);if(n.ok)this.ui.toast(`Bilhete comprado: ${t.code} → ${e.code}. Boa viagem!`,`ok`),this.resume(),this.startTakeoff({id:e.id,name:e.name,km:e.km});else{var r;this.ui.toast((r=n.error)==null?`Saldo insuficiente.`:r,`err`)}}}));this.ui.dialog(n?`Aeródromo de São Jacinto`:`${(e=Z==null?void 0:Z.airport.name)==null?`Aeroporto`:e} · Partidas`,r,i)}takeFerry(e){let t=hf.find(t=>t.kind===`lancha`&&t.id!==e);t&&this.ui.dialog(`Lancha da Ria de Aveiro`,`<p>Atravessar a barra até <b>${t.id===`lancha-sj`?`São Jacinto (aeródromo)`:`Forte da Barra`}</b>. Bilhete: <b>${a_(3)}</b>. A viagem dura uns minutos.</p>`,[{label:`Apanhar a lancha (${a_(3)})`,primary:!0,fn:()=>{let e=this.wallet.pay(3,`Lancha da ria`);if(e.ok)this.resume(),this.transition={t:0,dur:2.4,fired:!1,mid:()=>{let e=Math.sin(t.heading),n=Math.cos(t.heading),r=t.pos.x+e*7,i=t.pos.z+n*7;this.player.pos.set(r,this.net.surface(r,i),i),this.player.vel.set(0,0,0),this.player.yaw=t.heading,this.rig.ensureValid(!1),this.playerPrev.ok=!1},done:()=>this.ui.toast(t.id===`lancha-sj`?`Chegou a São Jacinto. O aeródromo fica aqui perto.`:`Chegou ao Forte da Barra.`,`ok`)};else{var n;this.ui.toast((n=e.error)==null?`Saldo insuficiente.`:n,`err`)}}}])}flightSetup(){let e=this.runway,t=!!Z,n=(e,t)=>Math.min(e-vf.minX,vf.maxX-e,t-vf.minZ,vf.maxZ-t),r=(t,r)=>{let i=(r.x-t.x)/e.len,a=(r.z-t.z)/e.len;return Math.min(n(t.x-i*1400,t.z-a*1400),n(r.x+i*2200,r.z+a*2200))},i=r(e.b,e.a)>r(e.a,e.b),a=i?e.b:e.a,o=i?e.a:e.b,s=(o.x-a.x)/e.len,c=(o.z-a.z)/e.len,l=Dp(t?`jet`:`prop`,932444);return this.scene.add(l.root),{plane:l,jet:t,p0:{x:a.x,z:a.z,y:this.net.ground(a.x,a.z)+.15},ux:s,uz:c,len:e.len}}startTakeoff(e){try{this.save()}catch(e){}if(!this.runway){this.flyTo(e);return}this.driving&&(this.driving.phys.vF=0,this.driving=null);let t=this.flightSetup();this.player.visible=!1,this.flight={kind:`takeoff`,t:0,plane:t.plane,jet:t.jet,p0:t.p0,ux:t.ux,uz:t.uz,s:t.jet?120:60,v:0,h:0,dest:e,ending:0}}startLanding(){if(!this.runway)return;let e=this.flightSetup();this.player.visible=!1;let t=e.jet?72:32,n=e.jet?1300:600;this.flight={kind:`landing`,t:0,plane:e.plane,jet:e.jet,p0:e.p0,ux:e.ux,uz:e.uz,s:-n,v:t,h:n*Math.tan(3*Math.PI/180)+15,ending:0},this.landingSpot={...this.player.pos}}updateFlight(e){let t=this.flight;t.t+=e;let n=t.plane;if(t.kind===`takeoff`){let r=t.jet?72:28,i=t.jet?95:40;t.v=Math.min(i,t.v+(t.jet?3.6:2.6)*e),t.s+=t.v*e,t.v>r&&(t.h+=Math.min(t.jet?11:4.5,(t.v-r)*.9)*e),n.gear.visible=t.h<25;let a=t.v>r?Math.min(t.jet?.2:.12,(t.v-r)*.02):0;n.root.rotation.set(-a,Math.atan2(t.ux,t.uz),0,`YXZ`)}else{let r=t.jet?350:120;t.s<r?t.h=Math.max(0,(r-t.s)*Math.tan(3*Math.PI/180)+(t.s,0)):(t.h=0,t.v=Math.max(t.jet?9:5,t.v-(t.jet?4.5:3)*e)),t.s+=t.v*e,n.gear.visible=!0,n.root.rotation.set(t.h>.5?-.05:0,Math.atan2(t.ux,t.uz),0,`YXZ`)}n.prop&&(n.prop.rotation.z+=e*60);let r=t.p0.x+t.ux*t.s,i=t.p0.z+t.uz*t.s;t.h<.05&&t.s>=0&&(t.p0.y=this.net.ground(r,i)+.15);let a=t.p0.y+t.h;n.root.position.set(r,a,i),this.player.pos.set(r,this.net.surface(r,i),i);let o=t.uz,s=-t.ux,c=t.jet?70:30,l=t.jet?70:28,u=t.jet?14:6;if(t.kind===`takeoff`&&t.t<5){let e=t.p0.x+t.ux*(t.jet?520:200)+o*c,n=t.p0.z+t.uz*(t.jet?520:200)+s*c;this.camera.position.set(e,this.net.ground(e,n)+3,n)}else{let n=r-t.ux*l+o*c*.45,d=i-t.uz*l+s*c*.45,f=1-Math.exp(-3*e),p=this.camera.position;p.set(p.x+(n-p.x)*f,p.y+(Math.max(this.net.ground(n,d)+2,a+u)-p.y)*f,p.z+(d-p.z)*f)}this.camera.lookAt(r+t.ux*10,a+(t.jet?3:1.2),i+t.uz*10),(t.kind===`takeoff`?t.h>(t.jet?160:70)||t.t>45:t.s>(t.jet?350:120)+60&&t.v<=(t.jet?9.5:5.5))&&!t.ending&&(t.ending=1,t.kind===`takeoff`?this.flyTo(t.dest):this.transition={t:0,dur:1.6,fired:!1,mid:()=>{var e;this.scene.remove(n.root),this.flight=null,this.player.visible=!0;let t=(e=this.landingSpot)==null?{x:gf.pos.x,y:0,z:gf.pos.z}:e;this.player.pos.set(t.x,this.net.surface(t.x,t.z),t.z),this.playerPrev.ok=!1,this.rig.ensureValid(!1)},done:()=>this.ui.toast(`Bem-vindo ${Ad(Pd,Ud)}! Saiu no terminal; o seu Lince C1 está estacionado em frente.`,`ok`)})}flyTo(e){this.ui.fade.style.transition=`opacity 1.2s`,this.ui.fade.style.opacity=`1`,xp(e)}showArrival(){var e,t,n;let r=this.arrival;bp(),this.load();let i=(e=(t=Kd.find(e=>e.id===r.from))==null?void 0:t.name)==null?``:e;this.ui.dialog(`Bem-vindo ${Ad(Pd,Ud)}!`,`<p>O voo${i?` vindo <b>${Md(r.from,i)}</b>`:``} está a chegar ${Pd===`costa`?`ao aeródromo de São Jacinto`:`ao ${(n=Z==null?void 0:Z.airport.name)==null?`aeroporto`:n}`}. O seu dinheiro, veículos e marcos descobertos vieram consigo.</p>`,[{label:`Ver a aterragem`,primary:!0,fn:()=>{this.audio.unlock(),this.resume(),this.startLanding()}}])}openDeliveries(){if(this.delivery){this.ui.dialog(`Central de Entregas Foz`,`<p>Já tem uma entrega em curso para <b>${this.delivery.toName}</b>. Recompensa: <b>${a_(this.delivery.reward)}</b>. Termine-a ou cancele-a antes de aceitar outra.</p>`,[{label:`Cancelar entrega`,fn:()=>{this.delivery=null,this.waypoint=null,this.ui.toast(`Entrega cancelada.`),this.resume()}}]);return}let e=sf(Math.floor(this.time*1e3)),t=pf.filter(e=>e.id!==`estacao`&&e.id!==`ponte`),n=hf.find(e=>e.kind===`entregas`).pos,r=t.map(e=>({name:e.name,pos:e.pos})),i=new Set(r.map(e=>e.name)),a=this.net.roads.filter(e=>e.cars&&!e.bridge&&!e.tunnel&&e.def.name&&e.length>60&&!i.has(e.def.name));for(let t=a.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[a[t],a[n]]=[a[n],a[t]]}for(let t of a){if(r.length>=30)break;if(i.has(t.def.name))continue;i.add(t.def.name);let a=t.pts[t.pts.length>>1],o=Math.hypot(a.x-n.x,a.z-n.z);o<250||o>9e3||r.push({name:`${t.def.name}, n.º ${1+Math.floor(e()*180)}`,pos:{x:a.x,z:a.z}})}let o=r.slice(0,30).sort((e,t)=>Math.hypot(e.pos.x-n.x,e.pos.z-n.z)-Math.hypot(t.pos.x-n.x,t.pos.z-n.z)),s=[`pastéis de Tentúgal`,`uma caixa de sardinhas`,`um bolo de anos`,`livros para a biblioteca`,`uma prancha de surf`,`medicamentos da farmácia`,`flores para um casamento`,`pão quente da padaria`,`uma bicicleta arranjada`,`peças para um barco`,`um ramo de flores`,`queijadas e broas`,`um computador reparado`,`sal da Figueira`,`roupa da lavandaria`,`uma encomenda frágil`,`vinho da Bairrada`,`fruta do mercado`,`um par de ténis`,`uma guitarra`,`ovos moles de Aveiro`,`uma rede de pesca`,`um azulejo restaurado`,`peças de porcelana`],c=o.map((t,r)=>{let i=Math.hypot(t.pos.x-n.x,t.pos.z-n.z);return{dist:i,reward:Math.min(200,Math.round(3+i/1e3*3)),what:s[(r*7+Math.floor(e()*s.length))%s.length]}}),l=`<p>Olá! Temos <b>${o.length} encomendas</b> à espera de quem as leve. Escolha uma: o destino fica marcado no mapa a roxo.</p>`,u=o.map((e,t)=>{let{dist:r,reward:i,what:a}=c[t];return{label:`${e.name} — ${a} — ${(r/1e3).toFixed(1).replace(`.`,`,`)} km — ${a_(i)}`,primary:!0,fn:()=>{this.delivery={from:`entregas`,to:e.pos,toName:e.name,reward:i,started:this.time,picked:!0,pickup:n},this.waypoint={...e.pos},this.ui.toast(`Entrega aceite: ${a} para ${e.name}. Siga o destino no mapa.`,`ok`),this.resume()}}});u.unshift({label:`Saber mais: como funcionam as entregas`,primary:!1,fn:()=>{this.ui.dialog(`Como funcionam as entregas`,`<p>1. Escolha uma encomenda na lista. Quanto mais longe, mais se ganha.</p>
        <p>2. Vá até ao destino a pé, de carro, de mota ou de bicicleta. O ponto roxo no mapa e no minimapa mostra o caminho.</p>
        <p>3. Chegando a menos de 25 m, a entrega fica concluída automaticamente.</p>
        <p>4. Paga-se como a um estafeta real: 3 € mais 3 € por quilómetro, <b>no máximo 30 €</b>. Se chegar em menos de 3 minutos recebe uma gorjeta de rapidez (até ao máximo de 30 €).</p>
        <p>5. Só pode ter uma entrega de cada vez. Para desistir, volte à Central e escolha «Cancelar entrega».</p>
        <p class="small">Todo o dinheiro é virtual (euros do jogo). As encomendas e moradas são fictícias, mas as ruas são reais.</p>`,[{label:`Ver encomendas`,primary:!0,fn:()=>this.openDeliveries()}])}}),this.ui.dialog(`Central de Entregas Foz`,l,u)}checkDelivery(){let e=this.delivery;if(e&&Math.hypot(this.player.pos.x-e.to.x,this.player.pos.z-e.to.z)<25){let t=this.time-e.started,n=t<180?Math.max(0,Math.min(Math.round(e.reward*.2),30-e.reward)):0;this.wallet.reward(e.reward+n,`Entrega: ${e.toName}`),this.ui.toast(`Entrega concluída em ${Math.round(t)} s: +${a_(e.reward+n)}${n?` (bónus de rapidez)`:``}`,`ok`),this.audio.chime(),this.delivery=null,this.waypoint=null}}checkDiscovery(){for(let e of pf)this.discovered.has(e.id)||Math.hypot(this.player.pos.x-e.pos.x,this.player.pos.z-e.pos.z)<e.radius&&(this.discovered.add(e.id),this.wallet.reward(e.reward,`Descoberta: ${e.name}`,`disc-${e.id}`),this.ui.toast(`Descoberto: <b>${e.name}</b> (+${a_(e.reward)})<br><span class="small">${e.desc}</span>`,`ok`),this.audio.chime())}takePhoto(){this.photoMode=!0,this.ui.hud.classList.add(`hidden`),this.ui.touch.classList.add(`hidden`),this.render();try{let e=this.canvas.toDataURL(`image/jpeg`,.92),t=document.createElement(`a`);t.href=e,t.download=`figueira-${new Date().toISOString().replace(/[:.]/g,`-`)}.jpg`,t.click()}catch(e){}this.ui.hud.classList.remove(`hidden`),this.ui.isTouch&&this.ui.touch.classList.remove(`hidden`),this.photoMode=!1;let e=null;for(let t of pf)Math.hypot(this.player.pos.x-t.pos.x,this.player.pos.z-t.pos.z)<Math.max(150,t.radius*2)&&(e=t);e&&!this.photographed.has(e.id)?(this.photographed.add(e.id),this.wallet.reward(10,`Fotografia: ${e.name}`,`foto-${e.id}`),this.ui.toast(`Fotografia de ${e.name}: +${a_(10)}`,`ok`)):this.ui.toast(`Fotografia guardada.`),this.audio.click()}updateWorld(e,t){var n,r,i,a,o,s;let c=this.driving?new V(this.driving.phys.x,this.driving.phys.y,this.driving.phys.z):this.player.pos.clone();this.inInterior&&c.set(this.player.pos.x,this.net.surface(this.player.pos.x,this.player.pos.z),this.player.pos.z),this.player.sync(e),this.player.model.root.visible&&this.rig.mode===`primeira`&&!this.driving&&(this.player.model.root.visible=!1);for(let t of this.cars)t.model.update(t.phys,e,this.time,{lights:t.lights,indL:t.indL,indR:t.indR,hazard:t.hazard,dash:t===this.driving&&this.rig.mode===`interior`});Fg(!!this.driving&&this.rig.mode===`interior`),this.applyInterpolation();let l=t?this.input.takeLook():{dx:0,dy:0},u=t?this.input.takeWheel():0,d=this.driving,f=d?{pos:d.model.root.position.clone(),yaw:d.model.root.rotation.y,inVehicle:!0,speed:Math.abs(d.phys.vF),height:d.def().height,length:d.def().length,local:(e,t)=>(d.model.body.updateWorldMatrix(!0,!1),t.copy(e).applyMatrix4(d.model.body.matrixWorld)),anchors:d.model.anchors}:{pos:this.player.model.root.position,yaw:this.player.yaw,inVehicle:!1,speed:this.player.speed,height:1.8,length:.5};if(this.ui.state!==`menu`&&this.ui.state!==`loading`){if(this.rig.update(e,f,l,u,(e,t)=>this.inInterior?this.interior.floorY:this.net.surface(e,t,f.pos.y+1.5),this.colliders),this.debugCam){let e=this.debugCam;this.camera.position.set(e.x,e.y,e.z),this.camera.lookAt(e.tx,e.ty,e.tz)}this.flight&&this.updateFlight(t?this.rawDt:0)}else if(this.debugCam){var p,m;let e=this.debugCam;this.camera.position.set(e.x,e.y,e.z),this.camera.lookAt(e.tx,e.ty,e.tz),(p=this.loader)==null||p.update(e.tx,e.tz),(m=this.terrain)==null||m.update(e.tx,e.tz,60,this.q.terrainLodBias)}else{let e=this.time*.05,t=new V(gf.pos.x-120,0,gf.pos.z-200);this.camera.position.set(t.x+Math.cos(e)*420,120,t.z+Math.sin(e)*420),this.camera.lookAt(t.x,10,t.z)}d&&this.audio.indicatorTick(d.indL||d.indR||d.hazard,this.time);let h=this.camera.position;this.sky.cabinBoost=this.driving&&this.rig.mode===`interior`?2.4:1,this.sky.update(t?e:e*.3,h,this.settings.timeScale,this.q.envMap,this.renderer,this.rain.intensity),this.ocean.update(h,this.sky.sunDir,this.sky.sun.color,this.sky.horizon,this.sky.zenith,this.sky.night,1+this.rain.intensity*.6),this.rain.update(e,h);let g=this.scene.fog;g.color.copy(this.sky.horizon),g.near=this.inInterior?50:700-this.rain.intensity*550,g.far=this.inInterior?200:this.q.farClip*1.6*(1-this.rain.intensity*.6),this.M.lampGlow.emissiveIntensity=tg.uNight.value*3,this.M.clock.emissiveIntensity=tg.uNight.value*.6;for(let e of this.marks.clockHands){let t=this.sky.hour;e.rotation.z=e.userData.kind===`h`?-(t%12/12)*Math.PI*2:-(t%1)*Math.PI*2}if(this.marks.lighthouseBeam&&(this.marks.lighthouseBeam.rotation.y=this.time*1.2,this.marks.lighthouseBeam.material.opacity=tg.uNight.value*.18),this.q.shadows){let e=this.sky.sun.shadow,t=this.q.shadowRange,n=2*t/this.q.shadowMap,r=Math.round(c.x/n)*n,i=Math.round(c.z/n)*n,a=this.sky.sunDir.y>0?this.sky.sunDir:this.sky.sunDir.clone().multiplyScalar(-1);this.sky.sun.position.set(r+a.x*400,c.y+Math.max(a.y,.15)*400,i+a.z*400),this.sky.sun.target.position.set(r,c.y,i),e.camera.left=-t,e.camera.right=t,e.camera.top=t,e.camera.bottom=-t,e.camera.far=1200,e.camera.updateProjectionMatrix()}this.inInterior||this.debugCam&&!t||(this.loader.update(c.x,c.z),this.terrain.update(c.x,c.z,t?4:8,this.q.terrainLodBias));{let e=this.camera.position,t=this.q.sectorRadius,n=Math.max(320,t*.38)+280,r=t*.85+280;for(let t of this.loader.results.values())t.setLod(Math.hypot(e.x-t.cx,e.z-t.cz),n,r)}if(t&&!this.inInterior){var _,v;let t=[{x:this.player.pos.x,z:this.player.pos.z,r:this.driving?this.driving.def().width/2:.5},...this.cars.filter(e=>e!==this.driving).map(e=>({x:e.phys.x,z:e.phys.z,r:e.def().length/2}))];this.traffic.update(e,this.time,c.x,c.z,[...t,...this.peds.obstacleList()],tg.uNight.value>.3,this.q.traffic);let n=[],r=this.driving;r?n.push({x:r.phys.x,z:r.phys.z,vx:Math.sin(r.phys.yaw)*r.phys.vF,vz:Math.cos(r.phys.yaw)*r.phys.vF,box:{yaw:r.phys.yaw,len:r.def().length,w:r.def().width}}):n.push({x:this.player.pos.x,z:this.player.pos.z,vx:0,vz:0,r:.35});for(let e of this.traffic.obstacleList())n.push({x:e.x,z:e.z,vx:Math.sin(e.yaw)*((_=e.v)==null?0:_),vz:Math.cos(e.yaw)*((v=e.v)==null?0:v),box:{yaw:e.yaw,len:e.len,w:e.w},soft:!0});for(let e of this.cars)e!==r&&n.push({x:e.phys.x,z:e.phys.z,vx:0,vz:0,box:{yaw:e.phys.yaw,len:e.def().length,w:e.def().width},soft:!0});let i=this.sky.hour,a=i>=21||i<7?i>=21?Math.max(.25,1-(i-21)/3*.75):i<6?.25:.25+(i-6)*.75:1,{hits:o}=this.peds.update(e,c.x,c.z,Math.round(this.q.pedestrians*a),n,this.colliders),s=r?o.filter(e=>e.body===0):[];if(r&&s.length){this.audio.thud(Math.abs(r.phys.vF)*.6);let e=s.filter(e=>e.down);if(e.length){r.phys.vF*=.7;let t=e.some(e=>e.hurt),n=t?400:150;this.wallet.pay(n,t?`Multa: atropelamento grave`:`Multa: atropelamento`),this.ui.toast(t?`Atropelou um peão a alta velocidade! Multa de ${n} €. O INEM já vem a caminho.`:`Atropelou um peão! Ele vai levantar-se. Multa de ${n} €.`,`err`)}else r.phys.vF*=.55,this.ui.toast(`Cuidado com os peões!`,`err`)}}this.traffic.group.visible=!this.inInterior;let y=tg.uNight.value>.2&&!this.inInterior;if((n=this.lampMap)==null||n.update(c.x,c.z,tg.uNight.value>.01),this.renderer.toneMappingExposure=.6+.45*this.sky.night,y&&this.q.streetLights>0){let t=Math.min(this.q.streetLights,this.streetLights.length),n=this.layout.lamps.filter(e=>Math.abs(e.x-c.x)<120&&Math.abs(e.z-c.z)<120).sort((e,t)=>Math.hypot(e.x-c.x,e.z-c.z)-Math.hypot(t.x-c.x,t.z-c.z)).slice(0,t),r=new Set(n),i=new Set(this.lampOf.slice(0,t).filter(e=>e&&r.has(e))),a=n.filter(e=>!i.has(e)),o=40*tg.uNight.value;for(let n=0;n<this.streetLights.length;n++){let i=this.streetLights[n];if(n>=t){i.visible=!1,this.lampOf[n]=null;continue}i.visible=!0;let s=this.lampOf[n];if(s&&r.has(s))i.intensity=Math.min(o,i.intensity+o*e*2.5);else if(i.intensity=Math.max(0,i.intensity-o*e*2.5),i.intensity<=0){var b;let e=(b=a.shift())==null?null:b;this.lampOf[n]=e,e&&i.position.set(e.x+Math.sin(e.angle)*1.4,this.net.surface(e.x,e.z)+6.6,e.z+Math.cos(e.angle)*1.4)}}}else this.streetLights.forEach((e,t)=>{e.visible=!1,e.intensity=0,this.lampOf[t]=null});let x=.2+.8*Math.min(1,rp(cp().cover,c.x,c.z,`paved`)*1.6);this.audio.update({engineOn:!!d&&d.engine,rpm:(r=d==null?void 0:d.phys.rpm)==null?0:r,idle:(i=d==null?void 0:d.def().engine.idle)==null?800:i,red:(a=d==null?void 0:d.def().engine.red)==null?6e3:a,throttle:d?Math.max(0,this.input.axisY(),+!!this.input.isHeld(`throttle`)):0,base:(o=d==null?void 0:d.def().engine.base)==null?30:o,harsh:(s=d==null?void 0:d.def().engine.harsh)==null?.3:s,coast:this.inInterior?9999:hm(c.x,c.z),height:c.y,speed:d?d.phys.speedKmh:this.player.speed*3.6,rain:this.rain.intensity,urban:this.paused?0:x,interior:this.inInterior||!!d&&this.rig.mode===`interior`,horn:this.hornHeld&&t}),t&&this.updateHud(c)}gpsUpdate(e){var t,n,r;let i=(t=(n=this.delivery)==null?void 0:n.to)==null?this.waypoint:t;if(!i)return this.gps=null,null;let a=!!this.driving,o=this.gps,s=!o||o.tx!==i.x||o.tz!==i.z||o.car!==a;if(!s&&o){let t=h_(o.route,e,o.hint);o.hint=t.idx,o.along=t.along,t.off>35&&this.time-o.checked>1&&(o=null)}if(s||!o){let t=this.gpsFail,n=t&&t.tx===i.x&&t.tz===i.z&&t.car===a&&this.time-t.t<2,r=n?null:this.router.find(e,i,a?`carro`:`pe`);if(!r)return n||(this.gpsFail={tx:i.x,tz:i.z,car:a,t:this.time}),this.gps=null,{pts:[{x:e.x,z:e.z},i],left:Math.hypot(i.x-e.x,i.z-e.z),next:null,nextIn:0,ahead:i};o=this.gps={route:r,tx:i.x,tz:i.z,car:a,hint:0,along:0,checked:this.time}}let c=o.route,l=[{x:e.x,z:e.z}];for(let e=o.hint+1;e<c.pts.length;e++)l.push(c.pts[e]);let u=(r=c.steps.find(e=>e.at>o.along-5))==null?null:r,d=o.hint;for(;d<c.pts.length-1&&c.cum[d]<o.along+40;)d++;return{pts:l,left:Math.max(0,c.length-o.along),next:u,nextIn:u?Math.max(0,u.at-o.along):0,ahead:c.pts[d]}}gpsText(e){let t=e=>e>=1e3?`${(e/1e3).toFixed(1).replace(`.`,`,`)} km`:`${Math.max(10,Math.round(e/10)*10)} m`,n=e.next;return!n||e.left-e.nextIn<30?`🏁 Destino a ${t(e.left)}`:`${n.turn===`rotunda`?`⟳`:n.turn===`retorno`?`⮌`:n.turn.includes(`direita`)?`↱`:`↰`} ${n.turn===`rotunda`?`Na rotunda, saia na ${n.exit}.ª saída`:n.turn===`retorno`?`Inverta a marcha`:`Vire ${n.turn.startsWith(`ligeiramente`)?n.turn:`à `+n.turn}`}${n.name?` para <b>${n.name}</b>`:``} dentro de ${t(e.nextIn)}<br><span class="small">Faltam ${t(e.left)}</span>`}updateHud(e){var t,n;let r=this.gpsUpdate(e),i=this.driving,a=this.sky.hour,o=new V;this.camera.getWorldDirection(o);let s=Math.atan2(o.x,-o.z);if(this.time-this.lastHudT>=1/12){var c,l,u,d;this.lastHudT=this.time;let t;if(this.delivery){let n=Math.hypot(e.x-this.delivery.to.x,e.z-this.delivery.to.z);t=`📦 Entrega para <b>${this.delivery.toName}</b> · ${a_(this.delivery.reward)}<br>${r?this.gpsText(r):`${(n/1e3).toFixed(2)} km`}`}else t=this.waypoint?r?`📍 ${this.gpsText(r)}`:`📍 Destino marcado: ${(Math.hypot(e.x-this.waypoint.x,e.z-this.waypoint.z)/1e3).toFixed(2)} km`:`🏛 Descobertos: ${this.discovered.size}/${pf.length}`;let n=null;if(this.settings.showPerf){var f;let t=[...this.frameTimes].sort((e,t)=>e-t),r=(f=t[Math.floor(t.length*.95)])==null?0:f,i=this.renderer.info,a=$d(e.x,e.z);n=`FPS ${this.fps.toFixed(0)} · p95 ${r.toFixed(1)} ms\nchamadas ${i.render.calls} · triângulos ${(i.render.triangles/1e3).toFixed(0)}k\ngeometrias ${i.memory.geometries} · texturas ${i.memory.textures}\nsetores ${this.loader.stats.loaded} (fila ${this.loader.stats.queued}, falhas ${this.loader.stats.failed}, repetições ${this.loader.stats.retries})\nterreno ${this.terrain.pendingCount} pend. · perfil ${this.q.label}\n${a.lat.toFixed(5)}, ${a.lon.toFixed(5)}`}let o=this.placeName(e);o!==this.lastPlace&&(this.lastPlace=o),this.ui.updateHud({money:this.wallet.balance,clock:`${String(Math.floor(a)).padStart(2,`0`)}:${String(Math.floor(a%1*60)).padStart(2,`0`)}`,inVehicle:!!i,speed:(c=i==null?void 0:i.phys.speedKmh)==null?0:c,gear:(l=i==null?void 0:i.phys.gearLabel())==null?``:l,auto:(u=i==null?void 0:i.phys.automatic)==null||u,rpmN:0,indL:!!(i!=null&&i.indL),indR:!!(i!=null&&i.indR),hazard:!!(i!=null&&i.hazard),lights:!!(i!=null&&i.lights),engine:!!(i!=null&&i.engine),camMode:this.rig.mode,vehicleName:(d=i==null?void 0:i.def().name)==null?``:d,heading:s,mission:t,perf:n,place:o,weather:this.rain.target>0?`· chuva`:tg.uNight.value>.5?`· noite`:``})}let p=[],m=(t=(n=this.delivery)==null?void 0:n.to)==null?this.waypoint:t;if(m){var h;let t=(h=r==null?void 0:r.ahead)==null?m:h;p.push({angle:Math.atan2(t.x-e.x,-(t.z-e.z)),color:`#a855f7`})}for(let t of pf)!this.discovered.has(t.id)&&Math.hypot(t.pos.x-e.x,t.pos.z-e.z)<1200&&p.push({angle:Math.atan2(t.pos.x-e.x,-(t.pos.z-e.z)),color:`#f2b705`});if(this.ui.drawCompass(s,p),this.time-this.lastMinimap>.05){this.lastMinimap=this.time;let t=this.ui.minimapCanvas,n=this.driving?this.driving.phys.yaw:this.player.yaw;this.map.draw(t.getContext(`2d`),t.width,t.height,e.x,e.z,this.driving?.9-Math.min(.5,this.driving.phys.speedKmh/250):1.6,-s,[...this.mapMarkers(),{x:e.x,z:e.z,color:`#fff`,kind:`player`,yaw:n-s+s}],{route:r==null?void 0:r.pts})}this.ui.setPrompt(this.interactionPrompt())}mapMarkers(){var e,t;let n=[];for(let e of pf)this.discovered.has(e.id)&&n.push({x:e.pos.x,z:e.pos.z,color:`#3fb950`,label:e.name,kind:`landmark`,done:!0});for(let e of this.traffic.cars)n.push({x:e.phys.x,z:e.phys.z,color:`#e5e7eb`,kind:`car`});for(let e of this.cars)e!==this.driving&&n.push({x:e.phys.x,z:e.phys.z,color:`#f2b705`,kind:`poi`,label:e.def().name});let r=(e=(t=this.delivery)==null?void 0:t.to)==null?this.waypoint:e;return r&&n.push({x:r.x,z:r.z,color:`#a855f7`,kind:`waypoint`,label:this.delivery?`Entrega: ${this.delivery.toName}`:`Destino`}),n}placeName(e){var t;if(this.inInterior)return`Café Mar Largo (interior)`;for(let t of pf)if(Math.hypot(e.x-t.pos.x,e.z-t.pos.z)<t.radius)return t.name;let n=this.net.nearest(e.x,e.z,12),r=Kp(e.x,e.z);return n&&n.road.def.name?r?`${n.road.def.name} · ${r}`:n.road.def.name:hm(e.x,e.z)<0?(t=Z==null?void 0:Z.sea)==null?`Oceano Atlântico`:t:rp(cp().cover,e.x,e.z,`sand`)>.6?r?`Praia · ${r}`:`Praia`:r==null?Z?Z.title:`Costa de Prata`:r}render(){if(this.composer&&this.q.bloom){if(this.bloom){let e=this.sky.night;this.bloom.threshold=14-12*e,this.bloom.strength=.06+.39*e}this.composer.render()}else this.renderer.render(this.scene,this.camera)}resize(){var e,t;let n=window.innerWidth,r=window.innerHeight,i=Math.min(window.devicePixelRatio||1,this.q.pixelRatio)*this.dynScale;this.renderer.setPixelRatio(i),this.renderer.setSize(n,r,!1),this.camera.aspect=n/r,this.camera.updateProjectionMatrix(),(e=this.composer)==null||e.setSize(n,r),(t=this.composer)==null||t.setPixelRatio(i)}adaptResolution(e){if(!this.settings.dynRes){this.dynScale!==1&&(this.dynScale=1,this.resize());return}if(this.dynT+=e,this.dynAcc+=e,this.dynN++,this.dynT<1)return;let t=this.dynAcc/this.dynN*1e3;this.dynT=0,this.dynAcc=0,this.dynN=0;let n=this.dynScale;t>22&&this.dynScale>.65?this.dynScale=Math.max(.65,this.dynScale-(t>34?.15:.1)):t<14&&this.dynScale<1&&(this.dynScale=Math.min(1,this.dynScale+.1)),n!==this.dynScale&&this.resize()}applyQuality(e=!1){let t=this.q=fg[this.settings.quality];if(tg.uInterior.value=t.id===`baixo`?0:1,this.renderer.shadowMap.enabled=t.shadows,this.sky.sun.castShadow=t.shadows,this.sky.sun.shadow.map&&(this.sky.sun.shadow.map.dispose(),this.sky.sun.shadow.map=null),this.sky.sun.shadow.mapSize.set(t.shadowMap,t.shadowMap),this.sky.sun.shadow.radius=t.shadowMap>=2048?2.2:1.4,this.camera.far=t.farClip*1.6+3e4,this.camera.updateProjectionMatrix(),this.loader.opts.radius=t.sectorRadius,this.rain.setCount(t.rainFrac),!e){this.loader.unloadAll(),this.scene.remove(this.ocean.mesh),this.ocean.mesh.geometry.dispose();let e=this.ocean.uniforms.uDepth.value;this.ocean=new ug(e,t.oceanSegments),this.scene.add(this.ocean.mesh),Z!=null&&Z.inland&&(this.ocean.mesh.visible=!1),this.scene.traverse(e=>{let t=e.material;t&&(t.needsUpdate=!0)}),this.sky.forceEnvRefresh()}t.bloom&&!this.composer&&(this.composer=new ud(this.renderer),this.composer.addPass(new dd(this.scene,this.camera)),this.bloom=new pd(new B(512,512),.45,.4,2.4),this.composer.addPass(this.bloom),this.composer.addPass(new hd),this.composer.addPass(new sd({uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
          void main(){
            vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb;
            float l = dot(x, vec3(0.2126, 0.7152, 0.0722));
            x = mix(vec3(l), x, 1.1);
            x = mix(x, x * x * (3.0 - 2.0 * x), 0.2);
            x *= mix(vec3(0.985, 0.995, 1.025), vec3(1.025, 1.0, 0.965), smoothstep(0.15, 0.85, l));
            vec2 d = vUv - 0.5; x *= 1.0 - dot(d, d) * 0.45;
            gl_FragColor = vec4(clamp(x, 0.0, 1.0), c.a);
          }`}))),this.resize()}onContextRestored(){this.scene.traverse(e=>{let t=e.material;if(t){t.needsUpdate=!0;for(let e of[`map`,`normalMap`,`emissiveMap`])t[e]&&(t[e].needsUpdate=!0)}}),this.sky.forceEnvRefresh();let e=pg.indexOf(this.settings.quality);e>0?(this.settings.quality=pg[e-1],this.saveSettings(),this.applyQuality(),this.ui.toast(`Contexto gráfico recuperado. Qualidade reduzida para «${fg[this.settings.quality].label}» para não voltar a acontecer.`,`ok`)):this.ui.toast(`Contexto gráfico recuperado.`,`ok`)}resume(){this.input.clearAll(),this.ui.resetTouch(),this.ui.startPlaying(),this.canvas.focus({preventScroll:!0})}openMap(){let e=this.driving?{x:this.driving.phys.x,z:this.driving.phys.z}:this.player.pos;this.mapView.x=e.x,this.mapView.z=e.z,this.ui.showMap()}uiHandlers(){let e=this;return{play(){e.audio.unlock(),e.resume(),e.discovered.size||e.ui.toast(`Bem-vindo ${Z?Ad(Pd,Z.title):`à Figueira da Foz`}! O seu Lince C1 está estacionado ${Z?`aqui perto`:`na marginal`}. <span class="kbd">E</span> para entrar.`)},resume(){e.resume()},quitToMenu(){e.input.clearAll(),e.ui.showMenu()},settingsChanged(t,n){e.saveSettings(),n===`quality`&&(e.applyQuality(),e.ui.toast(`Perfil gráfico: ${fg[t.quality].label}`)),[`master`,`motor`,`ambiente`,`interface`,`muted`].includes(n)&&(e.audio.volumes={master:t.master,motor:t.motor,ambiente:t.ambiente,interface:t.interface},e.audio.muted=t.muted,e.audio.applyVolumes()),n===`autoGearbox`&&e.driving&&(e.driving.phys.automatic=t.autoGearbox)},save(){e.save()},load(){return e.load()},deleteSave(){localStorage.removeItem(g_)},resetAll(){v_(),location.reload()},hasSave(){return!!localStorage.getItem(g_)},play2d(){try{localStorage.setItem(Wd+`figueira-modo`,`2d`)}catch(e){}location.hash=`modo=2d`,location.reload()},buy(t){let n=Zg(t),r=e.wallet.buy({id:t,name:n.name,price:n.price,rentPerHour:n.rentPerHour,category:n.category});e.ui.toast(r.ok?`Comprou ${n.name}. Levante-o no catálogo.`:r.error,r.ok?`ok`:`err`)},rent(t,n){let r=Zg(t),i=e.wallet.rent({id:t,name:r.name,price:r.price,rentPerHour:r.rentPerHour,category:r.category},n,y_);e.ui.toast(i.ok?`Alugou ${r.name} por ${n} h.`:i.error,i.ok?`ok`:`err`)},returnRental(t){var n;let r=Zg(t);if(((n=e.driving)==null?void 0:n.id)===t){e.ui.toast(`Saia do veículo antes de o devolver.`,`err`);return}let i=e.wallet.returnRental({id:t,name:r.name,price:r.price,rentPerHour:r.rentPerHour,category:r.category},y_);i.ok?(e.cars.filter(e=>e.id===t).forEach(t=>e.removeCar(t)),e.ui.toast(i.tx?`Devolvido. Reembolso ${a_(i.tx.amount)}.`:`Devolvido (sem reembolso).`,`ok`)):e.ui.toast(i.error,`err`)},spawn(t){let n=hf.find(e=>e.kind===`stand`),r=e.cars.find(n=>n.id===t&&n!==e.driving);r&&e.removeCar(r);let i=e.net.nearestAny(n.pos.x,n.pos.z),a=i.road.pts[i.seg],o=i.road.halfW-1.4;e.spawnCar(t,a.x-a.tz*o,a.z+a.tx*o,Math.atan2(a.tx,a.tz)),e.ui.toast(`${Zg(t).name} estacionado junto ao Stand.`,`ok`),e.resume()},vehicleStatus(t){let n=e.wallet.rentals.get(t),r=!!Zg(t).free,i=n?new Date(n.until).toLocaleTimeString(`pt-PT`,{hour:`2-digit`,minute:`2-digit`}):void 0;return{owned:e.wallet.owned.has(t),rented:!!n,until:i,free:r}},balance(){return e.wallet.balance},setTime(t){e.sky.hour=t,e.sky.forceEnvRefresh()},setRain(t){e.rain.target=+!!t},rainOn(){return e.rain.target>0},openMap(){e.openMap()},drawMap(t,n){let r=e.driving?{x:e.driving.phys.x,z:e.driving.phys.z}:e.player.pos,i=t.width/Math.max(1,t.getBoundingClientRect().width),a=t.getContext(`2d`);a.setTransform(1,0,0,1,0,0),a.scale(i,i);let o=t.width/i,s=t.height/i,c=e.gpsUpdate(r);e.map.draw(a,o,s,e.mapView.x,e.mapView.z,e.mapView.scale,0,[...e.mapMarkers(),{x:r.x,z:r.z,color:`#fff`,kind:`player`,yaw:e.driving?e.driving.phys.yaw:e.player.yaw}],{labels:n,route:c==null?void 0:c.pts})},mapPan(t,n,r){e.mapView.x-=t/e.mapView.scale,e.mapView.z-=n/e.mapView.scale,e.mapView.scale=ef(e.mapView.scale*r,.04,4),e.mapView.x=ef(e.mapView.x,vf.minX,vf.maxX),e.mapView.z=ef(e.mapView.z,vf.minZ,vf.maxZ)},mapClick(t,n,r,i){let a=e.mapView.x+(t-r/2)/e.mapView.scale,o=e.mapView.z+(n-i/2)/e.mapView.scale;e.waypoint={x:a,z:o},e.ui.toast(`Destino marcado.`)},clearWaypoint(){e.waypoint=null},centerMap(){let t=e.driving?{x:e.driving.phys.x,z:e.driving.phys.z}:e.player.pos;e.mapView.x=t.x,e.mapView.z=t.z},uiClick(){e.audio.unlock(),e.audio.click()},photo(){e.takePhoto()}}}save(){let e={v:3,wallet:this.wallet.serialize(),discovered:[...this.discovered],photographed:[...this.photographed],pos:{x:this.player.pos.x,z:this.player.pos.z},zone:Pd,hour:this.sky.hour,savedAt:Date.now()};try{localStorage.setItem(g_,JSON.stringify(e)),this.ui.toast(`Progresso gravado neste dispositivo.`,`ok`)}catch(e){this.ui.toast(`Não foi possível gravar (armazenamento indisponível).`,`err`)}}load(){try{var e,t,n,r;let i=localStorage.getItem(g_);if(!i)return!1;let a=JSON.parse(i);if(a.v!==3)return!1;this.wallet=i_.restore(a.wallet),this.discovered=new Set(a.discovered),this.photographed=new Set((e=a.photographed)==null?[]:e),this.driving&&(this.driving=null,this.player.visible=!0);let o=Number((t=a.pos)==null?void 0:t.x),s=Number((n=a.pos)==null?void 0:n.z);return((r=a.zone)==null?`costa`:r)===Pd&&Number.isFinite(o)&&Number.isFinite(s)&&o>vf.minX&&o<vf.maxX&&s>vf.minZ&&s<vf.maxZ&&this.player.pos.set(o,this.net.surface(o,s),s),Number.isFinite(a.hour)&&(this.sky.hour=a.hour),this.ui.toast(`Gravação carregada.`,`ok`),!0}catch(e){return!1}}loadSettings(){try{let e=localStorage.getItem(__);if(!e)return null;let t={...o_,...JSON.parse(e)};return t.quality in fg||(t.quality=o_.quality),t}catch(e){return null}}saveSettings(){try{localStorage.setItem(__,JSON.stringify(this.settings))}catch(e){}}debugState(){var e,t,n,r,i;return{state:this.ui.state,mode:this.driving?`veiculo`:`pe`,pos:{x:this.player.pos.x,y:this.player.pos.y,z:this.player.pos.z},speed:(e=(t=this.driving)==null?void 0:t.phys.speedKmh)==null?this.player.speed*3.6:e,cam:this.rig.mode,quality:this.q.id,fps:this.fps,sectors:{...this.loader.stats},money:this.wallet.balance,held:[...this.input.held],vehicle:(n=(r=this.driving)==null?void 0:r.id)==null?null:n,interior:this.inInterior,calls:this.renderer.info.render.calls,tris:this.renderer.info.render.triangles,geometries:this.renderer.info.memory.geometries,textures:this.renderer.info.memory.textures,frameP95:(i=[...this.frameTimes].sort((e,t)=>e-t)[Math.floor(this.frameTimes.length*.95)])==null?0:i,hour:this.sky.hour,discovered:[...this.discovered],cars:this.cars.length,traffic:this.traffic.cars.length}}teleport(e,t){this.driving&&this.driving.phys.place(e,t,this.driving.phys.yaw,this.net.surface(e,t)),this.player.pos.set(e,this.net.surface(e,t),t)}nearestCarForTest(){return this.cars[0]}},x_=`modulepreload`,S_=function(e,t){return new URL(e,t).href},C_={},w_={},T_=function(e){return e.pathname.endsWith(`.css`)},E_=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},D_=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=(i==null?void 0:i.nonce)||(i==null?void 0:i.getAttribute(`nonce`));function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=S_(t,n);let r=s(t),i=T_(r);return E_(C_,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?w_[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:x_,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete w_[r.href],n!=null&&n.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(w_[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},O_=document.getElementById(`game`),k_=document.getElementById(`ui`),A_=Wd+`figueira-modo`;document.title=zd;var j_=!1;try{j_=!!document.createElement(`canvas`).getContext(`webgl2`)}catch(e){j_=!1}var M_=/[?&#]modo=2d\b/.test(location.search+location.hash);try{M_=M_||localStorage.getItem(A_)===`2d`||sessionStorage.getItem(A_)===`2d`}catch(e){}var N_=Wd+`arranque-3d`,P_=!1;try{var F_;P_=!M_&&j_&&Number((F_=sessionStorage.getItem(N_))==null?0:F_)>=2}catch(e){}if(M_||!j_||P_)D_(()=>import(`./lite-D216qvzx.js`).then(e=>e.startLite(O_,k_,{has3d:j_,chosen:M_,crashed:P_})),[],import.meta.url).catch(e=>{console.error(e),k_.innerHTML=`<div class="screen"><div class="panel"><h2>Não foi possível iniciar</h2><p>Atualize o navegador ou experimente outro.</p><button class="btn primary" onclick="location.reload()">Tentar outra vez</button></div></div>`});else{try{var I_;sessionStorage.setItem(N_,String(Number((I_=sessionStorage.getItem(N_))==null?0:I_)+1))}catch(e){}let e=()=>setTimeout(()=>{try{sessionStorage.removeItem(N_)}catch(e){}},4e4);window.addEventListener(`pagehide`,()=>{try{sessionStorage.removeItem(N_)}catch(e){}});let t=new b_(O_,k_);t.boot().then(e,e=>{console.error(e),t.ui.showError(`Erro ao iniciar: ${e instanceof Error?e.message:String(e)}`)})}export{Kd as A,Md as B,hp as C,hf as D,pf as E,Bd as F,xd as H,Id as I,Z as L,Ud as M,Td as N,yf as O,Wd as P,Pd as R,rp as S,cp as T,bd as U,Ad as V,X as W,_p as _,a_ as a,yp as b,Ih as c,Cm as d,gm as f,bp as g,Cp as h,i_ as i,Hd as j,rf as k,Om as l,Up as m,h_ as n,Zg as o,Kp as p,u_ as r,qg as s,m_ as t,Tm as u,xp as v,sp as w,mp as x,vp as y,Od as z};